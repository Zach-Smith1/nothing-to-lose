// Light checks in Node, no browser: what each land thinks of him in chapter three (opinion, the four stances, old saves),
// and how the land changes are shown after a choice. Runs the game's own COURT / CAMP code.
//   node tests/lands_check.js [--quiet]       NTL_ROOT=<other checkout> runs the same checks on other code
const {load,run}=require('./nodeenv');
const c=load(),quiet=process.argv.includes('--quiet');let fails=0;
const check=(name,ok,info)=>{if(!ok)fails++;if(!quiet||!ok)console.log((ok?'ok   ':'FAIL ')+name+(ok?'':'  '+(info||'')))};
const J=x=>JSON.stringify(x);
// own: {land:[how,mood]}; opts: {law:[..], dread}. Returns {op, stance:{land:'loves'..}}
const ask=(own,opts={})=>{c.__a=[own,opts];return run(c,`(()=>{const[own,o]=__a;st.c={own:{},law:o.law||[],fl:{},heart:0,quiet:0};for(const k in own)st.c.own[k]={how:own[k][0],mood:own[k][1]};
  st.dread=o.dread||0;st.d={op:COURT.opInit()};const s={};for(const k in st.d.op)s[k]=COURT.stance(k);return{op:st.d.op,s}})()`)};
const one=(how,mood,opts)=>ask({west:[how,mood]},opts).op.west;
// ---- opinion from each way of winning (mood 2 = "accepts you")
check('talked round, mood 2: 1+4+2 = 7',one('sway',2)===7,one('sway',2));
check('the home valley counts as joined by choice',ask({valley:['home',2]}).op.valley===7);
check('bought: no bonus (5)',one('bribe',2)===5,one('bribe',2));
check('invaded: -1 (4)',one('inv',2)===4,one('inv',2));
check('gave in: -1 (4)',one('bowed',2)===4,one('bowed',2));
check('mood 0..3 gives 1, 3, 5, 7 before the bonus',[0,1,2,3].map(m=>one('bribe',m)).join()==='1,3,5,7',[0,1,2,3].map(m=>one('bribe',m)).join());
check('a land with no mood (very old save) counts as mood 1',ask({west:['sway',undefined]}).op.west===5);
// ---- laws and neighbors
check('fair law +1',one('bribe',2,{law:['fair']})===6);
check('open roads +1',one('bribe',2,{law:['open']})===6);
check('the count law -1',one('bribe',2,{law:['count']})===4);
check('widow +1 in a land that joined, +2 in an invaded land',one('bribe',2,{law:['widow']})===6&&one('inv',2,{law:['widow']})===6);
{const r=ask({high:['bribe',2],west:['dest',0]});const near=run(c,"CAMP.NEAR.high.includes('west')");
 check('next to a destroyed land: -1 (and a destroyed land has no opinion)',(near?r.op.high===4:r.op.high===5)&&r.op.west===undefined,J(r))}
// ---- clamping, and power never makes a land love him
check('opinion never goes above 10',one('sway',3,{law:['fair','widow','open']})===10,one('sway',3,{law:['fair','widow','open']}));
check('opinion never goes below 0',one('inv',0,{law:['count']})===0,one('inv',0,{law:['count']}));
check('an invaded land stops at 6 even with every kind law',one('inv',3,{law:['fair','widow','open']})===6,one('inv',3,{law:['fair','widow','open']}));
check('a land that gave in stops at 6',one('bowed',3,{law:['fair','open']})===6);
// ---- the four stances
const S=(how,mood,opts)=>ask({west:[how,mood]},opts).s.west;
check('op 7 or more loves',S('sway',2)==='loves'&&S('sway',3)==='loves');
check('op 3 to 6 accepts',S('bribe',2)==='accepts'&&S('bribe',1)==='accepts');
check('op 2 or less hates',S('bribe',0)==='hates'&&S('inv',0)==='hates',S('bribe',0)+' '+S('inv',0));
check('an invaded land that is not hostile fears him',S('inv',2)==='fears',S('inv',2));
check('a land that gave in fears him',S('bowed',2)==='fears');
check('the law of silence makes every land at 6 or less afraid, but not one that loves him',S('bribe',2,{law:['hush']})==='fears'&&S('sway',2,{law:['hush']})==='loves');
check('dread 18 makes a land that accepts him afraid',S('bribe',2,{dread:18})==='fears'&&S('bribe',2,{dread:17})==='accepts');
check('dread does not make a land that loves him afraid',S('sway',2,{dread:25})==='loves');
{const r=ask({west:['bribe',2],high:['dest',0]});const near=run(c,"CAMP.NEAR.west.includes('high')");check('next to a destroyed land fears him',near?r.s.west==='fears':true,J(r))}
check('the home valley never fears him just for what happened next door',(()=>{const r=ask({valley:['home',2],west:['dest',0],river:['dest',0],high:['dest',0],fen:['dest',0],abbey:['dest',0],snow:['dest',0],east:['dest',0]});return r.op.valley===7&&r.s.valley==='loves'})(),J(ask({valley:['home',2],east:['dest',0]})));
check('the four helpers agree with stance()',run(c,`(()=>{st.c={own:{west:{how:'sway',mood:3}},law:[],fl:{}};st.dread=0;st.d={op:{west:9}};return COURT.loves('west')&&!COURT.accepts('west')&&!COURT.fears('west')&&!COURT.hates('west')})()`));
// ---- the fixture from the design: 6 lands talked round, 1 invaded
{const own={valley:['home',2],west:['sway',2],river:['sway',2],high:['sway',2],fen:['sway',2],abbey:['sway',2],snow:['inv',2]};const r=ask(own);const n=s=>Object.values(r.s).filter(x=>x===s).length;
 check('6 lands talked round and 1 invaded: 6 love him, 1 fears him',n('loves')===6&&n('fears')===1&&n('accepts')===0&&n('hates')===0,J(r.s))}
// ---- saving: version, defaults, old saves (the save code is inside game.js's block, so its few lines are run here on their own)
const src=require('fs').readFileSync(require('path').join(process.env.NTL_ROOT||require('path').join(__dirname,'..'),'game.js'),'utf8').split('\n');
const a=src.findIndex(l=>l.startsWith('const SAVE_VERSION')),b=src.findIndex(l=>l.startsWith('function upgrade'));
const fr=src.find(l=>l.startsWith('const fresh='));c.__save=fr+'\n'+src.slice(a,b+1).join('\n');run(c,'var SAVE=(()=>{'+c.__save+';return{SAVE_VERSION,FILL_C,FILL_D,FILL_E,upgrade,fresh}})()');
check('SAVE_VERSION is 7',run(c,'SAVE.SAVE_VERSION')===7);
check('FILL_D has op and echo, FILL_C has firstWon',run(c,'(()=>{const d=SAVE.FILL_D(),k=SAVE.FILL_C();return JSON.stringify(d.op)==="{}"&&Array.isArray(d.echo)&&k.firstWon===""})()'));
{c.__g=null;const r=run(c,`(()=>{const old={node:'court',started:1,v:2,f:{path:'dragon'},c:{t:12,own:{valley:{how:'home',mood:2},west:{how:'sway',mood:3},river:{how:'inv',mood:1}},law:['fair'],fl:{}},d:{t:3,lords:4,people:4,seats:{}},art:{}};
  const s=SAVE.upgrade(JSON.parse(JSON.stringify(old)));return{v:s.v,op:s.d.op,echo:s.d.echo,fw:s.c.firstWon,lords:s.d.lords}})()`);
 check('an old chapter-three save (no op) loads with empty op, echo and firstWon filled in and the version raised',r.v===7&&JSON.stringify(r.op)==='{}'&&Array.isArray(r.echo)&&r.fw===''&&r.lords===4,J(r))}
{const r=run(c,`(()=>{st=Object.assign(SAVE.fresh(),SAVE.upgrade({node:'court',started:1,v:2,f:{path:'dragon'},c:{t:12,own:{valley:{how:'home',mood:2},west:{how:'sway',mood:3},river:{how:'inv',mood:1}},law:['fair'],fl:{}},d:{t:3,lords:4,people:4,seats:{},wives:[],kids:[],met:[],seen:[],walks:[]},art:{}}));
  st.dread=0;const want=JSON.stringify(COURT.opInit());let err=null;try{COURT.resume()}catch(e){err=String(e)}return{want,got:JSON.stringify(st.d.op),err}})()`);
 check('resuming an old chapter-three save works the opinions out from how each land was won',r.got===r.want&&r.got!=='{}',J(r));
 check('...and the numbers are right (valley 7+1, Westfold 9+1 capped at 10, invaded Rivermouth 1+2-1+1 = 3)',r.got==='{"valley":8,"west":10,"river":3}',r.got)}
{const r=run(c,`(()=>{st=Object.assign(SAVE.fresh(),{f:{fox:'free',path:'dragon',camp:'none',perrin:'serves',bram:'serves'},name:'T',army:900,renown:5,dread:5,started:1,gold:50});CAMP.start();
  const o=st.c.own;for(const k of['west','river','high','fen','abbey','snow'])o[k]={how:'sway',mood:2};o.east={how:'inv',mood:2};
  st.c.from=null;let err=null;try{COURT.start()}catch(e){err=String(e)}return{err,op:st.d&&st.d.op,echo:st.d&&st.d.echo}})()`);
 check('starting chapter three works the opinions out once',r.err===null&&r.op&&r.op.west===7&&r.op.east===4&&Array.isArray(r.echo),J(r))}
// ================= T2: showing the effects =================
// a chapter-three state: lands = {land:[how,mood,op]}. ch2 = true builds a chapter-two state (no st.d) instead
let LAST=null;
const world=(lands,ch2)=>{LAST=[lands,ch2];c.__w=[lands,!!ch2];run(c,`(()=>{const[l,two]=__w;st.f={path:'necromancer'};st.dread=0;st.gold=100;st.c={own:{},law:[],fl:{},levy:0,heart:0,quiet:0,px:{},weak:{},sworn:{}};
  for(const k in l)st.c.own[k]={how:l[k][0],mood:l[k][1]};if(two){st.d=null}else{st.d={op:{},lords:5,people:5,wives:[],kids:[],courage:1,fx:0,seen:[],seats:{},stn:{},met:[]};for(const k in l)if(l[k][0]!=='dest')st.d.op[k]=l[k][2]}})()`)};
// runs fx through the game's own apply and returns the line shown under the choice
const shown=fx=>{world(...LAST);c.__fx=fx;return run(c,`(()=>{const a=CAMP.u.nums();CAMP.u.apply(__fx);return CAMP.u.chip(a,CAMP.u.nums())})()`)};
const W5={west:['sway',2,7],river:['sway',2,7],high:['bribe',2,5],fen:['sway',2,7],abbey:['sway',2,7]};
world(W5);
check('chapter three: a land change shows the land and the number',shown({land:{west:2}})==='+2 Westfold',shown({land:{west:2}}));
check('...and a drop shows a minus',shown({land:{west:-1}}).includes('\u22121 Westfold'));
check('a land change sits after the numbers it already showed',shown({gold:20,lords:-1,land:{river:1}})==='+20 gold   \u22121 with the lords   +1 Rivermouth',shown({gold:20,lords:-1,land:{river:1}}));
check('3 changes are all listed',shown({land:{west:1,river:1,high:1}}).split('   ').length===3);
{const r=shown({gold:20,land:{west:1,river:1,high:1,fen:1}});check('gold, then lands; 5 changes fold into 3: gold, one land, "+1 with 3 lands"',r.split('   ').length===3&&r.endsWith('+1 with 3 lands')&&r.startsWith('+20 gold'),r)}
{const r=shown({land:{west:1,river:-1,high:1,fen:1,abbey:-1}});check('lands that went both ways fold into "N lands changed"',r.split('   ').length===3&&r.endsWith('3 lands changed'),r)}
{const r=shown({gold:10,renown:1,dread:1,lords:1,people:1,fear:0});check('a plain change with no lands is cut to 3 as well (the rest fold)',r.split('   ').length===3&&r.endsWith('3 more changes'),r)}
{const r=shown({gold:-20,lords:1,people:1,land:{river:1}});check('a land change is never folded away by the numbers: gold, lords, then the land',r==='\u221220 gold   +1 with the lords   +1 Rivermouth',r)}
check('a land at the top can\'t go up, so it shows nothing',(()=>{world({west:['sway',3,10]});return shown({land:{west:2}})===''})());
{let bad=0;const fxs=[{gold:5,army:5,levy:3,renown:1,dread:1,lords:1,people:1,land:{west:1,river:1,high:1}},{land:{west:1,river:-1,high:2}},{lands:1},{lands:-1,gold:-10}];
 for(const f of fxs){world(W5);const r=shown(f);if(r.split('   ').filter(Boolean).length>3)bad++}
 check('never more than 3 changes after any choice',bad===0,bad)}
check('"lands" moves every land in chapter three by that amount',(()=>{world(W5);return JSON.stringify(run(c,"(()=>{CAMP.u.apply({lands:1});return st.d.op})()"))===JSON.stringify({west:8,river:8,high:6,fen:8,abbey:8})})());
check('a land he invaded can\'t be pushed above 6, but can drop',(()=>{world({west:['inv',2,5],river:['inv',2,6]});run(c,"CAMP.u.apply({land:{west:5,river:2}})");const a=run(c,"JSON.stringify(st.d.op)");run(c,"CAMP.u.apply({land:{west:-9}})");return a==='{"west":6,"river":6}'&&run(c,"st.d.op.west")===0})());
check('a destroyed land is ignored (no opinion to change)',(()=>{world({west:['dest',0],river:['sway',2,7]});return shown({land:{west:2}})===''&&run(c,"st.d.op.west")===undefined})());
// chapter two: mood, in words
const W2={west:['sway',1],river:['bribe',2],high:['sway',2],fen:['sway',0],abbey:['dest',0],king:['sway',2]};
world(W2,true);
check('chapter two: a mood change is said in words',shown({m:{west:1}})==='Westfold likes you more',shown({m:{west:1}}));
check('chapter two: a drop in words',shown({m:{river:-1}})==='Rivermouth likes you less',shown({m:{river:-1}}));
check('chapter two: no numbers for lands',!/\d/.test(shown({m:{west:1,river:-1}})),shown({m:{west:1,river:-1}}));
check('chapter two: gold and a land together',shown({gold:20,m:{west:1}})==='+20 gold   Westfold likes you more');
{world(W2,true);const r=shown({mood:1});check('chapter two: every land going up (4 changes) shows 2 and folds the rest ("2 lands like you more")',r==='Westfold likes you more   Rivermouth likes you more   2 lands like you more',r)}
check('chapter two: a destroyed land or the King\'s own entry shows nothing',(()=>{world(W2,true);return shown({m:{abbey:1,king:1}})===''})());
check('chapter two: a land that has just been won is not a "change"',(()=>{world(W2,true);c.__x=1;return run(c,"(()=>{const a=CAMP.u.nums();st.c.own.snow={how:'inv',mood:1};return CAMP.u.chip(a,CAMP.u.nums())})()")===''})());
check('numbers alone read as they always did',(()=>{world(W2,true);return shown({gold:20,lords:0,renown:2})==='+20 gold   +2 renown'})());
// ---- the list of lands in Your court, and the half-year line
const rowsOf=()=>run(c,"(()=>{let out;const g=G.sheet;G.sheet=(t,gr)=>{out=gr};try{COURT.sheet()}catch(e){}G.sheet=g;return out})()");
{world({valley:['home',2,8],west:['sway',2,7],river:['inv',2,4],high:['dest',0,0],fen:['bribe',1,3],east:['bribe',0,1]});
 const gr=rowsOf(),L=gr&&gr.find(g=>g[0]==='The lands'),t=L&&L[1].map(r=>r.join(': '));
 check('Your court has a "The lands" section, one row per land',!!L&&L[1].filter(r=>r[0]).length===6,J(t));
 check('a land that loves him: "Loves you. Joined you by choice."',t&&t.includes('Westfold: Loves you. Joined you by choice.'),J(t));
 check('an invaded land says so',t&&t.includes('Rivermouth: Fears you. You invaded them.'),J(t));
 check('a bought land says so',t&&t.includes('Sallow Fen: Accepts you. You bought them.'),J(t));
 check('a land that hates him says so',t&&t.includes('Eastmarch: Hates you. You bought them.'),J(t));
 check('a destroyed land says nobody lives there',t&&t.includes('Highmark: Nobody lives here now.'),J(t))}
{world({west:['sway',2,5],river:['sway',2,5],high:['sway',2,5],fen:['sway',2,5]});
 const go=(op,was)=>{c.__o=[op,was];return run(c,`(()=>{const[op,was]=__o;st.d.op=op;st.d.stn=was;return COURT.stanceLine()})()`)};
 const acc={west:'accepts',river:'accepts',high:'accepts',fen:'accepts'};
 check('no stance change, no line',go({west:5,river:5,high:5,fen:5},acc)===null);
 check('a land that starts to hate him: "Sallow Fen hates you now. Their taxes will come in late."',go({west:5,river:5,high:5,fen:2},acc)==='Sallow Fen hates you now. Their taxes will come in late.',go({west:5,river:5,high:5,fen:2},acc));
 check('a land that comes to love him gets its own line',/^Westfold loves you now\./.test(go({west:8,river:5,high:5,fen:5},acc)));
 check('the biggest change wins, and only one line is given',go({west:8,river:5,high:5,fen:1},acc).startsWith('Sallow Fen hates')&&!go({west:8,river:5,high:5,fen:1},acc).includes('Westfold'));
 check('no earlier stances (an old save) means no line, and they are taken from now on',go({west:8,river:5,high:5,fen:5},{})===null&&run(c,"COURT.stances().west")==='loves');
 check('a land that stops loving him says so',/doesn't love you the way they did/.test(go({west:5,river:5,high:5,fen:5},{west:'loves',river:'accepts',high:'accepts',fen:'accepts'})))}
// ---- the existing choices that now change a land's opinion (their text already names or clearly concerns the land)
{const ids=[],bad=[];const F=run(c,`(()=>{st.f={path:'necromancer',fox:'free',camp:'none',perrin:'serves',bram:'serves'};st.c={own:{},law:[],fl:{},levy:0,heart:0,quiet:0};st.dread=0;
  const out=[];const walk=(id,ch)=>{for(const x of ch||[]){const f=x.fx;if(f&&f.land)out.push({id,t:x.t,land:f.land})}};
  for(const e of EV3){let ch;try{ch=typeof e.ch==='function'?e.ch():e.ch}catch(_){continue}walk(e.id,ch)}
  for(const k in SUITORS)if(SUITORS[k].wed&&SUITORS[k].wed.land)out.push({id:'wed:'+k,t:'marry '+SUITORS[k].name,land:SUITORS[k].wed.land});
  for(const p of PEOPLE3)if(p.land)out.push({id:'seat:'+p.id,t:'name '+p.name+' to the council',land:{[p.land]:1}});return out})()`);
 const keys=run(c,"Object.keys(LAND)");
 for(const f of F)for(const k in f.land)if(!keys.includes(k)||k==='king')bad.push(f.id+':'+k);
 check('every choice that changes a land names a real land ('+F.length+' choices: '+[...new Set(F.map(f=>f.id))].join(', ')+')',F.length>=15&&bad.length===0,J(bad));
 // each one shows that land's name in the line under the choice
 let miss=[];for(const f of F){world({valley:['home',2,5],west:['sway',2,5],river:['sway',2,5],high:['sway',2,5],fen:['sway',2,5],abbey:['sway',2,5],snow:['sway',2,5],east:['sway',2,5]});
  const r=shown({land:f.land}),names=Object.keys(f.land).map(k=>run(c,`LAND['${k}'].name.replace(/^(The|Your) /,'')`));if(!names.every(n=>r.toLowerCase().includes(n.toLowerCase())||/with \d+ lands/.test(r)))miss.push(f.id+' '+f.t+' -> '+r)}
 check('each of them shows the land in its result line',miss.length===0,J(miss.slice(0,3)))}
if(fails){console.log(fails+' lands check(s) FAILED');process.exit(1)}
if(!quiet)console.log('all lands checks passed');
