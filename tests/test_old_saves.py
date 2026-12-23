"""Old, odd and broken saves. Needs python with playwright:  python tests/test_old_saves.py"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from savelib import *
S = Path(__file__).resolve().parent / 'saves'
fails = []
def check(name, ok, extra=''):
    print(('PASS ' if ok else 'FAIL ') + name, extra if not ok else ''); 
    if not ok: fails.append(name)
def put(g, text):
    g.evaluate("t=>localStorage.setItem('%s',t)" % K, text)
def keys(g): return g.evaluate("()=>Object.keys(localStorage)")
def raw(g): return g.evaluate("()=>localStorage.getItem('%s')" % K)

with Browser() as B:
    def go(label, text, expect_resume=True, node=None):
        g = B.page(); put(g, text); shown = reload_resume(g, 1200)
        check(label + ': resume offered' if expect_resume else label + ': not offered', shown == expect_resume, shown)
        info = g.evaluate(INFO) if shown else {}
        if node: check(label + ': lands on ' + str(node), info.get('node') in (node if isinstance(node, tuple) else (node,)), info.get('node'))
        check(label + ': no page errors', not g.errs, g.errs)
        return g, info
    ch1, ch2, ch3 = [(S / f'ch{i}.json').read_text() for i in (1, 2, 3)]
    for i, t in enumerate((ch1, ch2, ch3), 1): check(f'fixture ch{i} has no version', 'v' not in json.loads(t))
    g, i = go('chapter one save', ch1, node='supper2')
    g, i = go('chapter two save', ch2, node='cmap')
    g, i = go('chapter three save', ch3, node='court')
    o = json.loads(ch2); del o['d']
    g, i = go('chapter two save with no d field', json.dumps(o), node='cmap')
    check('ch2 no d: save still in storage', raw(g) is not None)
    # upgrade keeps what is there and fills what is missing, inside c and d too
    o = json.loads(ch3); keep = {'lords': o['d']['lords'], 'gold': o['gold'], 'seen': o['d']['seen']}; del o['d']['walks']; del o['d']['report']; del o['c']['px']; del o['c']['seen']; o['d']['lords'] = 5
    g, i = go('chapter three save missing fields', json.dumps(o), node='court')
    s = g.evaluate("()=>({lords:st.d.lords,walks:st.d.walks,report:st.d.report,px:st.c.px,cseen:st.c.seen,gold:st.gold})")
    check('upgrade fills missing fields', s['walks'] == [] and s['px'] == {} and s['cseen'] == [] and isinstance(s['report'], list), s)
    check('upgrade leaves existing values alone', s['lords'] == 5 and s['gold'] == keep['gold'], s)
    check('old save copied to backup key before upgrade', any(k.startswith(K + '-backup') for k in keys(g)))
    # a newer game's save loads and is not downgraded
    o = json.loads(ch2); o['v'] = 8; o['newField'] = 1
    g, i = go('save from a newer version', json.dumps(o), node='cmap')
    # missing scene, on each chapter
    o = json.loads(ch1); o['node'] = 'gone_scene'
    g, i = go('missing scene (chapter one)', json.dumps(o), node='supper'); check('missing scene ch1: backup kept', any(k.startswith(K + '-backup') for k in keys(g)))
    o = json.loads(ch2); o['node'] = 'gone_scene'
    g, i = go('missing scene (chapter two)', json.dumps(o), node='dyn'); g.wait_for_timeout(500)
    check('missing scene ch2: chapter two begun again with choices kept', g.evaluate("()=>st.c&&st.c.t===0&&st.f.path==='dragon'&&st.army>0"), g.evaluate(INFO))
    o = json.loads(ch3); o['node'] = 'gone_scene'
    g, i = go('missing scene (chapter three)', json.dumps(o), node='dyn'); g.wait_for_timeout(500)
    check('missing scene ch3: chapter three begun again with choices kept', g.evaluate("()=>st.d&&st.d.t===0&&st.c&&st.c.own&&Object.keys(st.c.own).length>0"), g.evaluate(INFO))
    check('missing scene ch3: backup holds the original', any(g.evaluate("k=>localStorage.getItem(k)",k)==json.dumps(o) for k in keys(g) if k.startswith(K+'-backup')))
    # a save that can't be read is not offered, not deleted, and survives starting a new game
    for label, text in (('broken text', "{oops"), ('not an object', '[1,2]'), ('wrong shape', json.dumps({'node': 5, 'started': 1}))):
        g = B.page(); put(g, text); g.reload(); g.wait_for_timeout(300)
        check(label + ': not offered', not g.is_visible('#resume')); check(label + ': page ok', not g.errs, g.errs)
        check(label + ': original still stored', raw(g) == text)
        g.click('#begin'); g.wait_for_timeout(800)
        bk = [g.evaluate("k=>localStorage.getItem(k)", k) for k in keys(g) if k.startswith(K + '-backup')]
        check(label + ': copy kept after starting a new game', text in bk, bk)
print('\nRESULT', 'FAILED: ' + ', '.join(fails) if fails else 'all passed'); sys.exit(1 if fails else 0)
