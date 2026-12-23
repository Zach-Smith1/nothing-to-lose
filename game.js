// Runs the story: steps through lines, shows choices, eases the picture, plays sound, saves progress.
{
const $=i=>document.getElementById(i), cv=$('cv'), still=matchMedia('(prefers-reduced-motion:reduce)');
g=cv.getContext('2d');
const KEY='nothing-to-lose-ch1';
const fresh=()=>({node:'supper',i:0,name:'Corin',f:{},army:0,renown:0,dread:0,gold:0,c:null,d:null,e:null,art:{},scene:'home',started:0});
st=fresh();
let A={}, scene='hill', lines=[], log=[], phase='title', swap=null, holding=false, titleArt={open:.35};
let lift=0,oy=0,clock=3,last=0,shown={army:0};
// how fast each part of a picture moves; anything not listed uses 1.3
const SPEED={gate:.55,curtain:1.6,down:.5,dead:.9,flee:.6,bram:1.1,sun:.5,enter:.9,up:.5,rear:.9,close:1.1,learn:.6,land:.6,battle:.9,burn:1.2,turned:1.2,roof:.9,wiz:.8,fire:1.5,ember:.8,legend:1.6,sit:1.4,dark:2.4,lordrun:.35,crown:1.5,smoke:.6,cold:.7,lean:.8};
const SNAP=new Set(['kind','crowned','k','v','v2','guest','bare','fox','ghost','crowd','lights','day','who','bg','smile','wed','big','hatch','young','sit','stand']);
const LINEAR=new Set(['bram','enter','down','lordrun','flee','gate','dead','sit']);

// ---------- picture ----------
let cw=1,ch=1,dpr=1,cam={sc:1,tx:0,ty:0},goal={sc:1,tx:0,ty:0};
function size(){const r=cv.getBoundingClientRect();cw=r.width;ch=r.height;dpr=Math.min(devicePixelRatio||1,1.75);cv.width=Math.max(1,Math.round(cw*dpr));cv.height=Math.max(1,Math.round(ch*dpr));aim();Object.assign(cam,goal)}
// Where the picture goes. The art ends where the text panel begins, so the panel's real height decides the room. On a phone the map
// fits between the stats and the panel; with a land picked it zooms in on that land so its name stays readable above the panel.
function aim(){const pn=$('panel'),show=phase!=='title'&&!pn.hidden,room=show?(cw<=560?Math.max(120,Math.min(ch*.8,pn.offsetHeight-26)):216):300;$('skip').style.bottom=show?pn.offsetHeight+6+'px':'';
 if(show&&scene==='map2'&&cw<=560){const top=Math.max(48,$('tools').getBoundingClientRect().bottom),bot=ch-room+6,sel=typeof MAPV==='object'&&MAPV&&SEEDS[MAPV.sel]?SEEDS[MAPV.sel]:null;
  const fit=Math.max(.2,Math.min((bot-top)/655,cw/490)),z=sel?Math.min(2,Math.max(fit*1.25,cw/470)):fit,x0=sel?sel[0]:0,y0=sel?sel[1]+22:352;
  let ty=(top+bot)/2-y0*z;if(sel)ty=Math.min(top-20*z,Math.max(bot-685*z,ty));goal.sc=z*dpr;goal.tx=(cw/2-x0*z)*dpr;goal.ty=ty*dpr;return}
 const s=Math.max(.2,Math.min((ch-room)/684,cw/440));goal.sc=s*dpr;goal.tx=cv.width/2;goal.ty=(ch-room)*dpr-684*s*dpr}
function steer(dt){const k=still.matches?1:1-Math.exp(-dt*7);for(const p in goal)cam[p]+=(goal[p]-cam[p])*(Math.abs(goal[p]-cam[p])<.5?1:k)}
const PK={necromancer:'n',dragon:'d',sorcerer:'s'};
function draw(){S=cam.sc;oy=cam.ty;hw=Math.max(Math.abs(cam.tx),Math.abs(cv.width-cam.tx))/S;PATH=PK[st.f.path]||'n';ADULT=st.d&&scene!=='home'?1:0;
 // in chapter three, slide the picture up when a tall panel would cover the people in it
 const d=cv.width/(cv.clientWidth||1),pn=$('panel'),want=st.d&&['palace','feast','nursery','market','tower'].includes(scene)&&!A.roof&&pn.offsetTop&&pn.style.visibility!=='hidden'?Math.max(0,Math.min(235*S,oy+684*S-(pn.offsetTop+16)*d)):0;lift=still.matches?want:lift+(want-lift)*.14;
 g.setTransform(S,0,0,S,cam.tx,oy);g.fillStyle='#120f17';if(lift>1)g.fillRect(-hw-5,-oy/S-5,hw*2+10,cv.height/S+10);g.setTransform(S,0,0,S,cam.tx,oy-lift);g.globalAlpha=1;SCENES[scene](clock,phase==='title'?titleArt:A)}
function ease(dt){const goal=st.art;for(const k in goal){if(k[0]==='_')continue;const v=A[k]??0,to=goal[k];if(still.matches||SNAP.has(k)){A[k]=to;continue}
  const sp=SPEED[k]||1.3;if(LINEAR.has(k)){const m=dt*sp*.55;A[k]=Math.abs(to-v)<=m?to:v+Math.sign(to-v)*m}else{A[k]=v+(to-v)*(1-Math.exp(-dt*sp*1.8));if(Math.abs(to-A[k])<.002)A[k]=to}}}
function tick(ms){const dt=Math.min(.05,(ms-last)/1000||0);last=ms;if(!still.matches)clock+=dt;walk(dt);ease(dt);aim();steer(dt);
 if(shown.army!==st.army){const d=st.army-shown.army;shown.army+=Math.sign(d)*Math.max(1,Math.min(Math.abs(d),Math.ceil(Math.abs(d)*dt*2.5)));if(Math.abs(st.army-shown.army)<1)shown.army=st.army;hud()}
 draw();requestAnimationFrame(tick)}
new ResizeObserver(()=>{size();draw()}).observe(cv);new ResizeObserver(()=>aim()).observe($('panel'));
let force=false;
// what a screen reader says about the picture
const ALT={home:"A cramped stone farmhouse on a rainy night: a mother, a boy and his father at supper by the fire.",gate:"The gate of the keep at night.",hill:"A dark hillside under the moon.",field:"An open field at dusk.",stairs:"A stairway down into the dark.",lich:"A cold crypt of the old dead king.",hall:"A great stone hall.",camp:"A camp at night with fires.",throne:"A throne room, the throne at its centre.",peak:"A bare mountain peak high above the clouds.",cave:"A dragon's cave.",fly:"The boy flying on a dragon's back across the sky.",sea:"Open sea under a darkening sky.",isle:"A pale island and a door of light.",trial:"A burning gate, with a crowd running through the smoke.",study:"A wizard's tower study, lit by candles and books.",land:"One of the island's lands, with its ruler and people.",map2:"A map of the island, divided into eight lands.",court:"The throne room, with a visitor in front of the throne.",tower:"A tower window at night, looking out over the lands.",bed:"A sickroom, dim, by a bed.",palace:"The white palace with its blue roofs.",feast:"The feast hall, long tables and a crowd.",nursery:"A nursery with a cradle.",market:"The city market, crowded with stalls.",close:"A close-up of a face in conversation."};
const alt=()=>{const k=typeof LANDS==='object'&&scene==='land'?LNAME[LANDS[Math.round(A.k||0)]]:'';let t=(phase==='title'?"A moonlit hill with an old temple and a small figure in a red coat holding a lantern.":ALT[scene]||'An illustration.');if(k)t='The land of '+k+'. '+t;if(scene==='map2'&&typeof MAPV==='object'&&MAPV&&LNAME[MAPV.sel])t+=' '+LNAME[MAPV.sel]+' is picked.';cv.setAttribute('aria-label',t)};
function go2(name,done){ // fade between places
 if(name===scene&&!force){alt();done();return}force=false;
 const f=$('fade');clearTimeout(swap);const cut=()=>{scene=name;A={...st.art};alt();done();f.style.transition=still.matches?'none':'opacity .8s';f.style.opacity=0};
 if(still.matches){cut();return}f.style.transition='opacity .5s';f.style.opacity=1;$('panel').style.visibility='hidden';swap=setTimeout(()=>{cut();$('panel').style.visibility=''},560)}

// ---------- story ----------
const fillName=s=>(st.d?COURT.fill(s):s).replaceAll('{name}',st.name).replaceAll('{army}',Math.round(st.army).toLocaleString('en-US'));
const listFor=n=>(typeof STORY[n].lines==='function'?STORY[n].lines():STORY[n].lines||[]).map(l=>typeof l==='function'?l(st):l).filter(Boolean);
const to=x=>typeof x==='function'?x():x; // a next step is a scene's name, or a function that gives one or does something
const go=x=>{const n=to(x);if(typeof n==='string')enter(n)};
function enter(n){const N=STORY[n],same=N.scene===st.scene&&st.started;st.node=n;st.i=0;st.started=1;lines=listFor(n);paginate();
 st.art=same?{...st.art,...N.art}:{...N.art};if(!same||N.fresh)for(const k in N.art||{})if(SNAP.has(k))A[k]=N.art[k];if(N.scene==='hall'&&n==='hall2')st.art.back=1;
 if(!same)st.prev={};st.scene=N.scene;const first=lines[0];
 go2(N.scene,()=>{amb(N.scene);if(first?.[2])Object.assign(st.art,first[2]);reserve();show(true)})}
// Lines that belong together are shown together: no picture change or sound in between, at most three lines and about 250
// characters (210 when speakers take turns, which are then named line by line). A line with a picture change or a sound starts its own screen, and a big moment stands alone.
let pg=[],nextOk=0;
function paginate(){pg=[];let c=null;lines.forEach((l,i)=>{const t=fillName(l[1]).length;
 if(c&&!lines[c.b][4]&&!l[2]&&!l[3]&&!lines[c.a][3]&&c.n<3&&c.len+t<=(l[0]===lines[c.a][0]?250:210)){c.b=i;c.n++;c.len+=t}else pg.push(c={a:i,b:i,n:1,len:t})})}
const pageAt=i=>Math.max(0,pg.findIndex(p=>i>=p.a&&i<=p.b));
function setPage(P){const L=lines.slice(P.a,P.b+1),w0=L[0][0];
 if(L.every(l=>l[0]===w0))say(w0,L.map(l=>l[1]).join('\n'));
 else{say('','');$('text').replaceChildren(...L.map(l=>{const d=document.createElement('span'),w=WHO[l[0]];d.className=l[0]==='H'?'l h':'l';if(w){const b=document.createElement('b');b.textContent=(l[0]==='H'?st.name:w[0])+': ';b.style.color=w[1];d.append(b)}d.append(fillName(l[1]));return d}))}
 $('chips').textContent=lines[P.b][4]||''}
// keep the text and the buttons where they are from one screen of a scene to the next: the panel is as tall as the tallest one
function reserve(){const say=$('say'),box=$('acts'),N=STORY[st.node];say.style.minHeight=box.style.minHeight='';if(pg.length<2)return;let h=0;
 for(const P of pg){setPage(P);h=Math.max(h,say.offsetHeight)}say.style.minHeight=Math.min(h,ch*.3)+'px';
 if(N.choices)try{const l=to(N.choices);boxFor(l);box.replaceChildren(...btns(l));box.style.minHeight=Math.min(box.offsetHeight,ch*.45)+'px'}catch{}}
function show(isNew){const N=STORY[st.node],pi=pageAt(st.i),P=pg[pi],l=lines[P.a];st.i=P.a;setPage(P);if(isNew){if(l[3])sfx(l[3]);for(let i=P.a;i<=P.b;i++){const m=lines[i],w=WHO[m[0]];log.push([w?(m[0]==='H'?st.name:w[0]):'',fillName(m[1])])}while(log.length>300)log.shift()}
 save();nextOk=performance.now()+350;const lastPage=pi===pg.length-1;
 if(!lastPage)return acts([{t:'Continue',next:1}],'one');
 if(N.choices)return acts(to(N.choices));
 if(N.act)return act(N.act);
 if(N.end)return finish();
 acts([{t:'Continue',next:1}],'one')}
function say(who,text){const w=WHO[who];$('who').textContent=w?(who==='H'?st.name:w[0]):'';$('who').style.color=w?w[1]:'';const p=$('text');p.textContent=fillName(text);$('chips').textContent='';p.classList.remove('in');void p.offsetWidth;p.className=who==='H'?'h in':'in';$('sum').hidden=true}
// a quick second tap must not skip text that hasn't been read: real taps are ignored for a moment after a new screen appears
function advance(e){if(['cmap','cend','court','dend'].includes(st.node))return;if(phase!=='play'||$('panel').style.visibility==='hidden')return;if(e&&e.isTrusted&&performance.now()<nextOk)return;const N=STORY[st.node],pi=pageAt(st.i);if(pi<pg.length-1){st.i=pg[pi+1].a;const l=lines[st.i];if(l[2])Object.assign(st.art,l[2]);show(true)}else if(N.next&&!N.act&&!N.choices)go(N.next)}
// skip: keep pressing Continue until the next choice, or something to do with your hands
let skipping=0;const contOnly=()=>{const k=$('acts').children;return k.length===1&&k[0].dataset.cont==='1'};
async function skip(){if(skipping||job||!contOnly())return;skipping=1;$('skip').disabled=true;try{for(let n=0;n<120&&contOnly();n++){advance();for(let w=0;w<60&&$('panel').style.visibility==='hidden';w++)await new Promise(r=>setTimeout(r,30));await new Promise(r=>setTimeout(r,0))}}finally{skipping=0;$('skip').disabled=false}}
let locked=0;
function boxFor(list,cls){const box=$('acts');box.className=cls||(list.length===4||list.length>=5&&innerWidth<=560?'pair':list.length===3?'one three':'');if(list.length===3&&innerWidth>560){box.className='';box.style.gridTemplateColumns='repeat(3,minmax(0,1fr))'}else box.style.gridTemplateColumns='';return box}
function btns(list){return list.filter(Boolean).map(c=>{const b=document.createElement('button');if(c.small)b.className='sm';if(c.main)b.className='go';b.textContent=fillName(c.t);const sub=to(c.sub);if(sub){const s=document.createElement('small');s.textContent=fillName(sub);b.append(s)}b.disabled=!!c.off;if(c.next)b.dataset.cont='1';
  b.onclick=e=>{if(c.next)return advance(e);if(performance.now()<locked)return;tick1();Object.assign(st.f,c.set);for(const k in c.add||{})st[k]+=c.add[k];hud();log.push([st.name,fillName(c.t)]);const art=c.art;if(art)Object.assign(st.art,art);
   if(st.f.bram==='dungeon'&&art?.bram===0||st.f.bram==='home')st.art._bout=A._bout=1;go(c.go)};return b})}
function acts(list,cls){const box=boxFor(list,cls),cont=list.length===1&&list[0].next;$('skip').hidden=!cont;locked=performance.now()+(list[0].next||still.matches?0:450);
 // a lone Continue stays the same button from screen to screen, so focus and a screen reader's place don't move
 if(cont&&contOnly()&&box.firstChild.textContent===fillName(list[0].t)){box.firstChild.disabled=false;return}
 box.replaceChildren(...btns(list));settle()}
// after the content changes, put focus on the text (it is read out), so the next Tab lands on its first button
// the text may shrink a little (never under 17px) before the panel has to scroll; if it still scrolls, a cue says so
function fit(){const t=$('text'),pn=$('panel');if(pn.hidden)return;t.style.fontSize='';let f=parseFloat(getComputedStyle(t).fontSize);const sm=t.classList.contains('sm');
 for(let i=0;i<8&&f>17&&pn.scrollHeight>Math.min(pn.clientHeight,cw<=560?ch*.56:1e9)+1;i++){f-=1;t.style.fontSize=f+'px'}cue()}
function cue(){const pn=$('panel');$('more').hidden=!(pn.scrollHeight>pn.clientHeight+2&&pn.scrollTop+pn.clientHeight<pn.scrollHeight-4)}
$('panel').addEventListener('scroll',cue);
const settle=()=>{fit();if(document.activeElement===$('name')||!$('log').hidden)return;$('say').focus({preventScroll:true})};
const focusFirst=()=>{const b=$('acts').querySelector('button:not(:disabled)');if(b&&document.activeElement!==$('name'))b.focus({preventScroll:true})};
// things you do with your hands: tap several times, or hold
let job=null;
function act(a){const box=$('acts');$('skip').hidden=true;box.className='one';box.style.gridTemplateColumns='';const b=document.createElement('button');box.replaceChildren(b);job={...a,k:0,said:0};
 const done=()=>{const n=STORY[st.node].next;job=null;if(st.node==='circlet')st.army=350;setTimeout(()=>go(n),a.type==='hold'?900:a.n>1?1100:500);b.disabled=true};
 if(a.type==='tap'){b.textContent=a.label;b.onclick=()=>{if(!job||b.disabled)return;job.k++;st.art[a.key]=job.k/a.n;if(a.n>1)A[a.key]=st.art[a.key];sfx(a.sfx);const s=a.say?.[job.k];if(s){say('',s);log.push(['',s])}if(job.k>=a.n)done()}}
 else{b.className='hold';const bar=document.createElement('i'),sp=document.createElement('span');sp.textContent=a.label;b.append(bar,sp);job.bar=bar;job.done=done;const on=e=>{if(e.type==='keydown'&&e.key!==' '&&e.key!=='Enter')return;if(e.type==='keydown')e.preventDefault();else try{b.setPointerCapture(e.pointerId)}catch{}holding=true},off=()=>holding=false;
  b.onpointerdown=b.onkeydown=on;b.onpointerup=b.onpointercancel=b.onkeyup=b.onblur=off;b.oncontextmenu=e=>e.preventDefault();b.onclick=e=>{if(e.detail===0&&job)job.k=Math.min(1,job.k+.08)}}
 focusFirst()}
let stepT=0;
function walk(dt){const m=job&&job.type==='hold'&&holding?1:0;A._mv=(A._mv||0)+(m-(A._mv||0))*Math.min(1,dt*8);if(!job||job.type!=='hold')return;if(m)job.k=Math.min(1,job.k+dt/job.dur);
 st.art[job.key]=A[job.key]=job.k;job.bar.style.width=job.k*100+'%';if(job.army)st.army=Math.round(job.army*job.k);if(shown.army>st.army)shown.army=st.army;
 if(m&&(stepT-=dt)<0){stepT=job.sfx==='step'?.62:job.sfx==='wing'?1.15:1.4;sfx(job.sfx)}
 for(const q in job.say)if(job.k>=+q&&job.said<+q){job.said=+q;say('',job.say[q]);log.push(['',job.say[q]]);if(+q>.55&&job.key==='walk')sfx('armor')}
 if(job.k>=1){holding=false;if(job.army)st.army=job.army;job.done()}}
function hud(){const p=PATHS[st.f.path],on=st.army>0||st.renown>0||st.dread>0;$('hud').replaceChildren(...(on?[...(st.e&&st.e.on&&st.e.from?[['Gold',st.gold],['Lords',st.e.lords],['People',st.e.people],['Fear',st.e.from.fear,st.e.from.fearState==='plain'?'':st.e.from.fearState]]:st.d?[['Gold',st.gold],['Lords',st.d.lords],['People',st.d.people],['Fear',COURT.fear(),COURT.fearTag()]]:[[p?p.power:'Army',Math.round(shown.army)],...(st.c?[['Gold',st.gold]]:[]),['Renown',st.renown],['Dread',st.dread]])]:[]).map(([k,v,t])=>{const s=document.createElement('span'),b=document.createElement('b');b.textContent=v;s.append(b,k);if(t){const i=document.createElement('i');i.textContent=t;s.append(i)}return s}))}
function sumList(L){$('sum').replaceChildren(...L.filter(Boolean).map(x=>{const li=document.createElement('li');li.textContent=x;return li}));$('sum').hidden=!L.filter(Boolean).length}
function finish(){MAPV={own:{valley:{how:'home',mood:2}},sel:null,near:[],foe:0,ppl:{valley:8}};sumList([OUTCOME.camp[st.f.camp]?.(),OUTCOME.perrin[st.f.perrin]?.(),OUTCOME.bram[st.f.bram]?.()]);markDone();
 acts([{t:'Begin chapter two',sub:'Take the rest of the island',go:()=>CAMP.start(),main:1},{t:'Change what happened in the keep',go:()=>{const c=st.f.camp,base=by(300,400,350);st.army=base+(c==='raise'?by(40,60,60):0);st.dread=c==='none'?1:2;st.renown=c==='none'?1:0;delete st.f.perrin;delete st.f.bram;hud();enter('gate2')}},{t:'Start again',sub:'Try another path',go:restart}])}
function restart(){const n=st.name;st=fresh();st.name=n;shown.army=0;log=[];hud();enter('supper')}
function markDone(){try{localStorage.setItem(KEY+'-done','1')}catch{}}

// ---------- what campaign.js uses ----------
const names=a=>{const o={...a};for(const k of['v','v2'])if(typeof o[k]==='string')o[k]=Math.max(0,VIS.indexOf(o[k]));if(typeof o.k==='string')o.k=LANDS.indexOf(o.k);return o};
self.G={
 play(node,same){node.art=names(node.art||{});if(same)node.fresh=1;STORY.dyn=node;enter('dyn')},
 map(done,where='map2',art={}){st.scene=where;st.art=art;st.started=1;job=null;for(const k in art)if(SNAP.has(k))A[k]=art[k];go2(where,()=>{amb(where==='map2'?'map':where);done();hud()})},
 panelOnly(f){f()},
 panel(title,text,facts,list,extra,cls){alt();st.i=0;$('say').style.minHeight=$('acts').style.minHeight='';say('',text);$('who').textContent=title;$('who').style.color='#ffd9a0';$('text').className='sm in';sumList([...(facts||[]),extra]);acts(list,cls||(list.length>3?'pair':''))},
 sheet(title,groups){$('logh').textContent=title;$('logt').replaceChildren(...groups.flatMap(([h,rows])=>{const t=document.createElement('h3');t.textContent=h;return[t,...rows.map(([a,b])=>{const p=document.createElement('p');if(a){const s=document.createElement('b');s.textContent=a+'. ';p.append(s)}p.append(b);return p})]}));$('log').hidden=false;$('log').scrollTop=0;$('logx').focus({preventScroll:true})},
 names,sfx:n=>sfx(n),hud,save:()=>save(),checkpoint:()=>checkpoint(),restart,markDone,shown(){shown.army=st.army}};

// ---------- saving ----------
// A save carries a version (v). Saves from before versions existed have none and are upgraded when read:
// anything missing is filled in, anything already there is left alone. The key stays the same for old saves.
const SAVE_VERSION=7;
const FILL_C=()=>({t:0,own:{},px:{},weak:{},sworn:{},grown:{},levied:{},tried:{},levy:0,heart:0,quiet:0,seen:[],law:[],lawn:0,fl:{},wars:0,war:0,marched:0,homed:0,firstWon:'',firstHow:'',firstT:0,firstInv:'',report:[],pend:null});
const FILL_D=()=>({t:0,acts:2,lords:3,people:3,courage:1,fx:0,know:0,plot:1,seats:{},love:{},dates:{},when:{},home:{},met:[],wives:[],kids:[],seen:[],walks:[],talk:0,op:{},stn:{},echo:[],report:[],skill:{},gt:{},gn:{},ft:{},bq:{},pn:'',did:{},jl:{},sc:{},pfx:0,lb:0,fs:'',aft:{},more:[],works:[],asked:{},thaw:{},cap:{},pend:null,rumors:[],gb:null,gk:null,carry:null,late:0});
// chapter four's state (st.e): the handover record (from), what has happened since, and the saved turn queue (pend). The rules are in war.js, the screens in ch4.js
const FILL_E=()=>({t:0,pend:null,on:0,from:null,lords:5,people:5,op:{},taken:[],lostN:0,heirs:[],ch:{},gate:'',family:'',used:{},seen:[],note:[],done:0,hold:{taken:[],away:[]},teach:'',roadLeft:0,flightUsed:0,warned:0,rec:null,plan:null,rep:null});
function fillIn(o,def,where){if(!o||typeof o!=='object'||Array.isArray(o))throw Error(where+' is not an object');
 for(const k in def){const d=def[k];if(o[k]===undefined)o[k]=d;else if(d!==null&&(Array.isArray(d)!==Array.isArray(o[k])||typeof d!==typeof o[k]||(typeof d==='object'&&o[k]===null)))throw Error(where+'.'+k+' has the wrong shape')}return o}
function upgrade(s){fillIn(s,{...fresh(),v:0},'save');if(s.c!==null)fillIn(s.c,FILL_C(),'save.c');if(s.d!==null)fillIn(s.d,FILL_D(),'save.d');if(s.e!==null)fillIn(s.e,FILL_E(),'save.e');if(!(s.v>=SAVE_VERSION))s.v=SAVE_VERSION;return s}
const snap=()=>({...st,art:{...st.art},v:SAVE_VERSION});
function save(as){if(st.node==='dyn'&&!as)return;try{localStorage.setItem(KEY,JSON.stringify({...snap(),node:as||st.node}))}catch{}}
// a scene (node 'dyn') can't be saved as it is, so a checkpoint is saved as the menu it belongs to; the saved queue (pend) says where to carry on
const checkpoint=()=>save(st.e&&st.e.on?'war':st.d?'court':'cmap');
// A save that can't be read is never deleted or replaced: its text is copied under a second key first (and a save that
// is about to be upgraded is copied too). The copy is only added to, never removed.
const BACKUP=KEY+'-backup';
function backup(raw){try{if(raw==null)return;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(BACKUP)&&localStorage.getItem(k)===raw)return}localStorage.setItem(localStorage.getItem(BACKUP)==null?BACKUP:BACKUP+'-'+Date.now(),raw)}catch{}}
function load(){let raw=null;try{raw=localStorage.getItem(KEY)}catch{return null}if(raw==null)return null;
 try{const o=JSON.parse(raw),old=!(o&&o.v>=SAVE_VERSION),s=upgrade(o);if(old)backup(raw);return s}catch{backup(raw);return null}}
// a save whose scene is gone: begin that chapter again, keeping what was decided before it
function lost(){try{backup(localStorage.getItem(KEY))}catch{}hud();force=true;if(st.e&&st.e.on&&st.d&&st.d.carry){st.e=null;return WAR4S.start()}if(st.d)return COURT.start(st.d.from);if(st.c)return CAMP.start(st.c.from);restart()}
function resume(s){try{resume1(s)}catch{try{lost()}catch{restart()}}}
function resume1(s){st={...fresh(),...s};shown.army=st.army;play();if(st.e&&st.e.on&&st.e.from&&(st.node==='war'||st.node==='eend')){hud();force=true;WAR4S.resume();return}if(st.d&&(st.node==='court'||st.node==='dend')){hud();force=true;COURT.resume();return}if(st.c&&(st.node==='cmap'||st.node==='cend')){hud();force=true;CAMP.resume();return}if(!STORY[st.node]||st.node==='dyn'){lost();return}lines=listFor(st.node);paginate();st.i=Math.min(st.i,lines.length-1);if(STORY[st.node].act){for(const k of[STORY[st.node].act.key])st.art[k]=0;if(STORY[st.node].act.army)st.army=shown.army=0}hud();
 force=true;go2(st.scene,()=>{amb(st.scene);reserve();show(false)})}
function play(){phase='play';$('title').hidden=true;$('panel').hidden=$('top').hidden=false;size()}

// ---------- sound, all made here ----------
let ac,out,noise,bed=[],soundOn=true;try{soundOn=localStorage.getItem(KEY+'-snd')!=='0'}catch{}
function wake(){if(ac){ac.resume?.();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();out=ac.createGain();out.gain.value=soundOn?.8:0;out.connect(ac.destination);noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);const d=noise.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;b=(b+.02*w)/1.02;d[i]=w*.35+b*2.2}}
const env=(v,a,d)=>{const q=ac.createGain(),n=ac.currentTime;q.gain.setValueAtTime(0,n);q.gain.linearRampToValueAtTime(v,n+a);q.gain.exponentialRampToValueAtTime(.0001,n+a+d);q.connect(out);return q};
const hiss=(f,q,v,a,d,type='bandpass')=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter();s.buffer=noise;b.type=type;b.frequency.value=f;b.Q.value=q;s.connect(b).connect(env(v,a,d));s.start(0,Math.random()*2,a+d+.1)};
const tone=(f,v,a,d,type='sine',to)=>{const o=ac.createOscillator();o.type=type;o.frequency.value=f;if(to)o.frequency.exponentialRampToValueAtTime(to,ac.currentTime+a+d);o.connect(env(v,a,d));o.start();o.stop(ac.currentTime+a+d+.1)};
function sfx(n){if(!ac||!soundOn)return;({bell(){for(const i of[0,1,2,3])setTimeout(()=>{[1,2.01,2.76,5.4].forEach((m,j)=>tone(392*m,.16/(j+1),.005,1.8/(j*.6+1)))},i*620)},boom(){tone(92,.8,.01,1.5,'sine',34);hiss(130,.6,.7,.01,1)},chain(){for(let i=0;i<13;i++)setTimeout(()=>hiss(1700+Math.random()*900,5,.22,.002,.07),i*120);setTimeout(()=>sfx('boom'),1750)},stone(){hiss(420,1.2,.5,.004,.2);tone(120,.25,.004,.13)},step(){hiss(210,1,.34,.004,.13)},armor(){for(let i=0;i<7;i++)setTimeout(()=>hiss(2300+Math.random()*1900,8,.13,.003,.13),i*75+Math.random()*50)},march(){for(let i=0;i<6;i++)setTimeout(()=>{hiss(170,1,.7,.004,.18);tone(64,.4,.004,.16)},i*430)},growl(){tone(48,.7,.15,1.3,'sawtooth',36);hiss(120,1,.6,.2,1.2)},roar(){hiss(500,.5,.8,.12,1.3);hiss(150,.6,.9,.1,1.4);tone(60,.5,.05,1.2,'sawtooth',40)},wing(){hiss(180,.7,.8,.12,.5)},keys(){for(let i=0;i<5;i++)setTimeout(()=>tone(2100+Math.random()*1700,.05,.002,.18,'triangle'),i*55)}})[n]?.()}
const tick1=()=>{if(ac&&soundOn)hiss(900,3,.12,.002,.05)};
// background: [wind, fire, drone notes]
const BED={home:[.03,.5,[]],gate:[.05,0,[]],field:[.16,.12,[73.4,110]],hill:[.2,0,[65.4,98]],stairs:[.1,0,[61.7,92.5]],lich:[.05,.12,[55,82.4,116.5]],hall:[.06,0,[49,73.4,103.8]],camp:[.07,.45,[55,82.4]],throne:[.05,0,[73.4,110,146.8]],map:[.09,0,[73.4,110,146.8,220]],peak:[.28,0,[61.7,92.5]],cave:[.05,.35,[49,73.4]],fly:[.3,0,[110,146.8,220]],sea:[.2,0,[73.4,110,164.8]],isle:[.08,0,[146.8,220,293.7]],trial:[.06,0,[82.4,123.5,164.8]],study:[.03,.1,[110,164.8,220]],land:[.12,0,[73.4,110]],court:[.04,.12,[73.4,110]],tower:[.2,0,[65.4,98,146.8]],bed:[.05,.2,[82.4,123.5]],palace:[.04,0,[98,146.8,196]],feast:[.03,.3,[110,164.8,220]],nursery:[.03,.25,[146.8,220,293.7]],market:[.1,0,[98,146.8]],close:[.05,.08,[110,146.8,220]],map2:[.09,0,[73.4,110]]};
let crackle;
function amb(n){if(!ac)return;const now=ac.currentTime;for(const q of bed){q.gain.gain.cancelScheduledValues(now);q.gain.gain.setTargetAtTime(0,now,.5);q.src.stop(now+3)}bed=[];clearInterval(crackle);const[w,f,ds]=BED[n]||[0,0,[]];
 const add=(src,node,v)=>{const q=ac.createGain();q.gain.value=0;q.gain.setTargetAtTime(v,now,1);node.connect(q).connect(out);src.start();bed.push({gain:q,src})};
 const loop=(fr,q,v,type='lowpass')=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter();s.buffer=noise;s.loop=true;b.type=type;b.frequency.value=fr;b.Q.value=q;s.connect(b);add(s,b,v)};
 if(w)loop(420,1.4,w*1.6);if(f){loop(300,.4,f*.35);crackle=setInterval(()=>{if(soundOn&&Math.random()<.6)hiss(1500+Math.random()*2500,2,.10*f*2,.001,.03+Math.random()*.04)},130)}
 ds.forEach((h,i)=>{for(const k of[1,1.006]){const o=ac.createOscillator(),b=ac.createBiquadFilter();o.type='sawtooth';o.frequency.value=h*k;b.type='lowpass';b.frequency.value=210+i*60;o.connect(b);add(o,b,.05)}})}
function sndLabel(){$('snd').textContent=soundOn?'Mute':'Unmute'}
$('snd').onclick=()=>{soundOn=!soundOn;wake();if(out)out.gain.value=soundOn?.8:0;if(soundOn&&!bed.length)amb(scene);sndLabel();try{localStorage.setItem(KEY+'-snd',soundOn?'1':'0')}catch{}};

// ---------- controls ----------
$('begin').onclick=()=>{wake();st=fresh();const n=$('name').value.trim()||'Corin';st=fresh();st.name=n;shown.army=0;log=[];hud();A={...titleArt};play();force=true;enter('supper')};
$('name').onkeydown=e=>{if(e.key==='Enter')$('begin').click()};
$('say').onclick=e=>{if(!job)advance(e)};$('skip').onclick=skip;$('say').onkeydown=e=>{if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();const b=$('acts').querySelector('button:not(:disabled)');if(contOnly())advance();else if(b)b.focus({preventScroll:true})};cv.onclick=e=>{if(st.node==='cmap'&&phase==='play'){const r=cv.getBoundingClientRect(),d=cv.width/r.width;CAMP.tap(((e.clientX-r.left)*d-cam.tx)/cam.sc,((e.clientY-r.top)*d-cam.ty)/cam.sc);return}if(!job)advance(e)};
$('logb').onclick=()=>{$('logh').textContent='So far';$('logt').replaceChildren(...log.map(([w,x])=>{const p=document.createElement('p');if(w){const b=document.createElement('b');b.textContent=w+': ';p.append(b)}p.append(x);return p}));$('log').hidden=false;$('log').scrollTop=1e6;$('logx').focus({preventScroll:true})};
$('logx').onclick=()=>{$('log').hidden=true;focusFirst()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('log').hidden)$('logx').click()});
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
{const n=document.createElement('canvas');n.width=n.height=160;const q=n.getContext('2d'),I=q.createImageData(160,160);for(let i=0;i<I.data.length;i+=4){I.data[i]=I.data[i+1]=I.data[i+2]=Math.random()*255;I.data[i+3]=255}q.putImageData(I,0,0);$('grain').style.background=`url(${n.toDataURL()})`}
const saved=load();if(saved?.started){$('resume').hidden=false;$('resume').onclick=()=>{wake();resume(saved)};if(saved.name)$('name').value=saved.name}
sndLabel();size();alt();
const hot=window.claude?.hot;hot?.snapshot?.(()=>phase==='play'?{play:st.node==='dyn'?load():snap()}:{name:$('name').value});
const start=d=>{if(d?.play&&(STORY[d.play.node]||d.play.c))resume(d.play);else if(d?.name)$('name').value=d.name;requestAnimationFrame(tick)};
hot?.ready?hot.ready(start):start(hot?.data);
// for the tests
self.ntl={cam:()=>cam,pg:()=>pg,lines:()=>lines,pageAt,fillName,unlock:()=>{nextOk=0},locked:()=>locked-performance.now()};
// for checking pictures while building
self.peek=(name,art,s=30)=>{phase='play';$('title').hidden=true;$('top').hidden=$('panel').hidden=false;scene=name;st.scene=name;st.art={...art};A={...art};clock=s};
}
