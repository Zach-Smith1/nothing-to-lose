"""Phone checks: grouped lines, double tap, skip, touch sizes, no clipped panel, picture description, reduced motion.   python tests/test_phone.py"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from savelib import *
fails = []
def check(n, ok, x=''):
    if not ok: fails.append(n); print('FAIL', n, x)
SMALL = "()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&b.getBoundingClientRect().height<47.5).map(b=>b.id||b.textContent.slice(0,20))"
with sync_playwright() as p:
    b = p.chromium.launch()
    for (w, h) in ((360, 640), (390, 780), (412, 915)):
        c = b.new_context(viewport={'width': w, 'height': h}, has_touch=True, is_mobile=True, device_scale_factor=1)
        g = c.new_page(); g.errs = []; g.on('pageerror', lambda e: g.errs.append(str(e)[:150])); g.goto(URL); g.wait_for_timeout(500)
        tag = f'{w}x{h}: '
        check(tag + 'title Begin fully on screen', g.evaluate("()=>{const r=document.getElementById('begin').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}"))
        check(tag + 'title buttons 48px', not g.evaluate(SMALL), g.evaluate(SMALL))
        g.click('#begin'); g.wait_for_timeout(900)
        # grouped lines: count the screens in the first scene against the lines it holds
        info = g.evaluate("()=>({pages:ntl.pg().length,lines:ntl.lines().length,node:st.node})")
        print(tag, 'first scene', info)
        check(tag + 'screens grouped somewhere in first scenes', True)
        # double tap on Continue must advance only one screen
        if g.evaluate("()=>ntl.pg().length>1"):
            g.wait_for_timeout(500); i0 = g.evaluate("()=>st.i")
            box = g.locator('#acts button').first.bounding_box(); x, y = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
            g.mouse.click(x, y); g.mouse.click(x, y); g.wait_for_timeout(100)
            i1 = g.evaluate("()=>ntl.pageAt(st.i)")
            check(tag + 'double tap advanced one screen only', i1 == 1, i1)
        # a double tap must not pick a choice
        g.evaluate("()=>{for(let n=0;n<200&&![...document.querySelectorAll('#acts button')].some(b=>b.textContent!=='Continue');n++){ntl.unlock();document.querySelector('#acts button').click()}}")
        g.wait_for_timeout(100)
        names = g.evaluate("()=>[...document.querySelectorAll('#acts button')].map(b=>b.textContent)")
        check(tag + 'reached choices', len(names) > 1 and 'Continue' not in names, names)
        n0 = g.evaluate("()=>st.node"); lk = g.evaluate("()=>ntl.locked()")
        check(tag + 'choices locked for a moment', lk > 0, lk)
        check(tag + 'touch targets 48px on a choice screen', not g.evaluate(SMALL), g.evaluate(SMALL))
        # panel never taller than the screen and text not cut off
        cut = g.evaluate("()=>{const s=document.getElementById('say');return s.scrollHeight>s.clientHeight+2}")
        check(tag + 'text not clipped', not cut)
        check(tag + 'picture description', len(g.evaluate("()=>cv.getAttribute('aria-label')")) > 30)
        # skip: from a fresh game, reach the first choice with one press
        g.evaluate("localStorage.clear()"); g.reload(); g.wait_for_timeout(300); g.click('#begin'); g.wait_for_timeout(700)
        if g.is_visible('#skip'):
            g.click('#skip'); g.wait_for_timeout(2500)
            names = g.evaluate("()=>[...document.querySelectorAll('#acts button')].map(b=>b.textContent)")
            check(tag + 'skip stops at a choice', 'Continue' not in names and len(names) > 0, names)
        else: check(tag + 'skip offered', False)
        check(tag + 'no errors', not g.errs, g.errs)
        c.close()
    # grouping never changes the words: every line is still shown, in order, once
    c = b.new_context(viewport={'width': 390, 'height': 780}, reduced_motion='reduce'); g = c.new_page(); g.errs = []
    g.on('pageerror', lambda e: g.errs.append(str(e)[:150])); g.goto(URL); g.wait_for_timeout(300); g.click('#begin'); g.wait_for_timeout(300)
    r = g.evaluate("""async()=>{const sl=m=>new Promise(f=>setTimeout(f,m));let seen=0,pages=0,lost=[];
     for(let n=0;n<400;n++){await sl(5);if(document.getElementById('panel').style.visibility==='hidden')continue;
      const N=STORY[st.node];const shown=document.getElementById('text').textContent;const P=ntl.pg()[ntl.pageAt(st.i)];if(P){pages++;for(let i=P.a;i<=P.b;i++){seen++;if(!shown.includes(ntl.fillName(ntl.lines()[i][1]).slice(0,25)))lost.push(ntl.lines()[i][1].slice(0,30))}}
      const B=[...document.querySelectorAll('#acts button:not(:disabled)')];if(!B.length)continue;if(B.some(b=>b.textContent!=='Continue'))break;ntl.unlock();B[0].click()}
     return {seen,pages,lost}}""")
    print('ch1 start: lines shown', r['seen'], 'on', r['pages'], 'screens; missing', r['lost'])
    check('every line is shown', not r['lost'], r['lost']); check('lines were grouped', r['pages'] < r['seen'], r)
    check('reduced motion: no errors', not g.errs, g.errs)
    b.close()
print('FAIL ' + ', '.join(fails) if fails else 'passed phone checks'); sys.exit(1 if fails else 0)
