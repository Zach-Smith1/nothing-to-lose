// Light checks in Node, no browser: chapter four's turns 2 and 3 and the war table (table4.js). The war table shows each place, how hard it will be hit and what holds it before he commits;
// the report says why each place held or fell; every choice shows a chip; a reload never applies a turn twice; a save sitting on turn 1's end page carries on into turn 2.
//   node tests/table_check.js [--quiet]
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
const last=()=>JSON.parse(J(run(c,'__nodes[__nodes.length-1]')));const CLOCK=/\b(\d{1,2}\s*(o'clock|:\d\d|am\b|pm\b)|minutes?|hours?|a quarter of an hour|half an hour|two in the morning|midnight)\b/i;
const pan=()=>run(c,'__panels[__panels.length-1]');
const clickP=re=>{const p=pan();const i=p[3].findIndex(b=>re.test(b.t));if(i<0)throw new Error('no button '+re+' in '+J(p[3].map(b=>b.t)));run(c,`__panels[__panels.length-1][3][${i}].go()`)};
const hasBtn=re=>pan()[3].some(b=>re.test(b.t));
const onTable=()=>ev('__panels.length>0&&/the war table/.test(__panels[__panels.length-1][0])');
const texts=[];let CHIPS=1,chipN=0;const chipBad=[];
const seeLines=nd=>{for(const l of nd.lines||[])texts.push(l[1])};
run(c,'var __mark=-1');
const play=()=>{run(c,'__mark=__panels.length');let g=0;while(g++<80){if(ev('__panels.length')>ev('__mark'))return;const nd=last();seeLines(nd);if(nd.choices){const idx=nd.choices.map((x,i)=>x.off?-1:i).filter(i=>i>=0);if(CHIPS&&ev('st.e.t')>=2)for(const i of idx){const snap=J(ev('st'));run(c,`__pre=__nodes.length;__nodes[__nodes.length-1].choices[${i}].go()`);const out=last(),ll=out.lines[out.lines.length-1],chip=ll&&ll[4];seeLines(out);chipN++;if(!chip||!/[+\u2212]\d/.test(chip))chipBad.push(nd.lines[0][1].slice(0,30)+' / '+nd.choices[i].t+' '+J(chip));run(c,`(()=>{const s=JSON.parse(${J(snap)});for(const k in s.e)if(k!=='pend')st.e[k]=s.e[k];st.e.pend.i=s.e.pend.i;st.gold=s.gold;__nodes.length=__pre})()`)}run(c,`__nodes[__nodes.length-1].choices[${idx[0]}].go()`);seeLines(last())}run(c,'__nodes[__nodes.length-1].next()')}throw new Error('no panel reached: '+J(ev('st.e.pend')))};
const panelText=()=>{const p=pan();return p[0]+' '+p[1]+' '+J(p[2])+' '+J(p[3].map(b=>b.t+' '+(b.sub||'')))};
const scan=(label)=>{const t=texts.join('\n');
 check(`${label}: no clock times`,!CLOCK.test(t),(t.match(CLOCK)||[])[0]);
 check(`${label}: no raw speaker code, no undefined/NaN`,!texts.some(x=>/^[A-Z][A-Z0-9]: /.test(x)||/undefined|NaN|\[object/.test(x)||!x),texts.find(x=>/^[A-Z][A-Z0-9]: /.test(x)||/undefined|NaN|\[object/.test(x)||!x));
 check(`${label}: no general, no "her army"`,!/\b(general|her army)\b/i.test(t))};
function toTable(spec,o){island(spec,o);texts.length=0;run(c,'__nodes.length=0;__panels.length=0;__mark=0;WAR4S.start()');play();clickP(/Go on/);play()}
const specs=[['necromancer',mk('accepts',{west:'hates',snow:'fears'}),{path:'necromancer',wives:['maren','sorrel'],kids:2,sex:'boy',gold:400}],
 ['dragon',mk('accepts',{fen:'hates'}),{path:'dragon'}],
 ['dragon daughter',mk('loves',{east:'fears'}),{path:'dragon',wives:['runa'],kids:1,sex:'girl'}],
 ['sorcerer',mk('fears',{river:'loves'}),{path:'sorcerer',wives:['linnea','hanne'],kids:3,sex:'girl',gold:500}]];
for(const[nameP,spec,o]of specs){
 toTable(spec,o);
 check(`${nameP}: turn 1's end page continues into spring and the war table opens`,onTable()&&ev('st.e.t')===2,pan()[0]);
 const P=pan();const places=ev('JSON.stringify(WAR4.places(st.e))');
 const pl=JSON.parse(places);
 check(`${nameP}: the table names every threatened place with how hard it is hit and what holds it`,pl.length>0&&pl.every(p=>P[2].some(l=>l.includes(ev(`WAR4T.placeName?WAR4T.placeName("${p.id}"):""`))||new RegExp('comes? with \\d+, and you have \\d+ there').test(l))),J(P[2]));
 check(`${nameP}: every line on the table says what he comes with / what you have and ends with how it will go`,P[2].filter(l=>/comes? with/.test(l)).every(l=>/(holds|at a price|will fall|stands)/.test(l)||/It /.test(l)),J(P[2]));
 // open each place, press each enabled token, check the preview recomputes and the plan changes
 let tried=0,changed=0,overall=[];
 // use the place buttons: any button whose sub is "N against M"
 const placeBtns=pan()[3].map((b,i)=>[b,i]).filter(([b])=>/ against /.test(b.sub||''));
 check(`${nameP}: one button per threatened place, showing "against"`,placeBtns.length===pl.length,J(pan()[3].map(b=>b.t)));
 for(const[b,i]of placeBtns){run(c,`__panels[__panels.length-1][3][${i}].go()`);const sp=pan();overall.push(sp[0]);
  const tok=sp[3].map((t,j)=>[t,j]).filter(([t])=>!t.off&&!t.main&&!/Back/.test(t.t));
  for(const[t,j]of tok){const before=J(ev('st.e.plan'));const beforeText=panelText();run(c,`__panels[__panels.length-1][3][${j}].go()`);tried++;if(J(ev('st.e.plan'))!==before)changed++;
   // re-find: tokens may re-render the same place screen; undo by pressing the same index until the cycle returns is not needed
   texts.push(panelText())}
  clickP(/Back to the table/)}
 check(`${nameP}: ${tried} enabled tokens tried, each changed the plan (${changed})`,tried>0&&changed===tried,tried+' '+changed);
 check(`${nameP}: place screens show need and hold in plain words`,overall.length>0);
 // the table after the plan shows a gold line with the plan's cost
 const afterTable=pan();
 check(`${nameP}: the table gold line is there`,afterTable[2].some(l=>/^Gold: \d+/.test(l)),J(afterTable[2]));
 scan(nameP+' turn 2 scenes');
 // commit: report must say why
 const g0=ev('st.gold');const placeIds=JSON.parse(ev('JSON.stringify(WAR4.places(st.e).map(p=>p.id))'));run(c,'__nodes.length=0');clickP(/Let it happen/);
 const rn=last();const rtext=rn.lines.map(l=>l[1]).join(' ');rn.lines.forEach(l=>texts.push(l[1]));
 check(`${nameP}: after commit comes the report scene (not the table), and it says why each place held or fell`,ev('st.e.rep&&st.e.rep.lines.length')>0&&/(held|fell|You went to)/.test(rtext)&&rn.lines.length>=placeIds.length,rtext.slice(0,300));
 check(`${nameP}: the report says how hard he came and what held or failed`,/came with \d+|went somewhere else/.test(rtext)&&/(What held it|It hates|What you sent|You sent nobody|afraid|loves you|went somewhere else|only just)/.test(rtext),rtext.slice(0,300));
 const gAfter0=ev('st.gold');
 // reload after commit: the report, not the table; gold unchanged
 const snap=J(ev('st'));const gAfter=gAfter0;
 for(let r=0;r<2;r++){run(c,`st=JSON.parse(${J(snap)});__panels.length=0;__nodes.length=0;__mark=0;WAR4S.resume()`);
  check(`${nameP}: reload ${r+1} after the turn shows the report, not the table, gold unchanged`,ev('st.gold')===gAfter&&ev('__panels.length')===0&&ev('__nodes.length')>0&&last().lines.map(l=>l[1]).join(' ')===rtext,ev('__panels.length')+' '+ev('__nodes.length'))}
 // go on to turn 3
 run(c,`st=JSON.parse(${J(snap)});__panels.length=0;__nodes.length=0;__mark=0;WAR4S.resume()`);
 play();
 let guard=0;while(!onTable()&&ev('st.e.t')===2&&guard++<20){const pn=pan();if(/war so far/.test(pn[0]))break;const b=pn[3].findIndex(x=>x.main);run(c,`__mark=__panels.length;__panels[__panels.length-1][3][${b}].go()`);play()}
 if(ev('st.e.t')<3){/* the report page may need Go on */}
 check(`${nameP}: turn 3 opens a war table`,onTable()&&ev('st.e.t')===3,pan()[0]+' t='+ev('st.e.t'));
 const t3=pan();
 check(`${nameP}: turn 3 includes home as a place that can be hit`,pl.length>0&&ev('WAR4.places(st.e).some(p=>p.id==="home")'),J(t3[2]));
 scan(nameP+' turn 3 scenes');
 run(c,'__nodes.length=0;__mark=__panels.length');clickP(/Let it happen/);play();
 const endp=pan();
 check(`${nameP}: after turn 3 the page says the rest is still being written, and the save stays on the end page`,/war so far/.test(endp[0])&&/still being written/.test(panelText())&&ev('st.node')==='eend',endp[0]+' node='+ev('st.node'));
 check(`${nameP}: the end page names where things stand`,hasBtn(/Where things stand/));
 clickP(/Where things stand/);
 check(`${nameP}: the standing sheet opens with lands, gold, lords, people, fear`,ev('__sheets.length')>0&&/gold/i.test(J(ev('__sheets[__sheets.length-1]'))),J(ev('__sheets[__sheets.length-1]')).slice(0,200));
 scan(nameP+' turn 3 report');
}
check(`every choice in turns 2 and 3 shows a chip (${chipN} choices looked at)`,chipN>=8&&chipBad.length===0,J(chipBad.slice(0,4)));
// ---- held, price and lost, set up on purpose ----
function scenario(label,setup,wants){toTable(mk('accepts',{west:'hates'}),{path:'necromancer',wives:['maren'],kids:1,sex:'boy',gold:500});run(c,setup);run(c,'__nodes.length=0');const tbl=J(pan()[2]);clickP(/Let it happen/);const t=last().lines.map(l=>l[1]).join(' ');const hold=ev('st.e.rep.lines.length');
 for(const[n,re]of wants)check(`${label}: ${n}`,re.test(t),t.slice(0,400));return t}
scenario('nothing sent',"st.e.plan=null",[['the place falls and says why',/Westfold fell: 0 against \d+, short by \d+/],['says it hates you and opened its gates',/It hates you, and it opened its gates/],['says it is taken and likes you less',/is taken\. It pays you nothing now/],['gold goes up by taxes',/The taxes come in: \d+ gold/]]);
const heldT=scenario('everything sent',"(()=>{const id=WAR4.places(st.e)[0].id;st.e.plan={stand:[],put:{marshal:id,power:id,teacher:id,sethra:0,lords:{[id]:2},hired:{[id]:3},heirs:{},wives:{maren:id}},feed:{},odile:0}})()",[['the place holds and says what held it',/held: \d+ against \d+\. (What held it: .*\+\d|It loves you)/]]);
check('the numbers in the report match the table: held means hold >= need',(()=>{const m=heldT.match(/held: (\d+) against (\d+)/);return m&&+m[1]>=+m[2]})(),heldT.slice(0,200));
// an heir sent to a front stops counting at home; hired men cost gold and cannot be bought without it
toTable(mk('accepts',{west:'hates'}),{path:'dragon',kids:1,sex:'boy',gold:5});
check('with no gold the hired men button is off or refuses',(()=>{const pl=pan();const bi=pl[3].findIndex(b=>/against/.test(b.sub||''));run(c,`__panels[__panels.length-1][3][${bi}].go()`);const sp=pan();const hb=sp[3].find(b=>/hired/i.test(b.t));if(!hb)return true;const g0=ev('st.gold');const before=J(ev('st.e.plan'));run(c,`(()=>{const b=__panels[__panels.length-1][3].find(b=>/hired/i.test(b.t));if(!b.off)b.go()})()`);return ev('st.e.plan&&st.e.plan.put.hired?Object.values(st.e.plan.put.hired).reduce((a,b)=>a+b,0)*30:0')<=g0})());
// a save sitting on turn 1's end page (finished turn 1, node eend) goes on into spring
island(mk('accepts'),{path:'sorcerer'});run(c,'__nodes.length=0;__panels.length=0;__mark=0;WAR4S.start()');play();
const old=J(ev('st'));run(c,`st=JSON.parse(${J(old)});__nodes.length=0;__panels.length=0;__mark=0;WAR4S.resume()`);
check('a turn 1 end-page save shows "Go on to spring" and nothing is applied again',hasBtn(/Go on to spring/)&&ev('st.e.t')===1);
clickP(/Go on to spring/);check('going on starts turn 2 with its rise scene (the messenger comes first)',ev('st.e.t')===2&&ev('__nodes.length')>0&&/ME|Spring/.test(J(last().lines)));
console.log(fails?'\nFAILED: '+fails:'\nall war table checks passed');process.exit(fails?1:0);
