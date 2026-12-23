"""Shared helpers for the save tests. Run them with the Python that has playwright installed."""
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
K = 'nothing-to-lose-ch1'
PATHS = ('necromancer', 'dragon', 'sorcerer')

# Put the game in chapter two (or three) quickly, the way the bot in saves3.py did
SET = """([p,fl,three])=>{st.f={fox:'free',path:p,camp:'none',perrin:'serves',bram:'serves'};st.name='Test';st.army=900;st.renown=20;st.dread=5;st.started=1;CAMP.start();Object.assign(st.c.fl,fl||{});st.c.heart=10;if(three)COURT.start()}"""
# Click through whatever is on screen until the given node shows its menu. Takes the first enabled button; in menus it presses the named one.
TO = """async([node,btn])=>{const $=i=>document.getElementById(i),sl=m=>new Promise(f=>setTimeout(f,m));for(let n=0;n<3000;n++){await sl(0);if(st.node===node&&$('panel').style.visibility!=='hidden'&&(!btn||[...$('acts').querySelectorAll('button')].some(b=>b.textContent.startsWith(btn))))return n;
 if($('panel').style.visibility==='hidden')continue;const B=[...$('acts').querySelectorAll('button:not(:disabled)')];if(!B.length){await sl(5);continue}B[0].click()}return -1}"""
INFO = """()=>({node:st.node,t:st.c&&st.c.t,dt:st.d&&st.d.t,gold:st.gold,army:st.army,renown:st.renown,dread:st.dread,lords:st.d&&st.d.lords,people:st.d&&st.d.people,courage:st.d&&st.d.courage,heart:st.c&&st.c.heart,levy:st.c&&st.c.levy,seen:(st.d||st.c||{}).seen,pend:JSON.stringify((st.d||st.c||{}).pend),res:st.d&&st.d.res,hurt:st.d&&st.d.hurt,war:st.c&&st.c.war,title:(st.d||st.c||{}).title,text:document.getElementById('text').textContent.slice(0,60)})"""
# the numbers that choices change; used to see whether a reload applied anything twice
NUMS = ['gold', 'army', 'renown', 'dread', 'lords', 'people', 'courage', 'heart', 'levy', 'seen', 'res', 'hurt', 'war']

def stored(g):
    return g.evaluate("()=>JSON.parse(localStorage.getItem('%s')||'null')" % K)

class Browser:
    def __enter__(self):
        self.p = sync_playwright().start(); self.b = self.p.chromium.launch(); return self
    def __exit__(self, *a):
        self.b.close(); self.p.stop()
    def page(self, url=URL):
        c = self.b.new_context(reduced_motion='reduce', viewport={'width': 390, 'height': 780})
        g = c.new_page(); g.errs = []
        g.on('pageerror', lambda e: g.errs.append(str(e)[:200])); g.goto(url); return g

def reload_resume(g, wait=500):
    """Reload the page and press Resume the way a player would. Returns whether it was offered."""
    g.reload(); g.wait_for_timeout(300)
    if not g.is_visible('#resume'): return False
    g.click('#resume'); g.wait_for_timeout(wait); return True
