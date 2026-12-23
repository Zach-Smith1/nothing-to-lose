"""Re-scores recorded real games (from balance_run.py --save) under other war numbers, for tuning.
   The player's army doesn't depend on the King's numbers, so this is exact for foeArmy/threshold/multiplier changes.
   python tests/balance_fit.py games.jsonl a=1400 b=130 thr=1 thr2=1.15 cap=0 dragon=1.8 base_a=1400 base_b=130"""
import sys, json, collections
FL = {'falseLetter': .78, 'spy': .86, 'lull': .9, 'kingsick': .85}
def load(f): return [json.loads(l) for l in open(f) if l.strip()]
def score(g, a=1400, b=130, thr=1.0, thr2=1.15, cap=0, dragon=1.8, necromancer=1.6, sorcerer=1.7, fw=.85, base_a=1400, base_b=130, dmult=1.6):
    w = g.get('war')
    if not w or 'fl' not in w: return g['res']
    fl = set(w['fl'].split()); m0 = 1.0
    for k, v in FL.items():
        if k in fl: m0 *= v
    S = w['F'] / m0 - base_a - base_b * w['t'] - 45 * w['d']
    m = max(m0, cap) if cap else m0
    F = (a + b * w['t'] + S * fw / .85 + 45 * w['d']) * m
    mult = w['mult']; ispow = mult == max(w['ms']) and mult >= 1.5
    if ispow: mult = {'dragon': dragon, 'necromancer': necromancer, 'sorcerer': sorcerer}[g['path']]
    r = w['T'] * mult / F
    return 'easy' if r >= (thr if ispow else thr2) else 'hard' if r >= .62 else 'awful'
def table(games, **kw):
    out = collections.defaultdict(collections.Counter)
    for g in games: out[(g['lands'], g['strat'])][score(g, **kw)] += 1
    return out
def show(games, **kw):
    t = table(games, **kw); print(kw)
    for k in sorted(t):
        c = t[k]; n = sum(c.values()); print('  %-5s %-7s n=%3d  easy %3.0f%%  hard %3.0f%%  awful %3.0f%%' % (*k, n, 100 * c['easy'] / n, 100 * c['hard'] / n, 100 * c['awful'] / n))
if __name__ == '__main__':
    games = load(sys.argv[1]); kw = {}
    for x in sys.argv[2:]: k, v = x.split('='); kw[k] = float(v)
    show(games, **kw)
