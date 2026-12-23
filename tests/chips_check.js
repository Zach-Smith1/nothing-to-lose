// Light check in Node, no browser (T6): every choice in chapter three that changes gold, the people, the lords, fear or a land's liking says so under the choice.
// It runs each choice the way the scene engine does (campaign.js scene(): go(), apply(fx), set(), then the chip) and compares the chip with what really changed.
// Choices that only move hidden story numbers (love, courage, know, heart, quiet, plot, flags) are left alone on purpose.
//   node tests/chips_check.js [--quiet] [--report]
const fs=require('fs'),path=require('path'),{load,run}=require('./nodeenv');
const ROOT=process.env.NTL_ROOT||path.join(__dirname,'..');
const c=load(),quiet=process.argv.includes('--quiet'),report=process.argv.includes('--report');let fails=0;
const check=(name,ok,info)=>{if(!ok)fails++;if(!quiet||!ok)console.log((ok?'ok   ':'FAIL ')+name+(ok?'':'  '+(info||'')))};
const J=x=>JSON.stringify(x),ev=code=>run(c,code);
const src=fs.readFileSync(path.join(ROOT,'game.js'),'utf8').split('\n');
const a0=src.findIndex(l=>l.startsWith('const SAVE_VERSION')),b0=src.findIndex(l=>l.startsWith('function upgrade'));
run(c,'var SAVE=(()=>{'+src.find(l=>l.startsWith('const fresh='))+'\n'+src.slice(a0,b0+1).join('\n')+';return{SAVE_VERSION,FILL_C,FILL_D,upgrade,fresh}})()');
const ALL=['valley','west','river','high','fen','abbey','snow','east'];
const mk=(def,over)=>{const o={};ALL.forEach(k=>o[k]=def);return{...o,...over}};
const island=(spec,o={})=>{c.__i=[spec,o];return run(c,`(()=>{const[spec,o]=__i;st=Object.assign(SAVE.fresh(),{f:{fox:'free',path:o.path||'dragon',camp:'none',perrin:'serves',bram:'serves'},name:'T',army:900,renown:5,dread:0,started:1,gold:o.gold??300});CAMP.start();
  const own=st.c.own;for(const k in own)if(k!=='valley')delete own[k];const OP={loves:9,accepts:5,fears:5,hates:1};
  for(const k in spec)own[k]={how:k==='valley'?'home':spec[k]==='fears'?'inv':'sway',mood:2};st.c.from=null;st.c.law=[];Object.assign(st.c.fl,o.fl||{});COURT.start();
  st.d.op={};for(const k in spec)st.d.op[k]=OP[spec[k]];st.d.stn=COURT.stances();st.d.lords=o.lords??5;st.d.people=o.people??5;st.d.t=o.t??3;st.gold=o.gold??300;st.d.acts=2;
  st.d.wives=Array(o.wives||0).fill('maren');st.d.kids=Array(o.kids||0).fill({name:'Wren',sex:'girl',t:0});st.d.courage=3;return 1})()`)};
// what the player can see: gold, lords, people, fear, each land's number
run(c,`var SNAP=()=>JSON.stringify({g:st.gold,l:st.d.lords,p:st.d.people,f:COURT.fear(),o:st.d.op});
var AUDIT=(sc,i)=>{const v=x=>typeof x==='function'?x():x,x0=v(sc.ch)[i];const x=typeof x0==='function'?x0():x0;if(x.need&&!x.need(st.c))return null;
 const s0=SNAP(),r=x.go?x.go(st.c):x,s1=SNAP(),a=CAMP.u.nums();CAMP.u.apply(r.fx||{});if(x.set)x.set(st.c);const b=CAMP.u.nums(),s2=SNAP(),chip=CAMP.u.chip(a,b);
 return{t:String(v(x.t)).slice(0,40),silent:s0!==s1,real:s0!==s2,chip,keys:Object.keys(r.fx||{}).join('+')}}`);
const BANDS=['charter','names','riot','gates'];
const things=[];
for(const path of ['necromancer','dragon','sorcerer']){
 for(const [label,spec,o] of [['mixed',mk('accepts',{west:'loves',high:'hates',river:'fears',abbey:'loves'}),{path,wives:1,kids:1,fl:{nanLives:1,firstWon:'west'}}],['bare',mk('accepts',{high:'fears',west:'fears'}),{path,fl:{firstInv:'high',firstWon:'west'}}]]){
  island(spec,o);ev('var SC5=COURT.SC5');
  const n=ev('[...FIX3,...EV3].length');
  const list=[];for(let k=0;k<n;k++)list.push([`fix${k}`,`[...FIX3,...EV3][${k}]`]);
  for(const b of BANDS)list.push([b,`COURT.SC4.${b}()`]);
  for(const k of ALL.slice(1))list.push(['ask_'+k,`SC5.askLand("${k}")`]);
  list.push(['gift','SC5.gift()'],['equal','SC5.equal()'],['who','SC5.who()'],['ten','SC5.ten()'],['morning','SC5.morning()'],['old','SC5.oldGround()']);
  for(const k of ALL.slice(1))list.push(['bought_'+k,`COURT.BOUGHT("${k}")`]);
  for(const [name,expr] of list){let m=0;try{m=ev(`(()=>{const s=${expr};if(!s||!s.ch)return 0;const v=x=>typeof x==='function'?x():x;return v(s.ch).length})()`)}catch(e){continue}
   for(let i=0;i<m;i++){island(spec,o);ev('var SC5=COURT.SC5');let r;try{r=ev(`AUDIT(${expr},${i})`)}catch(e){r={t:'THROW '+e.message,silent:0,real:0,chip:'x'}}if(r)things.push({path,label,scene:name,...r})}}}}
const silent=things.filter(t=>t.silent),missing=things.filter(t=>t.real&&!t.chip);
if(report)console.log(`${things.length} choices run; ${silent.length} change a visible number before the chip is measured; ${missing.length} change one and show no chip`);
if(process.argv.includes('--empty')){const seen={};for(const t of things.filter(t=>!t.chip&&t.path==='dragon'&&t.label==='mixed'))seen[t.scene+' | '+t.t+' | '+t.keys]=1;console.log(Object.keys(seen).join('\n'))}
check(`chapter three: ${things.length} choices were run`,things.length>150,things.length);
check('no choice changes gold, people, lords, fear or a land inside go() where the chip can\'t see it',!silent.length,J([...new Set(silent.map(t=>t.scene+': '+t.t))]).slice(0,900));
check('every choice that changes gold, people, lords, fear or a land shows a chip',!missing.length,J([...new Set(missing.map(t=>t.scene+': '+t.t))]).slice(0,900));
console.log(fails?`\n${fails} chip check(s) FAILED`:'\nchip checks passed');process.exit(fails?1:0);
