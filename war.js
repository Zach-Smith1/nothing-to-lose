// Chapter four's picker: who rises against the king. It reads only the handover record (COURT.carry()), uses no randomness, and gives the same answer every time.
// One champion comes from the land that likes him least. The other is somebody who was never afraid of him. They are always two men, taken up by two different powers, and never by the power of his own teacher.
const WAR_LANDS=['valley','west','river','high','fen','abbey','snow','east'];
const WAR_HOW={dest:0,inv:1,bowed:2,bribe:3,sway:4,home:5};
// what each land's name for itself is (for the pages that name them) and which councillors still belong to which land
const WAR_COUNCIL={dorrit:'river',torva3:'snow',ysmay3:'east',holt:'high',bet:'west'};
const WAR_WIFE={mirelle:'river',odile:'abbey'};
const warPpl=k=>LAND[k]?LAND[k].ppl:0, warOrd=k=>{const i=WAR_LANDS.indexOf(k);return i<0?99:i};
function warPowers(rec){const p=CH4.RISE[rec.path]||CH4.RISE.necromancer;
 // she's never killed before chapter four. If a later change kills her, the other rival power takes up both of them
 if(rec.dragonAlive===false&&p.includes('dragon')){const o=p.find(x=>x!=='dragon');return[o,o]}return p.slice()}
// the living neighbour that likes him least (for a destroyed land's survivor); if none, the land that likes him least overall
function warNear(rec,k){const ls=Object.keys(rec.lands),n=(CAMP.NEAR[k]||[]).filter(j=>rec.lands[j]),pool=n.length?n:ls;
 return pool.sort((a,b)=>rec.lands[a].op-rec.lands[b].op||warOrd(a)-warOrd(b))[0]||'valley'}
function warOne(rec,pow){const ls=Object.keys(rec.lands),dst=(rec.dest||[]).slice().sort((a,b)=>warPpl(b)-warPpl(a)||warOrd(a)-warOrd(b));let o;
 if(dst.length&&dst[0]!=='valley'){const k=dst[0],s=CH4.SURV[k];
  const near=warNear(rec,k);o={rule:1,land:k,id:'one',name:s.name,who:s.who,did:[`${LAND[k].name} burned. He's the one who crawled out of it.`,`Nobody else is left to say it. So he does.`],first:near,need:0,talk:0}}
 else{const low=ls.slice().sort((a,b)=>rec.lands[a].op-rec.lands[b].op||WAR_HOW[rec.lands[a].how]-WAR_HOW[rec.lands[b].how]||warPpl(b)-warPpl(a)||warOrd(a)-warOrd(b))[0];
  if(low&&rec.lands[low].op<7){const k=low,h=CH4.HEIR[k],how=rec.lands[k].how,line1=(CH4.FIRST[how]||CH4.FIRST.sway)(h.home);
   const l2=rec.gatesPow===k?"You forced its gate with power, in front of the whole town. He's got a long memory for a gate.":CH4.GRUDGE[how]||CH4.GRUDGE.sway;
   o={rule:2,land:k,id:'one',name:h.name,who:h.who,did:[line1,l2],first:k,need:0,talk:0}}
  else{const s=CH4.SANDER,src=CH4.POW[pow].src;o={rule:3,land:null,id:'one',name:s.name,who:s.who,did:["His father died on the King's field.","Every land on the island loves you. He's the only person who doesn't, and he's brought nobody with him."],first:rec.lands[src]?src:warNear(rec,src),need:-1,talk:0}}}
 // a councillor from his land goes home for the war if the land doesn't like the king (opinion 4 or less); at 5 or more they stay
 o.councillor=null;o.kin=false;if(o.land&&rec.lands[o.land]){for(const k in rec.council){const c=rec.council[k];if(c&&WAR_COUNCIL[c.id]===o.land)o.councillor={seat:k,name:c.name,goes:rec.lands[o.land].op<=4}}
  o.kin=(rec.wives||[]).some(w=>WAR_WIFE[w]===o.land)}
 o.ruins=(rec.dest||[]).filter(k=>(CAMP.NEAR[k]||[]).length);return o}
function warTwo(rec,pow,one){let t;
 if(rec.wick==='gone')t=CH4.TWO.wick(rec);else if(rec.gatesPow&&rec.lands[rec.gatesPow])t=CH4.TWO.aron(rec);else t=CH4.TWO.ned(rec);
 t.rule=t.id==='wick'?1:t.id==='aron'?2:3;
 t.land=t.id==='aron'?rec.gatesPow:t.id==='ned'?(rec.gateBoy&&rec.gateBoy.k):null;t.first=t.land&&rec.lands[t.land]?t.land:null;return t}
function pickChamps(rec){const pw=warPowers(rec),one=warOne(rec,pw[0]),two=warTwo(rec,pw[1],one);
 for(const [c,p] of [[one,pw[0]],[two,pw[1]]]){c.power=p;c.can=CH4.can[p];c.src=CH4.POW[p].src;c.powerLine=CH4.POW[p].line;c.powerName=CH4.POW[p].nm}
 return{powers:pw,one,two}}

// ================= chapter four's rules =================
// Everything below works on a plain state, e (kept in the game's save): the handover record (e.from) plus what has happened since. It never reads the game's own state and uses no dice,
// so the same plan always gives the same result. The numbers are one table, K4, so they're easy to change. The screens that use all this are in act4.js.
const K4={
 // how hard a champion pushes at a front, by turn (turn 1 has no fighting)
 NEED:{2:7,3:8,4:9,5:10,6:11},
 HOME:{base:3,turn:{3:0,4:1,5:2,6:3},fear:{exposed:2,shaky:2,steady:1,plain:0,untouchable:-2}},
 LAND:{loves:4,accepts:2,fears:2,hates:-2},          // what a land adds to its own hold (a land that fears him gives 0 once he looks weak)
 PEOPLE:[[8,3],[5,2],[3,1],[0,-1]],                  // at home the people stand in for the land: [at least this many, adds this]
 HEIR:{loyal:3,reckless:3,bitter:1},
 LORDS:[[8,4],[5,2],[3,1],[0,0]], LORDS_AT_ONE:2,    // the lords' men: a pool each turn, never more than 2 in one place
 HIRED:{cost:40,dragon:30,at:3},                     // +1 each, up to 3 in one place
 POWER:{necromancer:2,sorcerer:1,dragon:0,small:1,smallArmy:1000},
 TEACHER:{friend:4,chained:2,heart:12,courage:4},
 FEAR_HOME:{shaky:3,exposed:2,steady:2,plain:1,untouchable:0},
 FEAR_FRONT:{shaky:-2,exposed:-1,steady:0,plain:0,untouchable:1},
 PEOPLE_HI:8, PEOPLE_LO:2, NO_HEIR:-1,
 GOLD:{steward:6,mirelle:10,half:.5,feed:30,feast:60,lords:80,grain:90,buyback:80},
 BAND:{price:-2,lost:-3},
 STRONG:{lowWalls:300},
 SETHRA:{need:1,hold:2},
 WIFE:{hanne:3,sorrel:3,maren:3,mirelleGold:150,mirelleMen:3,odile:0,kin:2,linnea:2},
 BETRAY:{lords:4,people:4,need:2,town:3,ride:3},
 JOIN:3,
 ACT:{feast:2,lords:2,grain:3}};
const warName=k=>k==='home'?'Home':k==='valley'?'Your valley':LAND[k]?LAND[k].name:k;
const warLc=k=>warName(k).replace(/^Your /,'your ').replace(/^The /,'the ');
const WAR4={
 // ----- starting, and reading the state -----
 begin(rec){const pk=pickChamps(rec),ch={},op={};for(const k in rec.lands)op[k]=rec.lands[k].op;
  for(const key of['one','two']){const c=pk[key];ch[key]={st:'fight',front:c.first||WAR4.srcLand(rec,c.power),nd:0,took:0,ta:0,at:0}}
  return{t:1,pend:null,from:rec,lords:rec.lords,people:rec.people,op,taken:[],lostN:0,heirs:rec.heirs.map(h=>({id:h.id,name:h.name,sex:h.sex,kind:h.kind,bond:h.bond,place:null,out:0,seen:0})),
   ch,gate:'',family:'',used:{},seen:[],note:[],done:0,hold:{taken:[],away:[]},teach:rec.teach,roadLeft:(rec.works||[]).includes('road')?2:0,flightUsed:0,warned:0,rec:null}},
 champ(e,key){const c=pickChamps(e.from)[key];return{...c,...e.ch[key],key}},
 champs(e){return['one','two'].map(k=>WAR4.champ(e,k))},
 fighting(e){return WAR4.champs(e).filter(c=>c.st==='fight')},
 // the land his power comes from, if it's still a living land
 srcLand(rec,pw){const s=CH4.POW[pw].src;return rec.lands[s]?s:warNear(rec,s)},
 stance(e,k){const o=e.op[k];if(o==null)return null;if(o>=7)return'loves';if(o<=2)return'hates';return e.from.lands[k]&&e.from.lands[k].stance==='fears'?'fears':'accepts'},
 weak(e){return e.lostN>0},
 alive(e){return Object.keys(e.from.lands).filter(k=>!e.taken.includes(k))},
 fear(e){return e.from.fearState||'plain'},
 skill(e,seat){const c=e.from.council&&e.from.council[seat];return c?c.good:0},
 coast(e){return e.family==='coast'},
 // the people he loves who are at home (wives, heirs who aren't out in the field, Sethra), unless the family went to the coast
 homeLoved(e,plan){const L=[],away=h=>{const w=plan&&plan.put&&plan.put.heirs&&plan.put.heirs[h.id];return w&&w!=='home'};const cs=WAR4.coast(e);for(const w of cs?[]:e.from.wives)if(!(e.hold.taken||[]).includes('w:'+w))L.push({k:'w:'+w,name:SUITORS[w]?SUITORS[w].name:w});
  for(const h of cs?[]:e.heirs)if(!h.out&&!away(h)&&!(e.hold.taken||[]).includes('h:'+h.id))L.push({k:'h:'+h.id,name:h.name});
  if(e.from.sethra&&!(e.hold.taken||[]).includes('s'))L.push({k:'s',name:'Sethra'});return L},
 // ----- the places that need him -----
 places(e){const t=e.t,P=[];if(t<2)return P;if(WAR4.joined(e))return[{id:'home',kind:'home',champs:WAR4.fighting(e)}];const fs={};for(const c of WAR4.fighting(e)){if(t===5&&c.power==='dragon')continue;if(c.key==='two'&&t<3)continue;const f=c.front;if(!f)continue;(fs[f]=fs[f]||[]).push(c)}
  for(const k in fs)P.push({id:k,kind:'front',champs:fs[k]});if(t>=3)P.push({id:'home',kind:'home',champs:WAR4.fighting(e).filter(c=>!(c.key==='two'&&t<3)&&!(t===5&&c.power==='dragon'))});return P},
 // ----- Need: how hard they push -----
 needFront(e,c,k){const t=e.t,rec=e.from,L=[['Turn '+t,K4.NEED[t]||K4.NEED[6]]];if(c.need)L.push(['Who he is',c.need]);
  const own=c.land||null;if(own&&e.op[own]!=null){const o=e.op[own];if(o<=2)L.push([warName(own)+' rises with him',2]);else if(o<=4)L.push([warName(own)+' leans his way',1])}
  if(c.key==='two'&&e.gate==='army')L.push(['You told him to come back with an army',1]);const g=Math.min(2,c.took);if(g)L.push(['What he has taken',g]);if(c.nd)L.push(['What he has been told, or lost',c.nd]);
  if(c.power==='crown'){const how=rec.lands[k]&&rec.lands[k].how,nearD=(CAMP.NEAR[k]||[]).some(j=>(rec.dest||[]).includes(j));if(how==='inv'||how==='dest'||nearD)L.push(['The dead are thick here',1]);if((rec.law||[]).includes('rest'))L.push(['Your law against raising the dead',-1])}
  if(c.power==='dragon'){let n=0;if(LAND[k]&&LAND[k].def<K4.STRONG.lowWalls)n++;if(n&&(rec.dest||[]).includes('snow'))n++;if(n)L.push(['Low walls, and she flies',n])}
  return L},
 needHome(e,plan){const t=e.t,rec=e.from,L=[['Home',K4.HOME.base]],tn=K4.HOME.turn[t]||0;if(tn)L.push(['Turn '+t,tn]);
  const lv=WAR4.homeLoved(e,plan),wives=lv.filter(x=>x.k[0]==='w').length;const nl=lv.filter(x=>x.k!=='s').length;if(nl)L.push(['The people he loves at home',nl]);
  const f=K4.HOME.fear[WAR4.fear(e)];if(f)L.push(['Fear: '+WAR4.fear(e),f]);
  if(WAR4.fighting(e).some(c=>c.power==='wizards')&&nl)L.push(['The wizards show you what you fear',nl]);
  if(rec.sethra&&!(e.hold.taken||[]).includes('s'))L.push(['Sethra',K4.SETHRA.need]);if(WAR4.joined(e))L.push(['They have joined, and come together',K4.JOIN]);return L},
 // ----- Hold: what he sends, and what's there already -----
 band(tab,n){for(const[m,v]of tab)if(n>=m)return v;return 0},
 heirHold(e,h,place){if(!h||h.out||WAR4.coast(e)||(e.hold.taken||[]).includes('h:'+h.id))return 0;const v=K4.HEIR[h.bond]||0;
  if(h.kind==='wick'||h.sex==='boy')return v;                                // a son, or Wick, can hold anywhere
  if(place==='home')return v;const s=WAR4.stance(e,place);return s==='loves'||s==='accepts'?v:0}, // a daughter never takes a front in the field
 marshalHold(e,place){const c=e.from.council&&e.from.council.marshal;if(!c)return 0;if(c.id==='torva3'&&place!=='snow')return 0;return c.good},
 canAskTeacher(e){return e.from.heart>=K4.TEACHER.heart||e.from.courage>=K4.TEACHER.courage},
 teacherHold(e){return e.teach==='friend'&&!e.used.teacher?K4.TEACHER.friend:e.teach==='chained'?K4.TEACHER.chained:0},
 powerHold(e){const p=e.from.path;if(p==='necromancer')return(e.from.army!=null&&e.from.army<K4.POWER.smallArmy)?K4.POWER.small:K4.POWER.necromancer;return p==='sorcerer'?K4.POWER.sorcerer:0},
 hiredCost(e){return e.from.path==='dragon'?K4.HIRED.dragon:K4.HIRED.cost},
 lordsPool(e,t){const n=WAR4.band(K4.LORDS,e.lords+(t===5&&(e.from.works||[]).includes('hall')?1:0));return e.betrayLords?0:n},
 // plan = {stand:[places], put:{marshal:p, power:p, teacher:p, lords:{p:n}, hired:{p:n}, heirs:{id:p}, wives:{hanne:p,sorrel:p,maren:p}}, feed:{p:1}, odile:1}
 holdAt(e,place,plan){const put=plan.put||{},L=[],rec=e.from,home=place==='home',wiz=WAR4.fighting(e).some(c=>c.power==='wizards'&&(home||c.front===place));
  if(home)L.push(['The people',WAR4.band(K4.PEOPLE,e.people)]);else{const s=WAR4.stance(e,place);let v=K4.LAND[s]||0;if(s==='fears'&&(WAR4.weak(e)||wiz))v=0;L.push([warName(place)+' '+(s==='loves'?'loves you':s==='hates'?'hates you':s==='fears'?'fears you':'accepts you'),v])}
  for(const h of e.heirs)if((put.heirs||{})[h.id]===place){const v=WAR4.heirHold(e,h,place);if(v)L.push([h.name+', '+h.bond,v])}
  if(put.marshal===place){const v=WAR4.marshalHold(e,place);if(v)L.push(['The marshal',v])}
  const ln=Math.min(K4.LORDS_AT_ONE,(put.lords||{})[place]||0);if(ln)L.push([rec.path==='dragon'?"The lords' hired swords":"The lords' men",ln]);
  const hn=Math.min(K4.HIRED.at,(put.hired||{})[place]||0);if(hn)L.push(['Hired men',hn]);
  if(put.power===place){const v=WAR4.powerHold(e);if(v)L.push([rec.path==='necromancer'?'The dead':'The empty armour',v])}
  if(put.teacher===place){const v=WAR4.teacherHold(e);if(v)L.push(['Your teacher',v])}
  const w=put.wives||{};if(w.hanne===place&&!WAR4.coast(e)&&rec.wives.includes('hanne')&&!e.used.hanne)L.push(["Hanne's father's soldiers",K4.WIFE.hanne]);
  if(w.sorrel===place&&!WAR4.coast(e)&&place==='home'&&rec.wives.includes('sorrel')&&!e.used.sorrel)L.push(['The dead fight for Sorrel',K4.WIFE.sorrel]);
  if(home){const fr=K4.FEAR_HOME[WAR4.fear(e)];if(fr)L.push(['Fear: '+WAR4.fear(e),fr]);if(WAR4.skill(e,'voice')>=2)L.push(['The Voice of the people',1]);if(rec.sethra&&!e.used.sethra&&put.sethra)L.push(['Sethra',K4.SETHRA.hold])}
  else{const fr=K4.FEAR_FRONT[WAR4.fear(e)];if(fr)L.push(['Fear: '+WAR4.fear(e),fr])}
  return L},
 // what applies to every place he isn't standing in
 everywhere(e,plan){const L=[];if(e.people>=K4.PEOPLE_HI)L.push(['The people hide and warn you',1]);
  if(!e.from.heirs.length&&WAR4.skill(e,'marshal')<3)L.push(['The lords argue about who is in charge',K4.NO_HEIR]);return L},
 sum:L=>L.reduce((s,x)=>s+x[1],0),
 plans:{ none:()=>({stand:[],put:{}}) },
 // ----- deciding a turn -----
 canStand2(e,a,b){return e.roadLeft>0&&a!==b&&(a==='home'?(CAMP.NEAR.valley||[]).includes(b):b==='home'?(CAMP.NEAR.valley||[]).includes(a):(CAMP.NEAR[a]||[]).includes(b))},
 resolve(e,plan){const P=WAR4.places(e),stand=plan.stand||[],out=[];
  for(const p of P){const need=p.kind==='home'?WAR4.needHome(e,plan):null;let nd,parts;
   if(p.kind==='home'){parts=need;nd=WAR4.sum(need)}else{let best=null;for(const c of p.champs){const n=WAR4.needFront(e,c,p.id);if(!best||WAR4.sum(n)>WAR4.sum(best))best=n}parts=best;nd=WAR4.sum(best)+Math.max(0,p.champs.length-1)}
   if(stand.includes(p.id)){out.push({id:p.id,kind:p.kind,need:nd,needParts:parts,hold:null,margin:null,result:'stood',holdParts:[]});continue}
   const hp=WAR4.holdAt(e,p.id,plan).concat(WAR4.everywhere(e,plan));out.push({id:p.id,kind:p.kind,need:nd,needParts:parts,holdParts:hp,hold:WAR4.sum(hp)})}
  for(const s of stand)if(e.taken.includes(s)&&!out.some(r=>r.id===s))out.push({id:s,kind:'front',need:0,needParts:[],hold:null,margin:null,result:'stood',holdParts:[]});
  // the people at 2 or less: a village opens its gate at the weakest place he isn't
  if(e.people<=K4.PEOPLE_LO){const open=out.filter(r=>r.hold!=null).sort((a,b)=>(a.hold-a.need)-(b.hold-b.need))[0];if(open){open.hold-=2;open.holdParts.push(['A village opens its gate',-2])}}
  if(e.betrayHome){const h=out.find(r=>r.id==='home'&&r.hold!=null);if(h){h.hold-=K4.BETRAY.town;h.holdParts.push(['A town opens its gates',-K4.BETRAY.town])}}
  for(const r of out){if(r.hold==null)continue;r.margin=r.hold-r.need;const s=r.kind==='front'?WAR4.stance(e,r.id):null;
   r.result=WAR4.verdict(r.margin,s,WAR4.weak(e));r.byLove=r.margin<0&&r.result==='held'}
  return out},
 // what the plan costs in gold: hired men (Mirelle's ships pay for three of them once)
 cost(e,plan){const put=plan.put||{};let n=0;for(const p in put.hired||{})n+=Math.min(K4.HIRED.at,put.hired[p]);const free=(plan.mirelleMen&&e.from.wives.includes('mirelle')&&!e.used.mirelle)?K4.WIFE.mirelleMen:0;return{hired:n,gold:Math.max(0,n-free)*WAR4.hiredCost(e)+Object.keys(plan.feed||{}).length*K4.GOLD.feed}},
 // who is taken when home falls: an heir at home, a wife, Sethra, Bram. With nobody home, 40 gold goes and the people drop 1.
 takeHome(e,plan){const lv=WAR4.homeLoved(e,plan),hp=lv.find(x=>x.k[0]==='h'),wp=lv.find(x=>x.k[0]==='w'),sp=lv.find(x=>x.k==='s');const t=hp||wp||sp;
  if(t){e.hold.taken.push(t.k);return{who:t.name,k:t.k}}if(e.from.bram&&!e.hold.taken.includes('b')){e.hold.taken.push('b');return{who:'Bram',k:'b'}}return{who:null,gold:40,people:1}},
 // make the turn happen. Returns the report: one row for each place, plus what it cost. (Gold is the caller's: st.gold)
 apply(e,plan,res){const rep={rows:[],gold:0,people:0,lands:{},taken:[],freed:[],gone:[]},stand=plan.stand||[],hosp=(e.from.works||[]).includes('hospital'),put=plan.put||{};
  const ppl=n=>{if(plan.odile&&n<0)return;e.people=cl(e.people+n,0,10);rep.people+=n};
  const opn=(k,n)=>{if(e.op[k]==null)return;const was=e.op[k],cap=(e.from.lands[k]&&(e.from.lands[k].how==='inv'||e.from.lands[k].how==='bowed'))?6:10;e.op[k]=cl(Math.min(cap<was?was:cap,was+n),0,10);rep.lands[k]=(rep.lands[k]||0)+(e.op[k]-was)};
  for(const r of res){const row={id:r.id,kind:r.kind,result:r.result,need:r.need,hold:r.hold,margin:r.margin,took:null};
   if(r.result==='stood'){if(r.kind==='front'&&e.taken.includes(r.id)){e.taken=e.taken.filter(k=>k!==r.id);rep.freed.push(r.id);opn(r.id,1)}
    for(const c of WAR4.fighting(e))if(c.front===r.id)WAR4.slip(e,c.key)}
   else if(r.result==='price'){if(!hosp)ppl(-1);if(r.kind==='front'&&!(plan.feed||{})[r.id])opn(r.id,-1)}
   else if(r.result==='lost'){ppl(hosp?-1:-2);e.lostN++;if(r.kind==='front'){if(!e.taken.includes(r.id))e.taken.push(r.id);opn(r.id,-2);for(const c of WAR4.fighting(e))if(c.front===r.id){e.ch[c.key].nd+=1;e.ch[c.key].took++;rep.taken.push(r.id)}}else row.took=WAR4.takeHome(e,plan)}
   // a reckless heir sent to a place that wasn't fully held is taken
   if(r.result!=='stood')for(const h of e.heirs)if((put.heirs||{})[h.id]===r.id&&h.bond==='reckless'&&r.margin<0&&!e.hold.taken.includes('h:'+h.id)){e.hold.taken.push('h:'+h.id);row.heir=h.name}
   rep.rows.push(row)}
  // the champions move on
  for(const c of WAR4.fighting(e)){const f=c.front;if(e.taken.includes(f)||stand.includes(f)||!f)WAR4.slip(e,c.key)}
  // the necromancer's dead, stood in a living land that doesn't fear him, cost that land some trust (unless Sorrel sewed their names into their collars)
  if(put.power&&put.power!=='home'&&e.from.path==='necromancer'&&!e.from.wives.includes('sorrel')&&WAR4.stance(e,put.power)!=='fears'&&e.op[put.power]!=null)opn(put.power,-1);
  e.t=e.t;return rep},
 // a champion slips away from where he was, to the weakest living place he isn't at
 slip(e,key){const c=e.ch[key],rec=e.from,ks=WAR4.alive(e).filter(k=>k!==c.front&&k!=='valley'||(k==='valley'&&WAR4.alive(e).length<3)).sort((a,b)=>(e.op[a]??5)-(e.op[b]??5)||warOrd(a)-warOrd(b));
  const nx=ks.find(k=>(CAMP.NEAR[c.front]||[]).includes(k))||ks[0]||c.front;c.front=nx},
 // ----- gold -----
 income(e){const rec=e.from;let s=0;for(const k of WAR4.alive(e)){const t=WAR4.stance(e,k);if(t&&LAND[k])s+=LAND[k].gold*COURT.K.RATE3[t]}
  const base=Math.round(COURT.K.GBASE+COURT.K.GMUL*s);return Math.round(base*K4.GOLD.half)+WAR4.skill(e,'steward')*K4.GOLD.steward+(rec.wives.includes('mirelle')?K4.GOLD.mirelle:0)},
 // ----- the one thing to do each turn (turns 2 to 5) -----
 act(e,id,arg){const c=K4.GOLD,r={gold:0,lords:0,people:0,lands:{},bond:null};
  if(id==='feast'){r.gold=-c.feast;r.lands[arg]=K4.ACT.feast}else if(id==='lords'){r.gold=-c.lords;r.lords=K4.ACT.lords}else if(id==='grain'){r.gold=-c.grain;r.people=K4.ACT.grain}
  else if(id==='heir'){const h=e.heirs.find(x=>x.id===arg);if(h&&!h.seen){r.bond=h.id}}return r},
 doAct(e,id,arg,gold){const r=WAR4.act(e,id,arg);if(id==='feast'){const k=arg,o=e.op[k],how=e.from.lands[k]&&e.from.lands[k].how,cap=(how==='inv'||how==='bowed')?6:10;r.lands[k]=Math.max(0,Math.min(cap,o+K4.ACT.feast)-o)}
  e.lords=cl(e.lords+r.lords,0,10);e.people=cl(e.people+r.people,0,10);for(const k in r.lands)e.op[k]=e.op[k]+r.lands[k];
  if(r.bond){const h=e.heirs.find(x=>x.id===r.bond);h.seen=1;h.bond=h.bond==='bitter'?'reckless':h.bond==='reckless'?'loyal':'loyal'}return r},
 verdict(m,s,weak){if(m>=0)return'held';if(s==='hates'||(s==='fears'&&weak))return'lost';if(m<=K4.BAND.lost)return'lost';return s==='loves'?'held':'price'},
 // ----- the teacher's chain (turn 4) and the dragon path's flight -----
 chain(e,homeRes){if(e.teach!=='chained')return null;const held=homeRes&&homeRes.result!=='price'&&homeRes.result!=='lost';
  if(held)return{holds:true};e.teach='broken';return{holds:false,path:e.from.path}},
 flight(e,res){if(e.from.path!=='dragon'||e.flightUsed||e.t>=5)return null;if(!(e.teach==='friend'||e.teach==='chained'))return null;const r=res.find(x=>x.result==='lost');return r?{place:r.id}:null},
 useFlight(e,res,plan){const f=WAR4.flight(e,res);if(!f)return null;const r=res.find(x=>x.id===f.place);r.result='price';e.flightUsed=1;return f},
 // ----- turn 5: the betrayal or the rescue -----
 betrayal(e){const lo=e.lords+((e.from.works||[]).includes('hall')?1:0),pe=e.people;
  if(lo<=K4.BETRAY.lords&&lo<=pe){const ks=WAR4.alive(e).filter(k=>k!=='valley').sort((a,b)=>(e.op[a]??5)-(e.op[b]??5)||warOrd(a)-warOrd(b));return{kind:'lord',land:ks[0]||null}}
  if(pe<=K4.BETRAY.people)return{kind:'town'};
  if(lo>=5&&pe>=5)return lo>=pe?{kind:'ride'}:{kind:'hide'};return{kind:'none'}},
 warned(e){return WAR4.skill(e,'eyes')>=2||e.people>=K4.PEOPLE_HI},
 // at the start of turn 5, if both champions are still fighting, they join up
 joined(e){const f=WAR4.fighting(e);return e.t>=5&&f.length===2&&!(e.t===5&&f.some(c=>c.power==='dragon'))},
 // ----- talk: how likely he is to win a champion over -----
 winScore(e,key,ctx){ctx=ctx||{};const c=WAR4.champ(e,key),rec=e.from,L=[];const own=c.land&&e.op[c.land]!=null?e.op[c.land]:null;
  if(own!=null)L.push([warName(c.land)+' likes you',own>=7?3:own>=5?2:own>=3?1:0]);if(c.land&&(rec.dest||[]).includes(c.land))L.push(['You burned it',-1]);
  const g=e.gate&&c.key==='two'?{hear:2,purse:1,army:0}[e.gate]:0;if(g)L.push(['What you said at the gate',g]);if(c.talk)L.push(['How you treated him',c.talk]);
  if(rec.heart>=20)L.push(['Heart',2]);else if(rec.heart>=12)L.push(['Heart',1]);if(rec.courage>=5)L.push(['Courage',2]);else if(rec.courage>=3)L.push(['Courage',1]);
  if(ctx.heir){const h=e.heirs.find(x=>x.id===ctx.heir);if(h)L.push([h.name+' comes along',h.bond==='loyal'?2:h.bond==='reckless'?1:-1])}
  if(rec.wives.includes('linnea'))L.push(['Linnea knows how champions are made',K4.WIFE.linnea]);if(c.kin)L.push(['Kin',K4.WIFE.kin]);if(c.councillor&&!c.councillor.goes)L.push([c.councillor.name+' vouches for you',1]);
  if(rec.teacher==='free')L.push(['Your teacher is free',1]);if(e.people>=8)L.push(['The people love you',1]);
  if(rec.flags.isles&&c.power==='wizards')L.push(['You sat at the empty ship\'s table',2]);if(rec.flags.dragon&&c.power==='dragon')L.push(['She knows you',1]);
  if((rec.powerUsed||[]).includes('gates')&&c.land&&rec.gatesPow===c.land)L.push(['Power used on him or his land',-2]);if(rec.quiet>=13)L.push(['You keep too much quiet',-2]);
  if(rec.wick==='friend'&&ctx.wick)L.push(['Wick comes along',1]);
  return{score:WAR4.sum(L),parts:L}},
 // the plain-words list of what he brings, for the war page
 brings(e){const rec=e.from,R=[],h=e.heirs,mk=(a,b)=>R.push([a,b]);
  for(const x of h){if(x.out||WAR4.coast(e)){mk(x.kind==='wick'?'Wick':x.name,'Kept out of the war.');continue}const he=x.sex==='girl'?'She':'He',v=K4.HEIR[x.bond];const who=x.kind==='wick'?'Wick, who may be king':x.name+(x.sex==='girl'?', your daughter':', your son');
   mk(who,`${x.bond}. `+(x.kind==='wick'||x.sex==='boy'?`${he} can hold any place: +${v}.`:`${he} can hold the city, or a land that likes you: +${v}.`)+(x.bond==='reckless'?` ${he}'ll be taken if the place isn't held.`:''))}
  if(!h.length)mk('No heir',"The lords can't agree who's in charge. Every place you aren't standing in is 1 weaker.");
  const m=rec.council&&rec.council.marshal;if(m)mk(m.name+', marshal',`Holds a place: +${m.good}.`+(m.id==='torva3'?' Only at the snow line.':''));
  const lp=WAR4.band(K4.LORDS,e.lords);mk('The lords',rec.path==='dragon'?(lp?`They hire swords for you: ${lp} in all, 2 at most in one place.`:'They hire nobody.'):(lp?`They send ${lp} companies, 2 at most to one place.`:'They send nobody.'));
  mk('The people',e.people>=8?'They hide you and warn you: +1 everywhere you are not.':e.people<=2?'A village will open its gate, to somebody.':'They hold things at home.');
  mk('Fear',({untouchable:'There is almost nothing you can lose.',plain:'Home is guarded as well as anywhere.',steady:'Home is well guarded, and the fronts are full.',exposed:'Everybody knows who you love now.',shaky:'Your fear is bigger than your courage.'})[rec.fearState]);
  mk('Gold',`${rec.gold}. Hired men cost ${WAR4.hiredCost(e)} each, +1 at one place for a season.`);
  if(rec.teach==='friend')mk('Your teacher',WAR4.canAskTeacher(e)?'Will come once, if you ask: +4.':"Would come once, if you asked and meant it.");else if(rec.teach==='chained')mk('Your teacher','Is still chained. Their help, +2, lasts as long as home holds.');
  for(const w of rec.wives)if(SUITORS[w])mk(SUITORS[w].name,({maren:"The old lords' respect, once: the lords +3.",hanne:"Her father's old soldiers answer her letter, once: +3 at one place.",mirelle:"Rivermouth's ships, once: 150 gold, or three hired men for nothing.",odile:"Greywater's healers, once: nobody is hurt anywhere for a season.",sorrel:"The dead fight for her, once: +3 at home.",runa:"She has mapped every pass, once: you see where both will strike.",linnea:"She knows how champions are made: she makes one talk easier."})[w]);
  for(const w of['road','hospital','hall'])if((rec.works||[]).includes(w))mk('The '+w,({road:'You can stand in two places that touch, twice.',hospital:'Fewer people are hurt.',hall:'The lords count for a little more.'})[w]);
  return R},
 // lines for the one-sentence "what the powers can do" in the war page
 kinds:{}};

// ----- the rest: what a spymaster sees, a wife's one help, a plan that's allowed -----
Object.assign(WAR4,{
 // where a champion strikes next turn. Runa, or a spymaster of skill 2 or more, names the place; the crown's man is always plain to see;
 // without either, the dragon's and the wizards' champions show two places they might be going to.
 targets(e,key){const c=WAR4.champ(e,key);if(c.st!=='fight')return[];const nx=(e.t<2?c.front:c.front);const exact=WAR4.skill(e,'eyes')>=2||(e.from.wives.includes('runa')&&!e.used.runa)||c.power==='crown';
  if(exact)return[nx];const alt=WAR4.alive(e).filter(k=>k!==nx&&k!=='valley').sort((a,b)=>(e.op[a]??5)-(e.op[b]??5)||warOrd(a)-warOrd(b))[0];return alt?[nx,alt]:[nx]},
 // can he stand where he says: one place, or two that touch while the road lasts (home borders the valley)
 standOK(e,stand){if(stand.length<=1)return true;if(stand.length>2)return false;return WAR4.canStand2(e,stand[0],stand[1])},
 // each wife helps once. kind: a short name of what she gave.
 wife(e,id){const rec=e.from;if(!rec.wives.includes(id)||e.used[id]||WAR4.coast(e))return null;const r={id,gold:0,lords:0,road:0,people:0,lands:{}};
  if(id==='maren'){if(WAR4.betray(e).kind==='lord'||e.betrayLords){r.cancel=1}else r.lords=K4.WIFE.maren}
  else if(id==='mirelle'){r.gold=K4.WIFE.mirelleGold}else if(id==='odile'){r.odile=1;r.lands.abbey=1}else if(id==='runa'){r.road=1}else return null;
  return r},
 useWife(e,id){const r=WAR4.wife(e,id);if(!r)return null;e.used[id]=1;e.lords=cl(e.lords+r.lords,0,10);e.roadLeft+=r.road;if(r.cancel)e.betrayLords=0;for(const k in r.lands)if(e.op[k]!=null)e.op[k]=cl(e.op[k]+r.lands[k],0,10);return r},
 betray(e){return WAR4.betrayal(e)}
});
