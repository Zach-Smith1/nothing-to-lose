// Chapter one. Edit the words here; art files draw it, game.js runs it.
// A line is [who, text, changes to the picture, sound]. A function line is worked out when it's reached; null skips it.
// {name} becomes the hero's name. st.f holds the choices made so far; st.f.path is necromancer, dragon or sorcerer.
let st;
const by=(n,d,s)=>st.f.path==='dragon'?d:st.f.path==='sorcerer'?s:n;
const WHO={M:['Mother','#ffb48f'],F:['Father','#f3cf8a'],V:['Villager','#d8c7b8'],T:['Trader','#d9c48f'],K:['Malketh','#8ff0c4'],DR:['Vharis','#ff9a5c'],VE:['Master Vell','#a9dcff'],R:['Rusk','#ff8a6b'],P:['Lord Perrin','#cdb8e6'],B:['Bram','#a9c8e8'],H:['You','#ffffff']};
const STORY={
// ================= shared opening =================
supper:{scene:'home',title:'Supper',lines:[
  ['',"You're fifteen. You live with your mother and father in a farmhouse at the edge of a small village, an hour's walk from Lord Perrin's keep."],
  ['',"Something has been stealing your hens all month. Last night you decided to sit up in the henhouse and catch it. It rained the entire time."],
  ['F',"All night. In a henhouse. In the rain."],
  ['M',"And he's torn his coat again. I've mended this sleeve so often there's more thread in it than coat."],
  ['F',"Well? Did you get the fox or didn't you?"]],
 choices:[
  {t:"I got him.",set:{fox:'got'},go:'supper2'},
  {t:"She had cubs. I let her go.",set:{fox:'free'},go:'supper2'},
  {t:"Not yet. I'm going back tonight.",set:{fox:'later'},go:'supper2'}]},
supper2:{scene:'home',lines:[
  ()=>({got:['F',"Ha! One night! I've been after that fox since the spring."],free:['M',"Good. That's my side of the family coming through."],later:['F',"Tonight? It's raining sideways out there!"]})[st.f.fox],
  ['F',"You don't know when to quit, do you?"],
  ['',"He says it the way other men say they're proud. When you were six, you went out looking for a lost goat and didn't come home for two days. He still tells people about it."],
  ['M',"Did Lord Perrin's man come by again?"],
  ['F',"For the wall tax. That's the third time this year."],
  ['M',"And is there a wall?"],
  ['F',"There's a very nice drawing of one."],
  ['',"He laughs, but not for long. There are bandits on the river road, and everyone knows it. They've burned two villages since the summer."],
  ['F',"If they come here, we run for the keep, same as everyone else. That's the bargain. We feed him, and he keeps us safe."],
  ['',"Your mother bites off the thread, turns the coat over, and holds it up to the fire.",{coat:1}],
  ['M',"There. Bright red. So I can always find you."],
  ['F',"One story, then bed. Which will it be?"]],
 choices:[
  {t:"The dead king under the temple",set:{legend:'king'},go:'legend',art:{legend:1,kind:0}},
  {t:"The last dragon",set:{legend:'dragon'},go:'legend',art:{legend:1,kind:1}},
  {t:"The wizards and their door",set:{legend:'isles'},go:'legend',art:{legend:1,kind:2}}]},
legend:{scene:'home',lines:[
  ()=>({king:['F',"Six hundred years ago there was a king called Malketh, who could raise the dead. He took eleven kingdoms with them. Nobody could kill him, so in the end they walled him up under the old temple."],
    dragon:['F',"There used to be hundreds of dragons. No army could ever beat one. So the old kings paid the wizards to make a chain that puts out a dragon's fire, and they waited until winter, when dragons sleep. They did it one cave at a time, until there was only one left. She went up above the snow line, where nobody could follow her."],
    isles:['F',"Out past the coast there are islands where the wizards live, and on the biggest one there's a door. If you can walk through it, they have to teach you everything they know."]})[st.f.legend],
  ()=>({king:['F',"They say he's still awake down there. They say he'd give his whole army to the right person. People go down to ask him for it, and they don't come back up."],
    dragon:['F',"They say she'd carry someone, if she thought they were worth it. Men have gone up there with spears, and with gold, and on their knees. So far she's burned all of them."],
    isles:['F',"But first it shows you the thing you're most afraid of. Big men have gone up to that door, soldiers and all sorts, and come away crying. Nobody's got through it in my lifetime."]})[st.f.legend],
  ['M',"You'll give him nightmares."],
  ['F',"Him? What's he ever been afraid of?"],
  ['',"They both look at you. You shrug.",{legend:0}],
  ['',"You don't say it, but you do know the answer. It's sitting at this table."]],
 next:'market'},
market:{scene:'gate',title:'Market day',art:{gate:0,curtain:0,night:0,crowd:1,smoke:0,family:1},lines:[
  ['',"The next morning is market day, and the whole village has come up to the keep to sell things. The sun's out. Your mother is arguing about the price of onions, and winning."],
  ['',"You're carrying the onions, and your father's change, when the bell starts to ring.",{},'bell'],
  ['',"It's the bell on the river road. It only ever rings for one thing.",{smoke:1}],
  ['V',"Bandits! They're already at the bridge!"],
  ['',"There's smoke going up from the houses. Everyone knows what to do. You run for the gate, two hundred of you, with whatever you happened to be holding.",{run:1}],
  ['',"It's going to be all right. Lord Perrin has walls and sixty soldiers. This is what the tax is for."],
  ['M',"Red coat, I see you! Keep going, {name}! Keep going!"],
  ['',"You're forty steps away when the gate starts to close.",{gate:1},'chain'],
  ['',"At first you think it's a mistake. There's a guard working the wheel, and he's looking straight at you. He's crying, and he doesn't stop turning it.",{run:0}],
  ['',"Above him, in a bright window, Lord Perrin is looking down at the crowd. There's room in there for all of you. There's room for twice as many."],
  ['',"He draws the curtain.",{curtain:1}],
  ['',"People are banging on the gate with their hands. Behind you, the horses are getting louder."],
  ['F',"Get behind us, {name}. Get right behind us.",{shield:1}],
  ['',"Your father steps in front of you. Then your mother does too."],
  ['',"The last thing you hear is her voice, calling your name.",{dark:1},'boom']],
 next:'wake'},
wake:{scene:'field',title:'Left for dead',art:{stones:0,rise:0},lines:[
  ['',"It's quiet. That's what wakes you."],
  ['',"It's getting dark, and you're lying on the ground where your village used to be. You must have crawled here, or been carried. There's a deep cut above your ear."],
  ['',"The bandits thought they'd killed you. They nearly had. But somebody pulled the red coat up over your head, and lay down on top of you so you wouldn't be seen."],
  ['',"It takes you a while to understand who.",{rise:1}],
  ['',"The lamps are being lit up in the keep. You wait for someone to come out and help. Nobody does."],
  ['',"So you do it yourself."]],
 act:{type:'tap',n:10,key:'stones',label:"Lay a stone",say:{3:"The ground is full of rocks, and you don't have a shovel. You keep going.",6:"Your hands start to bleed. You keep going.",9:"You don't know when to quit."},sfx:'stone'},next:'graves'},
graves:{scene:'field',lines:[
  ['',"Two graves, side by side, the way they sat at supper."],
  ['',"You sit down next to them and wait to be afraid. You're fifteen, and you're alone, and it's the middle of the night. It ought to come any minute."],
  ['',"It doesn't. You look for it, the way you'd feel for a missing tooth. There was only ever one thing in the world that you were afraid of losing."],
  ['',"It's gone now. There's nothing left that anyone could do to you."]],
 next:'want'},
want:{scene:'field',title:'What do you want?',art:{stones:1,rise:1,wagon:1,eve:1},lines:[
  ['',"The few people who lived have gone, to cousins, or to the coast. By the next evening you're the only one left. A trader sees you there, and stops his wagon."],
  ['T',"There's a seat here, son. My brother makes barrels in the city, and he could use the help. You'd eat every day. You'd have a bed."],
  ['T',"It's a good life. It's a quiet one."],
  ['',"He means it, and it's kind of him. You try to imagine it."],
  ['',"But the bandits will be back next year, in some other village. Lord Perrin will send a man round for the wall tax. Nobody is ever going to do anything about either of them."],
  ['',"You think about your father's stories. A dead king, a dragon, and a door. Three powers that no army could ever stand up to, and everyone who went looking for them failed, because they were afraid."],
  ['',"You aren't."],
  ['',"So. What do you want?"]],
 choices:[
  {t:"An army no one can kill",sub:"Go to the dead king under the temple",set:{path:'necromancer'},go:'leave'},
  {t:"To watch them burn",sub:"Go to the last dragon, above the snow",set:{path:'dragon'},go:'leave'},
  {t:"Never to be helpless again",sub:"Go to the wizards and their door",set:{path:'sorcerer'},go:'leave'}]},
leave:{scene:'field',lines:[
  ['T',"What should I tell my brother?"],
  ()=>['H',by("Tell him I've gone to see a king.","Tell him I've gone to see a dragon.","Tell him I've gone to learn something.")],
  ['',"He looks at you for a while. Then he leans down and gives you half a loaf, and his spare lantern, and he doesn't try to talk you out of it."]],next:()=>by('hill','peak','sea')},

// ================= necromancer: the king under the temple =================
hill:{scene:'hill',title:'The way down',lines:[
  ['',"The old temple is a day's walk from the valley. Nobody lives near it. By the time you can see it, you've stopped hearing birds."],
  ()=>st.f.legend==='king'?['',"It looks just the way your father told it, even the crack in the roof. He must have come here once, and never said so."]:['',"You only know pieces of this story. You wish you'd asked your father for it, the other night, instead of the one you chose."],
  ['',"There's a door in the rock underneath. It isn't locked. Nobody ever thought it would need to be.",{open:1},'stone']],next:'stairs'},
stairs:{scene:'stairs',lines:[
  ['',"The stairs go down a long way, and you're not the first person to use them. There are bones on the steps. Soldiers, by the look of it. Treasure hunters. Somebody's father, in good boots."],
  ['',"They all came here for the same thing you did. You hold up the lantern to see what killed them, and there isn't a mark on any of them."],
  ['',"Then you notice which way they're facing. Every one of them was running back up."],
  ['',"You keep going down.",{down:1}]],next:'lich'},
lich:{scene:'lich',title:'The dead king',lines:[
  ['',"The stairs end in a room the size of a barn. There's a throne at the far end, and something sitting on it that used to be a man."],
  ['',"You think it's a statue, until it opens its eyes.",{eyes:1}],
  ['K',"You're young. They usually send someone's father."],
  ['H',"Nobody sent me."],
  ['K',"No?",{lean:1}],
  ['',"It leans forward to get a better look at you. Dust slides off its shoulders."],
  ['K',"I'll make you the offer I make everyone. Turn around now, and go home, and you'll live to be old. The stairs are right behind you. Nothing will follow you up."],
  ['',"You think of all the people on the stairs."]],
 choices:[
  {t:"\u201cThey took that offer, and they're dead.\u201d",set:{lich:'caught'},go:'lich2'},
  {t:"\u201cI didn't come here to get old.\u201d",set:{lich:'old'},go:'lich2'},
  {t:"Say nothing, and walk closer",set:{lich:'walk'},go:'lich2',art:{near:1}}]},
lich2:{scene:'lich',lines:[
  ()=>({caught:['K',"Yes. I lied to them. You'd be surprised how dull it gets down here."],old:['',"It laughs. It sounds like it hasn't done that in a very long time."],walk:['',"It stops talking. It watches your feet, all the way across the floor."]})[st.f.lich],
  ['K',"What are you afraid of, boy? Everybody's afraid of something."],
  ['',"You really do try to think of an answer. The dark. Dying. This room. You go through them one at a time, like a man checking his pockets."],
  ['H',"There was only one thing. It already happened."],
  ['',"For a long moment, nothing in the room moves.",{hush:1}],
  ['K',"Oh. There you are.",{flare:1,hush:0},'boom'],
  ['K',"I am Malketh. I had an army of the dead, and I took eleven kingdoms with it. My enemies couldn't kill me, so they sealed me in here. My power stops at that door. I've been waiting six hundred years for someone to carry it out for me."],
  ['H',"Why hasn't anyone?"],
  ['K',"Because the dead can smell fear. It's the last thing most of them ever felt, and they go to it like dogs to meat. Everyone who came down here was afraid, so everyone who came down here was torn apart."],
  ['K',"But they can't smell anything on you at all. They won't hunt you, boy. They'll follow you."],
  ['K',"So tell me. What would you do with an army?"]],
 choices:[
  {t:"\u201cThere are forty bandits camped by the river.\u201d",set:{want:'revenge'},go:'crown'},
  {t:"\u201cThere's a lord hiding behind a gate.\u201d",set:{want:'justice'},go:'crown'},
  {t:"\u201cEverything.\u201d",set:{want:'everything'},go:'crown'}]},
crown:{scene:'lich',lines:[
  ()=>({revenge:['K',"Forty? I'm offering you the end of the world, and you want forty men. Well, it's a start."],justice:['K',"Justice. Good. You'll never run out of people who need some of that."],everything:['K',"Six hundred years I've waited for somebody to say that."]})[st.f.want],
  ['K',"All my power is in this crown. I can't take it off, and I can't leave with it on. Come here, and lift it off my head.",{near:1}]],
 act:{type:'tap',n:1,key:'crown',label:"Take the crown",sfx:'boom'},next:'crowned'},
crowned:{scene:'lich',lines:[
  ['',"It's cold enough to hurt. You put it on anyway.",{eyes:0,flare:0}],
  ['',"The thing on the throne slumps over sideways, and now it really is only bones. But the voice doesn't stop. It's just closer than it was."],
  ['K',"Better. Oh, that's much better. I'll come with you, if you don't mind. I can teach you how to use it."],
  ['K',"There are two fresh graves in a field, I think? You're all covered in the dirt. Shall we start with them?"]],
 choices:[
  {t:"\u201cDon't ever ask me that again.\u201d",set:{graves:'never'},go:'guard'},
  {t:"\u201cWould it really be them?\u201d",set:{graves:'asked'},go:'guard'}]},
guard:{scene:'lich',lines:[
  ()=>st.f.graves==='never'?['K',"As you like. I only thought you might be lonely."]:['K',"No. I won't lie to you about that. It would have your mother's hands, and it would do whatever you told it to. But there'd be nobody in there."],
  ()=>st.f.graves==='asked'?['',"You think about her hands for longer than you want to. Then you tell him to leave them where they are."]:null,
  ['K',"The stairs have sealed themselves behind you. They always do. The only way out is through the hall, where my old guard is waiting."],
  ['K',"There are three hundred of them. If you're the least bit afraid, they'll kill you, crown or no crown. If you're not, they're yours."],
  ['K',"So. Walk."]],next:'hall'},
hall:{scene:'hall',title:'The hall of the dead',lines:[
  ['',"They're standing in rows, all the way down the hall, in armor that nobody has made for six hundred years. When you come in, they turn their heads to look at you.",{},'armor']],
 act:{type:'hold',key:'walk',dur:13,label:"Hold to walk",army:300,say:{.10:"You don't hurry. There isn't any reason to.",.28:"One of them leans in close, until its face is next to yours. It's smelling the air, looking for fear.",.45:"It doesn't find any. It straightens up, and it steps back.",.6:"Behind you, armor moves. Then more armor. They're falling into line.",.8:"You can feel them, like holding the reins of a very big horse. You don't look back."},sfx:'step'},next:'hall2'},
hall2:{scene:'hall',lines:[
  ['',"At the far end there's a pair of doors, and moonlight. You finally turn around."],
  ['',"Three hundred soldiers are standing behind you in perfect rows. They don't eat. They don't sleep. They can't be killed twice. They're waiting for you to tell them what to do.",{},'armor'],
  ['K',"Do you know, everyone else ran. I never saw anyone do it at a walk."]],next:'camp'},

// ================= dragon lord: the last dragon =================
peak:{scene:'peak',title:'The way up',lines:[
  ['',"It takes four days to climb to the snow line. First the trees stop, and then the grass stops, and then the path does."],
  ()=>st.f.legend==='dragon'?['',"Your father said she went up here because no army could follow her. He was right about that. You keep hearing his voice telling it, and it helps."]:['',"You only know pieces of this story. You wish you'd asked your father for it, the other night, instead of the one you chose."],
  ['',"There are things sticking out of the snow. A shield, melted like a candle. A helmet with nobody in it. The King used to pay a thousand in gold for a dragon's head, and a lot of men came up here to earn it."],
  ['',"You look at how they're lying. Every one of them died facing downhill, running."],
  ['',"You keep climbing.",{up:1}]],next:'cave'},
cave:{scene:'cave',title:'The last dragon',lines:[
  ['',"The cave is bigger than your whole village. It's warm in here, and the ground slides under your feet. You're walking on gold. Coins, cups and crowns, all melted together."],
  ['',"You think that the dark shape at the back is a wall, until it opens an eye.",{eye:1},'growl'],
  ['DR',"You're not carrying anything."],
  ['H',"No."],
  ['DR',"They always carry something. A spear, or a net. One of them brought me a sheep with poison in it. I thought that showed some imagination."],
  ['DR',"So you've come to beg, then. That's what they do when the spears don't work. Go on. Get down on your knees and ask me for something."]],
 choices:[
  {t:"\u201cI don't beg.\u201d",set:{lich:'caught'},go:'cave2'},
  {t:"\u201cI'll ask. But I'll do it standing up.\u201d",set:{lich:'old'},go:'cave2'},
  {t:"Say nothing, and don't kneel",set:{lich:'walk'},go:'cave2',art:{near:1}}]},
cave2:{scene:'cave',lines:[
  ()=>({caught:['DR',"Everybody begs. It's only a question of when."],old:['DR',"Standing up. Listen to it. It's no taller than my tooth."],walk:['',"She waits. The silence goes on for so long that a coin slides off the pile behind you, and rolls all the way to the wall."]})[st.f.lich],
  ['',"She lifts her head off the gold, and it keeps on going up.",{rear:1}],
  ['DR',"My name is Vharis. There were four hundred of us once. Your kings hunted us, year after year, because a man who's killed a dragon never has to be brave again. I watched the last of my family die from that ledge you came in by."],
  ['DR',"So you'll understand that I don't care for your kind. I'm going to burn you now. You can run, if you'd like. It won't help, but they all seem to find it comforting."],
  ['',"You think about running. There doesn't seem to be much point in it. There isn't anywhere you want to go."]],
 act:{type:'hold',key:'burn',dur:10,label:"Hold to stand still",say:{.1:"The fire comes out of her like a river. It's so loud you can't hear yourself breathe.",.3:"It goes past you on the left, and then on the right. The gold starts to run like water.",.5:"She isn't trying to hit you. She's trying to make you move. Every time, it's a little bit closer.",.7:"Your sleeve catches fire. You look at it. You don't move your feet.",.88:"It's actually quite beautiful, you think. You wish your father could have seen it."},sfx:'roar'},next:'cave3'},
cave3:{scene:'cave',lines:[
  ['',"It stops. You put out your sleeve.",{burn:0,rear:0},'stone'],
  ['',"Vharis brings her head down until one enormous eye is level with your face. She looks at you for a long time.",{close:1}],
  ['DR',"You didn't even shut your eyes."],
  ['H',"I wanted to see it."],
  ['DR',"I can smell fear on you people from the next mountain. I can't stand it. It's why I've never let one of you near my back. But there's nothing on you at all. Why not?"],
  ['H',"There was only one thing I was ever afraid of. It already happened."],
  ['',"Something changes in her face. It takes you a moment to work out what it is. She knows exactly what you mean."],
  ['DR',"Three hundred years I've sat up here, waiting for one of you to be worth talking to. What is it that you want, small one?"]],
 choices:[
  {t:"\u201cThere are forty bandits camped by the river.\u201d",set:{want:'revenge'},go:'scale'},
  {t:"\u201cThere's a lord hiding behind a gate.\u201d",set:{want:'justice'},go:'scale'},
  {t:"\u201cEverything.\u201d",set:{want:'everything'},go:'scale'}]},
scale:{scene:'cave',lines:[
  ()=>({revenge:['DR',"Forty? I've sneezed on more than that. But I do like the reason."],justice:['DR',"A gate. How sweet. They always think that it's the gate that's keeping them safe."],everything:['DR',"Ha! Now that sounds like something one of my own children would have said."]})[st.f.want],
  ['DR',"I want something too, and I'll be plain about it. The King in the white towers has my sister's skull hanging over his fireplace. He warms his feet under it. One day, you're going to take me there."],
  ['H',"All right."],
  ['',"She scratches at her neck, and a scale the size of a dinner plate comes loose. She turns it over in her claws, and bends it, as easily as you'd bend a twig, until it's a ring of black horn with a red edge."],
  ['DR',"Wear this. Then everyone will know that you're mine."],
  ['H',"Or that you're mine."],
  ['',"Nobody has said anything like that to her in three hundred years. You feel the laugh come up through the floor.",{crown:1},'growl'],
  ['DR',"Get on, small one, before I change my mind."]],
 act:{type:'tap',n:1,key:'mount',label:"Climb onto her back",sfx:'boom'},next:'fly'},
fly:{scene:'fly',title:'Above everything',lines:[
  ['',"Her back is as warm as a stove, and there's a place between her shoulders where you fit as if it had been made for you. She walks to the edge of the cave."],
  ['DR',"Hold on. I've never done this with a passenger."]],
 act:{type:'hold',key:'soar',dur:11,label:"Hold on",army:400,say:{.06:"She steps off the mountain.",.2:"You fall. You fall for a very long time. Then her wings open, with a sound like a barn door in a storm, and you're not falling anymore.",.42:"The whole island is underneath you. The King's towers are the size of chess pieces. Your valley's no bigger than a quilt.",.62:"There's a strange noise, and it's you. You're laughing. You didn't know that you still could.",.84:"Then you see campfires, down by the river. You stop laughing."},sfx:'wing'},next:'fly2'},
fly2:{scene:'fly',lines:[
  ['DR',"Is that them?"],
  ['H',"That's them. Put me down behind the trees. I want to talk to them first."],
  ['DR',"Talk? What for?"],
  ['H',"I want them to know why."]],next:'camp'},

// ================= sorcerer: the wizards and their door =================
sea:{scene:'sea',title:'The way out',lines:[
  ['',"You walk to the coast and find a little fishing boat, with nobody using it. You've still got your father's change from the market in your pocket. You leave all of it on the post where the boat was tied."],
  ['',"You've never rowed before. It takes three days, and you get better at it."],
  ()=>st.f.legend==='isles'?['',"On the third night you see lights ahead. Your father always said that the isles were out past the coast. What he never said was that they aren't on the water. They're hanging a little way above it, like lamps."]:['',"On the third night you see lights ahead. You only know bits of this story, and nobody ever told you that the islands aren't on the water. They're hanging a little way above it, like lamps."],
  ['',"There's a stairway coming down to meet you. It stops exactly at your boat, as if somebody had been measuring.",{land:1}]],next:'isle'},
isle:{scene:'isle',title:'The door',lines:[
  ['',"At the top of the stairs there's a courtyard, and in the middle of the courtyard there's a door. It isn't attached to anything. You can walk the whole way round it."],
  ['',"An old man is sitting next to it, eating a boiled egg. He has a kind face, and very clean hands."],
  ['VE',"Good morning! I'm Master Vell. I look after the door. I'm going to tell you how it works, and then I'm going to ask you to go home, and I'd honestly prefer it if you did."],
  ['VE',"On the other side of it is our school. We teach people to tell the world what to do. The world is very obedient, you see. If you say a thing is so, and you truly don't doubt it, then it is so."],
  ['VE',"But if you're frightened, you doubt. And if you doubt in the middle of a spell, it goes wrong. We've lost entire islands that way. So the door checks people first."],
  ['VE',"It finds whatever you're most afraid of, and it puts it in your way. If you can walk past it, we'll teach you everything we know. The last person who managed it did so sixty years ago."]],
 choices:[
  {t:"\u201cWhat happened to the ones who didn't?\u201d",set:{lich:'caught'},go:'isle2'},
  {t:"\u201cWhat did it show you?\u201d",set:{lich:'old'},go:'isle2'},
  {t:"\u201cOpen it, please.\u201d",set:{lich:'walk'},go:'isle2'}]},
isle2:{scene:'isle',lines:[
  ()=>({caught:['VE',"Oh, we look after them. A very brave soldier tried it last year. He works in the kitchens now. He's quite all right, as long as he doesn't see a spider."],old:['',"He puts down his spoon. It's the first time that he's looked anything other than cheerful. \u201cAn empty classroom,\u201d he says."],walk:['VE',"You said please. They hardly ever say please. Oh dear, I do wish you'd go home."]})[st.f.lich],
  ['',"He taps the door twice with his spoon, and it swings open. It ought to be showing you the other side of the courtyard. It isn't.",{ajar:1}]],next:'trial'},
trial:{scene:'trial',title:'Market day',art:{gate:.05,crowd:1,family:1,run:1,smoke:1,haze:1},lines:[
  ['',"The sun's out. Your mother is arguing about the price of onions."],
  ['',"You know what this is. You know exactly how much time there is, and what comes next, and in what order. The bell starts to ring.",{},'bell'],
  ['M',"Red coat, I see you! Keep going, {name}!"],
  ['',"On the far side of the gate, where the keep should be, you can see a quiet lawn, and a building with a lot of windows. All you have to do is walk there."]],
 act:{type:'hold',key:'through',dur:13,label:"Hold to keep walking",say:{.08:"The gate is closing. You know that it's closing. You don't run this time.",.26:"Your father steps in front of you. You'd forgotten that his coat smelled of woodsmoke.",.44:"You could stop here. If you stopped, it would all stop with you, and they'd be standing here forever, just like this. That's the trap. It isn't that it's terrible. It's that they're here.",.66:"You keep walking. It's the hardest thing you've ever done, and it's already the second time.",.85:"\u201cGo on, then,\u201d says your father, as you go past. He never really said that. You think it's what he would have said."},sfx:'step'},next:'school'},
school:{scene:'study',title:'The school',lines:[
  ['',"You open your eyes in a tall room full of books. There are three wizards at a table, and none of them is saying anything. One of them has dropped his tea."],
  ['VE',"You walked. People crawl out of there, when they come out at all. How on earth did you do that?"],
  ['H',"It was the worst thing in the world. But it already happened. It can't happen again."],
  ['VE',"Oh, my dear boy."],
  ['',"He looks sorry for you, and he means it. But just for a moment he also looks like a man who's found a wolf in the nursery."],
  ['VE',"Well. A promise is a promise. Lesson one, and it's the only one that really matters. Magic doesn't make things. It moves them."],
  ['VE',"If you say there's a loaf of bread on this table, there will be. But somewhere, somebody's bread has just disappeared. It always comes from somewhere. Always ask yourself where."],
  ['',"You stay all winter. You learn to move a candle flame, and then a chair, and then a storm.",{learn:1}],
  ['',"Things that take the others ten years take you a week, because it never crosses your mind that it might not work. Half of the wizards are delighted with you. The other half have started locking their doors at night."],
  ['VE',"And when you leave us? What will you do with it all?"]],
 choices:[
  {t:"\u201cThere are forty bandits camped by the river.\u201d",set:{want:'revenge'},go:'circlet'},
  {t:"\u201cThere's a lord hiding behind a gate.\u201d",set:{want:'justice'},go:'circlet'},
  {t:"\u201cEverything.\u201d",set:{want:'everything'},go:'circlet'}]},
circlet:{scene:'study',lines:[
  ()=>({revenge:['VE',"I see. And after that? People always forget to think about after that."],justice:['VE',"Yes. I rather thought it might be something like that. You will be careful, won't you?"],everything:['',"He laughs, because he thinks you're joking. Then he stops."]})[st.f.want],
  ['VE',"We've made you a present. It's only a bit of silver. It'll help you to concentrate, and if you're ever in trouble, we'll be able to hear you."],
  ['',"The other two wizards are looking very hard at the floor."]],
 act:{type:'tap',n:1,key:'crown',label:"Put it on",sfx:'keys'},next:'circlet2'},
circlet2:{scene:'study',lines:[
  ['',"It's a thin silver band with a blue stone in it, and it weighs almost nothing. It closes around your head by itself."],
  ['VE',"There. That wasn't so bad, was it?"],
  ['',"It takes you a moment to notice that his lips haven't moved. The voice is coming from the band. You reach up to take it off, and you can't find the join."],
  ['VE',"It's for your own good, dear boy. We'd only worry."],
  ['',"You think about that for the whole of the three days it takes to row home. It takes one, in the end. You tell the wind to hurry up."]],next:'camp'},

// ================= shared: the river camp =================
camp:{scene:'camp',title:'The river camp',lines:[
  ()=>['',by("The bandits are by the river, in the place where they always camp. Nobody has ever made them hide.","The bandits are by the river, in the place where they always camp. Nobody has ever made them hide. They've never had any reason to look up.","It's spring now, and the bandits are by the river, in the place where they always camp. Nobody has ever made them hide.")],
  ()=>['',"There are forty of them, sitting around the fire, roasting somebody's pig. "+by("You tell the dead to wait for you in the trees, and you walk in by yourself, with nothing in your hands.","You tell Vharis to wait for you behind the hill, and you walk in by yourself, with nothing in your hands.","You walk in by yourself, with nothing in your hands."),{enter:1}],
  ['R',"Hold on. That's the kid from the village! The one in the red coat! I hit you myself."],
  ['',"He's the captain. His name is Rusk. He isn't angry. If anything, he sounds impressed."],
  ['R',"You don't know when to quit, do you?"],
  ['',"It's what your father used to say."]],
 choices:[
  {t:"\u201cNo.\u201d",set:{rusk:'no'},go:'camp2'},
  {t:"\u201cWhich one of you killed my mother?\u201d",set:{rusk:'who'},go:'camp2'},
  {t:"\u201cPut the fire out. You won't want to see this.\u201d",set:{rusk:'fire'},go:'camp2'}]},
camp2:{scene:'camp',lines:[
  ()=>({no:['R',"Listen to him! Do you know how many of us there are, boy? Do you know what's going to..."],who:['R',"How should I know? There were a lot of people there that day. You can't expect me to remember every..."],fire:['R',"See what? There's nobody out there but you, and a lot of trees, and..."]})[st.f.rusk],
  ()=>['',by("Then he looks past you, into the trees, and he stops talking.","Then he stops talking, because the trees are bending over, all of them, away from something. He looks up.","Then he stops talking, because his knife has just pulled itself out of his belt."),{eyes:1},by('armor','growl','keys')],
  ['',"You watch it arrive on his face. It's the thing you've been looking for in yourself since the night you dug those graves. You'd forgotten what it looks like."],
  ()=>['',by("They step into the firelight together, three hundred of them, in step. They're in no hurry. Nothing the bandits have is going to stop them.","Vharis comes down between the tents as softly as a cat, and folds up her wings. Then she breathes in, and every fire in the camp leans toward her.","Every knife and sword and axe in the camp is hanging in the air, and each one is pointing at the man it belongs to. You only had to tell them whose side they were on."),{dead:1,cold:1},by('march','roar','armor')],
  ['',"Forty men start to run. You don't turn around to look. You already know that none of them will get far, unless you want them to.",{flee:1},'boom']],
 choices:()=>[
  {t:"Leave no one",sub:"No village will ever have to fear them again",set:{camp:'none'},add:{dread:1,renown:1},go:'chest'},
  {t:"Leave one, to tell the others",sub:"Every bandit on the island will hear your name",set:{camp:'one'},add:{dread:2},go:'chest'},
  by({t:"Raise them",sub:"They'll make forty more soldiers",set:{camp:'raise'},add:{army:40,dread:2},go:'chest',art:{raised:1}},
     {t:"Let Vharis have them",sub:"She hasn't eaten properly in years. It'll make her stronger",set:{camp:'raise'},add:{army:60,dread:2},go:'chest'},
     {t:"Turn them into crows",sub:"Forty pairs of eyes that work for you now",set:{camp:'raise'},add:{army:60,dread:2},go:'chest',art:{raised:1}})]},
chest:{scene:'camp',lines:[
  ()=>({none:['',"By midnight, the river road is safe for the first time in your life. There's nobody left to say who did it."],
    one:['',"You pick the youngest. He's about your age. \u201cGo and tell people what happened here,\u201d you say, \u201cand why.\u201d He'll still be telling it when he's an old man."],
    raise:['',by("Rusk gets up last. For a moment he looks as though he's trying to remember something. Then he picks up his axe, and falls into line with the others.","You go for a walk along the river until it's quiet. When you come back, she's washing her face with one paw, like a cat, and she looks twenty years younger.","The coats and boots fall down empty. The biggest crow lands on a tent pole and looks at you with its head on one side. It still has red in its feathers.")]})[st.f.camp],
  ['',"You thought you'd feel better than this. You look through Rusk's tent, mostly for something to do. There's a wooden chest under the bed.",{chest:1}],
  ['',"It's full of silver, in neat little bags. It's far more than they could have stolen from villages like yours. And every bag is closed with a wax seal."],
  ['',"You know that seal. It's carved in stone above the gate of the keep."],
  ()=>[by('K','DR','VE'),by("Ah. Your lord was paying them. They could have any village they liked, as long as they left his front door alone. It's cheaper than soldiers. I've seen it done before.","So your lord fed them, the way a man throws meat to wolves so that they'll go to his neighbor's house. Only the meat was you.","Oh. Oh, I am sorry, my dear boy. He must have been paying them to stay away from his own door. I'm afraid the rest of you were part of the price.")],
  ['',"So that's where the wall tax went."]],next:'gate2'},

// ================= shared: the keep =================
gate2:{scene:'gate',title:'The gate again',art:{gate:0,night:1,army:1,crowd:0,family:0,curtain:0,smoke:0,run:0,shield:0,dark:0,broken:0,crowned:1},lines:[
  ()=>['',by("You reach the keep a few hours before dawn. Someone on the wall sees what's coming up the road behind you, and starts to scream.","You reach the keep a few hours before dawn. Vharis lands on the hill above it and folds her wings. Someone on the wall starts to scream.","You reach the keep a few hours before dawn. Every suit of armor in the bandits' camp has got up and followed you, with nobody inside. Someone on the wall starts to scream.")],
  ['',"Lord Perrin shuts the gate. It's the only thing he knows how to do.",{gate:1},'chain'],
  ['P',"We can talk about this! Whatever it is that you want! I have silver!"],
  ['H',"I know. I found it."],
  ['',"There's a silence up there. The sixty soldiers on the wall look at you, and at what's behind you, and then at each other. One by one, they put down their spears."]],
 act:{type:'tap',n:1,key:'broken',label:"Open the gate",sfx:'boom'},next:'perrin'},
perrin:{scene:'gate',lines:[
  ()=>['',by("You don't shout. You don't even lift your hand. You want it open, and three hundred soldiers put their shoulders to it, and it opens.","Vharis hooks one claw behind it, and pulls it out of the wall like a loose tooth. She drops it in the moat.","\u201cYou're open,\u201d you tell the gate. You say it the way you'd say that the sky is up. And it is. (Magic only moves things. Somewhere on the coast, every door in a fishing village has just slammed shut.)")],
  ['',"They bring Lord Perrin down to you in his nightshirt. He's shorter than he looked in the window. He's staring at your coat.",{lord:1}],
  ['P',"I know you. You were down there, that day. You were almost at the gate."],
  ['H',"There was room for all of us."],
  ['P',"You don't know what it's like! They'd have come in after you! I had to think of everyone! I had to choose! You'd have done exactly the same. You'll see. One day you'll have something to lose, and you'll do exactly the same!"],
  ['',"The whole keep is watching to see what you'll do. You're fifteen, and you can do anything you want to him."]],
 choices:[
  {t:"Execute him",sub:"No lord will ever feel safe behind a gate again",set:{perrin:'dead'},add:{dread:2},go:'perrin2',art:{lord:0}},
  {t:"Make him kneel, and serve you",sub:"He knows the secrets of every lord on the island",set:{perrin:'serves'},add:{renown:1,dread:1},go:'perrin2',art:{kneel:1}},
  {t:"Give him to the villagers",sub:"He owes them more than he owes you",set:{perrin:'villagers'},add:{renown:3},go:'perrin2',art:{lanterns:1}},
  {t:"Let him run",sub:"He'll tell the other lords what's coming",set:{perrin:'ran'},add:{renown:1,dread:1},go:'perrin2',art:{lordrun:1}}]},
perrin2:{scene:'gate',lines:[
  ()=>({dead:['',"It takes less time than closing a gate does."],
    serves:['',"His knees crack on the stones. \u201cMy lord,\u201d he says. He's been saying it to stronger men all his life, and he's very good at it."],
    villagers:['',"The people who lived have come back up the road, with lanterns. You step out of their way. It's a long time before it's over, and you make yourself watch all of it."],
    ran:['',"He goes off down the road in his slippers, looking over his shoulder. He has an older sister in Eastmarch, and she has an army. By spring there won't be a lord on the island who hasn't heard your name."]})[st.f.perrin],
  ()=>({dead:['',"You wait to feel something. What you mostly feel is tired."],serves:['',"You don't trust him at all. But he's kept this valley's accounts for twenty years, and you've never kept so much as a hen."],villagers:['',"Afterward, one of them comes up and thanks you. He used to sell your father nails. He can't quite look at you while he says it."],ran:['',"Good. Let them hear it. You'd rather that they were awake when you came."]})[st.f.perrin]],next:'chair'},
chair:{scene:'throne',title:'The chair',lines:[
  ['',"By dawn the keep is yours, and everybody has gone very quiet. You walk through it by yourself until you find the great hall. It's empty, and it's smaller than you'd imagined."],
  ()=>['',"You sit down in his chair. "+({got:"You think about the henhouse. You sat up all night for that one, too.",free:"You think about the fox and her cubs, and you wonder whether you'd still let her go.",later:"You never did go back for that fox."})[st.f.fox],{sit:1},'boom'],
  ['',"Someone's walking up the hall. You know him before he takes his helmet off. It's the guard from the wheel.",{bram:1},'step'],
  ['B',"My name's Bram, my lord. I'm the one who closed the gate on you."],
  ['B',"It was his order. But they were my hands. I could see your coat the whole time, and I kept on turning. I see it whenever I shut my eyes."],
  ['B',"I could've run off with the others last night. I didn't think that I ought to."],
  ['',"He puts his keys down on the floor. He gets on his knees, and he waits.",{bkneel:1,keys:1},'keys']],
 choices:()=>[
  {t:"\u201cPick up your keys.\u201d",sub:"He can live, as long as he serves you",set:{bram:'serves'},add:{renown:1},go:'bram2',art:{bkneel:0,keys:0}},
  by({t:"Kill him, and raise him",sub:"He'll serve you forever, and never fail you again",set:{bram:'raised'},add:{army:1,dread:1},go:'bram2',art:{bdead:1,keys:0}},
     {t:"Give him to Vharis",sub:"Let everyone see what happens",set:{bram:'raised'},add:{army:10,dread:2},go:'bram2',art:{bram:0,keys:0}},
     {t:"Make him part of the gate",sub:"He'll open it for people, forever",set:{bram:'raised'},add:{army:10,dread:1},go:'bram2',art:{bram:0,keys:0}}),
  {t:"Throw him in the dungeon",sub:"Let him rot",set:{bram:'dungeon'},add:{dread:1},go:'bram2',art:{bram:0}},
  {t:"\u201cGo home, Bram.\u201d",sub:"Let him go, and keep the keys",set:{bram:'home'},add:{},go:'bram2',art:{bkneel:0}}]},
bram2:{scene:'throne',lines:[
  ()=>({serves:['',"It takes him two tries. His hands are shaking too much to hold them."],
    raised:['',by("He doesn't look away from you. A moment later he stands up again, picks up his keys, and goes back to his post. There's green light where his eyes were.","He walks out to the courtyard by himself. He doesn't ask for anything. Vharis looks at him, and then at you, over his head. \u201cHe isn't afraid,\u201d she says. \u201cHe's only sorry.\u201d Then she does it.","You tell the gate that it has a keeper now. When you go down to look, there's a face in the wood, just above the lock. The eyes follow you. When someone comes up the road, the gate opens before they can knock.")],
    dungeon:['',"He goes down the steps without being pushed. He knows the way. He's walked other men down there for twenty years."],
    home:['',"He stays where he is, on his knees. You think that perhaps he hasn't heard you."]})[st.f.bram],
  ()=>({serves:['B',"Which gate do you want me on, my lord?"],
    raised:[by('K','DR','VE'),by("Loyal, quiet, and never late. You'll find they're all better this way.","I've eaten braver men, and enjoyed it more. Don't ask me to do that one again.","I'm sure that you had your reasons. I'll just make a little note of it.")],
    dungeon:['',"That night, when the hall is quiet, you find that you can hear him. He isn't asking to be let out. He's just saying sorry, over and over, to nobody."],
    home:['B',"I lived in your village, my lord. Mine was the one next to the well."]})[st.f.bram],
  ()=>({serves:['H',"All of them. And Bram? They stay open."],home:['',"You hadn't known that. He closed that gate on his own house. He bows to you, and he walks out into the light.",{bram:0}]})[st.f.bram]||null,
  ['',"The sun comes up, and reaches the chair. Your coat's in rags by now, but it's still red.",{sun:1}],
  ['',"Anyone could find you now."],
  ()=>[by('K','DR','VE'),by("Good. You've got a chair, and an army, and a taste for it. There are eight more lands on this island, and every one of them has a lord who'd have closed that gate.","It's a very small chair, small one. I know where there's a bigger one. There are eight more lands between here and there.","Well done, dear boy. You've had your justice, and nobody could blame you. Now, I think it's time that you came home to us.")],
  ()=>by(['K',"So. Who's next?"],['DR',"Well? Who's next?"],['H',"I am home."])],next:'map'},
map:{scene:'map2',title:'The valley is yours',end:1,lines:[()=>['',by("A week ago you had a torn coat and a fox to catch. Now you have a valley, and an army that can't die.","Two weeks ago you had a torn coat and a fox to catch. Now you have a valley, and a dragon.","Last autumn you had a torn coat and a fox to catch. Now you have a valley, and it does whatever you tell it to.")]]}
};
const OUTCOME={
 camp:{none:()=>"No bandit left the river camp.",one:()=>"One bandit got away, and he's telling everyone.",raise:()=>by("Rusk and his forty men march for you now.","Vharis has had the bandits for dinner.","Forty crows watch the roads for you.")},
 perrin:{dead:()=>"Lord Perrin is dead.",serves:()=>"Lord Perrin serves you, and waits for you to slip.",villagers:()=>"The villagers dealt with Lord Perrin.",ran:()=>"Lord Perrin ran to his sister in Eastmarch."},
 bram:{serves:()=>"Bram keeps your gates, and keeps them open.",raised:()=>by("Bram stands guard, and always will.","Bram is gone.","Bram is the gate."),dungeon:()=>"Bram is in the dungeon.",home:()=>"Bram has gone back to what's left of your village."}};
