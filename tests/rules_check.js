// Light rule checks in Node, no browser: the chapter-two gate ending, and the chapter-three endings (every one reachable,
// "The full table" has to be earned, kind play spreads over several endings). Runs the game's own ENDINGS / END3 tables.
//   node tests/rules_check.js [--quiet]       NTL_ROOT=<other checkout> runs the same checks on other code
const fs=require('fs'),path=require('path'),{load,run}=require('./nodeenv');
const c=load(),quiet=process.argv.includes('--quiet');let fails=0;
const check=(name,ok,info)=>{if(!ok)fails++;if(!quiet||!ok)console.log((ok?'ok   ':'FAIL ')+name+(ok?'':'  '+(info||'')))};
// ---- chapter two: the gate ending needs 4 persuaded lands, not counting the King's own
const GATE='The king they opened the gate for',L=['west','river','high','fen','abbey','snow','east'];
const ch2=(persuaded,heart,king,dest=0)=>{c.__a=[persuaded,heart,king,dest];return run(c,`(()=>{const[n,heart,king,dest]=__a;const C={heart,quiet:0,own:{valley:{how:'home',mood:2}},fl:{}};
  for(let i=0;i<n;i++)C.own[${JSON.stringify(L)}[i]]={how:'sway',mood:2};for(let i=0;i<dest;i++)C.own['x'+i]={how:'dest',mood:0};if(king)C.own.king={how:'sway',mood:2};const t=ENDINGS.find(e=>e[0](C))[1];return typeof t==='function'?t():t})()`)};
check('3 persuaded lands plus the King (even executed) is not the gate ending',ch2(3,12,true)!==GATE,ch2(3,12,true));
check('4 persuaded lands is the gate ending',ch2(4,12,true)===GATE,ch2(4,12,true));
check('5 persuaded lands, no King entry, is the gate ending',ch2(5,12,false)===GATE,ch2(5,12,false));
check('4 persuaded lands with a cold heart is not the gate ending',ch2(4,9,true)!==GATE);
check('an old save with 3 persuaded lands still gets a sensible ending (not an error)',typeof ch2(3,12,true)==='string'&&ch2(3,12,true).length>3);
// ---- chapter three
const end3=s=>{c.__s=s;return run(c,`(()=>{const s=__s;st.c={fl:s.fl||{},heart:s.h||0,quiet:s.q||0,own:{}};
  st.d={people:s.people??5,lords:s.lords??5,wives:Array(s.wives||0).fill('x'),kids:Array(s.kids||0).fill({}),home:s.home?{a:s.home}:{}};return END3.find(x=>x[0]())[1]})()`)};
const NAMES={locked:'The locked house',table:'The full table',afraid:'The king who was afraid',people:"The people's king",needs:'The king who needs no one',lords:"The lords' king",crowded:'The king with the crowded house',kept:'The king who kept going'};
const free={t_free:1};
const REACH={locked:{q:14,h:3},table:{fl:free,h:25,kids:1,home:2},afraid:{fl:free,h:25,kids:1,home:1},people:{people:9},needs:{fl:{t_dead:1},q:9},lords:{lords:8},crowded:{wives:2},kept:{}};
for(const k in REACH)check(`chapter three: "${NAMES[k]}" can be reached`,end3(REACH[k])===NAMES[k],end3(REACH[k]));
check('the full table needs time at home: the same family with 0 evenings at home is not the full table',end3({fl:free,h:25,kids:1,home:0})!==NAMES.table);
check('the full table needs a child',end3({fl:free,h:25,kids:0,home:5})!==NAMES.table);
check('the full table needs a warm heart',end3({fl:free,h:15,kids:1,home:5})!==NAMES.table);
check('the full table needs the teacher freed',end3({fl:{t_bound:1},h:25,kids:1,home:5})!==NAMES.table);
// ---- kind and mixed play, from 65 recorded chapter-three games (their choices, not their endings)
const G=JSON.parse(fs.readFileSync(path.join(__dirname,'saves/end_games.json'),'utf8')),count={};
const endOf=g=>end3({fl:g.tfl?{[g.tfl]:1}:{},h:g.h,q:g.q,people:g.people,lords:g.lords,wives:g.wives,kids:g.kids,home:g.home});
for(const g of G){g.new=endOf(g);(count[g.style]=count[g.style]||{})[g.new]=1+(count[g.style][g.new]||0)}
if(!quiet){console.log('\nchapter-three endings for 65 recorded players (old rule -> this code)');for(const s of['kind','mix','war','cruel']){const o={};for(const g of G.filter(x=>x.style===s))o[g.old]=1+(o[g.old]||0);console.log(' ',s,'\n     was:',JSON.stringify(o),'\n     now:',JSON.stringify(count[s]))}console.log()}
const kind=Object.values(count.kind||{}),kn=kind.reduce((a,b)=>a+b,0);
check(`kind play spreads over at least 2 endings, none above 60% (${JSON.stringify(count.kind)})`,kind.filter(n=>n>=kn*.2).length>=2&&Math.max(...kind)<=kn*.6);
check('careless cruel play still ends in the locked house',Object.keys(count.cruel||{}).join()===NAMES.locked);
console.log(fails?`\n${fails} rule checks failed`:'\nrule checks passed');process.exit(fails?1:0);
