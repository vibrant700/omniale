import copy
import unittest

from sync_checklist import synchronization


def complete_observations():
    samples=[]
    for index,kind in enumerate(['opening']+['clock']*8+['ending']):
        row=dict(index=index+1,kind=kind,frame=index*100,verified=True,present=dict(a=True,b=True))
        if kind=='clock': row['clock_s']=dict(a=index*10,b=index*10)
        else: row['interface']=dict(a=kind,b=kind)
        samples.append(row)
    return dict(players=['a','b'],samples=samples,selection='Fixed before scoring')


class ChecklistTests(unittest.TestCase):
    def test_two_endpoints_and_eight_clocks_total_ten(self):
        score=synchronization(complete_observations())
        self.assertEqual(score['points'],10)
        self.assertEqual(score['clock_checkpoints'],8)
        self.assertEqual(score['visual_endpoint_checkpoints'],2)

    def test_different_seconds_fail_without_tolerance(self):
        observations=complete_observations()
        observations['samples'][4]['clock_s']['b']+=1
        score=synchronization(observations)
        self.assertEqual(score['points'],9)
        self.assertEqual(score['checks'][4]['points'],0)

    def test_missing_window_unreadable_or_unverified_is_zero(self):
        observations=complete_observations()
        observations['samples'][0]['present']['b']=False
        observations['samples'][1]['clock_s']['b']=None
        observations['samples'][2]['verified']=False
        score=synchronization(observations)
        self.assertEqual(score['points'],7)
        self.assertEqual(score['binary_total'],10)

    def test_different_endpoint_interfaces_fail(self):
        observations=complete_observations()
        observations['samples'][-1]['interface']['b']='still_playing'
        self.assertEqual(synchronization(observations)['points'],9)

    def test_wrong_count_or_duplicate_frame_rejected(self):
        observations=complete_observations()
        duplicate=copy.deepcopy(observations)
        duplicate['samples'][2]['frame']=duplicate['samples'][1]['frame']
        with self.assertRaises(ValueError): synchronization(duplicate)
        observations['samples'].pop()
        with self.assertRaises(ValueError): synchronization(observations)


if __name__=='__main__':
    unittest.main()
