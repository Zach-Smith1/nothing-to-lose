// Light balance check for the final war. No browser: loads the game's scripts in one Node process and calls the real
// foeArmy() / warRes() / WAR.ch() on 432 recorded players (tests/saves/war_games.json: the player's strength, season,
// dread, heart and flags from real browser games). The King's army is recomputed from the game code, not copied.
//   node tests/balance_check.js [--quiet]          NTL_ROOT=<other checkout> runs the same players on other code (old code: its own rule)
const fs=require('fs'),path=require('path'),{load,run}=require('./nodeenv');
const G=JSON.parse(fs.readFileSync(path.join(__dirname,'saves/war_games.json'),'utf8'));
const c=load(),quiet=process.argv.includes('--quiet');let fails=0;
const check=(name,ok,info)=>{if(!ok)fails++;if(!quiet||!ok)console.log((ok?'ok   ':'FAIL ')+name+(ok?'':'  '+(info||'')))};
c.__g=null;
const evalGame=g=>{ // returns {F, outcomes:[{t,mult,power,res}]} for one recorded player
  c.__g=g;
  return JSON.parse(run(c,`(()=>{const g=__g;st.f={fox:'free',path:g.path,camp:'none',perrin:'serves',bram:'serves'};st.name='T';st.army=900;st.renown=5;st.dread=g.d;st.started=1;CAMP.start();
   const C=st.c;C.t=g.t;C.heart=g.heart;C.fl={};for(const k of g.fl.split(' '))if(k)C.fl[k]=1;C.own={valley:{how:'home',mood:2}};
   const ks=Object.keys(LAND).filter(k=>k!=='valley'&&k!=='king').sort((a,b)=>g.strat==='best'?LAND[b].def-LAND[a].def:LAND[a].def-LAND[b].def);
   for(const k of ks.slice(0,g.own))C.own[k]={how:'sway',mood:2};
   const F=CAMP.foeArmy(),ch=WAR.ch().filter(x=>!x.need||x.need(C)),top=Math.max(...ch.map(x=>x.mult));
   return JSON.stringify({F,out:ch.map(x=>({mult:x.mult,power:x.mult===top,res:(CAMP.warRes||((r)=>r>=1?'easy':r>=.62?'hard':'awful'))(g.T*x.mult/F,x.mult)}))})})()`))};
const R=G.map(g=>({g,...evalGame(g)}));
// how a player of that kind chooses: random = any choice, equally likely; power/best = the strongest choice
const dist=(rs,strat)=>{const c={easy:0,hard:0,awful:0};for(const r of rs){const pick=strat==='random'?r.out:r.out.filter(o=>o.power);for(const o of pick)c[o.res]+=1/pick.length}const n=rs.length;return{easy:c.easy/n,hard:c.hard/n,awful:c.awful/n,n}};
const pct=x=>String(Math.round(100*x)).padStart(3);
const PATHS=['necromancer','dragon','sorcerer'],row=(lbl,d)=>console.log(lbl.padEnd(28),String(d.n).padStart(4),' easy',pct(d.easy)+'%  hard',pct(d.hard)+'%  awful',pct(d.awful)+'%');
const by=(lands,strat,path)=>R.filter(r=>r.g.lands===lands&&r.g.strat===strat&&(!path||r.g.path===path));
if(!quiet){console.log('Final war, recomputed from the game code for 432 recorded players\n');
 for(const lands of['full','few'])for(const strat of['random','power','best']){row(`${lands} island, ${strat}`,dist(by(lands,strat),strat==='best'?'power':strat==='random'?'random':'power'));for(const p of PATHS)row('   '+p,dist(by(lands,strat,p),strat==='random'?'random':'power'))}
 console.log()}
// the King's army rebuilt by the game code should match what the browser games recorded
const err=G.map((g,i)=>Math.abs(R[i].F-g.F)/g.F),mean=err.reduce((a,b)=>a+b,0)/err.length;
check(`army rebuilt from the game code is within 12% of the recorded one (mean off by ${Math.round(mean*100)}%)`,mean<.12);
// design rule: the powerful option always works
for(const p of PATHS)for(const lands of['full'])for(const s of['random','power','best']){const rs=by(lands,s,p),worst=rs.filter(r=>r.out.some(o=>o.power&&o.res==='awful')).length;check(`${p}, ${lands} island, ${s}: the power choice is never awful`,worst/rs.length<=.03,worst+' of '+rs.length)}
const f=(s,l='full',p)=>dist(by(l,s,p),s==='random'?'random':'power');
check('careless play on a full island is about 45/50/5 (easy 30-60, awful <=12)',f('random').easy>=.3&&f('random').easy<=.6&&f('random').awful<=.12,JSON.stringify(f('random')));
check('a strong plan is nearly always easy (>=95%)',f('best').easy>=.95,JSON.stringify(f('best')));
check('the power choice on a full island is easy at least 90%',f('power').easy>=.9,JSON.stringify(f('power')));
for(const s of['random','power','best']){const e=PATHS.map(p=>f(s,'full',p).easy);check(`no path is clearly worse off (${s}, full island): easy rates ${e.map(x=>pct(x).trim()).join('/')}% within 30 points`,Math.max(...e)-Math.min(...e)<=.3)}
check('stopping short of the whole island is harder than taking it',f('best','few').easy<f('best').easy&&f('random','few').easy<f('random').easy);
console.log(fails?`\n${fails} balance checks failed`:'\nbalance checks passed');process.exit(fails?1:0);
