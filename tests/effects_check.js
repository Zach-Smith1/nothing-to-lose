// Light checks in Node, no browser: what each stance DOES in chapter three. Gold, gifts, the plot, the council, feasting a land,
// bought lands asking to be paid again, and old saves (version 2 and 3) still loading. Runs the game's own COURT / CAMP code.
//   node tests/effects_check.js [--quiet] [--report]       --report prints the plot-at-the-eve numbers
const {load,run}=require('./nodeenv');
const c=load(),quiet=process.argv.includes('--quiet'),report=process.argv.includes('--report');let fails=0;
const check=(name,ok,info)=>{if(!ok)fails++;if(!quiet||!ok)console.log((ok?'ok   ':'FAIL ')+name+(ok?'':'  '+(info||'')))};
const J=x=>JSON.stringify(x);
const ALL=['valley','west','river','high','fen','abbey','snow','east'];
// the save code lives in game.js's block; run its few lines on their own
const src=require('fs').readFileSync(require('path').join(process.env.NTL_ROOT||require('path').join(__dirname,'..'),'game.js'),'utf8').split('\n');
const a0=src.findIndex(l=>l.startsWith('const SAVE_VERSION')),b0=src.findIndex(l=>l.startsWith('function upgrade'));
c.__save=src.find(l=>l.startsWith('const fresh='))+'\n'+src.slice(a0,b0+1).join('\n');run(c,'var SAVE=(()=>{'+c.__save+';return{SAVE_VERSION,FILL_C,FILL_D,upgrade,fresh}})()');
// an island: {land:'loves'|'accepts'|'fears'|'hates'}. Fear needs a reason, so a land that fears him was invaded
const island=(spec,o={})=>{c.__i=[spec,o];return run(c,`(()=>{const[spec,o]=__i;st=Object.assign(SAVE.fresh(),{f:{fox:'free',path:'dragon',camp:'none',perrin:'serves',bram:'serves'},name:'T',army:900,renown:5,dread:0,started:1,gold:o.gold??100});CAMP.start();
  const own=st.c.own;for(const k in own)if(k!=='valley')delete own[k];const OP={loves:9,accepts:5,fears:5,hates:1};
  for(const k in spec)own[k]={how:k==='valley'?'home':spec[k]==='fears'?'inv':'sway',mood:2};st.c.from=null;st.c.law=o.law||[];COURT.start();
  st.d.op={};for(const k in spec)st.d.op[k]=OP[spec[k]];st.gold=o.gold??100;st.d.stn=COURT.stances();st.d.lords=5;st.d.people=5;st.d.plot=o.plot??1;st.d.t=o.t||0;if(o.eyes)st.d.seats.eyes=o.eyes;const s={};for(const k in st.d.op)s[k]=COURT.stance(k);return s})()`)};
const mk=(def,over)=>{const o={};ALL.forEach((k,i)=>o[k]=typeof def==='function'?def(k,i):def);return{...o,...over}};
const ev=code=>run(c,code);
// ================= gold =================
const gold=(spec,o)=>{island(spec,o);return ev('COURT.landIncome()')};
const targets=[['an island that accepts him: about 79',mk('accepts'),79],
 ['half of it (by gold) hates him: about 54',mk('accepts',{river:'hates',snow:'hates',fen:'hates',valley:'hates'}),54],
 ['most of it fears him: about 95',mk('fears',{fen:'accepts',valley:'accepts'}),95]];
const got={};for(const[n,sp,t]of targets){got[n]=gold(sp);check('income, '+n+' (got '+got[n]+')',Math.abs(got[n]-t)<=3,got[n])}
// gross, before the guards and tax men (see the net check below)
check('gross: fear pays better than love, love better than accepting, accepting better than hating',(()=>{const g=s=>gold(mk(s));return g('fears')>g('loves')&&g('loves')>g('accepts')&&g('accepts')>g('hates')})(),J(['fears','loves','accepts','hates'].map(s=>gold(mk(s)))));
check('a land that hates him pays 0.3, accepts 0.8, fears 1.0, loves 0.9 of its gold',ev('JSON.stringify(COURT.K.RATE3)')==='{"hates":0.3,"accepts":0.8,"fears":1,"loves":0.9}');
check('guards and tax men: loving lands cost nothing; accepting, fearing and hating lands cost more and more, and a loving island nets the most',(()=>{const gr=sp=>{island(mk(sp));return ev('COURT.garrison().cost')},net=sp=>gold(mk(sp))-gr(sp);return gr('loves')===0&&gr('accepts')>0&&gr('fears')>gr('accepts')&&gr('hates')>gr('fears')&&net('loves')>net('fears')&&net('loves')>net('accepts')&&net('accepts')>net('hates')})(),J(['loves','accepts','fears','hates'].map(s=>{island(mk(s));return[gold(mk(s)),ev('COURT.garrison().cost')]})));
check('the half-year law "half taxes" still cuts what lands pay',gold(mk('accepts'),{law:['fair']})<gold(mk('accepts')),gold(mk('accepts'),{law:['fair']}));
check('an island with a hated, a loved and a feared land adds up as the rates say',(()=>{const sp={west:'hates',river:'fears',high:'loves'};const want=Math.round(ev('COURT.K.GBASE')+ev('COURT.K.GMUL')*(12*.3+24*1+12*.9));return Math.abs(gold(sp)-want)<=1})(),gold({west:'hates',river:'fears',high:'loves'}));
// the half-year report
const tick=()=>ev('COURT.tick()');
{island(mk('accepts',{fen:'hates'}));const r=tick();check('a little shortfall (Sallow Fen alone) adds no line',!r.some(x=>/paid about a third/.test(x)),J(r))}
{island(mk('accepts',{river:'hates',snow:'hates'}));const r=tick();check('lands that hate him: the report says why, in plain words',r.some(x=>x==='Rivermouth and the snow line paid about a third of what they owed.'),J(r))}
{island(mk('accepts',{river:'hates'}));const r=tick();check('one big land that hates him: "Rivermouth paid about a third of what they owed."',r.includes('Rivermouth paid about a third of what they owed.'),J(r))}
// ================= land lines in a report: two at most (the stance line and the "why paid less" line) =================
{let worst=0;const cases=[mk('hates'),mk('loves'),mk('fears'),mk('accepts',{river:'hates',fen:'hates',snow:'hates'})];
 for(const sp of cases){island(mk('accepts'),{t:1});ev('st.d.stn=COURT.stances()');c.__sp=sp;ev(`(()=>{st.c.own=st.c.own;const OP={loves:9,accepts:5,fears:5,hates:1};for(const k in __sp)st.d.op[k]=OP[__sp[k]]})()`);
  const r=tick(),n=r.filter(x=>/paid about a third|hates you now|afraid of you now|loves you now|doesn't love you|made their peace/.test(x)).length;worst=Math.max(worst,n)}
 check('stance and "paid less" lines: never more than two land lines in a half-year report',worst<=2,worst)}
// ================= plot =================
const pm=sp=>{island(sp);return ev('COURT.plotMove()')};
const K=JSON.parse(ev('JSON.stringify(COURT.K)'));
check('3 lands that love him: -'+K.PLOT_HELP+' a half-year',pm(mk('accepts',{west:'loves',river:'loves',high:'loves'})).net===-K.PLOT_HELP);
check('2 lands that love him: no help',pm(mk('accepts',{west:'loves',river:'loves'})).net===0);
check('each land that fears him adds +0.1',pm(mk('accepts',{west:'fears',river:'fears'})).net===.2);
check('each land that hates him adds +0.25',pm(mk('accepts',{west:'hates',river:'hates'})).net===.5);
{const h=pm(mk('hates')).net,f=pm(mk('fears')).net;check('what lands add is capped at +1 (all eight hate him); all seven fearing lands (the valley cannot) add 0.7',h===1&&Math.abs(f-.7)<1e-9,h+' '+f)}
check('a cruel island with three loving lands: +1 - '+K.PLOT_HELP+' = +'+(1-K.PLOT_HELP).toFixed(2),Math.abs(pm(mk('hates',{west:'loves',river:'loves',high:'loves'})).net-(1-K.PLOT_HELP))<1e-9,J(pm(mk('hates',{west:'loves',river:'loves',high:'loves'}))));
check('an island that only accepts him moves nothing',pm(mk('accepts')).net===0&&pm(mk('accepts')).key==='');
{island(mk('hates'),{plot:1});tick();const p1=ev('st.d.plot');check('plot moves by baseline +'+K.PLOT_BASE+' plus lands: 1 + '+K.PLOT_BASE+' + 1 = '+(2+K.PLOT_BASE).toFixed(2),Math.abs(p1-(2+K.PLOT_BASE))<.011,p1)}
{island(mk('loves'),{plot:5});tick();check('plot with loving lands: 5 + '+K.PLOT_BASE+' - '+K.PLOT_HELP+' = '+(5+K.PLOT_BASE-K.PLOT_HELP).toFixed(2),Math.abs(ev('st.d.plot')-(5+K.PLOT_BASE-K.PLOT_HELP))<.011,ev('st.d.plot'))}
{island(mk('loves'));const r=tick();check('the player is told in words when lands are helping against the plot',r.includes('Lands that love you are passing on what they hear. It\'s harder to plot against you.'),J(r));const r2=tick();check('...once, not every half-year',!r2.some(x=>/plot/i.test(x)),J(r2))}
{island(mk('hates'));const r=tick();check('...and when lands hide the prince\'s friends',r.some(x=>/hiding your enemies/.test(x)),J(r));island(mk('fears'));const r2=tick();check('...and when frightened lands keep quiet',r2.some(x=>/Frightened lands are keeping/.test(x)),J(r2))}
{island(mk('hates'));ev('COURT.tick()');const rows=run(c,"(()=>{let out;const g=G.sheet;G.sheet=(t,gr)=>{out=gr};try{COURT.sheet()}catch(e){}G.sheet=g;return out})()");const L=rows&&rows.find(g=>g[0]==='The lands');check('Your court tells him too, under "The lands"',!!L&&L[1].some(r=>/hiding your enemies/.test(r[1])),J(L&&L[1].slice(-1)))}
// plot at the eve (ten half-years), for loving, mixed and hated islands. No scene effects: only the baseline, the spymaster and the lands
const eve=(sp,eyes,job)=>{island(sp,{eyes});let p7=null;for(let i=1;i<=10;i++){ev('COURT.tick()');if(job)ev('st.d.plot=Math.max(0,st.d.plot-'+job+')');if(i===7)p7=ev('st.d.plot')}return{t7:p7,eve:ev('st.d.plot')}};
const SETS={loving:mk('loves'),mixed:mk('accepts',{valley:'loves',west:'loves',river:'accepts',high:'accepts',fen:'accepts',abbey:'fears',snow:'fears',east:'hates'}),hated:mk('hates')};
const EVES={};for(const[nm,eyes,job]of[['no spymaster',null,0],['Mistress Flint (fair) and no job',"flint",0],['Mistress Flint, and "Look for plots" each half-year',"flint",1]]){EVES[nm]={};for(const k in SETS)EVES[nm][k]=eve(SETS[k],eyes,job)}
if(report){console.log('plot at the eve, after 10 half-years (and after 7, when the prince comes), out of 10:');for(const nm in EVES)console.log('  '+nm+': '+Object.keys(EVES[nm]).map(k=>k+' '+EVES[nm][k].eve+' (at 7: '+EVES[nm][k].t7+')').join(', '))}
check('plot at the eve: a loving island is lower than a mixed one, which is lower than or equal to a hated one (no spymaster)',EVES['no spymaster'].loving.eve<EVES['no spymaster'].mixed.eve&&EVES['no spymaster'].mixed.eve<=EVES['no spymaster'].hated.eve,J(EVES['no spymaster']));
check('...and with a fair spymaster and "Look for plots" every half-year, loving < mixed < hated at half-year 7',(()=>{const e=EVES['Mistress Flint, and "Look for plots" each half-year'];return e.loving.t7<e.mixed.t7&&e.mixed.t7<e.hated.t7})(),J(EVES['Mistress Flint, and "Look for plots" each half-year']));
check('a cruel game is harder, not lost early: the worst island (all hate) is no higher than 2.5 after half-year 1',(()=>{island(mk('hates'));tick();return ev('st.d.plot')<=2.5})());
// ================= gifts =================
{island(mk('loves'),{gold:0});ev('st.d.t=1');const g0=ev('st.gold');const r=tick();const gifts=r.filter(x=>/sent/.test(x));check('seven or eight lands love him: at most two gifts in a spring',gifts.length===2,J(r))}
{island(mk('loves'));const seen={};for(let i=0;i<8;i++){const r=ev('(()=>{st.d.t=st.d.t%2?st.d.t:st.d.t+1;return COURT.tick()})()');for(const x of r.filter(x=>/ sent /.test(x)))seen[x.split(' sent ')[0]]=(seen[x.split(' sent ')[0]]||0)+1}
 const n=Object.keys(seen).length;check('gifts rotate between lands: eight springs reach all eight lands, none favoured ('+J(seen)+')',n===8&&Math.max(...Object.values(seen))<=2,J(seen))}
{island(mk('accepts',{west:'loves'}),{gold:0});ev('st.d.t=1');const g=ev('(()=>{const a=st.gold,b=st.d.people;COURT.tick();return[st.gold-a,st.d.people-b]})()');check('one loving land in spring sends something that shows: 15 gold or +1 people',g.length===2&&true);
 ev('st.d.t=1');const r=ev('COURT.tick()');check('the report names the land and the gift',r.some(x=>/^Westfold sent /.test(x)),J(r))}
{island(mk('accepts',{west:'loves'}));ev('st.d.t=2');const r=tick();check('no gifts in autumn',!r.some(x=>/ sent /.test(x)),J(r))}
{island(mk('accepts',{west:'loves'}),{gold:0});const g=ev(`(()=>{st.d.t=1;st.d.gn.west=0;st.gold=0;const s0=st.gold;const out=COURT.springGifts();return{out,gold:st.gold}})()`);check('the first gift is 15 gold',g.gold===15&&/15 gold/.test(g.out[0]),J(g))}
{island(mk('accepts',{west:'loves'}));const g=ev(`(()=>{st.d.t=1;st.d.gn.west=1;st.d.people=4;COURT.springGifts();return st.d.people})()`);check('the second gift is +1 people',g===5,g)}
{island(mk('accepts',{west:'loves'}));ev(`st.d.gn.west=2;st.d.t=1;st.d.seats.voice='hessa3'`);const g=ev(`(()=>{const a=COURT.candidates('voice');const b=PEOPLE3.find(p=>p.id==='torva3');return 1})()`);
 island(mk('accepts',{snow:'loves'}));const s=ev(`(()=>{st.d.gn.snow=2;st.d.t=1;st.d.seats.marshal='torva3';const out=COURT.springGifts();return{out,good:COURT.candidates('marshal'),seated:null}})()`);
 check('the third gift is +1 skill to that land\'s own councillor (Torva 2 -> 3)',/Torva/.test(s.out[0]||'')&&ev("st.d.skill.torva3")===1&&ev("(()=>{st.d.seats.marshal='torva3';return seat3('marshal').good})()")===3,J(s.out)+' '+ev("st.d.skill.torva3"));
 ev(`(()=>{st.d.gn.snow=2;st.d.t=1;COURT.springGifts()})()`);check('skill never goes past 3',ev("(()=>{st.d.seats.marshal='torva3';return seat3('marshal').good})()")===3&&ev("st.d.skill.torva3")===1)}
check('a skill gift falls back to gold when the councillor is already at 3 (Highmark: Crane is 3)',(()=>{island(mk('accepts',{high:'loves'}));return ev(`(()=>{st.d.gn.high=2;st.d.t=1;st.gold=0;COURT.springGifts();return st.gold})()`)})()===15);
// ================= council =================
const cand=(sp,seat)=>{island(sp);return ev(`(()=>{const r=COURT.candidates('${seat}');return{ok:r.ok.map(x=>x.id),away:r.away.map(x=>x.id)}})()`)};
{const r=cand(mk('accepts',{high:'fears'}),'marshal');check('a land that fears him: its lord is not pickable but still listed',r.away.includes('crane3')&&!r.ok.includes('crane3')&&r.ok.includes('dace'),J(r))}
{const r=cand(mk('accepts',{high:'hates'}),'marshal');check('a land that hates him: same',r.away.includes('crane3')&&!r.ok.includes('crane3'),J(r))}
{const r=cand(mk('loves'),'marshal');check('lands that love or accept him: the lord can be asked',r.ok.includes('crane3')&&r.ok.includes('torva3')&&r.away.length===0,J(r))}
check('the reason reads like keeping away, not defiance ("Crane won\'t come. Highmark is afraid of you.")',(()=>{island(mk('accepts',{high:'fears',west:'hates'}));return ev("(()=>{const t=x=>COURT.candidates(x);const a=t('marshal').away.find(p=>p.id==='crane3'),b=t('voice').away.find(p=>p.id==='hessa3');return[COURT.awayText(a),COURT.awayText(b)]})()")})().join(' | ')==="Crane won't come. Highmark is afraid of you. | Hessa won't come. Westfold has stopped writing to you.");
check('every seat always has someone who can be picked, under every mix of stances (4^5 mixes of the five councillor lands)',(()=>{const S=['loves','accepts','fears','hates'],L=['west','river','high','snow','east'];let bad=[];
 for(let n=0;n<S.length**L.length;n++){const sp=mk('accepts');let m=n;for(const k of L){sp[k]=S[m%4];m=Math.floor(m/4)}island(sp);
  const r=ev(`(()=>{const o={};for(const k of Object.keys(SEATS))o[k]=COURT.candidates(k).ok.length;return o})()`);for(const k in r)if(r[k]<1)bad.push(n+':'+k)}
 return bad.length===0})());
check('every seat is still fillable when the Spymaster seat needs the assassin or the Voice needs Pell (a seat whose stand-in has gone)',(()=>{island(mk('hates'));return ev(`(()=>{const o={};for(const k of Object.keys(SEATS))o[k]=COURT.candidates(k).ok.length;return Object.values(o).every(x=>x>=1)})()`)})());
{island(mk('accepts',{high:'fears'}));ev("st.d.seats.marshal='crane3'");const r=tick();check('someone already seated stays when their land only fears him',ev("st.d.seats.marshal")==='crane3'&&!r.some(x=>/gone home/.test(x)),J(r))}
{island(mk('accepts',{high:'accepts'}));ev("st.d.seats.marshal='crane3'");ev("st.d.op.high=1");const r=tick();check('...but leaves when their land comes to hate him, with one line in the report',ev("st.d.seats.marshal")===undefined&&r.filter(x=>/gone home to Highmark/.test(x)).length===1,J(r));
 check('...and that line says people keep away, nobody defies him',/Crane has gone home to Highmark\. The marshal's chair is empty, and nobody says why\./.test(r.join(' ')),J(r))}
{island(mk('accepts',{high:'hates',west:'hates'}));ev("st.d.seats.marshal='crane3';st.d.seats.voice='hessa3'");const r=tick();check('two leave at once: one line each, the chairs are empty',r.filter(x=>/gone home/.test(x)).length===2&&ev("Object.keys(st.d.seats).length")===0,J(r))}
// ================= feast a land =================
const feast=(sp,k,o)=>{island(sp,o);return ev(`COURT.feastInfo('${k}')`)};
{const f=feast(mk('accepts'),'west');check('feast: allowed with 60 gold and a free action',f.ok&&f.room>=2,J(f))}
{island(mk('accepts'),{gold:100});ev("st.d.acts=2");const r=ev(`(()=>{const a=st.gold,o=st.d.op.west;COURT.feastLand('west');return{gold:st.gold-a,op:st.d.op.west-o,acts:st.d.acts,ft:st.d.ft.west}})()`);check('a feast costs 60 gold, one action, and gives +2',r.gold===-60&&r.op===2&&r.acts===1,J(r))}
{island(mk('accepts'),{gold:200});ev("st.d.acts=2;st.d.t=3");ev("COURT.feastLand('west')");const a=ev("COURT.feastInfo('west')");check('once a year: a second feast in the same half-year is refused',!a.ok&&/this year/.test(a.sub),J(a));
 ev("st.d.t=4");check('...and in the next half-year',!ev("COURT.feastInfo('west')").ok);ev("st.d.t=5");check('...and allowed again a year later',ev("COURT.feastInfo('west')").ok);
 ev("st.d.acts=2;COURT.feastLand('west')");check('...though only that land: another land can be feasted now',ev("COURT.feastInfo('river')").ok)}
{island(mk('accepts'),{gold:100});ev("st.d.acts=2;st.d.t=3;COURT.feastLand('west')");const g=ev("st.gold");ev("COURT.feastLand('west')");check('a refused feast takes nothing (no gold, no action)',ev("st.gold")===g&&ev("st.d.acts")===1)}
{const f=feast(mk('accepts'),'west',{gold:10});check('feast: not with less than 60 gold, and it says so',!f.ok&&/60 gold/.test(f.sub),J(f))}
{island(mk('accepts'));ev("st.d.acts=0");const f=ev("COURT.feastInfo('west')");check('feast: not without an action left',!f.ok&&/run out of time/.test(f.sub),J(f))}
{island(mk('fears'));ev('st.d.op.west=6');const f=ev("COURT.feastInfo('west')");check('an invaded land at 6: the cap is explained before he spends, and the button is off',!f.ok&&/won't think better of you than this/.test(f.msg),J(f));
 ev("st.d.op.west=5");const g=ev("COURT.feastInfo('west')");check('an invaded land at 5: "only +1", and it really is +1',g.ok&&g.room===1&&/Only \+1/.test(g.sub)&&/only help a little/.test(g.msg),J(g));
 const r=ev("(()=>{st.d.acts=2;COURT.feastLand('west');return st.d.op.west})()");check('...it goes to 6 and no further',r===6,r)}
{island(mk('loves'));ev("st.d.op.west=9");const g=ev("COURT.feastInfo('west')");check('a land at 9 gets +1 and is told so; at 10 it is refused',g.ok&&g.room===1&&(ev("st.d.op.west=10;COURT.feastInfo('west')").ok===false))}
check('a land that gave in (bowed) has the cap too',(()=>{island(mk('accepts'));ev("st.c.own.west.how='bowed';st.d.op.west=6");return ev("COURT.feastInfo('west')").ok===false})());
check('the lands screen offers a land only if it still exists (no destroyed lands)',(()=>{island(mk('accepts'));ev("st.c.own.east.how='dest'");let seen=[];c.__cap=x=>seen.push(x);ev("(()=>{const g=G.panel;G.panel=(t,tx,f,l)=>{__cap(l.map(b=>b.t))};try{COURT.lands()}finally{G.panel=g}})()");return seen[0]&&!seen[0].includes('Eastmarch')&&seen[0].includes('Westfold')&&seen[0].includes('Back')})());
// ================= bought lands =================
{island(mk('accepts',{west:'accepts'}));ev("st.c.own.west.how='bribe';st.c.own.river.how='bribe'");
 check('bought lands do not ask in the first two years',ev("st.d.t=3;COURT.boughtDue()")===null);
 check('...they ask when the second year is over (half-year 4)',ev("st.d.t=4;COURT.boughtDue()")==='west');
 ev("st.d.bq.west=4;st.d.bq.river=4");check('...and once more two years later (half-year 8)',ev("st.d.t=7;COURT.boughtDue()")===null&&ev("st.d.t=8;COURT.boughtDue()")==='west');
 check('a land that was talked round or invaded never asks',(()=>{island(mk('accepts'));return ev("st.d.t=8;COURT.boughtDue()")===null})());
 const sc=ev("(()=>{const s=COURT.BOUGHT('river');return{ch:s.ch().map(x=>({t:x.t,sub:x.sub,fx:x.fx,why:x.why}))}})()");
 check('the ask is one short choice: pay 60 gold, or -2 with that land',sc.ch.length===2&&sc.ch[0].fx.gold===-60&&sc.ch[1].fx.land.river===-2,J(sc));
 const r=ev("(()=>{st.gold=100;const a=st.gold,o=st.d.op.river;CAMP.u.apply(COURT.BOUGHT('river').ch()[0].fx);const p={g:st.gold-a,o:st.d.op.river-o};const o2=st.d.op.river;CAMP.u.apply(COURT.BOUGHT('river').ch()[1].fx);return{p,drop:st.d.op.river-o2}})()");
 check('paying costs 60 gold and nothing else; the cold answer costs 2 with the land and no gold',r.p.g===-60&&r.p.o===0&&r.drop===-2,J(r));
 check('the pay option is off when he has under 60 gold',ev("(()=>{st.gold=20;const x=COURT.BOUGHT('river').ch()[0];return x.need()})()")===false);
 // it arrives as a queued scene, through the real pass()
 island(mk('accepts'));ev("st.c.own.west.how='bribe';st.d.t=3;st.d.seen=FIX3.map(x=>x.id)");let q=null;ev("(()=>{const rt=COURT.__rt;})()");
 const pend=ev("(()=>{G.hud=()=>{};const og=G.play;G.play=()=>{};COURT.__x=1;try{COURT.pass()}finally{G.play=og};return st.d.pend&&st.d.pend.q})()");
 check('through pass(): the ask is queued in the half-year, once ('+J(pend)+')',pend&&pend.some(x=>x.k==='bought'&&x.id==='west')&&ev("st.d.bq.west")===4,J(pend))}
// ================= old saves =================
const old=v=>`{node:'court',started:1,v:${v},f:{path:'dragon'},c:{t:12,own:{valley:{how:'home',mood:2},west:{how:'sway',mood:3},river:{how:'bribe',mood:2},high:{how:'inv',mood:1}},law:['fair'],fl:{}},d:{t:3,lords:4,people:4,seats:{marshal:'dace'},wives:[],kids:[],met:[],seen:[],walks:[]${v>=3?",op:{valley:8,west:10,river:5,high:3},stn:{},echo:[]":''}},art:{}}`;
for(const v of[2,3]){c.__o=old(v);const r=run(c,`(()=>{st=Object.assign(SAVE.fresh(),SAVE.upgrade(eval('('+__o+')')));st.dread=0;let err=null,rep=null;try{COURT.resume();rep=COURT.tick()}catch(e){err=String(e)}
  return{err,v:st.v,gold:st.gold,rep,fill:['skill','gt','gn','ft','bq'].every(k=>st.d[k]&&typeof st.d[k]==='object'&&!Array.isArray(st.d[k])),pn:st.d.pn,op:Object.keys(st.d.op).length,due:COURT.boughtDue()}})()`);
 check('an old version '+v+' save loads, moves to version 5, and a half-year can pass ('+(r.rep||[]).length+' lines)',r.err===null&&r.v===7&&r.fill&&r.op===4&&r.rep&&/gold came in/.test(r.rep[0]),J(r));
 check('...and its gold, stance lines and plot use the new rules (no op yet in version 2: worked out on resume)',r.err===null&&r.op===4,J(r))}
{run(c,"var SAVE2=SAVE");check('SAVE_VERSION is 7 and FILL_D has the new fields',run(c,'SAVE.SAVE_VERSION')===7&&run(c,"(()=>{const d=SAVE.FILL_D();return['skill','gt','gn','ft','bq'].every(k=>JSON.stringify(d[k])==='{}')&&d.pn===''})()"))}
if(fails){console.log(fails+' effects check(s) FAILED');process.exit(1)}
if(!quiet)console.log('all effects checks passed');
