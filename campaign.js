// Chapter two's engine: seasons, orders, battles, laws, events, the war and the ending.
// game.js hands over what it needs through G (see the end of game.js). All campaign state lives in st.c, so it saves with the game.
const CAMP=(()=>{
const C=()=>st.c, $=i=>document.getElementById(i), P=()=>PATHS[st.f.path]||PATHS.necromancer;
const SEASON=['Spring','Summer','Autumn','Winter'], n0=x=>Math.round(x).toLocaleString('en-US'), r10=x=>Math.round(x/10)*10;
const NEAR=(()=>{const o={};for(const k in SEEDS)o[k]=[];const ks=Object.keys(SEEDS);for(const a of ks)for(const b of ks)if(a<b){const[ax,ay]=SEEDS[a],[bx,by_]=SEEDS[b],mx_=(ax+bx)/2,my=(ay+by_)/2,d=(mx_-ax)**2+(my-ay)**2;if(ks.every(k=>k===a||k===b||(SEEDS[k][0]-mx_)**2+(SEEDS[k][1]-my)**2>d)){o[a].push(b);o[b].push(a)}}return o})();
const pick=a=>a[Math.floor(Math.random()*a.length)], shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const val=x=>typeof x==='function'?x(C()):x;
const ppl=k=>Math.max(1,LAND[k].ppl+(C().px[k]||0)), total=()=>st.army+C().levy;
const defNow=k=>r10(LAND[k].def*(1+.05*C().t)*(C().weak[k]||1)*(C().sworn[k]?1.25:1));
const near=()=>{const s=new Set();for(const k in C().own)for(const j of NEAR[k])if(!C().own[j]&&j!=='king')s.add(j);return[...s]};
const foes=()=>Object.keys(LAND).filter(k=>k!=='king'&&!C().own[k]);
const listOf=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
function foeArmy(){const c=C();let n=1400+c.t*130+foes().reduce((s,k)=>s+defNow(k)*.5,0)+st.dread*45;if(c.fl.falseLetter)n*=.78;if(c.fl.spy)n*=.86;if(c.fl.lull)n*=.9;if(c.fl.kingsick)n*=.85;return r10(n)}
const MOODW=["They hate you","They put up with you","They accept you","They love you"], RATE=[.2,.5,.8,1.1];
// what the laws do to every land's tax, and the few flat sums on top (chapter three reuses both: see court.js landIncome)
const lawMul=()=>{const c=C();return(c.law.includes('fair')?.75:1)*(c.law.includes('count')?1.25:1)};
const flat=()=>{const c=C();let g=0;if(c.law.includes('open'))g-=4;if(c.law.includes('hands'))g+=12;if(c.law.includes('widow'))g-=6;if(c.fl.dockdead&&c.own.river&&c.own.river.how!=='dest')g+=10;if(P().upkeep)g-=P().upkeep.gold+(c.law.includes('rest')?5:0);return g};
function income(){const c=C();let g=0;for(const k in c.own){const o=c.own[k];if(o.how==='dest')continue;g+=LAND[k].gold*RATE[o.mood]*lawMul()}
 return Math.round(g+flat())}

// ---------- text helpers ----------
const line=x=>{x=typeof x==='function'?x():x;if(!x)return null;if(Array.isArray(x))return x;const m=/^([A-Z]{1,2}): ([\s\S]*)$/.exec(x);return m?[m[1]==='VO'?P().voice:m[1],m[2]]:['',x]};
const lines=a=>{a=val(a)||[];return(Array.isArray(a)?a:[a]).map(line).filter(Boolean)};
// what each land thinks: chapter three's opinion (0 to 10), or chapter two's mood (0 to 3)
const landVals=()=>{const o={};if(st.d&&st.d.op)for(const k in st.d.op)o[k]=st.d.op[k];else if(st.c)for(const k in C().own){const w=C().own[k];if(k!=='king'&&w.how!=='dest')o[k]=w.mood}return o};
const heads=()=>{if(st.d)return 0;let n=0;for(const k in C().own)if(C().own[k].how!=='dest')n+=C().px[k]||0;return n};
const nums=()=>({gold:st.gold,army:st.army,levy:C().levy,renown:st.renown,dread:st.dread,heads:heads(),...(st.d?COURT.nums():{}),lands:landVals()});
// The line under a choice: at most 3 changes. Gold comes first, then the numbers on the bar, then lands; anything past two folds into one last entry (e.g. +1 with 3 lands).
// Chapter three shows a land's change as a number (+2 Westfold). Chapter two's mood scale is too small for that, so it says it in words (Westfold likes you more).
const landName=k=>LAND[k].name.replace(/^(The|Your) /,m=>m.toLowerCase());
function chip(a,b){const w={gold:'gold',army:P().power.toLowerCase(),levy:'living soldiers',renown:'renown',dread:'dread',lords:'with the lords',people:'with the people',fear:'fear'},num=st.d!=null;
 const ent=Object.keys(w).filter(k=>b[k]!=null&&Math.round(b[k]-a[k])).map(k=>{const d=Math.round(b[k]-a[k]);return{t:(d>0?'+':'\u2212')+n0(Math.abs(d))+' '+w[k]}});
 if(!num&&a.heads!=null&&b.heads!=null&&Math.round(b.heads-a.heads))ent.push({t:b.heads>a.heads?'more people in your lands':'fewer people in your lands'});
 for(const k in b.lands||{}){const d=b.lands[k]-((a.lands||{})[k]??b.lands[k]);if(d&&LAND[k])ent.push({land:1,d,t:num?(d>0?'+':'\u2212')+Math.abs(d)+' '+landName(k):(k==='valley'?'Your valley':LAND[k].name)+(d>0?' likes you more':' likes you less')})}
 if(ent.length<=3)return ent.map(e=>e.t).join('   ');
 const nl=ent.filter(e=>!e.land),ls=ent.filter(e=>e.land);
 if(!ls.length)return[...nl.slice(0,2).map(e=>e.t),nl.length-2+' more changes'].join('   ');
 const keep=nl.slice(0,2),slots=3-keep.length;let show=ls;
 if(ls.length>slots){const rest=ls.slice(slots-1),n=rest.length,up=rest.every(e=>e.d>0),dn=rest.every(e=>e.d<0);
  show=[...ls.slice(0,slots-1),{t:num?(up||dn?(up?'+':'\u2212')+Math.min(...rest.map(e=>Math.abs(e.d)))+' with '+n+' lands':n+' lands changed'):(up?n+' lands like you more':dn?n+' lands like you less':n+' lands changed their minds')}]}
 return[...keep,...show].map(e=>e.t).join('   ')}
function apply(fx){const c=C();fx=typeof fx==='function'?fx(c):fx;if(!fx)return;if(st.d)COURT.apply(fx);for(const k of['gold','army','renown','dread'])if(fx[k])st[k]=Math.max(0,Math.round(st[k]+fx[k]));
 for(const k of['levy','heart','quiet'])if(fx[k])c[k]=Math.max(0,c[k]+fx[k]);if(fx.flag)c.fl[fx.flag]=1;if(fx.flag2)c.fl[fx.flag2]=1;
 const mo=(k,d)=>{const o=c.own[k];if(o&&o.how!=='dest')o.mood=cl(o.mood+d,0,3)};if(fx.mood)for(const k in c.own)mo(k,fx.mood);if(fx.m)for(const k in fx.m)mo(k,fx.m[k]);
 if(fx.ppl)for(const k in c.own)if(c.own[k].how!=='dest')c.px[k]=(c.px[k]||0)+fx.ppl}

// ---------- scenes: say something, offer choices, show what happened ----------
function scene(o,next){const ls=lines(o.say),art=val(o.art)||{},hide=o._hide||[];
 let ch=(val(o.ch)||[]).map(x=>typeof x==='function'?x():x).filter((x,i)=>!(x.hide&&x.need&&!x.need(C()))&&!hide.includes(x.t));
 const node={scene:o.scene||'court',art,lines:ls};
 if(!ch.length)node.next=next;else node.choices=ch.map(x=>{const ok=!x.need||x.need(C());return{t:x.t,sub:ok?val(x.sub):x.why,off:!ok,go:()=>{
   const r=x.go?x.go(C()):x,a=nums();apply(r.fx);if(x.set)x.set(C());const out=lines(r.out),note=chip(a,nums());if(out.length)out[out.length-1]=[out[out.length-1][0],out[out.length-1][1],null,null,note];
   if(o.ck)o.ck();if(x.art||r.art)Object.assign(node.art,x.art,r.art);
   const after=()=>x.again?scene({...o,say:["\u200b"+(o.ask||"What do you say?")],_hide:[...hide,x.t]},next):next(x);
   if(x.raw)return after();G.play({scene:node.scene,art:node.art,lines:out.length?out:[['','You move on.']],next:after},true)}}});
 G.play(node,!!o._same)}
// ---------- a season's scenes are kept as a saved queue ----------
// c.pend = {q:[{k:'ev',id}|{k:'draw'}|{k:'law'}|{k:'war'}|{k:'battle'}|{k:'king'}|{k:'crown'}], i}: i is the first entry not finished.
// A checkpoint is saved as each entry starts and again as soon as a choice in it is made (i moves on), so a reload carries on from there:
// choices made stay made, their effects aren't applied twice, and events that were picked stay picked. A scene that was on screen
// unanswered starts again from its beginning.
const findEv=id=>EVENTS.find(e=>e.id===id)||Object.values(PATH_EVENTS).flat().find(e=>e.id===id);
const EXEC={
 ev(e,ck,nx){const x=findEv(e.id);if(!x)return nx();if(!C().seen.includes(x.id))C().seen.push(x.id);scene({...x,art:G.names(val(x.art)||{}),ck},nx)},
 draw(e,ck,nx){const x=drawEvent();if(!x)return nx();e.k='ev';e.id=x.id;G.checkpoint();EXEC.ev(e,ck,nx)},
 law:(e,ck,nx)=>lawScene(nx,ck),
 war:(e,ck,nx)=>callWar(nx),
 battle:(e,ck,nx)=>battle(ck,nx),
 king:(e,ck,nx)=>kingScene(ck,nx),
 crown:(e,ck,nx)=>crown()};
function runTurn(){const c=C(),p=c.pend;if(!p||p.i>=p.q.length){c.pend=null;return goMap(c.report)}
 const i=p.i,e=p.q[i],ck=()=>{if(p.i===i)p.i=i+1;G.checkpoint()};G.checkpoint();(EXEC[e.k]||((a,b,nx)=>nx()))(e,ck,()=>{p.i=Math.max(p.i,i+1);runTurn()})}

// ---------- the map ----------
function view(sel){const c=C();MAPV={own:c.own,sel,near:c.marched?[]:near(),foe:c.war,sworn:c.sworn,ppl:Object.fromEntries(Object.keys(c.own).map(k=>[k,ppl(k)]))}}
// how well known he must be before each lord will see him
const MEET={abbey:4,river:6,snow:9,east:13,high:16};
let selected=null;
function goMap(report){const c=C();st.node='cmap';c.report=report||c.report||[];selected=null;view(null);G.map(()=>main());G.save()}
const when=()=>`${SEASON[c4()]}, year ${1+Math.floor(C().t/4)}`, c4=()=>C().t%4;
function main(){const c=C();selected=null;view(null);st.node='cmap';
 const m=c.marched?null:"one move against another land", h=c.homed?null:"one order for your own lands", left=[m,h].filter(Boolean);
 const text=c.war&&c.t===c.war?`The King's army is on its way. This is your last season to get ready. ${left.length?'You can still give '+listOf(left)+'.':'Your orders are given.'}`:left.length?`You can give ${listOf(left)} this season. Tap a land to see what you can do there.`:"Your orders are given. End the season when you're ready.";
 G.panel(when(),text,c.report,[{t:"The lands",go:()=>card(firstLand())},{t:"Your realm",go:realm},{t:"End season",go:endSeason,main:!left.length}],null,'tri')}
function card(k){const c=C(),L=LAND[k],o=c.own[k];if(!L)return main();selected=k;view(k);const order=Object.keys(LAND),nx=order[(order.indexOf(k)+1)%order.length],nav=[{t:"Next land",go:()=>card(nx),small:1},{t:"Back",go:main,small:1}];
 if(o){const facts=o.how==='dest'?["Nobody lives here now."]:[`${MOODW[o.mood]}. ${n0(ppl(k)*1000)} people. ${Math.max(0,Math.round(L.gold*RATE[o.mood]))} gold a season.`],b=[];
  if(o.how!=='dest'){const gr={...P().grow};if(gr.cost)gr.cost+=8*(c.fed||0);const why=c.homed?"You've given your order for this season":null,gw=why||(gr.once&&c.grown[k]?"You've already done this here":gr.off&&gr.off(c,k))||(gr.cost&&st.gold<gr.cost?`You need ${gr.cost} gold`:null),gain=gr.gain(k);
   b.push({t:gr.t,sub:gw||gr.sub(n0(gain),gr.cost),off:!!gw,go:()=>{if(gr.cost){st.gold-=gr.cost;c.fed=(c.fed||0)+1}if(gr.once)c.grown[k]=1;st.army+=gain;if(gr.mood)o.mood=cl(o.mood+gr.mood,0,3);home(gr.out,k)}});
   const lw=why||(c.levied[k]?"You've already done this here":o.mood<2?"They don't like you enough to fight for you":null),ln=r10(ppl(k)*15);
   b.push({t:"Ask for soldiers",sub:lw||`${ln} living soldiers`,off:!!lw,go:()=>{c.levied[k]=1;c.levy+=ln;home("They come in from the farms with their fathers' swords and their mothers' sandwiches. You try to learn their names.",k)}});
   const fw=why||(o.mood>2?"They already love you":st.gold<20?"You need 20 gold":null);
   b.push({t:"Hold a feast",sub:fw||"20 gold. They'll like you more",off:!!fw,go:()=>{st.gold-=20;o.mood=cl(o.mood+1,0,3);st.renown++;home(pick(["There's dancing. You aren't any good at it, and nobody minds.","Somebody's uncle sings all forty verses of a song about a pig.","You're made to judge the pies. It's the hardest decision you've had to make all year."]),k)}});
   const hp=40+15*(c.hired||0),hw_=why||(st.gold<hp?`You need ${hp} gold`:null);b.push({t:"Hire soldiers",sub:hw_||`${hp} gold for 160 living soldiers`,off:!!hw_,go:()=>{st.gold-=hp;c.hired=(c.hired||0)+1;c.levy+=160;home("They come off a ship in Rivermouth, from a country that you've never heard of. They're very professional. They ask you where the bathrooms are.",k)}})}
  if(b.length&&b.every(x=>x.off))facts.push(c.homed?"Nothing more to do here this season.":"Nothing is open here yet. Each button says what it needs.");
  return G.panel(L.name,typeof L.desc==='function'?L.desc():L.desc,facts,[...b,...nav],k==='valley'?'':o.how==='sway'?'They joined you by choice.':'')}
 if(k==='king')return G.panel(L.name,L.desc(),[c.war?`The King is marching, with ${n0(foeArmy())} soldiers.`:"He'll come to you, when he's worried enough."],nav);
 const D=defNow(k),T=total(),isNear=near().includes(k),facts=[`Ruled by ${L.lord}. ${n0(D)} soldiers. ${n0(ppl(k)*1000)} people. ${L.gold} gold a season.`];
 if(!isNear){facts.push(`It doesn't border your lands yet. Win ${listOf(NEAR[k].filter(j=>j!=='king').map(j=>LAND[j].name))} first.`);return G.panel(L.name,L.desc(),facts,nav)}
 if(c.sworn[k])facts.push("They've sworn themselves to the King, so you can't talk to them or buy them now.");
 facts.push(...preview(k));const acts=landActs(k);if(acts.every(x=>x.off))facts.push("Nothing is open here yet. Each button says what it needs.");
 G.panel(L.name,L.desc(),facts,[...acts,...nav])}
// what an invasion will cost, before he commits: the range over every plan he might be offered (the same numbers invade() uses)
function preview(k){const D=defNow(k),T=total(),all=[...P().tactics,TERMS],w=T<D?.08:0,ls=all.map(x=>(x.terms?.12:x.lose)+w),lo=r10(T*Math.min(...ls)),hi=r10(T*Math.max(...ls)),
 ms=all.map(x=>x.mood),ml=Math.min(...ms),mh=Math.max(...ms),V=["hating you","putting up with you","accepting you","loving you"];
 return[`An invasion costs you ${lo?lo+' to ':'up to '}${hi} strength, by how you go in.`,`Afterwards they end up ${ml===mh?V[mh]:'anywhere from '+V[ml]+' to '+V[mh]}.`]}
function landActs(k){const c=C(),L=LAND[k],D=defNow(k),T=total();
 const why=c.marched?"You've already made your move this season":null,weak=T<D*.7?`You need ${n0(Math.ceil(D*.7-T))} more strength`:null,price=L.breadBribe?30:L.bribe;
 const bw=why||(c.sworn[k]?"They've sworn themselves to the King":null)||(L.breadBribe?(!has(c,'west')||c.own.west.how==='dest'?"They want bread. You'd need Westfold":st.gold<30?"You need 30 gold":null):!L.bribe?"This lord can't be bought":st.gold<price?`You need ${price} gold`:null);
 const sworn=c.sworn[k]?"They've sworn themselves to the King":null,shy=st.renown<(MEET[k]||0)?`They won't meet a nobody. You need ${MEET[k]} renown`:null,tw=why||sworn||shy||(c.tried[k]===c.t?"Give them until next season":null);
 return[
  {t:"Talk to them",sub:tw||"Try to win them over",off:!!tw,go:()=>sway(k)},
  {t:L.breadBribe?"Send them bread":"Buy them",sub:bw||(L.breadBribe?"30 gold of wheat":`${price} gold`),off:!!bw,go:()=>bribe(k,price)},
  {t:"Invade",sub:why||weak||`Your ${n0(T)} against their ${n0(D)}`,off:!!(why||weak),go:()=>invade(k)},
  {t:P().destroy.t,sub:why||weak||P().destroy.sub,off:!!(why||weak),go:()=>destroy(k)}]}
// the land "The lands" opens first: one he can act on now, else the first he borders
function firstLand(){const c=C();if(c.marched)return Object.keys(c.own)[0];const n=near();return n.find(k=>landActs(k).some(x=>!x.off))||n[0]||'king'}
function home(text,k){const c=C();c.homed=1;c.report=[text];G.sfx('stone');G.hud();G.save();main()}
function realm(){const c=C(),row=[];for(const k in c.own){const o=c.own[k];row.push([LAND[k].name,o.how==='dest'?'Destroyed':`${MOODW[o.mood]}. ${n0(ppl(k)*1000)} people`])}
 const laws=LAWS.flat().filter(l=>c.law.includes(l.id)).map(l=>[l.t(),l.note()]);
 G.sheet("Your realm",[["How it works",[["",P().rule],["","You win a land by talking to it, buying it, invading it, or destroying it. When you hold enough of the island, the King will march against you."]]],["Strength",[[P().power,n0(st.army)],["Living soldiers",n0(c.levy)],["Gold each season",(income()<0?'\u2212':'+')+Math.abs(income())]]],["Your lands",row],["Your laws",laws.length?laws:[["None yet","Someone will ask you to make one soon."]]]])}

// ---------- taking a land ----------
const LK=k=>LANDS.indexOf(k);
function gain(k,how,mood){const c=C(),L=LAND[k];c.own[k]={how,mood};if(k!=='valley'&&k!=='king'){if(!c.firstWon){c.firstWon=k;c.firstHow=how;c.firstT=c.t}if((how==='inv'||how==='dest')&&!c.firstInv)c.firstInv=k}if(how==='sway')c.levy+=r10(L.def*.5);if(how==='bribe')c.levy+=r10(L.def*.25)}
function sway(k){const c=C(),L=LAND[k];c.marched=1;c.tried[k]=c.t;const s=L.sway();let first=1;const go=()=>scene({scene:'land',art:{k:LK(k),lord:1,...(s.art||{})},say:s.say,ch:s.ch,ask:({fen:"She's waiting for your answer.",snow:"She's still digging. \u201cWell?\u201d she says."})[k]},x=>{if(x&&x.ok!=null){const a=nums();gain(k,'sway',x.ok);say2(k,`${L.name} has joined you.`,chip(a,nums()),{lord:1})}else say2(k,`${L.name} hasn't joined you. You can come back and try something else next season.`,'',{lord:1})});go()}
function say2(k,text,note,art,rep){G.play({scene:'land',art:{k:LK(k),...art},lines:[['',text,null,null,note]],next:()=>goMap([rep||text])},true)}
function bribe(k,price){const c=C(),L=LAND[k];c.marched=1;const a=nums();st.gold-=price;gain(k,'bribe',L.breadBribe?2:1);G.play({scene:'land',art:{k:LK(k),lord:1},lines:lines(L.bribed).map((l,i,q)=>i===q.length-1?[l[0],l[1],null,null,chip(a,nums())]:l),next:()=>goMap([`${L.name} is yours. You've got the receipt.`])})}
function invade(k){const c=C(),L=LAND[k],D=defNow(k),T=total();c.marched=1;const ts=shuffle(P().tactics).slice(0,Math.random()<.6?2:3);if(ts.length<3)ts.push(TERMS);
 G.play({scene:'land',art:{k:LK(k),lord:1,battle:1},lines:[...lines(L.invade()),['',`They have ${n0(D)} soldiers. You're worth ${n0(T)}. How do you want to do it?`]],choices:ts.map(x=>({t:x.t,sub:x.sub,go:()=>{const a=nums();let mood=x.mood,out=x.out,lose=x.lose;
   if(x.terms){if(st.dread>=D/140){lose=0}else{out=x.bad;mood=0;lose=.12}}if(T<D)lose+=.08;apply(x.fx);
   const L0=Math.round(T*lose),fromLevy=Math.min(c.levy,Math.round(L0*c.levy/Math.max(1,T)));c.levy-=fromLevy;st.army=Math.max(20,st.army-(L0-fromLevy)+r10(x.gain>1?x.gain:D*x.gain));gain(k,'inv',mood);c.wars++;G.sfx('boom');
   const w=lines(L.won()),o=lines(out);w[w.length-1]=[...w[w.length-1].slice(0,2),null,null,chip(a,nums())];G.play({scene:'land',art:{k:LK(k),lord:1,battle:1},lines:[...o,[w[0][0],w[0][1],{battle:0},null,w[0][4]],...w.slice(1)],next:()=>goMap([`You've taken ${L.name}. ${MOODW[mood]}.`])},true)}}))})}
function destroy(k){const c=C(),L=LAND[k],a=nums(),d=P().destroy;c.marched=1;st.army+=d.gain(k);if(d.gold)st.gold+=d.gold;st.dread+=3;c.quiet+=2;c.heart=Math.max(0,c.heart-1);gain(k,'dest',0);for(const j of NEAR[k])if(!c.own[j])c.weak[j]=(c.weak[j]||1)*.75;G.sfx('boom');
 const b=lines(L.burned()),v=pick(by(["VO: There. That's much tidier.","VO: Now you've got room to think.","VO: I used to do that. It saves such a lot of time."],["VO: I feel four hundred years younger.","VO: Was that too much? It felt like exactly enough.","She's very cheerful, all the way home. She stops when she notices that you aren't talking."],["VO: Oh, dear boy. Where did you put them all?","VO: I'm writing this one down in red.","You wait for Master Vell to say something. He doesn't. He nearly always does."]));
 G.play({scene:'land',art:{k:LK(k),lord:0,burn:1},lines:[...b,[...line(v).slice(0,2),null,null,chip(a,nums())]],next:()=>goMap([`${L.name} is gone. The lands next to it have heard.`])})}

// ---------- the season turns ----------
function drawEvent(){const c=C(),ok=e=>!e.fixed&&!c.seen.includes(e.id)&&(!e.when||e.when(c)),own=PATH_EVENTS[st.f.path].filter(ok),all=EVENTS.filter(ok);
 // the hero's own past and his path come up more often than general events
 const tied=all.filter(e=>e.when),pool=[...own,...own,...tied,...tied,...all.filter(e=>!e.when)];return pool.length?pick(pool):null}
function lawScene(next,ck){const c=C(),i=c.lawn++,pair=LAWS[i];scene({ck,scene:'court',art:G.names({day:.8}),say:LAWSAY[i],ch:[...pair.map(l=>({t:l.t(),sub:l.sub(),fx:l.fx,set:q=>q.law.push(l.id),out:[`It's the law now. ${l.note()}`]})),{t:"Leave things as they are",sub:"No new law",out:["Nobody's completely happy about it. You're told that this is what governing is like."]}]},()=>next())}
function endSeason(){const c=C();const g=income();st.gold=Math.max(0,st.gold+g);const rep=[g>=0?`Your lands paid you ${g} gold.`:`You spent ${-g} gold more than you made.`];
 if(P().upkeep)rep.push(P().upkeep.note);if(P().study){st.army+=P().study.gain;rep.push(P().study.note)}if(c.law.includes('tax')){st.army+=60;rep.push(LAWS[0][1].note())}if(c.law.includes('open'))for(const k in c.own)if(c.own[k].how!=='dest')c.px[k]=(c.px[k]||0)+.5;
 if(st.gold===0&&P().upkeep&&g<0){for(const k in c.own)if(c.own[k].how!=='dest'&&c.own[k].mood>0){c.own[k].mood--;rep.push(`You couldn't afford to feed Vharis, so she fed herself, in ${LAND[k].name}.`);break}}
 c.t++;c.marched=c.homed=0;c.report=rep;const q=[];
 if(c.war&&c.t>c.war){c.pend={q:[{k:'battle'},{k:'king'},{k:'crown'}],i:0};return runTurn()}
 for(const e of EVENTS)if(e.fixed&&e.fixed<=c.t&&!c.seen.includes(e.id)&&(!e.when||e.when(c))){q.push({k:'ev',id:e.id});break}
 if([2,4,6,8].includes(c.t)&&c.lawn<LAWS.length)q.push({k:'law'});
 q.push({k:'draw'});if(q.length<3&&c.t>1)q.push({k:'draw'}); // about three scenes a season
 if(!c.war&&(ownN(c)>=7||ownN(c)>=5&&c.t>=7||c.t>=8))q.push({k:'war'});
 // from the fourth season, the King wins over one more land every season
 if(c.t>=4&&!c.war){const f=foes().filter(k=>!c.sworn[k]);if(f.length){const nb=near(),far=f.filter(k=>!nb.includes(k)),k=pick(far.length&&Math.random()<.6?far:f);c.sworn[k]=1;rep.push(`${LAND[k].name} has sworn itself to the King.`+(Object.keys(c.sworn).length===1?" He's noticed you. He'll keep going until he's got all of them.":''))}}
 c.pend={q,i:0};G.hud();runTurn()}
function callWar(next){const c=C();c.war=c.t;const turned=c.fl.paidup||st.dread>=8?[]:Object.keys(c.own).filter(k=>c.own[k].how==='bribe');for(const k of turned)delete c.own[k];const f=foes(),n=foeArmy();
 scene({scene:'court',art:G.names({v:'envoy',day:.4}),say:["ME: It's the King, my lord. He's marching on us, with everyone who'll follow him. They're all wearing white ribbons. He's calling it a crusade.",f.length?`He has soldiers from ${listOf(f.map(k=>LAND[k].name))}, and all of his own guard. That's ${n0(n)} of them.`:`Nobody else on the island would join him. But he's got all of his own guard, and that's still ${n0(n)} soldiers.`,...(turned.length?[`${listOf(turned.map(k=>LAND[k].name))} ${turned.length>1?'have':'has'} gone over to him. You only ever rented them.`]:[]),`You're worth ${n0(total())}. They'll be here by the end of the season.`,by("VO: Finally. I was starting to get bored.","VO: Good. That saves us the trouble of going to him.","VO: Oh dear. Do be careful. We'd hate for anything to happen to that silver band.")]},()=>next())}
// how the last war goes: the power choices (mult 1.6 and up) win from 90% of the King's army, the others need 150%
const warRes=(r,mult)=>r>=(mult>=1.6?.9:1.5)?'easy':r>=.62?'hard':'awful';
function battle(ck,nx){const c=C();
 scene({scene:'tower',art:{lights:.8,ghost:st.f.path==='necromancer'?0:0},say:WAR.eve()},()=>{const F=foeArmy();
 G.play({scene:'land',art:{k:LK('king'),lord:0,battle:1},lines:[['',`There are ${n0(F)} of them, and they've got the sun behind them. You're worth ${n0(total())}.`],['',"Everybody's looking at you."]],choices:WAR.ch().map(x=>{const ok=!x.need||x.need(c);return{t:x.t,sub:ok?x.sub:x.why,off:!ok,go:()=>{const a=nums(),r=total()*x.mult/F;apply(x.fx);let ex;
   const lose=f=>{st.army=Math.max(50,Math.round(st.army*(1-f)));c.levy=Math.round(c.levy*(1-f))};
   const res=warRes(r,x.mult);if(res==='easy'){lose(x.lose);ex="It's over so quickly that the birds come back.";c.res='easy'}else if(res==='hard'){lose(.35);st.renown++;ex="It isn't easy. It takes all day, and there's a moment, in the middle of the afternoon, when you think that you're going to lose. Then you remember that you don't know how to quit.";c.res='hard'}else{lose(.65);c.quiet++;ex="It's terrible. It takes three days. You win because, at the end of it, you're the one who's still standing there. You walk back across the field by yourself, and you try to look at every face.";c.res='awful'}
   ck();G.sfx('boom');G.play({scene:'land',art:{k:LK('king'),lord:0,battle:1},lines:[...lines(x.out),['',ex,null,null,chip(a,nums())],...lines(WAR.won()).map((l,i)=>i?l:[l[0],l[1],{battle:.0},'boom'])],next:nx},true)}}})})})}
function kingScene(ck,nx){scene({ck,scene:'land',art:{k:LK('king'),lord:1,battle:0},say:WAR.king(),ch:WAR.kingch()},nx)}
function crown(){const c=C();c.own.king={how:'sway',mood:c.heart>=8?2:1};for(const k of foes())c.own[k]={how:'bowed',mood:1};
 scene({scene:'court',art:G.names({day:1,crowd:1}),say:WAR.crown()},ending)}
function ending(){const c=C(),e=ENDINGS.find(e=>e[0](c)),name=val(e[1]);c.pend=null;st.node='cend';c.done=1;c.title=name;G.markDone();selected=null;view(null);
 const ways=[['sway','joined you by choice'],['bribe','you bought'],['inv','you invaded'],['dest','you destroyed'],['bowed','gave in at the end']].map(([h,w])=>{const n=Object.keys(c.own).filter(k=>c.own[k].how===h&&k!=='king').length;return n?`${n} land${n>1?'s':''} ${w}.`:null}).filter(Boolean);
 const poolN=EVENTS.length+PATH_EVENTS[st.f.path].length,seen=c.seen.length;
 G.map(()=>G.panel(name,e[2](),[ways.join(' '),`You saw ${seen} of this path's ${poolN} events, and ${c.wars} of your battles were won by force.`.replace(/, and 0 of .*$/,'.').replace(/and (\d+) of your battles were won by force/,(m,n)=>`and you fought ${n} battle${n==='1'?'':'s'}`),NEXTUP()],[{t:"Begin chapter three",sub:"Ten years later",main:1,go:()=>COURT.start()},{t:"Play chapter two again",sub:"Different events, different choices",go:()=>start(c.from)},{t:"Start from the beginning",sub:"Try another path",go:G.restart}]));G.save()}

// ---------- beginning ----------
function start(from){const f=from||{army:st.army,renown:st.renown,dread:st.dread,f:{...st.f}};st.army=f.army;st.renown=f.renown;st.dread=f.dread;st.f={...f.f};st.gold=30;
 st.c={from:f,t:0,own:{valley:{how:'home',mood:st.f.perrin==='villagers'?3:st.f.bram==='raised'||st.f.bram==='dungeon'?1:2}},px:{},weak:{},sworn:{},grown:{},levied:{},tried:{},levy:0,heart:st.f.fox==='free'?1:0,quiet:st.f.graves==='asked'?1:0,seen:[],law:[],lawn:0,fl:{},wars:0,war:0,marched:0,homed:0,report:[]};G.shown();G.hud();
 const v=by("VO: So this is the island, boy. Nine lands. The one with the red flag is yours.","VO: Look down, small one. That's the whole island. Nine lands, and you've got the one with the mud.","VO: Well, dear boy, if you won't come home, you'd better at least know where you are. There are nine lands on this island, and you've got one of them.");
 scene({scene:'tower',art:{lights:.35,dawn:1,ghost:1},say:["You've been the lord of the valley for two weeks. You've been given a very large bed, and you can't sleep in it. Every morning, you go up to the top of the tower, to look at what's out there.",v,"H: What about the other eight?",
  "Seven of them have lords like Perrin. Some are better than he was, and some are worse. They've all heard about you by now, and they're all trying to decide whether to be your friend, or to kill you before you get any bigger.","The last one is the King's. King Edric has ruled the whole island for forty years, and every other lord kneels to him. He hasn't said a single word about you, and that's making everybody nervous.",
  by("VO: You could sit here in your chair, and wait for them to come. That's what your Lord Perrin would have done.","VO: You could stay here, and wait for them to come to us. I wouldn't recommend it. I've tried it.","VO: You could simply stay where you are, and be a nice quiet lord. I'd so much rather that you did."),
  "You think about the gate closing. You think about how many other gates there are on this island, and who's standing outside them.","H: No. I'm going to go and see them. All of them."]},
 ()=>G.panelOnly(()=>goMap([P().rule])))}
return{NEAR,income,lawMul,flat,foeArmy,total,warRes,u:{scene,lines,line,apply,nums,chip,pick,n0,r10,listOf},start,goMap,card,main,ending,get selected(){return selected},tap(x,y){if(st.node!=='cmap')return;const k=landAt(x,y);if(k)card(k)},resume(){if(st.node==='cend')ending();else if(C().pend)runTurn();else goMap()}}
})();
