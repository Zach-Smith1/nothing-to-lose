"""Writes tests/saves/*.json from a copy of the game. The fixtures in the repo were made from chapter-three's commit 8d4b8be,
before saves had a version (index.html path as argument)."""
import sys, json
from pathlib import Path
from playwright.sync_api import sync_playwright
H = Path(__file__).resolve().parent
url = Path(sys.argv[1]).resolve().as_uri(); K = 'nothing-to-lose-ch1'
sys.path.insert(0, str(H)); from savelib import SET, TO
with sync_playwright() as p:
    b = p.chromium.launch()
    def page():
        g = b.new_context(reduced_motion='reduce', viewport={'width': 390, 'height': 780}).new_page(); g.goto(url); return g
    def grab(g): return g.evaluate("()=>localStorage.getItem('%s')" % K)
    g = page(); g.click('#begin'); g.wait_for_timeout(300)
    for _ in range(6): g.keyboard.press('Enter'); g.click('#say'); g.wait_for_timeout(250)
    (H/'saves/ch1.json').write_text(grab(g))
    g = page(); g.click('#begin'); g.wait_for_timeout(300); g.evaluate(SET, ['dragon', {}, False]); g.evaluate(TO, ['cmap', 'End season'])
    (H/'saves/ch2.json').write_text(grab(g))
    g = page(); g.click('#begin'); g.wait_for_timeout(300); g.evaluate(SET, ['necromancer', {'nanLives': 1}, True]); g.evaluate(TO, ['court', 'Let time pass'])
    (H/'saves/ch3.json').write_text(grab(g))
    b.close()
