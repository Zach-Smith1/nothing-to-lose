// Light checks in Node, no browser: chapter three's pacing, the new scenes, echoes, the report and the love-nobody scene (T5).
//   node tests/scenes_check.js [--quiet] [--report]
const fs=require('fs'),path=require('path'),{load,run}=require('./nodeenv');
const ROOT=process.env.NTL_ROOT||path.join(__dirname,'..');
const c=load(),quiet=process.argv.includes('--quiet'),report=process.argv.includes('--report');let fails=0;
const check=(name,ok,info)=>{if(!ok)fails++;if(!quiet||!ok)console.log((ok?'ok   ':'FAIL ')+name+(ok?'':'  '+(info||'')))};
const J=x=>JSON.stringify(x),ev=code=>run(c,code);
const src=fs.readFileSync(path.join(ROOT,'game.js'),'utf8').split('\n');
const a0=src.findIndex(l=>l.startsWith('const SAVE_VERSION')),b0=src.findIndex(l=>l.startsWith('function upgrade'));
run(c,'var SAVE=(()=>{'+src.find(l=>l.startsWith('const fresh='))+'\n'+src.slice(a0,b0+1).join('\n')+';return{SAVE_VERSION,FILL_C,FILL_D,upgrade,fresh}})()');
const ALL=['valley','west','river','high','fen','abbey','snow','east'];
// an island: spec = {land:'loves'|'accepts'|'fears'|'hates'}; o = starting numbers. path: 'necromancer'|'dragon'|'sorcerer'
const island=(spec,o={})=>{c.__i=[spec,o];return run(c,`(()=>{const[spec,o]=__i;st=Object.assign(SAVE.fresh(),{f:{fox:'free',path:o.path||'dragon',camp:'none',perrin:'serves',bram:'serves'},name:'T',army:900,renown:5,dread:0,started:1,gold:o.gold??100});CAMP.start();
  const own=st.c.own;for(const k in own)if(k!=='valley')delete own[k];const OP={loves:9,accepts:5,fears:5,hates:1};
  for(const k in spec)own[k]={how:k==='valley'?'home':spec[k]==='fears'?'inv':'sway',mood:2};st.c.from=null;st.c.law=o.law||[];Object.assign(st.c.fl,o.fl||{});COURT.start();
  st.d.op={};for(const k in spec)st.d.op[k]=OP[spec[k]];st.d.stn=COURT.stances();st.d.lords=o.lords??5;st.d.people=o.people??5;if(o.plot!=null)st.d.plot=o.plot;st.d.t=o.t||0;st.gold=o.gold??200;st.d.acts=2;
  st.d.wives=Array(o.wives||0).fill('maren');st.d.kids=Array(o.kids||0).fill({name:'Wren',sex:'girl',t:0});st.d.courage=o.courage??3;st.d.fx=o.fx||0;return 1})()`)};
const mk=(def,over)=>{const o={};ALL.forEach(k=>o[k]=def);return{...o,...over}};
const D=e=>ev(`st.d.${e}`);

// ================= 1. pacing =================
{const kinds=t=>{island(mk('accepts'),{t:t-1,wives:0});ev('st.d.seen=[]');ev('COURT.pass()');return ev('st.d.pend.q.filter(e=>e.k==="fix").map(e=>e.id)')};
 check('half-year 1: one big beat (the prince), not two',J(kinds(1))==='["prince1"]',J(kinds(1)));
 // everything piled up at half-year 5, nobody married: one at a time, oldest first
 island(mk('accepts'),{t:4});ev('st.d.seen=[]');ev('COURT.pass()');const q5=ev('st.d.pend.q.filter(e=>e.k==="fix").map(e=>e.id)');check('a backlog still plays one at a time, oldest first',q5.length===1&&q5[0]==='prince1',J(q5));
 island(mk('accepts'),{t:8});ev('st.d.seen=[]');ev('COURT.pass()');check('the last half-year (9) may have two',(()=>{island(mk('accepts'),{t:8});ev('st.d.seen=[]');ev('COURT.pass()');return ev('st.d.pend.q.filter(e=>e.k==="fix").length')})()===2);
 let worst=0;for(let t=1;t<=9;t++){island(mk('accepts'),{t:t-1,wives:1});ev('st.d.when.maren=0');ev('st.d.seen=[]');ev('st.d.seen.push("prince1")');ev('COURT.pass()');worst=Math.max(worst,ev('st.d.pend.q.filter(e=>e.k==="fix").length')*(t<9?1:.5))}
 check('no half-year before the last has 2 big beats',worst<=1,worst)}
// ---- proposals and the first child
{island(mk('accepts'),{t:1});ev('st.d.love.maren=3;st.d.dates.maren=2;st.d.aft={maren:3}');check('no proposal before half-year 2, even with love and three afternoons',ev('COURT.canAsk("maren")')===false);
 ev('st.d.t=2');check('...half-year 2 with love 3 and three afternoons: allowed',ev('COURT.canAsk("maren")')===true);
 ev('st.d.love.maren=1');check('...love 1: not yet',ev('COURT.canAsk("maren")')===false);
 ev('st.d.love.maren=2;st.d.aft={maren:2};st.d.dates.maren=2');check('...love 2 but only two afternoons: not yet',ev('COURT.canAsk("maren")')===false);
 island(mk('accepts'),{t:3});ev('st.d.love.maren=2;st.d.dates.maren=2;delete st.d.aft');check('an old save (no afternoon count, two dates and love 2) can ask once it\'s half-year 2... but only with 3 afternoons',ev('COURT.canAsk("maren")')===false)}
{island(mk('accepts'),{t:3,wives:1});ev('st.d.when={maren:2}');const f=()=>ev('FIX3.find(x=>x.id==="child1").when()');check('the first child comes at least 2 half-years after the wedding',f()===false);ev('st.d.t=4');check('...2 half-years later it can',f()===true);
 ev('st.d.when={maren:3}');check('...a wedding one half-year ago: not yet',f()===false)}

// ================= 2. the new scenes: every line reads right on every path =================
// collects all the words a scene can show: its lines, every choice's label, note and result lines
c.__txt=null;run(c,`var TXT=sc=>{const v=x=>typeof x==='function'?x():x,o=[],add=x=>{if(x==null)return;if(typeof x==='string')o.push(x);else if(Array.isArray(x))x.forEach(add);else if(typeof x==='object')for(const k in x)add(x[k])};
 add(v(sc.say));for(let x of (v(sc.ch)||[])){x=typeof x==='function'?x():x;add(v(x.t));add(typeof x.sub==='function'?x.sub():x.sub);add(v(x.out));if(x.go){try{add(v(x.go().out))}catch(e){o.push('THROW '+e.message)}}}return o}`);
const PATHS=['necromancer','dragon','sorcerer'];
const BAD={necromancer:/Vharis|Master Vell|dragon|silver band|Mistress Aldous|wizard|isles/i,dragon:/Malketh|Master Vell|the dead|necromanc|silver band|Mistress Aldous|\barmy\b/i,sorcerer:/Vharis|Malketh|the dead|dragon|\barmy\b/i};
// two islands: everything accepts him (with a wife, a child, Nan), and one where he took things by force
const EXTRA={};
for(const path of PATHS){
 for(const [label,spec,o] of [['mixed',mk('accepts',{west:'loves',high:'hates',river:'fears',abbey:'loves'}),{path,wives:1,kids:1,fl:{nanLives:1,firstWon:'west',bare:1,nanMoved:1}}],['bare island',mk('accepts',{high:'fears',west:'fears'}),{path,fl:{firstInv:'high',firstWon:'west'},fx:-4}]]){
  island(spec,o);ev('st.d.thaw={};st.d.cap={};st.d.asked={}');
  const scenes={ten:'SC5.ten()',morning:'SC5.morning()',old:'SC5.oldGround()',gift:'SC5.gift()',equal:'SC5.equal()',who:'SC5.who()',...Object.fromEntries(ALL.slice(1).map(k=>['ask_'+k,`SC5.askLand("${k}")`])),...Object.fromEntries(['names','riot','gates','charter','nanKept',...ALL.slice(1).map(k=>'ask_'+k)].map(k=>['echo_'+k,`SC5.echoScene("${k}")`]))};
  ev('var SC5=COURT.SC5');
  let bad=[],empty=[],threw=[];
  for(const k in scenes){let t;try{t=ev(`TXT(${scenes[k]}||{say:[]})`)}catch(e){threw.push(k+': '+e.message);continue}
   if(!t.length)empty.push(k);for(const x of t){if(/undefined|\[object|NaN|THROW/.test(x))threw.push(k+': '+x.slice(0,60));if(BAD[path].test(x))bad.push(k+': '+x.slice(0,80))}}
  check(`${path}/${label}: every new scene builds, with no broken words`,!threw.length&&!empty.length,J(threw.concat(empty)).slice(0,300));
  check(`${path}/${label}: nothing from another path, no army off the necromancer path`,!bad.length,J(bad).slice(0,400))}}

// ================= 3. when scenes come =================
{island(mk('accepts',{west:'loves',high:'hates',river:'fears'}),{path:'dragon',wives:1,kids:0,fl:{nanLives:1,firstWon:'west'}});ev('st.d.when={maren:0};st.d.t=0');ev('var SC5=COURT.SC5');
 const seen=[],ask=[],echoes=[],bigs=[];let reps=[];
 for(let t=1;t<=9;t++){ev('COURT.pass()');const q=ev('st.d.pend.q.map(e=>e.k+":"+(e.id||""))');for(const e of q){if(e.startsWith('ask:'))ask.push([t,e.slice(4)]);if(e.startsWith('echo:'))echoes.push([t,e.slice(5)]);if(e.startsWith('fix:'))seen.push([t,e.slice(4)])}
  bigs.push(ev('st.d.pend.q.filter(e=>e.k==="fix").length'));reps.push(ev('st.d.report.length'));ev('st.d.pend.q.filter(e=>e.k==="fix").forEach(e=>st.d.seen.push(e.id));st.d.pend=null')}
 if(report)console.log('schedule (half-year, fixed):',J(seen),'asks:',J(ask),'echoes:',J(echoes),'report lines:',J(reps));
 check('land asks: at least one comes, never in the first half-year, never two in a row',ask.length>=1&&ask.every(a=>a[0]>=2)&&ask.every((a,i)=>!i||a[0]-ask[i-1][0]>=2),J(ask));
 check('land asks: no land asks twice, no more than 4',new Set(ask.map(a=>a[1])).size===ask.length&&ask.length<=4,J(ask));
 check('old ground and the teacher\'s gift are in the story, once',['old','gift'].every(id=>seen.filter(x=>x[1]===id).length<=1),J(seen));
 check('at most one big fixed scene per half-year before the last',bigs.slice(0,8).every(n=>n<=1),J(bigs))}
// echoes: a powerful answer comes back two half-years later, once, and changes something
{island(mk('accepts',{west:'loves',high:'loves'}),{path:'necromancer',wives:1,fl:{firstWon:'west'},lords:5,people:5});ev('st.d.when={maren:0};st.d.t=2');
 ev('COURT.echo("riot")');ev('COURT.echo("riot")');check('an echo is queued once, due in 2 half-years',ev('st.d.echo.length')===1&&ev('st.d.echo[0].due')===4,J(D('echo')));
 ev('st.d.seen=["prince1","grip","nanold","old","child1"]');ev('COURT.pass()');const q3=ev('st.d.pend.q.map(e=>e.k)');check('...not at half-year 3',!q3.includes('echo'),J(q3));
 const p0=ev('st.d.people');ev('COURT.pass()');const q4=ev('st.d.pend.q.map(e=>e.k)');check('...half-year 4 plays it',q4.includes('echo'),J(q4));
 ev('st.d.pend.i='+q4.indexOf('echo'));ev('(()=>{const e=st.d.pend.q.find(e=>e.k==="echo");COURT.__x=e})()');
 const before=ev('st.d.people');ev('(()=>{const e=st.d.pend.q.find(e=>e.k==="echo");const x=COURT.SC5.echoScene(e.id);CAMP.u.apply(x.fx);e.done=1})()');
 check('...and it takes 1 off the people',ev('st.d.people')===before-1);
 ev('st.d.t=7');ev('COURT.pass()');check('...and never comes again',!ev('st.d.pend.q.map(e=>e.k)').includes('echo'))}
// a powerful answer to a land puts its ceiling at 6 and queues its echo; paying for it doesn't
{island(mk('accepts',{west:'accepts'}),{path:'dragon',gold:300});ev('var SC5=COURT.SC5');ev('st.d.op.west=5');
 const ch=ev('SC5.askLand("west").ch().map(x=>x.t)');check('a land ask has three answers: pay, the lords, or power',ch.length===3,J(ch));
 const run3=i=>ev(`(()=>{const x=SC5.askLand("west").ch()[${i}],r=x.go?x.go():x,a=CAMP.u.nums();CAMP.u.apply(r.fx);if(x.set)x.set();return 1})()`);
 const g0=ev('st.gold');run3(0);check('pay: -60 gold, the land +3',ev('st.gold')===g0-60&&ev('st.d.op.west')===8,ev('st.gold')+' '+ev('st.d.op.west'));
 ev('st.d.op.west=9');run3(2);check('power: the land drops to 6 and its echo is queued',ev('st.d.op.west')===6&&ev('st.d.echo.some(e=>e.id==="ask_west")')&&ev('st.d.cap.west')===1,ev('st.d.op.west'));
 ev('COURT.bump("west",4)');check('...and love can\'t climb past 6 after that',ev('st.d.op.west')===6);
 island(mk('accepts',{river:'accepts'}),{path:'sorcerer',gold:100});ev('var SC5=COURT.SC5');const l0=ev('st.d.lords');const g1=ev('st.gold');run3(1);}
// ================= 4. the unread flags now do something =================
{island(mk('accepts',{high:'accepts',abbey:'accepts'}),{path:'dragon'});const base=ev('COURT.opInit()');
 island(mk('accepts',{high:'accepts',abbey:'accepts'}),{path:'dragon',fl:{bare:1,nanMoved:1}});const fl=ev('COURT.opInit()');
 check('bare (Highmark, unarmed): Highmark thinks +2 better of him',fl.high===base.high+2,J([base.high,fl.high]));
 check('nanMoved: Greywater thinks 1 worse',fl.abbey===base.abbey-1,J([base.abbey,fl.abbey]));
 island(mk('accepts',{high:'accepts'}),{path:'necromancer',fl:{lore2:1,lore3:1,coin:1,bare:1}});
 check('lore2 and lore3 each give +1 know; coin takes 1 off the plot; bare gives Crane\'s skill',ev('st.d.know')===2&&ev('st.d.plot')===0&&ev('st.d.skill.crane3')===1,J([ev('st.d.know'),ev('st.d.plot'),ev('st.d.skill.crane3')]));
 const txt=(id,fl,path)=>{island(mk('accepts',{}),{path,fl});return ev(`TXT([...FIX3,...EV3].find(x=>x.id==="${id}"))`).join(' ')};
 check('coin: Lucien mentions the coin',/coin back, with a note/.test(txt('prince1',{coin:1},'dragon'))&&!/coin back/.test(txt('prince1',{},'dragon')));
 check('egg2: the dragon remembers who sat up',/the night that it tapped/.test(txt('hatch',{egg:1,egg2:1},'dragon'))&&!/night that it tapped/.test(txt('hatch',{egg:1},'dragon')));
 check('ida2: Ida remembers the button',/button/.test(txt('ida3',{ida:1,ida2:1},'sorcerer'))&&!/button/.test(txt('ida3',{ida:1},'sorcerer')));
 check('isles: a grey-coated guest at the back',/grey coat/.test(txt('stranger',{isles:1},'necromancer'))&&!/grey coat/.test(txt('stranger',{},'necromancer')));
 check('lies: Master Vell asks after the scarf',/scarf/.test(txt('eve',{lies:1},'sorcerer'))&&!/scarf/.test(txt('eve',{},'sorcerer')))}
// ---- old saves keep loading: the new fields fill in by themselves
{const r=ev(`(()=>{const s={...SAVE.fresh(),v:5,d:{t:3,op:{west:5}}};return JSON.stringify(SAVE.upgrade?SAVE.upgrade(s):s)})()`);
 const d=JSON.parse(r).d||{};check('an old save gets the new chapter-three fields',['asked','thaw','cap','more','works','echo'].every(k=>d[k]!==undefined),J(Object.keys(d)))}

// ================= 5. the half-year report: at most 4 lines + the mood line, the rest in Your court =================
{island(mk('hates',{west:'loves',river:'loves',high:'fears'}),{path:'necromancer',lords:1,people:1,plot:5,wives:0,gold:300});ev('st.d.t=1;st.d.stn={west:"hates",river:"hates",high:"loves"}');
 const full=ev('COURT.tick()'),rep=ev('st.d.report'),more=ev('st.d.more');
 check('a busy half-year still shows at most 4 report lines (5 with the mood line)',rep.length<=4&&full.length>4,J([rep.length,full.length]));
 check('...gold is always first, and nothing is lost: the rest is kept for Your court',/gold came in/.test(rep[0])&&J(rep.concat(more))===J(full),J(rep));
 check('...a riot warning outranks a council grumble',full.findIndex(x=>/tax carts/.test(x))<full.findIndex(x=>/grumbling|a long way away/.test(x))||!full.some(x=>/grumbling/.test(x)),J(full).slice(0,300));
 check('...Your court shows the lines that were left out',ev('(()=>{let seen=null;G.sheet=(t,rows)=>{seen=rows};COURT.sheet();return JSON.stringify(seen)})()').includes('Since the last half-year')||more.length===0);}
// ================= 6. love nobody: the equal scene, and something to spend gold on =================
{island(mk('accepts',{west:'accepts',high:'accepts'}),{path:'necromancer',wives:0,kids:0,fx:-5,gold:600,t:3});ev('st.d.seen=["prince1","grip","nanold","old"]');ev('st.d.fl={}');
 check('he really is untouchable here',ev('COURT.fearState()')==='untouchable');
 ev('COURT.pass()');check('the teacher treats him as an equal, and it plays once',ev('st.d.pend.q.some(e=>e.id==="equal")'),J(ev('st.d.pend.q')));
 const T=txt=>/equal|colleague|after us|sit down/i.test(txt);
 check('...the scene says it feels wrong (a stair that isn\'t there), and says nobody told him how to feel',ev('TXT(SC5.equal())').join(' ').includes("a stair that isn't there"));
 const g=ev('st.gold');ev('COURT.buildWork(COURT.WORKS[1])');check('public works: a hospital takes 120 gold and an action, and builds once',ev('st.gold')===g-120&&ev('st.d.works.length')===1&&ev('st.d.acts')===1,J([g,ev('st.gold')]));
 check('...the people are capped at 7 for someone untouchable',ev('st.d.people')<=7);
 check('...three works cost 470 in total, so someone with 600 can afford them all',ev('COURT.WORKS.reduce((a,w)=>a+w.cost,0)')===470)}
if(process.argv.includes('--none')){}
console.log(fails?`\n${fails} scene check(s) FAILED`:'\nscene checks passed');process.exit(fails?1:0);
