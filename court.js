// Chapter three's engine: half-year turns, the council, courtship, children, fear and the feast.
// State lives in st.d. Flags, heart and quiet carry on in st.c from chapter two.
const skilled=p=>{const n=st.d&&st.d.skill&&st.d.skill[p.id];return n?{...p,good:Math.min(3,p.good+n)}:p};
const seat3=k=>{const id=st.d&&st.d.seats[k];const p=id?PEOPLE3.find(p=>p.id===id):null;return p?skilled(p):null};
const met3=k=>st.d.met.includes(k), has3wife=k=>st.d.wives.includes(k);
const KIDNAMES=[['girl','Posy'],['girl','Ada'],['girl','Marigold'],['girl','Ottilie'],['boy','Tobin'],['boy','Jem'],['boy','Rafe'],['boy','Osric']];
function childNames(){const sex=st.d.next||(st.d.next=Math.random()<.5?'girl':'boy'),ns=KIDNAMES.filter(k=>k[0]===sex&&!st.d.kids.some(q=>q.name===k[1])).slice(0,2).map(k=>k[1]);
 if(sex==='girl'&&(F3('nanLives')||F3('nanDied')||F3('nanGone'))){ns.push('Philippa')}else ns.push(sex==='girl'?'Wren':'Alder');
 return ns.map(n=>({t:`\u201c${n}.\u201d`,sub:n==='Philippa'?"It was Nan's real name":`A ${sex}`,set:()=>{st.d.kids.push({name:n,sex,t:st.d.t});st.d.next=null},fx:{heart:2,people:1,flag:n==='Philippa'?'kidNan':'kid1'},
  out:[`You say it out loud. \u201c${n}.\u201d`,n==='Philippa'?"You found it in the palace account books, the year she came. Nobody had ever thought to ask her. She'd have said that it was a silly name for a cook.":"It fits. You say it a few more times, to make sure.","You don't put the baby down until the morning. Nobody can make you."]}))}
const COURT=(()=>{
const U=CAMP.u, D=()=>st.d, clampT=x=>cl(Math.round(x),0,10);
const ACTS=2, LAST=9, BIG_MAX=1, BIG_LAST=2, YEAR=()=>`${D().t%2?'Autumn':'Spring'}, ten years on${D().t>1?', and '+['','one year','two years','three years','four years','five years'][Math.floor(D().t/2)]+' more':''}`;
const nanThere=()=>F3('nanLives')&&!F3('nanRest')&&!F3('nanKept')||F3('nanBack');
const fear=()=>{const d=D();return clampT(1+d.wives.length*1.5+d.kids.length*2.5+(nanThere()?1:0)+(F3('wickHeir')?1:0)+d.fx)};
const grip=()=>fear()-D().courage;
// ---------- what each land thinks of him (0 to 10). Worked out once, when chapter three starts ----------
// op = 1 + 2 x mood, plus how the land was won, the laws, and whether it borders a land he destroyed. Power can scare a land but not make it love him: lands he invaded or that gave in stop at 6.
const WON={home:2,sway:2,bribe:0,inv:-1,bowed:-1}, WONTEXT={home:'Joined you by choice.',sway:'Joined you by choice.',bribe:'You bought them.',inv:'You invaded them.',bowed:'Gave in to you.',dest:'Nobody lives here now.'};
const STANCE={loves:'Loves you',accepts:'Accepts you',fears:'Fears you',hates:'Hates you'};
const nearDest=k=>k!=='valley'&&(CAMP.NEAR[k]||[]).some(j=>st.c.own[j]&&st.c.own[j].how==='dest');
function opInit(){const c=st.c,op={};for(const k in c.own){const o=c.own[k];if(k==='king'||o.how==='dest')continue;const L=c.law||[];
  let v=1+2*(o.mood??1)+(WON[o.how]||0)+(L.includes('fair')?1:0)+(L.includes('widow')?(o.how==='inv'?2:1):0)-(L.includes('count')?1:0)+(L.includes('open')?1:0)-(nearDest(k)?1:0)+(k==='high'&&c.fl.bare?2:0)-(k==='abbey'&&c.fl.nanMoved?1:0);
  if(o.how==='inv'||o.how==='bowed')v=Math.min(v,6);op[k]=cl(Math.round(v),0,10)}return op}
function stance(k){const d=st.d,o=d&&d.op&&d.op[k],w=st.c.own[k];if(o==null||!w||w.how==='dest')return null;if(o>=7)return'loves';if(o<=2)return'hates';
  return w.how==='inv'||w.how==='bowed'||nearDest(k)||st.c.law.includes('hush')||st.dread>=18?'fears':'accepts'}
const stances=()=>{const o={};for(const k in st.d.op){const s=stance(k);if(s)o[k]=s}return o};
const RANK={hates:0,fears:1,accepts:2,loves:3}, LNAME=k=>k==='valley'?'Your valley':LAND[k].name;
const STANCELINE={hates:n=>`${n} hates you now. Their taxes will come in late.`,fears:n=>`${n} is afraid of you now. They'll pay, and they'll keep quiet.`,loves:n=>`${n} loves you now. Somebody there has named a baby after you.`,accepts:(n,from)=>from==='loves'?`${n} doesn't love you the way they did. They still pay.`:`${n} has made their peace with you.`};
// the half-year report gets one line when a land moves into a new stance: the biggest move only
function stanceLine(){const d=D(),was=d.stn||{},now=stances();let best=null;if(Object.keys(was).length)for(const k in now)if(was[k]&&was[k]!==now[k]){const sc=Math.abs(RANK[now[k]]-RANK[was[k]]);if(!best||sc>best.sc)best={k,sc,to:now[k],from:was[k]}}d.stn=now;return best?STANCELINE[best.to](LNAME(best.k),best.from):null}
const loves=k=>stance(k)==='loves',accepts=k=>stance(k)==='accepts',fears=k=>stance(k)==='fears',hates=k=>stance(k)==='hates';
// ---------- what each stance does (gold, gifts, the plot, the council) ----------
// A land pays by how it feels: before the guards, fear pays best. Frightened and hating lands then cost the most to watch (GARRISON), so a land that loves him ends up paying best. Chapter three's income is GBASE + GMUL x the sum of each land's gold x its rate, laws included.
const RATE3={hates:.3,accepts:.8,fears:1,loves:.9}, GBASE=3, GMUL=.8;
// a land that fears or hates him has to be watched: guards and tax men, paid every half-year, and said so in the report. Lands that accept him cost a little, and lands that love him cost nothing
const GARRISON={accepts:.1,fears:.3,hates:.6,base:2};
const GIFT_GOLD=15, MAX_GIFTS=2, FEAST_COST=60, BOUGHT_PAY=60, BOUGHT_EVERY=4;
// the plot creeps up a little each half-year. Frightened lands hide things, hating lands hide more, loving lands (three or more) help. Lords at 2 or less add a whole point
const PLOT_BASE=.2, PLOT_FEAR=.1, PLOT_HATE=.25, PLOT_CAP=1, PLOT_HELP=.02, PLOT_SPY=.035, PLOT_LORDS=1;
// lords and people each have a bottom band (0 to 2) and a top band (8 to 10)
const LO=2, HI=8, RIOT_LOSS=30, PEOPLE_GIFT=10, SCENE_GAP=2;
// council jobs cost something: gold, or goodwill with the other side
const JOBCOST={lords:30,folk:35,plots:25}, SCENECOST={guard:60,grain:90,silk:70};
const lc=k=>LNAME(k).replace(/^The /,'the ').replace(/^Your /,'your '), short=p=>p.name.split(' ').pop();
function landIncome(){const lm=CAMP.lawMul();let s=0;for(const k in D().op){const t=stance(k);if(t)s+=LAND[k].gold*RATE3[t]*lm}return Math.round(GBASE+GMUL*s+CAMP.flat()*.15)}
// what the guards in frightened and hating lands cost this half-year
function garrison(){const lm=CAMP.lawMul();let n=0,c=0;for(const k in D().op){const t=stance(k);if(GARRISON[t]&&t!=='base'){n++;c+=GARRISON.base+LAND[k].gold*GMUL*lm*GARRISON[t]}}return{n,cost:Math.round(c)}}
// lands that hate him pay less than a half of what they owe: the biggest of them are named in the report, once the shortfall adds up to something
function payLine(skip){const lm=CAMP.lawMul(),L=[];let lost=0;for(const k in D().op)if(hates(k)){const x=LAND[k].gold*(RATE3.accepts-RATE3.hates)*GMUL*lm;lost+=x;L.push([k,LAND[k].gold])}
  if(lost<3||!L.length)return null;L.sort((a,b)=>b[1]-a[1]);const ns=(L.length>3?L.slice(0,2):L).map((x,i)=>i?lc(x[0]):LNAME(x[0])),all=L.length>3?[...ns,`${L.length-2} more`]:ns;
  if(skip&&L.length===1&&skip.includes(ns[0]))return null;
  return `${all.length>1?all.slice(0,-1).join(', ')+' and '+all[all.length-1]:all[0]} paid about a third of what they owed.`}
// the plot: lands that love him warn him (3 or more), lands that fear or hate him hide things. What lands add is capped
function plotMove(){const s=stances(),n=x=>Object.values(s).filter(v=>v===x).length,add=Math.min(PLOT_CAP,PLOT_FEAR*n('fears')+PLOT_HATE*n('hates')),help=n('loves')>=3?PLOT_HELP:0;
  return{add,help,net:+(add-help).toFixed(2),key:(help?'L':'')+(add?(n('hates')?'H':'F'):'')}}
const PLOTTEXT={L:"Lands that love you are passing on what they hear. It's harder to plot against you.",H:"Lands that hate you are hiding your enemies. It's easier to plot against you.",F:"Frightened lands are keeping what they hear to themselves. It's easier to plot against you."};
// some lands help and others don't: say both, without claiming the plot is easier and harder at once
const plotText=key=>key==='LH'?"Lands that love you are passing on what they hear, but lands that hate you are hiding your enemies.":key==='LF'?"Lands that love you are passing on what they hear, but frightened lands are keeping quiet.":PLOTTEXT[key]||'';
// each spring, lands that love him send something: at most two a spring, whichever lands have waited longest
const GIFTS=['gold','people','skill'];
const councillor=k=>PEOPLE3.find(p=>p.land===k&&(!p.when||p.when()));
function giftFor(k){const d=D(),n=d.gn[k]||0,p=councillor(k);for(let i=0;i<3;i++){const g=GIFTS[(n+i)%3];
  if(g==='skill'&&!(p&&skilled(p).good<3))continue;if(g==='people'&&d.people>=10)continue;return g}return'gold'}
function springGifts(){const d=D(),L=Object.keys(d.op).filter(loves).sort((a,b)=>(d.gt[a]??-99)-(d.gt[b]??-99)),out=[];
  for(const k of L.slice(0,MAX_GIFTS)){const g=giftFor(k),n=LNAME(k);d.gt[k]=d.t;d.gn[k]=(d.gn[k]||0)+1;
   if(g==='gold'){st.gold+=GIFT_GOLD;out.push(`${n} sent ${GIFT_GOLD} gold.`)}
   else if(g==='people'){d.people=clampT(d.people+1);out.push(`${n} sent families to settle in the city. The people are pleased.`)}
   else{const p=councillor(k);d.skill[p.id]=(d.skill[p.id]||0)+1;out.push(`${n} sent help to ${p.name}, who is better at the job now.`)}}
  return out}
// a land that fears or hates him won't send its lord to the council. People keep away, they don't argue
const away=p=>!!p.land&&(fears(p.land)||hates(p.land));
const awayText=p=>`${short(p)} won't come. `+(hates(p.land)?`${LNAME(p.land)} has stopped writing to you.`:`${LNAME(p.land)} is afraid of you.`);
function candidates(k){const d=D(),p=seat3(k),all=PEOPLE3.filter(x=>x.seat===k&&(!x.when||x.when())&&(!p||x.id!==p.id)).map(skilled);
  return{ok:all.filter(x=>!away(x)),away:all.filter(away)}}
// someone already sitting leaves if their land comes to hate him (a land that only fears him keeps its lord)
function leavers(){const d=D(),out=[];for(const k of Object.keys(SEATS)){const p=seat3(k);if(p&&p.land&&hates(p.land)){delete d.seats[k];out.push(`${p.name} has gone home to ${LNAME(p.land)}. The ${SEATS[k].t.toLowerCase()}'s chair is empty, and nobody says why.`)}}return out}
// feast a land: 25 gold and one action, +2 with that land, once a year each. The cap of 6 on invaded or surrendered lands still holds
function feastInfo(k){const d=D(),w=st.c.own[k],o=d.op[k],capped=(w.how==='inv'||w.how==='bowed')&&!(d.thaw&&d.thaw[k])||!!(d.cap&&d.cap[k]),room=(capped?Math.max(6,o):10)-o,last=d.ft[k];
  if(last!=null&&d.t-last<2)return{ok:false,sub:"You fed them this year",msg:`You held a feast in ${lc(k)} not long ago. They'll look forward to the next one, next year.`};
  if(room<=0)return{ok:false,sub:capped?"They won't warm to you yet":"They couldn't like you more",msg:capped?`${LNAME(k)} won't think better of you than this, not yet. A feast won't change that.`:`${LNAME(k)} couldn't think more of you.`};
  if(st.gold<FEAST_COST)return{ok:false,sub:`You need ${FEAST_COST} gold`,msg:''};
  if(d.acts<1)return{ok:false,sub:"You've run out of time this half year",msg:''};
  return{ok:true,room,sub:room<2?`${FEAST_COST} gold. Only +1: they won't go further yet`:`${FEAST_COST} gold and one of your two things to do`,msg:room<2?(capped?`${LNAME(k)} is still wary of you. A feast will only help a little.`:`${LNAME(k)} already thinks very well of you. A feast only gets you one more.`):''}}
const FEASTS=[k=>`The tables go out in the square in ${lc(k)}. There's roast pork, and a band that only knows one song. Everybody sings along anyway.`,k=>`You spend the evening in ${lc(k)} eating whatever you're handed. By midnight, somebody's put a hat on you. Nobody asks you to take it off.`,k=>`Half of ${lc(k)} turns up. The other half turns up to see why the first half's so cheerful. There's more food than anybody can eat, and nobody leaves early.`];
function feastLand(k){const d=D(),f=feastInfo(k);if(!f.ok)return land(k);spend();d.ft[k]=d.t;const a=U.nums();U.apply({gold:-FEAST_COST,land:{[k]:2}});
  story('market',{},[U.pick(FEASTS)(k)],()=>hub(),U.chip(a,U.nums()))}
// bought lands ask to be paid again every second year: 30 gold, or a colder land
const boughtDue=()=>{const d=D();return Object.keys(d.op).find(k=>st.c.own[k]&&st.c.own[k].how==='bribe'&&d.t-(d.bq[k]??0)>=BOUGHT_EVERY)||null};
const BOUGHT=k=>({scene:'palace',art:{sit:1,day:.8,v:'merchant'},say:[`A letter comes from ${LNAME(k)}. It's very polite. It says that it's been two years since you bought them, and that they'd like to remind you how that went.`,`They don't ask for a number. They don't need to. Everybody in ${lc(k)} knows what the first one was.`],
 ch:()=>[{t:"Pay it, and thank them",sub:`${BOUGHT_PAY} gold`,need:()=>st.gold>=BOUGHT_PAY,why:"You can't afford it",fx:{gold:-BOUGHT_PAY},out:[`You send it with a note. It says that it was a good bargain, and that you'd make it again. The second part's even true.`]},
  {t:"Say that a bargain is a bargain",sub:"They'll remember it",fx:{land:{[k]:-2}},out:[`You send a polite letter back. Nobody in ${lc(k)} writes again. The next time anyone from there passes through, they look at the floor.`]}]});
// ---------- lords, people and fear pull against each other (T4) ----------
// lords and people have a bottom band (0 to 2) and a top band (8 to 10). Fear has four states. Each one shows up in a report line, a scene or the feast.
const lowLand=()=>{const d=D();let b=null;for(const k in d.op){const w=st.c.own[k];if(!w||w.how==='dest')continue;if(b==null||d.op[k]<d.op[b])b=k}return b};
const nStance=f=>Object.keys(D().op).filter(f).length;
const fearState=()=>{const f=fear(),g=grip();return f<=2?'untouchable':g>=3?'shaky':f>=5&&g<=1?'steady':f>=5?'exposed':'plain'};
const fearTag=()=>({untouchable:'untouchable',shaky:'shaky',steady:'steady',exposed:'exposed',plain:''})[fearState()];
const FEARTEXT={untouchable:"There's almost nothing left that you could lose. Nobody can get at you. The people won't love you past \u201ccontent\u201d, and the lords wonder who comes after you.",
 shaky:"Your fear is bigger than your courage. Your answers still work, but each powerful one makes you quieter, and the lands that love you cool a little.",
 steady:"You're afraid, and you face it. Your heir makes you look permanent, so the lords relax. At the feast, being brave and loving is worth more. Your family is known by name.",
 exposed:"Everyone knows who you love. Every so often somebody tries something. You can't be hurt. They can.",
 plain:"It's always there. It doesn't change anything yet."};
// what a band is doing right now, in plain words (Your court)
function bandText(){const d=D(),r=[];
 if(d.lords>=HI)r.push(['The lords',"You dine with them every night. The people have noticed."]);else if(d.lords<=LO)r.push(['The lords',"They keep their distance. Plots come easier."]);
 if(d.people>=HI)r.push(['The people',"They bring you gifts. The lords say you rule for the mob."]);else if(d.people<=LO)r.push(['The people',`They're stopping the tax carts. It's costing you ${RIOT_LOSS} gold a half-year.`]);
 return r}
// ---- doing things costs something. The same thing twice in a half-year has half the effect the second time, rounded down
const half=v=>Math.trunc(v/2);
function jobFx(j,p){const d=D(),n=p.good,prev=d.jl[j.id]===d.t-1,twice=(d.did[j.id]||0)>=1,why=[];let main,cost={};
 if(j.id==='gold'){main={gold:20*n+10};if(prev){cost.people=-1;why.push("You're squeezing the treasury again, a second half-year running. The people can tell.")}}
 else if(j.id==='lords'){main={lords:n>1?2:1};cost={gold:-JOBCOST.lords,people:-1};why.push("You've let the lords off a tax, and the people know exactly who pays for it.")}
 else if(j.id==='folk'){main={people:n>1?2:1};cost={gold:-JOBCOST.folk};if(n>=2){cost.lords=-1;why.push("You fixed something that a few of the lords were making money from.")}}
 else{main={plot:-n};cost={gold:-JOBCOST.plots};if(d.plot<=2){cost.lords=-1;why.push("Nobody likes being spied on. The men you read about turned out to be loyal.")}}
 if(twice){for(const k in main)main[k]=half(main[k])}
 return{fx:{...main,...cost},why,twice,gold:-(cost.gold||0)}}
const SIGN=v=>(v>0?'+':'\u2212')+Math.abs(v);
function fxText(fx){const o=[];if(fx.gold)o.push(`${SIGN(fx.gold)} gold`);if(fx.lords)o.push(`${SIGN(fx.lords)} lords`);if(fx.people)o.push(`${SIGN(fx.people)} people`);if(fx.plot)o.push(`plots ${SIGN(fx.plot)}`);return o.join(', ')||'Nothing, this time'}
function jobInfo(j,p){const d=D(),f=jobFx(j,p),broke=st.gold<f.gold;return{...f,ok:d.acts>=1&&!broke,sub:d.acts<1?"You've run out of time this half year":broke?`You need ${f.gold} gold`:fxText(f.fx)+(f.twice?' (second time: half)':'')}}
function useJob(j,p){const d=D(),f=jobFx(j,p);d.did[j.id]=(d.did[j.id]||0)+1;d.jl[j.id]=d.t;U.apply(f.fx);if(p.id==='perrin3')d.plot=cl(d.plot+1,0,10);return f}
// the city walk: +1 people only while they're 6 or less and he didn't walk last half-year. Otherwise he hears a rumor about the land that likes him least
const WHYR={bribe:"\u201cThey say you bought them,\u201d she says. \u201cThey say it quite a lot.\u201d",inv:"\u201cThey say you came with an army,\u201d she says. \u201cThey haven't said it quietly.\u201d",bowed:"\u201cThey only gave in because they had to,\u201d she says. \u201cThey haven't forgotten that.\u201d",sway:"\u201cThey say you promised a lot,\u201d she says, \u201cand then got busy.\u201d",home:"\u201cThey say you've forgotten where you started,\u201d she says."};
function rumor(){const k=lowLand();if(!k)return null;const w=st.c.own[k],s=stance(k);return `A woman with a basket of eggs tells you that ${LNAME(k)} ${s==='hates'?'hates you':s==='fears'?'is afraid of you':s==='loves'?"likes you least, and that isn't saying much":'likes you least'}. ${WHYR[w.how]||WHYR.sway}`}
const walkHelps=()=>{const d=D();return d.people<=6&&d.jl.walk!==d.t-1&&!d.did.walk};
// ---- the four scenes. Each has three choices with three attitudes. The powerful one always works. What it costs comes through the people he loves, or through how the lands feel
const dear=()=>{const d=D();return d.kids[0]?d.kids[0].name:d.wives[0]?SUITORS[d.wives[0]].name:nanThere()?'Nan':F3('wickHeir')?'Wick':'somebody you love'};
const SC4={
 names:()=>({scene:'palace',art:{sit:1,day:.1,v:'none'},say:[`You wake in the dark, because a stair has creaked. It isn't one of the usual stairs.`,`There's a man in a servant's coat on the landing. He's got a knife, and a careful look. He's saying ${dear()}'s name under his breath, so that he doesn't forget it. Somebody told it to him. Somebody paid.`,"He can't hurt you. Everybody knows that. That's why he came for them."],
  ch:()=>[{t:by("Say a word to the dead in the wall","Let Vharis look in at the window","Say one small word, and take the knife away"),sub:"It works. It always does",fx:{quiet:2,heart:-1,flag:'kidSaw'},set:()=>echo('names'),
    out:[by("They come out of the plaster, very politely, and take him away. It's over in the time that it takes to say so.","She doesn't say anything. She doesn't need to. He drops the knife, and sits down on the stair.","His hand opens. The knife goes down the stairs by itself, and he goes after it."),`It works, the way that it always does. ${dear()} is in the doorway, with a blanket, and saw all of it.`,`Nobody mentions it at breakfast. ${dear()} watches you eat, as if to see what else you can do.`]},
   {t:"\u201cWake the house. Nobody sleeps alone tonight.\u201d",sub:`${SCENECOST.guard} gold, and the lords hate the guards`,need:()=>st.gold>=SCENECOST.guard,why:`You haven't got ${SCENECOST.guard} gold`,fx:{gold:-SCENECOST.guard,lords:-1},
    out:["You've never seen so many people so wide awake. Somebody finds a guard for every stair, and somebody else finds the money. The man in the servant's coat is shown out, with some courtesy, and a large escort.","The lords don't like being searched at their own dinner. They say it's very sad, to live in a place where a King has to do that."]},
   {t:"Shout for the house",sub:"They love you. Let them help",need:()=>D().people>=6,why:"The people don't love you enough yet",fx:{people:1,courage:1},
    out:["You don't shout anything clever. You shout that there's a man on the stairs. Within a minute there's a cook with a ladle, two grooms, a woman in a nightshirt with a very large goose, and a man who's changed his mind about his career.","Nobody's hurt. In the morning, somebody's left a bunch of flowers on the stair, and a note that says SORRY ABOUT THE GOOSE."]}]}),
 charter:()=>({scene:'palace',art:{sit:1,day:.8,v:'none'},say:["The lords have brought you a present. It's eleven pages, tied up with a ribbon, and every one of them has signed it already. One of them's brought a basket of pears, in case that helps.","It's called a charter. It says that the lords keep their own courts, and their own taxes, and that nobody does anything about the roads without asking them first. It says that the King is much loved. It says so in three different places.","Nobody asks you to sign it. They've been very careful about that. They stand about in the hall, looking at the pears, and wait for you to find it agreeable."],
  ch:()=>[{t:"Sign it",sub:"They'll be delighted",fx:{lords:1,people:-2,plot:-1},out:["You sign it. There's a round of applause, and somebody opens a bottle that's been waiting.","The pears are very good. The first thing to change is the roads. They're lovely roads, and they all go to the lords' houses. The people have a talent for noticing which way a road goes."]},
   {t:"Read it with the Voice, line by line",sub:"Rewrite it, so that it works for both",need:()=>{const v=seat3('voice');return!!v&&v.good>=2},why:"You need a Voice of the people who's good at the job",fx:{lords:-1,people:1},out:[`${(seat3('voice')||{name:'Your Voice'}).name} reads it twice, with a pencil. By the end it's nine pages, and the roads go to the market as well.`,"The lords sign. They're not delighted. One of them says it's the first time anyone's ever made him read a contract. He says it as if he's rather impressed."]},
   {t:by("Put it in the fire, without touching it","Let Vharis eat it, slowly","Fold it in half, and then in half again"),sub:"They'll understand",fx:{lords:-1,quiet:1,lands:-1},set:()=>echo('charter'),out:[by("It goes up with a very small noise. The ribbon lasts longest.","She's very delicate about it. She picks out the pears first.","It gets smaller and smaller, until it's nothing, and the lords look at the place where it was."),"It works. Nobody says another word about roads. Every lord in the room remembers it, and so does every cousin they write to. The next time you ride out, the lands are a little quieter than they used to be."]}]}),
 riot:()=>({scene:'market',art:{},say:["There are four hundred people in the square, and they've turned over a cart. Not very hard. It's a polite sort of riot, with signs. One of them says THE KING SMELLS OF ROSES AND OUGHT TO KNOW BETTER.","Nobody throws anything at you. They wouldn't. You're on the palace steps, where they can all see you, and they've got a lot to say, and it comes to about the same thing. They're hungry, and tired of being asked to be patient.","You could end it with a word. You both know it. That's what makes it hard to know which word."],
  ch:()=>[{t:by("Let the dead stand along the edge of the square","Let Vharis go over once, low","Say \u201cgo home\u201d, and mean it"),sub:"The square empties. It always does",fx:{people:1,quiet:2,heart:-1},set:()=>echo('riot'),out:[by("They don't do anything. They're only there. It's enough.","She doesn't breathe any fire. The shadow's all that it takes.","It isn't loud. It's the way that you mean it."),`The square empties. It works, the way that it always does. ${dear()}'s at an upstairs window, and has watched all of it. You can feel it between your shoulders, for days.`]},
   {t:"Open the granaries",sub:`${SCENECOST.grain} gold. Feed all of them`,need:()=>st.gold>=SCENECOST.grain,why:`You haven't got ${SCENECOST.grain} gold`,fx:{gold:-SCENECOST.grain,people:3},out:["It takes all day. There's soup, and bread, and nobody's asked to do anything. By the middle of the afternoon, somebody starts to sing. It's the song about the King who smelled of roses. They've added a verse.","In the evening there's a cart outside the palace gate, put back on its wheels. Somebody's left a note on it. It says, \u201cSorry about the cart.\u201d"]},
   {t:"Go down, and stand in the middle",sub:"No guards. No crown",fx:{people:2,lords:-1,courage:1},out:["It's a long way down the steps. Nobody moves, at first. Then an old man with a placard says, \u201cWell, you'd better have this, then,\u201d and gives you a turnip.","You stay until dark. You hear a great deal. The lords say, afterward, that a king shouldn't be talked to like that. You say that you're not sure that he shouldn't."]}]}),
 gates:()=>{const k=lowLand();return{scene:'tower',art:{lights:.8},k,say:[`A rider comes back from ${k?LNAME(k):'the north'} with his hat in his hands. The gates were shut. It wasn't rude. A boy on the wall said that the lord was at his prayers, and had been since Tuesday, and might be for some time.`,"All of the lords have gone very devout lately. Nobody's said anything to your face. Nobody will. There are only a lot of lovely, closed doors."],
  ch:()=>[{t:by("Send the dead to stand at the gate","Send Vharis, to sit on the road","Walk up, and say a word at the lock"),sub:"The gates open. They always do",fx:{quiet:1,lands:-1},set:()=>{echo('gates');D().gk=k},out:[by("They don't knock. They wait. They're very good at it. At dawn, the gate opens from the inside.","She sits in the road, and she's very patient, and she's a very large dragon. At noon, somebody comes out with a plate of cakes.","The lock goes with a small, sad click."),`It works. Nobody in ${k?lc(k):'the north'} says a word about it afterward. They'll all remember it, and so will their neighbors. The lands have heard.`]},
   {t:"Send the lord's wife something lovely",sub:`${SCENECOST.silk} gold. Ask for nothing`,need:()=>st.gold>=SCENECOST.silk,why:`You haven't got ${SCENECOST.silk} gold`,fx:{gold:-SCENECOST.silk,lords:2},out:["It's a very good present. It's a bolt of green silk, and a note that doesn't ask for anything. You send it with a rider, and you tell him to stay at the gate for exactly as long as it takes.","It takes three days. The gate opens from the inside. The lord himself comes out to say that he's been unwell."]},
   {t:"Send the riders home, and wait",sub:'The lords will like it. It also gives them time to plot',go:()=>({fx:{plot:1,lords:1,...(k?{land:{[k]:-1}}:{})},out:["You tell your riders to come home, and you leave the gates shut. It's the hardest thing you've done in a year. Nobody's been rude to anybody. It would feel better if they had.","Slowly, over a season, the doors begin to open again. The lords are rather touched. They think you've been very good about it. They've also had a whole season to talk, with nobody listening. Down in "+(k?lc(k):'the north')+", the boy on the wall is still keeping count."]})}]}}};
// echoes: a powerful answer comes back two half-years later as a short scene (once each)
const echo=id=>{const d=D();d.echo=d.echo||[];if(d.echo.some(e=>e.id===id)||d.seen.includes('echo_'+id))return;d.echo.push({id,due:d.t+2})};
const SC5=SCENES3({D,dear,LNAME,lc,stance,nanThere,fearState:()=>fearState(),echo});
for(const f of SC5.fix)if(!FIX3.some(x=>x.id===f.id))FIX3.push(f);
// which one of these comes next, if any. At most one a half-year, and each at most once a year (the charter once, ever)
const gap=id=>{const l=D().sc[id];return l==null||D().t-l>=SCENE_GAP};
let RND=Math.random;
function dueScene(){const d=D();
 if(d.lords>=HI&&d.sc.charter==null)return'charter';
 if(fear()>=5&&(d.people>=HI||nStance(loves)>=3)&&gap('names')&&RND()<.5)return'names';
 if(d.people<=LO&&gap('riot'))return'riot';
 if(d.lords<=LO&&gap('gates'))return'gates';
 return null}
// ---------- the feast: what he is and who stands with him ----------
function feastScore(x){const d=D(),c=st.c,F=fear(),st4=fearState();
 const base={courage:d.courage*.95,know:Math.min(8,d.know)*.85,power:Math.min(5,(st.army+c.levy)/500)+.5,heart:Math.min(30,c.heart)*.2}[x.use];
 let help=(d.courage+Math.min(8,d.know))*.14+(d.wives.length||d.kids.length||nanThere()?.8:0)+(d.people>=7?.7:0)-(d.people<=LO?.7:0)-(F3('famAway')?1:0)+(x.use==='know'&&has3wife('linnea')?1:0)+(x.use==='know'&&has3wife('sorrel')?1:0)+(x.use==='courage'&&has3wife('runa')?1:0);
 const prop=st4==='steady'&&(x.use==='courage'||x.use==='heart')?.4*(F-4):0, lands=cl(.3*(nStance(loves)-nStance(hates)),-1.2,1.2);
 const s=base+help+prop+lands-F*.68;return{s,prop,lands,res:s>=7.2&&x.use!=='power'?'great':s>=3.4?'hard':'awful'}}
// ---------- how choices change things. campaign.js calls these
function apply(fx){const d=D(),shaky=fx.quiet>0&&fearState()==='shaky';for(const k of['lords','people'])if(fx[k])d[k]=clampT(d[k]+fx[k]);if(fx.courage)d.courage=cl(+(d.courage+(fx.courage>0?fx.courage*.36:fx.courage)).toFixed(2),0,10);if(fx.scare)d.fx=cl(d.fx+fx.scare,-8,6);if(fx.plot)d.plot=cl(d.plot+fx.plot,0,10);if(fx.know)d.know+=fx.know;if(fx.love)for(const k in fx.love)d.love[k]=(d.love[k]||0)+fx.love[k];
 if(fx.land)for(const k in fx.land)bump(k,fx.land[k]);if(fx.lands)for(const k in d.op)bump(k,fx.lands);
 // shaky: a powerful answer also makes him quieter, and lands that love him cool a little
 if(shaky){st.c.quiet+=1;for(const k in d.op)if(loves(k))bump(k,-1)}
 // untouchable: nobody loves a king who doesn't love anything
 if(fearState()==='untouchable'&&d.people>7)d.people=7}
// a land's opinion moves by n. Power can't make a land love him: lands he invaded or that gave in don't climb past 6
function bump(k,n){const d=D(),o=d.op[k],w=st.c.own[k];if(o==null)return;const cap=((w&&(w.how==='inv'||w.how==='bowed')&&!(d.thaw&&d.thaw[k]))||(d.cap&&d.cap[k]))?Math.max(6,o):10;d.op[k]=cl(n>0?Math.min(o+n,cap):o+n,0,10)}
const nums=()=>({lords:D().lords,people:D().people,fear:fear()});
const fill=s=>{const d=D();if(!d)return s;const k=d.kids[0],w=d.wives[0]||d.court;const m=k&&k.sex==='boy';return s.replaceAll('{He}',m?'He':'She').replaceAll('{he}',m?'he':'she').replaceAll('{him}',m?'him':'her').replaceAll('{child}',k?k.name:'The baby').replaceAll('{wife}',w?SUITORS[w].name:'she').replaceAll('{teacher}',teacher())};
const art=a=>{a={...a};if(typeof a.who==='string')a.who=FNAME.indexOf(a.who);if(typeof a.bg==='string')a.bg=BGN.indexOf(a.bg);return G.names(a)};
const val=x=>typeof x==='function'?x(st.c):x;
const shuffle=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const scene=(o,next)=>U.scene({...o,scene:val(o.scene),art:art(val(o.art)||{})},next);
const story=(sc,a,say,next,note)=>{const L=U.lines(say);if(note&&L.length){const q=L[L.length-1];L[L.length-1]=[q[0],q[1],q[2]||null,q[3]||null,note]}G.play({scene:sc,art:art(a),lines:L,next},false)};

// ---------- the hub ----------
function hub(report){const d=D();st.node='court';if(report)d.report=report;const v=d.wives[0]?SUITORS[d.wives[0]].vis:'none',m=seat3('voice')||seat3('marshal');
 const look={bram3:'bram',pell3:'pell',hessa3:'hessa',anders:'lucan',crane3:'crane',torva3:'torva',dace:'knight'};
 G.map(()=>main(),'palace',art({sit:1,day:d.t%2?.5:.9,v,v2:m?look[m.id]||'none':'none'}));G.save()}
const mood=n=>n<=2?'furious':n<=4?'unhappy':n<=6?'content':n<=8?'pleased':'devoted';
function gripText(){const g=grip();return by(["The dead obey you at once.","The dead obey you, but sometimes they wait a moment first.","The dead are slow to obey you. They keep turning their heads."],["Vharis is easy with you.","Vharis has started to flinch when you climb up.","Vharis won't let you ride her. She says it's the smell."],["The world does as you say.","You sometimes have to say things twice.","Your magic keeps failing. You doubt every word."])[g<=1?0:g<=4?1:2]}
function main(){const d=D();st.node='court';d.at='main';const left=d.acts,sum=[...(d.report||[]),`The lords are ${mood(d.lords)}. The people are ${mood(d.people)}. ${gripText()}`];
 const cur=['Your court',{t:"Let time pass",go:pass,small:left>0,main:!left}],info={t:"Your court",go:sheet,small:1};
 if(!left)return G.panel(YEAR(),"You've done what you can for now. The seasons turn whether you're ready or not.",sum,[info,cur[1]]);
 const fam=family();
 G.panel(YEAR(),`You've got time for ${left===2?'two things':'one more thing'} before ${d.t%2?'spring':'autumn'}. What will you do?`,sum,[
  {t:"Hold court",sub:"Settle people's problems",go:court},{t:"Go courting",sub:d.wives.length?"There's always room for one more":"Spend time with someone",go:courting},
  {t:"See your family",sub:fam.length?"And your friends":"Nobody yet",off:!fam.length,go:familyMenu},{t:"Call your council",sub:"Give someone a job to do",go:council},
  {t:"Walk in the city",sub:walkHelps()?"+1 people, in a borrowed hat":"Mostly to listen. In a borrowed hat",go:walkCity},{t:`Talk to ${teacher()}`,sub:"Find out what they really want".replace('they',by('he','she','he')).replace('want','wants'),off:d.talk>=TALK3().length,go:talk},info,cur[1]])}
const spend=()=>{D().acts--;D().report=[]};
const landRows=()=>Object.keys(st.c.own).filter(k=>k!=='king').map(k=>{const w=st.c.own[k];return[LNAME(k),w.how==='dest'?WONTEXT.dest:`${STANCE[stance(k)]||'Puts up with you'}. ${WONTEXT[w.how]||''}`.trim()]});
function sheet(){const d=D(),c=st.c,row=[['Gold',U.n0(st.gold)],['The lords',mood(d.lords)],['The people',mood(d.people)],['Your fear',`${fear()}${fearTag()?' \u00b7 '+fearTag():''}`],['',FEARTEXT[fearState()]],...bandText(),['Your courage',d.courage<=2?"You haven't needed much of it lately":d.courage<=5?"You're learning":"You're frightened, and you do it anyway"]];
 G.sheet("Your court",[["How it works",[["","The more you love, the more you're afraid of losing. If your fear gets bigger than your courage, your power starts to slip."],["","You can get rid of fear by getting rid of what you're afraid to lose. Or you can face it, and grow braver. Something's coming, and you'll need to be one or the other."]]],["Where things stand",row],...(d.more&&d.more.length?[["Since the last half-year",d.more.map(x=>["",x])]]:[]),...(d.rumors&&d.rumors.length?[["What people are saying",d.rumors.map(x=>["",x])]]:[]),["The lands",[...landRows(),...(d.t>0&&plotMove().key?[["",plotText(plotMove().key)]]:[])]],
  ["Your council",Object.keys(SEATS).map(k=>[SEATS[k].t,seat3(k)?seat3(k).name:'Nobody'])],...(d.rumors&&d.rumors.length?[["What this will mean later",later()]]:[]),["Your family",[...d.wives.map(k=>[SUITORS[k].name,'Your wife']),...d.kids.map(k=>[k.name,k.sex==='girl'?'Your daughter':'Your son']),...(F3('wickHeir')?[['Wick','Your heir']]:[]),...(nanThere()?[['Nan','In the kitchen']]:[])].concat(!d.wives.length&&!d.kids.length&&!nanThere()&&!F3('wickHeir')?[['Nobody yet','']]:[])]])}

// ---------- things to do ----------
function court(){const d=D();let pool=EV3.filter(e=>e.kind==='p'&&!d.seen.includes(e.id));if(!pool.length){d.seen=d.seen.filter(x=>!x.startsWith('c_'));pool=EV3.filter(e=>e.kind==='p')}const e=U.pick(pool);spend();d.seen.push(e.id);d.pend={q:[{k:'act',id:e.id}],i:0};runTurn()}
function walkCity(){const d=D(),help=walkHelps();spend();let i=d.walks.length>=WALK3.length?(d.walks=[],0):0;const left=WALK3.map((x,i)=>i).filter(i=>!d.walks.includes(i));i=U.pick(left);d.walks.push(i);const a=U.nums(),say=[WALK3[i]];
 U.apply({heart:d.walks.length%2,...(help?{people:1}:{})});if(!help){const r=rumor();if(r)say.push(r)}d.did.walk=(d.did.walk||0)+1;d.jl.walk=d.t;story('market',{},say,()=>hub(),U.chip(a,U.nums()))}
function talk(){const d=D(),t=TALK3()[d.talk++];spend();scene({...t,scene:'tower',art:{lights:.9,ghost:1}},()=>hub())}
// council
function council(){const d=D();G.panel("Your council",Object.keys(SEATS).some(k=>!seat3(k))?"There are empty chairs at the table. Choosing someone doesn't take up any of your time.":"They all stand up when you come in. You keep asking them not to.",[],[...Object.keys(SEATS).map(k=>{const p=seat3(k);return{t:SEATS[k].t,sub:p?p.name:`Empty. ${SEATS[k].does}`,go:()=>seat(k)}}),{t:"Public works",sub:"Something to spend your gold on",go:works},{t:"The lands",sub:"Feast one",go:lands},{t:"Back",go:main,small:1}])}
function seat(k){const d=D(),p=seat3(k),j=JOBS.find(x=>x.seat===k),{ok,away:gone}=candidates(k),opts=ok;
 const pick=x=>()=>{const was=p;d.seats[k]=x.id;G.sfx('stone');const h=U.line(x.hi),a=U.nums();if(x.land&&!d.seen.includes('seat_'+x.id)){d.seen.push('seat_'+x.id);U.apply({land:{[x.land]:1}})}const note=U.chip(a,U.nums());G.panel(x.name,h[1],[`${['','Fair','Good','Very good'][x.good]} at the job.`+(was?` ${was.name} takes it quite well.`:''),...(note?[note]:[])],[{t:"Back to the council",go:council}])};
 const pickOne=()=>G.panel(SEATS[k].t,`${SEATS[k].does}. Who do you want?`,[],[...opts.map(x=>({t:x.name,sub:x.line,go:pick(x)})),...gone.map(x=>({t:x.name,sub:awayText(x),off:true})),{t:"Back",go:p?()=>seat(k):council,small:1}]);
 if(!p)return pickOne();const info=jobInfo(j,p);
 G.panel(p.name,p.line,[`Your ${SEATS[k].t.toLowerCase()}. ${['','Fair','Good','Very good'][p.good]} at the job.`],[{t:j.t,sub:info.sub,off:!info.ok,go:()=>{spend();const a=U.nums(),f=useJob(j,p);story('palace',{sit:1,day:.7,v:'none'},[...j.out,...f.why],()=>hub(),U.chip(a,U.nums())||'The prince has fewer friends than he did')}},{t:"Choose someone else",off:!opts.length,go:pickOne},{t:"Back",go:council,small:1}])}
// public works: three things worth building, once each. Each costs gold and one of the two things to do, and changes something you can see
const WORKS=[
 {id:'road',t:"A road to every land",cost:200,fx:{people:1,lands:1},sub:"People +1, every land +1",out:["The road takes the whole year. There's a milestone every mile, and somebody's carved a tiny crown on each. By the autumn there are carts on it, going both ways.","The first thing that comes down it is a goat. Nobody knows whose. It's been given a name."]},
 {id:'hospital',t:"A hospital in the city",cost:120,fx:{people:2},sub:"People +2",out:["It's a long white building next to the fish market. There's a garden, and a pump that works.","On the first day, a woman with a broken wrist comes in and asks who's paying. She's told that it's you. She says she'll bring you a fish."]},
 {id:'hall',t:"A hall for the lords",cost:150,fx:{lords:2},sub:"Lords +2",out:["It's got more chairs than the council needs, and a very large fireplace. The lords say that it's exactly what they'd have asked for, if they'd been asked.","Somebody's had their coat of arms carved over every door. Yours is over the cellar."]}];
function works(){const d=D(),done=d.works||(d.works=[]);
 G.panel("Public works","Building takes gold, and one of your two things to do. Each can only be built once.",[],[...WORKS.map(w=>{const has=done.includes(w.id),ok=!has&&st.gold>=w.cost&&d.acts>=1;return{t:w.t,sub:has?"Built":st.gold<w.cost?`${w.cost} gold. You haven't got it`:d.acts<1?"You've run out of time this half year":`${w.cost} gold. ${w.sub}`,off:!ok,go:()=>buildWork(w)}}),{t:"Back",go:council,small:1}])}
function buildWork(w){const d=D();spend();d.works.push(w.id);const a=U.nums();U.apply({gold:-w.cost,...w.fx});story('market',{},w.out,()=>hub(),U.chip(a,U.nums()))}
// the lands: how each one feels, and a feast for the ones he wants to please
function lands(){const d=D(),ks=Object.keys(st.c.own).filter(k=>k!=='king'&&st.c.own[k].how!=='dest'&&d.op[k]!=null);
 G.panel("The lands",`A feast costs ${FEAST_COST} gold and one of your two things to do. It's worth +2 with that land, once a year for each.`,[],[...ks.map(k=>({t:LNAME(k),sub:STANCE[stance(k)],go:()=>land(k)})),{t:"Back",go:council,small:1}])}
function land(k){const d=D(),w=st.c.own[k],f=feastInfo(k);G.panel(LNAME(k),`${STANCE[stance(k)]}. ${WONTEXT[w.how]||''}`.trim(),f.msg?[f.msg]:[],[{t:"Hold a feast",sub:f.sub,off:!f.ok,go:()=>feastLand(k)},{t:"Back",go:lands,small:1}])}
// courtship
// he can't ask before half-year 2, and only once there's love (2) and three afternoons. Before then the choice isn't offered at all
const MIN_PROPOSE=2, MIN_AFTERNOONS=3, BABY_GAP=2;
const afternoons=k=>Math.max(D().aft&&D().aft[k]||0,D().dates[k]||0), canAsk=k=>D().t>=MIN_PROPOSE&&(D().love[k]||0)>=2&&afternoons(k)>=MIN_AFTERNOONS;
const wedGap=()=>{const w=Object.values(D().when);return w.length?D().t-Math.min(...w):-1};
const avail=()=>Object.keys(SUITORS).filter(k=>{const s=SUITORS[k];return(!s.path||s.path===st.f.path)&&(!s.when||s.when())});
const BG={maren:['gallery','gallery'],hanne:['yard','inn'],mirelle:['garden','harbor'],odile:['gallery','kitchen'],sorrel:['cellar','churchyard'],runa:['sky','cliff'],linnea:['garden','lighthouse']}, ASKBG={maren:'gallery',hanne:'yard',mirelle:'garden',odile:'kitchen',sorrel:'churchyard',runa:'sky',linnea:'lighthouse'};
const meet=(k,next)=>{D().met.push(k);story('close',{who:k,bg:'ball',smile:k==='maren'?0:1},SUITORS[k].meet(),next)};
function ball(next){const d=D(),go=n=>{const left=avail().filter(k=>!met3(k));if(!d.met.length&&!n)return story('tower',{lights:.8,v:'none'},["You walk out, and nobody says a word about it. The music goes on without you. You can hear it from the top of the tower, and it sounds better from up there.","They'll all still be here next week. People tend to wait for you."],next);if(!n||!left.length)return story('close',{who:d.met[d.met.length-1]||'maren',bg:'ball'},["The candles burn down, and people start looking for their coats."+(d.met.length>1?" You've danced four times, and only stepped on three people.":" You've danced twice, and nobody's dared to mention your feet."),({many:"You've got a list. You go up the stairs two at a time.",one:"You find, on your way up the stairs, that you're humming.",duty:"You came down here to get something done. You find, on your way up the stairs, that you're humming.",none:"You'd have bet the palace that you'd hate tonight. You find, on your way up the stairs, that you're humming."})[d.want]||"You find, on your way up the stairs, that you're humming."],next);
  U.scene({scene:'feast',art:art({v:'none',wed:0}),say:[n===3?"So. Who first?":"There's still time to talk to somebody else."],ch:[...left.map(k=>({t:SUITORS[k].name,sub:SUITORS[k].who,k})),{t:n<3?"Go to bed":"Leave",k:null,sub:n<3?"You've done enough talking":"It's your palace. You can meet them another day"}].map(x=>({t:x.t,sub:x.sub,out:null,set:()=>{d.pick=x.k},raw:1}))},()=>d.pick?meet(d.pick,()=>go(n-1)):go(0))};
 scene({scene:'feast',art:{v:'none',wed:0},say:BALLOPEN(),ch:[
  {t:"\u201cI've been looking forward to this.\u201d",sub:"You'd like to fall in love",fx:{heart:1},set:()=>{d.want='one'},out:["You mean it, too. You've got a whole island, and nobody to tell about your day.","The lords look at each other. They'd prepared a speech, and now they don't need it."]},
  {t:"\u201cWhy would I stop at one?\u201d",sub:"It's an old custom. Kings may marry as often as they like",fx:{lords:-1},set:()=>{d.want='many'},out:["It goes quiet, and then everybody starts talking at once. The lords had been hoping for one wedding, and one family to be jealous of.","By the end of the first dance, the whole room knows. Two people have gone home. Everybody else has moved a bit closer."]},
  {t:"\u201cThe kingdom needs an heir. Let's get on with it.\u201d",sub:"It's a job, like any other",fx:{lords:1,quiet:1},set:()=>{d.want='duty'},out:["The lords are very pleased. One of them's brought a list, with everybody's land written next to their name."]},
  {t:"\u201cI'd rather have the war back.\u201d",sub:"You were good at that",fx:{courage:1},set:()=>{d.want='none'},out:["Somebody laughs, and then stops, because they aren't sure that you're joking.","But you've come all the way downstairs, and the food does smell good."]}]},()=>go(3))}
function courting(){const d=D(),L=avail().filter(k=>!has3wife(k)),known=L.filter(met3),un=L.filter(k=>!met3(k)),full=!L.length;
 if(full)return G.panel("Go courting","You've already married everybody that you wanted to.",[],[{t:"Back",go:main,small:1}]);
 G.panel("Go courting",known.length?"Who would you like to spend some time with?":"You don't know anyone well enough yet.",d.wives.length?[`You're married to ${U.listOf(d.wives.map(k=>SUITORS[k].name))}. ${d.want==='many'?'They knew what they were marrying.':"You'd need to talk about it at home."}`]:[],[...known.map(k=>({t:SUITORS[k].name,sub:canAsk(k)?"You could ask her to marry you":(d.dates[k]||0)?"You're getting to know each other":SUITORS[k].brings,go:()=>date(k)})),...un.map(k=>({t:`Meet ${SUITORS[k].name}`,sub:SUITORS[k].who,go:()=>{spend();meet(k,()=>hub())}})),{t:"Back",go:main,small:1}])}
function date(k){const d=D(),s=SUITORS[k],n=d.dates[k]||0,love=d.love[k]||0;d.court=k;
 if(n<2){spend();d.dates[k]=n+1;d.aft=d.aft||{};d.aft[k]=(d.aft[k]||0)+1;return scene({...s.d[n],scene:'close',art:{who:k,bg:BG[k][n],smile:n}},()=>hub())}
 const again=()=>{spend();d.aft=d.aft||{};d.aft[k]=(d.aft[k]||0)+1;const a=U.nums();U.apply({love:{[k]:1},heart:1});story('close',{who:k,bg:BG[k][d.t%2]},[U.pick([`You spend the whole afternoon with ${s.name}. Nothing happens. You talk about soup, and the weather, and whether cats have favorites. You're home before you notice that it's got dark.`,`${s.name}'s brought sandwiches. You sit on a wall. She tells you a very long story about her aunt, and you'd like it to be longer.`,`It rains. You end up under a tree with ${s.name}, holding one umbrella between you. It's a small umbrella. Neither of you mentions that.`])],()=>hub(),U.chip(a,U.nums()))};
 if(!canAsk(k))return again();
 G.panel(s.name,`You've been thinking about ${s.name} a good deal. You've caught yourself doing it in meetings.`,[s.brings+'.'],[{t:"Ask her to marry you",sub:"You already know what she'll say",go:()=>propose(k)},{t:"Just spend the day together",go:again},{t:"Back",go:courting,small:1}])}
function propose(k){const d=D(),s=SUITORS[k];spend();const ask=()=>story('close',{who:k,bg:ASKBG[k]},s.ask,()=>wedding(k));
 if(!d.wives.length||d.want==='many')return ask();const w=SUITORS[d.wives[0]].name;
 scene({scene:'palace',art:{sit:0,day:.5,v:SUITORS[d.wives[0]].vis,v2:d.wives[1]?SUITORS[d.wives[1]].vis:'none'},say:[`Kings are allowed more than one wife here. It's an old custom. But it isn't the custom who you have to have breakfast with. You go to find ${w}, and it takes you a while to say it.`,`She hears you out. Then she says, \u201cDo you love her?\u201d`],ch:[{t:"\u201cYes. And I love you. That isn't going to change.\u201d",fx:{courage:1,heart:1},set:()=>{d.ok=1},out:[`She's quiet for a long time. \u201cWell, I've met her,\u201d says ${w}, \u201cand I like her a good deal more than I like most of your friends.\u201d`,"\u201cShe can have the room with the draft, though,\u201d she says."]},{t:"\u201cIt's good for the kingdom.\u201d",fx:{quiet:1,lords:1},set:()=>{d.ok=1},out:["\u201cI see,\u201d she says. She goes back to her book. She doesn't turn a page for an hour."]},{t:"\u201cForget that I said anything.\u201d",set:()=>{d.ok=0},fx:{heart:1},out:["\u201cNo, I don't think I will,\u201d she says, but she's nearly smiling."]}]},()=>d.ok?ask():hub())}
function wedding(k){const d=D(),s=SUITORS[k],a=U.nums();d.wives.push(k);d.when[k]=d.t;U.apply({...s.wed,heart:2,people:(s.wed.people||0)+1});
 story('feast',{v:s.vis,wed:1},[`You marry ${s.name} ${d.t%2?'on a bright, cold morning, with the leaves coming down':'on the first warm day of the year'}. The gates are open. Anybody who wants to can come, and it turns out that everybody wants to.`,by("The dead line the road, with flowers in their helmets. Nobody told them to do it. You ask Malketh if it was him. \u201cCertainly not,\u201d he says.","Vharis has been told that she isn't allowed to eat any of the guests. She's wearing a ribbon. She'll burn anybody who mentions it.","You say \u201cI do.\u201d You've said a lot of things in your life, and made them true. You've never said one that already was."),F3('nanLives')&&!F3('nanRest')?"Nan cries all the way through it. She says that it's onions.":"There are two empty chairs in the front row. You had them put there. Somebody's laid a red scarf across the back of one.",`${s.name}'s laughing at something. She looks around for you, to tell you what it was. And you think, oh no. Oh, there it is.`,"You've got something to lose again."],()=>hub([`You're married to ${s.name}.`]),U.chip(a,U.nums()))}
// family
const KIDLINES=[()=>["{child} wants the story about the henhouse again. You've told it forty times. You do all the voices.","\u201cDid you get the fox?\u201d says {child}. "+({got:"You think about it. \u201cYes,\u201d you say. \u201cI've always been a bit sorry about that.\u201d",free:"\u201cNo,\u201d you say. \u201cShe had cubs.\u201d {child} nods. That was the right answer.",later:"\u201cNot yet,\u201d you say."})[st.f.fox]],()=>["You're building a castle out of blocks. {child} builds a gate for it, and then looks at the gate for a while, and then takes it away.","KD: It's better with a hole."],()=>["{child}'s fallen asleep on the throne. You've got two ambassadors waiting. You put your coat over {child}, and you hold the meeting in whispers."],()=>["You teach {child} to plant beans. {child} digs them all up again the next day, to see how they're doing."]];
function family(){const d=D(),L=[];for(const k of d.wives)L.push({t:SUITORS[k].name,go:()=>{const n=d.home[k]||0,s=SUITORS[k],h=s.home[n]||[U.pick([`You and ${s.name} hide in the pantry for an hour, and eat cheese. Nobody finds you.`,`${s.name} can't sleep either. You go up to the tower, and you count the lights together. You get different numbers. You start again.`,`You have an argument with ${s.name} about a spoon. It isn't about the spoon. By midnight you've worked out what it's about, and by the time the candle's burned out, you're both laughing at the spoon.`])];d.home[k]=n+1;act('close',{who:k,bg:['gallery','kitchen','garden'][n%3]},h,{heart:1,courage:n?0:1})}});
 const k=d.kids[0];if(k)L.push({t:k.name,go:()=>{const n=(d.home.kid||0);d.home.kid=n+1;d.t-k.t<4?act('nursery',{v:d.wives[0]?SUITORS[d.wives[0]].vis:'none'},["You sit next to the cradle, and you watch {child} breathe. You do it for so long that somebody has to come and fetch you."],{heart:1,courage:1}):act('nursery',{day:1,big:1},KIDLINES[n%KIDLINES.length](),{heart:1,courage:1})}});
 if(nanThere())L.push({t:"Nan",go:()=>act('palace',{sit:1,v:'nan',day:.6},[U.pick(["Nan's teaching you to make the soup. You've been doing it wrong for ten years. \u201cYou're frightened of the salt,\u201d she says.","You sit on the kitchen table, and shell peas. She tells you what your mother was like when she was a girl. She was awful, apparently. She once put a frog in the priest's hat."])],{heart:1,courage:1})});
 if(st.f.bram==='serves'||F3('bramOut'))L.push({t:"Bram",go:()=>{const n=d.home.bram||0;d.home.bram=n+1;act('tower',{v:'bram',lights:.9},[["You and Bram stand next to each other on the wall, and you look at the gate. You do this sometimes. Neither of you has ever brought it up.","B: I still count them in, my lord. Everyone who comes through. I've got to four hundred thousand.","H: What happens when you get to the end?","B: I don't think that there is one. I think that's sort of the point."],["B: My lord? Do you ever think that you've finished being sorry?","H: No.","B: No. Me neither. It's lighter, though, isn't it? With two."]][Math.min(n,1)],{heart:1,courage:1})}});
 if(F3('wickHeir'))L.push({t:"Wick",go:()=>{d.home.wick=(d.home.wick||0)+1;act('palace',{sit:1,v:'child16',day:.8},["You're teaching Wick to be a king. Today, it's taxes. He asks why the poor ones pay more. You start to explain it to him, and then you stop, and you change the law."],{people:1,heart:1})}});return L}
const act=(sc,a,say,fx)=>{spend();const n=U.nums();U.apply(fx);story(sc,a,say,()=>hub(),U.chip(n,U.nums()))};
function familyMenu(){G.panel("Your family","Who would you like to see?",[],[...family(),{t:"Back",go:main,small:1}])}

// ---------- time passes ----------
// the half year's money, gifts, plot and council. The scenes come after (pass)
// each half-year, what the bands and fear do. Both read first, so that holding both at 8 or more costs 1 of each
const FEARLINE={exposed:"Everybody knows who you love now. Somebody's bound to try something.",shaky:"Your fear's bigger than your courage now. Your power's starting to slip.",steady:"You're afraid, and you're facing it. People can see that.",untouchable:()=>`There's almost nothing left that you could lose. ${teacher()} seems very pleased with you, and is being very kind.`};
function bands(){const d=D(),rep=[],lo=d.lords>=HI,po=d.people>=HI,fs=fearState();
 if(lo&&po)rep.push("You dine with the lords, and the people bring you gifts. Each side minds the other.");
 else if(lo)rep.push("You dine with the lords every night. The people have noticed.");
 else if(po)rep.push(`The people bring you ${PEOPLE_GIFT} gold in gifts. The lords say that you rule for the mob.`);
 if(po)st.gold+=PEOPLE_GIFT;if(lo)d.people=clampT(d.people-1);if(po)d.lords=clampT(d.lords-1);
 if(po&&!d.pfx){d.pfx=1;d.fx=cl(d.fx+1,-8,6);rep.push(d.kids.length?"Everybody in the city knows your children's faces now.":"Everybody in the city knows your face now, and where you sleep.")}
 if(d.lords<=LO){if(!d.lb)rep.push("The lords keep away from you. Plots come easier.");d.lb=1}else d.lb=0;
 if(d.fs!==fs){if(FEARLINE[fs])rep.push(typeof FEARLINE[fs]==='function'?FEARLINE[fs]():FEARLINE[fs]);d.fs=fs}
 if(d.t%2===0){if(fs==='steady'){d.lords=clampT(d.lords+1);rep.push("Your heir makes you look permanent. The lords are easier.")}
  if(fs==='untouchable'&&d.t>5&&!d.kids.length){d.lords=clampT(d.lords-1);rep.push("The lords wonder who comes after you. There isn't anybody.")}}
 if(fs==='untouchable'&&d.people>7)d.people=7;
 return rep}
// the report shows at most 4 lines (5 with the mood line), most important first: gold, a land changing, riots and plots. The rest goes in Your court
const REPORT_MAX=4;
function tick(){const d=D(),L=[],add=(p,...t)=>t.forEach(x=>L.push([p,x])),rep={push:(...t)=>add(5,...t)};d.t++;d.acts=ACTS;d.did={};const g=landIncome()+(seat3('steward')?seat3('steward').good*6:0)+(has3wife('mirelle')?20:0);st.gold+=g;{const gr=garrison(),pay=Math.min(st.gold,gr.cost);st.gold-=pay;add(0,pay?`${g} gold came in, and ${pay} went on guards and tax men in the lands that don't love you.`:`${g} gold came in.`)}
 if(d.people<=LO){const lost=Math.min(st.gold,RIOT_LOSS);st.gold-=lost;add(1,`The tax carts keep getting stopped on the road. That's ${lost} gold gone.`)}
 const gone=leavers();add(3,...gone);
 const m=seat3('marshal'),v=seat3('voice'),e=seat3('eyes');if(d.t%2===0){if(!m||m.good<2){d.lords=clampT(d.lords-1);if(!m&&!gone.length)rep.push("The lords are grumbling. Nobody's keeping them in line.")}if(!v||v.good<2){d.people=clampT(d.people-1);if(!v&&!gone.length)rep.push("The people feel a long way away. There's nobody to tell you why.")}}
 add(4,...bands());
 const pm=plotMove();d.plot=cl(+(d.plot+PLOT_BASE+(F3('lucCold')?.5:0)+(d.lords<=LO?PLOT_LORDS:0)-(e?e.good*PLOT_SPY:0)+pm.net).toFixed(2),0,10);
 const sl=stanceLine(),pl=payLine(sl);if(sl)add(2,sl);if(pl)add(3,pl);
 {const rm=rumorsDue();if(rm){d.rumors.push(rm);add(1,rm)}}
 if(d.t%2===0)rep.push(...springGifts());
 if(pm.key!==d.pn){if(pm.key)add(/[HF]/.test(pm.key)?1:6,plotText(pm.key));d.pn=pm.key}
 const all=L.map((x,i)=>[x[0],i,x[1]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);d.report=all.slice(0,REPORT_MAX);d.more=all.slice(REPORT_MAX);return all}
// a land asks for something: from half-year 2, never two in a row, never the same land twice. Lands that hate him or love him ask first
const MAX_ASKS=4;
function askDue(){const d=D(),a=d.asked||(d.asked={}),done=Object.keys(a);if(d.t<2||d.t>LAST-1||done.length>=MAX_ASKS||done.some(k=>d.t-a[k]<2))return null;
 const L=SC5.askKeys().filter(k=>a[k]==null).sort((x,y)=>Math.abs(d.op[y]-5)-Math.abs(d.op[x]-5));return L[0]||null}
function pass(){const d=D(),c=st.c;tick();
 const q=[],fx=FIX3.map((x,i)=>[x,i]).filter(([x])=>x.id!=='eve'&&x.t<=d.t&&!d.seen.includes(x.id)&&!(x.id==='nochild'&&d.seen.includes('child1'))&&(!x.when||x.when())).sort((a,b)=>a[0].t-b[0].t||a[1]-b[1]).map(a=>a[0]);
 if(d.t>LAST){d.pend={q:[{k:'fix',id:'eve'},{k:'feast'},{k:'fate'},{k:'who'},{k:'after'}],i:0};return runTurn()}
 for(const x of fx.slice(0,d.t===LAST?BIG_LAST:BIG_MAX))q.push({k:'fix',id:x.id});
 const ec=q.length<2&&(d.echo||[]).findIndex(e=>e.due<=d.t);if(ec>=0&&ec!==false){const e=d.echo.splice(ec,1)[0];d.seen.push('echo_'+e.id);q.push({k:'echo',id:e.id})}
 const bd=q.length<2&&boughtDue();if(bd){d.bq[bd]=d.t;q.push({k:'bought',id:bd})}
 const bs=q.length<2&&dueScene();if(bs){d.sc[bs]=d.t;q.push({k:'band',id:bs})}
 const ak=q.length<2&&askDue();if(ak){d.asked[ak]=d.t;q.push({k:'ask',id:ak})}
 if(q.length<2)q.push({k:'draw'});
 d.pend={q,i:0};G.hud();runTurn()}
// ---------- a half year's scenes are kept as a saved queue (see campaign.js: runTurn) ----------
// d.pend = {q:[{k:'fix',id}|{k:'ev',id}|{k:'draw'}|{k:'act',id}|{k:'feast'}|{k:'fate'}|{k:'after'}], i}. A checkpoint is saved as each entry starts and
// again as soon as a choice in it is made, so a reload keeps the choice, doesn't apply it twice and doesn't pick the event again.
const EXEC={
 fix(e,ck,nx){const x=FIX3.find(f=>f.id===e.id);if(!x)return nx();if(!D().seen.includes(x.id))D().seen.push(x.id);scene({...x,ck},nx)},
 ev(e,ck,nx){const x=EV3.find(f=>f.id===e.id);if(!x)return nx();if(!D().seen.includes(x.id))D().seen.push(x.id);scene({...x,ch:()=>shuffle(val(x.ch)),ck},nx)},
 draw(e,ck,nx){const d=D(),L=EV3.filter(x=>x.kind!=='p'&&!d.seen.includes(x.id)&&(!x.when||x.when())),t=L.filter(x=>x.when),x=U.pick(t.length&&Math.random()<.65?t:L);if(!x)return nx();e.k='ev';e.id=x.id;G.checkpoint();EXEC.ev(e,ck,nx)},
 act(e,ck,nx){const x=EV3.find(f=>f.id===e.id);if(!x)return nx();scene({...x,ch:()=>shuffle(val(x.ch)),scene:'palace',art:{sit:1,day:.8,v:x.v,v2:x.v2||'none'},ck},nx)},
 echo(e,ck,nx){const x=SC5.echoScene(e.id);if(!x)return nx();if(!e.done){const a=U.nums();U.apply(x.fx||{});e.note=U.chip(a,U.nums())||'';e.done=1;G.checkpoint()}story(x.scene,x.art,x.say,nx,e.note||undefined)},
 ask(e,ck,nx){if(!SC5.ASKS[e.id])return nx();scene({...SC5.askLand(e.id),ck},nx)},
 who(e,ck,nx){const x=SC5.who();story(x.scene,x.art,x.say,nx)},
 band(e,ck,nx){if(!SC4[e.id])return nx();scene({...SC4[e.id](),ck},nx)},
 bought(e,ck,nx){if(!st.c.own[e.id])return nx();scene({...BOUGHT(e.id),ck},nx)},
 feast:(e,ck,nx)=>feast(ck,nx),fate:(e,ck,nx)=>fate(ck,nx),after:()=>after()};
function runTurn(){const d=D(),p=d.pend;if(!p||p.i>=p.q.length){d.pend=null;return hub(d.report)}
 const i=p.i,e=p.q[i],ck=()=>{if(p.i===i)p.i=i+1;G.checkpoint()};G.checkpoint();(EXEC[e.k]||((a,b,nx)=>nx()))(e,ck,()=>{p.i=Math.max(p.i,i+1);runTurn()})}

// ---------- the feast, and the betrayal ----------
// great: nobody's hurt. hard: it costs something. awful: it costs a lot. Force always works, but it never comes free
function feast(ck,nx){const d=D(),turn=by({turned:1,ember:.6},{roof:1,ember:.6},{wiz:1,ember:.6}),say=U.lines(FEAST3.open()),at=by(4,3,3);
 say[at]=[say[at][0],say[at][1],turn,'boom'];const awayV=F3('famAway')||!d.wives.length?'none':SUITORS[d.wives[0]].vis,A=art({v:awayV});
 G.play({scene:'feast',art:A,lines:say,choices:FEAST3.ch().map(x=>{const ok=!x.need||x.need();return{t:x.t,sub:ok?x.sub:x.why,off:!ok,go:()=>fight(x,A,turn,ck,nx)}})},false)}
function fight(x,A,turn,ck,nx){const d=D(),c=st.c,F=fear();
 const fs=feastScore(x),s=fs.s,r=fs.res;d.res=r;d.score=+s.toFixed(1);const a=U.nums();
 if(x.use==='power')U.apply({quiet:2});let cost=[];if(r!=='great'){const L=[];if(r==='awful'&&(st.f.bram==='serves'||F3('bramOut')))L.push('bram');if(!F3('famAway')){if(older())L.push('child');if(d.wives.length)L.push('wife')}L.push('folk');const w=r==='awful'?L[0]:U.pick(L);d.hurt=w;cost=FEAST3.cost(d.wives[0]?SUITORS[d.wives[0]].name:'')[w];U.apply(r==='awful'?{people:-3,lords:-1,quiet:1}:{people:-1});if(w==='bram')c.fl.bramGone=1}else U.apply({people:2,lords:1,courage:1,heart:2});
 ck();G.sfx('boom');const out=U.lines(x.out),how=U.lines(FEAST3.how[r]());how[0]=[how[0][0],how[0][1],r==='great'?{turned:0,wiz:.6,fire:0}:{fire:r==='awful'?1:.4,ember:1},'boom'];if(r==='awful'&&st.f.path==='dragon')how[0][2]={fire:1,ember:1};
 const all=[...out,...how,...U.lines(cost)],q=all[all.length-1];all[all.length-1]=[q[0],q[1],q[2]||null,q[3]||null,U.chip(a,U.nums())];
 G.play({scene:'feast',art:{...A,...turn},lines:all,next:nx},true)}
function fate(ck,nx){const quiet=by({turned:0,ember:.2},{roof:1,fire:0,ember:.2},{wiz:1,ember:.2});scene({scene:'feast',art:{v:'none',...quiet},ck,say:[by("It's over. The hall's very quiet. In the back of your mind, there's somebody very small, and very old, waiting to hear what you'll do with him.","It's over. The hall's very quiet. Vharis has got her eyes shut. She's waiting to hear what you'll do with her.","It's over. The hall's very quiet. Master Vell has folded his hands in his lap. He's waiting to hear what you'll do with him."),"You've known "+by("him","her","him")+" since you were fifteen. "+by("He","She","He")+" turned up the week that everything ended, and "+by("he","she","he")+" said yes to you when nobody else would. You'd be dead without "+by("him","her","him")+". You nearly died because of "+by("him","her","him")+"."],ch:FEAST3.fate()},nx)}
const older=()=>D().kids.length&&D().t-D().kids[0].t>=4;
function after(){const d=D(),n=older();story('tower',{lights:d.res==='awful'?.45:d.res==='hard'?.75:1,dawn:1,v:d.wives[0]&&!F3('famAway')?SUITORS[d.wives[0]].vis:'none'},["You go up to the tower in the morning, the way you always do. The sun's coming up. Somebody's already sweeping, down in the street.",F3('t_free')?by("It's quiet in your head. It's the first time in sixteen years. You say good morning, out of habit, and nobody answers, and you find that you're crying.","There's hammering from the roof. \u201cIs this straight?\u201d says Vharis. It isn't. \u201cPerfect,\u201d you say.","You put your hand up to your head. There's nothing there. There's only a mark, all the way around. \u201cGood morning,\u201d you say, to nobody. It's just a good morning."):F3('t_bound')?by("The crown's on the table by your bed. You've put a cloth over it. You can still hear it, if you hold your breath.","There's a light, very far away, on the mountain. You look at it until your eyes hurt.","Master Vell's in his chair, by the window. He opens his mouth. He closes it again."):by("You start to say something to Malketh, and you remember.","Vharis is lying in the yard. She doesn't look up. There are flowers on the chain.","You try to remember who taught you all this. There's a gap there, exactly the shape of a person."),
  d.wives.length?(n?"The door bangs open. {child}'s come up all the stairs, without any shoes on, dragging a blanket. \u201cI couldn't find you,\u201d {he} says.":d.kids.length?"{wife} comes up, with {child} wrapped in a blanket. She doesn't say anything. She leans on you, and {child} gets hold of your nose.":"{wife} comes up, with two cups of something hot. She doesn't say anything. She leans on you."):F3('wickHeir')?"Wick comes up, with two cups of tea. \u201cYou've got forty-one letters,\u201d he says. \u201cI've done the boring ones.\u201d":"Nobody comes up. It's a very good view.",
  "You count the lights. Then you stop counting them. You just look."],ending)}
// ---------- rumors, and what chapter four will make of all this ----------
// Two rumors: half-year 4 says that both rival powers are stirring, half-year 7 says who the front-runners are, using only what's true as things stand. Each is kept in d.rumors, so Your court lists them.
const RUM1={crown:"Somebody went down under the old temple last month, and hasn't come back up. They say it's somebody who lost everything to you.",wizards:"A ship from the isles was seen off Rivermouth, with one passenger.",dragon:"A herdsman says that he saw the last dragon, above the snow line, with somebody on her back. She's never carried anybody."};
function rumorOne(){const p=CH4.RISE[st.f.path]||CH4.RISE.necromancer;return `The market's full of it. ${RUM1[p[0]]} ${RUM1[p[1]]}`}
function rumorTwo(){const d=D(),r=pickChamps(carry()),o=r.one,t=r.two,L=[];
 L.push(o.rule===1?`If anybody rises, they say, it'll be somebody who got out of ${LNAME(o.land).replace(/^Your /,'your ')} alive.`:o.rule===2?`If anybody rises, they say, it'll be ${LNAME(o.land).replace(/^Your /,'your ')}.`:"Every land on the island is on your side. If anybody rises, they say, he'll have to do it alone.");
 if(t.id==='wick')L.push("And a young man across the sea, who used to work in your palace, has stopped writing to anyone.");else if(t.id==='aron')L.push(`And the boy who watched your riders from the wall at ${lc(t.land)} has been seen on the road, going south.`);else if(d.gb&&d.gb.k)L.push(`And a boy that you'll remember, from ${lc(d.gb.k)}, has left home.`);
 return L.join(' ')}
function rumorsDue(){const d=D();d.rumors=d.rumors||[];if(d.t>=4&&d.rumors.length<1)return rumorOne();if(d.t>=7&&d.rumors.length<2)return rumorTwo();return null}
// the "What this will mean later" section of Your court: one short line each, and only what chapter four really uses
const AFTER_BAND=n=>n>=8?0:n>=5?1:n>=3?2:3;
function later(){const d=D(),rec=carry(),s=stances(),n=x=>Object.values(s).filter(v=>v===x).length,heir=rec.heirs[0],L=[];
 L.push(['Gold',`${U.n0(st.gold)}. Every coin comes with you. Hired men cost ${st.f.path==='dragon'?30:40} gold each.`]);
 L.push(['The lords',['Their men come to you, and the most of them.','They send a few men.','They send hardly any men.','They send nobody, and one may sell you out.'][AFTER_BAND(d.lords)]]);
 L.push(['The people',d.people>=8?"The villages hide you, and warn you.":d.people>=5?"They'll hold things at home.":d.people>=3?"They'll hold things at home, just.":"A town may open its gate to the enemy."]);
 L.push(['Your fear',({untouchable:"Nothing to guard at home. The fronts are strong.",steady:"Home's well guarded, and the fronts are full.",exposed:"Home's guarded. The fronts are thin.",shaky:"Home takes a lot of guarding. The fronts are weak.",plain:"A little to guard at home. The fronts hold."})[rec.fearState]]);
 L.push(['The lands',`${n('loves')} love you, and will hold by themselves. ${n('hates')} hate you, and will open their gates.`]);
 L.push(['Your heir',heir?`How often you see ${heir.name} decides whether ${heir.sex==='girl'?'she':'he'} stands with you.`:"You've got nobody. Every place you aren't will be harder to hold."]);
 L.push(['Your council',"Your marshal holds a place. Your spymaster shows where they'll strike."]);
 L.push(['Public works',d.works&&d.works.length?`You've built ${U.listOf(WORKS.filter(w=>d.works.includes(w.id)).map(w=>({road:'the road',hospital:'the hospital',hall:'the hall'})[w.id]))}. ${d.works.length>1?'They help':'It helps'} in the war.`:"Nothing built yet. The road, the hospital and the hall each help in the war."]);
 L.push(['Your teacher',"That gets decided at the feast."]);return L}
// the end page's "What you're taking with you"
const BONDTEXT={loyal:(he)=>`${he} would follow you anywhere.`,reckless:(he)=>`${he}'s out to prove something.`,bitter:(he)=>`${he}'s been left alone too much.`};
const TEACHTEXT={necromancer:{friend:"Malketh is gone, but the dead who stayed chose to.",chained:"Malketh is still bound in the crown.",gone:"Malketh is gone."},dragon:{friend:"Vharis stays, because she wants to.",chained:"Vharis is on the chain that puts out her fire.",gone:"Vharis is gone."},sorcerer:{friend:"Master Vell is free, and he's still good with doors.",chained:"Master Vell is still under the band.",gone:"Master Vell is gone."}};
function takeSheet(){const d=D(),rec=d.carry||carry(),pk=pickChamps(rec),H=rec.heirs,w=rec.wives.map(k=>SUITORS[k].name);
 const alive=k=>st.c.own[k]&&st.c.own[k].how!=='dest',late=[...(nanThere()?['Nan']:[]),...(alive('west')?['Dame Hessa']:[]),...(alive('high')?['Lord Crane']:[])];
 const heirRows=H.length?H.map(h=>{const he=h.sex==='girl'?'She':'He';return[h.name,(h.kind==='wick'?"Your heir. ":h.sex==='girl'?"Your daughter. ":"Your son. ")+BONDTEXT[h.bond](he)]}):[['Nobody',"You've got no heir. The lords have noticed."]];
 G.sheet("What you're taking with you",[["What you've got",[['Gold',`${U.n0(rec.gold)}. All of it.`],['The lords',mood(rec.lords)],['The people',mood(rec.people)],['Your fear',`${rec.fear}${rec.fearState==='plain'?'':' \u00b7 '+rec.fearState}`],['Your teacher',TEACHTEXT[rec.path][rec.teach]]]],
  ["Your family",[...w.map(n=>[n,'Your wife']),...heirRows]],
  ["Your council",Object.keys(SEATS).map(k=>[SEATS[k].t,rec.council[k]?rec.council[k].name:'Nobody'])],
  ...(late.length?[["Fifteen years later",[["",`${U.listOf(late)} won't be there by then.${late.length>(nanThere()?1:0)?" There'll be a grandchild in the old place.":''}`]]]]:[]),
  ["Who's coming",[[pk.one.name,pk.one.who],["",pk.one.powerLine],[pk.two.name,pk.two.who],["",pk.two.powerLine]]]])}
function ending(){const d=D(),e=END3.find(x=>x[0]()),name=val(e[1]);d.pend=null;st.node='dend';d.done=1;d.title=name;if(!d.carry)d.carry=carry();const w=d.wives.map(k=>SUITORS[k].name),n0=EV3.filter(x=>x.kind!=='p').length,seen=EV3.filter(x=>x.kind!=='p'&&d.seen.includes(x.id)).length;
 G.map(()=>G.panel(name,val(e[2]),[w.length?`You married ${U.listOf(w)}.`+(d.kids.length?` You have a ${d.kids[0].sex==='girl'?'daughter':'son'}, ${d.kids[0].name}.`:''):F3('wickHeir')?"You never married. Wick will be king after you.":"You never married.",({great:"You faced your teacher, and nobody was hurt.",hard:"You faced your teacher, and it cost you.",awful:"You faced your teacher. You'll never forget what it cost."})[d.res],`You saw ${seen} of the ${n0} court events.`,fill(NEXT3())],[{t:WAR4S.label(),sub:'Fifteen years later',go:()=>WAR4S.start(),main:1},{t:"What you're taking with you",sub:"And who's coming",go:takeSheet},{t:"Play chapter three again",sub:"Different people, different choices",go:()=>start(d.from)},{t:"Go back to chapter two",sub:"Win the island another way",go:()=>{const f=st.c.from;st.d=null;st.e=null;CAMP.start(f)}},{t:"Start from the beginning",sub:"Try another path",go:G.restart}]),'tower',art({lights:d.res==='awful'?.45:1,dawn:.8}));G.save()}

// ---------- the handover record: everything chapter four needs to know about this reign ----------
// Worked out once, when chapter three ends (or, for a save that finished before this existed, the first time its end page opens), then kept in d.carry. Everything is plain data. Between the two chapters fifteen years go by: Nan, Dame Hessa and Lord Crane are gone, and whoever replaces a councillor is one step worse at the job.
const CARRY_FLAGS=['wickHeir','wickFriend','wickGone','t_free','t_bound','t_dead','lucFriend','lucTrial','lucDead','lucCold','lucWarm','lucTruth','lucOffer','kidSaw','kidBrave','kidHard','kidKind','famAway','nanLives','nanRest','nanKept','nanBack','nanDied','nanGone','nanMoved','bramOut','bramGone','egg','egg2','sethra','dragon','isles','spy','pell','lore1','lore2','lore3','idaSchool','ida','sea','k_home','k_told','k_dead','k_raised','k_burned','k_trial'];
const TEACH={necromancer:{free:'friend',bound:'chained',dead:'gone'},dragon:{free:'friend',bound:'friend',dead:'chained'},sorcerer:{free:'friend',bound:'chained',dead:'gone'}};
function bondOf(k,n){const sc=n+2*(F3('kidBrave')?1:0)+(F3('kidKind')?1:0)-2*(F3('kidHard')?1:0)-(F3('kidSaw')?1:0)-(F3('famAway')?1:0);return sc>=3?'loyal':sc>=1?'reckless':'bitter'}
function carry(){const d=D(),c=st.c,path=st.f.path,own=c.own||{},op=d.op&&Object.keys(d.op).length?d.op:opInit();
 const lands={},dest=[];for(const k in own){if(k==='king')continue;if(own[k].how==='dest'){dest.push(k);continue}const s=d.op&&d.op[k]!=null?stance(k):null;lands[k]={op:op[k]==null?5:op[k],stance:s||'accepts',how:own[k].how}}
 const heirs=d.kids.map((k,i)=>({id:'kid'+i,name:k.name,sex:k.sex,kind:'child',bond:bondOf(k,i?0:(d.home.kid||0))}));
 if(F3('wickHeir'))heirs.push({id:'wick',name:'Wick',sex:'boy',kind:'wick',bond:(d.home.wick||0)>0?'loyal':'reckless'});
 const council={};for(const k of Object.keys(SEATS)){const p=seat3(k);let q=p?{id:p.id,name:p.name,good:p.good}:null;
  if(q&&q.id==='crane3')q={id:'holt',name:'Sergeant Holt',good:Math.max(1,q.good-1)};else if(q&&q.id==='hessa3')q={id:'bet',name:'Bet',good:Math.max(1,q.good-1)};council[k]=q}
 const tk=F3('t_free')?'free':F3('t_dead')?'dead':'bound';
 const prince=(['lucDead','lucTrial','lucFriend','lucCold','lucWarm'].find(F3)||'luc'+'None').slice(3).toLowerCase();
 const wick=F3('wickHeir')?'heir':F3('wickGone')?'gone':F3('wickFriend')?'friend':'none';
 const fl={};for(const f of CARRY_FLAGS)if(F3(f))fl[f]=1;
 const first=gbLand()||Object.keys(lands).sort((a,b)=>lands[a].op-lands[b].op)[0]||null,gb=d.gb||{k:first,how:'shut'};
 const used=['names','charter','riot','gates'].filter(x=>(d.echo||[]).some(e=>e.id===x)||d.seen.includes('echo_'+x));
 return{v:1,path,name:st.name||'Corin',title:d.title||'The king who kept going',gold:Math.max(0,Math.round(st.gold)),lords:d.lords,people:d.people,fear:fear(),fearState:fearState(),courage:d.courage,know:d.know,plot:d.plot,heart:c.heart||0,quiet:c.quiet||0,
  lands,dest,heirs,wives:d.wives.slice(),nan:!!nanThere(),bram:!!(st.f.bram==='serves'||F3('bramOut'))&&!F3('bramGone'),sethra:path==='dragon'&&(d.seen.includes('hatch')||F3('egg')||F3('egg2')),
  council,works:(d.works||[]).slice(),teacher:tk,teach:TEACH[path][tk],feast:d.res||'hard',hurt:d.hurt||null,prince,wick,gateBoy:{k:gb.k,how:gb.how,played:d.gb?1:0},gatesPow:d.gk||null,powerUsed:used,flags:fl,dragonAlive:true,late:d.late?1:0,army:Math.round(st.army||0),law:(c.law||[]).slice()}}

// ---------- beginning ----------
function start(from){st.e=null;const f=from||JSON.parse(JSON.stringify({c:{...st.c,from:null},cf:st.c.from,f:st.f,gold:st.gold,army:st.army,renown:st.renown,dread:st.dread}));
 st.c=JSON.parse(JSON.stringify(f.c));st.c.from=f.cf;Object.assign(st,{f:{...f.f},gold:Math.min(f.gold,160),army:f.army,renown:f.renown,dread:f.dread});const c=st.c,o=Object.values(c.own),n=h=>o.filter(x=>x.how===h).length,alive=o.filter(x=>x.how!=='dest');
 st.d={from:f,t:0,acts:ACTS,lords:clampT(3+n('sway')*.6+n('bowed')*.3-n('dest')*.7+(st.renown>=20?1:0)),people:clampT(alive.reduce((s,x)=>s+(x.mood??1),0)/Math.max(1,alive.length)*2+(c.heart>=12?1:0)+1-(st.dread>=20?1:0)),courage:Math.min(4,1+Math.floor(c.heart/8)),fx:0,know:0,plot:1,seats:{},love:{},dates:{},when:{},home:{},met:[],wives:[],kids:[],seen:[],walks:[],talk:0,op:{},echo:[],asked:{},thaw:{},cap:{},more:[],works:[],report:[],skill:{},gt:{},gn:{},ft:{},bq:{},pn:'',did:{},jl:{},sc:{},pfx:0,lb:0,fs:''};
 st.d.op=opInit();st.d.stn=stances();st.d.know=(c.fl.lore2?1:0)+(c.fl.lore3?1:0);if(c.fl.coin)st.d.plot=0;if(c.fl.bare&&c.own.high&&c.own.high.how!=='dest')st.d.skill.crane3=1;st.d.lords=cl(st.d.lords,2,7);st.d.people=cl(st.d.people,2,7);G.shown();G.hud();scene(SC5.ten(),()=>scene(OPEN3,()=>ball(()=>scene(SC5.morning(),()=>hub(["You have four empty chairs on your council. Start there."])))))}
return{K:{GARRISON,RATE3,GBASE,GMUL,PLOT_CAP,PLOT_BASE,PLOT_FEAR,PLOT_HATE,PLOT_HELP,PLOT_SPY,PLOT_LORDS,MAX_GIFTS,GIFT_GOLD,FEAST_COST,BOUGHT_PAY,BOUGHT_EVERY,LO,HI,RIOT_LOSS,PEOPLE_GIFT,JOBCOST,SCENECOST,SCENE_GAP},wedGap,canAsk,afternoons,fearState,fearTag,bandText,bands,jobFx,jobInfo,useJob,walkHelps,rumor,SC4,SC5,echo,askDue,works,WORKS,buildWork,garrison,dueScene,feastScore,lowLand,carry,later,rumorsDue,takeSheet,setRnd:f=>{RND=f},awayText,pass,start,sheet,tick,landIncome,plotMove,plotText,candidates,feastInfo,feastLand,boughtDue,BOUGHT,springGifts,leavers,payLine,lands,land,council,seat,opInit,stance,stances,stanceLine,bump,loves,accepts,fears,hates,resume(){if(!Object.keys(D().op||{}).length){D().op=opInit();D().stn=stances()}if(st.node==='dend'){if(!D().carry)D().late=1;ending()}else if(D().pend)runTurn();else hub()},apply,nums,fill,fear,hub,main}
})();
