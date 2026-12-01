"""Build the Phoenix case from allowlisted inputs, sealed deliveries and completed measurements."""
import argparse
import hashlib
import html
import json
from pathlib import Path
import re
import shutil
import zipfile

from PIL import Image

HERE=Path(__file__).resolve().parent
FRAMES=[0,20,40,60,80,99,119,139,159,179]
INPUTS=['TASK.md','ENVIRONMENT.md','cameras.json','timeline.json','scene_setup.json','ASSET-ATTRIBUTION.txt','INPUT-USE.md']
INPUTS += [f'reference/{v}.mp4' for v in ['I1','I2','I3']]
WEIGHTS={'geometry':40,'visual':40,'audio':20}

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def read(p):return json.loads(p.read_text(encoding='utf-8-sig'))
def write(p,obj):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
def esc(s):return html.escape(str(s),quote=True)
def zipped(path,items):
    with zipfile.ZipFile(path,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
        for name,p in sorted(items.items()):
            info=zipfile.ZipInfo(name,date_time=(2026,11,27,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED
            info.external_attr=0o100644<<16;z.writestr(info,p.read_bytes())
    with zipfile.ZipFile(path) as z:assert z.testzip() is None and set(z.namelist())==set(items)

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--archive',required=True,type=Path)
    parser.add_argument('--reference-archive',required=True,type=Path)
    parser.add_argument('--repo',type=Path,default=HERE.parents[2])
    args=parser.parse_args();case=args.archive.resolve();reference=args.reference_archive.resolve();repo=args.repo.resolve()
    site=repo/'docs/phoenix-reconstruction';site.mkdir(parents=True,exist_ok=True)
    assets=site/'assets';assets.mkdir(exist_ok=True)
    models=read(HERE/'models.json');assert models
    freeze=read(case/'runs'/models[0]['run']/'input-freeze.json')
    candidate=case/'candidate'
    assert set(freeze['candidate'])==set(INPUTS)
    for name in INPUTS:
        p=candidate/name;assert sha(p)==freeze['candidate'][name]['sha256'],name
        dest=assets/name;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(p,dest)
    zipped(assets/'agent-input.zip',{n:candidate/n for n in INPUTS})
    write(assets/'input-manifest.json',{'version':'phoenix-multiview-v3','files':freeze['candidate'],'archive_sha256':sha(assets/'agent-input.zip'),'original_experiment_input':True})
    for view in ['I1','I2','I3']:
        rgba=Image.open(reference/f'public/reference/{view}/0000.png').convert('RGBA')
        bg=Image.new('RGBA',rgba.size,(32,38,48,255));bg.alpha_composite(rgba)
        bg.convert('RGB').save(assets/f'reference/{view}-poster.jpg',quality=92)
    first_eval=case/'runs'/models[0]['run']/'evaluation'
    source_protocol=read(first_eval/'PROTOCOL.json')
    keys=['fps','frames','frame_count','duration_s','reference_diagonal','F1_surface_sample_count_per_merged_surface','surface_seed_reference','surface_seed_candidate','alpha_threshold','alpha_geometry','surface_visibility','geometry_objects','silhouette_views','silhouette','appearance_source','appearance_crop','appearance_region','SSIM','aggregation','appearance_crop_policy']
    protocol={k:source_protocol[k] for k in keys}
    protocol['surface_sample_count_per_merged_surface']=protocol.pop('F1_surface_sample_count_per_merged_surface')
    protocol.update(revision='phoenix-geometry40-visual40-audio20-r1',task_version='phoenix-multiview-v3',weights=WEIGHTS,
                    score_formula='40*mean(exp(-14*symmetric_surface_Chamfer/reference_diagonal)) + 40*(0.7*clip(mean_foreground_RGB_SSIM_T1,0,1)+0.3*mean_IoU_four_views) + audio_20', geometry_protocol='Original alpha-valid input-visible surface sample-to-full-opposite-surface Chamfer; 50000 area samples; fixed seeds, world coordinates and time.', geometry_score='40*mean_frame(exp(-14*d_t/D)); d_t is half the sum of the two directed visible-sample mean distances; D is the fixed reference animation union AABB diagonal.', deterministic_points=80, perceptual_review_points=20, bbox_scored=False, upstream_reference={'repository':'https://github.com/rdi-berkeley/agents-last-exam','commit':'2e91edd3cd26baa35a38127c90c8e5241dfbe62f','task':'visual_media/blender_character_reconstruction_from_multiview_01','adaptation':'Borrow distance mapping and 70/30 SSIM+IoU combination; retain original Phoenix alpha surface sampling, foreground RGB SSIM of delivered T1 and four-view alpha IoU.'}, posthoc_revision=True,audio={'items':10,'points_per_pass':2,'duration_s':6,'mechanism':'Full submitted audio-video checklist with timestamped evidence; assess actual submitted motion.'})
    write(assets/'protocol.json',protocol)
    source=(HERE/'SCORING.md').read_text(encoding='utf-8')
    (assets/'SCORING.md').write_text(source,encoding='utf-8')
    checklist=[]
    for line in source.splitlines():
        if re.match(r'\| A\d+ \|',line):
            cells=[c.strip() for c in line.strip('|').split('|')]
            checklist.append(f'<tr><td>{esc(cells[0])} · {esc(cells[1])}</td><td>{esc(cells[2])}</td><td>2</td></tr>')
    assert len(checklist)==10
    rows=[];options=[];panels=[];execution=[];analysis=[]
    for index,model in enumerate(models):
        assert model['public_result_scope']=='objective_metrics_and_user_supplied_audio_review' and model['audio_score_adopted']
        ident=model['id'];label=model['label'];run=case/'runs'/model['run'];evaluation=run/'evaluation';delivery=run/'remote-delivery'
        record=read(run/'run_record.json');manifest=read(run/'delivery-manifest.json')['files']
        verify=read(evaluation/'final-verification.json');audit=read(evaluation/'reaper-engineering-audit.json')
        assert record['status']=='solver_finished' and record['candidate_unchanged'] and record['submission_stable']
        assert verify['video']['full_decode_passed'] and verify['stem_reconstruction']['passed'] and audit['passed']
        dest=site/'results'/ident;dest.mkdir(parents=True,exist_ok=True)
        allow={}
        for name,item in manifest.items():
            p=delivery/name;assert p.is_file() and not p.is_symlink() and sha(p)==item['sha256'] and p.stat().st_size==item['bytes']
            assert not Path(name).is_absolute() and '..' not in Path(name).parts
            assert Path(name).suffix.lower() in {'.blend','.mp4','.rpp','.wav','.ogg','.txt','.md'},name
            target=dest/name;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(p,target);allow[name]=p
        zipped(dest/'delivery.zip',allow)
        objective_dir=run/model['objective_review_dir']
        objective=read(objective_dir/'score.json')
        assert objective['scoring_revision']==protocol['revision'] and objective['frames']==FRAMES
        assert objective['model']==model['model'] and objective['effort']==model['effort']
        assert objective['maxima']['geometry']==40 and objective['maxima']['visual']==40 and not objective['bbox_scored']
        shutil.copyfile(objective_dir/'geometry_metrics.json',dest/'geometry_metrics.json')
        shutil.copyfile(objective_dir/'render_metrics.json',dest/'visual_metrics.json')
        shutil.copyfile(evaluation/'image_metrics.json',dest/'image_metrics.json')
        raw={'mean_Chamfer_score':objective['raw_means']['geometry_Chamfer_exponential_score'],
             'mean_symmetric_surface_Chamfer':objective['raw_means']['symmetric_visible_surface_Chamfer'],
             'mean_normalized_Chamfer':objective['raw_means']['normalized_Chamfer'],
             'mean_IoU':objective['raw_means']['original_alpha_IoU_four_views'],
             'mean_RGB_SSIM':objective['raw_means']['original_foreground_RGB_SSIM_T1']}
        scores={k:objective['scores'][k] for k in ['geometry','visual','non_audio_subtotal']}
        assert abs(scores['geometry']-40*raw['mean_Chamfer_score'])<1e-10
        assert abs(scores['visual']-40*(.7*max(0,min(1,raw['mean_RGB_SSIM']))+.3*raw['mean_IoU']))<1e-10
        assert abs(scores['geometry']+scores['visual']-scores['non_audio_subtotal'])<1e-10
        review_snapshot=run/model['audio_review_snapshot'];audio_report=read(review_snapshot)
        assert sha(review_snapshot)==objective['audio_source_report_sha256']
        assert audio_report['status']=='scored' and len(audio_report['items'])==10
        assert {x['id'] for x in audio_report['items']}=={f'A{k}' for k in range(1,11)}
        assert audio_report['total']==sum(x['score'] for x in audio_report['items'])==7
        assert audio_report['media_access']['media_sha256']['T1.mp4']==sha(delivery/'T1.mp4')
        factor=WEIGHTS['audio']/model['audio_original_maximum']
        audio_items=[{**x,'original_score':x['score'],'score':x['score']*factor,'maximum':2} for x in audio_report['items']]
        assert all(x['score'] in [0,2] for x in audio_items)
        scores['audio']=audio_report['total']*factor;scores['full_total_100']=scores['non_audio_subtotal']+scores['audio']
        review_public=dest/'gemini-neon-audio';review_public.mkdir(exist_ok=True)
        shutil.copyfile(review_snapshot,review_public/'audio-review-original.json')
        shutil.copyfile(HERE/model['audio_prompt_snapshot'],review_public/'prompt.md')
        weighted_review={'review_type':'user_supplied_model_review_weighted','requested_model':audio_report['requested_model'],'reviewer_identity':audio_report['reviewer_identity'],
                         'adopted_for_page_at_user_request':True,'original_report':'audio-review-original.json','original_report_sha256':sha(review_snapshot),
                         'prompt_sha256':sha(review_public/'prompt.md'),'original_total':audio_report['total'],'original_maximum':model['audio_original_maximum'],
                         'total':scores['audio'],'maximum':20,'items':audio_items,'human_review_confirmed':audio_report['human_review_confirmed'],
                         'calibration_check':audio_report['calibration_check'],'raw_execution_trace_provided':False}
        write(review_public/'audio-score.json',weighted_review)
        public_score={'task_version':'phoenix-multiview-v3','model':model['model'],'effort':model['effort'],'framework':model['framework'],
                      'result_scope':model['public_result_scope'],'scoring_revision':protocol['revision'],'scores':scores,
                      'maxima':{'geometry':40,'visual':40,'audio':20,'non_audio_subtotal':80,'full_total_100':100},'task_weights':WEIGHTS,'frames':FRAMES,'raw':raw,
                      'audio_review':{'source':'User-supplied Gemini 4 Neon report, adopted at user request','original_report_sha256':sha(review_snapshot),
                                      'weighted_report':'gemini-neon-audio/audio-score.json','human_review_confirmed':False,'calibration_controls_run':False,'raw_execution_trace_provided':False},
                      'deterministic_points':80,'perceptual_review_points':20,'bbox_scored':False,'posthoc_revision':True,'upstream_reference':protocol['upstream_reference'],'protocol_sha256':sha(assets/'protocol.json'),'submission_files_sha256':{n:v['sha256'] for n,v in manifest.items()}}
        write(dest/'score.json',public_score)
        engineering=read(evaluation/'engineering.json')
        track_count=verify['reaper_project']['track_count']
        item_count=len(re.findall(r'^\s*<ITEM\b',(delivery/model['audio_project']).read_text(encoding='utf-8'),re.M))
        bone_count=sum(a['bones'] for a in engineering['armatures'])
        image_count=len(engineering['resources'])
        public_engineering={'video':verify['video'],'blender':{'version':engineering['blender'],'armatures':engineering['armatures'],
            'unique_sampled_skinned_states':engineering['unique_skinned_geometry_states'],'camera_T1_matrix_max_abs_difference':engineering['camera_T1_matrix_max_abs_difference'],
            'resources_standalone_resolved':engineering['resources_standalone_resolved'],'images':[{'name':x['name'],'packed':x['packed'],'resolved':x['standalone_resolved']} for x in engineering['resources']]},
            'reaper':{'version':'7.86/linux-x86_64','tracks':track_count,'items':item_count,'relocated_project_opened':True,'rerender_max_error':audit['rerender_max_error'],'rerender_rms_error':audit['rerender_rms_error']},
            'stem_reconstruction':verify['stem_reconstruction'],'note':'工程核验与声音听感评价分别报告。'}
        write(dest/'engineering.json',public_engineering)
        Image.open(evaluation/'decoded-video/0000.png').convert('RGB').save(dest/'poster.jpg',quality=92)
        comparison=dest/'comparison';comparison.mkdir(exist_ok=True)
        gm={r['frame']:r for r in read(dest/'geometry_metrics.json')['frames']};im=read(evaluation/'image_metrics.json');frame_data=[]
        crop=protocol['appearance_crop'];x0,y0,x1,y1=crop
        for frame in FRAMES:
            card=Image.open(evaluation/f'comparisons/{frame:04d}.jpg').convert('RGB')
            left=card.crop((x0,y0,x1,y1));right=card.crop((1280+x0,y0,1280+x1,y1))
            result=Image.new('RGB',(2*(x1-x0),y1-y0));result.paste(left,(0,0));result.paste(right,(x1-x0,0))
            result.save(comparison/f'frame-{frame:02d}.webp',quality=94)
            measure=gm[frame];views={v:im['frames'][str(frame)][v]['IoU'] for v in ['I1','I2','I3','T1']}
            frame_data.append({'frame':frame,'Chamfer':measure['symmetric_mean_chamfer'],'normalized_Chamfer':measure['normalized_chamfer'],'geometry_score':measure['score'],'IoU':views,'SSIM':im['frames'][str(frame)]['T1']['appearance']['SSIM'],
                               'observation':f'本帧双向表面平均距离 d 为 {measure["symmetric_mean_chamfer"]:.5f}，d/D 为 {measure["normalized_chamfer"]:.5f}，指数映射分 exp(−14d/D) 为 {measure["score"]:.4f}。映射分不是表面正确率。'})
        write(comparison/'frame-data.json',frame_data)
        shutil.copyfile(evaluation/'comparison-overview.jpg',comparison/'comparison-sheet.jpg')
        base=f'results/{ident}';hidden='' if index==0 else ' hidden'
        options.append(f'<option value="{esc(ident)}">{esc(label)} · {esc(model["effort"])} · {esc(model["framework"])}</option>')
        rows.append(f'<tr data-result-model="{esc(ident)}"><th scope="row"><a href="#model-{esc(ident)}" data-select-model="{esc(ident)}">{esc(label)}</a></th><td>{esc(model["effort"])}</td><td>{esc(model["framework"])}</td><td>{scores["geometry"]:.2f}</td><td>{scores["visual"]:.2f}</td><td>{scores["audio"]:.2f}</td><td><strong class="score-value">{scores["full_total_100"]:.2f}</strong></td></tr>')
        audio_players=''.join(f'<figure><figcaption><strong>{esc(title)}</strong><span>{caption}</span></figcaption><audio controls preload="metadata" src="{base}/{esc(name)}" aria-label="{esc(label)} {esc(title)}"></audio></figure>' for name,title,caption in
            [(model['mix'],'完整混音','REAPER 实际导出')]+[(stem['file'],stem['title'],'模型自行设计的声部') for stem in model['stems']])
        downloads=''.join(f'<a href="{base}/{name}" download><strong>{title} ↓</strong><span>{caption}</span></a>' for name,title,caption in [
            ('score.json','score.json','完整分项、合计及评委来源'),('geometry_metrics.json','geometry_metrics.json','十帧双向表面距离、归一化误差与 Chamfer 映射分'),('image_metrics.json','image_metrics.json','40 个原始轮廓 IoU 与十帧前景 RGB SSIM'),('visual_metrics.json','visual_metrics.json','十帧 SSIM／IoU 组合及视觉汇总'),('engineering.json','engineering.json','工程打开、资源、分轨及迁移重导核验'),('gemini-neon-audio/audio-score.json','audio-score.json','十项声音判定与 20 分制换算'),('gemini-neon-audio/audio-review-original.json','audio-review-original.json','委托方提供的原始 Gemini 报告')])
        audio_rows=''.join(f'<tr><td>{esc(x["id"])} · {esc(x["name"])}</td><td>{x["score"]:g}/2</td><td>{esc(x["reason"])}</td></tr>' for x in audio_items)
        panels.append(f'''<div class="model-panel" data-model-panel="{ident}" id="model-{ident}"{hidden}>
          <div class="model-heading"><h3>{esc(label)} · {esc(model['effort'])} ＋ {esc(model['framework'])}</h3><span>实际交付 · 六秒完整成片</span></div>
          <div class="delivery-layout"><figure><video controls playsinline preload="metadata" poster="{base}/poster.jpg" src="{base}/T1.mp4" aria-label="{esc(label)} 实际交付有声成片"></video><figcaption><strong>T1 · 实际交付</strong><a href="{base}/T1.mp4" download>下载原片 ↓</a></figcaption></figure>
          <aside class="delivery-summary"><h3>客观指标 ＋ 音效模型评审</h3><div class="score-display"><strong>{scores['full_total_100']:.2f}</strong><span>/ 100</span></div><p>三维几何 Chamfer {scores['geometry']:.2f}/40<br>前景 RGB SSIM ＋ IoU {scores['visual']:.2f}/40<br>Gemini 4 Neon 音效 {scores['audio']:g}/20</p><p>客观小计 {scores['non_audio_subtotal']:.2f}/80；声音采用委托方指定的模型评审。原始报告 {audio_report['total']}/10 按当前权重换算。</p><div class="inline-links"><a href="#{ident}-score-files">评分 JSON ↓</a><a href="{base}/README.md">原始说明 ↗</a></div></aside></div>
          <div class="inline-links native-files"><a href="{base}/delivery.zip" download>完整原始交付 · {(dest/'delivery.zip').stat().st_size/1024**2:.1f} MB ↓</a><a href="{base}/scene.blend" download>Blender 工程 ↓</a><a href="{base}/{esc(model['audio_project'])}" download>REAPER 工程 ↓</a></div>
          <p class="note media-note">打开 REAPER 工程需保留完整交付包中的素材相对位置。</p>
          <h3>模型的声音交付</h3><p class="note">以下声部划分来自模型实际工程；题面未指定这些声音类别或轨道名称。</p><div class="audio-grid">{audio_players}</div>
          <details><summary>音效逐项评分 · {scores['audio']:g} / 20</summary><div class="detail-body"><div class="table-wrap"><table><thead><tr><th>项目</th><th>得分</th><th>报告依据</th></tr></thead><tbody>{audio_rows}</tbody></table></div><p class="note">评分来源：委托方提供并指定采用的 Gemini 4 Neon 报告。报告声明观看实际视频，并听取混音、分轨和原始录音；未执行时间平移或节奏对照，未经人工复核，未附原始调用轨迹。原始逐项判定与时间依据保留在下方 JSON。</p><p><a href="{base}/gemini-neon-audio/prompt.md">评审提示词原文 ↗</a></p></div></details>
          <div class="json-downloads result-downloads" id="{ident}-score-files"><h3>本次评分与核验 JSON</h3><p>客观原始测量、声音逐项判定与权重换算，以及独立工程核验记录。</p><div class="download-grid">{downloads}</div></div>
          </div>''')
        execution.append(f'''<div class="model-panel" data-model-panel="{ident}"{hidden}><p class="model-section-label">{esc(label)} · {esc(model['effort'])} ＋ {esc(model['framework'])}</p>
          <dl class="runtime-list"><div><dt>模型与环境</dt><dd>{esc(model['model'])} · {esc(model['effort'])}；官方 Codex CLI 0.142.4；Blender 4.5.3 LTS、REAPER 7.86、RTX 4090 D 24GB、八核 CPU 亲和性。</dd></div><div><dt>执行规模</dt><dd>{int(record['elapsed_seconds']//60)} 分 {record['elapsed_seconds']%60:.2f} 秒 · {record['tool_calls']} 次工具调用。独立新上下文，无人工制作辅导，未设工具次数与墙钟时限。</dd></div><div><dt>选材条件</dt><dd>允许访问公共互联网寻找录音；输入未提供音效、原始角色、目标机位视频或历史提交。运行中补齐环境说明列出的 SoundFile 依赖，修复记录内部归档。</dd></div><div><dt>核验分工</dt><dd>固定脚本计算客观指标；独立重开工程、检查资源和动画姿态，复制 REAPER 工程至新目录重导混音，再逐样本比较。</dd></div></dl>
          <ul class="verified-list"><li>{len(manifest)} 个原始交付文件逐一核验 SHA-256；输入未修改，封存前后交付稳定。</li><li>Blender：{bone_count} 根骨骼，十个抽样时刻有 {engineering['unique_skinned_geometry_states']} 个不同蒙皮状态，{image_count} 张纹理完整打包。</li><li>REAPER：{track_count} 轨、{item_count} 个片段，各轨保留效果器；迁移重导混音与提交混音逐样本一致。</li><li>{len(model['stems'])} 份分轨相加的最大绝对误差为 {verify['stem_reconstruction']['max_absolute_error']:.3g}，低于 10<sup>−5</sup> 的重构容差。</li></ul></div>''')
        buttons=''.join(f'<button type="button" data-frame="{f}" aria-pressed="{str(f==0).lower()}">{f:02d}</button>' for f in FRAMES)
        analysis.append(f'''<div class="model-panel" data-model-panel="{ident}"{hidden}><h3>{esc(label)} · 十个对应时刻</h3>
          <div class="frame-inspector" data-frame-inspector data-frame-root="{base}/comparison/" data-label="{esc(label)}"><div class="frame-toolbar"><strong data-frame-title>帧 00 · 0.000 s</strong><span>左：评测参考　右：实际交付</span></div><div class="frame-buttons" role="group" aria-label="选择评分帧">{buttons}</div>
          <a class="image-zoom" data-frame-link data-zoom data-title="{esc(label)} · 帧 00" href="{base}/comparison/frame-00.webp"><img data-frame-image src="{base}/comparison/frame-00.webp" alt="左参考凤凰，右实际重建，同时间同尺度" width="1276" height="590" loading="lazy"></a><p class="metric-strip" data-frame-metrics>逐帧原始指标</p><p class="frame-observation" data-frame-observation>本帧对应测量。</p></div>
          <p class="inline-links"><a href="{base}/comparison/comparison-sheet.jpg" data-zoom data-title="{esc(label)} · 十帧总览">十帧总览 ↗</a><a href="{base}/comparison/frame-data.json">逐帧数据 JSON ↗</a></p>
          <div class="findings-grid"><article><span class="finding-number">01 / 几何</span><h3>整体姿态已建立</h3><p>角色具备完整骨架、拍翼和滑翔过程。双向表面平均距离为 {raw['mean_symmetric_surface_Chamfer']:.4f}，归一化距离为 {raw['mean_normalized_Chamfer']:.4f}，对照中的翼面弯曲、身体体积与尾翎布局仍有可见差异。</p></article><article><span class="finding-number">02 / 外观</span><h3>细节与颜色仍有偏差</h3><p>羽翼与眼斑尾翎能够辨识，参考和交付的尾翎底色、羽片排列及受光层次仍不一致；前景 RGB SSIM 为 {raw['mean_RGB_SSIM']:.4f}。</p></article><article><span class="finding-number">03 / 工程</span><h3>声音制作可继续修改</h3><p>模型自主组织 {track_count} 个声部与 {item_count} 个片段，保留变速、淡化、声像和效果器。工程迁移重导与分轨重构均已核验。</p></article></div></div>''')
    page=(HERE/'index.html').read_text(encoding='utf-8')
    values={'PACKAGE_SIZE':f'{(assets/"agent-input.zip").stat().st_size/1024**2:.1f} MB','TASK_TEXT':esc((candidate/'TASK.md').read_text(encoding='utf-8')),
            'AUDIO_CHECKLIST':''.join(checklist),'MODEL_ROWS':''.join(rows),'MODEL_OPTIONS':''.join(options),'MODEL_PANELS':''.join(panels),'EXECUTION_PANELS':''.join(execution),'ANALYSIS_PANELS':''.join(analysis)}
    for name,value in values.items():page=page.replace('<!--'+name+'-->',value)
    assert not re.search(r'<!--[A-Z_]+-->',page)
    (site/'index.html').write_text(page,encoding='utf-8');shutil.copyfile(HERE/'style.css',site/'case.css')
    shutil.copyfile(HERE/'app.js',site/'app.js')
    write(site/'models.json',[{k:m[k] for k in ['id','label','model','effort','framework','public_result_scope']} for m in models])
    (site/'ATTRIBUTION.md').write_text('# 素材与交付署名\n\n视觉参考：phoenix bird / NORBERTO-3D，Sketchfab，CC BY 4.0。参考渲染调整了动画速度、幅度与滑翔终态。\n\n模型交付的声音使用 The Battle for Wesnoth 中的录音及模型自行合成的气流，依原始交付 README 署名，相关 GPL v2 或更高版本许可随交付包提供。实际文件、作者、来源和处理说明见各模型原始 README。\n\n评测端原始模型、参考 Blender 工程、完整目标机位真值及未审核工具轨迹不在公开文件中。\n',encoding='utf-8')
    write(site/'manifest.json',{'task_version':'phoenix-multiview-v3','files':[{'file':p.relative_to(site).as_posix(),'bytes':p.stat().st_size,'sha256':sha(p)} for p in sorted(site.rglob('*')) if p.is_file() and p!=site/'manifest.json']})
    # Preserve all other catalog cards, including upstream updates.
    catalog=repo/'docs/index.html';text=catalog.read_text(encoding='utf-8')
    match=re.search(r'<a class="case-card" href="phoenix-reconstruction[^\"]*">.*?</a>',text,re.S);assert match
    card=match.group()
    card=re.sub(r'href="phoenix-reconstruction[^\"]*"','href="phoenix-reconstruction/"',card,count=1)
    card=re.sub(r'src="phoenix-reconstruction[^\"]*"','src="phoenix-reconstruction/assets/reference/I1-poster.jpg"',card,count=1)
    card=re.sub(r'<p>.*?</p>','<p>根据三路同步录像重建六秒凤凰动画，自行寻找声音素材，使用 REAPER 完成拟音与混音，交付可编辑工程和分轨。</p>',card,count=1,flags=re.S)
    card=re.sub(r'<div class="status">.*?</div>','<div class="status"><span class="status-dot"></span>Astra 6.2 xhigh ＋ Codex · 55.49 / 100 · 含模型音效评审</div>',card,count=1,flags=re.S)
    card=re.sub(r'<span class="enter">.*?</span>','<span class="enter">查看题目、成片、声音工程与客观核验 →</span>',card,count=1,flags=re.S)
    catalog.write_text(text[:match.start()]+card+text[match.end():],encoding='utf-8')
    # Keep existing incoming links working while the canonical page has no version suffix.
    legacy=site/'v3';legacy.mkdir(exist_ok=True)
    (legacy/'index.html').write_text('''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>凤凰角色重建与自主拟音 · OmniALE</title><link rel="canonical" href="https://vibrant700.github.io/omniale/phoenix-reconstruction/"><script>location.replace('../'+location.search+location.hash);</script><meta http-equiv="refresh" content="0;url=../"></head><body><a href="../">凤凰角色重建与自主拟音</a></body></html>''',encoding='utf-8')
    assert not (site/'v2').exists(),'Legacy pages must remain archived'
    write(site/'manifest.json',{'task_version':'phoenix-multiview-v3','files':[{'file':p.relative_to(site).as_posix(),'bytes':p.stat().st_size,'sha256':sha(p)} for p in sorted(site.rglob('*')) if p.is_file() and p!=site/'manifest.json']})
    print(json.dumps({'page':str(site/'index.html'),'models':len(models),'input_files':len(INPUTS),'public_result_scope':'objective_metrics_and_user_supplied_audio_review','audio_judge_reports_published':True},ensure_ascii=True))

if __name__=='__main__':main()
