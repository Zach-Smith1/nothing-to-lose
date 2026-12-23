"""Runs the checks and prints one line per part.   python tests/run_all.py [--playthrough]
Run it with the python that has playwright installed (the Node checks need `node`).
 1. Node checks (under a second, no browser): war balance and the endings rules.
 2. Save tests in the browser: old saves, phone layout, then reload tests. At most 2 browsers at once (MAX_BROWSERS).
 --playthrough adds one full game per path (3 games, one browser, about a minute and a half).
The browser balance bot (balance_bot.py / balance_run.py) is NOT part of this run: it plays hundreds of games."""
import subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
H = Path(__file__).resolve().parent
MAX_BROWSERS = 2
node = [('war balance (node)', ['node', str(H / 'balance_check.js'), '--quiet']), ('endings rules (node)', ['node', str(H / 'rules_check.js'), '--quiet']), ('lands remember (node)', ['node', str(H / 'lands_check.js'), '--quiet']), ('stance effects (node)', ['node', str(H / 'effects_check.js'), '--quiet']), ('lords, people and fear (node)', ['node', str(H / 'pull_check.js'), '--quiet']), ('scenes, echoes, report, works (node)', ['node', str(H / 'scenes_check.js'), '--quiet']), ('every choice shows its chip (node)', ['node', str(H / 'chips_check.js'), '--quiet']), ('land cards, stones, favicon (node)', ['node', str(H / 'landcard_check.js'), '--quiet']), ('chapter four handover record (node)', ['node', str(H / 'carry_check.js'), '--quiet']), ('chapter four champions (node)', ['node', str(H / 'champ_check.js'), '--quiet']), ('chapter four war rules (node)', ['node', str(H / 'war_check.js'), '--quiet']), ('chapter four chips (node)', ['node', str(H / 'chips4_check.js'), '--quiet']), ('chapter four war table (node)', ['node', str(H / 'table_check.js'), '--quiet'])]
jobs = [('old saves', [sys.executable, str(H / 'test_old_saves.py')]), ('phone layout', [sys.executable, str(H / 'test_phone.py')])]
for p in ('necromancer', 'dragon', 'sorcerer'):
    for part in ('c2season', 'c2war', 'c3half', 'c3court', 'c3feast'): jobs.append((p + ' ' + part, [sys.executable, str(H / 'test_reload.py'), p, part]))
if '--playthrough' in sys.argv: jobs.append(('playthroughs (1 per path)', [sys.executable, str(H / 'playthrough_bot.py'), '1']))
def go(j):
    t = time.time(); r = subprocess.run(j[1], capture_output=True, text=True); return j[0], r.returncode, time.time() - t, r.stdout + r.stderr
t0 = time.time(); bad = 0; total = 0
for pool, work in ((1, node), (MAX_BROWSERS, jobs)):
    with ThreadPoolExecutor(pool) as ex:
        for name, rc, dt, out in ex.map(go, work):
            total += 1; last = [l for l in out.strip().splitlines() if l.strip()][-1:] or ['']
            err = rc != 0 or 'ERR' in out or 'FAIL' in out
            print(('FAIL ' if err else 'ok   ') + '%-26s %5.1fs  %s' % (name, dt, last[0][:110]))
            if err: bad += 1; print(out[-1500:])
print('%d of %d parts failed, %.0fs in all' % (bad, total, time.time() - t0)); sys.exit(1 if bad else 0)
