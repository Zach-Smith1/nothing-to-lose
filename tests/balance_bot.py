"""Plays real chapter-one-and-two games (through the screen, like a player) and records how the final war goes.
   python tests/balance_bot.py <path|all> <games per setting> [--strat random,power,best] [--lands full,few] [--out file.jsonl] [--check]
Settings: style (kind/war/mix/cruel choices) x strategy x lands. Strategy:
   random = careless map play and a random battle choice; power = careless map play and the power choice in the battle;
   best = a strong plan on the map (most lands the cheap way, soldiers every season) and the power choice.
   lands: full = take the whole island; few = stop taking lands at 4 to 6 owned (counting your valley)."""
import sys, json, os, collections
from pathlib import Path
from playwright.sync_api import sync_playwright
URL = (Path(__file__).resolve().parent.parent / 'index.html').as_uri()
JS = r"""async([path,style,strat,lands,seed])=>{
 let r=seed;Math.random=()=>{r=(r*16807)%2147483647;return r/2147483647};
 const $=i=>document.getElementById(i),sl=m=>new Promise(f=>setTimeout(f,m));$('name').value='Tam';$('begin').click();
 const pi={necromancer:0,dragon:1,sorcerer:2}[path],cap=lands==='few'?3+seed%3:99;let steps=0,war=null,errs=[];
 while(steps++<9000){await sl(0);if($('panel').style.visibility==='hidden')continue;
  if(!$('acts').children.length)continue;
  const B=[...$('acts').querySelectorAll('button:not(:disabled)')];if(!B.length){await sl(5);continue}
  if(st.node==='cend'||st.node==='dend'){const c=st.c;return{path,style,strat,lands,seed,res:c.res,war,title:c.title,own:Object.keys(c.own).length-1,hows:Object.values(c.own).map(o=>o.how).join(' '),army:st.army,levy:c.levy,t:c.t,fl:Object.keys(c.fl).join(' '),heart:c.heart,dread:st.dread,renown:st.renown,quiet:c.quiet,sworn:Object.keys(c.sworn).length,steps}}
  if(st.node==='map'){B[0].click();continue}
  if(st.node==='want'&&B.length===3){B[pi].click();continue}
  if(st.node==='cmap'){const c=st.c,T=B.map(b=>b.textContent);
   if(T.some(t=>t.startsWith('End season'))){
     if(!c.marched&&!c._m){const room=Object.keys(c.own).length-1<cap,L=room?Object.keys(LAND).filter(k=>MAPV.near.includes(k)).sort((a,b)=>strat==='best'?LAND[b].def-LAND[a].def:LAND[a].def-LAND[b].def+(Math.random()-.5)*300):[];
       if(strat==='best'){c._mi=c._mi||0;if(c._mi<L.length){CAMP.card(L[c._mi++]);continue}c._m=1;c._mi=0}else{c._m=1;if(L.length){CAMP.card(L[0]);continue}}}
     if(!c.homed&&!c._h){const O=Object.keys(c.own).filter(k=>c.own[k].how!=='dest');
       if(strat==='best'){O.sort((a,b)=>(LAND[b].ppl||0)-(LAND[a].ppl||0));c._hi=c._hi||0;if(c._hi<O.length){CAMP.card(O[c._hi++]);continue}c._h=1;c._hi=0;continue}
       c._h=1;CAMP.card(O[Math.floor(Math.random()*O.length)]);continue}
     c._m=c._h=c._hi=c._mi=0;B[T.findIndex(t=>t.startsWith('End season'))].click();continue}
   if(strat==='best'&&T.includes('Ask for soldiers')){ // an owned land: spend the order on the best soldiers it can give
     const q=['Ask for soldiers','Hire soldiers'].map(t=>B.find(b=>b.textContent.startsWith(t))).find(Boolean)||B.find(b=>b===B[0]&&!/^(Next land|Back|Hold a feast)/.test(b.textContent));
     if(q){q.click();continue}B.find(b=>b.textContent==='Back').click();continue}
   const pref=strat==='best'?['Talk','Send them','Buy','Invade','Ask','Raise','Give Vharis','Draw','Hire','Hold']:{kind:['Talk','Send them','Buy','Invade','Hire','Ask','Hold'],cruel:['Destroy','Burn it','Unmake','Invade','Raise','Give Vharis','Draw'],war:['Invade','Raise','Give Vharis','Draw','Ask','Hire'],mix:null}[style];
   if(strat==='best'&&pref&&!T.includes('Ask for soldiers')&&!T.some(t=>t.startsWith('End season'))&&!pref.some(q=>B.some(b=>b.textContent.startsWith(q)))){B.find(b=>b.textContent==='Back').click();continue}
   let act=B.filter(b=>!/^(Next land|Back)$/.test(b.textContent)),p=null;if(pref)for(const q of pref){p=act.find(b=>b.textContent.startsWith(q));if(p)break}p=p||(act.length&&act[Math.floor(Math.random()*act.length)]);
   if(!p)p=B.find(b=>b.textContent==='Back');p.click();continue}
  // the battle
  const W=st.c&&st.c.war&&st.node==='dyn'?WAR.ch():null,wi=W?W.findIndex(x=>B.some(b=>b.textContent.startsWith(x.t))):-1;
  if(W&&wi>=0&&!war){const m=[0,CAMP.foeArmy(),CAMP.total()];const en=W.map((x,i)=>({i,x,b:B.find(b=>b.textContent.startsWith(x.t))})).filter(o=>o.b);
   const pw=en.reduce((a,o)=>(!a||o.x.mult>a.x.mult)?o:a,null),pick=strat==='random'?en[Math.floor(Math.random()*en.length)]:pw;
   war={F:m[1],T:m[2],mult:pick.x.mult,power:pick===pw,t:st.c.t,own:Object.keys(st.c.own).length-1,n:en.length,d:st.dread,fl:Object.keys(st.c.fl).join(' '),ms:en.map(o=>o.x.mult),lose:pick.x.lose};pick.b.click();continue}
  let i=Math.floor(Math.random()*B.length);if(B.length>1&&style==='kind')i=0;if(B.length>1&&style==='cruel')i=B.length-1;
  if(B[0].className.includes('hold')){for(let q=0;q<14;q++){B[0].click();await sl(0)}await sl(1000);continue}
  B[i].click();if(B.length===1&&!/Continue/.test(B[0].textContent))await sl(B[0].disabled?1150:0)}
 return{path,style,strat,lands,seed,res:'STUCK',node:st.node,war}}"""
def play(b, path, style, strat, lands, seed):
    cx = b.new_context(reduced_motion='reduce', viewport={'width': 390, 'height': 700}); pg = cx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.goto(URL, wait_until='domcontentloaded'); pg.wait_for_timeout(100)
    o = pg.evaluate(JS, [path, style, strat, lands, seed]); o['errs'] = errs; cx.close(); return o
def main():
    a = [x for x in sys.argv[1:] if not x.startswith('--')]; opt = {sys.argv[i]: sys.argv[i + 1] for i in range(len(sys.argv) - 1) if sys.argv[i].startswith('--') and sys.argv[i] not in ('--check',)}
    paths = ['necromancer', 'dragon', 'sorcerer'] if a[0] == 'all' else a[0].split(','); N = int(a[1])
    strats = opt.get('--strat', 'random,power,best').split(','); lands = opt.get('--lands', 'full,few').split(','); styles = opt.get('--style', 'kind,war,mix,cruel').split(',')
    out = open(opt['--out'], 'w') if '--out' in opt else None; n = 0
    with sync_playwright() as p:
        b = p.chromium.launch()
        for path in paths:
            for s in strats:
                for l in lands:
                    for st in styles:
                        for i in range(N):
                            seed = 1000 + i * 7919 + n * 13; n += 1; o = play(b, path, st, s, l, seed); print(json.dumps(o), file=out or sys.stdout, flush=True)
        b.close()
if __name__ == '__main__': main()
