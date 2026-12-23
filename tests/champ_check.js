// Light checks in Node, no browser: chapter four's champion picker (war.js, act4.js). It reads only the handover record,
// uses no randomness, and has to give two men, taken up by two different rival powers, on every path and in every edge case.
//   node tests/champ_check.js [--quiet] [--report]
const fs=require('fs'),path=require('path'),{load,run}=require('./nodeenv');
const ROOT=process.env.NTL_ROOT||path.join(__dirname,'..');
const c=load(),quiet=process.argv.includes('--quiet'),report=process.argv.includes('--report');let fails=0;
const check=(name,ok,info)=>{if(!ok)fails++;if(!quiet||!ok)console.log((ok?'ok   ':'FAIL ')+name+(ok?'':'  '+(info||'')))};
const J=x=>JSON.stringify(x),ev=code=>run(c,code);
const gsrc=fs.readFileSync(path.join(ROOT,'game.js'),'utf8').split('\n');
const a0=gsrc.findIndex(l=>l.startsWith('const SAVE_VERSION')),b0=gsrc.findIndex(l=>l.startsWith('function upgrade'));
run(c,'var SAVE=(()=>{'+gsrc.find(l=>l.startsWith('const fresh='))+'\n'+gsrc.slice(a0,b0+1).join('\n')+';return{SAVE_VERSION,FILL_C,FILL_D,FILL_E,upgrade,fresh}})()');
const ALL=['valley','west','river','high','fen','abbey','snow','east'];
const island=(spec,o={})=>{c.__i=[spec,o];return run(c,`(()=>{const[spec,o]=__i;st=Object.assign(SAVE.fresh(),{f:{fox:'free',path:o.path||'dragon',camp:'none',perrin:'serves',bram:'serves'},name:'T',army:900,renown:5,dread:0,started:1,gold:o.gold??100});CAMP.start();
  const own=st.c.own;for(const k in own)if(k!=='valley')delete own[k];const OP={loves:9,accepts:5,fears:5,hates:1};
  for(const k in spec)own[k]={how:k==='valley'?'home':spec[k]==='fears'?'inv':'sway',mood:2};st.c.from=null;st.c.law=o.law||[];Object.assign(st.c.fl,o.fl||{});COURT.start();
  st.d.op={};for(const k in spec)st.d.op[k]=OP[spec[k]];st.d.stn=COURT.stances();st.d.lords=5;st.d.people=5;st.d.t=o.t||0;st.gold=o.gold??200;
  st.d.wives=(o.wives||[]).slice();st.d.kids=Array(o.kids||0).fill({name:'Wren',sex:'girl',t:0});if(o.code)eval(o.code);return 1})()`)};
const mk=(def,over)=>{const o={};ALL.forEach(k=>o[k]=def);return{...o,...over}};
const pick=rec=>{c.__r=rec;return run(c,'pickChamps(JSON.parse(__r0=JSON.stringify(__r)))')};
const rec0=(spec,o)=>{island(spec,o);return JSON.parse(J(ev('COURT.carry()')))};
const MEN=['Hal Perrin','Garret','Jory Quay','Edwin Crane','Moss','Brother Aldo','Brann','Piers','Davy Mill','Dov','Kit Holt','Aldo','Ivo','Sander','Wick','Aron','Ned'];
const ownPower={necromancer:'crown',dragon:'dragon',sorcerer:'wizards'};
const sane=(label,rec)=>{const r=pick(rec),bad=[];
 for(const k of['one','two']){const m=r[k];if(!m||!m.name||!m.who||!Array.isArray(m.did)||m.did.length!==2||m.did.some(x=>!x||x.length<10)||!m.power||!m.can||!m.powerLine||typeof m.need!=='number'||typeof m.talk!=='number')bad.push(k+' incomplete');else if(!MEN.includes(m.name))bad.push(k+' not a known man: '+m.name);
  if(m&&/\b(she|daughter|a girl|queen)\b/i.test(m.who+' '+m.did.join(' ')))bad.push(k+' female word')}
 if(r.one&&r.two){if(r.one.power===r.two.power&&rec.dragonAlive!==false)bad.push('same power');if([r.one.power,r.two.power].includes(ownPower[rec.path]))bad.push('teacher\'s own power');if(r.one.name===r.two.name)bad.push('same man')}
 const same=J(pick(rec))===J(r)&&J(pick(JSON.parse(J(rec))))===J(r);if(!same)bad.push('not the same twice');
 check(`${label}: two men, two different rival powers, never the teacher's, same answer twice`,bad.length===0,J(bad));return r};

// ================= 1. every path, every land as the lowest =================
for(const path of['necromancer','dragon','sorcerer'])for(const low of ALL){const rec=rec0(mk('accepts',{[low]:'hates'}),{path});const r=sane(`${path}, ${low} lowest`,rec);
 check(`   ...rule two: the heir of ${low}, striking ${low} first`,r.one.rule===2&&r.one.land===low&&r.one.first===low,J([r.one.rule,r.one.land,r.one.first]))}
// ================= 2. which powers rise =================
{const want={necromancer:['wizards','dragon'],dragon:['crown','wizards'],sorcerer:['crown','dragon']};
 for(const p in want){const r=pick(rec0(mk('accepts',{fen:'hates'}),{path:p}));check(`${p}: champion one is taken up by ${want[p][0]}, champion two by ${want[p][1]}`,r.one.power===want[p][0]&&r.two.power===want[p][1],J([r.one.power,r.two.power]))}
 const rec=rec0(mk('accepts',{fen:'hates'}),{path:'necromancer'});rec.dragonAlive=false;const r=sane('necromancer, the dragon dead: the wizards take both',rec);check('   ...both are wizards\' men',r.one.power==='wizards'&&r.two.power==='wizards',J(r.powers));
 const rec2=rec0(mk('accepts',{fen:'hates'}),{path:'sorcerer'});rec2.dragonAlive=false;const r2=pick(rec2);check('sorcerer, the dragon dead: the crown takes both',r2.one.power==='crown'&&r2.two.power==='crown')}
// ================= 3. rule one: a destroyed land =================
{const rec=rec0(mk('accepts',{fen:'hates'}),{path:'dragon',code:"st.c.own.west.how='dest';st.c.own.fen.how='dest'"});const r=sane('west and fen destroyed',rec);
 check('the survivor of the biggest destroyed land (Westfold, 9 people against 4): Davy Mill',r.one.rule===1&&r.one.name==='Davy Mill'&&r.one.land==='west',J([r.one.name,r.one.land]));
 check('...he strikes first at the living neighbour that likes the king least, not at the ruins',rec.lands[r.one.first]&&!rec.dest.includes(r.one.first),J(r.one.first));
 check('...the ruins are listed (for the crown\'s +1 Need beside them)',J(r.one.ruins.sort())===J(['fen','west']),J(r.one.ruins));
 const every=['west','river','high','fen','abbey','snow','east'].map(k=>{const rr=rec0(mk('accepts'),{path:'dragon',code:`st.c.own.${k}.how='dest'`});const o=pick(rr).one;return[k,o.rule,o.name]});
 check('each land, when destroyed, gives its own survivor',J(every.map(x=>x[2]))===J(['Davy Mill','Dov','Kit Holt','Moss','Aldo','Ivo','Piers']),J(every));
 const none=rec0(mk('accepts'),{path:'dragon',code:"for(const k of ['west','river','high','fen','abbey','snow','east'])st.c.own[k].how='dest'"});const rn=sane('everything but the valley destroyed',none);check('...the survivor still strikes somewhere that exists (the valley)',rn.one.first==='valley',rn.one.first)}
// ================= 4. rule two: ties =================
{const mkTie=(how)=>{const rec=rec0(mk('accepts',{west:'hates',river:'hates'}),{path:'dragon'});rec.lands.west.how=how[0];rec.lands.river.how=how[1];return pick(rec).one.land};
 check('tie on opinion: how the land was won decides, worst first (invaded before bought before persuaded)',mkTie(['bribe','inv'])==='river'&&mkTie(['sway','bribe'])==='river'&&mkTie(['inv','bribe'])==='west'&&mkTie(['bowed','bribe'])==='west'&&mkTie(['home','sway'])==='river');
 check('...then the bigger population (Rivermouth 14 against Westfold 9)',mkTie(['sway','sway'])==='river');
 const rec=rec0(mk('accepts',{high:'hates',abbey:'hates'}),{path:'dragon'});rec.lands.high.how='sway';rec.lands.abbey.how='sway';const lo=pick(rec).one.land;
 check('...then the order of the lands (Highmark 6 people, Greywater 8: Greywater is bigger)',lo==='abbey',lo);
 const rec3=rec0(mk('accepts',{fen:'hates',east:'hates'}),{path:'dragon'});rec3.lands.fen.how='sway';rec3.lands.east.how='sway';rec3.lands.fen.op=2;rec3.lands.east.op=2;check('...a lower opinion beats everything else',(()=>{rec3.lands.east.op=1;return pick(rec3).one.land==='east'})())}
// ================= 5. rule three: every land loves him =================
{for(const p of['necromancer','dragon','sorcerer']){const rec=rec0(mk('loves'),{path:p});const r=sane(`${p}, every land loves him`,rec);const src={crown:'valley',wizards:'river',dragon:'snow'}[r.one.power];
  check(`   ...Sander, Need -1, striking where his power lives (${src})`,r.one.rule===3&&r.one.name==='Sander'&&r.one.need===-1&&r.one.first===src&&r.one.land===null,J([r.one.name,r.one.need,r.one.first]))}
 const rec=rec0(mk('loves'),{path:'necromancer',code:"st.c.own.river.how='dest'"});const r=sane('every land loves him but Rivermouth burned',rec);check('...the one that burned still comes first: its survivor, not Sander',r.one.name==='Dov'&&r.one.rule===1);
 const rec2=rec0(mk('loves',{west:'accepts'}),{path:'necromancer'});check('one land at 5 is enough to end rule three',pick(rec2).one.rule===2&&pick(rec2).one.name==='Garret');
 const rec3=rec0(mk('loves'),{path:'necromancer'});rec3.lands.river=undefined;delete rec3.lands.river;const r3=pick(rec3);check('rule three and the wizards\' home Rivermouth missing: strikes somewhere that exists',!!rec3.lands[r3.one.first],r3.one.first)}
// ================= 6. no land conquered =================
{const rec=rec0({valley:'accepts'},{path:'dragon'});const r=sane('only the valley, no land conquered',rec);check('...the valley\'s heir, using the "left it" wording (not "banner")',r.one.name==='Hal Perrin'&&!/banner/.test(r.one.did.join(' ')),J(r.one.did));
 for(const how of['sway','bribe']){const rec=rec0(mk('accepts',{west:'hates'}),{path:'dragon'});rec.lands.west.how=how;const r=pick(rec).one;check(`a ${how} land: "what he did to them" uses chapter three's words`,r.did.length===2&&(how==='sway'?/promised a lot, and then got busy|talked/.test(r.did.join(' ')):/bought/.test(r.did.join(' '))),J(r.did))}}
// ================= 7. what he did to them =================
{const rec=rec0(mk('accepts',{west:'hates'}),{path:'dragon'});rec.lands.west.how='inv';let r=pick(rec).one;check('an invaded land: "Your banner hangs over his grandmother\'s fields"',/banner hangs over his grandmother's fields/.test(r.did[0]),J(r.did));
 rec.gatesPow='west';r=pick(rec).one;check('...with a gate forced by power there, the second line says so',/forced its gate with power/.test(r.did[1]),J(r.did));
 rec.gatesPow='fen';r=pick(rec).one;check('...a gate forced somewhere else changes nothing here',!/forced its gate/.test(r.did[1]),J(r.did));
 const lines=[];for(const k of ALL)for(const how of['inv','bowed','bribe','sway','home']){const q=rec0(mk('accepts',{[k]:'hates'}),{path:'dragon'});q.lands[k].how=how;lines.push(pick(q).one.did.join(' '))}
 check('every land with every way of winning it: two plain sentences, nothing blank or undefined',lines.every(l=>l.length>30&&!/undefined|NaN|\[object/.test(l)),lines.find(l=>/undefined|NaN|\[object/.test(l)))}
// ================= 8. champion two =================
{const wick=rec0(mk('accepts',{fen:'hates'}),{path:'dragon',fl:{wickGone:1}});let r=sane('Wick was sent away (dragon path)',wick);check('   ...Wick is champion two, taken up by the wizards, found at the school across the sea (the isles)',r.two.name==='Wick'&&r.two.rule===1&&r.two.power==='wizards'&&/isles/.test(pick(wick).two.found||''),J(r.two));
 const w2=rec0(mk('accepts',{fen:'hates'}),{path:'necromancer',fl:{wickGone:1}});r=sane('Wick was sent away (necromancer path)',w2);check('   ...taken up by the dragon, and one line says how she found him across the sea',r.two.name==='Wick'&&r.two.power==='dragon'&&/dragon found him there/.test(r.two.found),J(r.two.found));
 const w3=rec0(mk('accepts',{fen:'hates'}),{path:'sorcerer',fl:{wickGone:1}});r=sane('Wick was sent away (sorcerer path)',w3);check('   ...on the sorcerer path the wizards are never mentioned anywhere',!/wizard|isles/i.test(J(r)),J(r).slice(0,300));
 for(const f of['wickHeir','wickFriend']){const rec=rec0(mk('accepts',{fen:'hates'}),{path:'dragon',fl:{[f]:1}});const r=sane('Wick as '+f,rec);check('   ...cannot be a champion',r.two.name!=='Wick'&&r.one.name!=='Wick',r.two.name)}
 const aron=rec0(mk('accepts',{fen:'hates'}),{path:'dragon',code:"st.d.gk='west'"});r=sane('a gate was forced with power',aron);check('   ...Aron, the boy on the wall, talk -2, from the land whose gate it was',r.two.name==='Aron'&&r.two.talk===-2&&r.two.first==='west'&&/kept count|counting/.test(r.two.who+r.two.did.join(' ')),J(r.two));
 const both=rec0(mk('accepts',{fen:'hates'}),{path:'dragon',fl:{wickGone:1},code:"st.d.gk='west'"});check('Wick before Aron when both are true',pick(both).two.name==='Wick');
 for(const[how,t,n]of[['open',4,-1],['bread',1,0],['shut',-1,1]]){const rec=rec0(mk('accepts',{fen:'hates'}),{path:'dragon',code:`st.d.gb={k:'east',how:'${how}'}`});const r=sane('the boy at the gate, '+how,rec);check(`   ...Ned: talk ${t}, Need ${n}, strikes at his lord's land (east)`,r.two.name==='Ned'&&r.two.talk===t&&r.two.need===n&&r.two.first==='east',J([r.two.name,r.two.talk,r.two.need,r.two.first]))}
 const nogb=rec0(mk('accepts',{fen:'hates'}),{path:'dragon'});r=pick(nogb);check('the boy scene never played (an old save): Ned all the same, treated as "shut", at the land that likes him least but the valley',r.two.name==='Ned'&&r.two.need===1&&r.two.first==='fen',J(r.two))}
// ================= 9. councillors, wives =================
{const rec=rec0(mk('accepts',{river:'hates'}),{path:'dragon',code:"st.d.seats={steward:'dorrit',marshal:'dace'}"});let r=pick(rec).one;check('a councillor from his land who has gone sour (opinion 4 or less) goes home for the war',r.councillor&&r.councillor.name==='Madam Dorrit'&&r.councillor.goes===true,J(r.councillor));
 const rec2=rec0(mk('accepts',{river:'accepts'}),{path:'dragon',code:"st.d.seats={steward:'dorrit',marshal:'dace'}"});rec2.lands.river.op=4;rec2.lands.west.op=9;const r2=pick(rec2).one;check('...at 5 or more they stay',(()=>{const q=rec0(mk('loves',{river:'accepts'}),{path:'dragon',code:"st.d.seats={steward:'dorrit'}"});q.lands.river.op=5;q.lands.river.op=5;const o=pick(q).one;return o.land==='river'&&o.councillor&&o.councillor.goes===false})(),J(r2.councillor));
 const rc=rec0(mk('accepts',{high:'hates'}),{path:'dragon',code:"st.d.seats={marshal:'crane3'}"});check('Lord Crane is Sergeant Holt by then, and Holt is from Highmark',pick(rc).one.councillor&&pick(rc).one.councillor.name==='Sergeant Holt',J(pick(rc).one.councillor));
 const kin=rec0(mk('accepts',{river:'hates'}),{path:'dragon',code:"st.d.wives=['mirelle']"});check('Mirelle and Rivermouth: kin',pick(kin).one.kin===true);
 const kin2=rec0(mk('accepts',{abbey:'hates'}),{path:'dragon',code:"st.d.wives=['odile']"});check('Odile and Greywater: kin; another wife: not',pick(kin2).one.kin===true&&pick(rec0(mk('accepts',{abbey:'hates'}),{path:'dragon',code:"st.d.wives=['maren']"})).one.kin===false)}
// ================= 10. the rest of the table: all combinations stay sane =================
{let n=0,bad=[];const flagsets=[{},{wickGone:1},{wickHeir:1},{wickFriend:1},{t_free:1},{t_dead:1},{egg:1},{lucDead:1}];
 for(const path of['necromancer','dragon','sorcerer'])for(const fl of flagsets)for(const wives of[[],['maren'],['mirelle','odile']])for(const kids of[0,1,2])for(const sp of[mk('loves'),mk('accepts',{fen:'hates'}),mk('fears',{west:'hates',river:'hates'})]){
  const rec=rec0(sp,{path,fl,wives,kids});const r=pick(rec);n++;const m=[r.one,r.two];if(m.some(x=>!x||!x.name||x.did.length!==2)||r.one.power===r.two.power||m.some(x=>x.power===ownPower[path])||!MEN.includes(r.one.name)||!MEN.includes(r.two.name))bad.push([path,J(fl),wives.length,kids])}
 check(`${n} mixed records (3 paths, 8 flag sets, 3 wife sets, 3 child counts, 3 islands): always two men, two powers, never the teacher's`,bad.length===0,J(bad.slice(0,3)))}
{const rec=rec0(mk('accepts',{fen:'hates'}),{path:'sorcerer',fl:{t_dead:1}});const r=pick(rec);check('sorcerer path, teacher "dead": the isles are not a rival and are never named',!/isles|wizard/i.test(J(r)),J(r).match(/.{30}(isles|wizard).{30}/i));
 for(const p of['necromancer','dragon','sorcerer']){const r=pick(rec0(mk('accepts',{fen:'hates'}),{path:p}));const txt=J(r);const teacherNames={necromancer:/Malketh/,dragon:/Vharis/,sorcerer:/Master Vell/}[p];check(`${p}: champion text never names a person the player may not have met (Malketh, Vharis, Vell, Sethra, Sorrel)`,!/Malketh|Vharis|Vell|Sethra|Sorrel/.test(txt),txt.match(/.{20}(Malketh|Vharis|Vell|Sethra|Sorrel).{20}/))}}
check('the two bios files and the picker use no randomness',!/Math\.random|Date\.now/.test(fs.readFileSync(path.join(ROOT,'war.js'),'utf8')+fs.readFileSync(path.join(ROOT,'act4.js'),'utf8')));
check('war.js and act4.js load after court.js and before game.js, in the page and in the test loader',(()=>{const h=fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),i=n=>h.indexOf(`<script src="${n}"></script>`);return i('court.js')>0&&i('act4.js')>i('court.js')&&i('war.js')>i('act4.js')&&i('game.js')>i('war.js')})());
if(report){for(const p of['necromancer','dragon','sorcerer']){const r=pick(rec0(mk('accepts',{fen:'hates'}),{path:p,fl:{wickGone:1}}));console.log(p,J(r).slice(0,900))}}
if(fails){console.log(fails+' champion check(s) FAILED');process.exit(1)}
if(!quiet)console.log('all champion checks passed');
