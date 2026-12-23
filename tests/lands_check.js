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
check('the four helpers agree with stance()',run(c,`(()=>{st.c={own:{west:{how:'sway',mood:3}},law:[],fl:{}};st.dread=0;st.d={op:{west:9}};return COURT.loves('west')&&!COURT.accepts('west')&&!COURT.fears('west')&&!COURT.hates('west')})()`));
// ---- the fixture from the design: 6 lands talked round, 1 invaded
{const own={valley:['home',2],west:['sway',2],river:['sway',2],high:['sway',2],fen:['sway',2],abbey:['sway',2],snow:['inv',2]};const r=ask(own);const n=s=>Object.values(r.s).filter(x=>x===s).length;
 check('6 lands talked round and 1 invaded: 6 love him, 1 fears him',n('loves')===6&&n('fears')===1&&n('accepts')===0&&n('hates')===0,J(r.s))}
// ---- saving: version, defaults, old saves (the save code is inside game.js's block, so its few lines are run here on their own)
const src=require('fs').readFileSync(require('path').join(process.env.NTL_ROOT||require('path').join(__dirname,'..'),'game.js'),'utf8').split('\n');
const a=src.findIndex(l=>l.startsWith('const SAVE_VERSION')),b=src.findIndex(l=>l.startsWith('function upgrade'));
const fr=src.find(l=>l.startsWith('const fresh='));c.__save=fr+'\n'+src.slice(a,b+1).join('\n');run(c,'var SAVE=(()=>{'+c.__save+';return{SAVE_VERSION,FILL_C,FILL_D,upgrade,fresh}})()');
check('SAVE_VERSION is 3',run(c,'SAVE.SAVE_VERSION')===3);
check('FILL_D has op and echo, FILL_C has firstWon',run(c,'(()=>{const d=SAVE.FILL_D(),k=SAVE.FILL_C();return JSON.stringify(d.op)==="{}"&&Array.isArray(d.echo)&&k.firstWon===""})()'));
{c.__g=null;const r=run(c,`(()=>{const old={node:'court',started:1,v:2,f:{path:'dragon'},c:{t:12,own:{valley:{how:'home',mood:2},west:{how:'sway',mood:3},river:{how:'inv',mood:1}},law:['fair'],fl:{}},d:{t:3,lords:4,people:4,seats:{}},art:{}};
  const s=SAVE.upgrade(JSON.parse(JSON.stringify(old)));return{v:s.v,op:s.d.op,echo:s.d.echo,fw:s.c.firstWon,lords:s.d.lords}})()`);
 check('an old chapter-three save (no op) loads with empty op, echo and firstWon filled in and the version raised',r.v===3&&JSON.stringify(r.op)==='{}'&&Array.isArray(r.echo)&&r.fw===''&&r.lords===4,J(r))}
{const r=run(c,`(()=>{st=Object.assign(SAVE.fresh(),SAVE.upgrade({node:'court',started:1,v:2,f:{path:'dragon'},c:{t:12,own:{valley:{how:'home',mood:2},west:{how:'sway',mood:3},river:{how:'inv',mood:1}},law:['fair'],fl:{}},d:{t:3,lords:4,people:4,seats:{},wives:[],kids:[],met:[],seen:[],walks:[]},art:{}}));
  st.dread=0;const want=JSON.stringify(COURT.opInit());let err=null;try{COURT.resume()}catch(e){err=String(e)}return{want,got:JSON.stringify(st.d.op),err}})()`);
 check('resuming an old chapter-three save works the opinions out from how each land was won',r.got===r.want&&r.got!=='{}',J(r));
 check('...and the numbers are right (valley 7+1, Westfold 9+1 capped at 10, invaded Rivermouth 1+2-1+1 = 3)',r.got==='{"valley":8,"west":10,"river":3}',r.got)}
{const r=run(c,`(()=>{st=Object.assign(SAVE.fresh(),{f:{fox:'free',path:'dragon',camp:'none',perrin:'serves',bram:'serves'},name:'T',army:900,renown:5,dread:5,started:1,gold:50});CAMP.start();
  const o=st.c.own;for(const k of['west','river','high','fen','abbey','snow'])o[k]={how:'sway',mood:2};o.east={how:'inv',mood:2};
  st.c.from=null;let err=null;try{COURT.start()}catch(e){err=String(e)}return{err,op:st.d&&st.d.op,echo:st.d&&st.d.echo}})()`);
 check('starting chapter three works the opinions out once',r.err===null&&r.op&&r.op.west===7&&r.op.east===4&&Array.isArray(r.echo),J(r))}
if(fails){console.log(fails+' lands check(s) FAILED');process.exit(1)}
if(!quiet)console.log('all lands checks passed');
