"""Aggregate frozen reviewed outcomes; makes no model call or audio comparison."""
from pathlib import Path
import argparse
import hashlib
import json
from decimal import Decimal, ROUND_HALF_UP

HERE = Path(__file__).resolve().parent
B_KEYS = ['B1_entry', 'B2_exit', 'B3_no_break', 'B4_phrase_flow']
M_KEYS = ['M1_freq_balance', 'M2_spatial_reverb', 'M3_no_machine_gun', 'M4_no_stack_dsp_artifact']


def tiou(a, b):
    intersection = max(0, min(a[1], b[1]) - max(a[0], b[0]))
    union = max(a[1], b[1]) - min(a[0], b[0])
    return intersection / union


def calculate(source=HERE / 'review-outcomes.json'):
    raw = source.read_bytes()
    review = json.loads(raw)
    golds = review['localization']['targets']
    preds = review['localization']['predictions']
    if len(golds) != 5:
        raise ValueError('Five target regions required')
    for start, end in golds + preds:
        if not 0 <= start < end <= 87:
            raise ValueError('Invalid interval')
    dp = {0: 0.0}
    for pred in preds:
        updated = dict(dp)
        for mask, score in dp.items():
            for i, gold in enumerate(golds):
                if not mask & (1 << i):
                    key = mask | (1 << i)
                    updated[key] = max(updated.get(key, 0), score + tiou(gold, pred))
        dp = updated
    matching = max(dp.values())
    localization = 20 * matching / (len(golds) + len(preds))
    totals = dict(correspondence=0, blending=0, quality=0)
    per_spot = {}
    for i in range(1, 6):
        eid = f'E{i}'
        spot = review['spots'][eid]
        event_keys = [f'{eid}_C{j:02d}' for j in range(1, 10 if eid == 'E3' else 11)]
        result = {}
        for group, keys, maximum in [
            ('correspondence', event_keys, 10),
            ('blending', B_KEYS, 4),
            ('quality', M_KEYS, 4),
        ]:
            items = spot[group]
            if set(items) != set(keys):
                raise ValueError(f'Unexpected items: {eid} {group}')
            subtotal = 0
            scored = {}
            for key in keys:
                weight = 2 if key == 'E3_C09' else 1
                value = items[key]
                if type(value) is not int or value not in (0, weight):
                    raise ValueError(f'Invalid saved outcome: {key}={value}')
                subtotal += value
                scored[key] = dict(score=value, maximum=weight)
            result[group] = dict(maximum=maximum, subtotal=subtotal, items=scored)
            totals[group] += subtotal
        result['spot_total_18'] = sum(result[k]['subtotal'] for k in totals)
        result['evidence'] = spot['evidence']
        per_spot[eid] = result
    total = float(Decimal(str(localization + sum(totals.values()))).quantize(Decimal('.01'), rounding=ROUND_HALF_UP))
    return dict(
        protocol='drum-final-10-50-20-20-6199',
        scoring_mode='saved_event_checklist_and_context_listening',
        source_review_sha256=hashlib.sha256(raw).hexdigest(),
        judge_roles=dict(localization='deterministic optimal one-to-one temporal IoU matching',
                         perceptual=review['reviewer_model']),
        reference_audio_in_scored_metrics=False,
        reference_audio_in_annotation=review['reference_audio_in_annotation'],
        deterministic_points=10,
        model_judged_points=90,
        weights=dict(localization=10, correspondence=50, blending=20, quality=20),
        localization_10=round(localization, 4),
        localization_mIoU=round(matching / 5, 6),
        correspondence_50=totals['correspondence'],
        blending_20=totals['blending'],
        quality_20=totals['quality'],
        grand_total_100=total,
        perceptual_item_count=89,
        event_item_count=49,
        event_points=50,
        roll_item='E3_C09: one 2-point item (2 or 0), not two independent binary items',
        aggregation='Direct sum of saved outcomes; no scale conversion or new model review.',
        per_spot=per_spot,
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--review', type=Path, default=HERE / 'review-outcomes.json')
    ap.add_argument('--output', type=Path)
    args = ap.parse_args()
    result = calculate(args.review)
    if args.output:
        args.output.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({k: v for k, v in result.items() if k != 'per_spot'}, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
