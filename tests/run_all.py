"""Runs every save test at once (one browser per part) and prints one line per part.  python tests/run_all.py [--playthrough]
Run it with the python that has playwright installed. --playthrough adds playthrough_bot.py (about a minute and a half)."""
import subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
H = Path(__file__).resolve().parent
jobs = [('old saves', [str(H / 'test_old_saves.py')]), ('phone layout', [str(H / 'test_phone.py')])]
for p in ('necromancer', 'dragon', 'sorcerer'):
    for part in ('c2season', 'c2war', 'c3half', 'c3court', 'c3feast'): jobs.append((p + ' ' + part, [str(H / 'test_reload.py'), p, part]))
if '--playthrough' in sys.argv: jobs.append(('playthroughs', [str(H / 'playthrough_bot.py'), '3']))
def go(j):
    t = time.time(); r = subprocess.run([sys.executable, *j[1]], capture_output=True, text=True); return j[0], r.returncode, time.time() - t, r.stdout + r.stderr
t0 = time.time(); bad = 0
with ThreadPoolExecutor(8) as ex:
    for name, rc, dt, out in ex.map(go, jobs):
        last = [l for l in out.strip().splitlines() if l.strip()][-1:] or ['']
        err = rc != 0 or 'ERR' in out or 'FAIL' in out
        print(('FAIL ' if err else 'ok   ') + '%-26s %5.1fs  %s' % (name, dt, last[0][:110]))
        if err: bad += 1; print(out[-1500:])
print('%d of %d parts failed, %.0fs in all' % (bad, len(jobs), time.time() - t0)); sys.exit(1 if bad else 0)
