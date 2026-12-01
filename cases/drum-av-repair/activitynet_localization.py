"""Single-class ActivityNet temporal detection AP, implemented in stdlib Python.

Algorithm reference (official Pascal-VOC-style interpolated AP and greedy locks):
https://github.com/activitynet/ActivityNet/blob/82304fa9f4a7219421df13dae6347a445c4cf5bc/Evaluation/eval_detection.py
https://github.com/activitynet/ActivityNet/blob/82304fa9f4a7219421df13dae6347a445c4cf5bc/Evaluation/utils.py

Adaptation: one video and one class (incorrect drum audio). Equal confidence is
resolved by input order. Legacy predictions have no confidence; they are given
equal evaluation scores of 1.0, not represented as model-reported confidence.
"""
import math

OFFICIAL_COMMIT = '82304fa9f4a7219421df13dae6347a445c4cf5bc'
OFFICIAL_URL = f'https://github.com/activitynet/ActivityNet/blob/{OFFICIAL_COMMIT}/Evaluation/eval_detection.py'
# Same floating-point grid as numpy.linspace(0.5, 0.95, 10).
THRESHOLDS = tuple(0.5 + i * ((0.95 - 0.5) / 9) for i in range(9)) + (0.95,)


def tiou(a, b):
    intersection = max(0, min(a[1], b[1]) - max(a[0], b[0]))
    union = (a[1] - a[0]) + (b[1] - b[0]) - intersection
    return intersection / union


def interpolated_ap(precision, recall):
    """VOC continuous interpolated precision envelope integrated over recall."""
    p = [0.0, *precision, 0.0]
    r = [0.0, *recall, 1.0]
    for i in range(len(p) - 2, -1, -1):
        p[i] = max(p[i], p[i + 1])
    return sum((r[i] - r[i - 1]) * p[i]
               for i in range(1, len(r)) if r[i] != r[i - 1])


def evaluate(golds, preds, confidences=None):
    if not golds:
        raise ValueError('AP requires at least one ground-truth event')
    for start, end in [*golds, *preds]:
        if not all(math.isfinite(x) for x in (start, end)) or not 0 <= start < end <= 87:
            raise ValueError('Invalid video interval')
    legacy = confidences is None
    if legacy:
        confidences = [1.0] * len(preds)
    if len(confidences) != len(preds) or any(
        isinstance(x, bool) or not math.isfinite(x) or not 0 <= x <= 1 for x in confidences
    ):
        raise ValueError('Each prediction requires finite confidence in [0, 1]')
    order = sorted(range(len(preds)), key=lambda i: (-confidences[i], i))
    threshold_results = []
    for threshold in THRESHOLDS:
        locked = set()
        tp = fp = 0
        precision, recall, ranked = [], [], []
        for i in order:
            overlaps = [tiou(preds[i], g) for g in golds]
            match = next((j for j in sorted(range(len(golds)), key=lambda j: (-overlaps[j], j))
                          if overlaps[j] >= threshold and j not in locked), None)
            if match is None:
                fp += 1
            else:
                locked.add(match)
                tp += 1
            precision.append(tp / (tp + fp))
            recall.append(tp / len(golds))
            ranked.append(dict(prediction_index=i, confidence=confidences[i],
                               target_index=match, true_positive=match is not None,
                               matched_tiou=overlaps[match] if match is not None else None))
        threshold_results.append(dict(tiou_threshold=round(threshold, 2),
                                      ap=interpolated_ap(precision, recall),
                                      true_positives=tp, false_positives=fp,
                                      precision=precision, recall=recall, ranked_predictions=ranked))
    mean_ap = sum(r['ap'] for r in threshold_results) / len(THRESHOLDS)
    return dict(
        benchmark_protocol='ActivityNet temporal action detection, single-class adaptation',
        class_name='incorrect_drum_audio', video_count=1, class_count=1,
        official_reference=OFFICIAL_URL, official_commit=OFFICIAL_COMMIT,
        thresholds=[round(x, 2) for x in THRESHOLDS],
        mean_ap=mean_ap, score_10=10 * mean_ap,
        confidence_source=('legacy_equal_evaluation_scores_not_model_confidence' if legacy
                           else 'submission_confidence'),
        prediction_confidences=confidences,
        tie_break='equal scores: original submission order; equal IoU: target order',
        threshold_results=threshold_results,
    )
