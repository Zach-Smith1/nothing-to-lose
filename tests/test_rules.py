"""Rule checks that don't need a long game: the gate ending (item 2) and the chapter-three ending rule (item 3).
   python tests/test_rules.py"""
import sys
from savelib import Browser, SET, PATHS

CH2 = """([p,n,heart,king,dest])=>{st.f={fox:'free',path:p,camp:'none',perrin:'serves',bram:'serves'};st.name='T';st.army=900;st.renown=5;st.dread=5;st.started=1;CAMP.start();
 const c=st.c;c.heart=heart;c.own={valley:{how:'home',mood:2}};const L=['west','river','high','fen','grey','silver','perrin','sea'];
 for(let i=0;i<n;i++)c.own[L[i]]={how:'sway',mood:2};for(let i=0;i<dest;i++)c.own['x'+i]={how:'dest',mood:0};
 if(king)c.own.king={how:'sway',mood:2};
 return ENDINGS.find(e=>e[0](c))[1]}"""
GATE = 'The king they opened the gate for'
fails = []
def check(name, ok, info=''):
    print(('ok   ' if ok else 'FAIL ') + name + (' ' + str(info) if info and not ok else '')); 
    if not ok: fails.append(name)
with Browser() as B:
    g = B.page()
    for p in PATHS:
        three = g.evaluate(CH2, [p, 3, 12, True, 0]); four = g.evaluate(CH2, [p, 4, 12, True, 0]); five = g.evaluate(CH2, [p, 5, 12, False, 0])
        check(f'{p}: 3 persuaded lands plus the executed king is not the gate ending', three != GATE, three)
        check(f'{p}: 4 persuaded lands is the gate ending', four == GATE, four)
        check(f'{p}: 5 persuaded lands, no king, is the gate ending', five == GATE, five)
        check(f'{p}: 4 persuaded lands but a cold heart is not the gate ending', g.evaluate(CH2, [p, 4, 9, True, 0]) != GATE)
    check('no page errors', not g.errs, g.errs)
print('\n%d failed' % len(fails) if fails else '\nall rule checks passed'); sys.exit(1 if fails else 0)
