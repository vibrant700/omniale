"""Ten binary checks: visual opening, eight clock readings, visual ending."""
import argparse
import json
from pathlib import Path


def synchronization(observations):
    players, samples = observations['players'], observations['samples']
    if not players or len(set(players)) != len(players):
        raise ValueError('Expected distinct player IDs')
    if len(samples) != 10 or [row['kind'] for row in samples] != ['opening']+['clock']*8+['ending']:
        raise ValueError('Expected opening, eight clocks, ending, in that order')
    if len({row['frame'] for row in samples}) != 10 or any(
        a['frame'] >= b['frame'] for a,b in zip(samples,samples[1:])
    ):
        raise ValueError('Checkpoints must be distinct and chronological')
    checks=[]
    for row in samples:
        if set(row['present']) != set(players) or any(type(v) is not bool for v in row['present'].values()):
            raise ValueError('Each checkpoint needs an explicit presence observation for every view')
        complete=all(row['present'].values())
        if row['kind']=='clock':
            clocks=row['clock_s']
            if set(clocks)!=set(players):
                raise ValueError('Clock observations must cover every player')
            readable=all(type(v) is int and v>=0 for v in clocks.values())
            passed=complete and readable and len(set(clocks.values()))==1
        else:
            stages=row['interface']
            if set(stages)!=set(players):
                raise ValueError('Endpoint interface observations must cover every player')
            passed=complete and all(isinstance(v,str) and v for v in stages.values()) and len(set(stages.values()))==1
        checks.append(dict(row,points=int(row['verified'] is True and passed),maximum_points=1))
    return dict(version='game-sync-ten-checkpoints-20261201',points=sum(row['points'] for row in checks),
        maximum_points=10,binary_passed=sum(row['points'] for row in checks),binary_total=10,
        clock_checkpoints=8,visual_endpoint_checkpoints=2,formula='sum of ten binary checkpoint scores',
        selection=observations['selection'],checks=checks,
        scope='Coarse sampled clock agreement and opening/ending completeness; not subsecond or frame-accurate synchronization.',
        evaluation_roles=dict(endpoints='AI evaluation assistant inspects actual opening and ending interfaces',
                              clock_observations='AI evaluation assistant reads visible integer game clocks',
                              calculation='Script compares reviewed clock integers and sums binary results'))


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('observations',type=Path)
    parser.add_argument('--output',type=Path,required=True)
    args=parser.parse_args()
    score=synchronization(json.loads(args.observations.read_text(encoding='utf-8')))
    args.output.write_text(json.dumps(score,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
