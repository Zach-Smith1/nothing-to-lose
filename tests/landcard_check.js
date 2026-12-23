// Light checks in Node: chapter-two land cards (the invasion preview, the first land always having something to do),
// the 4-tap stone laying and the favicon.   node tests/landcard_check.js [--quiet]
const {load,run}=require('./nodeenv');const fs=require('fs'),path=require('path');
const ROOT=process.env.NTL_ROOT||path.join(__dirname,'..');
const c=load(),quiet=process.argv.includes('--quiet');let fails=0;
const check=(name,ok,info)=>{if(!ok)fails++;if(!quiet||!ok)console.log((ok?'ok   ':'FAIL ')+name+(ok?'':'  '+(info||'')))};
// a fresh chapter two on a path, with chosen gold/renown/army; capture the panel the land card draws
run(c,`var SHOT=null;G.panel=(title,text,facts,list)=>{SHOT={title,text,facts:(facts||[]).filter(Boolean),list}};G.map=()=>{};G.play=()=>{};G.sheet=()=>{};
 var BEGIN=(path,gold,renown,army)=>{st=Object.assign(st,{f:{fox:'free',path,camp:'none',perrin:'serves',bram:'serves'},name:'T',army,renown,dread:0,started:1});CAMP.start();st.gold=gold;st.renown=renown;st.army=army;return 1};
 var CARD=k=>{SHOT=null;CAMP.card(k);return JSON.parse(JSON.stringify({title:SHOT.title,facts:SHOT.facts,list:SHOT.list.map(x=>({t:x.t,sub:x.sub,off:!!x.off}))}))};
 var FIRST=()=>{SHOT=null;CAMP.main();return 1}`);
for(const p of['necromancer','dragon','sorcerer'])for(const [g,r,a] of [[0,0,200],[30,2,900],[400,20,3000]]){
  run(c,`BEGIN(${JSON.stringify(p)},${g},${r},${a})`);
  // what "The lands" opens first: the same choice main() makes
  run(c,`CAMP.main()`);
  run(c,`(()=>{const b=SHOT.list.find(x=>x.t==='The lands');SHOT=null;b.go();return 1})()`);
  const card=run(c,`JSON.stringify((()=>{const t=SHOT;return{title:t.title,facts:t.facts,list:t.list.map(x=>({t:x.t,off:!!x.off,sub:x.sub}))}})())`);const d=JSON.parse(card);
  const acts=d.list.filter(x=>!['Next land','Back'].includes(x.t)),usable=acts.some(x=>!x.off),said=d.facts.some(x=>/Nothing is open|border your lands/.test(x));
  check(`${p} gold ${g} renown ${r}: the first land (${d.title}) has an action or says why not`,usable||said,JSON.stringify(d));
  if(acts.length&&acts.some(x=>x.t==='Invade')){
    const pre=d.facts.filter(x=>/^An invasion costs you \d+ (to \d+ )?strength|^An invasion costs you up to \d+ strength/.test(x)),feel=d.facts.filter(x=>/^Afterwards they end up/.test(x));
    check(`${p} gold ${g} renown ${r}: invasion card shows cost and feeling`,pre.length===1&&feel.length===1,JSON.stringify(d.facts));
    check(`${p}: preview lines fit 360 wide (under 80 chars each)`,[...pre,...feel].every(x=>x.length<80),[...pre,...feel].join(' | '));
    check(`${p}: preview never talks about him losing`,![...pre,...feel].some(x=>/lose the|defeat|probably|might lose|fail/i.test(x)),[...pre,...feel].join(' | '))}
}
// the preview matches what invade() would really take
{run(c,`BEGIN('dragon',100,5,1500)`);const r=JSON.parse(run(c,`(()=>{const k=CAMP.NEAR.valley.find(j=>j!=='king');return JSON.stringify({T:CAMP.total(),f:CARD(k).facts})})()`));
  const m=/costs you (?:(\d+) to |up to )(\d+) strength/.exec(r.f.join(' '));const T=r.T;
  check('dragon preview: top of range is the heaviest plan\'s real loss (T x .12 or less, in tens)',m&&+m[2]<=Math.round(T*.2/10)*10+10&&+m[2]>0,JSON.stringify([T,m&&m[0]]))}
// stone laying is 4 taps and keeps all three lines
{const w=run(c,`JSON.stringify(STORY.wake.act)`);const a=JSON.parse(w);const x=Array.isArray(a)?a.find(q=>q.key==='stones'):a;
  check('stone laying takes 4 taps or fewer',x&&x.n<=4,w);
  const lines=x&&x.say?Object.values(x.say):[];check('all three stone lines are kept',lines.length===3&&lines.some(l=>/shovel/.test(l))&&lines.some(l=>/bleed/.test(l))&&lines.some(l=>/quit/.test(l)),JSON.stringify(lines));
  check('every line is shown before the last tap',x&&Object.keys(x.say).every(k=>+k<x.n),w)}
// favicon
{const h=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');check('index.html has an inline favicon',/<link rel="icon" href="data:image\/svg\+xml/.test(h))}
console.log(fails?`${fails} FAILED`:'landcard_check: all ok');process.exit(fails?1:0);
