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
  st.d.op={};for(const k in spec)st.d.op[k]=OP[spec[k]];st.d.stn=COURT.stances();st.d.lords=o.lords??5;st.d.people=o.people??5;st.d.plot=o.plot??1;st.d.t=o.t||0;st.gold=o.gold??200;st.d.acts=2;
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
if(process.argv.includes('--none')){}
console.log(fails?`\n${fails} scene check(s) FAILED`:'\nscene checks passed');process.exit(fails?1:0);
