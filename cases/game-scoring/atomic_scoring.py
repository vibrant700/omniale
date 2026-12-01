"""Binary synchronization/production scoring shared by both game cases.

Production observations are explicit booleans from video inspection, not inferred
from a former holistic score. Frozen historical runs must not be overwritten.
"""
from decimal import Decimal

VERSION = 'game-sync-production-binary-20261201'
PRODUCTION = (
    ('windows', 'layout', '所有要求的选手窗口完整、稳定呈现'),
    ('identity', 'layout', '各窗口的选手身份标识可辨认'),
    ('hud', 'layout', '叠加元素不遮挡关键游戏 HUD'),
    ('readability', 'layout', '双榜数值与底部字幕清晰可读'),
    ('bar_motion', 'motion', '条形长度变化有平滑过渡'),
    ('rank_motion', 'motion', '名次换位有可跟踪的连续过渡'),
    ('value_updates', 'motion', '榜单数值按提交时间轴及时刷新'),
    ('commentary_audio', 'audio_readability', '官播主声道连续清楚'),
    ('no_echo', 'audio_readability', '已关闭个人视角原声，无混音回声'),
    ('caption_updates', 'audio_readability', '重点字幕随对应解说更新，无明显数秒滞后'),
)


def synchronization(clocks, players):
    if len(clocks) != 5 or not players or len(set(players)) != len(players):
        raise ValueError('Expected five clock samples and unique player IDs')
    rows = []
    for i, sample in enumerate(clocks):
        if set(sample) != set(players):
            raise ValueError('Every clock sample must include all players')
        values = []
        for value in sample.values():
            if value is None:
                continue
            if isinstance(value, bool) or not isinstance(value, (int, float, Decimal)):
                raise ValueError('Clock times must be finite nonnegative numbers or null')
            value = Decimal(str(value))
            if not value.is_finite() or value < 0:
                raise ValueError('Invalid clock time')
            values.append(value)
        complete = len(values) == len(players)
        spread = max(values) - min(values) if complete else None
        atoms = [dict(id=f'clock_{i+1}_within_{limit}', threshold_s=float(limit),
                      points=int(complete and spread <= limit), maximum_points=1)
                 for limit in (Decimal('1.5'), Decimal('0.5'))]
        rows.append(dict(sample=i+1, max_offset_s=float(spread) if complete else None,
                         atoms=atoms, points=sum(a['points'] for a in atoms)))
    return dict(points=sum(row['points'] for row in rows), maximum_points=10, checks=rows)


def production(observations):
    expected = {item[0] for item in PRODUCTION}
    if set(observations) != expected or any(type(v) is not bool for v in observations.values()):
        raise ValueError('Production requires exactly ten explicit boolean observations')
    atoms = [dict(id=key, group=group, criterion=label, points=int(observations[key]), maximum_points=1)
             for key, group, label in PRODUCTION]
    groups = {g:sum(a['points'] for a in atoms if a['group'] == g)
              for g in ('layout', 'motion', 'audio_readability')}
    return dict(points=sum(a['points'] for a in atoms), maximum_points=10, atoms=atoms, groups=groups)


def grade(inspection, players):
    return dict(version=VERSION,
                synchronization=synchronization(inspection['clock_transition_s'], players),
                production=production(inspection['production_atoms']))
