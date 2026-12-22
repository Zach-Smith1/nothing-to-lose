import sys,json,collections
from playwright.sync_api import sync_playwright
import os
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','index.html'))
N=int(sys.argv[1]) if len(sys.argv)>1 else 6
JS="""async([path,style,seed])=>{
 let r=seed;Math.random=()=>{r=(r*16807)%2147483647;return r/2147483647};
 const $=i=>document.getElementById(i),sl=m=>new Promise(f=>setTimeout(f,m));$('name').value='Tam';$('begin').click();
 const pi={necromancer:0,dragon:1,sorcerer:2}[path];let w=0,steps=0,last='',ch=0,bad=[],picks=0,w1=0;
 while(steps++<2500){await sl(0);if($('panel').style.visibility==='hidden')continue;
  const txt=$('text').textContent;if(txt!==last){w+=txt.split(/\\s+/).length;last=txt;if(/undefined|\\[object|NaN|\\{\\w+\\}|VO:|function|=>/.test(txt+$('sum').textContent+$('acts').textContent))bad.push(txt.slice(0,90)+' | '+$('acts').textContent.slice(0,90))}
  if(!$('acts').children.length)continue;
  const B=[...$('acts').querySelectorAll('button:not(:disabled)')];if(!B.length){if(st.node==='dyn'||st.node==='cmap')bad.push('STUCK '+txt);await sl(5);continue}
  if(st.node==='cend')break;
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
 const c=st.c;return{path,style,w,w1,steps,picks,t:c?.t,title:c?.title,res:c?.res,army:st.army,levy:c?.levy,gold:st.gold,ren:st.renown,dread:st.dread,heart:c?.heart,quiet:c?.quiet,ev:c?.seen,own:c&&Object.values(c.own).map(o=>o.how).join(' '),fl:c&&Object.keys(c.fl).join(' '),bad,node:st.node}}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-sandbox']); seen=collections.defaultdict(collections.Counter)
    for path in ['necromancer','dragon','sorcerer']:
        for i in range(N):
            cx=b.new_context(reduced_motion='reduce',viewport={'width':390,'height':700}); pg=cx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
            pg.goto(URL,wait_until='domcontentloaded'); pg.wait_for_timeout(150)
            o=pg.evaluate(JS,[path,['kind','war','mix','cruel'][i%4],1234+i*7919])
            for e in o['ev'] or []: seen[path][e]+=1
            print(path[:4],o['style'],'node',o['node'],'w1',o['w1'],'w2',o['w']-o['w1'],'picks',o['picks'],'t',o['t'],o['res'],'| P',o['army'],'L',o['levy'],'g',o['gold'],'r',o['ren'],'d',o['dread'],'h',o['heart'],'q',o['quiet'],'|',o['own'],'|',o['title'],'| ev',len(o['ev'] or []))
            for x in set(o['bad']): print('   BAD',x)
            for x in errs[:2]: print('   ERR',x)
            cx.close()
    b.close()
