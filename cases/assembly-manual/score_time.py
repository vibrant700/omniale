"""Deterministic interval checks after time-blind event/row assignment.

All inputs use seconds from the original video. This module neither assigns
rows to events nor changes any submitted interval or reference boundary.
"""
from math import isfinite


def evaluate_interval(start, end, reference):
    a, b = reference['start'], reference['end']
    assert all(type(x) in (int, float) and isfinite(x) for x in (start, end, a, b))
    assert 0 <= a < b
    width = end - start
    valid = 0 <= start < end
    intersection = max(0, min(end, b) - max(start, a)) if valid else 0
    union = width + (b - a) - intersection if valid else 0
    tiou = intersection / union if valid else 0
    tiou_pass = valid and tiou >= 0.5 - 1e-12
    return {'intersection': intersection, 'union': union, 'tiou': tiou,
            'width': width, 'threshold': 0.5, 'tiouPass': tiou_pass,
            'pass': tiou_pass}
