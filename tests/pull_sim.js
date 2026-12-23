// The light chapter-three simulation used by pull_check.js. Runs inside the game's own Node context (nodeenv.js), no browser, no UI.
// sim(style, seed, kind) plays nine half-years of chapter three the way a style would, using the game's own COURT/CAMP code, then reads the feast at the eve.
// It does NOT run the fixed story scenes (FIX3), courting scenes or petitions: only jobs, the walk, feasting a land, the four band scenes,
// bought lands asking again, and one random event a half-year (its first affordable choice's numbers, picked at random).
// styles: 'lords' (lords first), 'people' (people first), 'nobody' (loves nobody, uses power).  kind: 0..1, how kindly the island was won.
function sim(style,seed,kind,o){
 o=o||{};let a=seed>>>0;const rnd=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 Math.random=rnd;COURT.setRnd(rnd);const R=n=>Math.floor(rnd()*n),pickR=x=>x[R(x.length)];
 const ALL=['valley','west','river','high','fen','abbey','snow','east'];
 st=Object.assign(SAVE.fresh(),{f:{fox:'free',path:'dragon',camp:'none',perrin:'serves',bram:'serves'},name:'T',army:900,renown:5,dread:0,started:1,gold:100});CAMP.start();
 const own=st.c.own;for(const k in own)if(k!=='valley')delete own[k];
 for(const k of ALL){const r=rnd(),how=k==='valley'?'home':r<.25+.45*kind?'sway':r<.55+.3*kind?'inv':r<.8?'bowed':'bribe';
  own[k]={how,mood:Math.max(0,Math.min(3,Math.round(kind*2.2+(rnd()-.5)*2.2)))}}
 st.c.from=null;st.c.law=[];st.c.heart=Math.round(6+kind*16);st.c.quiet=Math.round((1-kind)*8);COURT.start();
 const d=st.d;d.stn=COURT.stances();d.lords=Math.max(2,Math.min(7,Math.round(3+kind*3+rnd()*2)));d.people=Math.max(2,Math.min(7,Math.round(3+kind*3+rnd()*2)));
 const SEATS_=['steward','marshal','eyes','voice'];
 const fill=ks=>{for(const k of ks){if(d.seats[k]||rnd()>(o.seatP??.8))continue;let L=PEOPLE3.filter(p=>p.seat===k);try{L=L.filter(p=>!p.when||p.when())}catch(e){}
   if(o.noSpy&&k==='eyes')continue;if(o.spy&&k==='eyes'){const s=L.filter(p=>p.good>=2);if(s.length)L=s}if(L.length)d.seats[k]=pickR(L).id}};
 const seatList=style==='nobody'?['steward','eyes']:SEATS_;
 const out={works:0,met:{},streak:0,worst:0,jobs:0,scenes:[],choice:{}};
 const U=CAMP.u,take=fx=>{U.apply(fx)};
 const family=()=>{ // people and lords first marry at 2, a child at 4. Love nobody has no one
  if(style==='nobody')return;
  if(d.t===2&&!d.wives.length&&(style==='people'||rnd()<.6)){d.wives.push(style==='people'?'maren':pickR(Object.keys(SUITORS)));take({heart:2,people:1})}
  if(d.t===4&&d.wives.length&&!d.kids.length&&(style==='people'||rnd()<.5)){d.kids.push({name:'Wren',sex:'girl',t:d.t});take({heart:2,people:1})}
  if(style==='people'&&d.t===7&&d.kids.length<2&&rnd()<.5){d.kids.push({name:'Alder',sex:'boy',t:d.t});take({heart:2,people:1})}};
 const jobsBy={gold:'steward',lords:'marshal',folk:'voice',plots:'eyes'};
 const doJob=id=>{const j=JOBS.find(x=>x.id===id),p=COURT.seat3?COURT.seat3(j.seat):null;const pp=p||seatOf(j.seat);if(!pp)return false;const f=COURT.jobInfo(j,pp);if(!f.ok)return false;d.acts--;COURT.useJob(j,pp);out.jobs++;return true};
 const seatOf=k=>{const id=d.seats[k];const p=id?PEOPLE3.find(p=>p.id===id):null;if(!p)return null;const n=d.skill&&d.skill[p.id];return n?{...p,good:Math.min(3,p.good+n)}:p};
 const feastOne=()=>{const ks=Object.keys(d.op).filter(k=>COURT.feastInfo(k).ok).sort((x,y)=>d.op[x]-d.op[y]);if(!ks.length)return false;const k=ks[0];d.acts--;d.ft[k]=d.t;take({gold:-COURT.K.FEAST_COST,land:{[k]:2}});return true};
 const walk=()=>{const h=COURT.walkHelps();d.acts--;d.did.walk=(d.did.walk||0)+1;d.jl.walk=d.t;if(h)take({people:1});return true};
 const ORDER={lords:['hall','hospital','road'],people:['hospital','road','hall'],nobody:['hall','road','hospital']}[style];
 const work=()=>{ // public works: one when he can pay for it and still keep a little (the style's own order), one of his two acts
  if(o.noWorks||d.t<2||(style==='nobody'&&d.t<4))return false;const done=d.works||(d.works=[]);for(const id of ORDER){const w=COURT.WORKS.find(x=>x.id===id);if(done.includes(id))continue;if(st.gold>=w.cost+(o.reserve??(style==='nobody'?150:45))){d.acts--;done.push(id);take({gold:-w.cost,...w.fx});out.works=done.length;return true}break}return false};
 const acts=()=>{
  if(rnd()<(o.waste??.35))d.acts--; // an act goes on courting, a visit at home, the teacher or a petition
  for(let guard=0;d.acts>0&&guard<6;guard++){let done=false;const L=d.lords,P=d.people;
   if(work())done=true;
   else if(style==='lords'){
     if(!o.noPlotJob&&d.plot>=6&&doJob('plots'))done=true;
     else if(P<=3&&doJob('folk'))done=true;
     else if(L<9&&doJob('lords'))done=true;
     else if(st.gold<120&&doJob('gold'))done=true;
     else if(feastOne())done=true}
   else if(style==='people'){
     if(!o.noPlotJob&&d.plot>=6&&doJob('plots'))done=true;
     else if(L<=3&&doJob('lords'))done=true;
     else if(P<9&&doJob('folk'))done=true;
     else if(P<9&&walk())done=true;
     else if(feastOne())done=true;
     else if(doJob('gold'))done=true}
   else{
     if(!o.noPlotJob&&d.plot>=5&&doJob('plots'))done=true;
     else if(st.gold>=(o.feastAt??180)&&feastOne())done=true; // rich enough to bother with a feast
     else if(doJob('gold'))done=true}
   if(!done)break}
  d.acts=0};
 const pickScene=(id,ch)=>{ // the style's attitude, the powerful one first for love nobody. Choices needing something he hasn't got are greyed out
  const ok=ch.map(x=>!x.need||x.need());const idx=ch.map((x,i)=>i);
  const pref={lords:{charter:[0,2,1],names:[1,2,0],riot:[1,0,2],gates:[1,2,0]},people:{charter:[1,2,0],names:[2,1,0],riot:[2,1,0],gates:[1,2,0]},nobody:{charter:[2,0,1],names:[0,1,2],riot:[0,2,1],gates:[0,2,1]}}[style][id];
  for(const i of pref)if(ok[i]!==false)return i;return 0};
 const band=id=>{const sc=COURT.SC4[id](),ch=sc.ch(),i=pickScene(id,ch),x=ch[i];let fx=x.fx;if(!fx&&x.go){const g=x.go();fx=g&&g.fx}out.choice[id+':'+i]=(out.choice[id+':'+i]||0)+1;out.met[id]=(out.met[id]||0)+1;out.scenes.push(id);if(fx)take(fx)};
 const event=()=>{let L=[];try{L=EV3.filter(x=>x.kind!=='p'&&!d.seen.includes(x.id)&&(!x.when||x.when()))}catch(e){}const x=L.length?pickR(L):null;if(!x)return;d.seen.push(x.id);
  let ch=[];try{ch=x.ch()}catch(e){}ch=ch.filter(c=>{let ok=false;try{ok=(!c.need||c.need(st.c))&&c.fx&&typeof c.fx==='object'}catch(e){}return ok});if(!ch.length)return;const W={lords:f=>2*(f.lords||0)+(f.courage||0)+(f.know||0)+.3*(f.heart||0)+(f.gold||0)/40,people:f=>2*(f.people||0)+(f.courage||0)+(f.know||0)+.3*(f.heart||0)+(f.gold||0)/40,nobody:f=>(f.quiet||0)+(f.army||0)/200+(f.gold||0)/20-(f.heart||0)*.3}[style];
  const sc=ch.map(c=>W(c.fx)+rnd()*2.5);const c=ch[sc.indexOf(Math.max(...sc))];try{take(c.fx)}catch(e){}};
 const bought=()=>{const k=COURT.boughtDue();if(!k)return;d.bq[k]=d.t;const b=COURT.BOUGHT(k).ch();take(st.gold>=COURT.K.BOUGHT_PAY?b[0].fx:b[1].fx)};
 let goldIn=0,streak=0;out.fears={};
 for(let turn=1;turn<=10;turn++){
  if(turn===1)fill(seatList);
  family();if(turn<=9)acts();
  const g0=st.gold;COURT.tick();goldIn+=st.gold-g0;
  if(d.lords>=8&&d.people>=8){streak++;out.worst=Math.max(out.worst,streak)}else streak=0;
  const fs=COURT.fearState();out.fears[fs]=(out.fears[fs]||0)+1;
  if(d.t>9)break;
  if(d.t%2===0&&!o.noSeatFix)fill(seatList);
  bought();const bs=COURT.dueScene();if(bs){d.sc[bs]=d.t;band(bs)}
  event()}
 out.gold=st.gold;out.plot=+d.plot.toFixed(2);out.lords=d.lords;out.people=d.people;out.fear=COURT.fear();out.fearState=COURT.fearState();out.income=Math.round(goldIn/10);
 out.loves=Object.keys(d.op).filter(COURT.stance&&(k=>COURT.stance(k)==='loves')).length;out.hates=Object.keys(d.op).filter(k=>COURT.stance(k)==='hates').length;
 let best=null;for(const x of FEAST3.ch()){if(x.need&&!x.need())continue;const f=COURT.feastScore(x);if(!best||f.s>best.s)best={s:f.s,res:f.res,use:x.use,prop:f.prop,lands:f.lands}}
 out.feast=best;return out}
