// Chapter four's screens. war.js has the rules (WAR4, K4) and works only on the state; this file puts them on the screen: turn 1 (fifteen years later), the first part's last page, and the saving.
// The state is st.e. A turn is a saved queue, e.pend = {q:[{k,id}], i}, exactly like chapter three's d.pend: a checkpoint is saved as each entry starts and again the moment a choice is made,
// so a reload keeps the choice, doesn't apply it twice, and doesn't ask for it again. Only turn 1 exists so far; it ends on a "more to come" page that keeps the save.
Object.assign(WHO,{CF:['The stranger','#e8d0a0']});
const WAR4S=(()=>{
const U=CAMP.u,E=()=>st.e,R=()=>st.e.from;
const cap=s=>s[0].toUpperCase()+s.slice(1);
// what has become of the teacher, by path and by how chapter three left it
const TEACH4={necromancer:{friend:"The crown's been silent since Malketh went. The dead who chose to stay still sweep the stairs every morning.",chained:"Malketh is still bound in the crown. He hasn't spoken for years. Now and then, he hums.",gone:"Malketh is gone, and the crown's been silent ever since."},
 dragon:{friend:"Vharis still sleeps around the palace, because she wants to. The city sets its washing out by which way she's breathing.",chained:"Vharis is still on the chain. She watches the road all day, and she doesn't say what she's watching for.",gone:"Vharis is gone. Nobody's had the nerve to mend the roof where she used to sleep."},
 sorcerer:{friend:"Master Vell writes to you, now and then. The letters are long, and there's usually cake in with them.",chained:"Master Vell is still under the band. He's very polite about it.",gone:"Master Vell is gone, and nobody's sat in his chair."}};
const hs=h=>h.sex==='girl'?{he:'she',He:'She',him:'her',his:'her',Him:'Her'}:{he:'he',He:'He',him:'him',his:'his',Him:'Him'};
const nums4=()=>({gold:st.gold,lords:E().lords,people:E().people,lands:{...E().op}});
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// one change to the numbers: gold, the lords, the people, and how a land feels (never above what the way the land was won allows)
function fx4(f){if(!f)return;const e=E();if(f.gold)st.gold=Math.max(0,Math.round(st.gold+f.gold));if(f.lords)e.lords=clamp(e.lords+f.lords,0,10);if(f.people)e.people=clamp(e.people+f.people,0,10);
 for(const k in f.lands||{})if(e.op[k]!=null)e.op[k]=clamp(e.op[k]+f.lands[k],0,10);
 G.hud()}
const chip4=(a,b)=>U.chip(a,b);
// a scene with choices, like chapter three's: say it, offer the choices, apply the one picked, show what changed
function scene4(o,next){const ls=U.lines(o.say),ch=(typeof o.ch==='function'?o.ch():o.ch)||[],node={scene:o.scene||'palace',art:G.names({...(o.art||{})}),lines:ls};
 if(!ch.length)node.next=next;else node.choices=ch.map(x=>{const ok=!x.need||x.need(E());return{t:x.t,sub:ok?x.sub:x.why,off:!ok,go:()=>{
  const a=nums4();fx4(x.fx);if(x.set)x.set(E());const out=U.lines(x.out||[]),note=chip4(a,nums4());
  if(out.length)out[out.length-1]=[out[out.length-1][0],out[out.length-1][1],null,null,note];
  if(o.ck)o.ck();G.play({scene:node.scene,art:node.art,lines:out.length?out:[['','You move on.']],next:()=>next(x)},true)}}});
 G.play(node,false)}
const story4=(o,next)=>G.play({scene:o.scene||'palace',art:G.names({...(o.art||{})}),lines:U.lines(o.say),next},false);
const landsBy=(e,s)=>Object.keys(e.from.lands).filter(k=>WAR4.stance(e,k)===s).sort((a,b)=>warOrd(a)-warOrd(b));
const names=ks=>U.listOf(ks.map(warLc));
// who looks after the gate, and says so
const staff=rec=>rec.path==='necromancer'?'A page runs up the stairs':'A guard sends word up the stairs';

// ---------- turn 1: the scenes. Each is plain data, so the chips check can walk every choice ----------
const SC={
 years(e){const rec=e.from,L=[`Fifteen years go by, and you're still king.`,`People call you "${rec.title}" now, in every land, and they say it differently in each.`];
  const lv=landsBy(e,'loves'),ac=landsBy(e,'accepts'),fe=landsBy(e,'fears'),ha=landsBy(e,'hates');
  if(lv.length)L.push(`People love you in ${names(lv)}. They put candles in their windows when you ride through.`);
  if(ac.length)L.push(`In ${names(ac)} they put up with you, and pay on time.`);
  if(fe.length)L.push(`In ${names(fe)} they're afraid of you, and the streets empty when your name's read out.`);
  if(ha.length)L.push(`In ${names(ha)} they hate you, and they've stopped bothering to hide it.`);
  if(rec.dest.length)L.push(`Nobody has rebuilt ${U.listOf(rec.dest.map(warLc))}. There's grass there now, and a few cairns.`);
  const c=rec.council;if(c.voice&&c.voice.id==='bet')L.push(`Dame Hessa died in the winter, in her own bed. Bet has her seat on your council now.`);
  if(c.marshal&&c.marshal.id==='holt')L.push(`Lord Crane has died. Sergeant Holt stands on the wall in his place, and he's more careful with it.`);
  if(rec.nan)L.push(`Nan died three winters ago, in the kitchen. She'd just told you that you looked thin.`);
  L.push(TEACH4[rec.path][rec.teach]||'');
  L.push(`There's ${U.n0(st.gold)} gold in the vaults.`);
  L.push(`It's been quiet for a long time. Everybody has started to notice.`);
  return{scene:'palace',art:{sit:1,day:.9,v:'none'},say:L.filter(Boolean)}},
 heir(e,id){const h=e.heirs.find(x=>x.id===id),p=hs(h),first=e.heirs[0]&&e.heirs[0].id===h.id,wick=h.kind==='wick',nm=h.name,girl=h.sex==='girl';
  const say=[wick?`Wick is thirty-three. He's been at your table since he was a boy, and the court has stopped looking up when he comes in.`:`${nm} is sixteen. ${p.He}'s been at the back of every council for a year, and ${p.he}'s stopped pretending to be bored.`];
  if(first&&!wick)say.push(`It's close to the age you were when you lost everything. You don't say so, and neither does anybody else.`);
  say.push(({loyal:`${p.He} would follow you into the sea, and ${p.he} knows it, and doesn't make a thing of it.`,reckless:`${p.He}'s out to prove something. ${p.He} keeps looking at the door.`,bitter:`${p.He}'s been left on ${p.his} own too much, and it shows. ${p.He} answers when ${p.he}'s spoken to.`})[h.bond]);
  const sp=wick?'WK':'KD';say.push(({loyal:`${sp}: Tell me where to stand.`,reckless:`${sp}: Let me go. I can do it. Let me show you.`,bitter:`${sp}: You'll tell me what you want, and I'll do it. That's how this goes.`})[h.bond]);
  const place=wick||!girl?`a front`:`the city, or a land that likes you`;
  return{scene:'palace',art:{sit:1,day:.9,v:wick?'scholar':girl?'woman':'child16'},say,ch:()=>[
   {t:`Spend the day with ${nm}`,sub:'The lords will wait',fx:{lords:-1},set:ee=>{WAR4.doAct(ee,'heir',h.id)},out:[`You cancel everything. The lords hear about it before lunch, and they don't love it.`,h.bond==='loyal'?`${p.He} was already yours. It's easier to see, now.`:`By evening, ${p.he}'s stopped looking at the door. It isn't much, and it's real.`]},
   {t:wick||!girl?`Give ${p.him} a place in the war`:`Give ${p.him} the city to hold`,sub:`${p.He} can hold ${place}`,fx:{lords:1},set:ee=>{ee.heirs.find(x=>x.id===h.id).pledged=1},out:[`${p.He} nods once. ${p.He} doesn't ask which place. ${p.He} asks when.`,`The lords see it. A king who sends his own people first is a king they'll follow.`]},
   {t:`Keep ${p.him} out of it`,sub:`${p.He} stays safe. People will talk`,fx:{people:-1},set:ee=>{ee.heirs.find(x=>x.id===h.id).out=1},out:[`${p.He}'s sent into the country, to a house nobody has heard of.`,`${wick?'The people notice that the king has sent his own heir out of the way.':'The people notice that the king has put his own child out of the way.'} They don't say so to you.`]}]}},
 nobody(e){const m=e.from.council.marshal;return{scene:'palace',art:{sit:1,day:.9,v:'noble'},say:[`There's no heir. The lords have noticed, and they've stopped whispering about it.`,`LO: If you fall, who has the crown? We'd like to know before, and not after.`,m?`${m.name} stands by the window, and says nothing. That's a kind of answer.`:`Nobody at the table looks at you. They look at each other, and then at the door.`],ch:()=>[
   {t:`Name a regent, in public`,sub:'The lords like a plan. The people hear it',fx:{lords:1,people:-1},out:[`You name the person you'd trust with the keys. It's said in the great hall, so it's said everywhere.`,`The lords relax. In the market, somebody asks how long you expect to be gone.`]},
   {t:`Tell them they'll wait and see`,sub:'The people like a king who is staying',fx:{lords:-1,people:1},out:[`You tell them that the king isn't planning to go anywhere.`,`The lords look at their hands. In the streets they're pleased, and a little afraid of you.`]}]}},
 gate(e){const c=WAR4.champ(e,'two'),rec=e.from,id=c.id;WHO.CF=[c.name,'#e8d0a0'];
  const L=[`Then, one morning, the quiet ends.`,{wick:`${staff(rec)}. A man is standing in the open palace gate, in full daylight. He gave his name, and he didn't ask for anything.`,aron:`${staff(rec)}. A tall man is waiting in the open palace gate, in full daylight. He's got a tally stick in his belt. He hasn't tried to come in.`,ned:`${staff(rec)}. A young man is waiting in the open palace gate, in full daylight. He walked all the way, and he says that it was a good road.`}[id],
   c.who,...(id==='wick'?c.did.slice(1):c.did)];
  if(c.found)L.push(c.found);
  const talk=({wick:[`CF: It's me. I came to say it to your face, so that nobody can tell you that I didn't.`,`CF: I'm going to take it apart. Slowly, and properly. It was never made to stand without you, and you know that.`],
   aron:[`CF: I kept count. It's a habit. There's a lot of it, and I've got most of the names.`,`CF: I'm going to stand at the gate where I can see everything that comes in, and I'm going to wait until there's enough of us.`],
   ned:[`CF: I'm not here to ask for anything. I wanted you to know that somebody was coming, and that it's me.`,({open:`CF: You opened the gate for us. I haven't forgotten. But there are a lot of gates, and you only came to one.`,bread:`CF: You gave me a coat. I've still got it. It doesn't change what I'm going to do.`})[(rec.gateBoy||{}).how]||(rec.gateBoy&&rec.gateBoy.played===0?`CF: I came here once before. Nobody woke you. I thought that this time I'd come in the daylight.`:`CF: You told me whose gate it was. I've thought about that for fifteen years. I think it's everybody's.`)]})[id];
  L.push(...talk,`Then he tells you who sent him: ${CH4.POW[c.power].nm}. He says it as if it were a small thing.`);
  return{scene:'palace',art:{sit:1,day:.9,v:id==='wick'?'scholar':'shepherd'},say:L,ch:()=>[
   {t:'Hear him out',sub:'He may say more than he meant to',fx:{lords:-1,people:1},set:ee=>{ee.gate='hear'},out:[`You let him say all of it. The hall is very quiet, and a few of your people find reasons to be elsewhere.`,`He leaves the way he came, on foot. Nobody stops him, and nobody is sure that they ought to.`]},
   {t:'Give him a purse, and an escort home',sub:'30 gold',need:()=>st.gold>=30,why:'You need 30 gold',fx:{gold:-30},set:ee=>{ee.gate='purse'},out:[`He takes the purse. At the first inn he gives half of it to the men who rode with him, and tells them where it came from.`,`The story is on the road before he is.`]},
   {t:'Tell him to come back with an army',sub:'The lords like that',fx:{lords:1},set:ee=>{ee.gate='army'},out:[`He says that he will. He doesn't seem to mind the answer.`,`The lords hear it, and sit a little straighter. They'd been afraid that you'd want to talk.`]}]}},
 family(e){const rec=e.from,w=rec.wives.map(k=>SUITORS[k].name),k=e.heirs.filter(h=>!h.out).map(h=>h.name),all=[...w,...k];
  return{scene:'palace',art:{sit:1,day:.9,v:'none'},say:[`Everybody you love is in the palace. That's the trouble with it: it's also the first place that anybody will look.`,`${U.listOf(all)} ${all.length>1?'are here, somewhere between the kitchen and the garden':'is out in the garden, with the gate open'}.`,rec.sethra?`Sethra will stay. She's bigger every week, and she doesn't go where she's told.`:``].filter(Boolean),ch:()=>[
   {t:'Send them to the coast',sub:'20 gold. People will talk',need:()=>st.gold>=20,why:'You need 20 gold',fx:{gold:-20,people:-1},set:ee=>{ee.family='coast'},out:[`There's a house on the coast, and a boat that doesn't have a name on it. They're gone before the afternoon is over.`,`The market has it by the evening: the king has sent his family away. Nobody says that he's afraid.`]},
   {t:'Keep them at home',sub:'The lords like a king who stays with his own',fx:{lords:1},set:ee=>{ee.family='home'},out:[`They stay. Nobody says very much about it, which is how you know that it matters.`,`The lords approve. They don't have to carry it.`]}]}}};

// ---------- the end of the first part ----------
function brings(){const e=E();G.sheet("What you're bringing",[["Who's coming",WAR4.champs(e).flatMap(c=>[[c.name,c.who],['',CH4.POW[c.power].line]])],["What you've got",WAR4.brings(e)]])}
function more(){const e=E(),pk=pickChamps(e.from);st.node='eend';e.pend=null;e.done=1;e.t=Math.max(e.t,1);G.hud();
 const back={t:"Back to chapter three's end page",sub:'Your save keeps chapter four',go:()=>{e.on=0;st.node='dend';G.hud();COURT.resume()}},restart={t:'Start from the beginning',sub:'Try another path',go:G.restart};
 const bring={t:"What you're bringing",sub:"And who's coming",go:brings,main:e.t<2};
 if(e.t<2)G.map(()=>G.panel('Chapter four: the war is coming',`Two men are coming for your crown, and each of them has one of the old powers behind him.`,
  [`${pk.one.name}. ${CH4.POW[pk.one.power].line}`,`${pk.two.name}. ${CH4.POW[pk.two.power].line}`,'Everything you decided is saved, and it will count when the war starts: your family, your lords, your people, your gold.',`You have ${U.n0(st.gold)} gold, ${e.lords} with the lords, ${e.people} with the people.`],
  [{t:'Go on to spring',sub:`${pk.one.name} rises first`,go:()=>WAR4T.begin(2),main:1},{...bring,main:0},back,restart]),'palace',G.names({sit:1,day:.9,v:'none'}));
 else G.map(()=>G.panel('Chapter four: the war so far',WAR4T.summary(e),
  ['The first three seasons of the war end here. The rest of it is still being written: the talk with each champion, the winter, and the gate.','Everything you decided is saved, and it will count when the war goes on.'],
  [{t:'Where things stand',sub:'Lands, people, and who has been taken',go:()=>WAR4T.stand(),main:1},{...bring,main:0},back,restart]),'palace',G.names({sit:1,day:.9,v:'none'}));G.save()}

// ---------- the queue ----------
const EXEC4={
 years(e,ck,nx){story4(SC.years(E()),nx)},
 heir(e,ck,nx){const h=E().heirs.find(x=>x.id===e.id);if(!h)return nx();scene4({...SC.heir(E(),e.id),ck},nx)},
 nobody(e,ck,nx){scene4({...SC.nobody(E()),ck},nx)},
 gate(e,ck,nx){scene4({...SC.gate(E()),ck},nx)},
 family(e,ck,nx){if(!E().from.wives.length&&!E().heirs.some(h=>!h.out))return nx();scene4({...SC.family(E()),ck},nx)},
 end(){more()}};
function queue1(e){const q=[{k:'years'}];const hs_=e.heirs.slice(0,3);if(hs_.length)for(const h of hs_)q.push({k:'heir',id:h.id});else q.push({k:'nobody'});q.push({k:'gate'});if(e.from.wives.length||e.heirs.length)q.push({k:'family'});q.push({k:'end'});return q}
function runTurn(){const e=E(),p=e.pend;if(!p||p.i>=p.q.length){e.pend=null;return more()}
 const i=p.i,x=p.q[i],ck=()=>{if(p.i===i)p.i=i+1;G.checkpoint()};G.checkpoint();(EXEC4[x.k]||((a,b,nx)=>nx()))(x,ck,()=>{p.i=Math.max(p.i,i+1);runTurn()})}
function start(){const rec=st.d&&st.d.carry;if(!rec)return;if(!st.e||!st.e.from){st.e=WAR4.begin(rec);st.e.t=1;st.e.pend={q:queue1(st.e),i:0}}
 const e=st.e;e.on=1;st.node='war';G.hud();if(e.done){more();return}if(!e.pend)e.pend={q:queue1(e),i:0};runTurn()}
function resume(){const e=st.e;if(!e||!e.from)return;e.on=1;if(st.node==='eend'||e.done||!e.pend)return more();runTurn()}
const label=()=>st.e&&st.e.from?'Go on with chapter four':'Begin chapter four';
return{start,resume,label,SC,scene4,story4,fx:fx4,nums:nums4,chip:chip4,queue1,brings,more,runTurn,EXEC4}})();
