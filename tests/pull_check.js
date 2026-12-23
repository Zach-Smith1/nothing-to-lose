// Light checks in Node, no browser: lords, people and fear pulling against each other in chapter three. The bands (0-2 and 8-10), what council jobs and
// the city walk cost, the four fear states, the four band scenes, the feast arithmetic, and a small seeded simulation of three styles
// (lords first, people first, love nobody). It plays only what the sim file says it plays; it does not run the fixed story scenes or the browser.
//   node tests/pull_check.js [--quiet] [--report] [--runs=N]       --report prints the simulation numbers
const fs=require('fs'),path=require('path'),{load,run}=require('./nodeenv');
const ROOT=process.env.NTL_ROOT||path.join(__dirname,'..');
const c=load(),quiet=process.argv.includes('--quiet'),report=process.argv.includes('--report');let fails=0;
const RUNS=+((process.argv.find(a=>a.startsWith('--runs='))||'--runs=120').slice(7));
const check=(name,ok,info)=>{if(!ok)fails++;if(!quiet||!ok)console.log((ok?'ok   ':'FAIL ')+name+(ok?'':'  '+(info||'')))};
const J=x=>JSON.stringify(x),ev=code=>run(c,code);
const src=fs.readFileSync(path.join(ROOT,'game.js'),'utf8').split('\n');
const a0=src.findIndex(l=>l.startsWith('const SAVE_VERSION')),b0=src.findIndex(l=>l.startsWith('function upgrade'));
run(c,'var SAVE=(()=>{'+src.find(l=>l.startsWith('const fresh='))+'\n'+src.slice(a0,b0+1).join('\n')+';return{SAVE_VERSION,FILL_C,FILL_D,upgrade,fresh}})()');
const ALL=['valley','west','river','high','fen','abbey','snow','east'];
const island=(spec,o={})=>{c.__i=[spec,o];return run(c,`(()=>{const[spec,o]=__i;st=Object.assign(SAVE.fresh(),{f:{fox:'free',path:'dragon',camp:'none',perrin:'serves',bram:'serves'},name:'T',army:900,renown:5,dread:0,started:1,gold:o.gold??100});CAMP.start();
  const own=st.c.own;for(const k in own)if(k!=='valley')delete own[k];const OP={loves:9,accepts:5,fears:5,hates:1};
  for(const k in spec)own[k]={how:k==='valley'?'home':spec[k]==='fears'?'inv':'sway',mood:2};st.c.from=null;st.c.law=o.law||[];COURT.start();
  st.d.op={};for(const k in spec)st.d.op[k]=OP[spec[k]];st.d.stn=COURT.stances();st.d.lords=o.lords??5;st.d.people=o.people??5;st.d.plot=o.plot??1;st.d.t=o.t||0;st.gold=o.gold??200;st.d.acts=2;
  st.d.wives=Array(o.wives||0).fill('maren');st.d.kids=Array(o.kids||0).fill({name:'Wren',sex:'girl',t:0});st.d.courage=o.courage??3;st.d.fx=o.fx||0;return 1})()`)};
const mk=(def,over)=>{const o={};ALL.forEach(k=>o[k]=def);return{...o,...over}};
const K=JSON.parse(ev('JSON.stringify(COURT.K)'));
const tick=()=>ev('COURT.tick()'),D=e=>ev(`st.d.${e}`);

// ================= the two bands: lords and people =================
{island(mk('accepts'),{lords:8,people:5});const r=ev('COURT.bands()');check('lords at 8+: "you dine with them every night", and the people lose 1',/dine with the lords every night/.test(r.join())&&D('people')===4&&D('lords')===8,J(r)+D('people'))}
{island(mk('accepts'),{lords:5,people:9,wives:1,kids:1,courage:4,t:1});const g=ev('st.gold'),r=ev('COURT.bands()');check('people at 8+: +10 gold in gifts, the lords lose 1, "you rule for the mob"',ev('st.gold')-g===10&&D('lords')===4&&D('people')===9&&/gifts/.test(r.join())&&/mob/.test(r.join()),J(r))}
{island(mk('accepts'),{lords:9,people:9,wives:1,kids:1,courage:4,t:1});const r=ev('COURT.bands()');check('both at 8+ costs 1 of each, in one report line',D('lords')===8&&D('people')===8&&r.filter(x=>/Each side minds the other/.test(x)).length===1,J(r)+D('lords')+D('people'))}
{island(mk('accepts'),{lords:8,people:8,wives:1,kids:1,courage:4,t:1});ev('COURT.bands()');check('lords 8 and people 8: both drop to 7, and the next half-year costs nothing',D('lords')===7&&D('people')===7&&(ev('COURT.bands()'),D('lords')===7&&D('people')===7))}
{island(mk('accepts'),{lords:5,people:9,wives:1,kids:1,courage:4,t:1});const f0=ev('COURT.fear()');ev('COURT.bands()');const f1=ev('COURT.fear()');ev('COURT.bands()');check('people at 8+: fear +1 once ("everybody knows your children\'s faces"), not again',f1===f0+1&&ev('COURT.fear()')===f1,[f0,f1,ev('COURT.fear()')])}
{island(mk('accepts'),{lords:5,people:2});const g=ev('st.gold'),r=tick();check('people at 0-2: the tax carts are stopped, '+ev('COURT.K.RIOT_LOSS')+' gold less',r.some(x=>new RegExp(ev('COURT.K.RIOT_LOSS')+' gold gone').test(x)),J(r));
 island(mk('accepts'),{lords:5,people:5});const r2=tick();check('...and nothing is lost at people 5',!r2.some(x=>/gone/.test(x)))}
{island(mk('accepts'),{lords:5,people:5,plot:2});tick();const a=D('plot');island(mk('accepts'),{lords:2,people:5,plot:2});tick();const b=D('plot');check('lords at 0-2: +1 plot a half-year more',Math.abs(b-a-1)<.011,a+' '+b)}
{island(mk('accepts'),{lords:2,people:5});const r=ev('COURT.bands()');check('lords at 0-2: told once, then not each half-year',r.some(x=>/keep away from you/.test(x))&&!ev('COURT.bands()').some(x=>/keep away from you/.test(x)))}
{island(mk('accepts'),{lords:8,people:5});const t=ev('COURT.bandText().map(x=>x.join(": ")).join("|")');island(mk('accepts'),{lords:5,people:2});const t2=ev('COURT.bandText().map(x=>x.join(": ")).join("|")');island(mk('accepts'),{lords:5,people:5});const t3=ev('COURT.bandText().length');
 check('Your court says what each band is doing, in words, and nothing for 3-7',/dine with them/.test(t)&&/stopping the tax carts/.test(t2)&&new RegExp(ev('COURT.K.RIOT_LOSS')+' gold').test(t2)&&t3===0,t+' / '+t2)}

// ================= council jobs and the walk cost something =================
const job=(id,good,o={},pre='')=>{island(mk('accepts'),o);ev(pre);c.__j=[id,good];return run(c,`(()=>{const[id,good]=__j,j=JOBS.find(x=>x.id===id),p={id:'x',good,name:'X'};const f=COURT.jobInfo(j,p);return{fx:f.fx,sub:f.sub,ok:f.ok,gold:f.gold,twice:f.twice,why:f.why}})()`)};
{const r=job('lords',1);check('"Win over the lords": +1 lords, 1 people and 30 gold, and the button says so',r.fx.lords===1&&r.fx.people===-1&&r.fx.gold===-K.JOBCOST.lords&&/lords/.test(r.sub)&&/people/.test(r.sub)&&/gold/.test(r.sub),J(r))}
{const r=job('folk',1);check('"Find out what people need": +1 people for 35 gold (skill 1: the lords mind nothing)',r.fx.people===1&&r.fx.gold===-K.JOBCOST.folk&&!r.fx.lords,J(r));const r2=job('folk',2);check('...skill 2: +2 people and -1 lords',r2.fx.people===2&&r2.fx.lords===-1&&r2.why.length>0,J(r2))}
{const r=job('plots',2,{plot:5});check('"Look for plots": plots -2 for 25 gold, no lords cost while the plot is above 2',r.fx.plot===-2&&r.fx.gold===-K.JOBCOST.plots&&!r.fx.lords,J(r));const r2=job('plots',2,{plot:2});check('...plot at 2 or less: -1 lords too, and it says why',r2.fx.lords===-1&&r2.why.length>0,J(r2))}
{const r=job('gold',2);check('"Fill the treasury": +50 gold with nothing else the first half-year',r.fx.gold===50&&!r.fx.people,J(r));const r2=job('gold',2,{},"st.d.jl.gold=st.d.t-1");check('...used two half-years running: -1 people',r2.fx.people===-1&&r2.why.length>0,J(r2))}
{const a=job('lords',2),b=job('lords',2,{},"st.d.did.lords=1");check('the same job twice in a half-year: half the benefit, rounded down; the cost is not halved',a.fx.lords===2&&b.fx.lords===1&&b.fx.gold===a.fx.gold&&b.fx.people===a.fx.people&&b.twice,J([a.fx,b.fx]));
 const c1=job('lords',1,{},"st.d.did.lords=1");check('a +1 done twice gives +0 (rounded down), and says "second time"',c1.fx.lords===0&&/second time/.test(c1.sub),J(c1));
 const g=job('gold',1,{},"st.d.did.gold=1");check('...treasury 30 gold done twice: +15',g.fx.gold===15,J(g))}
{const r=job('lords',1,{gold:10});check('a job he can\'t afford is off and says what he needs',!r.ok&&/30 gold/.test(r.sub),J(r))}
{island(mk('accepts'),{people:5});check('walking helps (+1 people) when people are 6 or less and he didn\'t walk last half-year',ev('COURT.walkHelps()')===true);
 island(mk('accepts'),{people:7});check('...not when they are 7+',ev('COURT.walkHelps()')===false);
 island(mk('accepts'),{people:5,t:3});ev('st.d.jl.walk=2');check('...not when he walked last half-year',ev('COURT.walkHelps()')===false);
 island(mk('accepts',{river:'hates'}),{people:5});const rm=ev('COURT.rumor()');check('when it doesn\'t help he hears a rumor naming his least-liked land and the reason',/Rivermouth/.test(rm)&&/(bought|army|promised|forgotten|give in|had to)/i.test(rm),rm)}

// ================= fear: four states =================
const fs_=(o)=>{island(mk('accepts'),o);return ev('COURT.fearState()')};
check('steady: fear 5+ and no more than 1 over courage',fs_({wives:1,kids:1,courage:4})==='steady');
check('exposed: fear 5+, fear more than 1 over courage (but under 3)',fs_({wives:1,kids:1,courage:3})==='exposed');
check('shaky: fear 3 or more over courage',fs_({wives:1,kids:1,courage:2})==='shaky');
check('untouchable: fear 2 or less',fs_({courage:3})==='untouchable'&&fs_({wives:0,kids:0,fx:1})==='untouchable');
check('the bar shows a one-word tag; Your court explains it',(()=>{island(mk('accepts'),{wives:1,kids:1,courage:4});const rows=run(c,"(()=>{let out;const g=G.sheet;G.sheet=(t,gr)=>{out=gr};try{COURT.sheet()}catch(e){}G.sheet=g;return JSON.stringify(out)})()");return ev('COURT.fearTag()')==='steady'&&/steady/.test(rows)&&/permanent/.test(rows)})());
{island(mk('accepts'),{wives:1,kids:1,courage:4,lords:5,t:1});const r=ev('COURT.bands()');check('steady: the lords get +1 a year (spring), not every half-year',D('lords')===5,D('lords'));island(mk('accepts'),{wives:1,kids:1,courage:4,lords:5,t:2});ev('COURT.bands()');check('...steady in spring: lords +1',D('lords')===6,D('lords'))}
{island(mk('accepts'),{wives:1,kids:1,courage:2,lords:5});const q=ev('st.c.quiet');ev('CAMP.u.apply({quiet:1})');const q1=ev('st.c.quiet');check('shaky: a powerful answer adds +1 quiet more',q1-q===2,q+' '+q1);
 island(mk('accepts',{west:'loves'}),{wives:1,kids:1,courage:2});const o=D('op.west');ev('CAMP.u.apply({quiet:1})');check('...and lands that love him drop 1 more',D('op.west')===o-1,o+' '+D('op.west'));
 island(mk('accepts'),{wives:1,kids:1,courage:4});const q2=ev('st.c.quiet');ev('CAMP.u.apply({quiet:1})');check('...not when steady',ev('st.c.quiet')-q2===1)}
{island(mk('accepts'),{courage:3,people:7});ev('CAMP.u.apply({people:2})');check('untouchable: the people can\'t go above 7',D('people')===7,D('people'));
 island(mk('accepts'),{courage:3,people:5,lords:6,t:6});ev('COURT.bands()');check('untouchable with no heir after the fifth half-year: lords -1 a year',D('lords')===5,D('lords'));
 island(mk('accepts'),{courage:3,people:5,lords:6,t:4});ev('COURT.bands()');check('...not before it',D('lords')===6,D('lords'));
 island(mk('accepts'),{wives:1,kids:1,courage:4,people:9});ev('CAMP.u.apply({people:1})');check('...and a steady king\'s people can still go to 10',D('people')===10)}

// ================= the four scenes =================
const SC=id=>{island(mk('accepts'),{wives:1,kids:1,courage:4,people:5,lords:5});return run(c,`(()=>{const s=COURT.SC4['${id}']();const ch=s.ch();return{say:s.say.length,scene:s.scene,ch:ch.map(x=>({t:x.t,sub:x.sub,fx:x.fx||(x.go?x.go().fx:null),need:x.need?x.need():true,why:x.why||'',out:(x.out||(x.go?x.go().out:[])).length}))}})()`)};
for(const id of['names','charter','riot','gates']){const s=SC(id);check(`"${id}": three choices, each with a name, a subtitle and a result`,s.ch.length===3&&s.ch.every(x=>x.t&&x.sub&&x.fx&&x.out>=1),J(s.ch.map(x=>[x.t,x.sub])));
 check(`"${id}": the powerful choice is always open and costs through people he loves or how lands feel (quiet/lands)`,(()=>{const p=s.ch.find(x=>x.fx.quiet||x.fx.lands);return p&&p.need&&(id==='names'||id==='riot'||id==='gates'||id==='charter')})(),J(s.ch.map(x=>x.fx)));
 check(`"${id}": every choice that needs something says why it is shut`,s.ch.every(x=>x.need||x.why),J(s.ch))}
check('the scenes use pictures that already exist (palace, market, tower)',['names','charter','riot','gates'].every(id=>['palace','market','tower'].includes(SC(id).scene)),['names','charter','riot','gates'].map(id=>SC(id).scene).join());
check('"names": the powerful choice makes him quieter and cooler at heart; the guards cost gold and the lords; the crowd needs the people',(()=>{const s=SC('names');return s.ch[0].fx.quiet===2&&s.ch[0].fx.heart===-1&&s.ch[1].fx.gold<0&&s.ch[1].fx.lords===-1&&/gold/.test(s.ch[1].sub)&&s.ch[2].fx.people>0})());
check('"charter": sign (+lords, -people), rewrite with the Voice (needs a good Voice), or burn it (lands cooler)',(()=>{const s=SC('charter');return s.ch[0].fx.lords>0&&s.ch[0].fx.people<0&&s.ch[1].need===false&&s.ch[2].fx.lands<0})());
check('"riot": never bested: powerful ends it, the granaries cost gold, standing in the square costs the lords',(()=>{const s=SC('riot');return s.ch[0].fx.quiet>0&&s.ch[1].fx.gold<0&&s.ch[2].fx.people>0&&s.ch[2].fx.lords<0})());
check('"gates": powerful costs lands, the gift costs gold, waiting gives the plotters time',(()=>{const s=SC('gates');return s.ch[0].fx.lands<0&&s.ch[1].fx.gold<0&&s.ch[2].fx.plot===1&&s.ch[2].fx.army===undefined})());
check('a choice that costs gold is shut when he hasn\'t got it',(()=>{island(mk('accepts'),{gold:10});return ev("COURT.SC4.riot().ch()[1].need()")===false&&ev("COURT.SC4.names().ch()[1].need()")===false&&ev("COURT.SC4.gates().ch()[1].need()")===false})());
const due=(o,pre='')=>{island(mk('accepts'),o);ev('COURT.setRnd(()=>0)');ev(pre);return ev('COURT.dueScene()')};
check('charter: when the lords are at 8+, once, and never again',due({lords:8})==='charter'&&due({lords:8},'st.d.sc.charter=0')!=='charter');
check('riot: people at 0-2; not again within a year; again after',due({people:2})==='riot'&&due({people:2,t:3},'st.d.sc.riot=2')!=='riot'&&due({people:2,t:4},'st.d.sc.riot=2')==='riot');
check('gates: lords at 0-2, at most once a year',due({lords:2})==='gates'&&due({lords:2,t:3},'st.d.sc.gates=2')!=='gates'&&due({lords:2,t:5},'st.d.sc.gates=2')==='gates');
check('names: afraid (5+) and the people love him, or three lands do; a year apart; not when nothing loves him',due({wives:1,kids:1,courage:4,people:9})==='names'&&due({wives:1,kids:1,courage:4,people:5},'')!=='names'&&due({wives:1,kids:1,courage:4,people:9,t:3},'st.d.sc.names=2')!=='names'&&due({people:5})===null);
check('only one scene a half-year, and nothing at 3-7 with no love or fear',due({lords:5,people:5})===null);

// ================= the feast =================
const fsc=(o,use,pre)=>{island(o.spec||mk('accepts'),o);if(pre)ev(pre);c.__u=use;return run(c,"COURT.feastScore({use:__u})")};
{const a=fsc({wives:1,kids:1,courage:4},'courage'),b=fsc({wives:1,kids:1,courage:4},'know');check('steady: courage answers get +0.4 x (fear - 4); knowledge answers don\'t',Math.abs(a.prop-.4*(ev('COURT.fear()')-4))<1e-9&&a.prop>0&&b.prop===0,J([a.prop,b.prop]));
 const h=fsc({wives:1,kids:1,courage:4},'heart'),p=fsc({wives:1,kids:1,courage:4},'power');check('...heart answers too, power answers don\'t',h.prop===a.prop&&p.prop===0)}
{const a=fsc({wives:1,kids:1,courage:2},'courage');check('shaky: no proposal',a.prop===0)}
{const l=fsc({spec:mk('loves')},'courage'),h=fsc({spec:mk('hates')},'courage'),n=fsc({spec:mk('accepts')},'courage'),l2=fsc({spec:mk('accepts',{west:'loves'})},'courage');
 check('lands: +0.3 for each that loves him, -0.3 for each that hates him, +/-1.2 at most',Math.abs(l2.lands-.3)<1e-9&&l.lands===1.2&&h.lands===-1.2&&n.lands===0,J([l.lands,h.lands,n.lands,l2.lands]))}
{const a=fsc({people:5},'courage'),b=fsc({people:2},'courage');check('people at 0-2: the feast loses 0.7 of the crowd\'s help',Math.abs((a.s-b.s)-.7)<1e-9,a.s+' '+b.s)}
{const best=u=>fsc({people:5},u);check('feast results are great, hard or awful, and a power answer is never "great"',['great','hard','awful'].includes(best('courage').res)&&fsc({wives:2,kids:2,courage:8,people:9,spec:mk('loves')},'power').res!=='great')}
check('feast-a-land uses the market picture (the tables are in the square)',/function feastLand[^\n]*\n?[^\n]*story\('market'/.test(fs.readFileSync(path.join(ROOT,'court.js'),'utf8')));

// ================= old saves keep loading =================
{c.__o=J({v:3,gold:100,army:900,renown:5,dread:0,name:'T',node:'court',f:{},c:{own:{valley:{how:'home',mood:2}},fl:{},heart:0,quiet:0,law:[]},d:{t:3,acts:2,lords:5,people:5,courage:3,fx:0,know:0,plot:1,seats:{},love:{},dates:{},when:{},home:{},met:[],wives:[],kids:[],seen:[],walks:[],talk:0,op:{valley:7},echo:[],report:[],skill:{},gt:{},gn:{},ft:{},bq:{},pn:''}});
 const r=run(c,`(()=>{st=Object.assign(SAVE.fresh(),SAVE.upgrade(JSON.parse(__o)));let err=null,rep=null,sc=null;try{rep=COURT.tick();sc=COURT.dueScene();COURT.bands();COURT.bandText();COURT.fearState()}catch(e){err=String(e)}return{err,did:!!st.d.did,sc:!!st.d.sc,ver:SAVE.SAVE_VERSION,rep:rep&&rep.length}})()`);
 check('an old (version 3) save gets the new fields, and ticks, shows bands and fear without errors',!r.err&&r.did&&r.sc&&r.rep>0,J(r))}

// ================= three styles, seeded, in Node only =================
const t0=Date.now();
run(c,fs.readFileSync(path.join(__dirname,'pull_sim.js'),'utf8'));
const med=a=>{a=[...a].sort((x,y)=>x-y);return a[Math.floor(a.length/2)]},pct=(a,f)=>Math.round(100*a.filter(f).length/a.length);
const S={};for(const style of['lords','people','nobody']){const rs=[];for(let i=0;i<RUNS;i++){c.__a=[style,1000+i*7,((i*37)%101)/100];rs.push(run(c,'sim(__a[0],__a[1],__a[2])'))}S[style]=rs}
const FS={},SCN={};for(const s in S){const rs=S[s];FS[s]={great:pct(rs,r=>r.feast.res==='great'),hard:pct(rs,r=>r.feast.res==='hard'),awful:pct(rs,r=>r.feast.res==='awful')};SCN[s]={};for(const r of rs)for(const k in r.met)SCN[s][k]=(SCN[s][k]||0)+1;for(const k in SCN[s])SCN[s][k]=Math.round(100*SCN[s][k]/rs.length)}
const GOLD={lords:med(S.lords.map(r=>r.gold)),people:med(S.people.map(r=>r.gold)),nobody:med(S.nobody.map(r=>r.gold))};
const both=(s,a,b)=>pct(S[s],r=>r.scenes.includes(a)&&r.scenes.includes(b));
const PROF=[['a well-loved, careful king',.9,{spy:1,seatP:1}],['a mixed island, no spymaster',.5,{noSpy:1,noPlotJob:1}],['a mixed island, Mistress Flint or another, no plot jobs',.5,{noPlotJob:1,seatP:1}],['a hated, careless king',.1,{noSpy:1,noPlotJob:1}]];
const PLOT={};for(const[n,k,o]of PROF){const rs=[];for(let i=0;i<RUNS;i++){c.__a=['lords',5000+i*11,Math.min(1,Math.max(0,k+((i%9)-4)*.025)),o];rs.push(run(c,'sim(__a[0],__a[1],__a[2],__a[3])'))}const p=rs.map(r=>r.plot).sort((a,b)=>a-b);PLOT[n]={p10:p[Math.floor(p.length*.1)],med:p[Math.floor(p.length/2)],p90:p[Math.floor(p.length*.9)],at10:pct(rs,r=>r.plot>=10)}}
if(report){console.log('\nseeded simulation, '+RUNS+' runs a style (feast = the best answer open to him)');for(const s in FS)console.log(`  ${s}: feast great ${FS[s].great}%, hard ${FS[s].hard}%, awful ${FS[s].awful}%; unspent gold median ${GOLD[s]} (over 200: ${pct(S[s],r=>r.gold>200)}%); public works built: ${[0,1,2,3].map(n=>n+' '+pct(S[s],r=>r.works===n)+'%').join(', ')}; plot at the eve median ${med(S[s].map(r=>r.plot))}; lords/people at the eve ${med(S[s].map(r=>r.lords))}/${med(S[s].map(r=>r.people))}; worst run of both at 8+ ${Math.max(...S[s].map(r=>r.worst))} half-year(s)`);
 for(const s in SCN)console.log(`  ${s} meets: ${Object.keys(SCN[s]).map(k=>k+' '+SCN[s][k]+'%').join(', ')}`);console.log('  riot AND gates in the same game: '+['lords','people','nobody'].map(s=>s+' '+both(s,'riot','gates')+'%').join(', '));
 console.log('plot at the eve (out of 10):');for(const n in PLOT)console.log(`  ${n}: ${PLOT[n].p10} / ${PLOT[n].med} / ${PLOT[n].p90} (10th, median, 90th), at 10 in ${PLOT[n].at10}% of runs`);console.log('  simulation took '+(Date.now()-t0)+' ms')}
for(const s in FS)check(`${s} first: the best feast result ("great") in no more than 60% of runs (got ${FS[s].great}%)`,FS[s].great<=60);
check('all three feast results still come up across the three styles',['great','hard','awful'].every(k=>Object.keys(FS).some(s=>FS[s][k]>0)),J(FS));
{const strong=(s,k)=>(SCN[s][k]||0)>=50,weak=(s,k)=>(SCN[s][k]||0)<=25;
 check('lords first meets "The lords\' charter" (50%+ of games); the other two styles meet it in 25% or less',strong('lords','charter')&&weak('people','charter')&&weak('nobody','charter'),J(SCN));
 check('people first meets "Somebody knows their names" (50%+); the other two styles, 25% or less',strong('people','names')&&weak('lords','names')&&weak('nobody','names'),J(SCN));
 check('loving nobody: riot and closed gates together (50%+ of games); the other two styles meet both in 10% or less',both('nobody','riot','gates')>=50&&both('lords','riot','gates')<=10&&both('people','riot','gates')<=10,J(['lords','people','nobody'].map(s=>both(s,'riot','gates'))))}
const worstAll=Object.values(S).flat().map(r=>r.worst);
check('lords and people both at 8+ for more than one half-year in a row: not in people-first or love-nobody games, and in under 10% of lords-first games (the hall and the hospital together make it possible, but each half-year at both costs 1 of each)',Math.max(...S.people.map(r=>r.worst),...S.nobody.map(r=>r.worst))<=1&&pct(S.lords,r=>r.worst>1)<10&&Math.max(...worstAll)<=3,J([pct(S.lords,r=>r.worst>1),Math.max(...worstAll)]));
check(`unspent gold at the eve, ordinary play: lords first ${GOLD.lords}, people first ${GOLD.people}, love nobody ${GOLD.nobody}: each between 150 and 300`,[GOLD.lords,GOLD.people,GOLD.nobody].every(g=>g>=150&&g<=300));
check(`...and love nobody does not sit on a pile: over 400 gold in no more than 15% of runs (got ${pct(S.nobody,r=>r.gold>400)}%)`,pct(S.nobody,r=>r.gold>400)<=15);
const nW=s=>S[s].map(r=>r.works);
check(`public works (road 200, hospital 120, hall 150): ordinary players build at least one in about half of the runs, never all three often, and some build none (lords ${pct(S.lords,r=>r.works>=1)}% / all three ${pct(S.lords,r=>r.works===3)}%, people ${pct(S.people,r=>r.works>=1)}% / ${pct(S.people,r=>r.works===3)}%)`,['lords','people'].every(s=>pct(S[s],r=>r.works>=1)>=35&&pct(S[s],r=>r.works>=1)<=75&&pct(S[s],r=>r.works===3)<=15));
check(`the great feast is reachable but rare for lords and people: 3-15% of runs (lords ${FS.lords.great}%, people ${FS.people.great}%)`,FS.lords.great>=3&&FS.lords.great<=15&&FS.people.great>=2&&FS.people.great<=15);
check(`plot at the eve: a well-loved careful king is 2-4 in the middle (${PLOT[PROF[0][0]].med}) and 90 in 100 stay under 6.5 (${PLOT[PROF[0][0]].p90})`,PLOT[PROF[0][0]].med>=2&&PLOT[PROF[0][0]].med<=4&&PLOT[PROF[0][0]].p90<=6.5);
check(`plot at the eve: a mixed island with no spymaster is about 7 in the middle (6-8) (${PLOT[PROF[1][0]].med}), and doesn't reach 10 every time (${PLOT[PROF[1][0]].at10}% at 10)`,PLOT[PROF[1][0]].med>=6&&PLOT[PROF[1][0]].med<=8&&PLOT[PROF[1][0]].at10<=35);
check(`plot at the eve: hated and careless is 8-10 (${PLOT[PROF[3][0]].med})`,PLOT[PROF[3][0]].p10>=8&&PLOT[PROF[3][0]].med>=9);
check('the careful and the careless are not the same: choices move the plot',PLOT[PROF[2][0]].med<PLOT[PROF[1][0]].med&&PLOT[PROF[0][0]].med<PLOT[PROF[2][0]].med);
check('the simulation is quick (under a minute)',Date.now()-t0<60000,Date.now()-t0);
console.log(fails?`\n${fails} pull check(s) FAILED`:'\npull checks passed');process.exit(fails?1:0);
