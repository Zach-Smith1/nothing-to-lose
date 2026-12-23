import sys,json,collections
from playwright.sync_api import sync_playwright
import os
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','index.html'))
N=int(sys.argv[1]) if len(sys.argv)>1 else 6
JS="""async([path,style,seed])=>{
 let r=seed;Math.random=()=>{r=(r*16807)%2147483647;return r/2147483647};
 const $=i=>document.getElementById(i),sl=m=>new Promise(f=>setTimeout(f,m));$('name').value='Tam';$('begin').click();
 const pi={necromancer:0,dragon:1,sorcerer:2}[path];let w=0,steps=0,last='',c2=null,w2=0,ch=0,bad=[],picks=0,w1=0,tb=0;
 while(steps++<6000){await sl(0);if($('panel').style.visibility==='hidden')continue;
  const txt=$('text').textContent;if(txt!==last){w+=txt.split(/\\s+/).length;last=txt;if(/undefined|\\[object|NaN|\\{\\w+\\}|VO:|function|=>/.test(txt+$('sum').textContent+$('acts').textContent))bad.push(txt.slice(0,90)+' | '+$('acts').textContent.slice(0,90))}
  if(!$('acts').children.length)continue;
  const B=[...$('acts').querySelectorAll('button:not(:disabled)')];if(!B.length){if(st.node==='dyn'||st.node==='cmap')bad.push('STUCK '+txt);await sl(5);continue}
  if(st.node==='cend'){c2={...st.c};w2=w;const t3=B.find(b=>/^Begin chapter three/.test(b.textContent));if(!t3){bad.push('NO CHAPTER THREE');break}t3.click();continue}
  if(st.node==='dend'){const t4=B.find(b=>/^Begin chapter four/.test(b.textContent));if(!t4){bad.push('NO CHAPTER FOUR');break}t4.click();continue}
  if(st.node==='eend'){const go=B.find(b=>/^Go on to spring/.test(b.textContent));if(go&&st.e&&st.e.t<2){go.click();continue}
   if(!st.e||!st.e.on||st.e.t<3||!/still being written/.test($('panel').textContent))bad.push('BAD CHAPTER FOUR END '+txt.slice(0,80));break}
  if(st.e&&st.e.on&&B.some(b=>/^Let it happen/.test(b.textContent))){ // the war table: look at a place and one token, then let it happen
   if(tb<1){const pl=B.find(b=>/against/.test(b.textContent));tb++;if(pl){pl.click();continue}}
   B.find(b=>/^Let it happen/.test(b.textContent)).click();tb=0;continue}
  if(st.e&&st.e.on&&B.some(b=>/^Back to the table/.test(b.textContent))){const tk=B.find(b=>!/^(Back to the table)/.test(b.textContent)&&!/^Ask/.test(b.textContent));if(tb<2&&tk){tb++;tk.click();continue}B.find(b=>/^Back to the table/.test(b.textContent)).click();continue}
  if(st.node==='court'){ // chapter three's menus: fill the council, then spend each turn, courting first for most rulers
   const T=B.map(b=>b.textContent),f=p=>B.find(b=>b.textContent.startsWith(p)),d=st.d,pick=L=>L[Math.floor(Math.random()*L.length)];let q;
   if(f('Let time pass')){const empty=Object.keys(SEATS).some(k=>!d.seats[k]);q=!d.acts?f('Let time pass'):empty?f('Call your council'):style!=='cruel'&&d.wives.length<(style==='war'?3:1)?f('Go courting'):pick(['Hold court','See your family','Call your council','Walk in','Talk to','Go courting'].map(f).filter(Boolean))}
   else q=f('Ask her to marry')||B.find(b=>/^(Steward|Marshal|Spymaster|Voice of the people)Empty/.test(b.textContent))||B.find(b=>/could ask/.test(b.textContent))||pick(B.filter(b=>!/^(Back$|Meet |Choose someone)/.test(b.textContent)))||B[0];
   q.click();continue}
  if(st.node==='map'){w1=w;B[0].click();continue}
  if(st.node==='want'&&B.length===3){B[pi].click();picks++;continue}
  if(st.node==='cmap'){const c=st.c,T=B.map(b=>b.textContent);
   if(T.some(t=>t.startsWith('End season'))){ // main map
     if(!c.marched&&!c._m){c._m=1;const near=(()=>{const a=[];for(const k in c.own)0;return a})();c._try=(c._try||0)+1;
       const L=Object.keys(LAND).filter(k=>MAPV.near.includes(k)).sort((a,b)=>LAND[a].def-LAND[b].def+(Math.random()-.5)*300);if(L.length){CAMP.card(L[0]);continue}}
     if(!c.homed&&!c._h){c._h=1;const O=Object.keys(c.own).filter(k=>c.own[k].how!=='dest');CAMP.card(O[Math.floor(Math.random()*O.length)]);continue}
     c._m=c._h=0;B[T.findIndex(t=>t.startsWith('End season'))].click();continue}
   const pref={kind:['Talk','Send them','Buy','Invade','Hire','Ask','Hold'],cruel:['Destroy','Burn it','Unmake','Invade','Raise','Give Vharis','Draw'],war:['Invade','Raise','Give Vharis','Draw','Ask','Hire'],mix:null}[style];
   let act=B.filter(b=>!/^(Next land|Back)$/.test(b.textContent)),p=null;if(pref)for(const q of pref){p=act.find(b=>b.textContent.startsWith(q));if(p)break}p=p||(act.length&&act[Math.floor(Math.random()*act.length)]);
   if(!p)p=B.find(b=>b.textContent==='Back');p.click();continue}
  if(B.length>1)picks++;
  let i=Math.floor(Math.random()*B.length);if(B.length>1&&style==='kind')i=0;if(B.length>1&&style==='cruel')i=B.length-1;
  if(B[0].className.includes('hold')){for(let q=0;q<14;q++){B[0].click();await sl(0)}await sl(1000);continue}
  B[i].click();if(B.length===1&&!/Continue/.test(B[0].textContent))await sl(B[0].disabled?1150:0)}
 const c=c2||st.c,d=st.d;return{w3:w-w2,t3:d&&d.title,r3:d&&d.res,wives:d&&d.wives.join('+'),kids:d&&d.kids.length,path,style,w,w1,steps,picks,t:c?.t,title:c?.title,res:c?.res,army:st.army,levy:c?.levy,gold:st.gold,ren:st.renown,dread:st.dread,heart:c?.heart,quiet:c?.quiet,ev:c?.seen,own:c&&Object.values(c.own).map(o=>o.how).join(' '),fl:c&&Object.keys(c.fl).join(' '),bad,node:st.node,dd:d&&{people:d.people,lords:d.lords,courage:d.courage,fear:d.fx,know:d.know,plot:d.plot,home:Object.values(d.home).reduce((a,b)=>a+(+b||0),0),seen:d.seen.length,talk:d.talk,walks:d.walks.length,wives:d.wives.length,kids:d.kids.length,met:d.met.length,tfl:['t_free','t_bound','t_dead'].find(k=>st.c.fl[k])||'',q:st.c.quiet,h:st.c.heart}}}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-sandbox'],executable_path=os.environ.get('CHROME') or None); seen=collections.defaultdict(collections.Counter)
    for path in os.environ.get('PB_PATHS','necromancer,dragon,sorcerer').split(','):
        for i in range(N):
            cx=b.new_context(reduced_motion='reduce',viewport={'width':390,'height':700}); pg=cx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
            pg.goto(URL,wait_until='domcontentloaded'); pg.wait_for_timeout(150)
            o=pg.evaluate(JS,[path,os.environ.get('PB_STYLES','kind,war,mix,cruel').split(',')[i%len(os.environ.get('PB_STYLES','kind,war,mix,cruel').split(','))],int(os.environ.get('PB_SEED','1234'))+i*7919])
            for e in o['ev'] or []: seen[path][e]+=1
            print(path[:4],o['style'],'node',o['node'],'w1',o['w1'],'w2',o['w']-o['w1']-o['w3'],'w3',o['w3'],'picks',o['picks'],'t',o['t'],o['res'],'| P',o['army'],'L',o['levy'],'g',o['gold'],'r',o['ren'],'d',o['dread'],'h',o['heart'],'q',o['quiet'],'|',o['own'],'|',o['title'],'| ev',len(o['ev'] or []),'| CH3',o['r3'],o['wives'],o['kids'],o['t3'])
            if os.environ.get('PB_JSON'): open(os.environ['PB_JSON'],'a').write(json.dumps({k:o.get(k) for k in ('path','style','t3','r3','wives','kids','res','title','heart','quiet','dd')})+'\n')
            for x in set(o['bad']): print('   BAD',x)
            for x in errs[:2]: print('   ERR',x)
            cx.close()
    b.close()
