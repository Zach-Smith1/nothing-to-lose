// Chapter four's picker: who rises against the king. It reads only the handover record (COURT.carry()), uses no randomness, and gives the same answer every time.
// One champion comes from the land that likes him least. The other is somebody who was never afraid of him. They are always two men, taken up by two different powers, and never by the power of his own teacher.
const WAR_LANDS=['valley','west','river','high','fen','abbey','snow','east'];
const WAR_HOW={dest:0,inv:1,bowed:2,bribe:3,sway:4,home:5};
// what each land's name for itself is (for the pages that name them) and which councillors still belong to which land
const WAR_COUNCIL={dorrit:'river',torva3:'snow',ysmay3:'east',holt:'high',bet:'west'};
const WAR_WIFE={mirelle:'river',odile:'abbey'};
const warPpl=k=>LAND[k]?LAND[k].ppl:0, warOrd=k=>{const i=WAR_LANDS.indexOf(k);return i<0?99:i};
function warPowers(rec){const p=CH4.RISE[rec.path]||CH4.RISE.necromancer;
 // she's never killed before chapter four. If a later change kills her, the other rival power takes up both of them
 if(rec.dragonAlive===false&&p.includes('dragon')){const o=p.find(x=>x!=='dragon');return[o,o]}return p.slice()}
// the living neighbour that likes him least (for a destroyed land's survivor); if none, the land that likes him least overall
function warNear(rec,k){const ls=Object.keys(rec.lands),n=(CAMP.NEAR[k]||[]).filter(j=>rec.lands[j]),pool=n.length?n:ls;
 return pool.sort((a,b)=>rec.lands[a].op-rec.lands[b].op||warOrd(a)-warOrd(b))[0]||'valley'}
function warOne(rec,pow){const ls=Object.keys(rec.lands),dst=(rec.dest||[]).slice().sort((a,b)=>warPpl(b)-warPpl(a)||warOrd(a)-warOrd(b));let o;
 if(dst.length&&dst[0]!=='valley'){const k=dst[0],s=CH4.SURV[k];
  const near=warNear(rec,k);o={rule:1,land:k,id:'one',name:s.name,who:s.who,did:[`${LAND[k].name} burned. He's the one who crawled out of it.`,`Nobody else is left to say it. So he does.`],first:near,need:0,talk:0}}
 else{const low=ls.slice().sort((a,b)=>rec.lands[a].op-rec.lands[b].op||WAR_HOW[rec.lands[a].how]-WAR_HOW[rec.lands[b].how]||warPpl(b)-warPpl(a)||warOrd(a)-warOrd(b))[0];
  if(low&&rec.lands[low].op<7){const k=low,h=CH4.HEIR[k],how=rec.lands[k].how,line1=(CH4.FIRST[how]||CH4.FIRST.sway)(h.home);
   const l2=rec.gatesPow===k?"You forced its gate with power, in front of the whole town. He's got a long memory for a gate.":CH4.GRUDGE[how]||CH4.GRUDGE.sway;
   o={rule:2,land:k,id:'one',name:h.name,who:h.who,did:[line1,l2],first:k,need:0,talk:0}}
  else{const s=CH4.SANDER,src=CH4.POW[pow].src;o={rule:3,land:null,id:'one',name:s.name,who:s.who,did:["His father died on the King's field.","Every land on the island loves you. He's the only person who doesn't, and he's brought nobody with him."],first:rec.lands[src]?src:warNear(rec,src),need:-1,talk:0}}}
 // a councillor from his land goes home for the war if the land doesn't like the king (opinion 4 or less); at 5 or more they stay
 o.councillor=null;o.kin=false;if(o.land&&rec.lands[o.land]){for(const k in rec.council){const c=rec.council[k];if(c&&WAR_COUNCIL[c.id]===o.land)o.councillor={seat:k,name:c.name,goes:rec.lands[o.land].op<=4}}
  o.kin=(rec.wives||[]).some(w=>WAR_WIFE[w]===o.land)}
 o.ruins=(rec.dest||[]).filter(k=>(CAMP.NEAR[k]||[]).length);return o}
function warTwo(rec,pow,one){let t;
 if(rec.wick==='gone')t=CH4.TWO.wick(rec);else if(rec.gatesPow&&rec.lands[rec.gatesPow])t=CH4.TWO.aron(rec);else t=CH4.TWO.ned(rec);
 t.rule=t.id==='wick'?1:t.id==='aron'?2:3;
 t.land=t.id==='aron'?rec.gatesPow:t.id==='ned'?(rec.gateBoy&&rec.gateBoy.k):null;t.first=t.land&&rec.lands[t.land]?t.land:null;return t}
function pickChamps(rec){const pw=warPowers(rec),one=warOne(rec,pw[0]),two=warTwo(rec,pw[1],one);
 for(const [c,p] of [[one,pw[0]],[two,pw[1]]]){c.power=p;c.can=CH4.can[p];c.src=CH4.POW[p].src;c.powerLine=CH4.POW[p].line;c.powerName=CH4.POW[p].nm}
 return{powers:pw,one,two}}
