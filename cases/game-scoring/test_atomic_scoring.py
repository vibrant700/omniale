"""Boundary and evidence-validation regression checks (no media regeneration)."""
import unittest
from atomic_scoring import PRODUCTION, production, synchronization


class AtomicScoringTest(unittest.TestCase):
    def test_inclusive_timing_boundaries_and_missing_clock(self):
        clocks = [{'a':0,'b':v} for v in [.5, .500001, 1.5, 1.500001, None]]
        result = synchronization(clocks, ['a','b'])
        self.assertEqual([r['points'] for r in result['checks']], [2,1,1,0,0])
        self.assertEqual(result['points'],4)

    def test_invalid_measurements_cannot_pass(self):
        for value in [True, float('nan'), float('inf'), -1, '0.1']:
            with self.subTest(value=value), self.assertRaises(ValueError):
                synchronization([{'a':0,'b':value}]*5, ['a','b'])

    def test_every_production_point_requires_a_boolean(self):
        values = {key:True for key, _, _ in PRODUCTION}
        self.assertEqual(production(values)['points'],10)
        for key in values:
            single_fail = values | {key:False}
            self.assertEqual(production(single_fail)['points'],9)
        with self.assertRaises(ValueError): production(values | {'windows':1})
        with self.assertRaises(ValueError): production({})
        with self.assertRaises(ValueError): production(values | {'extra':True})


if __name__ == '__main__': unittest.main()
