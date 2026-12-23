// Light checks in Node, no browser: chapter three's handover record (COURT.carry), the saves around it, the two rumors,
// the boy at the gate, and the pages that show what's coming (chapter four, tasks 1 and 2).
//   node tests/carry_check.js [--quiet]
const fs=require('fs'),path=require('path'),{load,run}=require('./nodeenv');
const ROOT=process.env.NTL_ROOT||path.join(__dirname,'..');
const c=load(),quiet=process.argv.includes('--quiet');let fails=0;
const check=(name,ok,info)=>{if(!ok)fails++;if(!quiet||!ok)console.log((ok?'ok   ':'FAIL ')+name+(ok?'':'  '+(info||'')))};
const J=x=>JSON.stringify(x),ev=code=>run(c,code);
const gsrc=fs.readFileSync(path.join(ROOT,'game.js'),'utf8').split('\n');
const a0=gsrc.findIndex(l=>l.startsWith('const SAVE_VERSION')),b0=gsrc.findIndex(l=>l.startsWith('function upgrade'));
run(c,'var SAVE=(()=>{'+gsrc.find(l=>l.startsWith('const fresh='))+'\n'+gsrc.slice(a0,b0+1).join('\n')+';return{SAVE_VERSION,FILL_C,FILL_D,FILL_E,upgrade,fresh}})()');
const ALL=['valley','west','river','high','fen','abbey','snow','east'];
const island=(spec,o={})=>{c.__i=[spec,o];return run(c,`(()=>{const[spec,o]=__i;st=Object.assign(SAVE.fresh(),{f:{fox:'free',path:o.path||'dragon',camp:'none',perrin:'serves',bram:'serves'},name:'T',army:900,renown:5,dread:0,started:1,gold:o.gold??100});CAMP.start();
  const own=st.c.own;for(const k in own)if(k!=='valley')delete own[k];const OP={loves:9,accepts:5,fears:5,hates:1};
  for(const k in spec)own[k]={how:k==='valley'?'home':spec[k]==='fears'?'inv':'sway',mood:2};st.c.from=null;st.c.law=o.law||[];Object.assign(st.c.fl,o.fl||{});COURT.start();
  st.d.op={};for(const k in spec)st.d.op[k]=OP[spec[k]];st.d.stn=COURT.stances();st.d.lords=o.lords??5;st.d.people=o.people??5;if(o.plot!=null)st.d.plot=o.plot;st.d.t=o.t||0;st.gold=o.gold??200;st.d.acts=2;
  st.d.wives=Array(o.wives||0).fill('maren');st.d.kids=Array(o.kids||0).fill({name:'Wren',sex:'girl',t:0});st.d.courage=o.courage??3;st.d.fx=o.fx||0;if(o.code)eval(o.code);return 1})()`)};
const mk=(def,over)=>{const o={};ALL.forEach(k=>o[k]=def);return{...o,...over}};
const typeOf=v=>Array.isArray(v)?'array':v===null?'null':typeof v;

// ================= 1. the record: every field, the right type, on every path =================
const SHAPE={v:'number',path:'string',name:'string',title:'string',gold:'number',lords:'number',people:'number',fear:'number',fearState:'string',courage:'number',know:'number',plot:'number',heart:'number',quiet:'number',lands:'object',dest:'array',heirs:'array',wives:'array',nan:'boolean',bram:'boolean',sethra:'boolean',council:'object',works:'array',teacher:'string',teach:'string',feast:'string',hurt:'null|string',prince:'string',wick:'string',gateBoy:'object',gatesPow:'null|string',powerUsed:'array',flags:'object',dragonAlive:'boolean',late:'number'};
const shapeOk=r=>Object.keys(SHAPE).filter(k=>!(k in r)||!SHAPE[k].split('|').includes(typeOf(r[k])));
for(const path of['necromancer','dragon','sorcerer']){island(mk('accepts',{west:'loves',fen:'hates'}),{path,wives:1,kids:1,t:9,fl:{t_free:1}});const r=ev('COURT.carry()');
 check(`record on the ${path} path: every field is there, with the right type`,shapeOk(r).length===0,J(shapeOk(r)));
 check(`...and every land has an opinion, a stance and how it was won`,Object.keys(r.lands).length===8&&Object.values(r.lands).every(l=>typeof l.op==='number'&&typeof l.stance==='string'&&typeof l.how==='string'),J(r.lands).slice(0,200));
 check(`...council seats are null or {id,name,good}`,['steward','marshal','eyes','voice'].every(k=>r.council[k]===null||(r.council[k]&&r.council[k].name&&r.council[k].good>=1)),J(r.council))}
{island(mk('accepts'),{gold:900});check('all the gold comes along: 900 stays 900 (no cap)',ev('COURT.carry().gold')===900);
 island(mk('accepts'),{gold:5000});check('...and 5000 stays 5000',ev('COURT.carry().gold')===5000)}
{island(mk('accepts'),{code:"st.c.own.fen.how='dest';st.c.own.snow.how='dest'"});const r=ev('COURT.carry()');
 check('destroyed lands go in dest and out of lands',J(r.dest.sort())===J(['fen','snow'])&&!r.lands.fen&&!r.lands.snow&&Object.keys(r.lands).length===6,J(r.dest))}
{island(mk('accepts'),{kids:0,wives:0,code:"delete st.f.bram"});const r=ev('COURT.carry()');check('no heir, no wife: heirs and wives are empty; the title has a default',r.heirs.length===0&&r.wives.length===0&&r.title==='The king who kept going',J(r))}
check('a title the ending set is kept',(()=>{island(mk('accepts'),{code:"st.d.title='The people\\'s king'"});return ev('COURT.carry().title')==="The people's king"})());

// ================= 2. heirs and their bond =================
const bond=(fl,visits,extra)=>{island(mk('accepts'),{kids:1,fl,code:`st.d.home.kid=${visits}`+(extra||'')});return ev('COURT.carry().heirs[0].bond')};
check('heir bond: 4 visits is loyal',bond({},4)==='loyal');
check('...2 visits is reckless, 0 visits is bitter',bond({},2)==='reckless'&&bond({},0)==='bitter');
check('...brave (+2) with 1 visit is loyal; kind (+1) with 2 visits is loyal',bond({kidBrave:1},1)==='loyal'&&bond({kidKind:1},2)==='loyal');
check('...hard (-2), saw (-1) and away (-1) pull it down: 4 visits, all three is bitter',bond({kidHard:1,kidSaw:1,famAway:1},4)==='bitter'&&bond({kidHard:1},4)==='reckless');
check('a second child has no visits counted: reckless at best (one brave flag)',(()=>{island(mk('accepts'),{kids:2,fl:{kidBrave:1},code:'st.d.home.kid=9'});const h=ev('COURT.carry().heirs');return h.length===2&&h[0].bond==='loyal'&&h[1].bond==='reckless'})());
check('Wick as heir: loyal if visited, reckless if never visited; kind is "wick"',(()=>{island(mk('accepts'),{fl:{wickHeir:1},code:'st.d.home.wick=2'});const a=ev('COURT.carry().heirs');island(mk('accepts'),{fl:{wickHeir:1}});const b=ev('COURT.carry().heirs');return a[0].kind==='wick'&&a[0].bond==='loyal'&&b[0].bond==='reckless'&&ev('COURT.carry().wick')==='heir'})());
check('a child and Wick together are two heirs',(()=>{island(mk('accepts'),{kids:1,fl:{wickHeir:1}});return ev('COURT.carry().heirs.length')===2})());
check('Wick visits are counted in the family menu (source check)',/home\.wick=\(d\.home\.wick\|\|0\)\+1/.test(fs.readFileSync(path.join(ROOT,'court.js'),'utf8')));

// ================= 3. fifteen years: the council ages =================
{island(mk('accepts'),{code:"st.d.seats={marshal:'crane3',voice:'hessa3',steward:'hob',eyes:'flint'}"});const r=ev('COURT.carry().council'),g=ev("[seat3('marshal').good,seat3('voice').good,seat3('steward').good,seat3('eyes').good]");
 check('Lord Crane is replaced by Sergeant Holt, one step worse (never below 1)',r.marshal.id==='holt'&&r.marshal.good===Math.max(1,g[0]-1),J(r.marshal));
 check('Dame Hessa is replaced by her granddaughter Bet, one step worse',r.voice.id==='bet'&&r.voice.good===Math.max(1,g[1]-1),J(r.voice));
 check('everybody else stays as they were',r.steward.id==='hob'&&r.steward.good===g[2]&&r.eyes.id==='flint'&&r.eyes.good===g[3],J(r))}
{island(mk('accepts'),{code:"st.d.seats={marshal:'dace'}"});const r=ev('COURT.carry().council');check('an empty seat stays empty (null)',r.steward===null&&r.voice===null&&r.eyes===null&&r.marshal.id==='dace')}

// ================= 4. the teacher, the prince, Wick, Nan =================
{const exp={necromancer:{t_free:'friend',t_bound:'chained',t_dead:'gone'},dragon:{t_free:'friend',t_bound:'friend',t_dead:'chained'},sorcerer:{t_free:'friend',t_bound:'chained',t_dead:'gone'}};let bad=[];
 for(const p in exp)for(const f in exp[p]){island(mk('accepts'),{path:p,fl:{[f]:1}});const r=ev('COURT.carry()');if(r.teach!==exp[p][f])bad.push([p,f,r.teach])}
 check('what the teacher can do now: all nine path and fate combinations',bad.length===0,J(bad));
 island(mk('accepts'),{path:'necromancer'});check('no teacher flag at all: "bound", and the teacher can still be chained',ev('COURT.carry().teacher')==='bound')}
for(const[f,w]of[['lucFriend','friend'],['lucTrial','trial'],['lucDead','dead'],['lucCold','cold'],['lucWarm','warm']]){island(mk('accepts'),{fl:{[f]:1}});if(ev('COURT.carry().prince')!==w)check('prince '+f,false)}
check('prince: five flags map to five words, none is "none"',(()=>{island(mk('accepts'));return ev('COURT.carry().prince')==='none'})());
check('Wick: gone, friend, none',(()=>{const g=f=>{island(mk('accepts'),{fl:f});return ev('COURT.carry().wick')};return g({wickGone:1})==='gone'&&g({wickFriend:1})==='friend'&&g({})==='none'})());
check('Nan is there at the end only if she is in the kitchen; Bram only if he serves and is not gone',(()=>{island(mk('accepts'),{fl:{nanLives:1}});const a=ev('COURT.carry().nan');island(mk('accepts'),{fl:{nanLives:1,nanRest:1}});const b=ev('COURT.carry().nan');island(mk('accepts'),{fl:{bramGone:1}});const g=ev('COURT.carry().bram');island(mk('accepts'));return a===true&&b===false&&g===false&&ev('COURT.carry().bram')===true})());
check('Sethra: dragon path with the egg only',(()=>{island(mk('accepts'),{path:'dragon',fl:{egg:1}});const a=ev('COURT.carry().sethra');island(mk('accepts'),{path:'necromancer',fl:{egg:1}});return a===true&&ev('COURT.carry().sethra')===false})());
check('the saved flags are a copy: nothing in them is an object',(()=>{island(mk('accepts'),{fl:{kidBrave:1,k_home:1,egg:1}});const f=ev('COURT.carry().flags');return f.kidBrave===1&&f.k_home===1&&f.egg===1&&Object.values(f).every(v=>v===1)})());
check('the record is plain data: it survives a round trip through JSON',(()=>{island(mk('accepts',{west:'hates'}),{kids:1,wives:1,fl:{wickGone:1}});const r=ev('COURT.carry()');return J(JSON.parse(J(r)))===J(r)})());

// ================= 5. saves =================
check('SAVE_VERSION is 7, FILL_E exists, fresh() has e:null',ev('SAVE.SAVE_VERSION')===7&&ev('typeof SAVE.FILL_E()')==='object'&&ev('SAVE.fresh().e')===null);
check('FILL_D gets rumors, gb, gk, carry',ev("(()=>{const d=SAVE.FILL_D();return Array.isArray(d.rumors)&&d.gb===null&&d.gk===null&&d.carry===null})()"));
{c.__s=J({node:'court',started:1,v:6,f:{path:'dragon'},c:{t:12,own:{valley:{how:'home',mood:2},west:{how:'sway',mood:3}},law:[],fl:{}},d:{t:3,lords:4,people:4,seats:{}},art:{}});
 const r=ev(`(()=>{const s=SAVE.upgrade(JSON.parse(__s));return{v:s.v,e:s.e,rumors:s.d.rumors,gb:s.d.gb,carry:s.d.carry}})()`);
 check('a version 6 save loads: version 7, e null, rumors empty, no gb or carry yet',r.v===7&&r.e===null&&Array.isArray(r.rumors)&&r.rumors.length===0&&r.gb===null&&r.carry===null,J(r))}
{c.__s=J({node:'court',started:1,v:7,f:{path:'dragon'},c:null,d:null,e:{from:{x:1}},art:{}});const r=ev(`(()=>{const s=SAVE.upgrade(JSON.parse(__s));return s.e})()`);
 check('chapter four state, when there is some, is filled in and kept',r&&r.from&&r.from.x===1&&r.t===0&&'pend' in r,J(r))}
check('an old chapter-one save (no c, d or e) still upgrades',(()=>{c.__s=J({node:'supper',started:1,v:3,f:{},art:{}});return ev('(()=>{const s=SAVE.upgrade(JSON.parse(__s));return s.v===7&&s.c===null&&s.d===null&&s.e===null})()')})());
check('the real chapter-three fixture loads, and a record can be made from it',(()=>{const f=path.join(ROOT,'tests','saves','ch3.json');if(!fs.existsSync(f))return true;c.__s=fs.readFileSync(f,'utf8');return ev(`(()=>{const s=SAVE.upgrade(JSON.parse(__s));if(!s.d)return true;st=s;return COURT.carry().path===s.f.path})()`)})());
check('a chapter-three save that was finished before this change gets a record, marked late',(()=>{island(mk('accepts'),{kids:1,code:"st.node='dend';st.d.done=1;st.d.carry=null"});ev('COURT.resume()');return ev('st.d.carry&&st.d.carry.late')===1&&shapeOk(ev('st.d.carry')).length===0})());
check('a record already frozen is not worked out again on a reload',(()=>{island(mk('accepts'),{code:"st.node='dend';st.d.done=1;st.d.carry={marker:1,late:0}"});ev('COURT.resume()');return ev('st.d.carry.marker')===1&&ev('st.d.carry.late')===0})());
check('the storage key is unchanged',/nothing-to-lose-ch1/.test(fs.readFileSync(path.join(ROOT,'game.js'),'utf8')));

// ================= 6. the two rumors =================
const rumors=(path,o)=>{island(mk('accepts',{fen:'hates'}),{path,t:0,...o});const out=[];for(let i=0;i<9;i++){const t0=ev('st.d.t');const rep=ev('COURT.tick()');out.push([t0+1,rep.filter(x=>ev('st.d.rumors').includes(x))])}return{out,list:ev('st.d.rumors')}};
for(const path of['necromancer','dragon','sorcerer']){const r=rumors(path);const at=r.out.filter(x=>x[1].length).map(x=>x[0]);
 check(`${path}: rumors in half-year 4 and 7, one each, in the report and in Your court`,J(at)==='[4,7]'&&r.list.length===2,J(r.out));
 const [a,b]=r.list,want={necromancer:[/isles/,/snow line/],dragon:[/old temple/,/isles/],sorcerer:[/old temple/,/snow line/]}[path],not={necromancer:/old temple/,dragon:/snow line/,sorcerer:/isles/}[path];
 check(`${path}: rumor one names the two rival powers and not the teacher's`,want.every(x=>x.test(a))&&!not.test(a),a);
 check(`${path}: rumor two says only what is true as things stand, and never "It wasn't who"`,/If anybody rises, they say, it'll be Sallow Fen/.test(b)&&!/wasn't who/.test(b),b)}
{const r=rumors('dragon',{code:"st.d.gb=null"});check('rumor two does not name the boy at the gate if that scene has not played',!/boy that you'll remember/.test(r.list[1])&&!/Wick|across the sea/.test(r.list[1]),r.list[1]);
 const r2=rumors('dragon',{code:"st.d.gb={k:'east',how:'bread'}"});check('...and does once it has',/boy that you'll remember, from Eastmarch/.test(r2.list[1]),r2.list[1]);
 const r3=rumors('dragon',{fl:{wickGone:1}});check('...Wick is named only if he was sent away',/across the sea/.test(r3.list[1]),r3.list[1]);
 const r4=rumors('dragon',{code:"st.d.gk='west';st.c.own.west.how='sway'"});check('...Aron only if a gate was forced with power',/watched your riders from the wall at Westfold/.test(r4.list[1]),r4.list[1]);
 const r5=rumors('dragon',{fl:{wickHeir:1}});check('...a heir called Wick is not a rumor',!/across the sea/.test(r5.list[1]),r5.list[1]);
 island(mk('loves'),{path:'dragon'});for(let i=0;i<7;i++)ev('COURT.tick()');check('every land loves him: nobody has a land to rise from, and the rumor says so',/on your side/.test(ev('st.d.rumors[1]')),ev('st.d.rumors[1]'))}
check('rumors are not repeated, and a save that skips ahead gets them one at a time',(()=>{island(mk('accepts'),{t:7});ev('COURT.tick()');const a=ev('st.d.rumors.length');ev('COURT.tick()');const b=ev('st.d.rumors.length');ev('COURT.tick()');return a===1&&b===2&&ev('st.d.rumors.length')===2})());

// ================= 7. the boy at the gate =================
const kinds=(o)=>{island(mk('accepts',{west:'hates',fen:'fears'}),{path:'dragon',t:0,...o});ev('st.d.when={maren:0};st.d.t=0;st.d.seen=[]');let at=null;const log=[];for(let t=1;t<=9;t++){ev('COURT.pass()');const q=ev('st.d.pend.q.filter(e=>e.k==="fix").map(e=>e.id)');log.push(q);if(q.includes('gateboy')&&at==null)at=t;ev('st.d.pend.q.filter(e=>e.k==="fix").forEach(e=>st.d.seen.push(e.id));st.d.pend=null')}return{at,log}};
for(const[label,o]of[['a wife and a child, Nan alive',{wives:1,kids:0,fl:{nanLives:1}}],['no wife',{wives:0,fl:{}}],['two wives, a cold prince, Nan alive',{wives:2,fl:{nanLives:1,lucCold:1}}],['a wife on the necromancer path',{path:'necromancer',wives:1,fl:{nanLives:1,firstWon:'west'}}],['a sorcerer with nothing else',{path:'sorcerer',wives:0,fl:{nanLives:1}}]]){
 const r=kinds(o);check(`the boy at the gate plays by half-year 8 (${label}): half-year ${r.at}`,r.at!=null&&r.at>=6&&r.at<=8,J(r.log))}
{island(mk('accepts',{west:'hates',fen:'fears'}),{path:'dragon',wives:1,kids:1,fl:{nanLives:1}});ev("globalThis.__W=FIX3.map(f=>f.when);FIX3.forEach(f=>{if(f.id!=='eve')f.when=()=>true})");ev('st.d.when={maren:0};st.d.t=0;st.d.seen=[]');let at=null;const log=[];for(let t=1;t<=9;t++){ev('COURT.pass()');const q=ev('st.d.pend.q.filter(e=>e.k==="fix").map(e=>e.id)');log.push(q);if(q.includes('gateboy')&&at==null)at=t;ev('st.d.pend.q.filter(e=>e.k==="fix").forEach(e=>st.d.seen.push(e.id));st.d.pend=null')}
 check(`the worst case (every fixed scene due at its half-year, whatever the state) still plays the boy by half-year 8: half-year ${at}`,at!=null&&at<=8,J(log));if(process.argv.includes('--report'))console.log(J(log));ev('FIX3.forEach((f,i)=>{f.when=__W[i]})')}
{const r=kinds({wives:1,fl:{nanLives:1}});check('...and still at most one big fixed scene a half-year (the last may have two)',r.log.slice(0,8).every(q=>q.length<=1)&&r.log[8].length<=2,J(r.log))}
{island(mk('accepts',{fen:'hates',west:'fears'}),{path:'dragon',t:5});const x=ev("(()=>{const f=FIX3.find(f=>f.id==='gateboy');const ch=f.ch();return{say:f.say(),ch:ch.map(h=>({t:h.t,fx:h.fx,need:h.need?h.need():true})),k:gbLand(),when:f.when(),art:f.art,scene:f.scene}})()");
 check('the boy comes from the land that likes him least, never from his own valley',x.k==='fen'&&/Sallow Fen/.test(x.say[1]),x.say[1]);
 check('the scene has room: at least 8 short screens, none longer than 330 characters',x.say.length>=8&&x.say.every(s=>s.length<=330),J(x.say.map(s=>s.length)));
 check('...three choices: open the gate, send bread, "It\'s the lord\'s gate"',x.ch.length===3&&/open the lord's gate/.test(x.ch[0].t)&&/bread and a letter/.test(x.ch[1].t)&&/lord's gate/.test(x.ch[2].t),J(x.ch.map(h=>h.t)));
 check('...the effects are the plan\'s: lords -1/people +1/land +1; gold -20/people +1; lords +1/people -1/land -1',J(x.ch[0].fx)==='{"lords":-1,"people":1,"land":{"fen":1}}'&&J(x.ch[1].fx)==='{"gold":-20,"people":1}'&&J(x.ch[2].fx)==='{"lords":1,"people":-1,"land":{"fen":-1}}',J(x.ch.map(h=>h.fx)));
 check('...the boy uses the existing child picture',x.art.v==='child'&&x.scene==='palace');
 for(const[i,how]of[[0,'open'],[1,'bread'],[2,'shut']]){ev(`FIX3.find(f=>f.id==='gateboy').ch()[${i}].set()`);const gb=ev('st.d.gb');if(!(gb.how===how&&gb.k==='fen'))check('choice '+how+' records the land and how',false,J(gb))}
 check('...each choice records {k, how} in d.gb, and the record carries it',(()=>{ev("FIX3.find(f=>f.id==='gateboy').ch()[0].set()");const g=ev('COURT.carry().gateBoy');return g.k==='fen'&&g.how==='open'&&g.played===1})());
 island(mk('accepts',{fen:'hates'}),{});check('with no scene played, the record says "shut" in the lowest far land, and not played',(()=>{const g=ev('COURT.carry().gateBoy');return g.how==='shut'&&g.k==='fen'&&g.played===0})());
 island({valley:'hates'},{});check('only the valley left: the scene does not play (nobody else shut a gate), and the record is still whole',ev("FIX3.find(f=>f.id==='gateboy').when()")===false&&shapeOk(ev('COURT.carry()')).length===0)}
check('gold 10 greys out the bread choice, 20 or more allows it',(()=>{island(mk('accepts',{fen:'hates'}),{gold:10});const a=ev("FIX3.find(f=>f.id==='gateboy').ch()[1].need()");ev('st.gold=20');return a===false&&ev("FIX3.find(f=>f.id==='gateboy').ch()[1].need()")===true})());
check('the closed-gates scene records which land it was (d.gk)',(()=>{island(mk('accepts',{fen:'hates'}),{});ev("COURT.SC4.gates().ch()[0].set()");return ev('st.d.gk')==='fen'})());

// ================= 8. Your court and the end page =================
{island(mk('accepts',{west:'loves',fen:'hates'}),{kids:1,wives:1,t:4,code:"st.d.rumors=['x']"});let sh=null;ev('G.sheet=(t,g)=>{globalThis.__sh=[t,g]}');ev('COURT.sheet()');sh=ev('__sh');const names=sh[1].map(g=>g[0]);
 check('Your court shows "What people are saying" and "What this will mean later" once there is a rumor',names.includes('What people are saying')&&names.includes('What this will mean later'),J(names));
 island(mk('accepts'),{t:2});ev('COURT.sheet()');check('...and neither before then',!ev('__sh')[1].some(g=>/What people are saying|What this will mean later/.test(g[0])));
 const L=ev('COURT.later()');check('"what this will mean later": nine rows, one short line each (under 90 characters)',L.length===9&&L.every(r=>r[1].length<=90&&r[1].length>8),J(L.map(r=>r[1].length)));
 check('...it only promises what chapter four builds: no mention of marriage, of a clock, or of anything else',!/marr|clock|month|day /i.test(L.map(r=>r[1]).join(' ')),J(L));
 island(mk('accepts',{west:'loves',fen:'hates'}),{kids:1,wives:1,t:9,code:"st.d.carry=null"});ev('COURT.takeSheet()');const t=ev('__sh');const rows=t[1].find(g=>g[0]==="Who's coming")[1];
 check('"What you\'re taking with you" lists who is coming: both champions by name, one power each',rows.length===4&&rows[0][0]&&rows[2][0]&&rows[0][0]!==rows[2][0]&&/taken him up/.test(rows[1][1]+rows[3][1]),J(rows));
 check('...with gold, the lords, the people, fear, the teacher, the family and the council',['Gold','The lords','The people','Your fear','Your teacher'].every(k=>t[1][0][1].some(r=>r[0]===k))&&t[1].some(g=>g[0]==='Your family')&&t[1].some(g=>g[0]==='Your council'));
 island(mk('accepts'),{kids:0,wives:0,t:9,code:"st.d.carry=null"});ev('COURT.takeSheet()');check('with no heir the page says so, and does not break',ev('__sh')[1].find(g=>g[0]==='Your family')[1].some(r=>/no heir/.test(r[1])))}
check('NEXT3 promises chapter four, says it is being written, and does not promise a child at the gate',(()=>{island(mk('accepts'),{kids:0});const n=ev('NEXT3()');return /Chapter four: fifteen years later/.test(n)&&/being written/.test(n)&&!/child at the gate/.test(n)})());
check('the end page buttons all lead somewhere (source check: no empty go)',(()=>{const s=fs.readFileSync(path.join(ROOT,'court.js'),'utf8'),m=s.match(/function ending\(\)[^\n]*\n[^\n]*/)[0];return/takeSheet/.test(m)&&!/go:\(\)=>\{\}/.test(m)&&!/go:undefined/.test(m)})());

if(fails){console.log(fails+' carry check(s) FAILED');process.exit(1)}
if(!quiet)console.log('all carry checks passed');
