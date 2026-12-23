// Pictures for chapter three: the palace, feast hall, nursery, market, and close-up portraits for quiet conversations.
Object.assign(LOOKS,{
 lucien:{c:['#4a6a98','#2d3f5d','#c6ad79'],figure:'prince',hair:'#c99a4a',style:'long',shawl:'#456288',pin:'#d3af6c',belt:'#a98653',legs:'#ded2b9',arm:[[15,-70],[24,-64]]},
 noble:{c:['#65496b','#3d2c4b','#b49a7e'],figure:'lord',hair:'#8a7a70',style:'short',beard:'#8a7a70',fat:7,robe:1,belt:'#a98a58',shawl:'#726070',pin:'#bc9a6a',arm:[[15,-72],[24,-78]]},
 noble2:{c:['#426452','#283d39','#a2ac8a'],figure:'lord',style:'bald',beard:'#5a3a2a',fat:4,robe:1,belt:'#a98a58',shawl:'#667864',pin:'#b3aa80',arm:[[15,-70],[22,-60]]},
 child16:{sprite:'wick',c:['#87866b','#4e5146','#cbb893'],figure:'wick',skin:'#c38b69',hair:'#342629',style:'boy',s:.96,arm:[[14,-66],[20,-54]]},
 ida20:{c:['#4a5fa0','#2c3a68','#9ab8f0'],hair:'#5f8fd0',style:'long',robe:1,arm:[[16,-78],[26,-92]],held(){glow(AZURE,28,-98,34,34,.8);disc(28,-98,4,'#ffffff')}},
 maren:{figure:'maren',style:'bun',robe:1,flare:-4,fat:-2,arm:[[13,-68],[20,-58]]},
 hanne:{figure:'hanne',style:'crop',fat:5,robe:1,flare:-3,belt:'#60362d',arm:[[16,-70],[25,-62]]},
 mirelle:{figure:'mirelle',style:'long',robe:1,flare:6,shawl:'#37665d',pin:'#c6a26b',arm:[[14,-70],[24,-68]],held(){poly([[14,-81],[34,-84],[35,-62],[16,-59]],'#d9c7a7');line([[16,-79],[19,-61]],'#85604b',2);disc(29,-70,2.3,'#91514c')}},
 odile:{figure:'odile',style:'veil',robe:1,flare:4,arm:[[13,-68],[20,-62]]},
 sorrel:{figure:'sorrel',style:'braid',apron:'#c9b892',robe:1,arm:[[14,-66],[20,-54]]},
 runa:{figure:'runa',style:'windy',belt:'#584335',fat:-2,arm:[[16,-74],[26,-84]]},
 linnea:{figure:'linnea',style:'hood',robe:1,flare:9,shawl:'#344665',pin:'#bfccd9',arm:[[14,-72],[22,-70]]}});

VIS.push('lucien','noble','noble2','child16','ida20','maren','hanne','mirelle','odile','sorrel','runa','linnea');
Object.assign(LOOKS,{
 hob:{...LOOKS.scholar,c:['#75634d','#4a3b37','#b99f7c'],figure:'steward',style:'cap',hat:'#827463'},
 dorrit:{c:['#496d67','#2c4545','#99b5a1'],figure:'merchant',style:'bun',hair:'#4a352d',skin:'#ad7c61',robe:1,flare:7,shawl:'#6a5f51',pin:'#d3ac73',arm:[[16,-70],[25,-62]]},
 dace:{...LOOKS.knight,c:['#677785','#424b57','#b9b7ac'],figure:'marshal',beard:'#58443c',belt:'#5a4642'},
 flint:{c:['#795d73','#483648','#bfa394'],figure:'innkeeper',style:'bun',hair:'#695047',fat:7,apron:'#c1ab8c',arm:[[15,-67],[22,-57]]},
 sparrow:{...LOOKS.killer,figure:'spy',c:['#423b4d','#292633','#81768b'],shawl:'#4d4657',flare:5,robe:1},
 anders:{c:['#c7bca6','#8e7f73','#e6d6b8'],figure:'priest',style:'crop',hair:'#76513c',fat:-4,robe:1,shawl:'#9b795e',arm:[[15,-72],[20,-58]]},
 pell3:{...LOOKS.pell,figure:'stablehand',c:['#7a5945','#46372f','#ba956c'],s:1,robe:1,belt:'#4d3430'},
});
const COUNCIL_ART={hob:'hob',dorrit:'dorrit',perrin3:'perrin',dace:'dace',crane3:'crane',torva3:'torva',flint:'flint',sparrow:'sparrow',ysmay3:'ysmay',anders:'anders',bram3:'bram',pell3:'pell3',hessa3:'hessa'};
const COUNCIL_MARKS=[[-169,674,1.08,1],[174,673,1.06,-1],[-199,625,.94,1],[199,625,.94,-1]];
let ADULT=0;
const courtEvent=id=>st.node==='dyn'&&st.d?.seen?.at(-1)===id;
{const h0=hero;hero=(x,y,s,o,t)=>h0(x,y,ADULT?s*1.07:s,o,t)}

// ---- close-up profiles, facing right. f holds the face: skin, hair, style, dress, brow, lips
const FACES={
 hero:{skin:'#eab08d',hair:'#2c1a1c',style:'short',dress:['#a13338','#5c1d2b','#ea7a50'],stubble:1,crown:1,male:1},
 maren:{skin:'#f0c4a4',hair:'#c9a06a',hl:'#e8c890',style:'updo',dress:['#81848b','#4d505c','#b5b7bb'],lips:'#b8605a',pearl:1},
 hanne:{skin:'#e8a882',hair:'#b5532f',hl:'#e07a48',style:'crop',dress:['#9b593f','#542f30','#d59469'],lips:'#a8584a',scar:1,freckle:1},
 mirelle:{skin:'#a8704f',hair:'#1f1518',hl:'#4a3438',style:'waves',dress:['#41877c','#255452','#a4c8ae'],lips:'#8c3f3c',gold:1},
 odile:{skin:'#f4d0b4',hair:'#3a2320',hl:'#5a3a34',style:'veil',dress:['#ded5c0','#a69b92','#f9ebd5'],lips:'#c0746a'},
 sorrel:{skin:'#eebb98',hair:'#7a3f24',hl:'#a8603a',style:'braid',dress:['#738256','#42523c','#c2bd86'],lips:'#b0645a',freckle:1,flower:1},
 runa:{skin:'#e0a078',hair:'#efe0b0',hl:'#fff6d8',style:'windy',dress:['#c28a44','#785637','#e9bc77'],lips:'#a85a48',freckle:1},
 linnea:{skin:'#ecd0c0',hair:'#d8dce8',hl:'#ffffff',style:'hood',dress:['#344a75','#202d51','#9fb1cb'],lips:'#a8686c'},
 lucien:{skin:'#f0c4a0',hair:'#c99a4a',hl:'#f0cc80',style:'tied',dress:['#4a6fa8','#2a4270','#f0d890'],male:1}};
const FNAME=Object.keys(FACES);
// A suitor keeps the same cloth and coloring in the hall and in close-up.
for(const name of FNAME.slice(1,-1)){
 const f=FACES[name];
 Object.assign(LOOKS[name],{c:f.dress,hair:f.hair,skin:f.skin,ink:soften(f.skin,'#744b4b',.62),light:soften(f.skin,'#fff0cb',.5)});
}
const PORTRAIT_NECK={
 maren:new Path2D('M-59 145 Q-26 171 2 171 Q27 171 48 145'),
 hanne:new Path2D('M-82 158 L-32 194 L40 180 L72 153'),
 mirelle:new Path2D('M-84 153 Q-45 166 -15 205 Q17 174 69 148'),
 odile:new Path2D('M-63 145 Q-31 156 13 161 Q36 158 53 144'),
 sorrel:new Path2D('M-67 157 L-60 250 Q1 266 65 240 L60 155'),
 runa:new Path2D('M-80 149 Q-43 168 -15 185 L78 150 M-68 160 L-33 209 L73 161'),
 linnea:new Path2D('M-88 161 Q-28 181 0 199 Q25 169 75 151'),
};
function curve(p,c){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=6)g.bezierCurveTo(p[i],p[i+1],p[i+2],p[i+3],p[i+4],p[i+5]);g.closePath();g.fillStyle=c;g.fill()}
function paintedBust(name,x,y,s,d,t){
 const sprite=name==='hero'?'corin-adult':name;
 if(name!=='hero'&&!SUITOR_PAINT.includes(name))return false;
 const img=cutoutImage(`portraits/${sprite}`);
 if(!img)return false;
 const height=369,width=height*img.width/img.height;
 at(x,y+Math.sin(t*1.3+x)*2,s*d,s,()=>{
   g.drawImage(img,-width*.50,-153,width,height);
   if(name==='hero')paintedCrown(5,-138,2.65,1);
 });
 return true;
}
const SUITOR_PAINT=['maren','hanne','mirelle','odile','sorrel','runa','linnea'];
function bust(name,x,y,s,d,t,o={}){if(paintedBust(name,x,y,s,d,t))return;const f=FACES[name],[c,dk,lt]=f.dress,H=f.hair,L=soften(H,f.hl||'#ead8bf',f.hl?.74:.22),br=Math.sin(t*1.3+x)*2,sk=f.skin,sh=mx(sk,'#5c2438',.32),bl=((t*.31+x*.013)%1)<.035?1:0;
 at(x,y+br,s*d,s,()=>{
  const skinPaint=g.createLinearGradient(-57,34,83,-20);
  skinPaint.addColorStop(0,mx(sk,'#623644',.53));skinPaint.addColorStop(.4,sk);skinPaint.addColorStop(.76,mx(sk,'#ffe3b9',.31));skinPaint.addColorStop(1,sk);
  const fabric=g.createLinearGradient(-178,219,198,231);
  fabric.addColorStop(0,dk);fabric.addColorStop(.48,c);fabric.addColorStop(.77,c);fabric.addColorStop(1,mx(c,lt,.42));
  // hair behind the neck
  if(f.style==='waves')curve([-20,-110,-120,-120,-128,-20,-112,60,-100,120,-130,160,-96,250,-60,260,-20,240,-10,190,-6,110,-10,40,10,0],H);
  if(f.style==='windy')curve([0,-108,-110,-130,-130,-60,-176,-70,-150,-40,-210,-10,-226,10,-170,16,-190,60,-206,84,-140,80,-110,110,-90,150,-70,70,-40,40,0,0],H);
  if(f.style==='veil'||f.style==='hood')curve([44,-128,-60,-160,-140,-90,-130,20,-126,110,-160,190,-190,300,-60,320,-10,250,0,200,0,120,-20,40,30,-60],f.style==='veil'?dk:c);
  // shoulders, neck
  curve([-34,120,-120,140,-190,180,-214,420,-100,440,120,440,190,420,176,230,130,160,40,128,20,120,-10,116,-34,120],fabric);curve([-34,120,-120,140,-190,180,-214,420,-160,440,-100,440,-70,420,-96,300,-90,190,-34,120],dk);curve([40,128,130,160,176,230,190,420,176,430,160,430,150,420,150,280,110,180,40,128],soften(c,lt,.3));
  curve([-46,20,-44,80,-52,110,-62,140,-20,172,24,172,52,140,40,120,36,100,36,70,10,60,-20,30,-46,20],sk);curve([36,70,36,100,40,120,52,140,30,156,16,150,4,120,0,100,-10,80,-26,66,0,74,20,76,36,70],sh);
  if(f.male){
    poly([[-66,136],[-20,176],[26,176],[56,140],[72,160],[30,206],[-26,206],[-86,160]],lt);
    line([[-68,151],[-21,188],[27,190],[64,152]],mx(c,lt,.54),3.8);
    disc(1,216,8,'#b98e62');disc(3,214,4,'#e1b979');
  }
  line([[-98,152],[-133,200],[-147,272],[-163,348]],'rgba(254,214,172,.23)',3);
  line([[68,150],[99,181],[125,227],[136,290]],'rgba(66,44,55,.3)',5.5);
  if(PORTRAIT_NECK[name])figureLine(PORTRAIT_NECK[name],soften(c,lt,.52),name==='hanne'||name==='linnea'?6:3.2);
  if(name==='linnea'){disc(1,198,9,'#97adbd');disc(3,195,3.2,'#d7dedb');}
  if(name==='runa')line([[-110,176],[-66,256],[-19,328]],'#705039',9);
  if(f.pearl)disc(-2,171,4.1,'#eee4d8');
  if(f.gold){g.beginPath();g.ellipse(-4,140,54,24,0,.1,3.1);g.strokeStyle='#ffd36b';g.lineWidth=6;g.stroke()}
  // face
  curve([-60,-70,-30,-118,30,-116,54,-84,64,-68,68,-54,67,-40,66,-32,62,-28,65,-22,72,-8,90,6,95,16,97,24,88,27,80,28,78,32,84,34,86,39,86,44,80,46,78,47,82,50,84,55,80,60,76,62,80,70,78,84,70,96,52,100,34,94,0,86,-40,70,-48,30,-70,0,-70,-40,-60,-70],skinPaint);
  curve([-48,30,-40,70,0,86,34,94,20,84,-4,72,-20,50,-30,30,-36,20,-42,20,-48,30],sh);
  wash(36,24,37,26,[[0,'rgba(170,68,62,.24)'],[1,'rgba(170,68,62,0)']]);
  line([[69,-1],[79,11],[91,17]],mx(sk,'#ffe1b2',.49),2.25);
  line([[72,62],[64,75],[52,80]],mx(sk,'#ffe1b2',.36),1.7);
  if(f.stubble)alpha(.34,()=>curve([-34,40,-10,56,30,46,52,60,60,54,70,52,78,60,80,72,78,86,66,97,48,100,20,92,0,86,-30,78,-40,56,-34,40],'#3a2022'));
  if(f.freckle)for(let i=0;i<7;i++)disc(38+R(i)*30,6+R(i+4)*16,1.6,mx(sk,'#8c4a30',.55));
  // lips, eye, brow
  curve([80,38,72,37,64,42,60,44,66,46,72,46,79,46,86,44,86,40,80,38],f.lips||mx(sk,'#8c3f3c',.4));curve([60,45,68,46,76,47,80,47,85,51,83,58,76,58,70,56,64,50,60,45],mx(f.lips||'#a8605a',sk,.25));if(o.smile)line([[60,45],[54,41]],mx(sk,'#5c2438',.5),2.4);
  if(bl)line([[36,-14],[46,-10],[56,-13]],'#2a161c',3.4);else{curve([34,-16,40,-25,54,-25,60,-18,58,-10,44,-9,34,-16],mx(sk,'#fffaf2',.72));oval(51,-17.8,5.8,5.4,f.eye||{maren:'#5f7f98',hanne:'#6b8a4a',mirelle:'#5a3320',odile:'#6b4a30',sorrel:'#5a8a4a',runa:'#3f7fa8',linnea:'#6a8ad0',lucien:'#4a7ab0'}[name]||'#4a3428');oval(52.8,-17.8,2.6,4,'#1a0e12');disc(54,-19.6,1.35,'#ffffff');line([[33,-16],[42,-21],[52,-22.6],[61,-19]],'#392625',2.45);if(!f.male)line([[59,-21],[67,-27]],'#2a161c',2.6)}
  line([[32,-40],[46,-47],[62,-42]],mx(H,'#2a161c',.45),f.male?6.5:4.4);if(f.scar)line([[44,-60],[52,-30]],mx(sk,'#ffffff',.5),2.6);
  // ear

  // hair on top
  const w=Math.sin(t*1.1+x)*3;
  if(f.style==='short'||f.style==='crop'){curve([58,-78,50,-124,-30,-140,-74,-104,-112,-66,-92,0,-66,34,-56,42,-46,36,-42,20,-38,-6,-36,-22,-28,-34,-14,-40,-10,-60,0,-70,20,-72,40,-70,58,-78],H);poly([[-60,-112],[-84,-138],[-44,-126],[-34,-150],[-8,-128],[14,-146],[26,-120],[54,-122],[60,-78],[0,-90]],H);curve([-60,-104,-30,-128,20,-126,46,-100,20,-112,-20,-112,-60,-104],L);if(f.style==='crop')poly([[20,-100],[70,-92],[76,-64],[56,-76],[24,-72]],H)}
  if(f.style==='tied'){curve([60,-76,50,-126,-30,-142,-78,-104,-116,-60,-90,0,-70,16,-40,10,-40,-20,-30,-40,0,-60,30,-70,60,-76],H);curve([-78,-20,-120,0,-130,60,-110,110,-90,120,-84,90,-80,60,-76,30,-66,10,-62,-4],H);box(-92,-12,24,9,'#2a4270');curve([-60,-106,-20,-130,30,-122,50,-94,20,-108,-20,-112,-60,-106],L)}
  if(f.style==='updo'){disc(-86,-96,38,H);disc(-94,-104,20,L);curve([60,-72,54,-124,-30,-140,-80,-100,-108,-60,-84,-6,-62,20,-44,24,-40,0,-34,-24,-20,-50,20,-50,60,-72],H);curve([-66,-100,-30,-128,20,-124,46,-96,10,-110,-30,-110,-66,-100],L);line([[-34,18],[-40,44+w],[-32,66+w]],H,4)}
  if(f.style==='waves'){curve([62,-70,56,-130,-40,-146,-92,-96,-126,-40,-108,40,-100,90,-80,110,-60,60,-52,20,-48,-10,-30,-40,0,-60,30,-66,62,-70],H);curve([-70,-100,-30,-134,24,-126,50,-92,10,-112,-34,-112,-70,-100],L);for(let i=0;i<3;i++)line([[-100+i*18,0],[-110+i*18+w,60],[-96+i*18,120],[-108+i*16,200]],L,3)}
  if(f.style==='braid'){curve([60,-74,54,-126,-34,-142,-84,-100,-116,-50,-90,10,-64,28,-44,26,-42,-4,-30,-34,-10,-56,30,-62,60,-74],H);curve([-66,-102,-30,-130,20,-124,48,-96,10,-110,-30,-112,-66,-102],L);for(let i=0;i<8;i++)oval(-78+i*4+(i%2)*5,24+i*24,17-i*.9,16,i%2?L:H,i%2?.5:-.5);poly([[-60,206],[-40,206],[-46,238],[-56,238]],H);if(f.flower){for(let i=0;i<5;i++)disc(-44+Math.cos(i*1.257)*10,-52+Math.sin(i*1.257)*10,7,'#fff3dc');disc(-44,-52,6,'#ffd36b')}}
  if(f.style==='windy'){curve([64,-72,58,-134,-40,-150,-92,-104,-130,-80,-150,-60,-176+w*2,-66,-140,-40,-120,-20,-150+w*2,10,-110,10,-90,20,-64,34,-46,20,-40,-10,-26,-40,-4,-56,20,-60,64,-72],H);curve([-76,-104,-30,-138,24,-130,50,-96,10,-114,-34,-116,-76,-104],L);curve([30,-96,70,-104,84,-84,78,-60,70,-72,50,-78,30,-76],H)}
  if(f.style==='veil'||f.style==='hood'){const V=f.style==='veil'?c:dk,E=f.style==='veil'?'#ffffff':lt;curve([58,-66,40,-96,10,-100,-20,-70,-36,-40,-34,0,-40,30,-30,10,-10,-40,20,-54,40,-60,50,-60,58,-66],H);curve([66,-98,40,-150,-70,-166,-120,-90,-150,-20,-130,90,-150,220,-110,210,-70,180,-52,130,-36,80,-56,20,-40,-30,-26,-70,20,-96,66,-98],V);curve([66,-98,20,-96,-26,-70,-40,-30,-56,20,-36,80,-52,130,-44,80,-62,20,-50,-34,-34,-84,20,-110,66,-98],E)}
  if(!['waves','windy','veil','hood'].includes(f.style)){oval(-37,-1,12.5,19,sk,-.18);g.beginPath();g.ellipse(-37,-1,6.5,11.5,-.18,2.2,5.6);g.strokeStyle=sh;g.lineWidth=3.2;g.stroke()}
  if(!['veil','hood','windy'].includes(f.style)){
    for(let i=0;i<6;i++){
      const y=-111+i*3.6;
      g.beginPath();g.moveTo(-53-i*.6,y+8);g.quadraticCurveTo(-19,y-16,33+i*1.8,y-1);
      g.strokeStyle=i%2?'rgba(23,14,21,.16)':'rgba(244,194,143,.2)';g.lineWidth=1.65;g.stroke();
    }
  }
  if(f.pearl)disc(-36,24,5.5,'#fff8ec');if(f.gold){g.beginPath();g.arc(-40,34,11,0,TAU);g.strokeStyle='#ffd36b';g.lineWidth=3.4;g.stroke()}
  if(f.crown)at(-14,-112,2.7,2.7,()=>{g.rotate(-.12);crownAt(0,0,1);glow(look().glow,0,-10,30,24,.45)})})}
const BGS={
 ball(t){sky('#3a2438','#7a4048','#e0945a');for(let i=0;i<5;i++){const x=-hw+i*hw/2;box(x-18,-200,36,1000,'#5c3340');box(x-18,-200,8,1000,'#c9805a')}for(let i=0;i<30;i++){const x=(R(i)*2-1)*hw,y=60+R(i+9)*260+Math.sin(t*.7+i)*8;glow(LAMP,x,y,34,34,.6);disc(x,y,3,'#fff0c0')}for(let i=0;i<14;i++){const x=(R(i+40)*2-1)*hw+Math.sin(t*.6+i)*22;oval(x,640,34,120,['#6b3444','#4a3a58','#7a5038'][i%3]);disc(x,506,18,'#8a5a4a')}},
 gallery(t){
   sky('#4a3a48','#8a6458','#c99a78');
   const span=Math.max(680,hw+16);
   if(backdrop('palace',-span,-142,span*2,855))alpha(.5,()=>box(-hw-5,-190,hw*2+10,1000,'#5d3a43'));
   for(let i=-4;i<5;i++){
     const x=i*144+20,y=151+(i%2)*18;
     box(x-57,y-1,114,158,'#3b2934');box(x-54,y,108,152,'#89624c');
     box(x-48,y+5,96,141,'#ca9b65');box(x-45,y+9,90,133,i%3?'#37495a':'#4c484e');
     oval(x,y+56,17,23,'#ad836c',.08);
     poly([[x-18,y+49],[x-24,y+29],[x-7,y+35],[x,y+24],[x+11,y+36],[x+19,y+29],[x+16,y+50]],'#8d715c');
     oval(x,y+131,30,48,i%2?'#493642':'#2d4850');
     line([[x-15,y+94],[x,y+109],[x+14,y+96]],'#a27d5f',2);
     brush(x-45,y+9,90,133,.24);
   }
   wash(143,296,322,393,[[0,'rgba(250,201,147,.31)'],[1,'rgba(250,201,147,0)']]);
 },
 yard(t){sky('#8fb8c8','#c9dcc8','#f0e0b0');box(-hw-5,300,hw*2+10,500,'#a8937a');for(let i=0;i<40;i++)box((R(i)*2-1)*hw,310+R(i+7)*200,44,16,'#97826b');box(-hw-5,560,hw*2+10,300,'#c9ab7c');for(const x of[-hw*.6,hw*.55]){line([[x,600],[x,360]],'#5a3a30',14);line([[x-60,410],[x+60,410]],'#5a3a30',12);oval(x,440,34,50,'#d9b878')}},
 inn(t){sky('#2a1820','#6b3a2c','#c9743c');for(let x=-hw;x<hw;x+=150)box(x,-200,20,1000,'#2c1a1c');box(-hw-5,90,hw*2+10,26,'#2c1a1c');for(let i=0;i<7;i++){const x=(R(i+3)*2-1)*hw,y=170+R(i)*60+Math.sin(t+i)*2;line([[x,110],[x,y]],'#1a0f12',3);glow(LAMP,x,y+12,110,110,.7);box(x-9,y,18,24,'#ffdf9a')}for(let i=0;i<9;i++){const x=(R(i+20)*2-1)*hw;disc(x,520,30,'#4a2a26');oval(x,640,58,90,'#4a2a26')}},
 garden(t){sky('#5a8fa8','#a8d0b8','#ffeebc');for(let i=0;i<14;i++){const x=(R(i)*2-1)*hw,y=360+R(i+5)*160;disc(x,y,70+R(i)*60,['#4f7a50','#5f8f58','#447048'][i%3])}for(let i=0;i<60;i++)disc((R(i+20)*2-1)*hw,330+R(i+50)*330,5+R(i)*6,['#ff9a9a','#fff3dc','#ffd36b','#e88ab0'][i%4]);for(let i=0;i<14;i++){const q=(t*.05+R(i))%1;oval((R(i+9)*2-1)*hw+Math.sin(q*8+i)*30,q*720-20,7,4,'#ffd0d8',q*8+i)}},
 harbor(t){
   sky('#597b87','#a0b6b1','#e0c5a7');clouds(t,'#fff1d4',.37);
   ridge(427,53,.007,1,'#879b94');ridge(469,43,.01,2,'#788984');
   const water=g.createLinearGradient(0,437,0,680);
   water.addColorStop(0,'#789d99');water.addColorStop(1,'#345761');box(-hw-5,438,hw*2+10,353,water);
   for(let i=0;i<48;i++){
     const x=((R(i)*hw*2+t*12)%(hw*2))-hw,y=444+R(i+4)*215,w=11+R(i)*64;
     line([[x,y],[x+w*.42,y-1],[x+w,y]],'rgba(207,219,199,.42)',.5+R(i+7)*1.9);
   }
   for(let i=-2;i<3;i++){
     const x=i*191+44,scale=1.05+R(i+29)*.6;
     at(x,489+Math.sin(t+i)*3,scale,scale,()=>{
       poly([[-54,-12],[56,-14],[37,12],[-36,12]],'#614137');
       line([[-47,-9],[45,-11]],'#a67f58',2);line([[0,-12],[0,-150]],'#4e3e40',3.2);
       g.beginPath();g.moveTo(4,-144);g.quadraticCurveTo(35,-113,52,-86);
       g.quadraticCurveTo(53,-53,45,-24);g.lineTo(4,-22);g.closePath();g.fillStyle='#ead7b6';g.fill();
       poly([[4,-144],[16,-117],[20,-29],[4,-22]],'#b4a796');
       g.beginPath();g.moveTo(-4,-130);g.quadraticCurveTo(-34,-86,-44,-70);
       g.quadraticCurveTo(-37,-47,-34,-28);g.lineTo(-4,-26);g.closePath();g.fillStyle='#d3c0a2';g.fill();
       line([[0,-147],[51,-86],[45,-24],[1,-10]],'#8a7763',.85);
       line([[-3,-79],[-28,-74],[-42,-70]],'#a4927b',1.2);
     });
   }
 },
 kitchen(t){sky('#2c1a20','#5c3428','#a85c34');for(let i=0;i<40;i++)box((R(i)*2-1)*hw,60+R(i+7)*500,50,18,'#4a2a26');box(-hw-5,210,hw*2+10,12,'#3a2020');for(let i=0;i<12;i++){const x=-hw+i*hw/5.6;if(i%3)disc(x,250,26,'#a8643c');else box(x-12,190,24,20,'#8fa3a0')}glow(LAMP,0,640,hw,260,.7)},
 cellar(t){sky('#0a1418','#143030','#1f4a40');for(let i=0;i<Math.ceil(hw/36);i++){const x=-hw+i*74;dead(x,640,2.0,i%2?1:-1,1,t,R(i));glow(LAMP,x+36,560,60,60,.7);box(x+30,550,12,18,'#ffdf9a')}alpha(.35,()=>box(-hw-5,-900,hw*2+10,2600,'#0a1418'))},
 churchyard(t){sky('#6f95a8','#c9d4b0','#ffe9b0');ridge(430,40,.006,2,'#7f9f70');ridge(500,24,.009,1,'#6b8f5a');for(let i=0;i<16;i++){const x=(R(i)*2-1)*hw,y=500+R(i+6)*120;g.beginPath();g.moveTo(x-20,y);g.lineTo(x-20,y-46);g.quadraticCurveTo(x,y-74,x+20,y-46);g.lineTo(x+20,y);g.fillStyle='#a8a89a';g.fill()}grass('#5a7a4a',t,640)},
 sky(t){sky('#2f6fa0','#8fc4e0','#fff0d0');for(let i=0;i<16;i++){const sp=hw*2+500,x=hw+250-((t*(50+R(i)*120)+R(i+7)*sp)%sp);oval(x,300+R(i)*400,130+R(i+3)*120,24+R(i)*26,'#ffffff')}},
 cliff(t){sky('#5a90b0','#b8d4d8','#ffe8c0');clouds(t,'#ffffff',.7);poly([[-hw-9,1000],[-hw-9,120],[-hw*.3,260],[-hw*.1,520],[hw*.2,700],[hw*.4,1000]],'#8a7a74');poly([[-hw-9,120],[-hw*.3,260],[-hw*.1,520],[-hw*.2,500],[-hw*.42,290]],'#e8c8a0')},
 lighthouse(t){sky('#24385c','#5a7f9c','#e0b890');for(let r=0;r<5;r++){g.beginPath();g.moveTo(-hw-9,1000);for(let x=-hw-9;x<hw+20;x+=16)g.lineTo(x,470+r*40+Math.sin(x*.02+t*1.4+r*2)*(7+r*2));g.lineTo(hw+9,1000);g.closePath();g.fillStyle=mx('#3f6a8c','#1c3450',r/4);g.fill()}alpha(.4,()=>{const q=Math.sin(t*.5);poly([[0,120],[hw*q*2-90,-300],[hw*q*2+120,-300]],'#fff3c0')})},
 throneroom(t){sky('#3a4a68','#8f9fc0','#f0dcb8');for(let i=0;i<6;i++){const x=-hw+i*hw/2.5;box(x-24,-200,48,1000,'#d8d4d0');box(x-24,-200,12,1000,'#ffffff')}}};
const BGN=Object.keys(BGS);
SCENES.close=(t,a)=>{
 const place=BGN[Math.round(a.bg||0)]||'ball';BGS[place](t);
 brush(-hw-5,2,hw*2+10,688,.19);
 const warm=['ball','gallery','inn','kitchen','throneroom'].includes(place);
 wash(0,360,hw*.68,460,[[0,warm?'rgba(248,174,105,.19)':'rgba(197,214,223,.14)'],[1,'rgba(197,214,223,0)']]);
 const w=FNAME[Math.round(a.who||1)]||'maren',X=Math.min(196,Math.max(116,hw*.4)),s=Math.min(1,Math.max(.8,hw/300));glow(DARK,0,760,hw*1.3,240,.7);bust(w,X,372,s,-1,t,{smile:a.smile??1});bust('hero',-X,366,s*1.02,1,t+3,{smile:1});const G=g.createLinearGradient(0,590,0,692);G.addColorStop(0,'rgba(18,15,23,0)');G.addColorStop(1,'#120f17');box(-hw-5,590,hw*2+10,104,G);ground(692,'#120f17')};

// ---- the white palace
const pillars=(d)=>{for(let i=-6;i<7;i++){const x=i*150+75;box(x-20,-300,40,960,mx('#4a5270','#d8d0c8',d));box(x-20,-300,11,960,mx('#7a86a8','#fffaf0',d));box(x-28,110,56,16,mx('#5a6284','#efe6d8',d));box(x-28,628,56,16,mx('#5a6284','#efe6d8',d))}};
SCENES.palace=(t,a)=>{const d=a.day??.7;box(-hw-5,-900,hw*2+10,2600,mx('#1a2036','#6a7a9a',d));const G=g.createLinearGradient(0,-40,0,640);G.addColorStop(0,mx('#1a2036','#7a8cb0',d));G.addColorStop(1,mx('#3a3a58','#f0d8b8',d));box(-hw-5,-300,hw*2+10,960,G);
 const span=Math.max(hw+5,622),left=-span,top=-69,width=span*2,height=908;
 const painted=backdrop('palace',left,top,width,height);
 if(painted){
   const shade=g.createLinearGradient(0,40,0,665);
   shade.addColorStop(0,'rgba(19,25,51,.77)');shade.addColorStop(.57,'rgba(23,31,57,.72)');shade.addColorStop(1,'rgba(38,28,48,.67)');
   alpha(1-d,()=>box(-hw-5,-150,hw*2+10,940,shade));
   if(PATH==='d'){
     g.save();g.beginPath();
     for(const [a,b] of [[.206,.279],[.308,.386]]){
       const x0=left+a*width,x1=left+b*width,xm=(x0+x1)/2,base=top+.644*height,shoulder=top+.32*height;
       g.moveTo(x0,base);g.lineTo(x0,shoulder);g.quadraticCurveTo(x0,top+.27*height,xm,top+.223*height);
       g.quadraticCurveTo(x1,top+.26*height,x1,shoulder);g.lineTo(x1,base);g.closePath();
     }
     g.clip();dragonHead(-270,343+Math.sin(t*.7)*8,1.58,t,{d:-1,eye:1,jaw:0});g.restore();
   }
 }else{
 for(let i=-6;i<7;i++){const x=i*150;g.beginPath();g.moveTo(x-34,470);g.lineTo(x-34,190);g.quadraticCurveTo(x,120,x+34,190);g.lineTo(x+34,470);g.closePath();g.fillStyle=mx('#24385c','#fff3cf',d);g.fill();box(x-2,140,4,330,mx('#1a2036','#a8a0a0',d));glow(WHITE,x,330,90,180,.35*d)}pillars(d);
 for(let i=-3;i<4;i++){const x=i*300;poly([[x-26,40],[x+26,40],[x+26,190],[x,168],[x-26,190]],'#a13338');poly([[x-26,40],[x-17,40],[x-17,182],[x-26,190]],'#ea7a50');crownAt(x,110,.9)}
 ground(640,mx('#2c2c48','#c9b8a8',d));for(let x=-hw;x<hw;x+=80)line([[x,642],[x-50,692]],mx('#3a3a58','#a8988c',d),2);
 if(PATH==='d'){for(const X of[-300,-150]){g.save();g.beginPath();g.moveTo(X-34,470);g.lineTo(X-34,190);g.quadraticCurveTo(X,120,X+34,190);g.lineTo(X+34,470);g.closePath();g.clip();dragonHead(-90,360+Math.sin(t*.7)*8,1.7,t,{d:-1,eye:1,jaw:0});g.restore();box(X-2,140,4,330,mx('#1a2036','#a8a0a0',d))}}
 }
 if(!propCutout('runner',-78,613,260,138)){
 const carpet=g.createLinearGradient(0,629,0,712);
 carpet.addColorStop(0,mx('#4a2331','#8d3e43',d));carpet.addColorStop(1,'#592832');
 poly([[0,635],[170,635],[97,708],[-105,708]],carpet);
 line([[8,640],[-87,705]],'#bc8260',1.9);line([[164,640],[89,705]],'#b27655',1.9);
 }
 oval(97,656,113,20,'rgba(45,29,37,.31)');
 if(marching())for(let i=0;i<Math.ceil(hw/110)+1;i++){
   const left=i===0&&PATH==='n'?-185:-255-i*110,right=(PATH==='n'?350:270)+i*110;
   const guard=PATH==='n'?{sprite:'dead-guard',noshield:1}:undefined;
   if(left>-hw-50)host(left,642,.94,1,1,t,R(i),guard);
   if(right<hw+50)host(right,642,.94,-1,1,t,R(i+20),guard);
 }
 if(!propCutout('throne',-33,295,260,375)){
 const gold=g.createLinearGradient(36,0,155,0);
 gold.addColorStop(0,mx('#795a45','#efd091',d));gold.addColorStop(.3,mx('#655047','#b47849',d));
 gold.addColorStop(.64,mx('#51414a','#a98161',d));gold.addColorStop(.87,mx('#98744c','#e6b97c',d));gold.addColorStop(1,mx('#5a4b4c','#a87a56',d));
 poly([[-14,669],[12,633],[175,633],[201,669]],mx('#55586c','#d7c0a1',d));
 line([[-14,667],[198,667]],mx('#707488','#f4dab3',d),2);
 poly([[43,634],[39,383],[52,370],[60,350],[82,371],[95,342],[109,372],[127,351],[143,378],[151,384],[147,634]],gold);
 poly([[57,557],[54,402],[72,375],[96,363],[121,375],[137,402],[137,556]],mx('#412737','#783d49',d));
 line([[58,553],[57,405],[73,381],[95,372],[120,383],[132,407],[133,553]],mx('#854e47','#d8a577',d),2.2);
 box(59,555,76,24,mx('#402139','#a65153',d));
 for(const x of[37,132]){poly([[x,568],[x+18,564],[x+19,626],[x+1,627]],gold);oval(x+9,565,12,4,'#cfa674');}
 seal(96,427,1.08,'#652d3c','#d3ad80');
 }
 const crownGirl=courtEvent('crownboy')&&a.stand;
 if(crownGirl){
   person(92,619,.7,{d:-1,c:['#547488','#394e57','#a8b9af'],hair:'#9a6949',pose:'sit',style:'bun'},t);
   at(92,619,-.7,.7,()=>crownAt(2,-98,1.15));
   hero(-38,673,1.16,{d:1,cr:0},t);
   line([[151,667],[176,569]],'#816950',3.9);poly([[140,669],[151,654],[160,670]],'#b1a087');
 }else if(a.sit??1)hero(96,640,1.43,{d:-1,cr:1,sprite:ADULT?'king-seated':null,pose:'sit',arm:[[14,-64],[24,-52]]},t);
 else hero(40,676,1.14,{d:-1,cr:1},t);
 let n=VIS[Math.round(a.v||0)];const n2=VIS[Math.round(a.v2||0)];
 if(courtEvent('prince3')&&(st.d.plot<=1||!seat3('eyes')||seat3('eyes').good<2))n='lucien';
 const seats=st.node==='court'?st.d?.seats:null;
 if(seats){
   const members=['voice','marshal','steward','eyes'].map(k=>COUNCIL_ART[seats[k]]).filter(Boolean);
   for(let i=members.length-1;i>=0;i--){
     const [x,y,scale,direction]=COUNCIL_MARKS[i];
     who2(members[i],x,y,scale,direction,t+i);
   }
 }else if(n2!=='none')who2(n2,-172,674,1.12,1,t+2);
 if(n==='child')who2('child',-104,676,1.06,1,t);else who2(n,-104,678,1.14,1,t);
 if(n==='farmer')person(-164,674,1.04,{...LOOKS.farmer,sprite:'farmer-companion',c:['#6d7f96','#43506a','#a4b5bd'],beard:null,style:'cap',hat:'#3a3128',ph:4},t);
 if(n==='couple')person(-156,678,1.12,{...LOOKS.farmer,sprite:'couple-partner',ph:4},t);
 if(a.crowd)for(let i=0;i<Math.ceil(hw/34);i++)who2(['noble','woman','farmer','noble2','couple'][i%5],-140-i*34-R(i)*12,690+R(i+3)*10,1.02,1,t+i,false);
 const V=g.createLinearGradient(0,664,0,694);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,664,hw*2+10,32,V);ground(692,'#120f17')};
const TOWNSPEOPLE=['town-seller','town-elder','town-basket','town-worker'];
const FEAST_GUESTS=['feast-host','feast-guest'];
const townTint=['none','saturate(.78)','sepia(.12)','brightness(.89)'];
// ---- the feast hall. turned: the army faces him. roof: the dragon. wiz: the wizards. wed: a wedding
SCENES.feast=(t,a)=>{const T=PATH==='n'?ez(a.turned||0):0,RF=PATH==='d'?ez(a.roof||0):0,Z=PATH==='s'?ez(a.wiz||0):0,bad=Math.max(T,RF,Z),e=a.ember||0;box(-hw-5,-900,hw*2+10,2600,'#2a1a2c');const G=g.createLinearGradient(0,0,0,640);G.addColorStop(0,mx('#3a2438',PATH==='n'?'#0c2a28':PATH==='d'?'#3a1014':'#16284a',bad));G.addColorStop(1,mx('#b8643c',PATH==='n'?'#1f5a4a':PATH==='d'?'#c0482a':'#4a7ab0',bad));box(-hw-5,-300,hw*2+10,960,G);
 const span=Math.max(hw+5,675),painted=backdrop('feast',-span,-54,span*2,824);
 if(painted){
   const light=g.createLinearGradient(0,0,0,673);
   light.addColorStop(0,'rgba(26,15,35,.45)');light.addColorStop(.53,'rgba(76,31,36,.13)');light.addColorStop(1,'rgba(42,23,41,.31)');
   box(-hw-5,0,hw*2+10,680,light);
   alpha(bad*.4,()=>box(-hw-5,-100,hw*2+10,820,PATH==='n'?'#123e3d':PATH==='d'?'#491a26':'#182f51'));
   if(T>.1)glow(JADE,0,620,hw*.95,146,T*.48);
   if(Z>.1)glow(AZURE,-96,540,hw*.82,218,Z*.47);
 }else pillars(.35-.2*bad);
 if(RF>.02){alpha(RF,()=>{
   const breakLine=[[-hw-9,162],[-hw*.77,186],[-hw*.59,149],[-245,185],[-172,113],[-67,141],[30,98],[112,146],[182,107],[hw*.67,171],[hw+9,124]];
   poly([[-hw-9,-400],[hw+9,-400],...breakLine.slice().reverse()],'#101a30');
   line(breakLine,'#794b49',7);line(breakLine.map(([x,y])=>[x,y+4]),'#a37067',2.4);
   for(let i=0;i<54;i++){const q=R(i+2),x=(R(i)*2-1)*hw,y=-80+R(i+4)*205;disc(x,y,.65+q*1.25,'#d9e5f2');}
   wash(22,73,hw*.85,161,[[0,'rgba(106,151,191,.3)'],[1,'rgba(106,151,191,0)']]);
 });
 const settled=st.d?.res==='great'&&!a.fire;
 dragonHead(90,(settled?465:236)-(1-RF)*320,1.65,t,{d:1,eye:settled?.035:1,jaw:settled?0:.55+.1*Math.sin(t*3),fire:a.fire||0})}
 for(let r=0;r<2;r++)for(let i=-Math.ceil(hw/220);i<=Math.ceil(hw/220);i++){
 const x0=i*220+r*110;
 if(RF>.72&&Math.abs(x0)<hw*.8)continue;
 line([[x0,-5],[x0,115+r*20]],'#241920',2);
 g.beginPath();g.moveTo(x0-42,104+r*20);g.quadraticCurveTo(x0,149+r*20,x0+42,104+r*20);
 g.strokeStyle='#936b4b';g.lineWidth=3;g.stroke();for(let k=-1;k<2;k++){box(x0+k*26-4,96+r*20,8,20,'#efe3cc');glow(bad>.5?look().glow:LAMP,x0+k*26,92+r*20,34,34,.8)}line([[x0-34,116+r*20],[x0+34,116+r*20]],'#d9a24a',4)}
 if(marching())for(let i=0;i<Math.ceil(hw/70)+1;i++)for(const s of[-1,1]){const x=s*(250+i*70);if(Math.abs(x)<hw+40){host(x,610,.92,T>.5||s>0?-s*1:1,1,t,R(i+(s>0?30:0)))}}
 const diners=[['#765044','#482b34','#bf8d65'],['#4a5b75','#33394e','#859bac'],['#5a6d53','#344740','#9a9f73'],['#8c4f57','#623145','#cf8f79'],['#a68256','#735144','#d8a36a']];
 for(let row=0;row<2;row++){
   const step=row?43:34,scale=row?.72:.57;
   for(let i=-Math.ceil(hw/step);i<=Math.ceil(hw/step);i++){
     const seed=i+row*129,x=i*step+(R(seed)-.5)*9;
     if(row&&Math.abs(x-54)<78)continue;
     const y=617+row*49+(R(seed+9)-.5)*12,bob=bad>.5?Math.abs(Math.sin(t*5+seed))*2.4:0;
     g.save();g.filter=townTint[Math.floor(R(seed+12)*4)];
     person(x,y-bob,scale,{sprite:FEAST_GUESTS[Math.floor(R(seed+1)*2)],d:i%2?1:-1,c:diners[((seed%5)+5)%5],ph:seed,
       skin:['#e3b394','#c9916e','#9f694a'][Math.floor(R(seed+7)*3)],pose:'sit',
       hair:['#3a2430','#75503a','#c1a276','#322630'][Math.floor(R(seed+17)*4)],
       style:['bun','short','cap','long'][Math.floor(R(seed+37)*4)],belt:'#a44b48'},t);
     g.restore();
   }
 }
 const damask=g.createLinearGradient(0,644,0,711);
 damask.addColorStop(0,'#89484b');damask.addColorStop(.37,'#632d3c');damask.addColorStop(1,'#451f31');
 box(-hw-5,646,hw*2+10,14,'#dbb89f');box(-hw-5,658,hw*2+10,60,damask);
 box(-hw-5,662,hw*2+10,2,'#be815f');box(-hw-5,667,hw*2+10,1,'#99634e');brush(-hw-5,646,hw*2+10,55,.2);for(let i=0;i<Math.ceil(hw/22);i++){const x=-hw+i*45;[()=>oval(x,642,15,6,'#d9a24a'),()=>{box(x-3,622,6,22,'#efe3cc');glow(LAMP,x,618,26,26,.8)},()=>{oval(x,638,17,10,'#b8623f');disc(x+12,634,5,'#b8623f')},()=>{box(x-6,626,12,18,'#8fa3a0')}][i%4]()}
 hero(56,656,1.3,{d:-1,cr:PATH==='s'&&st.d?.res==='great'?0:1,
   sprite:bad<.3?(ADULT?'corin-toast':'corin-youth-toast'):null,
   arm:bad<.3?[[18,-84],[26,-104]]:[[14,-66],[18,-52]],held:bad<.3?()=>{box(22,-120,9,14,'#ffd36b')}:null},t);
 const n=VIS[Math.round(a.v||0)];if(n!=='none')who2(n,-22,660,1.2,1,t+1);if(Z>.02)for(let i=0;i<9;i++)alpha(Z,()=>{
   const row=i<5?0:1,col=row?i-5:i,x=-252+col*39+row*17,y=661+row*18;
   who2(i===8?'vell':i%2?'wiz2':'wiz3',x,y,1.08+row*.14,1,t+i);
   if(i===8){oval(x+29,y-71,17,4,'#becdd6');box(x+20,y-84,19,11,'#d6a16d');oval(x+29,y-85,10.1,3,'#f2d3b0');}
 });
 if(a.wed)for(let i=0;i<26;i++){const q=(t*.09+R(i))%1;oval((R(i+9)*2-1)*hw+Math.sin(q*8+i)*24,q*680,6,3.4,['#ffd0d8','#fff6e8','#ff9a9a'][i%3],q*8+i)}
 if(e)embers(t,0,hw*2,660,560,e,look().glow);const V=g.createLinearGradient(0,664,0,700);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,664,hw*2+10,38,V);ground(700,'#120f17')};
// ---- the nursery
SCENES.nursery=(t,a)=>{const d=a.day||0,b=a.big||0;box(-hw-5,-900,hw*2+10,2600,mx('#2c2038','#a87a68',d));const G=g.createRadialGradient(-150,560,20,-150,560,640);G.addColorStop(0,'#e89a5c');G.addColorStop(.5,mx('#7a4a50','#d9a884',d));G.addColorStop(1,mx('#2c2038','#a87a68',d));box(-hw-5,-300,hw*2+10,950,G);
 const span=Math.max(hw+8,610),left=-span+42,hearth=left+span*2*.287;
 const painted=backdrop('nursery',left,-51,span*2,836);
 if(painted){
   wash(hearth,595,365,279,[[0,'rgba(245,143,69,.34)'],[1,'rgba(245,143,69,0)']]);
   if(d)alpha(d,()=>wash(left+span*2*.56,289,169,293,[[0,'rgba(255,224,181,.59)'],[1,'rgba(255,224,181,0)']]));
   else alpha(.25,()=>box(-hw-5,-100,hw*2+10,795,'#352741'));
 }else{
 for(let i=0;i<60;i++){const x=(R(i)*2-1)*hw,y=60+R(i+8)*400;alpha(.25,()=>poly([[x,y-7],[x+3,y-2],[x+7,y],[x+3,y+2],[x,y+7],[x-3,y+2],[x-7,y],[x-3,y-2]],'#fff0d0'))}
 box(20,180,130,170,'#5a3a40');box(30,190,110,150,mx('#1c2a4a','#ffeec0',d));if(d<.5){disc(110,230,16,'#efe6cc');for(let i=0;i<10;i++)disc(36+R(i)*98,196+R(i+5)*130,1.3,'#fff')}box(82,190,6,150,'#5a3a40');box(30,262,110,6,'#5a3a40');poly([[14,170],[52,170],[40,260],[20,360]],'#a13338');poly([[156,170],[118,170],[130,260],[150,360]],'#a13338');
 box(-hw-5,640,hw*2+10,60,'#6b4038');oval(20,668,230,18,'#a13338');oval(20,668,200,13,'#c9604a');
 box(-250,430,110,220,'#5a3a3c');g.beginPath();g.arc(-195,650,40,3.14,6.28);g.fillStyle='#1a0c12';g.fill();fire(-195,648,.5,t);box(-262,420,134,14,'#7a5048');
 }
 if(painted){
   fire(hearth,635,.72,t);
   oval(19,662,169,18,'rgba(58,31,33,.26)');
 }
 if(!b){at(70,650,1,1,()=>{g.rotate(Math.sin(t*1.1)*.05);g.beginPath();g.moveTo(-54,-60);g.quadraticCurveTo(-50,-8,0,-8);g.quadraticCurveTo(50,-8,54,-60);g.closePath();const wicker=g.createLinearGradient(0,-65,0,-4);
 wicker.addColorStop(0,'#a56949');wicker.addColorStop(.63,'#7e4839');wicker.addColorStop(1,'#4b3034');
 g.fillStyle=wicker;g.fill();g.save();g.clip();
 for(let j=0;j<9;j++)line([[-50,-56+j*5],[0,-45+j*5],[50,-56+j*5]],'rgba(223,161,97,.29)',1.3);
 g.restore();g.beginPath();g.arc(0,-26,64,.7,2.44);g.strokeStyle='#5a3a30';g.lineWidth=7;g.stroke();oval(4,-62,46,13,'#fff3e0');oval(-21,-70,11,9,figurePaint(-16,-76,-25,-66,[[0,'#a97167'],[.48,'#e6a986'],[1,'#f8cfac']]),-.25);
 line([[-28,-71],[-25,-70],[-23,-71]],'#905e56',.9);
 oval(11,-68,31,10,figurePaint(-14,-74,39,-64,[[0,'#efbc94'],[.44,'#c87366'],[1,'#ad5d59']]));
 line([[-5,-72],[3,-67],[16,-63]],'rgba(249,216,177,.56)',1.6);line([[10,-75],[20,-69],[31,-65]],'rgba(251,210,166,.49)',1.4);g.beginPath();g.arc(52,-70,30,2.4,4.9);g.strokeStyle='#8a5a40';g.lineWidth=9;g.stroke()});hero(-26,668,1.24,{d:1,cr:1,bow:.3,arm:[[18,-68],[34,-62]]},t);const n=VIS[Math.round(a.v||0)];
 const spouse=n==='none'&&courtEvent('child1')?st.d?.wives?.[0]:n;
 if(spouse&&spouse!=='none')who2(spouse,154,668,1.16,-1,t);
 }
 else{
 if(PATH==='d'){
   poly([[153,614],[144,567],[154,535],[132,502],[165,464],[170,428],[206,400],[240,406],[271,386],[318,430],[328,544],[295,605]],'#182337');
   line([[153,614],[144,567],[154,535],[132,502],[165,464],[170,428],[206,400],[240,406],[271,386],[318,430]],'#916f61',6);
   dragonHead(260,569,1.05,t,{d:1,eye:.19,jaw:0});
   at(118,553,1,1,()=>{
     oval(0,4,25,8,'#537183',-.2);oval(-20,-3,8,7,'#e1a783');
     line([[-1,1],[5,6],[16,5]],'#99a59a',1.6);line([[-23,-3],[-20,-3]],'#654036',.9);oval(-22,-7,8,4,'#4e332b',-.2);
   });
   if(st.d?.seen?.includes('hatch'))dragonHatchling(140,656,.25,t*.3);
 }else person(58,672,.6,{sprite:st.d?.kids?.[0]?.sex==='girl'?'child-girl':'child-boy',c:['#c04440','#7a2830','#ff9a6a'],hair:'#5a3324',style:'boy',figure:'child',d:-1,arm:[[18,-78],[28,-92]]},t);hero(-46,672,1.2,{d:1,cr:1,sprite:'corin-kneel',pose:'kneel',arm:[[20,-68],[36,-64]]},t);if(PATH==='n')at(136,668,1,1,()=>{at(0,0,1,.78,()=>dead(0,0,.9,-1,1,t,.3,{noshield:1}));
 poly([[-25,-100],[-13,-125],[4,-100]],'#e5ba7d');
 oval(-28,-43,13,5,'#d2a77d');line([[-46,-54],[-25,-40]],'#a98a67',2)});if(PATH==='s')for(let i=0;i<50;i++){const q=(t*(.1+R(i)*.1)+R(i+5))%1;disc((R(i+9)*2-1)*260,60+q*600,1.8+R(i)*2.4,'#fff')}
  for(const[x,c]of[[110,'#4a7ab0'],[130,'#d9a24a'],[121,'#5a8a5a']])box(x-60,c==='#5a8a5a'?640:656,17,17,c)}
 const V=g.createLinearGradient(0,664,0,696);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,664,hw*2+10,34,V);ground(692,'#120f17')};
// ---- the city market
SCENES.market=(t,a)=>{
 const n=a.night||0;
 if(courtEvent('nangone3')){
   BGS.harbor(t);
   poly([[-hw-5,676],[-hw-5,589],[-111,608],[25,595],[147,572],[hw+5,593],[hw+5,698],[-hw-5,698]],'#6a805b');
   at(83,633,1,1,()=>{
     box(-68,-111,157,111,'#9b8167');masonry(-68,-111,157,111,45,23,['#c0a88a','#826f66','#dbbe93'],7);
     poly([[-77,-112],[9,-185],[99,-112]],'#4c6779');line([[-77,-112],[9,-185],[99,-112]],'#8fa3aa',2.6);
     box(20,-61,28,37,'#36515d');box(33,-61,2,37,'#c4a785');box(20,-45,28,2,'#c4a785');
     box(-40,-65,30,65,'#6e4d43');
   });
   for(let i=0;i<52;i++){const x=(R(i+72)*2-1)*hw,y=615+R(i+69)*62;disc(x,y,1.1+R(i)*2,i%3?'#a5aa6a':'#ded1c0');}
   person(13,669,1.08,{...LOOKS.nan,d:-1,arm:[[17,-72],[25,-83]],held(){line([[22,-78],[43,-128]],'#74533f',3.1);}},t);
   line([[46,659],[46,598],[102,598],[102,659]],'#6a543f',3.8);box(46,599,57,32,'#976a59');box(47,624,54,2,'#d0a17a');
   hero(-104,676,1.14,{d:1,cr:0},t);ground(692,'#120f17');return;
 }
 sky(mx('#5f9fb8','#0c1626',n),mx('#b8dcd0','#24344c',n),mx('#ffeabc','#5a5060',n));
 const span=Math.max(hw+8,685),left=-span,top=-68,width=span*2,height=854;
 const painted=backdrop('market',left,top,width,height);
 if(painted){
   alpha(n*.78,()=>box(-hw-5,-100,hw*2+10,884,'#13213d'));
   if(n)for(const [wx,wy,ww,wh] of [[.270,.469,.026,.075],[.379,.469,.029,.075],[.556,.687,.024,.073],[.631,.692,.021,.071],[.760,.469,.021,.046]]){
     const x=left+width*wx,y=top+height*wy,w=width*ww,h=height*wh;
     alpha(n*.65,()=>{oval(x,y,w*.5,h*.48,'#dba36d');line([[x,y-h*.38],[x,y+h*.37]],'#775047',1.9);glow(LAMP,x,y,w*2.1,h*1.15,.66);});
   }
 }else{
 stars(n,t);clouds(t,'#ffffff',.5-.4*n);
 for(let i=0;i<24;i++){const x=-hw+i*hw/11.5,h=110+R(i)*120;box(x,600-h,64,h+60,mx(['#d8b48c','#c69a78','#e4c8a0'][i%3],'#2a2c40',n));poly([[x-6,600-h],[x+32,560-h],[x+70,600-h]],mx('#4a7a9a','#1a2438',n));for(let k=0;k<3;k++){box(x+12,612-h+k*34,11,15,mx('#6b5a60','#ffd98a',n));box(x+38,612-h+k*34,11,15,mx('#6b5a60','#ffd98a',n*(R(i+k)>.4?1:0)))}}
 at(150,600,.7,.7,()=>{box(-24,-360,48,360,mx('#f0dcb8','#3a4060',n));poly([[-34,-360],[0,-440],[34,-360]],mx('#3f6b8c','#1a2a48',n))});ground(630,mx('#c9b08a','#1f2234',n));
 }
 for(let i=0;i<Math.ceil(hw/62);i++){const x=-hw+30+i*126,c=[['#c04440','#fff3e0'],['#3f7f88','#fff3e0'],['#d9a24a','#fff3e0']][i%3];if(Math.abs(x+20)<56)continue;
   glow(DARK,x,646,60,8,.43);
   g.save();g.filter=`brightness(${1-n*.51})`;
   const stall=propCutout(i%2?'market-russet':'market-ochre',x-58,526,116,121);
   g.restore();
   if(stall)continue;
   box(x-44,596,88,50,mx('#7a5340','#2c2434',n));line([[x-46,646],[x-46,520]],'#4a332f',5);line([[x+46,646],[x+46,520]],'#4a332f',5);for(let k=0;k<6;k++){
   const a=x-54+k*18,y=520+Math.abs(k-2.5)*1.9;
   g.beginPath();g.moveTo(a,y);g.lineTo(a+18,y);g.lineTo(a+14,548);
   g.quadraticCurveTo(a+7,563,a-4,552);g.closePath();g.fillStyle=mx(c[k%2],'#2a2c40',n*.6);g.fill();
   line([[a+17,y+2],[a+13,549]],'rgba(57,41,50,.24)',1.1);
 }
 oval(x,647,59,9,'rgba(46,30,43,.24)');for(let k=0;k<9;k++)disc(x-36+k*9,592-(k%2)*5,6,mx(['#e8c890','#c9603a','#8fae5a'][i%3],'#3a3448',n*.6))}
 for(let i=0;i<Math.ceil(hw/40);i++){
   const stride=t*(i%2?14:-11)*(n?1.6:1),span=hw*2;
   const x=((R(i)*span+stride)%span+span)%span-hw;
   const k=['farmer','woman','trader','couple','scholar','pell'][i%6],s=.78+R(i+12)*.29,d=i%2?1:-1;
   g.save();g.filter=n?'brightness(.62) saturate(.81)':townTint[i%4];
   if(!paintedPerson(TOWNSPEOPLE[i%4],x,664+R(i+3)*12,s,d,t,i,0,.45))who2(k,x,664+R(i+3)*12,s,d,t+i);
   g.restore();
   if(n){box(x+14,560,9,13,'#ffdf9a');glow(LAMP,x+18,566,54,54,.9);}
 }
 hero(-20,682,1.18,{d:1,cr:0,hood:1,nocoat:n<.25,sprite:n>=.25?'corin-market':'corin-young-market',lamp:n>=.25},t);ground(690,'#120f17');const V=g.createLinearGradient(0,664,0,692);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,664,hw*2+10,30,V)};
{const f=SCENES.cave;SCENES.cave=(t,a)=>{f(t,a);if(a.hatch){dragonHatchling(-10+Math.sin(t*.8)*6,655,.42,t*1.7);for(const[x,y,r]of[[-60,664,.3],[30,668,-.4],[60,660,.9]])oval(x,y,15,8,'#b8b4b0',r)}}}
for(const[n,m,w]of[['palace',1.18,290],['feast',1.15,290],['nursery',1.35,250],['market',1.15,300]]){const f=SCENES[n];SCENES[n]=(t,a)=>{const z=Math.max(1,Math.min(m,hw/w));g.save();g.translate(0,676*(1-z));g.scale(z,z);f(t,a);g.restore();if(z>1)ground(692,'#120f17')}}
