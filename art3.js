// The dragon, the isles, and who stands with him on each path.
// whoever marches with him: the dead, living soldiers in red, or empty suits of armor
// Vharis is the hero's companion in the dragon-path composition.
const marching=()=>PATH!=='d';
function host(x,y,s,d,e,t,ph=0,o={}){
 if(PATH==='n')return dead(x,y,s,d,e,t,ph,o);
 if(PATH==='s')return dead(x,y,s,d,e,t,ph,{...o,sprite:'empty-armor',c:'#4a586c',b:'#6b7f98',l:'#b9d2e8',crest:'#7fa8cc',eye:'#d8f0ff'});
 livingSoldier(x,y,s*1.12,d,t,ph,{colors:['#953e3c','#542d38','#bc7658'],walk:o.walk,pennant:true})}
// Both views use the same cheek, amber eye, and swept, chipped horns.
const DRAGON={
 neck:new Path2D('M31 -37 C92 -70 154 -41 204 24 C254 90 307 192 360 269 C423 363 483 527 524 868 L170 870 C187 714 169 571 147 448 C125 323 91 236 82 146 C74 89 58 59 35 45 Z'),
 throat:new Path2D('M26 10 C64 12 103 49 116 111 C132 221 163 290 184 410 C209 532 236 714 215 860 L142 860 C161 682 128 526 113 432 C93 308 63 225 59 148 C57 89 45 65 19 40 Z'),
 horn:new Path2D('M17 -49 C37 -70 47 -96 87 -113 C109 -122 124 -122 147 -128 C123 -115 103 -96 95 -83 L84 -86 L88 -75 C77 -62 70 -47 66 -37 Z'),
 skull:new Path2D('M75 -31 C68 2 51 27 24 31 C1 35 -18 21 -34 14 C-67 17 -108 10 -130 5 C-149 3 -168 2 -178 -5 C-183 -10 -178 -20 -171 -25 C-158 -35 -142 -31 -119 -35 C-81 -39 -66 -53 -46 -55 C-19 -82 12 -77 36 -63 C63 -63 72 -50 75 -31 Z'),
 jaw:new Path2D('M14 -15 C1 -9 -19 -1 -43 1 C-81 5 -133 -2 -173 -9 C-174 -1 -165 6 -154 9 C-113 23 -54 35 -20 29 C2 26 19 15 20 1 Z'),
 body:new Path2D('M-105 0 C-86 -9 -70 -19 -45 -23 C-15 -28 17 -32 42 -27 C67 -23 75 -38 85 -51 C94 -62 112 -65 125 -55 L132 -42 C115 -39 110 -29 101 -18 C76 18 49 33 11 37 C-39 43 -76 21 -105 11 Z'),
 trim:new Path2D('M-77 12 C-39 21 -2 28 29 18 C54 10 73 -2 85 -18 C98 -35 111 -44 125 -44 C109 -31 109 -23 101 -13 C72 22 48 33 21 36 C-14 42 -48 31 -77 19 Z')
};
const dragonGradient=(x0,y0,x1,y1,stops)=>{
 const paint=g.createLinearGradient(x0,y0,x1,y1);
 for(const [p,c] of stops)paint.addColorStop(p,c);
 return paint;
};
const dragonFill=(path,paint)=>{g.fillStyle=paint;g.fill(path)};
const dragonTexture=(path,x,y,w,h,a)=>{
 g.save();g.clip(path);brush(x,y,w,h,a);g.restore();
};
const dragonRim=(path,color,width)=>{
 g.strokeStyle=color;g.lineWidth=width;g.lineCap='round';g.stroke(path);
};
function dragonScales(path,x,y,rows,columns,size,seed){
 g.save();g.clip(path);g.beginPath();
 for(let row=0;row<rows;row++)for(let col=0;col<columns;col++){
   const n=seed+row*67+col*11;
   if(R(n)<.21)continue;
   const px=x+(col+(row%2)*.48)*size*1.48+(R(n+7)-.5)*size*.3;
   const py=y+row*size*.94+(R(n+9)-.5)*size*.42;
   const r=size*(.52+R(n+5)*.38);
   g.moveTo(px-r,py);g.quadraticCurveTo(px-r*.14,py+r*.94,px+r,py+r*.12);
 }
 g.strokeStyle='rgba(34,18,25,.41)';g.lineWidth=size*.13;g.stroke();g.restore();
}
function dragonFace(t,eye,jaw,fire,detailed){
 const horn=dragonGradient(52,-126,49,-44,[[0,'#d0a284'],[.24,'#97624f'],[.57,'#543137'],[1,'#2d1c25']]);
 at(35,-17,.84,.67,()=>dragonFill(DRAGON.horn,'#35212b'));
 dragonFill(DRAGON.horn,horn);
 dragonRim(new Path2D('M27 -56 C64 -96 81 -105 128 -121'), '#b77c5b',2.1);

 // The jaw, inner cheek and teeth move around a joint covered by the cheek plate.
 if(jaw>.08){
   const drop=jaw*73;
   const cheek=new Path2D(`M22 8 Q-16 9 -83 8 Q-56 ${13+drop*.32} -94 ${12+drop*.87}
      C-59 ${18+drop*.75} -15 ${16+drop*.62} 29 ${14+drop*.42} Z`);
   dragonFill(cheek,dragonGradient(-25,4,-39,drop,[[0,'#3b202a'],[.68,'#502731'],[1,'#813a37']]));
 }
 g.save();g.translate(44,8);g.rotate(-.62*jaw);
 g.translate(-44,-8);
 const mandible=dragonGradient(-5,-8,-9,42,[[0,'#301820'],[.35,'#652b30'],[.73,'#9e4d39'],[1,'#4c2731']]);
 dragonFill(DRAGON.jaw,mandible);
 if(jaw>.08){
   const teeth=[[-151,-2,4,5],[-136,0,5,8],[-118,1,3,5],[-102,4,5,10],[-79,6,4,9],[-55,5,4,6],[-35,4,6,11]];
   for(const [x,y,w,h] of teeth)dragonFill(new Path2D(`M${x-w} ${y+2} Q${x-w} ${y-2} ${x+1} ${y-h} Q${x+w} ${y-2} ${x+w} ${y+3}Z`),'#c5a68a');
 }
 dragonRim(new Path2D('M-151 9 C-112 21 -63 28 -34 26'),'rgba(227,132,81,.37)',2);
 g.restore();
 if(fire)glow(EMBER,-126,14,126,70,fire*.55);

 const head=dragonGradient(-56,-73,-38,46,[[0,'#c47454'],[.23,'#984332'],[.45,'#783135'],[.68,'#522534'],[1,'#341e2a']]);
 dragonFill(DRAGON.skull,head);
 dragonFill(new Path2D('M-175 -16 C-159 -33 -138 -28 -111 -34 C-80 -41 -63 -59 -37 -58 C-17 -68 2 -67 20 -60 C-10 -59 -29 -52 -44 -40 C-77 -28 -123 -26 -149 -20 Z'),'rgba(231,148,91,.28)');
 dragonFill(new Path2D('M8 -27 C24 -44 45 -43 62 -29 C65 -3 45 22 20 25 C-4 22 -22 6 -29 -5 C-15 -3 -3 -13 8 -27 Z'),dragonGradient(17,-42,33,31,[[0,'#a45340'],[.45,'#713137'],[.83,'#572833'],[1,'#341e2a']]));
 if(detailed){
   dragonScales(DRAGON.skull,-123,-19,4,11,10,55);
   dragonTexture(DRAGON.skull,-179,-73,255,108,.35);
   dragonRim(new Path2D('M-93 -23 Q-78 -25 -69 -31 M1 -45 Q17 -51 34 -45 M17 8 Q36 8 52 -5'),'rgba(223,132,87,.31)',2);
 }
 dragonRim(new Path2D('M-171 -3 C-132 4 -83 11 -42 9 Q-28 9 -20 15'),'#36202a',2);
 if(jaw>.08){
   for(const [x,y,w,h] of [[-160,1,4,7],[-143,4,7,16],[-119,7,4,10],[-98,8,5,12],[-78,10,3,7],[-56,11,6,17],[-33,12,3,7]]){
     dragonFill(new Path2D(`M${x-w} ${y-2} Q${x-1} ${y-5} ${x+w} ${y} Q${x+2} ${y+h*.66} ${x-5} ${y+h} Q${x-1} ${y+5} ${x-w} ${y-2}Z`),x%2?'#e0c0a0':'#b8967e');
   }
 }
 oval(-159,-17,7,3.7,'#331f28',-.33);
 if(detailed)dragonRim(new Path2D('M-161 -22 Q-156 -24 -151 -20'),'#ad6651',1.7);

 const phase=(t+1.3)%7.1,blink=Math.abs(phase-6.64);
 const opening=cl(eye)*(blink<.12?cl(blink/.12,.04,1):1);
 at(-23,-37,1,1,()=>{
   g.rotate(-.13);
   if(opening<.42){
     const lid=new Path2D('M-24 -1 Q-8 -16 9 -12 Q19 -11 23 -5 Q16 4 3 6 Q-15 8 -24 -1Z');
     dragonFill(lid,dragonGradient(-6,-13,5,8,[[0,'#a85b45'],[.43,'#8c4338'],[1,'#68313a']]));
     dragonRim(new Path2D('M-17 -5 Q-12 -2 -7 -7 M-3 -9 Q1 -6 5 -9 M9 -8 Q13 -5 16 -7'),'rgba(212,131,89,.42)',1.1);
   }else oval(0,0,23,11,'#46232a',-.14);
   if(opening>.025){
     glow(EMBER,-2,0,28,15,.36*opening);
     oval(-2,0,15.5,7.7*opening,'#b95f2b',-.13);
     oval(-3,0,12.5,5.9*opening,dragonGradient(-9,-6,7,7,[[0,'#e78d37'],[.62,'#ffcc6d'],[1,'#dc7131']]),-.13);
     oval(-4,0,2.6,6.2*opening,'#27161c',.13);
     if(opening>.35)disc(-7,-2.4*opening,1.35,'#ffe5b2');
   }
   if(opening>=.42){
     dragonRim(new Path2D('M-23 -1 Q-4 -15 18 -6'),'#45262d',4.4);
     dragonRim(new Path2D('M-19 -5 Q-1 -17 16 -10'),'rgba(213,127,83,.57)',2.25);
   }else dragonRim(new Path2D('M-20 1 Q-5 5 17 -1'),'rgba(59,29,36,.73)',1.8);
 });
}
function dragonBreath(t,fire,x,y,d){
 if(fire<=0)return;
 for(let i=0;i<18;i++){
   const q=(t*(1.35+R(i)*.22)+i/18)%1;
   glow(q<.24?WHITE:q<.58?LAMP:EMBER,x+d*(q*328),y+q*54+(R(i+60)-.5)*112*q,
     19+q*92,15+q*74,fire*(1-q)*(.53+R(i+23)*.43));
 }
}
function paintedDragonHead(x,y,s,t,d,eye,jaw,fire){
 const pose=fire>.02||jaw>.29?'head-open':eye<.14?'head-asleep':'head-awake';
 const image=cutoutImage(`dragon/${pose}`);
 if(!image)return false;
 at(x,y+Math.sin(t*1.1)*4,s*d,s,()=>{
   const width=343,top=-163,naturalHeight=width*image.height/image.width;
   const split=Math.round(image.height*.48),chest=naturalHeight*split/image.height;
   const depth=Math.max(naturalHeight-chest,(733-y)/Math.abs(s)-top-chest);
   // Only extend the neck below the jaw when Vharis rises out of frame.
   g.drawImage(image,0,0,image.width,split,-175,top,width,chest);
   g.drawImage(image,0,split-1,image.width,image.height-split+1,-175,top+chest-1,width,depth+1);
   if(fire){glow(EMBER,-124,19,83,65,fire*.6);dragonBreath(t,fire,-154,15,-1);}
 });
 return true;
}
function dragonHead(x,y,s,t,o={}){
 const direction=o.d||1,jaw=cl(o.jaw||0),eye=o.eye??1,fire=cl(o.fire||0);
 if(paintedDragonHead(x,y,s,t,direction,eye,jaw,fire))return;
 const breath=Math.sin(t*1.1)*4,detailed=Math.abs(s)*S>.42;
 at(x,y+breath,s*direction,s,()=>{
   // Sweep the spines along the neck contour so their roots remain within the silhouette.
   const ridge=[[89,-44,27],[135,-38,32],[177,-5,33],[212,36,37],[243,82,36],[276,137,37],[308,190,31],[341,243,26],[374,294,23]];
   for(const [px,py,h] of ridge){
     const spine=new Path2D(`M${px-17} ${py+14} Q${px+2} ${py-2} ${px+17} ${py-h} Q${px+31} ${py-9} ${px+35} ${py+37}Z`);
     dragonFill(spine,dragonGradient(px-10,py+h,px+21,py-h,[[0,'#37212b'],[.61,'#683539'],[1,'#a3614d']]));
   }
   dragonFill(DRAGON.neck,dragonGradient(71,117,285,222,[[0,'#602936'],[.24,'#864033'],[.53,'#73333b'],[.84,'#462633'],[1,'#322330']]));
   dragonFill(DRAGON.throat,dragonGradient(57,148,180,303,[[0,'#ab5d43'],[.28,'#8b4e41'],[.66,'#61323a'],[1,'#472831']]));
   g.save();g.clip(DRAGON.throat);
   for(let i=0;i<16;i++){
     const y=48+i*17+i*i*.94,x0=39+(y*.245);
     const ridge=new Path2D(`M${x0-35} ${y+5} Q${x0+15} ${y-12} ${x0+71} ${y-6}`);
     dragonRim(ridge,'rgba(48,26,32,.57)',3);
   }
   g.restore();
   if(detailed){
     dragonScales(DRAGON.neck,106,70,11,8,19,219);
     dragonTexture(DRAGON.neck,55,-72,382,760,.25);
     dragonRim(new Path2D('M80 50 C105 95 103 158 128 234 C149 298 158 348 169 391'),'rgba(225,124,78,.25)',3);
   }
   if(fire)glow(EMBER,48,79,178,194,fire*.35);
   dragonFace(t,eye,jaw,fire,detailed);
   dragonBreath(t,fire,-171,0,-1);
 });
}

// The wings flex from their shoulders. Their spars and each membrane use the same
// control points, so the trailing edge and the finger bones stay joined as they flap.
function dragonWing(beat,far,detail){
 const height=20+beat*124,reach=72+beat*18,rootX=22,rootY=-17;
 const membrane=new Path2D(`M${rootX} ${rootY} Q22 ${-height*.39-24} -17 ${-height-38}
 Q-42 ${-height-30} ${-reach} ${-height*.71-31} Q${-reach+5} ${-height*.52-22} ${-reach-17} ${-height*.33-11}
 Q${-reach+4} ${-height*.36-6} ${-reach-15} ${-height*.12+5}
 Q${-reach+9} ${-height*.2+17} -35 ${3-height*.08} Q-12 -12 ${rootX} ${rootY}Z`);
 const color=dragonGradient(-18,-height-31,8,-10,far?[[0,'#895445'],[.48,'#643744'],[1,'#462633']]:[[0,'#cb7954'],[.32,'#a75c46'],[.71,'#793b43'],[1,'#4d2837']]);
 dragonFill(membrane,color);
 const bones=new Path2D(`M${rootX} ${rootY} Q22 ${-height*.39-24} -17 ${-height-38}
 M2 ${-height*.48-25} Q-28 ${-height*.7-23} ${-reach} ${-height*.71-31}
 M-5 ${-height*.39-16} Q-43 ${-height*.38-6} ${-reach-17} ${-height*.33-11}
 M-14 ${-height*.17-12} Q-46 ${-height*.16-2} ${-reach-15} ${-height*.12+5}`);
 g.save();g.clip(membrane);
 dragonRim(bones,far?'#56323a':'#70363a',far?2.1:3);
 if(detail)dragonTexture(membrane,-107,-163,143,257,.27);
 g.restore();
 dragonRim(new Path2D(`M${rootX} ${rootY} Q22 ${-height*.39-24} -17 ${-height-38}`),far?'#ab6e55':'#d18a62',1.75);
}
const FLIGHT_PAINT={
 'wing-up':[-229,-112,371],
 'wing-down':[-224,-70,372],
 'wing-glide':[-234,-58,412],
};
function dragonRider(t,stroke){
 const image=cutoutImage('dragon/rider');
 if(image){g.drawImage(image,-11,-65,67,61);return;}
 const cloak=new Path2D(`M25 -51 Q7 ${-50+stroke*3} -26 ${-43+stroke*8} Q-8 ${-36+stroke*4} 13 -30 L24 -33Z`);
 dragonFill(cloak,'#973b40');
 dragonFill(new Path2D('M20 -47 Q28 -53 34 -45 L39 -33 L31 -26 L21 -30 L18 -39Z'),'#ad4442');
 line([[32,-43],[39,-36],[48,-35]],'#b75b4c',4);
 line([[29,-30],[36,-25],[28,-20]],'#552733',5);
 oval(30,-54,5.9,6.7,'#d5a283',.08);
 dragonFill(new Path2D('M24 -55 Q23 -63 29 -62 L32 -64 L35 -60 L37 -56 Q31 -59 27 -55Z'),'#37232a');
}
function paintedDragonFlight(x,y,s,t,f,rider){
 const stroke=Math.sin(t*2.6),pose=stroke>.47?'wing-up':stroke<-.47?'wing-down':'wing-glide';
 const preferred=cutoutImage(`dragon/${pose}`),glide=cutoutImage('dragon/wing-glide');
 const image=preferred||glide;
 if(!image)return false;
 const [left,top,width]=FLIGHT_PAINT[preferred?pose:'wing-glide'];
 at(x,y+Math.sin(t*2.6-.8)*8*Math.abs(s),s,Math.abs(s),()=>{
   g.rotate(.038*stroke);
   g.drawImage(image,left,top,width,width*image.height/image.width);
   if(rider)dragonRider(t,stroke);
   if(f)dragonBreath(t,f,142,-45,1);
 });
 return true;
}
function dragonHatchling(x,y,s,t){
 const image=cutoutImage('dragon/hatchling');
 if(!image){dragonFly(x,y,s,t);return;}
 const w=265*Math.abs(s),h=w*image.height/image.width;
 glow(DARK,x,y,30,7,.42);
 at(x,y+Math.sin(t*5)*1.5,s<0?-1:1,1,()=>g.drawImage(image,-w*.53,-h,w,h));
}
function dragonFly(x,y,s,t,f=0,rider=0){
 if(paintedDragonFlight(x,y,s,t,f,rider))return;
 const scale=Math.abs(s),stroke=Math.sin(t*2.6),bob=Math.sin(t*2.6-.8)*8;
 const detail=scale*S>.42,tail=Math.sin(t*2.6-1.14)*12;
 at(x,y+bob*scale,s,scale,()=>{
   at(-13,-10,1.05,.91,()=>dragonWing(Math.sin(t*2.6+.61),true,detail));
   const curve=new Path2D(`M-42 -17 C-92 -11 -128 ${11+tail*.62} -170 ${4+tail} Q-190 ${tail-2} -213 ${tail-16} Q-207 ${tail-3} -199 ${tail+1} Q-207 ${tail+6} -218 ${tail+9} Q-194 ${tail+14} -174 ${tail+12} C-122 ${tail*.65+33} -95 16 -54 19 Z`);
   dragonFill(curve,dragonGradient(-92,-12,-89,29,[[0,'#a45541'],[.4,'#743441'],[1,'#4d2837']]));
   const leg=new Path2D('M-26 18 Q-9 12 10 22 Q12 34 -4 37 L-19 40 L-32 41 L-29 36 L-47 36 Q-44 27 -29 28Z');
   at(31,-8,.78,.89,()=>dragonFill(leg,'#482735'));
   dragonFill(DRAGON.body,dragonGradient(8,-31,11,38,[[0,'#a95340'],[.27,'#8b433b'],[.55,'#71333b'],[1,'#412532']]));
   dragonFill(DRAGON.trim,dragonGradient(9,6,25,39,[[0,'#af6549'],[.56,'#a65641'],[1,'#653241']]));
   for(const [px,py,h] of [[-71,-13,10],[-52,-20,11],[-31,-25,12],[-8,-29,12],[14,-29,11],[75,-37,10],[86,-50,9]]){
     dragonFill(new Path2D(`M${px-6} ${py+4} Q${px} ${py-1} ${px-3} ${py-h} Q${px+9} ${py-5} ${px+11} ${py+6}Z`),'#69313a');
   }
   if(detail){dragonScales(DRAGON.body,-82,-13,4,15,9,390);dragonTexture(DRAGON.body,-105,-62,231,106,.27);}
   dragonFill(leg,dragonGradient(-14,16,-17,46,[[0,'#8e493d'],[.62,'#65313a'],[1,'#412631']]));
   dragonRim(new Path2D('M-42 36 Q-29 32 -16 33'),'rgba(226,146,104,.45)',1.5);

   dragonWing(stroke,false,detail);
   if(rider)dragonRider(t,stroke);
   at(128,-49,-.21,.21,()=>dragonFace(t,1,f>.05?.64:.025,f,false));
   if(f)dragonBreath(t,f,163,-48,1);
 });
}

SCENES.peak=(t,a)=>{const u=a.up||0;
 const span=Math.max(hw+5,660);
 box(-hw-5,-900,hw*2+10,2600,'#324d6a');
 const painted=backdrop('peak',-span,-62,span*2,838);
 if(!painted){sky('#26415f','#6f93b0','#e8d8c8');clouds(t,'#ffffff',.4);poly([[-hw-9,700],[-hw-9,520],[-330,330],[-250,420],[-150,240],[-60,360],[40,130],[150,330],[230,220],[hw+9,470],[hw+9,700]],'#7e95ab');poly([[40,130],[-8,226],[26,208],[46,250],[72,204],[96,232]],'#ffffff');poly([[-150,240],[-190,312],[-154,296],[-126,320],[-110,294]],'#ffffff');poly([[230,220],[196,286],[228,270],[262,292]],'#ffffff');
 poly([[-hw-9,700],[-hw-9,660],[-200,600],[-60,560],[80,470],[190,420],[hw+9,400],[hw+9,1000],[-hw-9,1000]],'#e4edf0');poly([[-hw-9,700],[-hw-9,672],[-200,616],[-60,580],[90,494],[200,446],[hw+9,430],[hw+9,1000]],'#c3d2da');
 }
 const route=painted?[[126,521],[-148,646]]:[[100,478],[-150,650]];
 const entrance=painted?[201,505]:[178,428];
 at(...entrance,1,1,()=>{const face=g.createLinearGradient(-56,-98,78,11);
   face.addColorStop(0,'#a1acb1');face.addColorStop(.38,'#59646c');face.addColorStop(1,'#394751');
   poly([[-79,15],[-68,-36],[-51,-48],[-51,-79],[-19,-110],[19,-111],[44,-94],[64,-53],[84,-26],[90,14]],face);
   poly([[-68,-36],[-51,-48],[-51,-79],[-19,-110],[19,-111],[44,-94],[19,-99],[-15,-91],[-36,-66],[-45,-48]],'#bac0bf');
   poly([[-36,13],[-31,-37],[-24,-57],[3,-75],[29,-68],[45,-49],[52,13]],'#151721');
   poly([[-44,16],[-38,-46],[-29,-57],[-21,-57],[-31,-37],[-36,13]],'#394751');
   line([[19,-110],[21,-88],[41,-82],[51,-67]],'#3b4953',2);
   poly([[-79,15],[-58,7],[-40,12],[-25,17],[7,13],[53,12],[70,7],[90,14],[76,23],[-66,23]],'#d5dce0');
   glow(EMBER,8,1,70,42,.37+.13*Math.sin(t*1.2));
   for(let i=0;i<4;i++){const q=(t*.12+i/4)%1;glow(SMOKE,10+q*46,-55-q*130,14+q*27,15+q*34,.4*(1-q));}});
 for(const[x,y,k]of[[-150,604,0],[-20,566,1],[70,506,2],[-250,640,1],[-90,640,2],[120,560,0]])at(x,y,1,1,()=>{if(k===0){g.beginPath();g.moveTo(-18,0);g.lineTo(-16,-30);g.quadraticCurveTo(0,-44,16,-28);g.quadraticCurveTo(20,-10,12,-4);g.quadraticCurveTo(12,8,6,0);g.closePath();g.fillStyle='#6b5a5a';g.fill();disc(0,-20,5,'#c98a5a')}if(k===1){g.beginPath();g.arc(0,-6,11,3,6.4);g.closePath();g.fillStyle='#7d8494';g.fill();box(-13,-8,26,4,'#5a6070')}if(k===2){line([[-3,2],[10,-52]],'#5a4034',4);poly([[7,-50],[14,-70],[14,-49]],'#8b8f9c')}});
 const [[ex,ey],[sx,sy]]=route,HX=sx+(ex-sx)*u,HY=sy+(ey-sy)*u;
 oval(HX,HY+1,19-u*4,4,'rgba(54,62,70,.35)');
 hero(HX,HY,1.02-u*.2,{d:1,hood:1,lamp:1,walk:u>.02&&u<.98?1:0},t);for(let i=0;i<80;i++){const q=(t*(.1+R(i)*.1)+R(i+5))%1;disc((R(i+9)*2-1)*hw-q*120,q*720-20,1.3+R(i)*2,'#ffffff')}ground(690,'#120f17');const V=g.createLinearGradient(0,650,0,694);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,650,hw*2+10,46,V)};
SCENES.cave=(t,a)=>{const e=ez(a.eye||0),r=ez(a.rear||0),c=ez(a.close||0),b=a.burn||0,F=b>.01&&b<.995?.35+.65*(a._mv||0):0;box(-hw-5,-900,hw*2+10,2600,'#1a0c12');const G=g.createRadialGradient(60,430,20,60,430,560);G.addColorStop(0,mx('#7a3424','#e8703a',F));G.addColorStop(.6,mx('#381620','#8a3024',F));G.addColorStop(1,'#1a0c12');box(-hw-5,-300,hw*2+10,1000,G);
 const span=Math.max(hw+5,696),painted=backdrop('cave',-span,-73,span*2,812);
 if(!painted){
 for(let i=0;i<16;i++){const x=-hw+i*hw/8+R(i)*30,h=70+R(i+4)*190;poly([[x-26,-300],[x-20,40],[x,40+h],[x+20,40],[x+26,-300]],'#240f18')}
 poly([[-hw-9,700],[-hw-9,150],[-hw+90,330],[-hw+60,520],[-hw+130,660]],'#240f18');
 // the hoard
 for(let r2=0;r2<4;r2++){g.beginPath();g.moveTo(-hw-9,720);for(let x=-hw-9;x<hw+20;x+=20)g.lineTo(x,560+r2*30-Math.max(0,60-Math.abs(x-150)*.16)*(1-r2*.2)-14*Math.sin(x*.02+r2*2));g.lineTo(hw+9,720);g.closePath();g.fillStyle=['#8a5a24','#a87030','#c98a3a','#a06a2c'][r2];g.fill()}
 for(let i=0;i<150;i++){const x=(R(i)*2-1)*hw,y=570+R(i+50)*96;oval(x,y,7,3.4,['#ffd36b','#e8a83c','#fff0b0'][i%3]);if(i%17===0)glow(WHITE,x,y,16,16,.5+.5*Math.sin(t*2+i))}
 at(-190,600,1,1,()=>{poly([[-14,0],[-20,-34],[20,-34],[14,0]],'#ffd36b');box(-4,0,8,16,'#e8a83c');box(-14,14,28,5,'#ffd36b')});at(210,560,1.4,1.4,()=>poly([[-14,3],[-18,-14],[-8,-6],[0,-20],[8,-6],[18,-14],[14,3]],'#ffe08a'));
 }
 if(painted){
   const gold=g.createLinearGradient(0,537,0,692);
   gold.addColorStop(0,'rgba(209,133,44,0)');gold.addColorStop(.48,'rgba(152,89,37,.22)');gold.addColorStop(1,'rgba(52,23,21,.13)');
   box(-hw-5,537,hw*2+10,159,gold);
   for(let i=0;i<82;i++){
     const x=(R(i+15)*2-1)*hw,y=629+R(i+37)*52,sc=R(i+41);
     oval(x,y,1.8+4*sc,.7+1.25*sc,i%4?'#977038':'#d8ab5f',Math.sin(i)*.35);
     if(i%13===0)glow(LAMP,x,y,15,10,.21+.2*Math.sin(t*2+i));
   }
 }
 if(F)wash(12,411,hw*.9,449,[[0,'rgba(254,131,57,.51)'],[1,'rgba(211,66,24,0)']]);
 const X=96-c*20,Y=430-r*190+c*70;dragonHead(X,Y,1.12+c*.12,t,{eye:e,jaw:F?.9:r*.25,fire:F});
 if(e<.98)alpha(.62*(1-e),()=>box(-hw-5,-900,hw*2+10,2600,'#140810'));
 if(F){for(let i=0;i<9;i++){const x=[-250,-215,-182,-40,-14,20,-290,60,-330][i];fire(x,672+(i%2)*8,(1.1+R(i)*.9)*(.6+b*.8)*F,t+i)}}
 if(st.node==='dyn'&&st.c&&!st.d&&a.crown&&PATH==='d'){
   oval(61,668,42,8,'rgba(29,18,20,.53)');
   at(62,637,1,1,()=>{
     const shell=g.createLinearGradient(-27,-25,28,28);
     shell.addColorStop(0,'#b9aea1');shell.addColorStop(.48,'#807d7a');shell.addColorStop(1,'#524f56');
     oval(0,0,29,37,shell,.19);
     for(let i=0;i<21;i++)disc((R(i+4)-.5)*42,(R(i+17)-.5)*48,.6+R(i)*1.4,'rgba(54,49,61,.23)');
   });
 }
 hero(-112+(a.near?14:0),676,1.1,{d:1,cr:a.crown||0},t);if(F&&b>.68)glow(LAMP,-96,612,26,26,.9);
 embers(t,0,hw*1.4,680,460,.5+F*.5,EMBER);ground(692,'#120f17');const V=g.createLinearGradient(0,660,0,696);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,660,hw*2+10,38,V)};
SCENES.fly=(t,a)=>{const q=a.soar||0,n=cl((q-.5)*2);sky(mx('#3f7ea8','#0c1826',n),mx('#a8cfe0','#26364a',n),mx('#ffe0b0','#7a4a4a',n));
 const span=Math.max(hw+22,625);
 const painted=backdrop('flight-ground',-span+Math.sin(t*.35)*12,-55,span*2,765);
 if(painted){
   alpha(n*.78,()=>box(-hw-5,-55,hw*2+10,775,'#14243f'));
   stars(n,t);
 }else{
 stars(n,t);disc(150,120,34,mx('#fff3cf','#efe6cc',n));glow(WHITE,150,120,140,140,.5);
 wash(150,165,390,370,[[0,'rgba(251,226,178,.21)'],[1,'rgba(251,226,178,0)']]);
 for(let r=0;r<4;r++)ridge(475+r*29,24+r*9,.006+r*.001,r*.73,mx(['#a6bdaf','#90a59c','#768f83','#688278'][r],'#253745',n));
 // the island far below
 at(-20,560+Math.sin(t*.4)*4,1.5,.34,()=>{g.translate(0,-350);ISLEPATH();g.fillStyle=mx('#8aa86a','#1c2f30',n);g.fill();for(const k in SEEDS){const[x,y]=SEEDS[k];oval(x,y,46,46,mx(['#b9a860','#7a9a5c','#a8b878','#8a8a6a'][k.length%4],'#223a38',n));if(n>.3)glow(LAMP,x,y,30,60,.7*n)}});
 }
 for(let i=0;i<9;i++)alpha(n,()=>glow(LAMP,-80+R(i)*60,600+R(i+3)*16,14,10,.9));
 for(let i=0;i<12;i++){const sp=hw*2+500,v=60+R(i)*220,x=hw+250-((t*v+R(i+7)*sp)%sp),y=60+R(i+2)*600;alpha((painted ? .31 : 1)*(.25+.3*R(i+4)),()=>{oval(x,y,120+R(i)*120,9+R(i+1)*14,mx('#ffffff','#4a5a70',n));oval(x+50,y-10,70,10,mx('#ffffff','#4a5a70',n))})}
 const fall=q>.06&&q<.24?Math.sin((q-.06)/.18*3.14):0;g.save();g.translate(0,fall*150);g.translate(20,330);g.rotate(fall*.7);dragonFly(0,0,1.55,t*(fall>.3?.2:1),0,1);g.restore();ground(700,'#120f17');const V=g.createLinearGradient(0,620,0,704);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,620,hw*2+10,86,V)};
const floatIsle=(x,y,s,t,lit)=>at(x,y+Math.sin(t*.7+x)*6,s,s,()=>{poly([[-110,0],[110,0],[70,34],[44,40],[20,96],[-6,52],[-36,78],[-58,34]],'#3a4658');poly([[-110,0],[110,0],[104,8],[-100,8]],'#6b8a78');for(const[a,w,h]of[[-62,24,90],[-20,34,150],[28,26,110],[66,20,70]]){box(a-w/2,-h,w,h,'#54637c');box(a-w/2,-h,w*.26,h,'#8fa3c0');poly([[a-w/2-6,-h],[a,-h-w*1.5],[a+w/2+6,-h]],'#2c3a55');for(let i=0;i<h/30;i++){box(a-3,-h+12+i*28,7,11,'#ffe3a0');if(lit)glow(LAMP,a,-h+17+i*28,20,20,.6)}}});
SCENES.sea=(t,a)=>{const l=ez(a.land||0),span=Math.max(hw+5,765);sky('#0c1830','#24406b','#6f8fb0');
 const painted=backdrop('sea',-span,-71,span*2,792);
 if(!painted){stars(1,t);disc(-150,130,34,'#efe6cc');glow(WHITE,-150,130,140,140,.5);clouds(t,'#4a628a',.35);
 floatIsle(90,400,1.15,t,1);floatIsle(-190,330,.55,t+2,1);floatIsle(250,270,.5,t+4,1);floatIsle(-60,250,.34,t+5,1);if(hw>400){floatIsle(-430,380,.7,t+1,1);floatIsle(470,360,.65,t+3,1)}glow(AZURE,90,520,220,120,.35);
 for(let r=0;r<6;r++){g.beginPath();g.moveTo(-hw-9,1000);for(let x=-hw-9;x<hw+20;x+=16)g.lineTo(x,560+r*22+Math.sin(x*.02+t*(1.2-r*.1)+r*2)*(3+r));g.lineTo(hw+9,1000);g.closePath();g.fillStyle=mx('#2c4a72','#101c30',r/5);g.fill()}
 }else{
   for(let i=0;i<27;i++){
     const q=(t*.035+R(i+28))%1,x=(R(i)*2-1)*hw,y=564+q*122;
     line([[x,y],[x+14+q*38,y-1],[x+29+q*48,y+1]],'rgba(170,197,223,.15)',.6+q*2.1);
   }
 }
 for(let i=0;i<14;i++)alpha(l,()=>{
   const q=i/13,x=(painted?96:60)-q*(painted?158:122),y=(painted?424:440)+q*(painted?212:196);
   poly([[x-25,y],[x+23,y-1],[x+30,y+4],[x-28,y+5]],'#a9c4e0');
   line([[x-25,y],[x+23,y-1]],'#e8f4ff',1.4);glow(AZURE,x,y,38,15,.42);
 });
 at(-104,648+Math.sin(t*1.3)*4,1,1,()=>{g.rotate(Math.sin(t*1.1)*.03);if(!l||1)hero(0,-4,1,{d:1,hood:1,pose:'sit',arm:[[20,-62],[34,-58]]},t);poly([[-70,-20],[74,-24],[52,14],[-48,14]],'#5a3a34');poly([[-70,-20],[74,-24],[70,-17],[-66,-13]],'#c98a5a');const o=l>.5?0:Math.sin(t*1.8)*.35;g.save();g.translate(32,-22);g.rotate(.7+o);line([[-34,-20],[60,36]],'#c9a878',4);oval(64,38,14,5,'#c9a878',.6);g.restore()});ground(692,'#120f17')};
SCENES.isle=(t,a)=>{const o=ez(a.ajar||0);box(-hw-5,-900,hw*2+10,2600,'#b4c2e3');
 const span=Math.max(hw+5,615),painted=backdrop('isle',-span,-113,span*2,833);
 if(!painted){
 sky('#4f8ac0','#a8d4ea','#fff0d0');clouds(t,'#ffffff',.6);floatIsle(-220,330,.6,t,0);floatIsle(230,260,.45,t+3,0);floatIsle(20,220,.3,t+5,0);if(hw>400){floatIsle(-460,280,.5,t+2,0);floatIsle(480,380,.7,t+4,0)}
 for(const[x,h]of[[-hw+40,240],[hw-50,260],[-hw*.55,190],[hw*.6,200]]){if(Math.abs(x)<170)continue;box(x-24,632-h,48,h,'#cdd6e0');box(x-24,632-h,12,h,'#ffffff');poly([[x-34,632-h],[x,632-h-60],[x+34,632-h]],'#4a6a9a')}
 box(-hw-5,626,hw*2+10,80,'#c9cfd4');box(-hw-5,626,hw*2+10,5,'#f3f6f8');for(let x=-hw;x<hw;x+=70)line([[x,630],[x-26,690]],'#a3acb5',2);
 }
 oval(62,643,77,11,'rgba(86,69,72,.29)');
 at(60,640,1,1,()=>{
   glow(AZURE,0,-100,150,180,.3+.5*o);
   const frame=g.createLinearGradient(-60,0,65,0);
   frame.addColorStop(0,'#dddbcf');frame.addColorStop(.19,'#a1a5b3');frame.addColorStop(.58,'#64748d');frame.addColorStop(1,'#ded0bb');
   poly([[-66,4],[-64,-209],[-55,-228],[-38,-247],[-13,-257],[0,-268],[13,-257],[38,-247],[55,-228],[63,-208],[62,4]],frame);
   g.save();g.beginPath();g.moveTo(-43,0);g.lineTo(-43,-203);g.quadraticCurveTo(-44,-227,0,-247);g.quadraticCurveTo(44,-227,43,-203);g.lineTo(43,0);g.closePath();g.clip();
   box(-45,-249,91,253,o>.025?'#eff8f8':'#241a28');
   if(o>.025){
     wash(1,-134,74,158,[[0,'#fff9db'],[.65,'rgba(140,189,226,.62)'],[1,'rgba(96,148,196,0)']]);
     if(o>.54){
       poly([[-43,-41],[43,-52],[44,1],[-43,1]],'#a9bb8b');
       box(4,-99,36,42,'#ece3c7');poly([[1,-99],[22,-115],[43,-99]],'#778599');
       for(const x of[11,23,35])box(x,-91,3,18,'#a7bac9');
     }
   }
   const w=87*(1-o*.83),door=g.createLinearGradient(-43,0,-43+w,0);
   door.addColorStop(0,'#71493e');door.addColorStop(.46,'#9c654b');door.addColorStop(1,'#4a3030');
   box(-44,-245,w,248,door);
   for(let y=-191;y<-33;y+=96){
     box(-42+w*.16,y,w*.68,66,'#69433b');box(-42+w*.2,y+3,w*.57,59,'#8f5d46');
     if(w>18)line([[-39+w*.18,y+61],[-43+w*.72,y+61]],'#b07e57',1.3);
   }
   disc(-43+w*.86,-106,4.1,'#d8b473');
   brush(-44,-245,w,246,.63);g.restore();
   line([[-60,0],[-58,-210],[-49,-231],[-30,-247],[-11,-255],[0,-267]],'#e9e1cf',2.3);
   line([[0,-267],[33,-248],[49,-232],[59,-209],[58,0]],'#56687c',2);
   for(const [x,y] of [[-57,-47],[-57,-107],[-57,-167],[57,-47],[57,-107],[57,-167]])line([[x-4,y],[x+5,y-2]],'#5d6b80',1.5);
   poly([[-74,1],[66,1],[77,8],[-82,8]],'#7e7f8f');
 });
 box(150,626,40,6,'#8a6a4a');line([[156,630],[154,660]],'#8a6a4a',5);line([[184,630],[186,660]],'#8a6a4a',5);person(168,662,1.12,{...LOOKS.vell,d:-1,pose:'sit',sprite:'vell-seated',arm:[[16,-72],[24,-82]],held(){oval(26,-86,5,6.5,'#fff6e8');box(20,-80,12,5,'#c9d4e0')}},t);
 hero(-120,672,1.12,{d:1,hood:0},t);ground(690,'#120f17');const V=g.createLinearGradient(0,660,0,694);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,660,hw*2+10,36,V)};
SCENES.trial=(t,a)=>{const q=a.through||0,z=q>.22&&q<.85;SCENES.gate(t*(q>0?.35:1),{gate:.05+.6*cl(q*1.6),crowd:1,run:q>0?.15:1,smoke:1,family:1,shield:q>.2?1:0,nohero:1,curtain:0,night:0,school:1});glow(WHITE,110,560,120,170,.5+.5*q);
 alpha(.16,()=>box(-hw-5,-900,hw*2+10,1590,'#a9d4ff'));for(const s of[-1,1])glow(AZURE,s*hw,300,hw*.6,520,.55);hero(-218+q*320,678,1.08,{d:1,walk:a._mv||0},t);if(q>.93)alpha((q-.93)*14,()=>box(-hw-5,-900,hw*2+10,1590,'#ffffff'));grass('#6b7a5a',t,686);ground(686,'#120f17')};
SCENES.study=(t,a)=>{const l=ez(a.learn||0),c=a.crown||0;box(-hw-5,-900,hw*2+10,2600,'#1a2238');const G=g.createRadialGradient(40,420,20,40,420,560);G.addColorStop(0,'#4a5f8a');G.addColorStop(1,'#1a2238');box(-hw-5,-300,hw*2+10,1000,G);
 const span=Math.max(hw+5,675),painted=backdrop('study',-span,-77,span*2,770);
 if(!painted){
 for(let x=-hw-20,i=0;x<hw+20;x+=128,i++){if(Math.abs(x+64)<90)continue;box(x,60,116,580,'#2c2636');for(let r=0;r<8;r++){box(x+6,130+r*66,104,5,'#54404a');for(let b=0;b<10;b++){const h=36+R(i*31+r*7+b)*16;box(x+8+b*10,130+r*66-h,8.5,h,['#8c4a44','#4a6a8c','#a8814a','#5a7a5c','#6b4a72'][Math.floor(R(i+r*3+b*5)*5)])}}}
 g.beginPath();g.moveTo(-76,470);g.lineTo(-76,190);g.quadraticCurveTo(0,60,76,190);g.lineTo(76,470);g.closePath();g.fillStyle=mx('#a8d4ea','#16284a',l);g.fill();g.save();g.clip();if(l>.2)for(let i=0;i<30;i++)alpha(l,()=>disc((R(i)-.5)*150,110+R(i+4)*340,1.4,'#ffffff'));floatIsle(20,420,.4,t,l>.5);g.restore();box(-3,96,6,374,'#2c2636');box(-76,300,152,6,'#2c2636');box(-88,468,176,10,'#54404a');
 ground(640,'#2a2436');box(-hw-5,640,hw*2+10,4,'#54607c');
 }else{
   alpha(l*.36,()=>box(-hw-5,-120,hw*2+10,850,'#192742'));
   wash(22,472,359,460,[[0,'rgba(169,204,234,.26)'],[1,'rgba(169,204,234,0)']]);
   oval(93,655,105,12,'rgba(28,22,30,.32)');
 }
 who2('wiz2',28,650,1.04,-1,t+1);who2('vell',98,652,1.12,-1,t);who2('wiz3',170,650,1.06,-1,t+2);box(0,596,210,10,'#7a5340');box(0,596,210,3,'#d9a070');box(14,606,9,56,'#54362e');box(188,606,9,56,'#54362e');box(30,580,26,16,'#e9dcc4');box(120,584,12,12,'#8fb0d0');at(156,590,1,1,()=>{g.rotate(.9);box(-5,-10,10,12,'#e9dcc4')});
 if(l<.06)oval(170,593,15,2.5,'#95644d',.08);
 for(let i=0;i<9;i++){const X=-190+i*46,Y=560-l*(170+R(i)*170)+Math.sin(t*1.2+i)*8*l;if(l<.03)continue;alpha(l,()=>{at(X,Y,1,1,()=>{g.rotate(Math.sin(t*.8+i)*.3);if(i%3===0){box(-4,-14,8,22,'#efe3cc');poly([[-3,-15],[0,-28+Math.sin(t*9+i)*2],[3,-15]],'#ffd98a');glow(LAMP,0,-20,34,34,.8)}else if(i%3===1){poly([[-18,-6],[0,-1],[18,-6],[18,8],[0,13],[-18,8]],'#e9dcc4');line([[0,-1],[0,13]],'#8c4a44',2)}else{box(-12,-4,24,5,'#7a5340');for(const q of[-10,10])line([[q,0],[q,18]],'#7a5340',3);line([[-12,-4],[-12,-30]],'#7a5340',4)}});glow(AZURE,X,Y,40,40,.3)})}
 hero(-118,674,1.14,{d:1,cr:c,arm:l>.5&&c<.1?[[20,-84],[30,-98]]:null},t);if(l)glow(AZURE,-84,570,70,70,.6*l);drift(AZURE,t,.07*l,560,5);ground(690,'#120f17');const V=g.createLinearGradient(0,660,0,694);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,660,hw*2+10,36,V)};

Object.assign(CAM,{bed:[1.6,220],tower:[1.25,260],peak:[1.2,300],isle:[1.25,260],study:[1.3,250],cave:[1.12,330]});
for(const n of['bed','tower','peak','isle','study','cave']){const f=SCENES[n],[m,w]=CAM[n];SCENES[n]=(t,a)=>{const z=Math.max(1,Math.min(m,hw/w));g.save();g.translate(0,676*(1-z));g.scale(z,z);f(t,a);g.restore();if(z>1)ground(690,'#120f17')}}
