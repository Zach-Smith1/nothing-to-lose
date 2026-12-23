// Light checks in Node, no browser: chapter four's war rules (war.js, K4 and WAR4). One case for each row of the tables in the plan: what he brings (heirs, marshal, lords, hired men, the dead,
// the teacher, fear, the people, wives), what comes against him, the verdicts and what they cost, standing and the road, the spymaster, the chain, flight, winter, gold, the one thing to do, talk, turn five.
//   node tests/war_check.js [--quiet]
const fs=require('fs'),path=require('path'),{load,run}=require('./nodeenv');
const ROOT=process.env.NTL_ROOT||path.join(__dirname,'..');
const c=load(),quiet=process.argv.includes('--quiet'),report=process.argv.includes('--report');let fails=0;
const check=(name,ok,info)=>{if(!ok)fails++;if(!quiet||!ok)console.log((ok?'ok   ':'FAIL ')+name+(ok?'':'  '+(info||'')))};
const J=x=>JSON.stringify(x),ev=code=>run(c,code);
const gsrc=fs.readFileSync(path.join(ROOT,'game.js'),'utf8').split('\n');
const a0=gsrc.findIndex(l=>l.startsWith('const SAVE_VERSION')),b0=gsrc.findIndex(l=>l.startsWith('function upgrade'));
run(c,'var SAVE=(()=>{'+gsrc.find(l=>l.startsWith('const fresh='))+'\n'+gsrc.slice(a0,b0+1).join('\n')+';return{SAVE_VERSION,FILL_C,FILL_D,FILL_E,upgrade,fresh}})()');
const ALL=['valley','west','river','high','fen','abbey','snow','east'];
const island=(spec,o={})=>{c.__i=[spec,o];return run(c,`(()=>{const[spec,o]=__i;st=Object.assign(SAVE.fresh(),{f:{fox:'free',path:o.path||'dragon',camp:'none',perrin:'serves',bram:'serves'},name:'T',army:900,renown:5,dread:0,started:1,gold:o.gold??100});CAMP.start();
  const own=st.c.own;for(const k in own)if(k!=='valley')delete own[k];const OP={loves:9,accepts:5,fears:5,hates:1};
  for(const k in spec)own[k]={how:k==='valley'?'home':spec[k]==='fears'?'inv':'sway',mood:2};st.c.from=null;st.c.law=o.law||[];Object.assign(st.c.fl,o.fl||{});COURT.start();
  st.d.op={};for(const k in spec)st.d.op[k]=OP[spec[k]];st.d.stn=COURT.stances();st.d.lords=5;st.d.people=5;st.d.t=o.t||0;st.gold=o.gold??200;
  st.d.wives=(o.wives||[]).slice();st.d.kids=Array(o.kids||0).fill({name:'Wren',sex:'girl',t:0});if(o.code)eval(o.code);return 1})()`)};
const mk=(def,over)=>{const o={};ALL.forEach(k=>o[k]=def);return{...o,...over}};
const pick=rec=>{c.__r=rec;return run(c,'pickChamps(JSON.parse(__r0=JSON.stringify(__r)))')};
const rec0=(spec,o)=>{island(spec,o);return JSON.parse(J(ev('COURT.carry()')))};
const MEN=['Hal Perrin','Garret','Jory Quay','Edwin Crane','Moss','Brother Aldo','Brann','Piers','Davy Mill','Dov','Kit Holt','Aldo','Ivo','Sander','Wick','Aron','Ned'];
const ownPower={necromancer:'crown',dragon:'dragon',sorcerer:'wizards'};
const sane=(label,rec)=>{const r=pick(rec),bad=[];
 for(const k of['one','two']){const m=r[k];if(!m||!m.name||!m.who||!Array.isArray(m.did)||m.did.length!==2||m.did.some(x=>!x||x.length<10)||!m.power||!m.can||!m.powerLine||typeof m.need!=='number'||typeof m.talk!=='number')bad.push(k+' incomplete');else if(!MEN.includes(m.name))bad.push(k+' not a known man: '+m.name);
  if(m&&/\b(she|daughter|a girl|queen)\b/i.test(m.who+' '+m.did.join(' ')))bad.push(k+' female word')}
 if(r.one&&r.two){if(r.one.power===r.two.power&&rec.dragonAlive!==false)bad.push('same power');if([r.one.power,r.two.power].includes(ownPower[rec.path]))bad.push('teacher\'s own power');if(r.one.name===r.two.name)bad.push('same man')}
 const same=J(pick(rec))===J(r)&&J(pick(JSON.parse(J(rec))))===J(r);if(!same)bad.push('not the same twice');
 check(`${label}: two men, two different rival powers, never the teacher's, same answer twice`,bad.length===0,J(bad));return r};

// ---- helpers: build a state in the context as __e, ask the rules, read answers back ----
const E=(o={})=>{const rec=rec0(mk(o.def||'accepts',o.lands||{}),{path:o.path||'sorcerer',wives:o.wivesN,kids:o.kids,code:o.code});Object.assign(rec,{fearState:o.fear||'plain',lords:o.lords??5,people:o.people??5,wives:o.wives||[],heirs:o.heirs||[],council:o.council||{steward:null,marshal:null,eyes:null,voice:null},works:o.works||[],teach:o.teach||'gone',sethra:!!o.sethra,bram:!!o.bram,heart:o.heart??4,courage:o.courage??2,dest:o.dest||[],gold:o.gold??300,army:o.army??1000,law:o.law||[]},o.rec||{});
 for(const k in(o.op||{})){rec.lands[k].op=o.op[k];rec.lands[k].stance=o.op[k]>=7?'loves':o.op[k]<=2?'hates':rec.lands[k].stance==='fears'?'fears':'accepts'}
 c.__r=rec;run(c,'__e=WAR4.begin(__r)');run(c,"__e.ch.one.front='river';__e.ch.two.front='west'");const e=c.__e;e.t=o.t||3;Object.assign(e,o.e||{});return e};
const P=(plan)=>{c.__p=plan||{};return JSON.parse(J(run(c,'WAR4.resolve(__e,__p)')))};
const rowOf=(res,id)=>res.find(r=>r.id===id);
const holdOf=(place,plan)=>{c.__p=plan||{};c.__pl=place;return JSON.parse(J(run(c,'WAR4.holdAt(__e,__pl,__p)')))};
const sumOf=L=>L.reduce((s,x)=>s+x[1],0);
const heir=(kind,bond,sex,id)=>({id:id||'h1',name:sex==='girl'?'Posy':'Tom',sex,kind,bond,place:null,out:0,seen:0});
const delta=(setup,plan0,plan1,place)=>{E(setup);const a=sumOf(holdOf(place,plan0)),b=sumOf(holdOf(place,plan1));return b-a};
const verdict=(m,s,w)=>{c.__v=[m,s,w];return run(c,'WAR4.verdict(...__v)')};

// ================= 1. all there =================
check('K4, WAR4, WIN and the rules are all in',['K4','WAR4'].every(n=>ev('typeof '+n)==='object')&&['begin','resolve','apply','holdAt','needFront','needHome','income','takeHome','chain','flight','betrayal','winScore','targets','act','doAct','brings','verdict','cost','joined','useWife'].every(f=>ev('typeof WAR4.'+f)==='function'));
{const m=fs.readFileSync(path.join(ROOT,'war.js'),'utf8').split('// ================= chapter four')[1].match(/(?<![\w.])st\.[cde]\b/);check('the rules read st.c, st.d and st.e nowhere (they work only on the record and e)',!m,m&&m[0])}
check('the record now carries the army and the laws',(()=>{const r=rec0(mk('accepts'),{path:'necromancer'});return typeof r.army==='number'&&Array.isArray(r.law)})());
// ================= 2. what he brings: Hold =================
{const plan=(h,pl)=>({put:{heirs:{[h]:pl}}});
 for(const bond of['loyal','reckless','bitter']){const want={loyal:3,reckless:3,bitter:1}[bond];
  E({heirs:[heir('child',bond,'boy')]});const d=delta({heirs:[heir('child',bond,'boy')]},{},plan('h1','river'),'river');check(`a ${bond} son at the front adds ${want}`,d===want,d)}
 const d1=delta({heirs:[heir('wick','loyal','boy','wick')]},{},plan('wick','west'),'west');check('Wick, loyal, holds a front: +3',d1===3,d1);
 const dg=delta({heirs:[heir('child','loyal','girl')]},{},plan('h1','home'),'home');check('a daughter holds the city: +3',dg===3,dg);
 const dl=delta({heirs:[heir('child','loyal','girl')],op:{river:9}},{},plan('h1','river'),'river');check('...or a land that loves you: +3',dl===3,dl);
 const da=delta({heirs:[heir('child','loyal','girl')],op:{river:5}},{},plan('h1','river'),'river');check('...or one that accepts you: +3',da===3,da);
 const dh=delta({heirs:[heir('child','loyal','girl')],op:{river:1}},{},plan('h1','river'),'river');check('...but never a land that hates you (no field front for a daughter): 0',dh===0,dh);
 const df=delta({heirs:[heir('child','loyal','girl')],lands:{river:'fears'},op:{river:5}},{},plan('h1','river'),'river');check('...nor one that only fears you: 0',df===0,df)}
{E({council:{steward:null,marshal:{id:'dace1',name:'Dace',good:1},eyes:null,voice:null}});const d=sumOf(holdOf('river',{put:{marshal:'river'}}))-sumOf(holdOf('river',{}));check('the marshal holds a place for his skill (Dace, skill 1)',d===1,d);
 E({council:{steward:null,marshal:{id:'crane3',name:'Crane',good:3},eyes:null,voice:null}});const d3=sumOf(holdOf('river',{put:{marshal:'river'}}))-sumOf(holdOf('river',{}));check('...Crane, skill 3: +3',d3===3,d3);
 E({council:{steward:null,marshal:{id:'torva3',name:'Torva',good:2},eyes:null,voice:null}});const dt=sumOf(holdOf('river',{put:{marshal:'river'}}))-sumOf(holdOf('river',{})),ds=sumOf(holdOf('snow',{put:{marshal:'snow'}}))-sumOf(holdOf('snow',{}));check('...Torva only at the snow line',dt===0&&ds===2,[dt,ds])}
{const L=(e0,pool)=>{E(e0);return run(c,'WAR4.lordsPool(__e,3)')};
 check('the lords: 8 or more send 4 companies, 5 send 2, 3 send 1, 2 or less none',[[9,4],[8,4],[5,2],[3,1],[2,0],[0,0]].every(([n,w])=>L({lords:n,e:{lords:n}})===w),J([9,8,5,3,2,0].map(n=>L({e:{lords:n}}))));
 E({});const m=sumOf(holdOf('river',{put:{lords:{river:9}}}))-sumOf(holdOf('river',{}));check('...never more than 2 companies in one place',m===2,m);
 E({path:'dragon'});const dr=holdOf('river',{put:{lords:{river:2}}});check('dragon path: the lords hire swords, they do not send an army',dr.some(x=>/hired swords/.test(x[0])));
 E({path:'dragon'});const pw=holdOf('river',{put:{power:'river'}});check('dragon path: no army, so sending "the power" adds nothing',!pw.some(x=>/dead|armour/.test(x[0])))}
{E({});const h=sumOf(holdOf('river',{put:{hired:{river:5}}}))-sumOf(holdOf('river',{}));check('hired men: +1 each, 3 in one place at most',h===3,h);
 const co=n=>{c.__p={put:{hired:{river:n,west:n}}};return JSON.parse(J(run(c,'WAR4.cost(__e,__p)')))};E({});check('hired men cost 40 gold each',co(2).gold===160,J(co(2)));
 E({path:'dragon'});check('...30 on the dragon path',co(2).gold===120,J(co(2)));
 E({wives:['mirelle']});c.__p={put:{hired:{river:3}},mirelleMen:1};check("Mirelle's ships pay for three hired men",JSON.parse(J(run(c,'WAR4.cost(__e,__p)'))).gold===0)}
{E({path:'necromancer'});const n=sumOf(holdOf('river',{put:{power:'river'}}))-sumOf(holdOf('river',{}));check('necromancer: the dead hold a place: +2',n===2,n);
 E({path:'necromancer',army:600});const n2=sumOf(holdOf('river',{put:{power:'river'}}))-sumOf(holdOf('river',{}));check('...+1 if the army is under 1000',n2===1,n2);
 E({path:'sorcerer'});const s=sumOf(holdOf('river',{put:{power:'river'}}))-sumOf(holdOf('river',{}));check('sorcerer: the empty armour: +1',s===1,s)}
{E({teach:'friend',heart:12});const t=sumOf(holdOf('river',{put:{teacher:'river'}}))-sumOf(holdOf('river',{}));check('the teacher, a friend, holds a place once: +4',t===4,t);
 check('...if he asked: heart 12 or courage 4',run(c,'WAR4.canAskTeacher(__e)')===true&&(E({teach:'friend',heart:3,courage:1}),run(c,'WAR4.canAskTeacher(__e)')===false)&&(E({teach:'friend',heart:3,courage:4}),run(c,'WAR4.canAskTeacher(__e)')===true));
 E({teach:'chained'});const ch=sumOf(holdOf('river',{put:{teacher:'river'}}))-sumOf(holdOf('river',{}));check('chained: +2',ch===2,ch);
 E({teach:'gone'});const g=sumOf(holdOf('river',{put:{teacher:'river'}}))-sumOf(holdOf('river',{}));check('gone: 0',g===0,g)}
{const at=(f,pl)=>{E({fear:f});return sumOf(holdOf(pl,{}))};
 const hm={shaky:3,exposed:2,steady:2,plain:1,untouchable:0},fr={shaky:-2,exposed:-1,steady:0,plain:0,untouchable:1};
 for(const f in hm)check(`fear ${f}: home ${hm[f]>=0?'+':''}${hm[f]}, a front ${fr[f]>=0?'+':''}${fr[f]}`,at(f,'home')-at('plain','home')===hm[f]-hm.plain&&at(f,'river')-at('plain','river')===fr[f]-fr.plain,[at(f,'home'),at(f,'river')])}
{E({people:9});const a=run(c,'JSON.stringify(WAR4.everywhere(__e,{}))');check('people 8 or more: +1 in every place he is not standing, and they warn him',/hide and warn/.test(a)&&run(c,'WAR4.warned(__e)')===true);
 E({people:2,t:3});const r=P({});const open=r.filter(x=>x.holdParts.some(p=>/opens its gate/.test(p[0])));check('people 2 or less: a village opens its gate (−2 at the weakest place)',open.length===1&&open[0].holdParts.find(p=>/opens its gate/.test(p[0]))[1]===-2);
 E({people:5});check('...people 5: nothing opens',!P({}).some(x=>x.holdParts.some(p=>/opens its gate/.test(p[0]))));
 const ph=(p)=>{E({people:p});return holdOf('home',{}).find(x=>x[0]==='The people')[1]};check('at home the people hold: 8+ 3, 5+ 2, 3+ 1, less −1',[ph(9),ph(5),ph(3),ph(1)].join()==='3,2,1,-1',[ph(9),ph(5),ph(3),ph(1)])}
{E({heirs:[]});const a=run(c,'JSON.stringify(WAR4.everywhere(__e,{}))');check('no heir: every place is 1 weaker',/-1/.test(a)&&/argue/.test(a));
 E({heirs:[],council:{marshal:{id:'crane3',name:'Crane',good:3},steward:null,eyes:null,voice:null}});check('...unless the marshal has skill 3',!/argue/.test(run(c,'JSON.stringify(WAR4.everywhere(__e,{}))')));
 E({council:{voice:{id:'bram',name:'Bram',good:2},marshal:null,steward:null,eyes:null}});const v=holdOf('home',{}).some(x=>/Voice/.test(x[0]));check('a Voice of skill 2 or more holds home +1',v);
 E({});check('...not with none',!holdOf('home',{}).some(x=>/Voice/.test(x[0])))}
// ================= 3. his wives, once each =================
{const w=(id,pl,extra)=>{E({wives:[id]});const a=sumOf(holdOf(pl,{}));return sumOf(holdOf(pl,{put:{wives:{[id]:pl}},...extra}))-a};
 check('Hanne: her father\'s soldiers, +3 at one place',w('hanne','river')===3,w('hanne','river'));
 check('Sorrel: the dead fight for her, +3 at home only',w('sorrel','home')===3&&w('sorrel','river')===0);
 E({wives:['hanne'],e:{used:{hanne:1}}});check('...each only once',sumOf(holdOf('river',{put:{wives:{hanne:'river'}}}))===sumOf(holdOf('river',{})));
 E({wives:['maren'],lords:6});const m=run(c,'JSON.stringify(WAR4.wife(__e,"maren"))');check('Maren: the lords +3',JSON.parse(m).lords===3,m);
 E({wives:['maren'],e:{betrayLords:1}});check('...or she cancels the betrayal of a lord',JSON.parse(run(c,'JSON.stringify(WAR4.wife(__e,"maren"))')).cancel===1);
 E({wives:['mirelle']});check('Mirelle: 150 gold',JSON.parse(run(c,'JSON.stringify(WAR4.wife(__e,"mirelle"))')).gold===150);
 E({wives:['odile']});check('Odile: Greywater +1, and nobody is hurt',(()=>{const r=JSON.parse(run(c,'JSON.stringify(WAR4.wife(__e,"odile"))'));return r.odile===1&&r.lands.abbey===1})());
 E({wives:['runa']});check('Runa: an extra use of the road, and the places named',JSON.parse(run(c,'JSON.stringify(WAR4.wife(__e,"runa"))')).road===1&&run(c,'WAR4.targets(__e,"one")').length===1);
 E({wives:['linnea']});const w1=run(c,'WAR4.winScore(__e,"one").score'),w0=(E({}),run(c,'WAR4.winScore(__e,"one").score'));check('Linnea: +2 to a talk',w1-w0===2,[w1,w0]);
 E({wives:['maren']});run(c,'WAR4.useWife(__e,"maren")');check('using a wife marks her used and spends the lords',c.__e.used.maren===1&&c.__e.lords>=7&&run(c,'WAR4.wife(__e,"maren")')===null)}
// ================= 4. what they bring against him: Need =================
{E({t:2});const n2=sumOf(JSON.parse(J(run(c,'WAR4.needFront(__e,WAR4.champ(__e,"one"),"river")'))));E({t:6});const n6=sumOf(JSON.parse(J(run(c,'WAR4.needFront(__e,WAR4.champ(__e,"one"),"river")'))));check('each turn is harder: turn 6 beats turn 2 by 4',n6-n2===4,[n2,n6]);
 const home=(o)=>{E(o);return sumOf(JSON.parse(J(run(c,'WAR4.needHome(__e)'))))};

 const h3=home({t:3}),h6=home({t:6,e:{ch:{one:{st:'won'}}}});check('home gets harder with the turns',h6-h3===3,[h3,h6]);
 const hw=home({t:3,wives:['maren','hanne']})-home({t:3});check('home: +1 for each person he loves there',hw===2,hw);
 const hs=home({t:3,sethra:true})-home({t:3});check('home: Sethra at home is +1',hs===1,hs);
 const hc=home({t:3,wives:['maren','hanne'],e:{family:'coast'}})-home({t:3});check('send the family to the coast: they are not at home to be taken',hc===0,hc);
 check('fear: shaky home needs +2, untouchable −2',home({t:3,fear:'shaky'})-home({t:3})===2&&home({t:3,fear:'untouchable'})-home({t:3})===-2)}
{const want={crown:'valley',wizards:'river',dragon:'snow'};check('each power strikes from its source: crown valley, wizards river, dragon snow',JSON.stringify(Object.keys(want).map(p=>ev(`CH4.POW.${p}.src`)))===JSON.stringify(Object.values(want)))}
{E({path:'dragon',t:3});const L=JSON.parse(J(run(c,'WAR4.needFront(__e,Object.assign(WAR4.champ(__e,"one"),{power:"crown"}),"river")')));const base=sumOf(L);
 E({path:'dragon',t:3,law:['rest'],rec:{law:['rest']}});const L2=sumOf(JSON.parse(J(run(c,'WAR4.needFront(__e,Object.assign(WAR4.champ(__e,"one"),{power:"crown"}),"river")'))));check('crown: a law against raising the dead lowers the Need by 1',L2-base===-1,[base,L2])}
{E({path:'sorcerer',t:3});const d=n=>{c.__x=n;return sumOf(JSON.parse(J(run(c,'WAR4.needFront(__e,Object.assign(WAR4.champ(__e,"one"),{power:"dragon"}),"river")'))))};check('dragon: low walls add Need (the Fen: 150 against 300)',(()=>{E({t:3});const a=sumOf(JSON.parse(J(run(c,'WAR4.needFront(__e,Object.assign(WAR4.champ(__e,"one"),{power:"dragon"}),"high")'))));const b=sumOf(JSON.parse(J(run(c,'WAR4.needFront(__e,Object.assign(WAR4.champ(__e,"one"),{power:"dragon"}),"fen")'))));return b-a===1})())}
{E({wives:['maren'],t:3,e:{gate:'army'}});check('turning him away at the gate: his Need +1',run(c,'JSON.stringify(WAR4.needFront(__e,WAR4.champ(__e,"two"),"west"))').includes('come back with an army'))}
// ================= 5. the verdict, margin by margin =================
{const T=[[0,'accepts',0,'held'],[3,'accepts',0,'held'],[-1,'accepts',0,'price'],[-2,'accepts',0,'price'],[-3,'accepts',0,'lost'],[-5,'accepts',0,'lost'],
  [-1,'loves',0,'held'],[-2,'loves',0,'held'],[-3,'loves',0,'lost'],[0,'hates',0,'held'],[-1,'hates',0,'lost'],[-1,'fears',0,'price'],[-1,'fears',1,'lost'],[0,'fears',1,'held']];
 for(const[m,s,w,want]of T)check(`margin ${m}, a land that ${s==='accepts'?'accepts':s} you${w?' (and you look weak)':''}: ${want}`,verdict(m,s,!!w)===want,verdict(m,s,!!w))}
{E({t:3});const r=P({});check('a plan with nobody put anywhere is judged on its own',r.length>=2&&r.every(x=>typeof x.need==='number'&&x.result));
 const home=rowOf(r,'home');check('turn 3: home and the fronts all need him',!!home&&r.some(x=>x.kind==='front'))}
{E({t:2});const r=P({});check('turn 2: only the first champion fights, at his first front',r.length===1&&r[0].id==='river',J(r.map(x=>x.id)));
 E({t:3});check('turn 3: the second joins the war; home is a front from now on',P({}).some(x=>x.id==='home'))}
// ================= 6. what the verdicts cost =================
{const run1=(setup,plan,force)=>{E(setup);c.__p=plan||{};run(c,'__res=WAR4.resolve(__e,__p)');if(force)run(c,`__res.forEach(r=>{if(r.hold!=null){r.margin=${force.m};r.result=WAR4.verdict(r.margin,r.kind==="front"?WAR4.stance(__e,r.id):null,WAR4.weak(__e))}})`);return JSON.parse(J(run(c,'(__rep=WAR4.apply(__e,__p,__res),__rep)')))};
 const p0=()=>c.__e.people;
 E({people:5,heirs:[heir('child','loyal','boy')]});
 {E({people:6,t:3});c.__p={};run(c,'__res=WAR4.resolve(__e,__p);__res.forEach(r=>{r.result="price"});__rep=WAR4.apply(__e,__p,__res)');const k=run(c,'__res.length');check('each place held at a price costs a person',c.__e.people===6-k,[c.__e.people,k])}
 {E({people:6,t:3,works:['hospital']});run(c,'__res=WAR4.resolve(__e,{});__res.forEach(r=>{r.result="price"});__rep=WAR4.apply(__e,{},__res)');check('...nobody with the hospital',c.__e.people===6)}
 {E({people:8,t:3});run(c,'__res=WAR4.resolve(__e,{});__res.forEach(r=>r.result="held");__res.filter(r=>r.kind==="front")[0].result="lost";__f=__res.find(r=>r.result==="lost").id;__rep=WAR4.apply(__e,{},__res)');check('a lost front: the people lose 2, the land is taken, its opinion falls by 2, the champion\'s Need rises by 1',c.__e.people===6&&c.__e.taken.includes(c.__f)&&c.__e.op[c.__f]<=(c.__e.from.lands[c.__f].op-2)&&Object.values(c.__e.ch).some(h=>h.nd===1),J([c.__e.people,c.__e.taken]))}
 {E({people:8,t:3,works:['hospital']});run(c,'__res=WAR4.resolve(__e,{});__res.forEach(r=>r.result="held");__res.filter(r=>r.kind==="front")[0].result="lost";__rep=WAR4.apply(__e,{},__res)');check('...a hospital: the people lose only 1',c.__e.people===7)}
 {E({people:6,t:3,wives:['odile']});run(c,'__res=WAR4.resolve(__e,{odile:1});__res.forEach(r=>{r.result="price"});__rep=WAR4.apply(__e,{odile:1},__res)');check('Odile: nobody is hurt',c.__e.people===6)}
 {E({people:5,t:3,op:{river:5}});run(c,'__res=WAR4.resolve(__e,{});__res.forEach(r=>{if(r.id==="river")r.result="price"});__rep=WAR4.apply(__e,{},__res)');check('a land held at a price likes you less (−1)',c.__e.op.river===4,c.__e.op.river);
  E({people:5,t:3,op:{river:5}});run(c,'__p={feed:{river:1}};__res=WAR4.resolve(__e,__p);__res.forEach(r=>{if(r.id==="river")r.result="price"});__rep=WAR4.apply(__e,__p,__res)');check('...unless you fed it (30 gold)',c.__e.op.river===5&&run(c,'WAR4.cost(__e,{feed:{river:1}}).gold')===30)}
 {E({t:3,heirs:[heir('child','loyal','boy')]});run(c,'__res=WAR4.resolve(__e,{});__res.forEach(r=>{r.result=r.kind==="home"?"lost":"held"});__rep=WAR4.apply(__e,{},__res)');check('home lost takes the heir who was at home',c.__e.hold.taken.includes('h:h1')||JSON.stringify(c.__e.hold.taken)==='["h:h1"]',J(c.__e.hold.taken))}
 const tk=(o)=>{E({t:3,...o});return JSON.parse(J(run(c,'WAR4.takeHome(__e)')))};
 check('home lost takes: an heir first',tk({heirs:[heir('child','loyal','boy')],wives:['maren']}).who==='Tom');
 check('...then a wife',tk({wives:['maren'],sethra:true}).who==='Maren');
 check('...then Sethra',tk({sethra:true,bram:true}).who==='Sethra');
 check('...then Bram',tk({bram:true}).who==='Bram');
 check('...nobody at home: 40 gold and a person instead',(()=>{const r=tk({});return r.who===null&&r.gold===40&&r.people===1})());
 {E({t:3,heirs:[heir('child','reckless','boy')]});run(c,'__p={put:{heirs:{h1:"river"}}};__res=WAR4.resolve(__e,__p);__res.forEach(r=>{r.result="price";r.margin=-1});__rep=WAR4.apply(__e,__p,__res)');check('a reckless heir sent to a place that was not fully held is taken',c.__e.hold.taken.includes('h:h1'))}
 {E({t:3,heirs:[heir('child','loyal','boy')]});run(c,'__p={put:{heirs:{h1:"river"}}};__res=WAR4.resolve(__e,__p);__res.forEach(r=>{r.result="price";r.margin=-1});__rep=WAR4.apply(__e,__p,__res)');check('...a loyal one is not',!c.__e.hold.taken.includes('h:h1'))}
 {E({t:3,op:{river:3}});run(c,'__res=WAR4.resolve(__e,{});__res.forEach(r=>{if(r.id==="river")r.result="lost"});__rep=WAR4.apply(__e,{},__res)');const was=c.__e.taken.includes('river');run(c,'__p={stand:["river"]};__e.t=4;__res=WAR4.resolve(__e,__p);__rep=WAR4.apply(__e,__p,__res)');check('standing in a lost land himself takes it back, and it likes him a little more for it',was&&!c.__e.taken.includes('river')&&c.__e.op.river>=2,[was,c.__e.taken,c.__e.op.river])}
 {E({t:3});run(c,'__p={stand:["river"]};__res=WAR4.resolve(__e,__p);__rep=WAR4.apply(__e,__p,__res)');check('the place he stands in is held, and the champion who came there slips away',rowOf(JSON.parse(J(run(c,'__res'))),'river').result==='stood'&&c.__e.ch.one.front!=='river')} }
// ================= 7. standing, the road, the hospital =================
{E({t:3,works:['road']});check('the road: stand in two places that touch (valley and a neighbour), twice',run(c,'WAR4.standOK(__e,["home","river"])')===true&&run(c,'WAR4.standOK(__e,["river","west"])')===false&&run(c,'__e.roadLeft')===2);
 E({t:3});check('no road: only one place',run(c,'WAR4.standOK(__e,["home","river"])')===false&&run(c,'WAR4.standOK(__e,["river"])')===true)}
// ================= 8. the spymaster, the heirs, the teacher's chain, flight =================
{E({council:{eyes:{id:'sparrow3',name:'Sparrow',good:2},marshal:null,steward:null,voice:null}});check('a spymaster of skill 2 names the one place the champion will strike',run(c,'WAR4.targets(__e,"one")').length===1&&run(c,'WAR4.targets(__e,"two")').length===1);
 E({council:{eyes:{id:'flint1',name:'Flint',good:1},marshal:null,steward:null,voice:null},path:'sorcerer'});const w=run(c,'WAR4.champ(__e,"one").power');check('without him the dragon\'s and the wizards\' men show two possible places',run(c,'WAR4.targets(__e,"one")').length===(w==='crown'?1:2)&&run(c,'WAR4.targets(__e,"two")').length>=1)}
{E({teach:'chained',t:4});check('the chain: the teacher stays chained while home holds',JSON.parse(J(run(c,'WAR4.chain(__e,{result:"held"})'))).holds===true&&c.__e.teach==='chained');
 check('...and breaks at turn 4 if home is not fully held',JSON.parse(J(run(c,'WAR4.chain(__e,{result:"price"})'))).holds===false&&c.__e.teach==='broken');
 E({teach:'friend',t:4});check('a free teacher has no chain',run(c,'WAR4.chain(__e,{result:"lost"})')===null)}
{E({path:'dragon',teach:'friend',t:3});const res=JSON.parse(J(run(c,'__res=WAR4.resolve(__e,{});__res.forEach(r=>{if(r.hold!=null)r.result="held"});__res[0].result="lost";__res')));const f=JSON.parse(J(run(c,'WAR4.flight(__e,__res)')));check('flight, once, on the dragon path with a friend: a lost place becomes a held one at a price',f&&f.place===res[0].id&&(run(c,'WAR4.useFlight(__e,__res,{})'),run(c,'__res[0].result')==='price'&&run(c,'__e.flightUsed')===1&&run(c,'WAR4.flight(__e,__res)')===null));
 E({path:'sorcerer',teach:'friend',t:3});check('...never on other paths',run(c,'WAR4.flight(__e,[{id:"river",result:"lost"}])')===null);
 E({path:'dragon',teach:'gone',t:3});check('...never without the teacher',run(c,'WAR4.flight(__e,[{id:"river",result:"lost"}])')===null);
 E({path:'dragon',teach:'friend',t:5});check('...never in winter (turn 5)',run(c,'WAR4.flight(__e,[{id:"river",result:"lost"}])')===null);
 E({path:'dragon',teach:'chained',t:3});check('...a chained teacher counts too',run(c,'WAR4.flight(__e,[{id:"river",result:"lost"}])')!==null)}
{E({path:'dragon',t:5});const r=P({});
 E({path:'necromancer',t:5});const places=run(c,'WAR4.places(__e).filter(p=>p.champs.some(c=>c.power==="dragon")).length');check('winter: no place has the dragon\'s champion at turn 5',places===0&&run(c,'WAR4.joined(__e)')===false,places)}
// ================= 9. gold and the people =================
{E({lands:{},def:'accepts',council:{steward:{id:'hob1',name:'Hob',good:1},marshal:null,eyes:null,voice:null}});const a=run(c,'WAR4.income(__e)');E({def:'accepts',council:{steward:{id:'dorrit',name:'Dorrit',good:3},marshal:null,eyes:null,voice:null}});const b=run(c,'WAR4.income(__e)');check('income: the steward adds 6 gold for each point of skill',b-a===12,[a,b]);
 E({wives:['mirelle']});const m=run(c,'WAR4.income(__e)');E({});check('...Mirelle adds 10',m-run(c,'WAR4.income(__e)')===10);
 E({});const i0=run(c,'WAR4.income(__e)');run(c,'__e.taken=["river"]');check('...a land that is taken pays nothing',run(c,'WAR4.income(__e)')<i0);
 E({def:'accepts',lands:{river:'accepts'}});const x=run(c,'WAR4.income(__e)');E({op:{river:9}});check('...a land that loves you pays more than one that accepts you',run(c,'WAR4.income(__e)')>=x);
}
// ================= 10. what you can do in a turn =================
{E({});let r=JSON.parse(J(run(c,'WAR4.act(__e,"feast","river")')));check('a feast for a land: 60 gold, the land +2',r.gold===-60&&r.lands.river===2,J(r));
 r=JSON.parse(J(run(c,'WAR4.act(__e,"lords")')));check('pay the lords: 80 gold, the lords +2',r.gold===-80&&r.lords===2);
 r=JSON.parse(J(run(c,'WAR4.act(__e,"grain")')));check('open the granaries: 90 gold, the people +3',r.gold===-90&&r.people===3);
 E({heirs:[heir('child','bitter','boy')]});run(c,'WAR4.doAct(__e,"heir","h1")');check('see an heir (free): the bond is better, once',c.__e.heirs[0].bond==='reckless'&&c.__e.heirs[0].seen===1&&run(c,'WAR4.act(__e,"heir","h1")').bond===null);
 E({lords:3,people:3});run(c,'WAR4.doAct(__e,"grain")');run(c,'WAR4.doAct(__e,"lords")');check('doing it changes the numbers and caps them at 10',c.__e.people===6&&c.__e.lords===5);
 E({op:{river:5}});run(c,'WAR4.doAct(__e,"feast","river")');check('...a feast raises a land\'s opinion',c.__e.op.river===7) }
// ================= 11. talk, and the betrayal on turn 5 =================
{E({heart:14,courage:4});const w=JSON.parse(J(run(c,'WAR4.winScore(__e,"one")')));check('the talk: a score with its reasons listed (heart, courage, the land, the people)',typeof w.score==='number'&&w.parts.length>=2&&w.parts.every(p=>typeof p[0]==='string'&&typeof p[1]==='number'));
 const lo=(E({heart:2,courage:1}),run(c,'WAR4.winScore(__e,"one").score')),hi=(E({heart:22,courage:6}),run(c,'WAR4.winScore(__e,"one").score'));check('...a hero of heart and courage wins more than a cold one',hi>lo,[hi,lo]);
 const b=(E({heirs:[heir('child','loyal','boy')]}),run(c,'WAR4.winScore(__e,"one",{heir:"h1"}).score')),b0=(E({heirs:[heir('child','loyal','boy')]}),run(c,'WAR4.winScore(__e,"one").score'));check('...an heir who comes along helps',b-b0===2,[b,b0]);
 const g1=(E({e:{gate:'hear'}}),run(c,'WAR4.winScore(__e,"two").score')),g2=(E({e:{gate:'purse'}}),run(c,'WAR4.winScore(__e,"two").score')),g3=(E({e:{gate:'army'}}),run(c,'WAR4.winScore(__e,"two").score'));check('...what he said at the gate: hear him out +2, purse +1, army 0',g1-g3===2&&g2-g3===1,[g1,g2,g3])}
{const B=(o)=>{E({t:5,...o});return JSON.parse(J(run(c,'WAR4.betrayal(__e)'))).kind};
 check('turn 5: a lord goes over to them if the lords are 4 or fewer and fewer than the people',B({e:{lords:2,people:6},lords:2,people:6})==='lord');
 check('...the town opens its gates if the people are 4 or fewer',B({e:{lords:6,people:3},lords:6,people:3})==='town');
 check('...the lords ride in if both are 5 or more and the lords are more',B({e:{lords:8,people:5},lords:8,people:5})==='ride');
 check('...the people hide you if the people are more',B({e:{lords:5,people:9},lords:5,people:9})==='hide');
 check('...in between, nothing goes wrong: the lords ride or the people hide',['ride','hide','none'].includes(B({e:{lords:5,people:5},lords:5,people:5})));
 const hl=(E({t:5,works:['hall'],e:{lords:4,people:9},lords:4,people:9}),JSON.parse(J(run(c,'WAR4.betrayal(__e)'))).kind);check('the hall counts for one lord more (so 4 lords with a hall is no betrayal)',hl!=='lord',hl);
 E({t:5,e:{lords:2,people:6},lords:2,people:6});const bl=JSON.parse(J(run(c,'WAR4.betrayal(__e)')));check('...the lord who goes is in the least-loving living land',!!bl.land&&bl.land!=='valley',J(bl));
 E({t:5,council:{eyes:{id:'sparrow3',name:'Sparrow',good:2},marshal:null,steward:null,voice:null}});check('a spymaster of skill 2 warns you on turn 5',run(c,'WAR4.warned(__e)')===true);
 E({t:5});check('...nobody warns you with none (people 5)',run(c,'WAR4.warned(__e)')===false)}
{E({t:5,path:'dragon'});check('both champions still fighting at turn 5: they join up',run(c,'WAR4.joined(__e)')===true&&P({}).length===1&&P({})[0].id==='home');
 E({t:5,path:'dragon'});run(c,'__e.ch.one.st="won"');check('...one already won over: they do not',run(c,'WAR4.joined(__e)')===false);
 E({t:4});check('...before turn 5 they do not',run(c,'WAR4.joined(__e)')===false);
 E({t:5,path:'dragon'});const jn=sumOf(JSON.parse(J(run(c,'WAR4.needHome(__e)'))));E({t:5,path:'dragon'});run(c,'__e.ch.one.st="won"');const nj=sumOf(JSON.parse(J(run(c,'WAR4.needHome(__e)'))));check('...and joined, home needs 3 more',jn-nj===3,[jn,nj])}
// ================= 12. what he brings, in words =================
{E({heirs:[heir('child','loyal','girl'),heir('wick','reckless','boy','wick')],wives:['mirelle','sorrel'],council:{marshal:{id:'dace1',name:'Dace',good:1},steward:null,eyes:null,voice:null},works:['road'],sethra:false,teach:'friend',heart:14});
 const R=JSON.parse(J(run(c,'WAR4.brings(__e)')));const txt=R.map(r=>r.join(' ')).join('\n');
 check('the war page lists only what he really has: the daughter, Wick, Dace, both wives, the road, the teacher',/Posy/.test(txt)&&/Wick/.test(txt)&&/Dace/.test(txt)&&/Mirelle/.test(txt)&&/Sorrel/.test(txt)&&/road/.test(txt)&&/teacher/i.test(txt));
 check('...and nothing he has not: no Hanne, no hospital, no Sethra, no chained teacher',!/Hanne|hospital|Sethra|chained/.test(txt));
 check('...a daughter is shown holding only the city or a land that likes you',/city, or a land/.test(txt)&&!/ she can hold any place/i.test(txt));
 check('...no clock times or measured minutes in it',!/\d\s*(o'clock|minutes|hours|am|pm)\b/i.test(txt));
 E({heirs:[]});check('with no heir the page says so, and what it costs',/No heir/.test(run(c,'WAR4.brings(__e).map(r=>r[0]).join()')))}
// ================= 13. begin: the record turns into e, and e survives a save =================
{E({heirs:[heir('child','loyal','boy')],wives:['maren']});const s=JSON.parse(J(c.__e));
 const e0=JSON.parse(J(run(c,'WAR4.begin(__r)')));check('...turn 1, the record, heirs with their bonds, op for every living land, nothing taken',e0.t===1&&e0.from&&e0.heirs.length===1&&e0.heirs[0].bond==='loyal'&&Object.keys(e0.op).length===8&&e0.taken.length===0&&e0.pend===null);
 check('...the state passes through JSON and comes back the same (it is what is saved)',J(JSON.parse(J(e0)))===J(e0));
 const again=JSON.parse(J(run(c,'WAR4.begin(__r)')));check('...the same record always gives the same start',J(again)===J(e0))}


// ================= 14. the saving: the record becomes st.e, and a reload in the middle of a turn keeps what was chosen =================
{const isl=(spec,o)=>{c.__i=[spec,o];return run(c,`(()=>{const[spec,o]=__i;st=Object.assign(SAVE.fresh(),{f:{fox:'free',path:o.path,camp:'none',perrin:'serves',bram:'serves'},name:'T',army:900,renown:5,dread:0,started:1,gold:200});CAMP.start();
  const own=st.c.own;for(const k in own)if(k!=='valley')delete own[k];for(const k in spec)own[k]={how:k==='valley'?'home':'sway',mood:2};st.c.from=null;COURT.start();
  st.d.op={};for(const k in spec)st.d.op[k]=5;st.d.stn=COURT.stances();st.d.lords=5;st.d.people=5;st.gold=200;st.d.wives=['maren'];st.d.kids=[{name:'Wren',sex:'boy',t:0}];st.d.carry=COURT.carry();st.node='dend';return 1})()`)};
 run(c,'var __nodes=[],__panels=[];G.play=(n,s)=>{__nodes.push(n)};G.map=f=>f();G.panel=(...a)=>{__panels.push(a)};G.sheet=()=>{};G.hud=()=>{};localStorage.removeItem("nothing-to-lose-ch1")');
 isl(mk('accepts'),{path:'sorcerer'});run(c,'__nodes.length=0;__panels.length=0;WAR4S.start()');
 check('begin from the record: st.e is turn 1, with the record whole (the heir, the wife, the lands)',ev('st.e.t===1&&st.e.from.heirs.length===1&&st.e.from.wives[0]==="maren"&&Object.keys(st.e.from.lands).length===8&&st.e.heirs[0].bond===st.d.carry.heirs[0].bond'));
 check('...and the save of it says node "war" and carries st.e',(()=>{const s=JSON.parse(ev('localStorage.getItem("nothing-to-lose-ch1")'));return s.node==='war'&&s.e&&s.e.on===1&&s.e.pend&&s.v===ev('SAVE.SAVE_VERSION')})());
 const lordsNow=()=>ev('st.e.lords');
 run(c,'__nodes[__nodes.length-1].next()'); // the years scene
 let nd=JSON.parse(J(run(c,'__nodes[__nodes.length-1]')));check('turn 1: the years scene, then the heir\'s scene with its choices',!!nd.choices&&nd.choices.length===3);
 const l0=lordsNow();
 const reload=()=>{const raw=ev('localStorage.getItem("nothing-to-lose-ch1")');run(c,`st=SAVE.upgrade(JSON.parse(${J(raw)}));__nodes.length=0;__panels.length=0;WAR4S.resume()`)};
 reload();nd=JSON.parse(J(run(c,'__nodes[__nodes.length-1]')));check('reload before choosing: the same scene again, nothing applied',!!nd.choices&&lordsNow()===l0&&ev('st.e.pend.i')===1);
 run(c,'__nodes[__nodes.length-1].choices[0].go()'); // spend the day: lords -1, bond up
 const l1=lordsNow(),b1=ev('st.e.heirs[0].seen');check('choosing applies it once: the lords fall by 1, the heir is seen',l1===l0-1&&b1===1,[l0,l1,b1]);
 reload();nd=JSON.parse(J(run(c,'__nodes[__nodes.length-1]')));
 check('reload after choosing: the choice is kept, and not applied a second time',lordsNow()===l1&&ev('st.e.pend.i')===2&&ev('st.e.heirs[0].seen')===1,[lordsNow(),ev('st.e.pend.i')]);
 check('...and it goes on to the next scene (the gate), not back to the one already answered',/gate|morning|palace/i.test(nd.lines.map(l=>l[1]).join(' ')),nd.lines.map(l=>l[1]).join(' ').slice(0,80));
 reload();reload();check('reloading twice more changes nothing',lordsNow()===l1&&ev('st.e.pend.i')===2);
 // finish, then reload on the end page
 for(let g=0;g<20&&!ev('__panels.length');g++){const n=JSON.parse(J(run(c,'__nodes[__nodes.length-1]')));if(n.choices)run(c,'__nodes[__nodes.length-1].choices[0].go()');run(c,'__nodes[__nodes.length-1].next()')}
 check('the end of the first part keeps the save, node eend',ev('st.node')==='eend'&&ev('st.e.done')===1&&JSON.parse(ev('localStorage.getItem("nothing-to-lose-ch1")')).node==='eend');
 const lEnd=lordsNow();reload();check('reload on the "more to come" page: the page is back, nothing is replayed',ev('__panels.length')===1&&lordsNow()===lEnd);
 check('the save survives being read back (every field of st.e passes the type check)',(()=>{try{run(c,`SAVE.upgrade(JSON.parse(localStorage.getItem("nothing-to-lose-ch1")))`);return true}catch(x){return false}})());
 check('starting chapter three again clears chapter four (no stale war carried into a new reign)',(()=>{run(c,'COURT.start(st.d.from)');return ev('st.e')===null})());
 check('a save from before chapter four (st.e null) still loads',(()=>{try{const s=JSON.parse(J(ev('SAVE.fresh()')));s.e=null;return SAVE_OK(s)}catch(x){return false}})());
 check('the game wires it in: the checkpoint, resume and the bar all know chapter four',(()=>{const g=fs.readFileSync(path.join(ROOT,'game.js'),'utf8');return/st\.e&&st\.e\.on\?'war'/.test(g)&&/WAR4S\.resume\(\)/.test(g)&&/st\.e\.lords/.test(g)})());}
function SAVE_OK(s){c.__s=s;run(c,'SAVE.upgrade(__s)');return true}

console.log(fails?'\nFAILED: '+fails:'\nall rules checks passed');process.exit(fails?1:0);
