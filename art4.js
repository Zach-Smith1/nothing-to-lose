// Pictures for chapter three: the palace, feast hall, nursery, market, and close-up portraits for quiet conversations.
Object.assign(LOOKS,{
 lucien:{c:['#4a6fa8','#2a4270','#f0d890'],hair:'#c99a4a',style:'long',belt:'#e8c04a',legs:'#efe3cc',arm:[[15,-70],[24,-64]]},
 noble:{c:['#5a3a6b','#38234a','#d9b27c'],hair:'#8a7a70',style:'short',beard:'#8a7a70',fat:7,robe:1,belt:'#d9a24a',arm:[[15,-72],[24,-78]]},
 noble2:{c:['#2f5a4a','#1d3a30','#a8c98a'],style:'bald',beard:'#5a3a2a',fat:4,robe:1,belt:'#d9a24a',arm:[[15,-70],[22,-60]]},
 child16:{c:['#8a7a5a','#5a4d3c','#d9c48f'],hair:'#2a1a1c',style:'messy',s:.96,arm:[[14,-66],[20,-54]]},
 ida20:{c:['#4a5fa0','#2c3a68','#9ab8f0'],hair:'#5f8fd0',style:'long',robe:1,arm:[[16,-78],[26,-92]],held(){glow(AZURE,28,-98,34,34,.8);disc(28,-98,4,'#ffffff')}},
 maren:{c:['#8a8f9c','#5a5f6c','#d9dde6'],hair:'#c9a06a',style:'bun',robe:1,arm:[[13,-68],[20,-58]]},
 hanne:{c:['#8c4a34','#54281f','#f0905a'],hair:'#b5532f',style:'short',belt:'#2a1a1c',arm:[[16,-70],[25,-62]]},
 mirelle:{c:['#2f8f88','#1d5a58','#9fe8dc'],hair:'#1f1518',style:'long',robe:1,skin:'#a8704f',arm:[[14,-70],[24,-68]],held(){poly([[16,-82],[34,-84],[35,-62],[17,-60]],'#efe3cc')}},
 odile:{c:['#e9e2d0','#a89f8f','#ffffff'],hair:'#3a2320',style:'hood',robe:1,arm:[[13,-68],[20,-62]]},
 sorrel:{c:['#6b8f5a','#3f5838','#c0dc98'],hair:'#7a3f24',style:'long',apron:'#c9b892',arm:[[14,-66],[20,-54]]},
 runa:{c:['#d98a3a','#8c5222','#ffd08a'],hair:'#efe0b0',style:'messy',belt:'#4a332f',arm:[[16,-74],[26,-84]]},
 linnea:{c:['#2f4478','#1c2a4e','#8fb0f0'],hair:'#d8dce8',style:'hood',robe:1,arm:[[14,-72],[22,-70]]}});
VIS.push('lucien','noble','noble2','child16','ida20','maren','hanne','mirelle','odile','sorrel','runa','linnea');
let ADULT=0;
{const h0=hero;hero=(x,y,s,o,t)=>h0(x,y,ADULT?s*1.07:s,o,t);const p0=person;person=(x,y,s,o,t)=>p0(x,y,s,ADULT&&o.ph===3&&o.hair==='#2c1a1c'?{...o,beard:'#2c1a1c'}:o,t)}

// ---- close-up profiles, facing right. f holds the face: skin, hair, style, dress, brow, lips
const FACES={
 hero:{skin:'#eab08d',hair:'#2c1a1c',style:'short',dress:['#a13338','#5c1d2b','#ea7a50'],stubble:1,crown:1,male:1},
 maren:{skin:'#f0c4a4',hair:'#c9a06a',hl:'#e8c890',style:'updo',dress:['#8a8f9c','#5a5f6c','#d9dde6'],lips:'#b8605a',pearl:1},
 hanne:{skin:'#e8a882',hair:'#b5532f',hl:'#e07a48',style:'crop',dress:['#6b4038','#3f2420','#d9a24a'],lips:'#a8584a',scar:1,freckle:1},
 mirelle:{skin:'#a8704f',hair:'#1f1518',hl:'#4a3438',style:'waves',dress:['#2f8f88','#1d5a58','#9fe8dc'],lips:'#8c3f3c',gold:1},
 odile:{skin:'#f4d0b4',hair:'#3a2320',hl:'#5a3a34',style:'veil',dress:['#e9e2d0','#a89f8f','#ffffff'],lips:'#c0746a'},
 sorrel:{skin:'#eebb98',hair:'#7a3f24',hl:'#a8603a',style:'braid',dress:['#6b8f5a','#3f5838','#c0dc98'],lips:'#b0645a',freckle:1,flower:1},
 runa:{skin:'#e0a078',hair:'#efe0b0',hl:'#fff6d8',style:'windy',dress:['#d98a3a','#8c5222','#ffd08a'],lips:'#a85a48',freckle:1},
 linnea:{skin:'#ecd0c0',hair:'#d8dce8',hl:'#ffffff',style:'hood',dress:['#2f4478','#1c2a4e','#8fb0f0'],lips:'#a8686c'},
 lucien:{skin:'#f0c4a0',hair:'#c99a4a',hl:'#f0cc80',style:'tied',dress:['#4a6fa8','#2a4270','#f0d890'],male:1}};
const FNAME=Object.keys(FACES);
function curve(p,c){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=6)g.bezierCurveTo(p[i],p[i+1],p[i+2],p[i+3],p[i+4],p[i+5]);g.closePath();g.fillStyle=c;g.fill()}
function bust(name,x,y,s,d,t,o={}){const f=FACES[name],[c,dk,lt]=f.dress,H=f.hair,L=f.hl||mx(H,'#ffffff',.18),br=Math.sin(t*1.3+x)*2,sk=f.skin,sh=mx(sk,'#5c2438',.32),bl=((t*.31+x*.013)%1)<.035?1:0;
 at(x,y+br,s*d,s,()=>{
  // hair behind the neck
  if(f.style==='waves')curve([-20,-110,-120,-120,-128,-20,-112,60,-100,120,-130,160,-96,250,-60,260,-20,240,-10,190,-6,110,-10,40,10,0],H);
  if(f.style==='windy')curve([0,-108,-110,-130,-130,-60,-176,-70,-150,-40,-210,-10,-226,10,-170,16,-190,60,-206,84,-140,80,-110,110,-90,150,-70,70,-40,40,0,0],H);
  if(f.style==='veil'||f.style==='hood')curve([44,-128,-60,-160,-140,-90,-130,20,-126,110,-160,190,-190,300,-60,320,-10,250,0,200,0,120,-20,40,30,-60],f.style==='veil'?dk:c);
  // shoulders, neck
  curve([-34,120,-120,140,-190,180,-214,420,-100,440,120,440,190,420,176,230,130,160,40,128,20,120,-10,116,-34,120],c);curve([-34,120,-120,140,-190,180,-214,420,-160,440,-100,440,-70,420,-96,300,-90,190,-34,120],dk);curve([40,128,130,160,176,230,190,420,176,430,160,430,150,420,150,280,110,180,40,128],lt);
  curve([-46,20,-44,80,-52,110,-62,140,-20,172,24,172,52,140,40,120,36,100,36,70,10,60,-20,30,-46,20],sk);curve([36,70,36,100,40,120,52,140,30,156,16,150,4,120,0,100,-10,80,-26,66,0,74,20,76,36,70],sh);
  if(f.male)poly([[-66,136],[-20,176],[26,176],[56,140],[72,160],[30,206],[-26,206],[-86,160]],lt);
  if(f.pearl)for(let i=0;i<7;i++)disc(-50+i*16,146+Math.sin(i/6*3.14)*22,5,'#fff8ec');
  if(f.gold){g.beginPath();g.ellipse(-4,140,54,24,0,.1,3.1);g.strokeStyle='#ffd36b';g.lineWidth=6;g.stroke()}
  // face
  curve([-60,-70,-30,-118,30,-116,54,-84,64,-68,68,-54,67,-40,66,-32,62,-28,65,-22,72,-8,90,6,95,16,97,24,88,27,80,28,78,32,84,34,86,39,86,44,80,46,78,47,82,50,84,55,80,60,76,62,80,70,78,84,70,96,52,100,34,94,0,86,-40,70,-48,30,-70,0,-70,-40,-60,-70],sk);
  curve([-48,30,-40,70,0,86,34,94,20,84,-4,72,-20,50,-30,30,-36,20,-42,20,-48,30],sh);
  alpha(.28,()=>oval(44,26,18,11,'#e0605a'));
  if(f.stubble)alpha(.34,()=>curve([-34,40,-10,56,30,46,52,60,60,54,70,52,78,60,80,72,78,86,66,97,48,100,20,92,0,86,-30,78,-40,56,-34,40],'#3a2022'));
  if(f.freckle)for(let i=0;i<7;i++)disc(38+R(i)*30,6+R(i+4)*16,1.6,mx(sk,'#8c4a30',.55));
  // lips, eye, brow
  curve([80,38,72,37,64,42,60,44,66,46,72,46,79,46,86,44,86,40,80,38],f.lips||mx(sk,'#8c3f3c',.4));curve([60,45,68,46,76,47,80,47,85,51,83,58,76,58,70,56,64,50,60,45],mx(f.lips||'#a8605a',sk,.25));if(o.smile)line([[60,45],[54,41]],mx(sk,'#5c2438',.5),2.4);
  if(bl)line([[36,-14],[46,-10],[56,-13]],'#2a161c',3.4);else{curve([34,-16,40,-28,54,-28,60,-18,58,-8,44,-6,34,-16],'#fffaf2');oval(51,-17,6.4,8.6,f.eye||{maren:'#5f7f98',hanne:'#6b8a4a',mirelle:'#5a3320',odile:'#6b4a30',sorrel:'#5a8a4a',runa:'#3f7fa8',linnea:'#6a8ad0',lucien:'#4a7ab0'}[name]||'#4a3428');oval(53,-17,3,5.4,'#1a0e12');disc(54.5,-20,1.7,'#ffffff');line([[33,-16],[40,-26],[52,-28],[61,-19]],'#2a161c',f.male?3:4);if(!f.male)line([[59,-21],[67,-27]],'#2a161c',2.6)}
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
  if(f.pearl)disc(-36,24,5.5,'#fff8ec');if(f.gold){g.beginPath();g.arc(-40,34,11,0,TAU);g.strokeStyle='#ffd36b';g.lineWidth=3.4;g.stroke()}
  if(f.crown)at(-14,-112,2.7,2.7,()=>{g.rotate(-.12);crownAt(0,0,1);glow(look().glow,0,-10,30,24,.45)})})}
const BGS={
 ball(t){sky('#3a2438','#7a4048','#e0945a');for(let i=0;i<5;i++){const x=-hw+i*hw/2;box(x-18,-200,36,1000,'#5c3340');box(x-18,-200,8,1000,'#c9805a')}for(let i=0;i<30;i++){const x=(R(i)*2-1)*hw,y=60+R(i+9)*260+Math.sin(t*.7+i)*8;glow(LAMP,x,y,34,34,.6);disc(x,y,3,'#fff0c0')}for(let i=0;i<14;i++){const x=(R(i+40)*2-1)*hw+Math.sin(t*.6+i)*22;oval(x,640,34,120,['#6b3444','#4a3a58','#7a5038'][i%3]);disc(x,506,18,'#8a5a4a')}},
 gallery(t){sky('#4a3a48','#8a6458','#c99a78');for(let i=0;i<7;i++){const x=-hw+60+i*hw/3.2;box(x-54,120,108,150,'#d9a24a');box(x-44,130,88,130,['#3f4a5c','#5c3a3a','#3f5a4a'][i%3]);disc(x,182,20,'#c99a80');oval(x,240,34,30,'#2a2030')}alpha(.25,()=>{for(let i=0;i<4;i++){const x=-hw+i*hw/1.6;poly([[x,-100],[x+90,-100],[x+320,700],[x+190,700]],'#fff0c8')}})},
 yard(t){sky('#8fb8c8','#c9dcc8','#f0e0b0');box(-hw-5,300,hw*2+10,500,'#a8937a');for(let i=0;i<40;i++)box((R(i)*2-1)*hw,310+R(i+7)*200,44,16,'#97826b');box(-hw-5,560,hw*2+10,300,'#c9ab7c');for(const x of[-hw*.6,hw*.55]){line([[x,600],[x,360]],'#5a3a30',14);line([[x-60,410],[x+60,410]],'#5a3a30',12);oval(x,440,34,50,'#d9b878')}},
 inn(t){sky('#2a1820','#6b3a2c','#c9743c');for(let x=-hw;x<hw;x+=150)box(x,-200,20,1000,'#2c1a1c');box(-hw-5,90,hw*2+10,26,'#2c1a1c');for(let i=0;i<7;i++){const x=(R(i+3)*2-1)*hw,y=170+R(i)*60+Math.sin(t+i)*2;line([[x,110],[x,y]],'#1a0f12',3);glow(LAMP,x,y+12,110,110,.7);box(x-9,y,18,24,'#ffdf9a')}for(let i=0;i<9;i++){const x=(R(i+20)*2-1)*hw;disc(x,520,30,'#4a2a26');oval(x,640,58,90,'#4a2a26')}},
 garden(t){sky('#5a8fa8','#a8d0b8','#ffeebc');for(let i=0;i<14;i++){const x=(R(i)*2-1)*hw,y=360+R(i+5)*160;disc(x,y,70+R(i)*60,['#4f7a50','#5f8f58','#447048'][i%3])}for(let i=0;i<60;i++)disc((R(i+20)*2-1)*hw,330+R(i+50)*330,5+R(i)*6,['#ff9a9a','#fff3dc','#ffd36b','#e88ab0'][i%4]);for(let i=0;i<14;i++){const q=(t*.05+R(i))%1;oval((R(i+9)*2-1)*hw+Math.sin(q*8+i)*30,q*720-20,7,4,'#ffd0d8',q*8+i)}},
 harbor(t){sky('#3f7f98','#9cccc0','#ffe6b0');box(-hw-5,440,hw*2+10,400,'#3f8088');for(let i=0;i<30;i++)box(((R(i)*hw*2+t*12)%(hw*2))-hw,450+R(i+4)*200,40+R(i)*60,3,'#a9dcd0');for(let i=0;i<5;i++){const x=-hw+i*hw/2.1+40,s=1.4+R(i);at(x,470+Math.sin(t+i)*3,s,s,()=>{poly([[-52,-12],[56,-14],[40,12],[-38,12]],'#5a3a34');line([[0,-12],[0,-150]],'#3a2628',4);poly([[4,-144],[54,-80],[48,-24],[4,-22]],'#efe3cc');poly([[-4,-130],[-40,-70],[-34,-28],[-4,-26]],'#e0c8a0')})}},
 kitchen(t){sky('#2c1a20','#5c3428','#a85c34');for(let i=0;i<40;i++)box((R(i)*2-1)*hw,60+R(i+7)*500,50,18,'#4a2a26');box(-hw-5,210,hw*2+10,12,'#3a2020');for(let i=0;i<12;i++){const x=-hw+i*hw/5.6;if(i%3)disc(x,250,26,'#a8643c');else box(x-12,190,24,20,'#8fa3a0')}glow(LAMP,0,640,hw,260,.7)},
 cellar(t){sky('#0a1418','#143030','#1f4a40');for(let i=0;i<Math.ceil(hw/36);i++){const x=-hw+i*74;dead(x,640,2.0,i%2?1:-1,1,t,R(i));glow(LAMP,x+36,560,60,60,.7);box(x+30,550,12,18,'#ffdf9a')}alpha(.35,()=>box(-hw-5,-900,hw*2+10,2600,'#0a1418'))},
 churchyard(t){sky('#6f95a8','#c9d4b0','#ffe9b0');ridge(430,40,.006,2,'#7f9f70');ridge(500,24,.009,1,'#6b8f5a');for(let i=0;i<16;i++){const x=(R(i)*2-1)*hw,y=500+R(i+6)*120;g.beginPath();g.moveTo(x-20,y);g.lineTo(x-20,y-46);g.quadraticCurveTo(x,y-74,x+20,y-46);g.lineTo(x+20,y);g.fillStyle='#a8a89a';g.fill()}grass('#5a7a4a',t,640)},
 sky(t){sky('#2f6fa0','#8fc4e0','#fff0d0');for(let i=0;i<16;i++){const sp=hw*2+500,x=hw+250-((t*(50+R(i)*120)+R(i+7)*sp)%sp);oval(x,300+R(i)*400,130+R(i+3)*120,24+R(i)*26,'#ffffff')}},
 cliff(t){sky('#5a90b0','#b8d4d8','#ffe8c0');clouds(t,'#ffffff',.7);poly([[-hw-9,1000],[-hw-9,120],[-hw*.3,260],[-hw*.1,520],[hw*.2,700],[hw*.4,1000]],'#8a7a74');poly([[-hw-9,120],[-hw*.3,260],[-hw*.1,520],[-hw*.2,500],[-hw*.42,290]],'#e8c8a0')},
 lighthouse(t){sky('#24385c','#5a7f9c','#e0b890');for(let r=0;r<5;r++){g.beginPath();g.moveTo(-hw-9,1000);for(let x=-hw-9;x<hw+20;x+=16)g.lineTo(x,470+r*40+Math.sin(x*.02+t*1.4+r*2)*(7+r*2));g.lineTo(hw+9,1000);g.closePath();g.fillStyle=mx('#3f6a8c','#1c3450',r/4);g.fill()}alpha(.4,()=>{const q=Math.sin(t*.5);poly([[0,120],[hw*q*2-90,-300],[hw*q*2+120,-300]],'#fff3c0')})},
 throneroom(t){sky('#3a4a68','#8f9fc0','#f0dcb8');for(let i=0;i<6;i++){const x=-hw+i*hw/2.5;box(x-24,-200,48,1000,'#d8d4d0');box(x-24,-200,12,1000,'#ffffff')}}};
const BGN=Object.keys(BGS);
SCENES.close=(t,a)=>{BGS[BGN[Math.round(a.bg||0)]](t);const w=FNAME[Math.round(a.who||1)],X=Math.min(196,Math.max(116,hw*.4)),s=Math.min(1,Math.max(.8,hw/300));glow(DARK,0,760,hw*1.3,240,.7);bust(w,X,372,s,-1,t,{smile:a.smile??1});bust('hero',-X,366,s*1.02,1,t+3,{smile:1});const G=g.createLinearGradient(0,590,0,692);G.addColorStop(0,'rgba(18,15,23,0)');G.addColorStop(1,'#120f17');box(-hw-5,590,hw*2+10,104,G);ground(692,'#120f17')};

// ---- the white palace
const pillars=(d)=>{for(let i=-6;i<7;i++){const x=i*150+75;box(x-20,-300,40,960,mx('#4a5270','#d8d0c8',d));box(x-20,-300,11,960,mx('#7a86a8','#fffaf0',d));box(x-28,110,56,16,mx('#5a6284','#efe6d8',d));box(x-28,628,56,16,mx('#5a6284','#efe6d8',d))}};
SCENES.palace=(t,a)=>{const d=a.day??.7;box(-hw-5,-900,hw*2+10,2600,mx('#1a2036','#6a7a9a',d));const G=g.createLinearGradient(0,-40,0,640);G.addColorStop(0,mx('#1a2036','#7a8cb0',d));G.addColorStop(1,mx('#3a3a58','#f0d8b8',d));box(-hw-5,-300,hw*2+10,960,G);
 for(let i=-6;i<7;i++){const x=i*150;g.beginPath();g.moveTo(x-34,470);g.lineTo(x-34,190);g.quadraticCurveTo(x,120,x+34,190);g.lineTo(x+34,470);g.closePath();g.fillStyle=mx('#24385c','#fff3cf',d);g.fill();box(x-2,140,4,330,mx('#1a2036','#a8a0a0',d));glow(WHITE,x,330,90,180,.35*d)}pillars(d);
 for(let i=-3;i<4;i++){const x=i*300;poly([[x-26,40],[x+26,40],[x+26,190],[x,168],[x-26,190]],'#a13338');poly([[x-26,40],[x-17,40],[x-17,182],[x-26,190]],'#ea7a50');crownAt(x,110,.9)}
 ground(640,mx('#2c2c48','#c9b8a8',d));for(let x=-hw;x<hw;x+=80)line([[x,642],[x-50,692]],mx('#3a3a58','#a8988c',d),2);poly([[0,640],[170,640],[60,1000],[-380,1000]],'#a13338');
 for(let i=0;i<Math.ceil(hw/110)+1;i++){host(-250-i*110,648,.94,1,1,t,R(i));if(270+i*110<hw+40)host(270+i*110,648,.94,-1,1,t,R(i+20))}
 if(PATH==='d'){for(const X of[-300,-150]){g.save();g.beginPath();g.moveTo(X-34,470);g.lineTo(X-34,190);g.quadraticCurveTo(X,120,X+34,190);g.lineTo(X+34,470);g.closePath();g.clip();dragonHead(-90,360+Math.sin(t*.7)*8,1.7,t,{d:-1,eye:1,jaw:0});g.restore();box(X-2,140,4,330,mx('#1a2036','#a8a0a0',d))}}
 poly([[-10,668],[14,634],[176,634],[200,668]],mx('#5a6284','#efe6d8',d));poly([[44,634],[36,380],[62,344],[95,372],[128,344],[152,380],[146,634]],mx('#8a6a3a','#f0c868',d));poly([[44,634],[36,380],[62,344],[66,372],[54,392],[58,634]],'#fff0b0');box(60,556,72,22,'#a13338');crownAt(95,410,1.3);
 if(a.sit??1)hero(96,634,1.24,{d:-1,cr:1,pose:'sit',arm:[[14,-64],[24,-52]]},t);else hero(40,676,1.14,{d:-1,cr:1},t);
 const n=VIS[Math.round(a.v||0)],n2=VIS[Math.round(a.v2||0)];if(n==='child')who2('child',-104,676,1.06,1,t);else who2(n,-104,678,1.14,1,t);if(n2!=='none')who2(n2,-172,674,1.12,1,t+2);if(n==='farmer')person(-164,674,1.04,{...LOOKS.farmer,c:['#6d7f96','#43506a','#a4b5bd'],beard:null,style:'cap',hat:'#3a3128',ph:4},t);if(n==='couple')person(-156,678,1.12,{...LOOKS.farmer,ph:4},t);
 if(a.crowd)for(let i=0;i<Math.ceil(hw/34);i++)who2(['noble','woman','farmer','noble2','couple'][i%5],-140-i*34-R(i)*12,690+R(i+3)*10,1.02,1,t+i);
 const V=g.createLinearGradient(0,664,0,694);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,664,hw*2+10,32,V);ground(692,'#120f17')};
// ---- the feast hall. turned: the army faces him. roof: the dragon. wiz: the wizards. wed: a wedding
SCENES.feast=(t,a)=>{const T=ez(a.turned||0),RF=ez(a.roof||0),Z=ez(a.wiz||0),bad=Math.max(T,RF,Z),e=a.ember||0;box(-hw-5,-900,hw*2+10,2600,'#2a1a2c');const G=g.createLinearGradient(0,0,0,640);G.addColorStop(0,mx('#3a2438',PATH==='n'?'#0c2a28':PATH==='d'?'#3a1014':'#16284a',bad));G.addColorStop(1,mx('#b8643c',PATH==='n'?'#1f5a4a':PATH==='d'?'#c0482a':'#4a7ab0',bad));box(-hw-5,-300,hw*2+10,960,G);pillars(.35-.2*bad);
 if(RF>.02){alpha(RF,()=>{poly([[-hw-9,-400],[hw+9,-400],[hw+9,60],[hw*.7,130],[hw*.4,70],[120,150],[-60,90],[-260,160],[-hw*.6,80],[-hw-9,120]],'#0c1424');for(let i=0;i<40;i++)disc((R(i)*2-1)*hw,-60+R(i+4)*120,1.5,'#fff')});dragonHead(90,230-(1-RF)*320,1.7,t,{d:1,eye:1,jaw:.55+.1*Math.sin(t*3),fire:a.fire||0})}
 for(let r=0;r<2;r++)for(let i=0;i<Math.ceil(hw/110);i++){const x0=-hw+60+i*220+r*110;line([[x0,20],[x0,110+r*20]],'#1a1018',2);for(let k=-1;k<2;k++){box(x0+k*26-4,96+r*20,8,20,'#efe3cc');glow(bad>.5?look().glow:LAMP,x0+k*26,92+r*20,34,34,.8)}line([[x0-34,116+r*20],[x0+34,116+r*20]],'#d9a24a',4)}
 for(let i=0;i<Math.ceil(hw/70)+1;i++)for(const s of[-1,1]){const x=s*(250+i*70);if(Math.abs(x)<hw+40){host(x,610,.92,T>.5||s>0?-s*1:1,1,t,R(i+(s>0?30:0)))}}
 for(let i=0;i<Math.ceil(hw/18);i++){const x=-hw+i*37+R(i)*10,y=626;if(Math.abs(x-70)<70)continue;const c=['#7a5038','#4a5a78','#5a7a5a','#8c4a50','#a8814a'][i%5],up=bad>.5?Math.abs(Math.sin(t*6+i))*8:Math.sin(t*1.5+i)*2;oval(x,y+14,18,30,c);disc(x,y-28-up,11,['#e9a987','#c98a68','#a8704f'][i%3]);poly([[x-11,y-28-up],[x-10,y-40-up],[x+10,y-40-up],[x+11,y-28-up]],['#3b2420','#6b4a2c','#c9a06a','#2a1a1c'][i%4]);line([[x-12,y-6],[x+13,y+8]],'#c0392f',5)}
 box(-hw-5,646,hw*2+10,14,'#efe3cc');box(-hw-5,658,hw*2+10,60,'#8c3a3c');for(let i=0;i<Math.ceil(hw/22);i++){const x=-hw+i*45;[()=>oval(x,642,15,6,'#d9a24a'),()=>{box(x-3,622,6,22,'#efe3cc');glow(LAMP,x,618,26,26,.8)},()=>{oval(x,638,17,10,'#b8623f');disc(x+12,634,5,'#b8623f')},()=>{box(x-6,626,12,18,'#8fa3a0')}][i%4]()}
 hero(56,656,1.3,{d:-1,cr:1,arm:bad<.3?[[18,-84],[26,-104]]:[[14,-66],[18,-52]],held:bad<.3?()=>{box(22,-120,9,14,'#ffd36b')}:null},t);
 const n=VIS[Math.round(a.v||0)];if(n!=='none')who2(n,-22,660,1.2,1,t+1);if(Z>.02)for(let i=0;i<5;i++)alpha(Z,()=>who2(['vell','wiz2','wiz3','wiz2','wiz3'][i],-96-i*44,690+(i%2)*6,1.2,1,t+i));
 if(a.wed)for(let i=0;i<26;i++){const q=(t*.09+R(i))%1;oval((R(i+9)*2-1)*hw+Math.sin(q*8+i)*24,q*680,6,3.4,['#ffd0d8','#fff6e8','#ff9a9a'][i%3],q*8+i)}
 if(e)embers(t,0,hw*2,660,560,e,look().glow);const V=g.createLinearGradient(0,664,0,700);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,664,hw*2+10,38,V);ground(700,'#120f17')};
// ---- the nursery
SCENES.nursery=(t,a)=>{const d=a.day||0,b=a.big||0;box(-hw-5,-900,hw*2+10,2600,mx('#2c2038','#a87a68',d));const G=g.createRadialGradient(-150,560,20,-150,560,640);G.addColorStop(0,'#e89a5c');G.addColorStop(.5,mx('#7a4a50','#d9a884',d));G.addColorStop(1,mx('#2c2038','#a87a68',d));box(-hw-5,-300,hw*2+10,950,G);
 for(let i=0;i<60;i++){const x=(R(i)*2-1)*hw,y=60+R(i+8)*400;alpha(.25,()=>poly([[x,y-7],[x+3,y-2],[x+7,y],[x+3,y+2],[x,y+7],[x-3,y+2],[x-7,y],[x-3,y-2]],'#fff0d0'))}
 box(20,180,130,170,'#5a3a40');box(30,190,110,150,mx('#1c2a4a','#ffeec0',d));if(d<.5){disc(110,230,16,'#efe6cc');for(let i=0;i<10;i++)disc(36+R(i)*98,196+R(i+5)*130,1.3,'#fff')}box(82,190,6,150,'#5a3a40');box(30,262,110,6,'#5a3a40');poly([[14,170],[52,170],[40,260],[20,360]],'#a13338');poly([[156,170],[118,170],[130,260],[150,360]],'#a13338');
 box(-hw-5,640,hw*2+10,60,'#6b4038');oval(20,668,230,18,'#a13338');oval(20,668,200,13,'#c9604a');
 box(-250,430,110,220,'#5a3a3c');g.beginPath();g.arc(-195,650,40,3.14,6.28);g.fillStyle='#1a0c12';g.fill();fire(-195,648,.5,t);box(-262,420,134,14,'#7a5048');
 if(!b){at(70,650,1,1,()=>{g.rotate(Math.sin(t*1.1)*.05);g.beginPath();g.moveTo(-54,-60);g.quadraticCurveTo(-50,-8,0,-8);g.quadraticCurveTo(50,-8,54,-60);g.closePath();g.fillStyle='#8a5a40';g.fill();g.beginPath();g.arc(0,-26,64,.7,2.44);g.strokeStyle='#5a3a30';g.lineWidth=7;g.stroke();oval(4,-62,46,13,'#fff3e0');disc(-22,-70,11,'#eab08d');oval(12,-68,32,10,'#ea7a50');g.beginPath();g.arc(52,-70,30,2.4,4.9);g.strokeStyle='#8a5a40';g.lineWidth=9;g.stroke()});hero(-26,668,1.24,{d:1,cr:1,bow:.3,arm:[[18,-68],[34,-62]]},t);const n=VIS[Math.round(a.v||0)];if(n!=='none')who2(n,154,668,1.16,-1,t)}
 else{person(58,672,.6,{c:['#c04440','#7a2830','#ff9a6a'],hair:'#5a3324',style:'messy',d:-1,arm:[[18,-78],[28,-92]]},t);hero(-46,672,1.2,{d:1,cr:1,pose:'kneel',arm:[[20,-68],[36,-64]]},t);if(PATH==='n')at(136,668,1,1,()=>{dead(0,0,.9,-1,1,t,.3,{noshield:1});poly([[-26,-126],[-13,-158],[4,-128]],'#ffd36b')});if(PATH==='d')dragonHead(236,520,.9,t,{d:1,eye:.4,jaw:0});if(PATH==='s')for(let i=0;i<50;i++){const q=(t*(.1+R(i)*.1)+R(i+5))%1;disc((R(i+9)*2-1)*260,60+q*600,1.8+R(i)*2.4,'#fff')}
  for(const[x,c]of[[110,'#4a7ab0'],[130,'#d9a24a'],[121,'#5a8a5a']])box(x-60,c==='#5a8a5a'?640:656,17,17,c)}
 const V=g.createLinearGradient(0,664,0,696);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,664,hw*2+10,34,V);ground(692,'#120f17')};
// ---- the city market
SCENES.market=(t,a)=>{const n=a.night||0;sky(mx('#5f9fb8','#0c1626',n),mx('#b8dcd0','#24344c',n),mx('#ffeabc','#5a5060',n));stars(n,t);clouds(t,'#ffffff',.5-.4*n);
 for(let i=0;i<24;i++){const x=-hw+i*hw/11.5,h=110+R(i)*120;box(x,600-h,64,h+60,mx(['#d8b48c','#c69a78','#e4c8a0'][i%3],'#2a2c40',n));poly([[x-6,600-h],[x+32,560-h],[x+70,600-h]],mx('#4a7a9a','#1a2438',n));for(let k=0;k<3;k++){box(x+12,612-h+k*34,11,15,mx('#6b5a60','#ffd98a',n));box(x+38,612-h+k*34,11,15,mx('#6b5a60','#ffd98a',n*(R(i+k)>.4?1:0)))}}
 at(150,600,.7,.7,()=>{box(-24,-360,48,360,mx('#f0dcb8','#3a4060',n));poly([[-34,-360],[0,-440],[34,-360]],mx('#3f6b8c','#1a2a48',n))});ground(630,mx('#c9b08a','#1f2234',n));
 for(let i=0;i<Math.ceil(hw/62);i++){const x=-hw+30+i*126,c=[['#c04440','#fff3e0'],['#3f7f88','#fff3e0'],['#d9a24a','#fff3e0']][i%3];if(Math.abs(x+20)<56)continue;box(x-44,596,88,50,mx('#7a5340','#2c2434',n));line([[x-46,646],[x-46,520]],'#4a332f',5);line([[x+46,646],[x+46,520]],'#4a332f',5);for(let k=0;k<6;k++)poly([[x-54+k*18,524],[x-36+k*18,524],[x-36+k*18-4,552],[x-45+k*18-3,560],[x-54+k*18-4,552]],mx(c[k%2],'#2a2c40',n*.6));for(let k=0;k<9;k++)disc(x-36+k*9,592-(k%2)*5,6,mx(['#e8c890','#c9603a','#8fae5a'][i%3],'#3a3448',n*.6))}
 for(let i=0;i<Math.ceil(hw/40);i++){const x=((R(i)*hw*2+t*(i%2?14:-11)*(n?1.6:1))%(hw*2)+hw*2)%(hw*2)-hw,k=['farmer','woman','trader','couple','scholar','pell'][i%6];who2(k,x,664+R(i+3)*12,1,i%2?1:-1,t+i);if(n){box(x+14,560,9,13,'#ffdf9a');glow(LAMP,x+18,566,54,54,.9)}}
 hero(-20,682,1.18,{d:1,cr:0,hood:1},t);ground(690,'#120f17');const V=g.createLinearGradient(0,664,0,692);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,664,hw*2+10,30,V)};
{const f=SCENES.cave;SCENES.cave=(t,a)=>{f(t,a);if(a.hatch){dragonFly(-10+Math.sin(t*.8)*6,612+Math.abs(Math.sin(t*2))*-10,.42,t*1.7,0);for(const[x,y,r]of[[-60,664,.3],[30,668,-.4],[60,660,.9]])oval(x,y,15,8,'#b8b4b0',r)}}}
for(const[n,m,w]of[['palace',1.18,290],['feast',1.15,290],['nursery',1.35,250],['market',1.15,300]]){const f=SCENES[n];SCENES[n]=(t,a)=>{const z=Math.max(1,Math.min(m,hw/w));g.save();g.translate(0,676*(1-z));g.scale(z,z);f(t,a);g.restore();if(z>1)ground(692,'#120f17')}}
