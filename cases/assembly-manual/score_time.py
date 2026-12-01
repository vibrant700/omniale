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
    maximum_width = 2 * (b - a) + 4
    valid = 0 <= start < end
    coverage = max(0, min(end, b) - max(start, a)) / (b - a) if valid else 0
    coverage_pass = valid and coverage >= 0.5 - 1e-12
    width_pass = valid and width <= maximum_width + 1e-12
    return {'coverage': coverage, 'width': width, 'maximumWidth': maximum_width,
            'coveragePass': coverage_pass, 'widthPass': width_pass,
            'pass': coverage_pass and width_pass}
