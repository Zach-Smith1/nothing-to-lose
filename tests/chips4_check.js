// Light checks in Node, no browser: chapter four's screens (ch4.js). Every choice in turn 1 shows what it changed (a chip), nothing in it is a person or a thing the player doesn't have,
// every art name it uses falls back safely, and it has no clock times. It plays turn 1 through on every path, with and without heirs and wives, with the screen calls stubbed.
//   node tests/chips4_check.js [--quiet]
const fs=require('fs'),path=require('path'),{load,run}=require('./nodeenv');
const ROOT=process.env.NTL_ROOT||path.join(__dirname,'..');
const c=load(),quiet=process.argv.includes('--quiet');let fails=0;
const check=(name,ok,info)=>{if(!ok)fails++;if(!quiet||!ok)console.log((ok?'ok   ':'FAIL ')+name+(ok?'':'  '+(info||'')))};
const J=x=>JSON.stringify(x),ev=code=>run(c,code);
const gsrc=fs.readFileSync(path.join(ROOT,'game.js'),'utf8').split('\n');
const a0=gsrc.findIndex(l=>l.startsWith('const SAVE_VERSION')),b0=gsrc.findIndex(l=>l.startsWith('function upgrade'));
run(c,'var SAVE=(()=>{'+gsrc.find(l=>l.startsWith('const fresh='))+'\n'+gsrc.slice(a0,b0+1).join('\n')+';return{SAVE_VERSION,FILL_C,FILL_D,FILL_E,upgrade,fresh}})()');
const ALL=['valley','west','river','high','fen','abbey','snow','east'];
const mk=(def,over)=>{const o={};ALL.forEach(k=>o[k]=def);return{...o,...over}};
const island=(spec,o={})=>{c.__i=[spec,o];return run(c,`(()=>{const[spec,o]=__i;st=Object.assign(SAVE.fresh(),{f:{fox:'free',path:o.path||'dragon',camp:'none',perrin:'serves',bram:'serves'},name:'T',army:900,renown:5,dread:0,started:1,gold:o.gold??200});CAMP.start();
  const own=st.c.own;for(const k in own)if(k!=='valley')delete own[k];const OP={loves:9,accepts:5,fears:5,hates:1};
  for(const k in spec)own[k]={how:k==='valley'?'home':spec[k]==='fears'?'inv':'sway',mood:2};st.c.from=null;st.c.law=o.law||[];COURT.start();
  st.d.op={};for(const k in spec)st.d.op[k]=OP[spec[k]];st.d.stn=COURT.stances();st.d.lords=5;st.d.people=5;st.gold=o.gold??200;
  st.d.wives=(o.wives||[]).slice();st.d.kids=Array(o.kids||0).fill({name:'Wren',sex:o.sex||'girl',t:0});if(o.code)eval(o.code);st.d.carry=COURT.carry();st.node='dend';return 1})()`)};
// the screen calls, caught
run(c,`var __nodes=[],__panels=[],__sheets=[];G.play=(n,s)=>{__nodes.push(n)};G.map=f=>f();G.panel=(...a)=>{__panels.push(a)};G.sheet=(...a)=>{__sheets.push(a)};G.checkpoint=()=>{G.__ck=(G.__ck||0)+1;localStorage.setItem('__ck',JSON.stringify({...st,node:st.e&&st.e.on?'war':'x'}))};G.save=()=>{};G.hud=()=>{}`);
const last=()=>JSON.parse(J(run(c,'__nodes[__nodes.length-1]')));
const CLOCK=/\b(\d{1,2}\s*(o'clock|:\d\d|am\b|pm\b)|minutes?|hours?|a quarter of an hour|half an hour|two in the morning|midnight)\b/i;
const FEM=/\b(general|her army)\b/i;
// walk turn 1: at each choice node, try every enabled choice (checking its chip), then carry on with the first
function walk(label,o){island(o.spec,o.o);run(c,'__nodes.length=0;__panels.length=0;WAR4S.start()');let n=0,texts=[],choices=0,chips=0,bad=[];
 for(let guard=0;guard<80;guard++){const len=ev('__nodes.length');if(!len&&!ev('__panels.length'))break;if(ev('__panels.length'))break;const nd=last();texts.push(...nd.lines.map(l=>l[1]));
  if(nd.choices){const idx=nd.choices.map((x,i)=>x.off?-1:i).filter(i=>i>=0);
   for(const i of idx){const snap=J(ev('st'));run(c,`__pre=__nodes.length;__nodes[__nodes.length-1].choices[${i}].go()`);const out=last();choices++;const lastLine=out.lines[out.lines.length-1],chip=lastLine&&lastLine[4];texts.push(...out.lines.map(l=>l[1]));
    if(!chip||!/[+\u2212]\d/.test(chip))bad.push(`${nd.lines[0][1].slice(0,30)} / ${nd.choices[i].t}: no chip (${J(chip)})`);else chips++;
    run(c,`(()=>{const s=JSON.parse(${J(snap)});for(const k in s.e)if(k!=='pend')st.e[k]=s.e[k];st.e.pend.i=s.e.pend.i;st.gold=s.gold;__nodes.length=__pre})()`);}
   run(c,`__nodes[__nodes.length-1].choices[${idx[0]}].go()`);run(c,'__nodes[__nodes.length-1].next()')}
  else run(c,'__nodes[__nodes.length-1].next()')}
 const done=ev('__panels.length')>0;
 check(`${label}: turn 1 plays through to the "more to come" page`,done,ev('JSON.stringify(st.e.pend)'));
 check(`${label}: all ${choices} choices show a chip (${chips} of ${choices})`,bad.length===0&&choices>0,J(bad.slice(0,4)));
 check(`${label}: no clock times or measured minutes`,!texts.some(t=>CLOCK.test(t)),texts.find(t=>CLOCK.test(t)));
 check(`${label}: no empty lines, no "undefined", no "NaN"`,texts.every(t=>t&&!/undefined|NaN|\[object/.test(t)),texts.find(t=>!t||/undefined|NaN|\[object/.test(t)));
 check(`${label}: no speaker code shows as text`,!texts.some(t=>/^[A-Z][A-Z0-9]: /.test(t)),texts.find(t=>/^[A-Z][A-Z0-9]: /.test(t)));
 return texts}
const specs=[['necromancer','a lord, a land that hates you',mk('accepts',{west:'hates',snow:'fears'}),{path:'necromancer',wives:['maren','sorrel'],kids:2,sex:'boy'}],
 ['dragon','no heirs, no wives',mk('accepts',{fen:'hates'}),{path:'dragon'}],
 ['dragon','a daughter, and a wife',mk('loves',{east:'fears'}),{path:'dragon',wives:['runa'],kids:1,sex:'girl'}],
 ['sorcerer','three heirs, two wives',mk('fears',{river:'loves'}),{path:'sorcerer',wives:['linnea','hanne'],kids:3,sex:'girl'}],
 ['sorcerer','everything destroyed but the valley',mk('accepts'),{path:'sorcerer',code:"for(const k of ['west','river','high','fen','abbey','snow','east'])st.c.own[k].how='dest'"}]];
let all=[];for(const[p,w,spec,o]of specs)all.push(...walk(`${p}, ${w}`,{spec,o}));
// ---- what the page and the saving do ----
island(mk('accepts',{west:'hates'}),{path:'necromancer',wives:['maren'],kids:1,sex:'boy'});run(c,'__nodes.length=0;__panels.length=0;WAR4S.start()');
check('starting makes st.e from the handover record: turn 1, on, the same lords and people, a saved queue',ev('st.e.t===1&&st.e.on===1&&st.e.from.path==="necromancer"&&st.e.lords===st.d.carry.lords&&Array.isArray(st.e.pend.q)&&st.e.pend.i===0'));
check('the first checkpoint is saved as the war, not as chapter three',ev('JSON.parse(localStorage.getItem("__ck")).node')==='war');
check('every scene the first part uses is a scene the game has, and every portrait falls back',(()=>{const names=ev('JSON.stringify(Object.keys(SCENES))');const vis=ev('JSON.stringify(VIS)');const src=fs.readFileSync(path.join(ROOT,'ch4.js'),'utf8');const sc=[...src.matchAll(/scene:'(\w+)'/g)].map(m=>m[1]),vs=[...src.matchAll(/\bv:(?:girl\?)?'(\w+)'/g)].map(m=>m[1]);return sc.every(s=>names.includes('"'+s+'"'))&&vs.every(v=>vis.includes('"'+v+'"'))})());
check('an unknown portrait name falls back to nobody, not a crash',ev('G.names({v:"nobody-like-this",v2:"neither"}).v')===0);
check('the first part never says what the king feels',(()=>{const t=all.join(' ');return!/\byou (feel|felt|are (sad|angry|afraid|proud))\b/i.test(t)})());
check('no women at the head of the field: no "general" or "her army"',!all.some(t=>FEM.test(t)));
check('no word of a country, an army or a banner the dragon path does not have',(()=>{island(mk('accepts'),{path:'dragon'});run(c,'__nodes.length=0;__panels.length=0;WAR4S.start()');const t=[];for(let g=0;g<30&&!ev('__panels.length');g++){const nd=last();t.push(...nd.lines.map(l=>l[1]));if(nd.choices)run(c,`__nodes[__nodes.length-1].choices[0].go()`);run(c,'__nodes[__nodes.length-1].next()')}return!t.some(x=>/\byour army\b/i.test(x))})());
check('the necromancer path has no living guards (a page runs, not a guard)',(()=>{island(mk('accepts'),{path:'necromancer'});run(c,'__nodes.length=0;__panels.length=0;WAR4S.start()');const t=[];for(let g=0;g<30&&!ev('__panels.length');g++){const nd=last();t.push(...nd.lines.map(l=>l[1]));if(nd.choices)run(c,`__nodes[__nodes.length-1].choices[0].go()`);run(c,'__nodes[__nodes.length-1].next()')}return!t.some(x=>/\bguard\b/i.test(x))&&t.some(x=>/A page runs/.test(x))})());
check('the end page keeps the save: it is node eend, and the end page offers what he is bringing',(()=>{island(mk('accepts'),{path:'sorcerer',wives:['hanne']});run(c,'__nodes.length=0;__panels.length=0;WAR4S.start()');for(let g=0;g<30&&!ev('__panels.length');g++){const nd=last();if(nd.choices)run(c,`__nodes[__nodes.length-1].choices[0].go()`);run(c,'__nodes[__nodes.length-1].next()')}const p=ev('JSON.stringify(__panels[0].slice(0,2))');return ev('st.node')==='eend'&&ev('st.e.done')===1&&/war is coming/.test(p)&&ev('JSON.stringify(__panels[0][3].map(b=>b.t))').includes("What you're bringing")})());
check('turn 1\'s end page goes on into spring instead of ending (the rest is built in table_check)',(()=>{const t=ev('JSON.stringify(__panels[0][3].map(b=>b.t))');return/Go on to spring/.test(t)})());
console.log(fails?'\nFAILED: '+fails:'\nall chapter four screen checks passed');process.exit(fails?1:0);
