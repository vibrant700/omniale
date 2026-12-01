"""Regression cases for AP ranking, duplicate locks, recall and thresholds."""
import unittest
from activitynet_localization import evaluate


class TemporalAPTests(unittest.TestCase):
    def test_perfect_and_no_predictions(self):
        golds = [[1, 2], [3, 4]]
        self.assertEqual(evaluate(golds, golds)['mean_ap'], 1)
        self.assertEqual(evaluate(golds, [])['mean_ap'], 0)

    def test_missing_target_reduces_recall(self):
        self.assertEqual(evaluate([[1, 2], [3, 4]], [[1, 2]])['mean_ap'], 0.5)

    def test_false_positive_ranking(self):
        golds, preds = [[1, 2]], [[5, 6], [1, 2]]
        self.assertEqual(evaluate(golds, preds, [0.9, 0.8])['mean_ap'], 0.5)
        self.assertEqual(evaluate(golds, preds, [0.8, 0.9])['mean_ap'], 1)

    def test_duplicate_not_double_matched(self):
        r = evaluate([[1, 2], [3, 4]], [[1, 2], [1, 2], [3, 4]], [0.9, 0.8, 0.7])
        self.assertAlmostEqual(r['mean_ap'], 5 / 6)
        self.assertEqual(r['threshold_results'][0]['false_positives'], 1)

    def test_threshold_grid(self):
        # IoU .625 passes .50/.55/.60; fails .65 and higher.
        r = evaluate([[1, 2]], [[1, 2.6]])
        self.assertAlmostEqual(r['mean_ap'], 0.3)
        self.assertEqual([x['ap'] for x in r['threshold_results']], [1, 1, 1, 0, 0, 0, 0, 0, 0, 0])

    def test_legacy_ties_are_declared(self):
        r = evaluate([[1, 2]], [[1, 2]])
        self.assertIn('legacy_equal', r['confidence_source'])
        self.assertEqual(r['prediction_confidences'], [1.0])
        with self.assertRaises(ValueError):
            evaluate([[1, 2]], [[1, 2]], [float('nan')])


if __name__ == '__main__':
    unittest.main()
