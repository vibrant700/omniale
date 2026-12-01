"""Verify public references, score wiring, packages and media metadata."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import argparse
import json
import re
import subprocess
import zipfile
from score_case import calculate

HERE=Path(__file__).resolve().parent;REPO=HERE.parents[1];SITE=REPO/'docs/drum-av-repair'

class Links(HTMLParser):
    def __init__(self):super().__init__();self.targets=[];self.ids=set();self.text=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if a.get('id'):self.ids.add(a['id'])
        for k in ['href','src','poster']:
            if a.get(k):self.targets.append(a[k])
    def handle_data(self,data):self.text.append(data)

def main():
    ap=argparse.ArgumentParser();ap.add_argument('--ffprobe',type=Path,required=True);args=ap.parse_args()
    doc=(SITE/'index.html').read_text(encoding='utf-8');links=Links();links.feed(doc)
    for target in links.targets:
        u=urlsplit(target)
        if u.scheme:continue
        if not u.path:assert not u.fragment or u.fragment in links.ids,target
        else:assert (SITE/unquote(u.path)).exists(),target
    assert doc.index('本题难点')<doc.index('可解性')<doc.index('id="scoring"')
    assert not re.search(r'重建.{0,12}90|待人工|有待.{0,8}复核|待定|@@',doc)
    data=json.loads((SITE/'assets/case-data.json').read_text(encoding='utf-8'))
    score=json.loads((SITE/'assets/score-summary.json').read_text(encoding='utf-8'))
    assert data['total']==score['grand_total_100'] and len(data['regions'])==5
    assert sum(score['weights'].values())==100
    assert score==calculate()
    assert score['grand_total_100']==62.0 and score['localization_10']==10.0
    assert score['localization_mean_ap']==1.0
    assert len(score['localization_activitynet']['threshold_results'])==10
    assert [score[k] for k in ['correspondence_50','blending_20','quality_20']]==[31,13,8]
    assert (score['deterministic_points'],score['model_judged_points'])==(10,90)
    assert score['perceptual_item_count']==89 and score['event_item_count']==49
    assert '音视频如何共同约束任务' in doc and '原理与依据' in doc
    assert all(s in doc for s in ['B1 ·','B4 ·','M1 ·','M4 ·','音频制作质量'])
    assert not any(s in doc for s in ['65.33','61.99','20W/(5+P)','0.25或0.5','PAM','探针','同源音色与无新增伪影'])
    assert not score['reference_audio_in_scored_metrics']
    for r in data['regions']:
        assert abs(sum(r['scores'][k] for k in ['correspondence','blending','quality'])-r['scores']['total'])<.006
        for p in r['media'].values():assert (SITE/p).exists(),p
    with zipfile.ZipFile(SITE/'assets/candidate.zip') as z:
        assert set(z.namelist())=={'candidate/TASK.md','candidate/TOOLS.md','candidate/media/test_corrupted.mp4','candidate/media/test_corrupted.wav'}
    with zipfile.ZipFile(SITE/'assets/task-format.zip') as z:
        assert set(z.namelist())=={'instruction.md','environment/materials/format.md','environment/materials/changes.schema.json'}
        assert z.read('instruction.md')==(SITE/'assets/task-definition/instruction.md').read_bytes()
        assert len(re.findall(r'^## ',z.read('instruction.md').decode('utf-8'),re.M))==6
        schema=json.loads(z.read('environment/materials/changes.schema.json'))
        assert 'confidence' in schema['$defs']['detection']['required']
        assert schema['$defs']['interval']['required']==['start_s','end_s']
    assert 'id="acceptance-layers"' in doc and '统一路径与交付格式' in doc
    with zipfile.ZipFile(SITE/'assets/reaper-project.zip') as z:
        project=z.read('repair.rpp').decode('utf-8');names=set(z.namelist())
        refs=re.findall(r'^\s*FILE\s+"([^"]+)"',project,re.M)
        assert len(refs)==173
        for ref in refs:assert ref in names and not ref.startswith(('/', '\\')) and not re.match('^[A-Za-z]:',ref),ref
    media=[]
    for p in [SITE/'assets/input.mp4',SITE/'assets/repaired-preview.mp4',*sorted((SITE/'assets/clips').glob('*.mp4'))]:
        cp=subprocess.run([str(args.ffprobe),'-v','error','-show_entries','format=duration:stream=codec_type,codec_name,sample_rate,channels','-of','json',str(p)],capture_output=True,check=True)
        info=json.loads(cp.stdout);streams=info['streams'];audio=[s for s in streams if s['codec_type']=='audio']
        assert len(audio)==1 and audio[0]['codec_name']=='aac' and audio[0]['sample_rate']=='48000' and audio[0]['channels']==2,p
        media.append(dict(file=p.name,duration=info['format']['duration'],audio='48k stereo AAC'))
    assert len(media)==17
    assert all(p.stat().st_size<100*1024**2 for p in SITE.rglob('*') if p.is_file())
    print(json.dumps(dict(passed=True,relative_targets=len(links.targets),project_references=173,candidate_files=4,browser_videos=media),ensure_ascii=False,indent=2))

if __name__=='__main__':main()
