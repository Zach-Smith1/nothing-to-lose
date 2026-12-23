"""Reload in the middle of a season (chapter two) or half-year (chapter three), on one path.
   python tests/test_reload.py <path> <part>      path: necromancer|dragon|sorcerer
   parts: c2season, c2war, c3half, c3court, c3feast
At every choice a scene offers, it reloads twice: once with the scene unanswered, once right after a choice is made.
Unanswered: the picked events and the numbers must be exactly as before. Answered: the effects must stay, once only."""
import sys, json
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from savelib import *

# play on until a scene shows its choices (or the game reaches a menu); never answers them
GO = """async()=>{const $=i=>document.getElementById(i),sl=m=>new Promise(f=>setTimeout(f,m));
 for(let n=0;n<6000;n++){await sl(0);if($('panel').style.visibility==='hidden')continue;const all=[...$('acts').querySelectorAll('button')],B=all.filter(b=>!b.disabled);
  if(!all.length){await sl(5);continue}
  if(st.node!=='dyn')return 'menu:'+st.node;
  if(all.some(b=>b.textContent!=='Continue'))return 'choice';
  B[0].click()}return 'stuck:'+st.node}"""
# answer: press the nth enabled choice
ANSWER = "n=>{const B=[...document.getElementById('acts').querySelectorAll('button:not(:disabled)')];B[n%B.length].click()}"
# a new random sequence after every reload, so a re-roll would show up
INIT = "let n=+(sessionStorage.rr||1);sessionStorage.rr=n+1;let s=n*7919+13;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}"

fails = []
def check(name, ok, extra=''):
    if not ok: fails.append(name); print('FAIL', name, extra)
    return ok
def snap(g): return g.evaluate(INFO)
def same(a, b, keys): return {k: a[k] for k in keys if a.get(k) != b.get(k)}, {k: b[k] for k in keys if a.get(k) != b.get(k)}

def reload_and_wait(g):
    if not reload_resume(g, 300): fails.append('resume not offered'); print('FAIL resume not offered'); return False
    return True

def protocol(g, label, stop, extra_numbers=()):
    """Run the scenes until a menu in `stop`. Returns the number of choices that were reloaded around."""
    k = 0; scenes = 0
    for guard in range(40):
        r = g.evaluate(GO)
        if r.startswith('menu:'):
            check(label + ': ended on ' + r, r[5:] in stop, r); return scenes
        if r != 'choice': check(label + ': drive stuck', False, r); return scenes
        scenes += 1
        # 1. reload with the scene unanswered
        before = snap(g); text = before['text']
        if not reload_and_wait(g): return scenes
        r = g.evaluate(GO)
        after = snap(g)
        check(label + ' #%d unanswered: back at a choice' % scenes, r == 'choice', r)
        d, e = same(before, after, ['pend', 'seen', 'gold', 'army', 'renown', 'dread', 'lords', 'people', 'courage', 'heart', 'levy', 'res', 'hurt', 'war', 'cres', 'text'])
        check(label + ' #%d unanswered: same picks and numbers' % scenes, not d, (d, e))
        # 2. answer, then reload straight away
        g.evaluate(ANSWER, k); k += 1
        mid = snap(g); pm = json.loads(mid['pend'] or 'null')
        if not reload_and_wait(g): return scenes
        back = snap(g)
        keys = ['gold', 'army', 'renown', 'dread', 'lords', 'people', 'courage', 'heart', 'levy', 'res', 'hurt', 'war', 'cres']
        # the next entry may have started (a pick adds to seen); everything else must be what the choice left
        d, e = same(mid, back, keys)
        check(label + ' #%d answered: effects kept once' % scenes, not d, (d, e))
        pb = json.loads(back['pend'] or 'null')
        if pm and pb: check(label + ' #%d answered: queue carried on, not restarted' % scenes, pb['i'] >= pm['i'] and [x.get('id') for x in pb['q'][:pm['i']]] == [x.get('id') for x in pm['q'][:pm['i']]], (pm, pb))
        sm, sb = mid['seen'] or [], back['seen'] or []
        check(label + ' #%d answered: nothing forgotten or repeated in seen' % scenes, all(x in sb for x in sm) and len(sb) == len(set(sb)), (sm, sb))
    check(label + ': finished', False, 'too many scenes'); return scenes

def menu(g, name, extra=''):
    g.evaluate("async n=>{const sl=m=>new Promise(f=>setTimeout(f,m));for(let i=0;i<400;i++){const b=[...document.getElementById('acts').querySelectorAll('button:not(:disabled)')].find(b=>b.textContent.startsWith(n));if(b&&st.node!=='dyn'){b.click();return}await sl(10)}throw Error('no button '+n)}", name)

def run(path, part):
    with Browser() as B:
        g = B.page(); g.add_init_script(INIT); g.goto(URL); g.click('#begin'); g.wait_for_timeout(300)
        three = part.startswith('c3')
        g.evaluate(SET, [path, {'nanLives': 1}, three])
        label = path + ' ' + part
        if not three:
            g.evaluate(TO, ['cmap', 'End season'])
            if part == 'c2war': g.evaluate("()=>{st.c.t=3;st.c.war=3}")   # the King's army has arrived: ending this season is the battle
            if part == 'c2season': g.evaluate("()=>{st.c.t=3}")   # a fixed event, laws and the draws all come up around here
            menu(g, 'End season')
            n = protocol(g, label, ('cmap', 'cend'))
            if part == 'c2war':
                check(label + ': the war ended the chapter', g.evaluate("()=>st.node==='cend'&&!!st.c.title&&!st.c.pend"), snap(g))
                check(label + ': the ending is what is stored', (stored(g) or {}).get('node') == 'cend')
            else: check(label + ': the season ended on the map with the queue cleared', g.evaluate("()=>st.node==='cmap'&&!st.c.pend"), snap(g))
        else:
            g.evaluate(TO, ['court', 'Let time pass'])
            if part == 'c3court':
                menu(g, 'Hold court'); n = protocol(g, label, ('court',))
                check(label + ': back in the hub, queue cleared', g.evaluate("()=>st.node==='court'&&!st.d.pend&&st.d.acts===1"), snap(g))
            else:
                if part == 'c3feast': g.evaluate("()=>{st.d.t=9;st.d.acts=2}")
                menu(g, 'Let time pass'); n = protocol(g, label, ('court', 'dend'))
                if part == 'c3feast':
                    check(label + ': the feast ended the chapter', g.evaluate("()=>st.node==='dend'&&!!st.d.title&&!!st.d.res&&!st.d.pend"), snap(g))
                    check(label + ': the ending is what is stored', (stored(g) or {}).get('node') == 'dend')
                else: check(label + ': back in the hub, queue cleared', g.evaluate("()=>st.node==='court'&&!st.d.pend"), snap(g))
        check(label + ': saw at least one choice', n >= 1, n)
        check(label + ': no page errors', not g.errs, g.errs)
        print(('FAILED ' if fails else 'passed ') + label + ' (%d scenes, each reloaded twice)' % n)

if __name__ == '__main__':
    run(sys.argv[1], sys.argv[2]); sys.exit(1 if fails else 0)
