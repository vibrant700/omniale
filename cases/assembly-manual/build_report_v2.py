"""Validate the reviewed schema 4 results, then restore the report-v2 UI.

No private run files or API calls are needed. This script does not change scores.
"""
import hashlib
import json
import math
import re
import shutil
from fractions import Fraction
from pathlib import Path

CASE = Path(__file__).resolve().parent
SITE = CASE.parents[1] / 'docs' / 'assembly-manual'
VERSION = '3.0-multievent-tiou50'
WEIGHTS = {'answer': 50, 'time': 10, 'manual': 40}
QUESTION_IDS = {f'Q{i:02d}' for i in range(1, 11)}
DIMENSION_IDS = ('M02', 'M04', 'M07', 'M08')


def load(name):
    return json.loads((SITE / name).read_text(encoding='utf-8'))


def asset(relative):
    path = (SITE / relative).resolve()
    assert path.is_relative_to(SITE.resolve()), relative
    assert path.is_file(), relative
    return path


def indexed(items, expected_ids, label):
    by_id = {item['id']: item for item in items}
    assert len(items) == len(by_id) == len(expected_ids), label
    assert set(by_id) == set(expected_ids), label
    return by_id


def quarter_score(value, label):
    """Scores use exact quarters, so equality needs no rounding tolerance."""
    assert type(value) in (int, float), label
    assert value >= 0, label
    if type(value) is float:
        assert math.isfinite(value) and (value * 4).is_integer(), label
    return value


def number(value, label):
    assert type(value) in (int, float) and math.isfinite(value), label
    return value


def close(value, expected, label):
    assert math.isclose(number(value, label), float(expected), rel_tol=0, abs_tol=1e-9), label


def validate_display(value, score, label):
    assert isinstance(value, str) and re.fullmatch(r'\d+(?:\.\d{1,2})?', value), label
    assert abs(float(value) - float(score)) <= 0.005000001, label


def exact_fraction(value, expected, label):
    assert isinstance(value, str) and re.fullmatch(r'\d+(?:/[1-9]\d*)?', value), label
    assert Fraction(value) == expected, label


def binary(item, expected_id, weight):
    assert item['id'] == expected_id, expected_id
    assert type(item['value']) is int and item['value'] in (0, 1), expected_id
    assert quarter_score(item['weight'], expected_id) == quarter_score(item['maximum'], expected_id) == weight, expected_id
    assert quarter_score(item['score'], expected_id) == item['value'] * weight, expected_id
    assert item['status'] == ('pass' if item['value'] else 'fail'), expected_id
    assert item['reason'].strip(), expected_id
    return item['score']


def references(event, duration):
    values = [event['reference'], *event.get('alternativeReferences', [])]
    assert values and len({(r['start'], r['end']) for r in values}) == len(values), event['id']
    for ref in values:
        assert 0 <= number(ref['start'], event['id']) < number(ref['end'], event['id']) <= duration, event['id']
    return values


def interval_result(start, end, ref, duration):
    """Independent ActivityNet-style tIoU arithmetic, without scorer imports."""
    start, end = number(start, 'interval start'), number(end, 'interval end')
    a, b = ref['start'], ref['end']
    valid = 0 <= start < end
    intersection = max(0, min(end, b) - max(start, a)) if valid else 0
    union = (end - start) + (b - a) - intersection if valid else 0
    tiou = intersection / union if valid else 0
    tiou_pass = valid and tiou >= 0.5 - 1e-12
    source_valid = bool(0 <= start < end <= duration)
    return {'intersection': intersection, 'union': union, 'tiou': tiou, 'threshold': 0.5,
            'tiouPass': tiou_pass, 'sourceValid': source_valid,
            'pass': bool(source_valid and tiou_pass)}


def timestamp(value):
    assert isinstance(value, str) and re.fullmatch(r'\d+:\d{2}(?::\d{2})?(?:\.\d+)?', value), value
    parts = value.split(':')
    assert all(float(part) < 60 for part in parts[1:]), value
    return sum(float(part) * 60 ** index for index, part in enumerate(reversed(parts)))


def source_intervals(row, answer, question_id):
    """Require each scored range to be an unchanged source-time table token."""
    label = row['rowId']
    assert label.startswith(question_id + '.') and row.get('rowType', 'data') == 'data', label
    assert type(row['lineNumber']) is int and row['lineNumber'] > 0, label
    assert row['rawText'] and row['rawText'] in answer, label
    cells = {cell['columnIndex']: cell['rawText'] for cell in row.get('cells', [])}
    result = []
    for interval in row['intervals']:
        if interval['columnHeader'] != '源录像时间':
            continue
        token = interval['token']
        assert token and token in row['rawText'], label
        assert interval['columnIndex'] in cells and token in cells[interval['columnIndex']], label
        close(interval['start'], timestamp(interval['startToken']), (label, 'start'))
        end_token = interval.get('endToken')
        close(interval['end'], timestamp(end_token or interval['startToken']), (label, 'end'))
        tokens = re.findall(r'\d+:\d{2}(?::\d{2})?(?:\.\d+)?', token)
        assert tokens == [interval['startToken'], end_token] or (
            tokens == [interval['startToken']] and end_token in (None, interval['startToken'])), label
        result.append({'rowId': label, 'lineNumber': row['lineNumber'], 'token': token,
                       'start': interval['start'], 'end': interval['end']})
    return result


def validate_time(item, truth, question_id, duration, event_count, answer):
    label = item['id']
    assert label == truth['id'], label
    refs = references(truth, duration)
    assert item['reference'] == truth['reference'], label
    assert item.get('alternativeReferences', []) == truth.get('alternativeReferences', []), label
    assert item['modality'] == truth['modality'] and item['modality'] in ('audio', 'video'), label
    assert item['sourceEventIds'] == truth['sourceEventIds'] and item['sourceEventIds'], label
    assert type(item['value']) is int and item['value'] in (0, 1), label
    close(item['weight'], Fraction(1, event_count), label)
    close(item['maximum'], Fraction(1, event_count), label)
    close(item['score'], Fraction(item['value'], event_count), label)
    assert item['reason'].strip(), label
    if 'status' in item:
        assert item['status'] == ('pass' if item['value'] else 'fail'), label
    mapping = item['identityMapping']
    assert mapping['judge'].lower() == 'gpt-6.1-sol' and mapping['timeBlind'] is True, label
    assert isinstance(mapping['reason'], str) and mapping['reason'].strip(), label
    row_ids = mapping['rowIds']
    assert isinstance(row_ids, list) and len(row_ids) == len(set(row_ids)), label
    rows = {row['rowId']: row for row in item['evidenceRows']}
    assert len(rows) == len(item['evidenceRows']) and set(rows) == set(row_ids), label
    intervals = [interval for row_id in row_ids
                 for interval in source_intervals(rows[row_id], answer, question_id)]
    expected = [{**interval, 'referenceIndex': index,
                 **interval_result(interval['start'], interval['end'], ref, duration)}
                for interval in intervals for index, ref in enumerate(refs)]
    actual = item['intervalChecks']
    assert len(actual) == len(expected), label
    key = lambda row: (row['rowId'], row['lineNumber'], row['token'], row['start'], row['end'], row['referenceIndex'])
    assert len({key(row) for row in actual}) == len(actual), label
    for check, want in zip(sorted(actual, key=key), sorted(expected, key=key)):
        for field in ('rowId', 'lineNumber', 'token', 'start', 'end', 'referenceIndex'):
            assert check[field] == want[field], (label, field)
        assert type(check['referenceIndex']) is int, label
        for field in ('intersection', 'union', 'tiou', 'threshold'):
            close(check[field], want[field], (label, field))
        for field in ('tiouPass', 'sourceValid', 'pass'):
            assert type(check[field]) is bool and check[field] == want[field], (label, field)
        if 'width' in check:
            close(check['width'], check['end'] - check['start'], (label, 'width'))
        assert not {'coveragePass', 'widthPass', 'maximumWidth'} & set(check), label
    passed = [check for check in actual if check['pass']]
    assert item['matchedIntervals'] == passed, label
    assert item['value'] == int(bool(passed)), label
    return Fraction(item['value'], event_count)


def validate_report():
    data = load('data-v2.json')
    execution = load('execution-v2.json')
    truth = load('time-events.json')
    assert data['schemaVersion'] == truth['schemaVersion'] == 4
    truth_questions = {q['question']: q for q in truth['questions']}
    assert len(truth_questions) == len(truth['questions']) == 10 and set(truth_questions) == QUESTION_IDS
    time_events = {qid: indexed(q['events'], {f'{qid}-T{i:02d}' for i in range(1, len(q['events']) + 1)}, qid)
                   for qid, q in truth_questions.items()}
    assert all(time_events.values())
    time_count = sum(map(len, time_events.values()))
    assert execution['schemaVersion'] == 2
    assert data['defaultSystem'] == execution['defaultSystem']
    assert data['defaultSystem'] in data['systems']
    assert set(data['systems']) == set(execution['systems'])
    scoring = data['scoring']
    assert scoring['version'] == VERSION
    assert scoring['weights'] == WEIGHTS
    assert scoring['maximum'] == 100 and scoring['atomsCount'] == 60 + time_count
    assert scoring['timeEventsCount'] == time_count
    assert scoring['allowedAtomValues'] == [0, 1]
    assert scoring['deterministicPoints'] == 0 and scoring['hybridPoints'] == 10 and scoring['modelJudgedPoints'] == 90
    assert scoring['qa'] == {
        'questionsCount': 10, 'answerAtomsPerQuestion': 4, 'perAnswerAtom': 1.25,
        'timeAggregation': 'per_question_event_hit_ratio', 'perQuestion': 6,
    }
    assert scoring['manual'] == {
        'perAtom': 2, 'atomsCount': 20, 'dimensions': 4,
        'atomsPerDimension': 5, 'weightPerDimension': 10,
    }
    time_rule = scoring['timeRule']
    assert time_rule['sourceColumn'] == '源录像时间'
    assert time_rule['mappingBlindToTime'] is True
    assert time_rule['metric'] == 'temporal_iou' and time_rule['threshold'] == 0.5
    assert not {'minimumReferenceCoverage', 'maximumWidthMultiplier', 'maximumWidthExtraSeconds'} & set(time_rule)
    asset(data['source']['preview'])
    asset(data['source']['poster'])
    for name in ('TASK.zh-CN.md', 'questions.md', 'answers-template.md',
                 'SCORING.zh-CN.md', 'public-task.zip'):
        asset(name)

    for key, system in data['systems'].items():
        questions = indexed(system['qa'], QUESTION_IDS, key + ' questions')
        group_sums = dict.fromkeys(WEIGHTS, Fraction(0))
        for question_id, question in questions.items():
            facts = indexed(question['qaChecks'],
                            {f'{question_id}-F{i}' for i in range(1, 5)}, question_id)
            answer = sum(binary(item, item_id, 1.25) for item_id, item in facts.items())
            fixed_events = time_events[question_id]
            evidence = indexed(question['evidenceChecks'], fixed_events, question_id)
            time = sum((validate_time(item, fixed_events[item_id], question_id,
                                     data['source']['duration'], len(fixed_events), question['candidateAnswer'])
                        for item_id, item in evidence.items()), Fraction(0))
            summary = question['timeSummary']
            assert summary['events'] == len(fixed_events) and type(summary['events']) is int, question_id
            assert summary['hits'] == sum(item['value'] for item in evidence.values()) and type(summary['hits']) is int, question_id
            exact_fraction(summary['exactFraction'], time, question_id)
            close(summary['score'], time, question_id)
            scores = question['scores']
            expected = {'answer': answer, 'time': time, 'total': answer + time}
            assert set(scores) == set(expected) | {'max', 'maximum'}, question_id
            quarter_score(scores['answer'], question_id)
            for field, value in expected.items():
                close(scores[field], value, question_id)
            assert scores['maximum'] == scores['max'] == 6, question_id
            for group in ('answer', 'time'):
                group_sums[group] += Fraction(expected[group])

        manual = system['manual']
        expected_items = {f'{dim}-{i:02d}' for dim in DIMENSION_IDS for i in range(1, 6)}
        items = indexed(manual['items'], expected_items, key + ' manual items')
        for item_id, item in items.items():
            binary(item, item_id, 2)
            assert item['dimension'] == item_id[:3], item_id
            assert item['question'] in QUESTION_IDS, item_id
            assert item['manualPages'] and item['manualEvidence'].strip(), item_id
            assert item['proposition'].strip() and item['passCondition'].strip(), item_id
            assert item['boundary'].strip() and item['sourceEventIds'], item_id
        dimensions = indexed(manual['dimensions'], DIMENSION_IDS, key + ' dimensions')
        for dim_id, dimension in dimensions.items():
            fixed_ids = [f'{dim_id}-{i:02d}' for i in range(1, 6)]
            assert dimension['itemIds'] == fixed_ids, dim_id
            passed = sum(items[item_id]['value'] for item_id in fixed_ids)
            assert dimension['passedCount'] == passed, dim_id
            assert quarter_score(dimension['score'], dim_id) == passed * 2, dim_id
            assert dimension['weight'] == dimension['maximum'] == dimension['max'] == 10, dim_id
        manual_score = sum(item['score'] for item in items.values())
        assert quarter_score(manual['score'], key) == manual_score == sum(d['score'] for d in dimensions.values()), key
        assert manual['maximum'] == 40, key
        group_sums['manual'] = Fraction(manual_score)

        result = system['result']
        assert result['scoringVersion'] == VERSION and result['maximum'] == 100, key
        assert set(result['groups']) == set(WEIGHTS), key
        for group, maximum in WEIGHTS.items():
            value = result['groups'][group]
            close(value['score'], group_sums[group], (key, group))
            if group != 'time':
                quarter_score(value['score'], (key, group))
            else:
                exact_fraction(value['exactFraction'], group_sums[group], (key, group))
            assert value['maximum'] == maximum, (key, group)
            validate_display(value['scoreDisplay'], value['score'], (key, group))
        close(result['score'], sum(group_sums.values()), key)
        validate_display(result['scoreDisplay'], result['score'], key)

        delivery = system['delivery']
        assert delivery['pages'] == len(delivery['pageImages']) == len(delivery['pageTopics']), key
        assert len(set(delivery['pageImages'])) == delivery['pages'], key
        for item in items.values():
            assert all(type(p) is int and 1 <= p <= delivery['pages'] for p in item['manualPages']), item['id']
        for name, hash_name in (('pdf', 'pdfSha256'), ('docx', 'docxSha256'),
                                ('editableBundle', 'bundleSha256')):
            assert hashlib.sha256(asset(delivery[name]).read_bytes()).hexdigest() == delivery[hash_name], (key, name)
        for path in (delivery['pageImages'] + [delivery['answers'], delivery['report']]
                     + [i['src'] for i in manual.get('reviewImages', [])]):
            asset(path)
        print(f"{key}: {result['scoreDisplay']}/100, 60 answer/manual binary items + {time_count} time events, {delivery['pages']} pages; validated")
    return data


def main():
    validate_report()
    for name in ('index.html', 'case.css', 'app.js'):
        shutil.copyfile(CASE / 'report-v2-template' / name, SITE / name)
    print('Restored report-v2 UI; data, scores and original deliveries are unchanged.')


if __name__ == '__main__':
    main()
