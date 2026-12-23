// Chapter four, turns 2 and 3 (spring and summer): the first champion rises, the second champion rises, one thing to do, the war table, what happened at home, and the report.
// war.js decides everything (WAR4); this file only shows it. The war table is a plan, e.plan, that is saved as it is made, so a reload brings back the table as it was left.
// "Let it happen" is the one moment anything is applied. It stores the whole report in e.rep and moves the saved queue on in the same save, so a reload never applies a turn twice.
const WAR4T=(()=>{
const S=WAR4S,U=CAMP.u,E=()=>st.e,cap=s=>s[0].toUpperCase()+s.slice(1);
const nm=k=>k==='home'?'Home':warName(k),lc=k=>k==='home'?'home':warLc(k);
const sg=v=>v>=0?'+'+v:'\u2212'+Math.abs(v);
const mood=n=>n<=2?'furious':n<=4?'unhappy':n<=6?'content':n<=8?'pleased':'devoted';
const lab=x=>String(x).replace(/^Turn \d+$/,'His strength this season').replace(/^Fear: (.*)$/,'Your fear ($1)').replace(/^Who he is$/,'Who he is, and what he brought').replace(/^Low walls, and she flies$/,'Low walls, and a dragon overhead').replace(/^Home$/,'The palace itself').replace(/^The people he loves/,'The people you love');
const parts=L=>L.filter(x=>x[1]).map(x=>`${lab(x[0])} ${sg(x[1])}`).join('; ');
const SEASON={2:'Spring',3:'Summer'};
const newPlan=()=>({stand:[],put:{marshal:null,power:null,teacher:null,sethra:0,lords:{},hired:{},heirs:{},wives:{}},feed:{},odile:0});
const P=()=>{const e=E();if(!e.plan)e.plan=newPlan();return e.plan};
const TEACHER={necromancer:'Malketh',dragon:'Vharis',sorcerer:'Master Vell'};
const STANCE_SAY={loves:n=>`${n} loves you. It'll stand up for you even when it's hurt.`,accepts:n=>`${n} puts up with you. It'll fight if somebody helps it.`,fears:n=>`${n} is afraid of you, and that's the only thing holding it. Fear lasts until somebody shows that you can be beaten.`,hates:n=>`${n} hates you. It won't wait to be talked round.`};
const heirOf=(e,id)=>e.heirs.find(h=>h.id===id);
const hisher=h=>h&&h.sex==='girl'?{he:'she',him:'her',His:'Her'}:{he:'he',him:'him',His:'His'};

// ---------- the queue for a turn ----------
const queueFor=t=>[{k:'rise'},{k:'act'},{k:'table'},...(t>=3?[{k:'home'}]:[]),{k:'report'},{k:'next'}];
function begin(t){const e=E();e.done=0;e.t=t;e.plan=null;e.rep=null;e.on=1;e.pend={q:queueFor(t),i:0};st.node='war';G.hud();S.runTurn()}

// ---------- the champion rises ----------
const frontOf=(e,c)=>c.front;
function riseText(e,c){const f=frontOf(e,c),n=nm(f),l=lc(f),L=[];
 if(c.key==='one'){
  L.push(`${SEASON[e.t]} comes, and the first news comes with it.`);
  L.push(c.power==='wizards'?`ME: Sire. It's started. The gates of ${l} have folded up like paper. The walls are still standing, but anybody who wants to can walk in.`:`ME: Sire. It's started. The churchyards of ${l} have stood up. They aren't hurrying. They walk in rows, and there's a man at the head of them.`);
  L.push(`${c.name} is at the head of it. ${c.who}`,...(c.name===CH4.SANDER.name?[]:c.did));
 }else{
  L.push(`${SEASON[e.t]}. There's a second piece of news, and it's worse for coming second.`);
  L.push(c.power==='dragon'?`ME: Sire. Vharis has come down over the snow line, and she has a rider on her back. She's heading for ${l}.`:`ME: Sire. A door has opened in a wall in ${l}, where there never was a door, and a man walked out of it. He's alone, and there's pale blue light on his hands.`);
  L.push({wick:`It's Wick. He asked the messenger to say his name, in case you were wondering.`,aron:`It's Aron, the boy from the wall. He's got his tally stick, and he's counting what's left.`,ned:`It's Ned. He told the messenger that the road was a good one.`}[c.id]||`It's ${c.name}.`);
  L.push(`${CH4.POW[c.power].line}`);
 }
 L.push(STANCE_SAY[WAR4.stance(e,f)||'accepts'](n));
 L.push(c.key==='one'?`ME: He hasn't asked to see you. He's taking the places that you aren't standing in.`:`From now on, the palace can fall too. Everyone you love who is in it is in the way.`);
 return L}
const EXEC={
 rise(x,ck,nx){const e=E(),c=WAR4.champ(e,e.t===2?'one':'two');S.story4({scene:'palace',art:{sit:1,day:.9,v:'knight'},say:riseText(e,c)},nx)},
 act(x,ck,nx){S.scene4({...actScene(E()),ck},nx)},
 table(x,ck,nx){CK=ck;NX=nx;table()},
 home(x,ck,nx){const e=E();if(!e.rep||!e.rep.home)return nx();S.story4({scene:'palace',art:{sit:1,day:.9,v:'none'},say:e.rep.home},nx)},
 report(x,ck,nx){const e=E();if(!e.rep)return nx();const L=U.lines(e.rep.lines);if(e.rep.note&&L.length)L[L.length-1]=[L[L.length-1][0],L[L.length-1][1],null,null,e.rep.note];
  G.play({scene:'palace',art:G.names({sit:1,day:.9,v:'none'}),lines:L,next:nx},false)},
 next(){const e=E();if(e.t>=3){e.pend=null;e.plan=null;e.t=3;return S.more()}
  e.t++;e.plan=null;e.rep=null;e.pend={q:queueFor(e.t),i:0};G.checkpoint();S.runTurn()}};
let CK=null,NX=null;

// ---------- one thing to do ----------
function actScene(e){const f=WAR4.places(e).find(p=>p.kind==='front'),fr=f&&f.id,out=[];const h=e.heirs.find(x=>!x.out&&!x.seen);
 const ch=[];const op=fr!=null?e.op[fr]:null,how=fr&&e.from.lands[fr]&&e.from.lands[fr].how,cp=(how==='inv'||how==='bowed')?6:10;
 if(fr&&op!=null)ch.push({t:`Feast ${lc(fr)}`,sub:`60 gold. ${nm(fr)} will like you better`,need:()=>st.gold>=K4.GOLD.feast&&E().op[fr]<cp,why:st.gold<K4.GOLD.feast?'You need 60 gold':`${nm(fr)} can't like you any better`,fx:{gold:-K4.GOLD.feast},set:ee=>{WAR4.doAct(ee,'feast',fr)},out:[`You send wine, and meat, and a great many musicians to ${lc(fr)}. It's the only thing that anybody there talks about for a week.`,`They'll remember who paid for it, when the fighting starts.`]});
 ch.push({t:'Win over the lords',sub:'80 gold. They send more men',need:()=>st.gold>=K4.GOLD.lords&&E().lords<10,why:st.gold<K4.GOLD.lords?'You need 80 gold':'The lords are as pleased as they get',fx:{gold:-K4.GOLD.lords},set:ee=>{WAR4.doAct(ee,'lords')},out:[`You open the vaults, and the wine, and the good chairs, and every lord who can be there comes.`,`They go home with more than they came with. They remember it.`]});
 ch.push({t:'Buy grain for the people',sub:'90 gold. They stand with you',need:()=>st.gold>=K4.GOLD.grain&&E().people<10,why:st.gold<K4.GOLD.grain?'You need 90 gold':'The people have nothing to complain about',fx:{gold:-K4.GOLD.grain},set:ee=>{WAR4.doAct(ee,'grain')},out:[`You have the granaries opened, and the bread given out for nothing in the squares.`,`People who were counting what they had left stop counting.`]});
 if(h){const p=hisher(h);ch.push({t:`Spend the day with ${h.name}`,sub:'The lords will wait',fx:{lords:-1},set:ee=>{WAR4.doAct(ee,'heir',h.id)},out:[`You cancel what you were going to do. The lords hear about it, and they don't love it.`,h.bond==='loyal'?`${h.name} was already yours, and now ${p.he} knows it.`:`By evening, ${h.name} has stopped looking at the door. It isn't much, and it's real.`]})}
 ch.push({t:'Walk in the city',sub:'The people see you',need:()=>E().people<10,why:'The people already have you',fx:{people:1},out:[`You go out through the lower gate, in a borrowed hat. Somebody tells you what the war is costing them. Somebody else shows you a letter from a son who's away at the fighting.`,`Nobody says that they're afraid, but they all say that they're glad you came.`]});
 return{scene:'palace',art:{sit:1,day:.9,v:'none'},say:[`Before the season turns, there's time to do one thing.`,`You've got ${U.n0(st.gold)} gold, and the lords and the people are watching what you do with it.`],ch:()=>ch}}

// ---------- the war table ----------
const needGold=(e,pl)=>WAR4.cost(e,pl).gold;
const come=(e,id)=>/ and /.test(whoAt(e,id))?'come':'comes';
const whoAt=(e,id)=>{const p=WAR4.places(e).find(x=>x.id===id);return p?U.listOf(p.champs.map(c=>c.name)):'He'};
const outcome=r=>r.result==='stood'?'You will be there':r.result==='held'?(r.margin<0?'It holds, because it loves you':'It holds'):r.result==='price'?'It holds, at a price':'It will fall';
function table(){const e=E();st.node='war';G.map(()=>hub(),'palace',G.names({sit:1,day:.9,v:'none'}));G.save()}
function hub(msg){const e=E(),pl=P(),res=WAR4.resolve(e,pl),taken=e.taken.filter(k=>!res.some(r=>r.id===k)),cost=needGold(e,pl),L=[];
 for(const r of res){if(r.result==='stood'&&r.need===0&&!WAR4.places(e).some(p=>p.id===r.id))continue;
  L.push(r.result==='stood'?`${nm(r.id)}: you'll be there yourself. ${whoAt(e,r.id)} will go somewhere else.`:`${nm(r.id)}: ${whoAt(e,r.id)} ${come(e,r.id)} with ${r.need}, and you have ${r.hold} there. ${outcome(r)}.`)}
 for(const k of taken)L.push(`${nm(k)}: taken. ${pl.stand.includes(k)?"You'll go there yourself, and take it back.":'Go there yourself to take it back.'}`);
 L.push(`Gold: ${U.n0(st.gold)}.${cost?` This plan costs ${cost}.`:''} The lords are ${mood(e.lords)}, and the people are ${mood(e.people)}.`);
 const btn=[];for(const r of res)if(!(r.result==='stood'&&!WAR4.places(e).some(p=>p.id===r.id)))btn.push({t:nm(r.id),sub:r.result==='stood'?'You will be there':`${r.hold} against ${r.need}`,go:()=>place(r.id)});
 for(const k of taken)btn.push({t:nm(k),sub:'Taken',go:()=>place(k)});
 btn.push({t:'Let it happen',sub:res.some(r=>r.result==='lost')?'Something will fall':'Nothing falls',main:1,go:()=>commit(cost)});
 const help=helpers(e);btn.push({t:'Ask for help',sub:help.length?`${help.length} could help`:'Nobody now',off:!help.length,go:()=>helpPanel()});
 btn.push({t:"What you're bringing",sub:'Everyone, in plain words',go:S.brings,small:1});
 G.panel(`${SEASON[e.t]}: the war table`,msg||`Tap a place to see what holds it, and what you can send. You can only be in one place yourself.`,L,btn)}

// every thing he can put somewhere, as a button for one place
function tokens(id){const e=E(),pl=P(),put=pl.put,home=id==='home',front=!home&&!e.taken.includes(id),L=[],here=put2=>put2===id;
 const again=()=>{G.checkpoint();placeScreen(id)};
 const toggle=(map,key)=>()=>{if(map[key]===id)delete map[key];else map[key]=id;again()};
 const stand=pl.stand;
 if(stand.includes(id))L.push({t:'Leave it',sub:"You won't be there",go:()=>{pl.stand=stand.filter(k=>k!==id);again()}});
 else{L.push({t:'Go there yourself',sub:stand.length?'You move from where you were':'He slips away from you',go:()=>{pl.stand=[id];again()}});
  if(stand.length===1&&WAR4.canStand2(e,stand[0],id))L.push({t:'Go there as well',sub:`Use the road you built. ${e.roadLeft} left`,go:()=>{pl.stand=[stand[0],id];again()}})}
 if(!home&&!front)return L;
 for(const h of e.heirs){if(h.out)continue;const p=hisher(h),v=WAR4.heirHold(e,h,id),mine=put.heirs[h.id]===id,lab=h.kind==='wick'?'Wick':h.name;
  if(v)L.push({t:mine?`Bring ${lab} back`:`Send ${lab}`,sub:mine?`Here: ${sg(v)}`:`${h.bond}. ${sg(v)}${h.bond==='reckless'?`. ${cap(p.he)}'ll be taken if it isn't held`:''}`,go:toggle(put.heirs,h.id)});
  else L.push({t:`Send ${lab}`,sub:WAR4.coast(e)?'On the coast':(e.hold.taken||[]).includes('h:'+h.id)?'Taken':`${cap(p.he)} holds the city, or a land that likes you`,off:1})}
 const m=e.from.council&&e.from.council.marshal;if(m){const v=WAR4.marshalHold(e,id);L.push({t:put.marshal===id?`Bring ${m.name} back`:`Send ${m.name}`,sub:v?(put.marshal===id?`Here: ${sg(v)}`:`The marshal. ${sg(v)}`):`${m.name} only fights at the snow line`,off:!v,go:()=>{put.marshal=put.marshal===id?null:id;again()}})}
 const pv=WAR4.powerHold(e);if(pv)L.push({t:put.power===id?'Call them back':e.from.path==='necromancer'?'Send the dead':'Send the empty armour',sub:put.power===id?`Here: ${sg(pv)}`:`${sg(pv)}${home?'':e.from.path==='necromancer'?'. Living lands dislike it':''}`,go:()=>{put.power=put.power===id?null:id;again()}});
 const tv=WAR4.teacherHold(e);if(e.teach==='friend'||e.teach==='chained'){const ok=tv>0&&(e.teach==='chained'||WAR4.canAskTeacher(e)),tn=TEACHER[e.from.path];L.push({t:put.teacher===id?`Send ${tn} away`:`Ask ${tn}`,sub:ok?(put.teacher===id?`Here: ${sg(tv)}`:`${sg(tv)}${e.teach==='friend'?', once':''}`):`${tn} would come if you meant it`,off:!ok&&put.teacher!==id,go:()=>{put.teacher=put.teacher===id?null:id;again()}})}
 if(home&&e.from.sethra&&!e.used.sethra)L.push({t:put.sethra?'Keep Sethra back':'Let Sethra fight',sub:put.sethra?`Here: ${sg(K4.SETHRA.hold)}`:`${sg(K4.SETHRA.hold)}, once`,go:()=>{put.sethra=put.sethra?0:1;again()}});
 const wv=e.from.wives;if(wv.includes('hanne')&&!e.used.hanne&&!WAR4.coast(e))L.push({t:put.wives.hanne===id?"Send Hanne's soldiers elsewhere":"Hanne's father's soldiers",sub:put.wives.hanne===id?`Here: ${sg(K4.WIFE.hanne)}`:`${sg(K4.WIFE.hanne)}, once`,go:toggle(put.wives,'hanne')});
 if(home&&wv.includes('sorrel')&&!e.used.sorrel&&!WAR4.coast(e))L.push({t:put.wives.sorrel===id?'Let the dead rest':"Sorrel's dead",sub:put.wives.sorrel===id?`Here: ${sg(K4.WIFE.sorrel)}`:`${sg(K4.WIFE.sorrel)}, once`,go:toggle(put.wives,'sorrel')});
 const pool=WAR4.lordsPool(e,e.t),usedL=Object.values(put.lords).reduce((a,b)=>a+b,0),nl=put.lords[id]||0,mx=Math.min(K4.LORDS_AT_ONE,nl+pool-usedL);
 L.push({t:e.from.path==='dragon'?"The lords' hired swords":"The lords' men",sub:pool?`${nl} here (${sg(nl)}). ${pool-usedL} left to send`:'The lords send nobody',off:!pool||(!nl&&mx<1),go:()=>{const n=nl>=mx?0:nl+1;if(n)put.lords[id]=n;else delete put.lords[id];again()}});
 const nh=put.hired[id]||0,price=WAR4.hiredCost(e),canMore=st.gold>=needGold(e,pl)+price;
 L.push({t:'Hired men',sub:`${nh} here (${sg(nh)}). ${price} gold each`,off:!nh&&!canMore,go:()=>{let n=nh>=K4.HIRED.at||(!canMore&&nh)?0:nh+1;if(n)put.hired[id]=n;else delete put.hired[id];again()}});
 if(front)L.push({t:pl.feed[id]?'Keep the grain':'Feed the land',sub:pl.feed[id]?'Here: it loses no trust if it is hurt':'30 gold. It loses no trust if it is hurt',off:!pl.feed[id]&&st.gold<needGold(e,pl)+K4.GOLD.feed,go:()=>{if(pl.feed[id])delete pl.feed[id];else pl.feed[id]=1;again()}});
 return L}
function placeScreen(id){const e=E(),pl=P(),res=WAR4.resolve(e,pl),r=res.find(x=>x.id===id),L=[];
 if(!r||r.result==='stood'&&!r.need&&!WAR4.places(e).some(p=>p.id===id)){const t=e.taken.includes(id);G.panel(nm(id),t?`${nm(id)} has been taken. If you go there yourself, it's yours again, and it likes you a little better for the trouble.`:`${nm(id)} isn't in danger.`,[],[...tokens(id),{t:'Back to the table',go:()=>hub(),main:1}]);return}
 const pc=WAR4.places(e).find(p=>p.id===id);
 if(r.result==='stood')L.push(`You'll be here yourself. ${whoAt(e,id)} won't stay to meet you, and the place is held.`);
 else{L.push(`${whoAt(e,id)} ${come(e,id)} with ${r.need}: ${parts(r.needParts)}.`);L.push(`You have ${r.hold} there: ${parts(r.holdParts)||'nothing yet'}.`);L.push(`${outcome(r)}${r.margin<0?`, short by ${-r.margin}`:r.margin>0?`, with ${r.margin} to spare`:''}.`)}
 G.panel(nm(id),id==='home'?'Home is the palace, and everyone you love who is in it.':`${whoAt(e,id)} ${/ and /.test(whoAt(e,id))?'are':'is'} coming for ${lc(id)}.`,L,[{t:'Back to the table',sub:'See every place',go:()=>hub(),main:1},...tokens(id)])}
const place=id=>placeScreen(id);

// help that isn't a place: a wife's one favour
function helpers(e){const L=[],pl=P();for(const w of e.from.wives){if(e.used[w])continue;if(w==='maren'&&WAR4.wife(e,'maren'))L.push('maren');if(w==='mirelle'&&WAR4.wife(e,'mirelle'))L.push('mirelle');if(w==='odile'&&!WAR4.coast(e))L.push('odile')}return L}
function helpPanel(msg){const e=E(),pl=P(),L=[],B=[];const sn=id=>SUITORS[id]?SUITORS[id].name:id;
 for(const w of helpers(e)){
  if(w==='maren'){const r=WAR4.wife(e,'maren');B.push({t:`Ask ${sn(w)}`,sub:r.cancel?"She'll stop the lords turning on you":"The old lords listen to her: +3 with the lords",go:()=>{const a=S.nums();WAR4.useWife(e,'maren');G.checkpoint();G.hud();helpPanel(`${sn(w)} writes to the old lords, and they answer. ${S.chip(a,S.nums())}`)}})}
  if(w==='mirelle')B.push({t:`Ask ${sn(w)}`,sub:'Her ships sail with money: 150 gold',go:()=>{const a=S.nums(),r=WAR4.useWife(e,'mirelle');st.gold+=r.gold;G.checkpoint();G.hud();helpPanel(`The ships come in with the money. ${S.chip(a,S.nums())}`)}});
  if(w==='odile')B.push({t:pl.odile?'Send the healers away':`Ask ${sn(w)}`,sub:pl.odile?'Her healers are at your side this season':'Her healers go with you: nobody is hurt this season, once',go:()=>{pl.odile=pl.odile?0:1;G.checkpoint();helpPanel()}})}
 B.push({t:'Back to the table',go:()=>hub(),main:1});
 G.panel('Ask for help',msg||'Each of them will do this once.',L,B)}


// ---------- where things stand (the last page of the part that exists) ----------
const taken=e=>e.taken.map(k=>lc(k));
function summary(e){const L=[];const t=e.taken.length,ch=WAR4.champs(e);
 L.push(t?`${cap(U.listOf(taken(e)))} ${t>1?'are':'is'} in the champions' hands. The rest of the island holds.`:`Every land you had is still yours.`);
 const lost=(e.hold.taken||[]);if(lost.length)L.push(`${U.listOf(lost.map(k=>k.startsWith('w:')?(SUITORS[k.slice(2)]||{}).name:k.startsWith('h:')?(heirOf(e,k.slice(2))||{}).name:k==='s'?'Sethra':'Bram').filter(Boolean))} ${lost.length>1?'have':'has'} been taken from the palace.`);
 L.push(`${ch[0].name} and ${ch[1].name} are still out there, and neither of them has met you in the field.`);return L.join(' ')}
function stand(){const e=E(),rows=[];for(const k of Object.keys(e.from.lands)){const s=WAR4.stance(e,k);rows.push([nm(k),e.taken.includes(k)?'Taken. It pays you nothing.':({loves:'Loves you.',accepts:'Puts up with you.',fears:'Afraid of you.',hates:'Hates you.'})[s]||''])}
 const ppl=[['Gold',U.n0(st.gold)],['The lords',mood(e.lords)],['The people',mood(e.people)],['Your fear',WAR4.fear(e)]];
 for(const h of e.heirs)ppl.push([h.name,(e.hold.taken||[]).includes('h:'+h.id)?'Taken.':h.out?'Kept out of it.':h.bond+'.']);
 for(const w of e.from.wives)ppl.push([(SUITORS[w]||{}).name||w,(e.hold.taken||[]).includes('w:'+w)?'Taken.':'At home.']);
 G.sheet('Where things stand',[['The lands',rows],['Everyone else',ppl]])}

// ---------- letting it happen ----------
function wordsFor(e,r0,row,who,pl,names){const id=r0.id,n=nm(id),l=lc(id),put=pl.put,hold=r0.hold,need=r0.need,wis=e.from.path;const C=[];
 const sent=(Object.values(put.heirs).includes(id))||put.marshal===id||put.power===id||put.teacher===id||(put.lords[id]||0)+(put.hired[id]||0)>0||(id==='home'&&put.sethra)||(put.wives.hanne===id)||(put.wives.sorrel===id);
 if(r0.result==='stood'){C.push(`You went to ${l}. ${who} saw you on the road, and went somewhere else.`);if(r0.freed)C.push(`${n} is yours again.`)}
 else{
  const top=r0.holdParts.filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>`${lab(x[0])} ${sg(x[1])}`);
  if(r0.result==='held'){C.push(`${n} held: ${hold} against ${need}. ${r0.byLove?'It loves you, and it held on its own.':'What held it: '+(top.join('; ')||'luck')+'.'}`)}
  else if(r0.result==='price'){C.push(`${n} held, but only just: ${hold} against ${need}. ${(e.from.works||[]).includes('hospital')?"The hospital kept it from being worse.":'People were hurt.'}${id!=='home'?(pl.feed[id]?' The grain you sent kept the land on your side.':` ${n} will remember who let it get so close.`):''}`)}
  else{const s=id==='home'?null:WAR4.stance(e,id);
   C.push(`${n} fell: ${hold} against ${need}, short by ${-r0.margin}.`);
   const why=s==='hates'&&id!=='home'?`It hates you, and it opened its gates.`:(s==='fears'&&WAR4.weak(e)&&id!=='home'&&r0.margin>=-2)?`It was afraid of you until you lost a place. After that, it wasn't.`:sent?`What you sent wasn't enough.`:`You sent nobody to help it.`;C.push(why);
   if(id!=='home'&&row.took===null)C.push(`${n} is taken. It pays you nothing now, and it likes you less.`)}
  C.push(`${who} came with ${need}: ${parts(r0.needParts)}.`)}
 return C}
function commit(){const e=E(),pl=P(),put=pl.put,cost=needGold(e,pl);if(cost>st.gold){return hub(`You haven't got ${cost} gold.`)}
 const before=S.nums(),res=WAR4.resolve(e,pl),P0=WAR4.places(e),names={};for(const p of P0)names[p.id]=U.listOf(p.champs.map(c=>c.name));
 const homeAtk=P0.find(p=>p.id==='home'),homeNames=homeAtk?homeAtk.champs.map(c=>c.name):[],homePowers=homeAtk?homeAtk.champs.map(c=>c.power):[];
 st.gold-=cost;const fl=WAR4.useFlight(e,res,pl);
 const rep=WAR4.apply(e,pl,res);
 if(put.teacher&&e.teach==='friend')e.used.teacher=1;if(put.sethra&&e.from.sethra)e.used.sethra=1;if(put.wives.hanne)e.used.hanne=1;if(put.wives.sorrel)e.used.sorrel=1;if(pl.odile)e.used.odile=1;
 if(pl.stand.length===2)e.roadLeft=Math.max(0,e.roadLeft-1);
 const L=[`${SEASON[e.t]} ends. Here's how it went.`];
 for(const r0 of res){const row=rep.rows.find(x=>x.id===r0.id)||{};const heirSent=Object.entries(put.heirs).find(([k,v])=>v===r0.id);
  if(fl&&fl.place===r0.id){const h=r0.id==='home';L.push(`${nm(r0.id)} would have fallen: ${r0.hold} against ${r0.need}. Vharis carried you ${h?'home':'there'} at the last moment, and ${names[r0.id]||'he'} didn't stay to meet you.`,(e.from.works||[]).includes('hospital')?'The hospital saw to everyone who was hurt before you came.':'It held, but people were hurt before you came.')}
  else L.push(...wordsFor(e,{...r0,freed:rep.freed.includes(r0.id)},{...row,freed:rep.freed.includes(r0.id)},names[r0.id]||'He',pl));
  if(row.heir){const h=e.heirs.find(x=>x.name===row.heir),p=hisher(h);L.push(`${row.heir} went in too fast, and was taken. ${names[r0.id]||'He'} will want something for ${p.him}.`)}}
 let homeLines=null;const hr=res.find(r=>r.id==='home'),hrow=hr&&rep.rows.find(x=>x.id==='home');
 if(hr&&hr.result!=='stood'){const took=hrow&&hrow.took;
  if(took&&!took.who){st.gold=Math.max(0,st.gold-(took.gold||0));e.people=Math.max(0,e.people-(took.people||0))}
  const pw=homePowers[0],fx=({wizards:`A door opened in the wall of the great hall, where there is no door. ${U.listOf(homeNames)||'Somebody'} didn't come through it, but plenty of other people did.`,crown:`The dead came up the road in rows, and stood in the courtyard, and waited to be told what to do. They weren't told.`,dragon:`A rider came down on the palace roof, and the slates came off like scales. Vharis was above it all, and she didn't land.`})[pw]||`They came to the palace.`;
  homeLines=hr.result==='held'?[fx,`${hr.hold} against ${hr.need}. They found the palace ready, and they left.`]:hr.result==='price'?[fx,`It nearly worked. Doors were broken, and people were hurt, before it was over.`]:[fx,took&&took.who?`It worked. ${took.who} was taken from the palace, alive, and is being kept somewhere that you don't know. ${U.listOf(homeNames)||'Somebody'} will send word of what's wanted.`:`It worked. They took ${took&&took.gold?'forty gold from the vaults, and a lot of people lost their nerve':'what they could carry'}.`]}
 const inc=WAR4.income(e);st.gold+=inc;L.push(`The taxes come in: ${inc} gold.`);
 {const tk=[...new Set(rep.taken)];if(tk.length)L.push(`${U.listOf(tk.map(lc).map(cap))} ${tk.length>1?'have':'has'} been taken, and the next push will be harder.`)}
 for(const c of WAR4.fighting(e)){const ts=WAR4.targets(e,c.key).filter(k=>k&&e.op[k]!=null);if(!ts.length)continue;L.push(ts.length===1?`${c.name} is heading for ${lc(ts[0])}.`:`${c.name} is heading for ${lc(ts[0])} or ${lc(ts[1])}. You can't tell which.`)}
 G.hud();
 e.rep={lines:L,home:homeLines,note:S.chip(before,S.nums())};e.plan=null;CK();NX()}
return{summary,stand,begin,queueFor,table,hub,commit,EXEC,riseText,actScene,tokens,placeScreen,helpers,newPlan,SEASON}})();
Object.assign(WAR4S.EXEC4,WAR4T.EXEC);
