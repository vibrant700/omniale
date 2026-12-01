"""Validate the reviewed schema 3 results, then restore the report-v2 UI.

No private run files or API calls are needed. This script does not change scores.
"""
import hashlib
import json
import math
import shutil
from pathlib import Path

CASE = Path(__file__).resolve().parent
SITE = CASE.parents[1] / 'docs' / 'assembly-manual'
VERSION = '2.8-atomic-answer50-time10-manual40'
WEIGHTS = {'answer': 50, 'time': 10, 'manual': 40}
QUESTION_IDS = {f'Q{i:02d}' for i in range(1, 11)}
DIMENSION_IDS = ('M02', 'M04', 'M07', 'M08')
REFERENCES = {
    'Q01': (281, 577.347, 581.5),
    'Q02': (33, 72.718, 76.665),
    'Q03': (146, 311.982, 317.4),
    'Q04': (172, 354.888, 357.412),
    'Q05': (403, 799.788, 803.4),
    'Q06': (395, 782.429, 784.494),
    'Q07': (731, 953.095, 954.625),
    'Q08': (317, 639.864, 643.443),
    'Q09': (524, 1044.982, 1046.918),
    'Q10': (381, 749.4, 751.559),
}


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


def score_display(value):
    return f'{value:g}'


def binary(item, expected_id, weight):
    assert item['id'] == expected_id, expected_id
    assert type(item['value']) is int and item['value'] in (0, 1), expected_id
    assert quarter_score(item['weight'], expected_id) == quarter_score(item['maximum'], expected_id) == weight, expected_id
    assert quarter_score(item['score'], expected_id) == item['value'] * weight, expected_id
    assert item['status'] == ('pass' if item['value'] else 'fail'), expected_id
    assert item['reason'].strip(), expected_id
    return item['score']


def validate_time(item, question_id, duration):
    event_id, start, end = REFERENCES[question_id]
    assert item['reference'] == {'eventId': event_id, 'start': start, 'end': end}, item['id']
    midpoint = (start + end) / 2
    intervals = item['eligibleIntervals']
    for interval in intervals:
        assert interval['columnHeader'] == '源录像时间', item['id']
        assert 0 <= interval['start'] <= interval['end'] <= duration, item['id']
        assert interval['rowId'].startswith(question_id + '.'), item['id']
        assert interval['lineNumber'] > 0 and interval['token'], item['id']
    matched = [i for i in intervals if i['start'] - 1 <= midpoint <= i['end'] + 1]
    assert item['matchedIntervals'] == matched, item['id']
    assert item['value'] == int(bool(matched)), item['id']
    # This diagnostic length filter never changes the official legacy result.
    strict20 = int(any(i['end'] - i['start'] <= 20 for i in matched))
    assert item['strict20Comparison'] == strict20, item['id']
    assert item['legacyLengthAdapterAffected'] == bool(item['value'] and not strict20), item['id']


def validate_report():
    data = load('data-v2.json')
    execution = load('execution-v2.json')
    assert data['schemaVersion'] == 3
    assert execution['schemaVersion'] == 2
    assert data['defaultSystem'] == execution['defaultSystem']
    assert data['defaultSystem'] in data['systems']
    assert set(data['systems']) == set(execution['systems'])
    scoring = data['scoring']
    assert scoring['version'] == VERSION
    assert scoring['weights'] == WEIGHTS
    assert scoring['maximum'] == 100 and scoring['atomsCount'] == 70
    assert scoring['allowedAtomValues'] == [0, 1]
    assert scoring['deterministicPoints'] == 10 and scoring['modelJudgedPoints'] == 90
    assert scoring['qa'] == {
        'questionsCount': 10, 'answerAtomsPerQuestion': 4, 'perAnswerAtom': 1.25,
        'timeAtomsPerQuestion': 1, 'perQuestion': 6,
    }
    assert scoring['manual'] == {
        'perAtom': 2, 'atomsCount': 20, 'dimensions': 4,
        'atomsPerDimension': 5, 'weightPerDimension': 10,
    }
    time_rule = scoring['timeRule']
    assert time_rule['toleranceSeconds'] == 1
    assert time_rule['sourceColumn'] == '源录像时间'
    assert time_rule['maximumIntervalSeconds'] is None
    assert time_rule['requirePrimaryLabel'] is False
    assert time_rule['submittedEvidenceOnly'] is True
    assert time_rule['clipOrRewriteIntervals'] is False
    asset(data['source']['preview'])
    asset(data['source']['poster'])
    for name in ('TASK.zh-CN.md', 'questions.md', 'answers-template.md',
                 'SCORING.zh-CN.md', 'public-task.zip'):
        asset(name)

    for key, system in data['systems'].items():
        questions = indexed(system['qa'], QUESTION_IDS, key + ' questions')
        group_sums = dict.fromkeys(WEIGHTS, 0)
        for question_id, question in questions.items():
            facts = indexed(question['qaChecks'],
                            {f'{question_id}-F{i}' for i in range(1, 5)}, question_id)
            answer = sum(binary(item, item_id, 1.25) for item_id, item in facts.items())
            evidence = indexed(question['evidenceChecks'],
                               {question_id + '-T'}, question_id)
            time = binary(evidence[question_id + '-T'], question_id + '-T', 1)
            validate_time(evidence[question_id + '-T'], question_id, data['source']['duration'])
            scores = question['scores']
            expected = {'answer': answer, 'time': time, 'total': answer + time}
            assert set(scores) == set(expected) | {'max', 'maximum'}, question_id
            assert all(quarter_score(scores[k], question_id) == v for k, v in expected.items()), question_id
            assert scores['maximum'] == scores['max'] == 6, question_id
            for group in ('answer', 'time'):
                group_sums[group] += expected[group]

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
        group_sums['manual'] = manual_score

        result = system['result']
        assert result['scoringVersion'] == VERSION and result['maximum'] == 100, key
        assert set(result['groups']) == set(WEIGHTS), key
        for group, maximum in WEIGHTS.items():
            value = result['groups'][group]
            assert quarter_score(value['score'], (key, group)) == group_sums[group], (key, group)
            assert value['maximum'] == maximum, (key, group)
            assert value['scoreDisplay'] == score_display(value['score']), (key, group)
        assert quarter_score(result['score'], key) == sum(group_sums.values()), key
        assert result['scoreDisplay'] == score_display(result['score']), key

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
        print(f"{key}: {result['scoreDisplay']}/100, 70 binary items, {delivery['pages']} pages; validated")
    return data


def main():
    validate_report()
    for name in ('index.html', 'case.css', 'app.js'):
        shutil.copyfile(CASE / 'report-v2-template' / name, SITE / name)
    print('Restored report-v2 UI; data, scores and original deliveries are unchanged.')


if __name__ == '__main__':
    main()
