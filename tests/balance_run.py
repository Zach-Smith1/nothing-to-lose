"""Runs balance_bot.py for every path and strategy at once and prints the war table.
   python tests/balance_run.py <games per setting> [--dir repo_dir] [--save results.jsonl]"""
import subprocess, sys, json, tempfile, collections, os
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
H = Path(__file__).resolve().parent
args = sys.argv[1:]; N = args[0]; D = Path(args[args.index('--dir') + 1]) if '--dir' in args else H.parent
save = args[args.index('--save') + 1] if '--save' in args else None
tmp = tempfile.mkdtemp()
def job(ps):
    p, s = ps; f = f'{tmp}/{p}-{s}.jsonl'
    r = subprocess.run([sys.executable, str(D / 'tests/balance_bot.py'), p, N, '--strat', s, '--out', f], capture_output=True, text=True); return f, r.stderr[-500:]
with ThreadPoolExecutor(8) as ex: res = list(ex.map(job, [(p, s) for p in ('necromancer', 'dragon', 'sorcerer') for s in ('random', 'power', 'best')]))
games = [json.loads(l) for f, e in res if os.path.exists(f) for l in open(f) if l.strip()]
if save: open(save, 'w').write('\n'.join(json.dumps(g) for g in games))
def table(by, label):
    print('\n%-34s %5s  easy hard awful' % (label, 'games'))
    G = collections.defaultdict(collections.Counter)
    for g in games: G[by(g)][g['res']] += 1
    for k in sorted(G):
        c = G[k]; n = sum(c.values()); print('%-34s %5d  %3.0f%% %3.0f%% %3.0f%%' % (k, n, 100 * c['easy'] / n, 100 * c['hard'] / n, 100 * c['awful'] / n) + ('   other:' + str({x: c[x] for x in c if x not in ('easy', 'hard', 'awful')}) if set(c) - {'easy', 'hard', 'awful'} else ''))
table(lambda g: g['strat'], 'by strategy'); table(lambda g: g['path'] + ' ' + g['strat'], 'path x strategy'); table(lambda g: g['path'] + ' ' + g['style'], 'path x style'); table(lambda g: g['lands'] + ' lands, ' + g['strat'], 'lands x strategy')
print('\nerrors:', sum(len(g.get('errs', [])) for g in games), 'stuck:', sum(g['res'] == 'STUCK' for g in games), 'games:', len(games))
