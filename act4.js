// Chapter four's people: the two champions, in plain words. war.js decides who they are; this file says what is true about each of them.
// Nothing here names a person or a thing the player might not have met: the powers are the three legends from chapter one, and the people are the ones he dealt with in chapters two and three.
const CH4={
 // the lands' heirs (champion one, when his land is alive) and survivors (when it was destroyed). home = what he calls it
 HEIR:{
  valley:{name:'Hal Perrin',home:"his father's gate",who:"Lord Perrin's son. He was eight, and asleep upstairs, the day that the gate shut."},
  west:{name:'Garret',home:"his grandmother's fields",who:"Dame Hessa's grandson. He grew up on a plough horse, and he learned his manners from her."},
  river:{name:'Jory Quay',home:"his father's counting house",who:"The youngest son of the Nine. He's got his father's ledger and none of his father's patience."},
  high:{name:'Edwin Crane',home:"his grandfather's wall",who:"Lord Crane's grandson. He's stood on that wall in the rain since he could walk."},
  fen:{name:'Moss',home:"the marsh he grew up on",who:"Mother Quill's apprentice. He knows every path through the fen, and which ones are lies."},
  abbey:{name:'Brother Aldo',home:"the abbey he learned in",who:"Father Lucan's best pupil. He's very mild. People tend to notice that after the fact."},
  snow:{name:'Brann',home:"his mother's mountain",who:"Torva's son. He was born above the snow line, and he's never really come down."},
  east:{name:'Piers',home:"his mother's hall",who:"Lady Ysmay's son. He's got her handwriting, and about four hundred of her letters."}},
 SURV:{
  west:{name:'Davy Mill',who:"He was nine when Westfold burned. He crawled out of a ditch, and he's walked a long way since."},
  river:{name:'Dov',who:"A dock boy. He was under a pier when Rivermouth burned, and he stayed there until it was quiet."},
  high:{name:'Kit Holt',who:"From the last garrison on the wall. He's the one who got out."},
  fen:{name:'Moss',who:"He was out on the water the day that Sallow Fen burned. He came back to look, and there wasn't anything to look at."},
  abbey:{name:'Aldo',who:"A novice at Greywater. He was out begging in the next valley, and he came home to ash."},
  snow:{name:'Ivo',who:"The youngest of the miners they carried out. He's been underground, and he's been over it, and he doesn't mind either."},
  east:{name:'Piers',who:"Lady Ysmay's son. He was at school when Eastmarch burned. He's never been back, and he can describe every stone."}},
 SANDER:{name:'Sander',who:"His father died on the King's field, in the last war that you fought. Every land on the island loves you, and he doesn't have one behind him. He's got a grudge, and a very long walk."},
 // the lords' home counties, as the wronged ones say them. 'grudge' is the thing that they say about how the land was won
 GRUDGE:{bribe:"They say you bought them. They say it quite a lot.",inv:"They say you came with an army, and they haven't said it quietly.",bowed:"They only gave in because they had to, and they haven't forgotten that.",sway:"They say you promised a lot, and then got busy.",home:"They say you've forgotten where you started."},
 FIRST:{bribe:h=>`You bought ${h}. He's seen the receipt.`,inv:h=>`Your banner hangs over ${h}.`,bowed:h=>`${h[0].toUpperCase()+h.slice(1)} gave in to you, to keep itself standing. He was there.`,sway:h=>`You talked ${h} into joining you. He says that they didn't get a vote.`,home:h=>`You left ${h}, and you didn't come back for it.`},
 // where each power lives, and what it says about the man it takes up
 POW:{
  crown:{src:'valley',nm:"the dead king under the old temple",line:"The dead king under the old temple has taken him up. Nobody comes back up those stairs. He did."},
  wizards:{src:'river',nm:"the wizards of the isles",line:"The wizards of the isles have taken him up. They've taught him to open a door in the air, and walk out of it somewhere else."},
  dragon:{src:'snow',nm:"the last dragon",line:"The last dragon has taken him up. She's never let anybody ride her before. She lets him."}},
 // the three paths: which two powers rise
 RISE:{necromancer:['wizards','dragon'],dragon:['crown','wizards'],sorcerer:['crown','dragon']},
 // what each champion is, in a line, for the end page and the rumors
 can:{crown:"His army doesn't need paying, or feeding, or persuading.",wizards:"He can open any door in your empire, from the wrong side.",dragon:"He can reach the weakest wall in your empire from the sky."}};
// champion two, by how he got there. treat = how the king answered the boy at the gate (open | bread | shut)
CH4.TWO={
 wick:rec=>({id:'wick',name:'Wick',talk:0,need:0,
  who:"Wick. He was in your palace, the one person in it who was never once afraid of you. He lost his family in your war, and you sent him somewhere good, across the sea.",
  did:["He lost his family in your war. He told you so, and you knew.","You sent him across the sea, to the best school there was. He looked back at the palace from the boat, for a long time."],
  found:rec.path==='dragon'?"The school was on the isles. The wizards found him there. They opened a door in the air in front of the whole class, and he was the only pupil who didn't flinch.":"The last dragon found him there, in the end. He was the only person who'd come near her in years and didn't flinch."}),
 aron:rec=>({id:'aron',name:'Aron',talk:-2,need:0,
  who:"Aron. He was the boy on the wall, the day that your riders came back with their hats in their hands. He kept count of what stood in the road.",
  did:["You forced his lord's gate with power, in front of the whole town.","He watched all of it from the wall. He's still counting."],
  found:null}),
 ned:rec=>{const how=(rec.gateBoy&&rec.gateBoy.how)||'shut',T={open:{talk:4,need:-1,own:"You went down and opened the lord's gate yourself. He's never forgotten that it took the King.",did2:"It's the only reason he isn't angry. He says so, plainly."},bread:{talk:1,need:0,own:"You sent him home with bread and a letter. The letter worked, in the end. He remembers who had to write it.",did2:"He doesn't hate you. He thinks that you were busy."},shut:{talk:-1,need:1,own:"You told him that it was the lord's gate. He's said it over to himself every day since.",did2:"He walked home, and the gate was still shut."}}[how];
  // a chapter three finished before the boy's scene existed: he came, and the king never heard about it
  const met=!rec.gateBoy||rec.gateBoy.played!==0;
  return{id:'ned',name:'Ned',talk:T.talk,need:T.need,
   who:!met?"Ned. When he was about ten, his lord shut a gate on his village. He walked to your palace in the dark to tell you, and nobody woke you.":"Ned. His lord shut a gate on his village, and he walked to your palace in the dark to say so. He was about ten. He wasn't afraid of you, and he said that, too.",
   did:met?[T.own,T.did2]:["He waited at your gate until it got light. Then he walked home.",T.did2],found:null}}};
