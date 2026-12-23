// All the pictures. Each scene is SCENES[name](t, a): t is seconds, a holds the scene's changing values (0 to 1).
// Scene space: x=0 is the middle, the ground is near y=650, text starts below y=684. Phones see about x -220..220.
let g,hw=600,S=1;
const TAU=7, cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), ez=x=>{x=cl(x);return x*x*(3-2*x)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), HC={};
const mx=(a,b,k)=>{const p=HC[a]||(HC[a]=hex(a)),q=HC[b]||(HC[b]=hex(b));k=cl(k);return`rgb(${p.map((v,i)=>Math.round(v+(q[i]-v)*k)).join()})`};
const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const poly=(p,c)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=c;g.fill()};
const disc=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.fill()};
const oval=(x,y,a,b,c,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fillStyle=c;g.fill()};
const line=(p,c,w,cap='round')=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap;g.lineJoin='round';g.stroke()};
const at=(x,y,sx,sy,f)=>{g.save();g.translate(x,y);g.scale(sx,sy);f();g.restore()};
const alpha=(a,f)=>{if(a<.004)return;g.save();g.globalAlpha=cl(a);f();g.restore()};
function sprite(r,q,b){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),G=x.createRadialGradient(64,64,0,64,64,64);[[0,1],[.25,.55],[.55,.18],[1,0]].forEach(([o,a])=>G.addColorStop(o,`rgba(${r},${q},${b},${a})`));x.fillStyle=G;x.fillRect(0,0,128,128);return c}
const SMOKE=sprite(53,43,49);
const LAMP=sprite(255,190,105),JADE=sprite(120,245,190),WHITE=sprite(255,244,220),DARK=sprite(8,6,12),HAZE=sprite(255,190,150),MIST=sprite(120,190,165),EMBER=sprite(255,110,50),AZURE=sprite(130,205,255);
// each path has its own light: n necromancer, d dragon, s sorcerer. game.js sets PATH
let PATH='n';
const LOOK={n:{glow:JADE,lit:'#59b98f',eye:'#b9ffdc',sky:['#123430','#2c6a58'],water:'#2f7564',ground:'#12241f',mist:MIST},d:{glow:EMBER,lit:'#ff8a4a',eye:'#ffd98a',sky:['#3a1418','#a8442a'],water:'#7a3428',ground:'#2c1614',mist:HAZE},s:{glow:AZURE,lit:'#8fc4e8',eye:'#d8f0ff',sky:['#142a48','#3f74a0'],water:'#3f6f94',ground:'#18222f',mist:AZURE}};
const look=()=>LOOK[PATH];
const glow=(s,x,y,a,b,k)=>{if(k<.005)return;const o=g.globalAlpha;g.globalAlpha=o*cl(k);g.drawImage(s,x-a,y-b,a*2,b*2);g.globalAlpha=o};
const sky=(a,b,c)=>{const G=g.createLinearGradient(0,-40,0,620);G.addColorStop(0,a);G.addColorStop(.55,b);G.addColorStop(1,c);box(-hw-5,-900,hw*2+10,2600,G)};
const R=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
const ridge=(b,h,f,p,c)=>{g.beginPath();g.moveTo(-hw-60,1100);for(let x=-hw-60;x<=hw+74;x+=14)g.lineTo(x,b-h*(.55*Math.sin(x*f+p)+.3*Math.sin(x*f*2.7+p*2)+.15*Math.sin(x*f*7.1+p*3)));g.lineTo(hw+80,1100);g.closePath();g.fillStyle=c;g.fill()};
const stars=(k,t)=>{for(let i=0;i<80;i++)alpha(k*(.5+.5*Math.sin(t*1.3+i)),()=>disc((R(i)*2-1)*hw,R(i+99)*330-20,.7+R(i+7)*1.3,'#fff6e2'))};
const clouds=(t,color,opacity)=>alpha(opacity,()=>{
  for(let i=0;i<8;i++){
    const width=105+R(i+40)*158, span=hw*2+width*2;
    const x=((R(i+30)*span+t*(3+R(i+4)*5))%span)-hw-width;
    const y=72+i*51+R(i+73)*21,height=7+R(i+12)*19;
    const mist=g.createLinearGradient(0,y-height*1.25,0,y+height*1.15);
    mist.addColorStop(0,'transparent');mist.addColorStop(.44,color);
    mist.addColorStop(.72,color);mist.addColorStop(1,'transparent');
    g.beginPath();g.moveTo(x-width,y+height*.45);
    g.bezierCurveTo(x-width*.7,y+height*.05,x-width*.73,y-height*.76,x-width*.37,y-height*.61);
    g.bezierCurveTo(x-width*.13,y-height*.87,x+width*.21,y-height*.48,x+width*.4,y-height*.64);
    g.bezierCurveTo(x+width*.64,y-height*.21,x+width*.72,y+height*.08,x+width,y+height*.32);
    g.bezierCurveTo(x+width*.53,y+height*.62,x-width*.35,y+height*.95,x-width,y+height*.45);
    g.fillStyle=mist;g.fill();
  }
});
const drift=(s,t,k,y=590,n=6)=>{for(let i=0;i<n;i++){const w=190+R(i)*160,sp=hw*2+w*2;glow(s,((R(i+50)*sp+t*(6+R(i)*8))%sp)-hw-w,y+R(i+3)*70,w,44,k)}};
const grass=(c,t,y=676)=>{g.beginPath();for(let x=-hw-10,i=0;x<hw+10;x+=6+R(i)*8,i++){const h=10+R(i+5)*22,s=Math.sin(t*1.5+x*.02)*4;g.moveTo(x,y);g.quadraticCurveTo(x+(R(i+2)-.5)*4,y-8-h*.6,x+(R(i+2)-.5)*12+s,y-h)}g.strokeStyle=c;g.lineWidth=2.4;g.stroke()};
const ground=(y,c)=>box(-hw-5,y,hw*2+10,3000,c);
const embers=(t,x0,w,y,h,k,s=LAMP)=>{for(let i=0;i<26;i++){const q=(t*(.07+R(i)*.08)+R(i+8))%1;glow(s,x0+(R(i+20)-.5)*w+Math.sin(q*8+i)*12,y-q*h,4,4,Math.sin(q*3.14)*k)}};

// Reusable brush grain. Cache the tile once and clip it to the surface being painted.
const backdrops=new Map();
const backdrop=(name,x,y,w,h)=>{
  let img=backdrops.get(name);
  if(!img){
    img=new Image();backdrops.set(name,img);img.src=`assets/${name}.webp`;
  }
  if(!img.complete||!img.naturalWidth) return false;
  g.drawImage(img,x,y,w,h);
  return true;
};
const artCutouts=new Map();
function cutoutImage(file){
  if(typeof Image==='undefined')return null;
  let image=artCutouts.get(file);
  if(!image){
    image=new Image();artCutouts.set(file,image);image.src=`assets/${file}.webp`;
  }
  return image.complete&&image.naturalWidth?image:null;
}
function propCutout(name,x,y,w,h){
  const image=cutoutImage(`props/${name}`);
  if(!image)return false;
  g.drawImage(image,x,y,w,h);
  return true;
}
const gatePatterns=new Map();
function gateTexture(name,width,height){
  const key=`${name}/${width}/${height}`;
  if(gatePatterns.has(key))return gatePatterns.get(key);
  const image=cutoutImage(name);
  if(!image)return null;
  const pattern=g.createPattern(image,'repeat');
  pattern.setTransform(new DOMMatrix().scale(width/image.width,height/image.height));
  gatePatterns.set(key,pattern);
  return pattern;
}

function paintedCrown(x,y,s,c,softFace=false){
  if(c<=.02)return;
  const crown=cutoutImage(`props/crown-${PATH}`);
  const top=y-(1-ez(c))*60;
  if(crown){
    const width=(PATH==='s'?22:27)*s,height=width*crown.height/crown.width;
    at(x,top,1,1,()=>{g.rotate(-.09);g.drawImage(crown,-width*.5,-height,width,height);});
  }else at(x,top,-1,1,()=>crownAt(0,0,.66*s));
  if(softFace){
    glow(JADE,x,top-10*s,17*s,11*s,.39*c);
    glow(JADE,x-7*s,y+2*s,6*s,4*s,.13*c);
  }else{
    glow(look().glow,x,top-7,19*s,14*s,.38*c);
    glow(look().glow,x-3,y+7,10*s,8*s,.25*c);
  }
}
function standingCrown(height){
  return c=>at(2,-height+6,-1,1,()=>paintedCrown(0,0,.88,c));
}
function visorLight(x,y,glowColor=JADE){
  return ({eyes,color},t,ph)=>{
    const strength=eyes*(.88+.12*Math.sin(t*2+ph*9));
    alpha(strength,()=>oval(x,y,1.7,.72,color||'#c9ffe4',.18));
    glow(glowColor,x,y,10,7,.72*strength);
  };
}

// Foot origins and effect anchors are measured on the cropped source paintings.
const PEOPLE_PAINT={
  mother:{facing:1,rect:[-28.8,-120.5,73.5,120.9],feet:16},
  boy:{facing:1,rect:[-20.1,-111.4,53.9,111.9],feet:15},
  father:{facing:-1,rect:[-38.1,-141.4,75.4,141.9],feet:1},
  'corin-boy':{facing:1,height:130,layer:standingCrown(130)},
  'corin-youth':{facing:1,height:138,layer:standingCrown(138)},
  'corin-adult':{facing:1,height:145,layer:standingCrown(145)},
  'corin-boy-lantern':{facing:1,rect:[-43,-129,77,129],layer:lanternLight(26,-64)},
  'corin-lantern':{facing:1,rect:[-54,-143,96.9,143],layer:lanternLight(36,-68)},
  'corin-toast':{facing:1,height:145,layer:standingCrown(145)},
  'corin-youth-toast':{facing:1,height:138,layer:standingCrown(138)},
  'corin-court':{facing:1,rect:[-29,-121,78.7,121],feet:21,layer:c=>paintedCrown(-2,-114,.9,c)},
  'corin-youth-court':{facing:1,rect:[-26,-117,71.5,117],feet:18,layer:c=>paintedCrown(1,-110,.88,c)},
  'corin-kneel':{facing:1,rect:[-54,-104,104.9,104],feet:4,layer:standingCrown(104)},
  'corin-sickbed':{facing:1,rect:[-43,-105,88.1,105],feet:14,layer:standingCrown(105)},
  'corin-youth-sickbed':{facing:1,rect:[-43,-104,93.9,104],feet:7,layer:c=>paintedCrown(8,-98,.88,c)},
  'corin-market':{facing:1,rect:[-39,-143,75.5,143],layer:lanternLight(30,-68)},
  vell:{facing:-1,height:143},
  'vell-seated':{facing:-1,height:117},
  maren:{facing:1,height:131},
  hanne:{facing:1,height:130},
  mirelle:{facing:1,height:133},
  odile:{facing:1,height:128},
  sorrel:{facing:1,height:126},
  runa:{facing:1,height:125},
  linnea:{facing:1,height:132},
  nan:{facing:1,height:122},
  bram:{facing:1,height:139},
  perrin:{facing:1,height:133},
  edric:{facing:1,height:135},
  wick:{facing:1,height:123},
  'child-girl':{facing:1,height:114},
  'child-boy':{facing:1,height:108},
  hob:{facing:1,height:128},dorrit:{facing:1,height:132},dace:{facing:1,height:142},flint:{facing:1,height:132},
  sparrow:{facing:1,height:129},anders:{facing:1,height:133},pell3:{facing:1,height:133},hessa:{facing:1,height:122},
  nine:{facing:1,height:136},crane:{facing:1,height:142},quill:{facing:1,height:148},lucan:{facing:1,height:127},
  torva:{facing:1,height:133},ysmay:{facing:1,height:136},lucien:{facing:1,height:142},
  'town-seller':{facing:1,height:129},'town-elder':{facing:1,height:137},
  'town-basket':{facing:1,height:132},'town-worker':{facing:1,height:141},
  'feast-host':{facing:1,height:115},'feast-guest':{facing:1,height:113},
  farmer:{facing:1,height:134},'farmer-companion':{facing:1,height:129},
  merchant:{facing:1,height:134},envoy:{facing:1,height:140},
  noble:{facing:1,height:142},noble2:{facing:1,height:137},
  woman:{facing:1,height:130},killer:{facing:1,height:139},
  couple:{facing:1,height:127},'couple-partner':{facing:1,height:134},
  trader:{facing:1,height:134},scholar:{facing:1,height:139},
  knight:{facing:1,height:145},shepherd:{facing:1,height:141},
  'corin-young-market':{facing:1,height:135},
  wiz2:{facing:1,height:112},wiz3:{facing:1,height:116},
  'gate-worker':{facing:1,height:133},'gate-basket':{facing:1,height:126},
  'gate-lantern':{facing:1,height:133,layer:lanternLight(21,-98)},
  'gate-mother':{facing:1,height:130},'gate-father':{facing:1,height:142},
  'gate-mother-shield':{facing:1,height:127},'gate-father-shield':{facing:1,height:139},
  'gate-bram':{facing:1,height:121},'gate-guard':{facing:1,height:138},
  'bandit-hood':{facing:1,height:97},'bandit-brown':{facing:1,height:134},
  'bandit-sage':{facing:1,height:138},'bandit-plum':{facing:1,height:100},
  rusk:{facing:1,height:139},'rusk-running':{facing:1,height:126},
  'king-seated':{facing:-1,rect:[-53.1,-124.4,78.4,124.9],feet:-34,layer(c){
    paintedCrown(-6,-116,1,c,PATH==='n');
  }},
  'dead-guard':{facing:1,rect:[-22.2,-188.6,60.2,189.1],feet:3,layer:visorLight(11.6,-161)},
  'dead-march':{facing:1,height:190,layer:visorLight(5,-156)},
  'empty-armor':{facing:1,height:183,layer:visorLight(.7,-150,AZURE)},
  'living-guard':{facing:1,height:172},
};
function lanternLight(x,y){
  return (_,t)=>glow(LAMP,x,y,34,32,.32+.06*Math.sin(t*7));
}
function paintedPerson(name,x,y,s,d,t,ph=0,effect=0,walk=0){
  const figure=PEOPLE_PAINT[name];
  if(!figure)return false;
  const img=cutoutImage(`people/${name}`);
  if(!img)return false;
  const width=figure.height*img.width/img.height;
  const rect=figure.rect||[-width*.5,-figure.height,width,figure.height];
  at(x,y,s*d*figure.facing,s,()=>{
    glow(DARK,figure.feet??0,0,22,5,.51);
    g.translate(0,-Math.abs(Math.sin(t*6+ph))*walk*2);
    // Keep the boots planted as the torso breathes and sways.
    g.transform(1,0,.006*Math.sin(t*1.35+ph),1+.007*Math.sin(t*1.8+ph),0,0);
    g.drawImage(img,...rect);
    figure.layer?.(effect,t,ph);
  });
  return true;
}
let brushTile;
const brush = (x,y,w,h,opacity=.25) => {
  if(!brushTile){
    const tile=document.createElement('canvas');tile.width=tile.height=192;
    const ctx=tile.getContext('2d');
    for(let i=0;i<7600;i++){
      const tone=R(i+5320)>.49?'244,215,179':'8,9,17';
      ctx.fillStyle=`rgba(${tone},${.03+R(i+520)*.22})`;
      ctx.fillRect(R(i+31)*192,R(i+1510)*192,.6+R(i+825)*5,.6+R(i+90)*2);
    }
    brushTile=g.createPattern(tile,'repeat');
  }
  alpha(opacity,()=>box(x,y,w,h,brushTile));
};
const wash=(x,y,rx,ry,stops)=>{
  at(x,y,rx,ry,()=>{
    const paint=g.createRadialGradient(0,0,0,0,0,1);
    for(const [stop,color] of stops)paint.addColorStop(stop,color);
    box(-1,-1,2,2,paint);
  });
};
const masonry=(x,y,w,h,step,row,colors,seed=0)=>{
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
  const [base,shadow,light]=colors;
  for(let j=0;j*row<h;j++){
    const top=y+j*row,off=(j%2)*step*.52;
    for(let i=-1;i*step-off<w;i++){
      const k=seed+j*137+i*17,left=x+i*step-off+R(k)*4,depth=row-2-R(k+7)*4;
      if(left+step<x||left> x+w) continue;
      const edge=left+step-3-R(k+9)*5,bevel=2+R(k+12)*4;
      poly([[left+bevel,top+1],[edge-2,top],[edge,top+bevel],[edge-1,top+depth],[left,top+depth],[left-1,top+bevel]],mx(base,shadow,R(k+10)*.42));
      line([[left+bevel,top+1],[edge-2,top],[edge,top+bevel]],light,.8);
      if(R(k+8)>.54)line([[left+8,top+depth*.63],[left+step*.48,top+depth*.54],[left+step*.7,top+depth*.61]],shadow,1.2);
    }
  }
  brush(x,y,w,h,.62);g.restore();
};

// ---- people. o: d facing, c [main, dark, lit], legs, hair, style, beard, pose, arm [[x,y],[x,y]], held()
// Large story figures share these contours; the small crowd figures keep their lighter draw path.
const FIGURE={
 face:new Path2D('M-8 -116 C-7 -127 9 -128 13 -120 L13 -115 Q14 -112 17 -110 Q18 -108 14 -107 Q13 -99 8 -98 L3 -99 Q-7 -99 -8 -116Z'),
 boy:new Path2D('M-9 -116 C-10 -126 1 -132 8 -127 Q13 -129 16 -122 L13 -116 Q10 -121 4 -118 L0 -113 L-2 -117 Q-6 -112 -4 -105 Q-9 -108 -9 -116Z'),
 youth:new Path2D('M-11 -116 C-12 -127 -3 -132 7 -128 Q12 -131 16 -125 Q18 -122 15 -117 Q11 -123 5 -119 Q2 -115 -3 -111 Q-8 -110 -6 -102 Q-12 -107 -11 -116Z'),
 king:new Path2D('M-10 -116 C-10 -127 -1 -131 8 -129 Q17 -128 16 -119 Q11 -122 7 -122 Q2 -121 -2 -113 Q-6 -111 -5 -103 Q-10 -108 -10 -116Z'),
 perrin:new Path2D('M-11 -116 C-12 -124 -5 -131 4 -130 Q15 -130 16 -122 Q12 -124 7 -122 Q4 -116 0 -117 Q-1 -112 -5 -107 Q-11 -110 -11 -116Z'),
 edric:new Path2D('M-13 -116 C-15 -125 -4 -133 6 -130 Q14 -130 16 -121 Q10 -124 4 -120 C0 -117 -3 -111 -2 -106 L-1 -97 Q-6 -92 -14 -94 Q-9 -101 -13 -116Z'),
 edricBeard:new Path2D('M-1 -112 Q2 -106 6 -108 Q10 -110 13 -107 Q17 -103 14 -99 L10 -92 L6 -90 Q7 -94 3 -95 Q-3 -99 -1 -112Z'),
 vell:new Path2D('M-12 -117 Q-13 -124 -7 -128 Q-4 -132 4 -129 Q10 -132 16 -125 L13 -119 Q5 -124 1 -117 L-3 -113 L-5 -104 Q-11 -107 -12 -117Z'),
 vellBeard:new Path2D('M-2 -112 Q0 -106 6 -107 Q11 -110 15 -105 Q17 -101 13 -95 L5 -87 Q4 -92 -3 -95 Q-6 -102 -2 -112Z'),
 vellCollar:new Path2D('M-15 -97 Q-7 -93 -2 -94 L4 -85 L11 -96 L17 -93 L12 -82 L5 -71 L-2 -77 L-11 -88Z'),
 adultLid:new Path2D('M7.9 -114.2 Q10.05 -115.8 12.15 -114.45'),
 edricCrown:new Path2D('M-11 -127 L-15 -138 L-6 -133 L-1 -141 L5 -133 L14 -140 L13 -128 Q0 -130 -11 -127Z'),
 perrinMantle:new Path2D('M-16 -96 Q-1 -101 11 -95 Q17 -91 18 -86 L5 -77 Q-8 -79 -22 -86Z'),
 edricMantle:new Path2D('M-16 -96 Q-3 -101 13 -96 L20 -88 Q11 -81 2 -82 L-3 -67 L-9 -83 L-22 -88Z'),
 hairLight:new Path2D('M-7 -121 Q0 -129 9 -126 M-9 -118 Q-6 -126 0 -127'),
 cheek:new Path2D('M-6 -116 Q-2 -119 1 -117 Q1 -110 2 -107 Q7 -101 12 -103 Q9 -97 3 -99 Q-6 -100 -6 -116Z'),
 stubble:new Path2D('M-1 -109 Q2 -104 7 -105 Q11 -107 14 -106 Q14 -100 8 -97 Q3 -98 1 -101Z'),
 hood:new Path2D('M-13 -95 C-30 -117 -13 -136 1 -132 Q15 -132 17 -120 Q9 -125 3 -120 Q-5 -110 0 -102 L13 -96 Q0 -90 -13 -95Z'),
 folds:new Path2D('M-12 -89 Q-13 -77 -8 -65 M9 -76 Q6 -62 9 -50 M-8 -61 Q-14 -46 -12 -35 M0 -54 Q3 -43 1 -29 M13 -55 Q15 -42 14 -33'),
 lowFolds:new Path2D('M-14 -47 Q-18 -25 -22 -6 M-7 -35 Q-7 -15 -3 -4 M6 -38 Q4 -21 8 -7 M14 -44 Q14 -25 18 -9'),
 lapFold:new Path2D('M-13 -46 Q-2 -40 11 -48 Q18 -53 26 -49 M-12 -39 Q0 -33 13 -41 M19 -43 Q18 -36 22 -32'),
 lapLight:new Path2D('M1 -50 Q12 -55 22 -54 Q27 -53 29 -50'),
 lapel:new Path2D('M-7 -98 Q-1 -95 9 -98 L15 -87 Q8 -88 2 -81 L-2 -67 L-5 -85 L-11 -91Z'),
 hand:new Path2D('M-5 -3 Q-1 -5 3 -3 Q6 -2 4 0 L3 1 Q5 3 2 4 L-3 3 Q-6 2 -5 -3Z'),
 trim:new Path2D('M-5 -94 Q-5 -87 1 -82 Q-4 -63 -1 -49'),
 earMark:new Path2D('M-1 -112 Q0 -114 1 -112'),
 hoodRim:new Path2D('M-12 -121 Q-6 -131 4 -129 Q10 -129 15 -122'),
 veil:new Path2D('M-20 -91 C-14 -99 -21 -113 -14 -125 Q-8 -137 6 -132 Q16 -130 17 -120 Q6 -125 1 -118 Q-4 -108 2 -96 L-4 -91Z'),
 long:new Path2D('M-15 -93 Q-8 -106 -12 -115 Q-15 -127 -3 -131 Q10 -134 17 -120 L13 -117 Q9 -123 4 -120 Q-3 -114 -3 -108 Q-8 -99 -5 -92 Q-11 -88 -15 -93Z'),
 braid:new Path2D('M-10 -117 Q-13 -127 -1 -131 Q13 -135 16 -120 Q10 -122 4 -118 Q-2 -115 -3 -108 Q-5 -104 -5 -99 Q-9 -96 -8 -91 Q-12 -87 -11 -83 L-16 -79 L-17 -88 Q-19 -93 -14 -96 Q-17 -101 -12 -105Z'),
 crop:new Path2D('M-10 -114 Q-14 -122 -5 -129 Q3 -133 16 -125 L16 -119 L9 -121 L3 -117 L-2 -118 Q-5 -113 -5 -108Z'),
 messy:new Path2D('M-11 -113 L-13 -122 L-16 -126 L-9 -125 L-5 -132 L0 -128 L7 -133 L11 -128 L17 -126 L16 -120 L11 -119 L8 -123 L2 -116 L-2 -119 L-6 -108Z'),
 windy:new Path2D('M-10 -110 Q-18 -114 -22 -109 L-19 -117 L-26 -118 Q-16 -122 -9 -129 Q0 -135 12 -128 L19 -120 L13 -118 L7 -121 Q0 -117 -2 -111 L-6 -104Z'),
 shawl:new Path2D('M-19 -92 Q-4 -101 13 -95 L20 -87 Q8 -79 -1 -71 Q-14 -84 -23 -82Z'),
 shawlEdge:new Path2D('M-19 -84 Q-8 -87 0 -73 Q9 -81 18 -87'),
 cap:new Path2D('M-11 -116 Q-13 -126 -3 -132 Q11 -135 15 -119 L20 -116 Q12 -113 -11 -115Z'),
 bun:new Path2D('M-12 -116 C-17 -112 -21 -121 -17 -124 Q-13 -128 -8 -125 C-2 -131 11 -130 15 -121 Q16 -118 13 -115 Q10 -119 4 -118 Q-2 -113 -4 -105 Q-10 -107 -12 -116Z'),
 helm:new Path2D('M-10 -108 Q-13 -117 -7 -125 C-1 -133 12 -131 16 -122 L17 -115 L14 -112 L5 -114 L1 -105 L-6 -103 Z'),
 helmRim:new Path2D('M-8 -116 Q-4 -127 6 -127 Q12 -127 15 -121 M-7 -110 L1 -108 L7 -115 L16 -114'),
 jawHair:new Path2D('M-3 -114 Q1 -108 6 -107 L12 -108 L14 -106 Q15 -98 7 -94 Q0 -95 -3 -100 Q-5 -105 -3 -114Z'),
 apron:new Path2D('M-6 -81 Q4 -83 12 -80 L10 -65 Q13 -54 17 -30 L-11 -30 Q-6 -52 -4 -65Z'),
 apronSeams:new Path2D('M-5 -72 Q2 -70 11 -72 M-3 -57 Q-6 -47 -7 -34 M7 -54 Q9 -47 11 -36'),
 collar:new Path2D('M-9 -99 Q-2 -94 9 -98 L13 -92 Q6 -91 2 -85 Q-7 -88 -9 -99Z'),
 cuirass:new Path2D('M-15 -94 Q-3 -97 12 -92 L16 -77 Q12 -66 2 -63 Q-7 -67 -15 -74Z'),
 pauldron:new Path2D('M-4 -87 Q1 -99 12 -91 L18 -82 Q10 -79 4 -77Z'),
 gorget:new Path2D('M-11 -96 Q0 -97 9 -95 L13 -91 Q2 -87 -10 -90Z'),
};
function figurePaint(x0,y0,x1,y1,stops){
 const fill=g.createLinearGradient(x0,y0,x1,y1);
 for(const [stop,color] of stops)fill.addColorStop(stop,color);
 return fill;
}
// part way from one color to another; unlike mx it also takes the rgb() colors mx gives back
const rgbOf=c=>c[0]==='#'?hex(c):c.match(/\d+/g).map(Number);
const soften=(a,b,k)=>{const p=rgbOf(a),q=rgbOf(b);return`rgb(${p.map((v,i)=>Math.round(v+(q[i]-v)*k)).join()})`};
const figureFill=(path,paint)=>{g.fillStyle=paint;g.fill(path)};
const figureLine=(path,paint,width)=>{
 g.strokeStyle=paint;g.lineWidth=width;g.lineCap='round';g.stroke(path);
};
function paintedFace(style,skin,hair,o){
 const {cloth,shade,rim,eye,beard,tear,ink,light,figure}=o;
 figureFill(FIGURE.face,figurePaint(-8,-118,16,-105,[[0,ink],[.49,skin],[.78,light],[1,skin]]));
 figureFill(FIGURE.cheek,'rgba(107,52,52,.27)');
 oval(-.3,-111.6,2.5,3.2,skin,-.19);
 figureLine(FIGURE.earMark,ink,.75);
 if(figure==='vell')figureFill(FIGURE.vellBeard,figurePaint(-4,-105,13,-97,[[0,'#88878d'],[.55,beard],[1,'#faf0d9']]));
 else if(figure==='edric')figureFill(FIGURE.edricBeard,figurePaint(-2,-108,11,-97,[[0,'#817777'],[.56,beard],[1,'#f0dbc0']]));
 else if(beard)figureFill(FIGURE.jawHair,figurePaint(0,-113,8,-94,[[0,beard],[.8,'#513439'],[1,beard]]));
 else if(style==='king')figureFill(FIGURE.stubble,'rgba(53,29,32,.61)');
 if(style==='hood'||style==='veil'){
   figureFill(FIGURE[style],figurePaint(-16,-101,11,-127,[[0,shade],[.58,cloth],[1,soften(cloth,rim,.68)]]));
   figureLine(FIGURE.hoodRim,soften(cloth,rim,.68),1.3);
 }else if(style==='cap'){
   figureFill(FIGURE.cap,figurePaint(-10,-116,10,-130,[[0,shade],[.55,o.hat||cloth],[1,rim]]));
   line([[-8,-116],[5,-116],[14,-117]],shade,1.4);
 }else if(style==='helm'){
   figureFill(FIGURE.helm,figurePaint(-11,-105,8,-128,[[0,'#394452'],[.5,'#727e86'],[.77,'#b2b9b2'],[1,'#697880']]));
   figureLine(FIGURE.helmRim,'rgba(229,222,196,.68)',1.25);
 }else if(style!=='bald'){
   const hairPaint=figurePaint(-10,-115,11,-128,[[0,soften(hair,'#30222a',.38)],[.58,hair],[1,soften(hair,light,.43)]]);
   figureFill(FIGURE[style]||FIGURE.youth,hairPaint);
   figureLine(FIGURE.hairLight,figure==='nan'?'rgba(255,233,205,.78)':'rgba(240,178,128,.28)',1.2);
   if(style==='bun')line([[-15,-122],[-13,-120],[-13,-116]],'rgba(255,219,172,.42)',1.05);
   if(style==='braid')line([[-12,-101],[-7,-98],[-14,-93],[-10,-91],[-15,-85]],soften(hair,light,.47),1);
 }
 if(figure==='edric'){
   figureFill(FIGURE.edricCrown,figurePaint(-10,-127,11,-138,[[0,'#906538'],[.46,'#c59c57'],[.77,'#efcc8c'],[1,'#b68a48']]));
   line([[-11,-128],[0,-130],[13,-129]],'#e9c486',1.3);
   disc(2,-131.5,1.7,'#7c3b45');
 }
 if(style!=='helm')line([[6.8,-117.1],[9.2,-118],[12,-117.5]],soften(hair,skin,.42),1.15);
 if(tear)line([[8,-113.9],[10.4,-112.8],[12.8,-113.8]],soften(hair,ink,.34),1.35);
 else if(['boy','child','wick','youth'].includes(figure)){
   oval(10.25,-113.75,2.35,1.8,'#32262b',-.12);
   disc(10.95,-114.4,eye?1.15:.78,eye||'#f6dac0');
 }else{
   oval(10.26,-113.68,1.78,1.18,'#32262b',-.12);
   figureLine(FIGURE.adultLid,soften(hair,'#352830',.72),.72);
   disc(10.73,-113.94,eye?.87:.5,eye||'#f4d8b9');
 }
 if(tear)line([[11,-111],[12,-107]],'#cde5ed',1.2);
 if(figure==='nan'||figure==='hessa'){
   line([[3,-109],[6,-108],[8,-108.8]],'#8e645e',.75);
   line([[0,-105],[2,-103],[3,-101]],'#9b6d63',.7);
   line([[9,-104.6],[12,-104],[13.9,-105.4]],'#85544f',.9);
 }else if(figure==='edric'||figure==='perrin'){
   line([[2.5,-108.5],[5.4,-109.3],[6.4,-110.5]],ink,.8);
   line([[8.2,-105.2],[11.6,-104.4],[14,-105.3]],soften(ink,hair,.22),1.05);
 }else line([[10,-104.9],[13.4,-105.3]],ink,.85);
}
function person(x,y,s,o,t=0){
 if(o.sprite&&paintedPerson(o.sprite,x,y,s,o.d||1,t,o.ph,0,o.walk))return;
 const [cloth,shade,rim]=o.c, ph=o.ph||0, pose=o.pose||'stand', foot=o.legs||shade;
 const skin=o.skin||'#e9a987', hair=o.hair||'#3b2420', style=o.style||'short';
 const breath=.8*Math.sin(t*1.8+ph), stride=Math.sin(t*9+ph);
 const yOffset=pose==='sit'?24:pose==='kneel'?32:pose==='run'?-Math.abs(stride)*5:0;
 const detail=Math.abs(s)*S>.49, painted=o.figure&&Math.abs(s)*S>.36;
 const foldedLap=painted&&pose==='sit';
 at(x,y,s*(o.d||1),s,()=>{
   if(painted&&pose!=='sit')oval(pose==='run'?stride*7:2,1,21,4.1,'rgba(31,22,28,.37)');
   const leg=(path,width)=>{
     line(path,foot,width);
     if(painted){
       const [a,b,c,d]=path;
       line([[a[0]+1.5,a[1]+1],[b[0]+1.5,b[1]],[c[0]+1.2,c[1]-1.4]],'rgba(232,174,135,.19)',width*.33);
       if(d){line([[c[0]-2,c[1]-1],[d[0]+1,d[1]]],'#30202a',width*.68);line([[c[0],c[1]-2.4],[d[0],d[1]-2.6]],'rgba(205,160,122,.31)',1.25);}
     }else if(detail)line(path.slice(-2),'rgba(19,16,23,.26)',width*.47);
   };
   if(pose==='run'){
     leg([[-1,-38],[8+stride*10,-22],[stride*22,-2]],8.5);
     leg([[1,-38],[6-stride*10,-22],[-stride*22,-2]],8.5);
   }else if(pose==='sit'){
     if(foldedLap){
       leg([[7,-13],[17,-22],[15,-4],[21,-3]],7.8);
       leg([[8,-14],[26,-23],[25,-3],[33,-2]],9.5);
     }else leg([[0,-16],[27,-20],[27,-2],[33,-1]],9.5);
   }else if(pose==='kneel'){
     leg([[-2,-12],[-6,-3],[-26,-2]],9.5);
     leg([[3,-14],[20,-18],[20,-2],[26,-1]],9.5);
   }else{
     const k=(o.walk||0)*Math.sin(t*5+ph);
     const boot=o.armor?10:8;
     leg([[-5,-38],[-6+k*4,-20],[-6+k*13,-2],[1+k*13,-1]],boot);
     leg([[6,-38],[7-k*4,-20],[7-k*13,-2],[14-k*13,-1]],boot);
   }
   g.translate(0,yOffset);
   if(pose==='run')g.rotate(.14);
   const hem=o.robe?(pose==='stand'?-2:-14):(pose==='stand'||pose==='run'?-26:-14);
   const broad=o.fat||0, width=(o.robe?25:18)+broad*.6+(o.flare||0), shoulder=-98+breath;
   const [steel,edge]=o.armor||[];
   const torso=()=>{
     g.beginPath();g.moveTo(-7,shoulder);
     g.bezierCurveTo(-21-broad,-92,-19-broad,-66,-14-broad*.7,-52);
     if(foldedLap){
       g.quadraticCurveTo(-21,-36,-12,-31);
       g.quadraticCurveTo(4,-28,16,-34);
       g.quadraticCurveTo(24,-28,32,-35);
       g.quadraticCurveTo(36,-45,30,-51);
       g.quadraticCurveTo(24,-59,14,-56);
       g.bezierCurveTo(11,-66,22+broad,-85,9,shoulder+1);
     }else{
       g.quadraticCurveTo(-16-broad*.6,-36,-width-2,hem-2);
       g.quadraticCurveTo(-5,hem-5,width-1,hem);
       g.bezierCurveTo(17+broad,-53,22+broad,-85,9,shoulder+1);
     }
     g.closePath();
   };
   torso();
   g.fillStyle=painted?figurePaint(-width-7,-70,width+9,-66,[[0,shade],[.42,cloth],[.72,cloth],[1,soften(cloth,rim,.5)]]):cloth;
   g.fill();
   g.save();g.clip();
   if(painted){
     figureLine(FIGURE.folds,'rgba(25,16,24,.31)',2);
     if(o.robe&&!foldedLap)figureLine(FIGURE.lowFolds,'rgba(22,15,24,.36)',2.4);
     figureLine(FIGURE.trim,'rgba(241,190,138,.36)',1.5);
     if(o.figure==='youth'||o.figure==='king'){
       figureFill(FIGURE.lapel,shade);figureLine(FIGURE.trim,rim,1.35);
       disc(0,-84,2.35,o.figure==='king'?rim:'#b48764');
     }
     if(o.figure==='bram'){
       figureFill(FIGURE.collar,figurePaint(-12,-95,12,-88,[[0,shade],[.54,rim],[1,cloth]]));
       line([[-14,-89],[-8,-90],[-1,-87]],rim,1.6);
       line([[7,-77],[15,-78]],shade,1.8);
     }
     if(o.figure==='father'){
       figureFill(FIGURE.collar,shade);line([[0,-94],[7,-89]],rim,1.35);
     }
     if(o.figure==='perrin'&&style!=='cap'){
       figureFill(FIGURE.perrinMantle,figurePaint(-21,-88,18,-91,[[0,shade],[.48,'#53344e'],[1,'#84606f']]));
       line([[-20,-87],[-7,-82],[4,-79],[15,-86]],rim,1.35);
       oval(3,-81,2.55,3.25,'#bf9d6e');disc(3.5,-82,.95,'#ead1a0');
     }
     if(o.figure==='edric'){
       figureFill(FIGURE.edricMantle,figurePaint(-19,-88,20,-88,[[0,'#504153'],[.52,'#785761'],[1,'#a97872']]));
       line([[-17,-88],[-9,-85],[-3,-71],[2,-84],[15,-87]],rim,1.6);
       line([[-8,-60],[-7,-43],[-11,-25]],soften(cloth,rim,.65),2);
       disc(-3,-75,2.9,'#cda76d');disc(-2.6,-75.5,1.25,'#82444a');
     }
     if(o.figure==='vell'){
       figureFill(FIGURE.vellCollar,figurePaint(-11,-96,16,-81,[[0,'#324e70'],[.61,'#5077a0'],[1,'#789cb9']]));
       line([[-10,-91],[4,-75],[14,-90]],'#d2d8cf',1.5);
       disc(4,-81,2.05,'#bf9a68');
     }
     if(o.shawl){
       figureFill(FIGURE.shawl,figurePaint(-22,-88,18,-88,[[0,shade],[.55,o.shawl],[1,soften(o.shawl,rim,.38)]]));
       figureLine(FIGURE.shawlEdge,soften(o.shawl,rim,.64),1.45);
       if(o.pin)disc(2,-78,2.25,o.pin);
     }
     if(steel){
       figureFill(FIGURE.cuirass,figurePaint(-15,-81,17,-80,[[0,'#3e414b'],[.43,steel],[.74,edge],[1,steel]]));
       figureFill(FIGURE.gorget,steel);
       line([[-12,-93],[1,-91],[10,-93]],edge,1.4);
       line([[-10,-75],[-1,-69],[10,-74]],'rgba(33,33,44,.43)',1.3);
     }
     if(!o.formation)brush(-32-broad,-104,68+broad*2,108,.23);
   }else{
   poly([[-28,-103],[-4,-103],[-8,-81],[-6,-61],[-10,-44],[-4,hem+6],[-width-5,hem+6]],shade);
   const opacity=g.globalAlpha;g.globalAlpha*=.7;
   poly([[8,-100],[21+broad,-94],[24+broad,-65],[14+broad*.72,-51],[width+3,hem],[width-6,hem+2],[8+broad*.55,-47],[15,-73]],rim);
   g.globalAlpha=opacity;
   if(detail){
     line([[-1,-92],[-5,-66],[-3,-46],[-8,hem]],'rgba(17,14,24,.24)',1.6);
     line([[5,-52],[3,-40],[7,hem-3]],'rgba(243,204,153,.17)',1.8);
     line([[-width+2,hem-4],[1,hem-7],[width-4,hem-4]],'rgba(244,210,166,.28)',1.4);
   }
   }
   if(o.belt){
     line([[-18-broad,-54],[-2,-52],[18+broad,-54]],o.belt,5);
     if(detail){box(8,-56,7,6,'#9d7956');box(10,-55,3,3,o.belt);}
   }
   if(o.apron&&painted){
     figureFill(FIGURE.apron,figurePaint(-12,-77,17,-44,[[0,'#9c8177'],[.53,o.apron],[1,'#ebd2aa']]));
     figureLine(FIGURE.apronSeams,'rgba(113,76,70,.32)',1.4);
     line([[-11,-66],[2,-64],[11,-66]],shade,1.4);
   }else if(o.apron){
     poly([[-6,-80],[12,-80],[11,-64],[17,hem+3],[-10,hem+3],[-4,-60]],o.apron);
     poly([[-6,-80],[-2,-80],[-2,-61],[-5,hem+3],[-10,hem+3]],'rgba(51,42,56,.23)');
     line([[-12,-67],[11,-65]],shade,1.4);
   }
   if(foldedLap){
     figureLine(FIGURE.lapFold,'rgba(46,35,40,.28)',1.6);
     figureLine(FIGURE.lapLight,soften(cloth,rim,.45),1.8);
   }
   g.restore();
   if(o.held&&o.behind)o.held();
   const hand=o.arm||[[11,-66],[15,-48]];
   const sleeve=[[5,-87+breath],...hand], [hx,hy]=hand[hand.length-1];
   if(painted){
     const elbow=hand.length>1?hand[hand.length-2]:[hx-4,hy-8];
     const arm=g.createLinearGradient(0,-94,15,hy+10);
     arm.addColorStop(0,soften(cloth,rim,.45));arm.addColorStop(.42,cloth);arm.addColorStop(1,shade);
     g.beginPath();g.moveTo(-1,-88+breath);
     g.quadraticCurveTo(11,-101+breath,15,-84+breath);
     g.quadraticCurveTo(elbow[0]+6,elbow[1]-3,hx+5,hy-3);
     g.quadraticCurveTo(hx+4,hy+1,hx-4,hy+1);
     g.quadraticCurveTo(elbow[0]-5,elbow[1]+4,-1,-88+breath);
     g.closePath();g.fillStyle=arm;g.fill();
     if(steel){
       figureFill(FIGURE.pauldron,figurePaint(0,-92,16,-81,[[0,steel],[.52,edge],[1,steel]]));
       line([[1,-89],[7,-91],[12,-88]],edge,1.25);
     }
     line([[hx-3.4,hy-4],[hx+3.6,hy-4.7]],rim,1.35);
     at(hx,hy,1,1,()=>figureFill(FIGURE.hand,figurePaint(-4,4,3,-3,[[0,o.ink||'#9d675d'],[.72,skin],[1,o.light||'#f2c09b']])));
   }else{
   line(sleeve,shade,10.4);line(sleeve,cloth,7.6);
   if(detail){
     line([[sleeve[0][0]+2,sleeve[0][1]-1],[hand[0][0]+2,hand[0][1]],[hx+2,hy-2]],rim,1.7);
     oval(hx,hy,4.6,3.5,skin,-.42);
   }else disc(hx,hy,3.8,skin);
   }
   if(o.held&&!o.behind)o.held();

   g.translate(0,breath*.8);
   if(o.bow){g.translate(3,-100);g.rotate(o.bow);g.translate(-3,100);}
   poly([[-4,-106],[8,-105],[7,-96],[2,-92],[-4,-97]],painted?(o.ink||'#9c685b'):skin);
   if(painted){
     paintedFace(style,skin,hair,{cloth,shade,rim,figure:o.figure,hat:o.hat,eye:o.eye,beard:o.beard,tear:o.tear,ink:o.ink||'#9d6259',light:o.light||'#f3be96'});
     return;
   }
   g.beginPath();g.moveTo(-7,-115);
   g.bezierCurveTo(-7,-128,9,-128,13,-119);
   g.lineTo(13,-115);g.quadraticCurveTo(14,-111,17,-109);
   g.lineTo(14,-107);g.quadraticCurveTo(13,-99,8,-98);
   g.quadraticCurveTo(-5,-97,-7,-115);g.closePath();g.fillStyle=skin;g.fill();
   if(detail){
     poly([[-7,-115],[2,-119],[1,-109],[5,-102],[12,-102],[8,-98],[-1,-98],[-5,-105]],'rgba(95,49,54,.28)');
     line([[9,-106],[13,-106]],'rgba(93,47,48,.57)',.8);
     line([[8,-116],[12.6,-115.5]],hair,1.4);
   }
   if(o.beard){
     g.beginPath();g.moveTo(-3,-113);g.quadraticCurveTo(-2,-100,6,-104);
     g.quadraticCurveTo(10,-107,14,-105);g.quadraticCurveTo(12,-94,5,-93);
     g.quadraticCurveTo(-2,-96,-3,-113);g.closePath();g.fillStyle=o.beard;g.fill();
   }
   if(style==='hood'){
     g.beginPath();g.moveTo(-13,-95);g.bezierCurveTo(-26,-111,-14,-131,2,-130);
     g.bezierCurveTo(12,-132,17,-125,15,-117);
     g.bezierCurveTo(5,-125,-3,-112,1,-103);g.quadraticCurveTo(5,-98,12,-96);
     g.quadraticCurveTo(1,-91,-13,-95);g.closePath();g.fillStyle=shade;g.fill();
     g.beginPath();g.moveTo(-11,-97);g.bezierCurveTo(-20,-110,-12,-130,2,-130);
     g.quadraticCurveTo(13,-132,15,-119);g.quadraticCurveTo(7,-125,0,-115);
     g.quadraticCurveTo(-4,-105,-5,-97);g.closePath();g.fillStyle=cloth;g.fill();
     if(detail)line([[-12,-119],[-8,-124],[-3,-127],[2,-128]],rim,1.2);
   }else if(style!=='bald'){
     g.beginPath();g.moveTo(14,-117);g.bezierCurveTo(15,-129,-3,-132,-9,-119);
     g.quadraticCurveTo(-12,-108,-4,-102);g.quadraticCurveTo(-4,-114,0,-112);
     g.quadraticCurveTo(5,-121,14,-117);g.closePath();g.fillStyle=hair;g.fill();
     if(style==='messy'){
       poly([[-8,-119],[-13,-125],[-6,-124],[-4,-129],[1,-126],[7,-131],[9,-126],[16,-124],[13,-118],[7,-121],[-3,-114]],hair);
     }
     if(style==='bun'){oval(-10,-117,6,7,hair,-.42);}
     if(style==='long'){
       g.beginPath();g.moveTo(-8,-121);g.quadraticCurveTo(-13,-109,-12,-94);
       g.quadraticCurveTo(-13,-90,-15,-88);g.quadraticCurveTo(-7,-84,-3,-89);
       g.quadraticCurveTo(-1,-105,-3,-116);g.fillStyle=hair;g.fill();
     }
     if(detail&&style!=='helm'&&style!=='cap')line([[-7,-119],[-4,-123],[3,-126],[10,-125]],'rgba(237,191,146,.24)',1.2);
   }
   if(style==='cap'){
     g.beginPath();g.moveTo(-11,-116);g.bezierCurveTo(-10,-132,13,-132,15,-118);
     g.lineTo(21,-116);g.quadraticCurveTo(9,-112,-11,-114);g.closePath();g.fillStyle=o.hat||shade;g.fill();
     if(detail)line([[-8,-119],[-5,-125],[2,-128],[8,-127]],rim,1.2);
   }
   if(style==='helm'){
     g.beginPath();g.moveTo(-9,-107);g.bezierCurveTo(-13,-132,16,-131,15,-113);
     g.lineTo(16,-110);g.lineTo(-9,-107);g.closePath();g.fillStyle='#75838a';g.fill();
     poly([[-9,-114],[-5,-124],[3,-127],[10,-123],[1,-122],[-3,-116]],'#b3b6ac');
     poly([[-12,-113],[17,-116],[19,-112],[-11,-109]],'#4c5964');
   }
   if(o.figure==='edric')figureFill(FIGURE.edricCrown,'#c59c57');
   if(o.eye)disc(10.5,-113,2,o.eye);else line([[9.4,-113],[11.9,-113.2]],'#30232b',1.45);
   if(o.tear)line([[12,-110],[13,-106]],'#d8f0ff',1.55);
 });
}
function livingSoldier(x,y,s,d,t,ph,{colors,walk=0,cap=false,pennant=false}){
 if(paintedPerson('living-guard',x,y,s,d,t,ph,0,walk))return;
 const skin=['#c09177','#b47a62','#95634f','#d2a58a'][Math.floor(R(ph*37+17)*4)];
 person(x,y,s,{d,c:colors,style:cap?'cap':'helm',hat:'#6d564b',figure:'soldier',formation:true,
  armor:['#69727a','#a1a6a2'],skin,legs:'#392f33',fat:4,belt:'#4b3635',
  ph,walk,arm:[[15,-74],[24,-81]],behind:true,held(){
   line([[21,-6],[25,-152]],'#453733',3.6);
   line([[22,-7],[26,-151]],'#9a745b',.95);
   poly([[21,-150],[26,-172],[30,-150]],'#a7b1ae');
   line([[26,-170],[26,-152]],'#e0ddd0',1.3);
   if(pennant)poly([[25,-146],[48,-140+Math.sin(t*3+ph*9)*3],[25,-131]],soften(colors[0],colors[2],.44));
  }},t);
}
// the hero, in his red coat
function hero(x,y,s,o,t){
 const standing=(!o.pose||o.pose==='stand'||o.pose==='run')&&!o.nocoat&&!o.hood&&!o.lamp&&!o.arm&&!o.bow&&!o.held;
 const sprite=o.sprite||(o.hood&&o.lamp?(st.c?'corin-lantern':'corin-boy-lantern'):
   standing&&(ADULT?'corin-adult':st.c?'corin-youth':'corin-boy'));
 if(sprite&&paintedPerson(sprite,x,y,s,o.d||1,t,3,o.cr,o.walk||(o.pose==='run'?1:0)))return;
 const c=o.cr||0, age=ADULT?'king':st.c?'youth':'boy';
 const softFace=PATH==='n'&&o.sprite==='king-seated';
 const coat=[mx(ADULT?'#8e303d':'#a84243','#5e2530',c*.54),mx('#622b35','#2c1725',c*.67),mx('#db8a63',look().lit,c*(PATH==='n'?.67:.46))];
 if(o.lamp)glow(LAMP,x+44*s*(o.d||1),y-50*s,150*s,120*s,.5);
 const w=Math.sin(t*1.6+1);
 if(!o.nocoat&&!o.pose)at(x,y,s*(o.d||1),s,()=>{
   const tail=-34-w*5-c*12-(o.walk||0)*8, end=-10+w*2+c*8;
   g.beginPath();g.moveTo(-5,-98);g.bezierCurveTo(-22,-80,-26,-46,tail,end);
   g.quadraticCurveTo(tail*.57,end-9,4,-9);g.lineTo(4,-96);g.closePath();g.fillStyle=figurePaint(tail,-60,6,-65,[[0,coat[1]],[.48,coat[0]],[1,coat[1]]]);g.fill();
   g.beginPath();g.moveTo(-6,-95);g.bezierCurveTo(-17,-81,-18,-44,tail+5,end-2);
   g.quadraticCurveTo(tail*.58,end-6,-9,-13);g.bezierCurveTo(-6,-39,-10,-79,2,-94);g.closePath();g.fillStyle=coat[0];g.fill();
   g.save();g.clip();brush(tail-5,-104,48-tail,100,.26);g.restore();
   figureLine(new Path2D(`M-7 -95 Q-18 -76 -22 -48 Q-25 -28 ${tail+3} ${end-1}`),coat[2],1.35);
 });
 person(x,y,s,{d:o.d,c:o.nocoat?['#8c7a5c','#5c4d42','#d9b27c']:coat,legs:'#33222d',hair:'#2c1a1c',style:o.hood?'hood':age,figure:age,pose:o.pose,arm:o.arm||(o.lamp?[[15,-71],[23,-74]]:null),walk:o.walk,bow:o.bow,robe:!o.nocoat&&!o.pose,ph:3,skin:o.skin||mx('#dfa789',PATH==='n'?'#b8c3ac':'#dfa789',softFace?0:c*.38),ink:mx('#9c625c',look().lit,softFace?0:c*.16),light:mx('#f4c19b',look().eye,softFace?0:c*.24),eye:c>.5&&!softFace?look().eye:null,
  held:()=>{if(o.lamp){line([[12,-60],[44,-100]],'#1d1218',2.6);line([[44,-100],[44,-87]],'#1d1218',1.6);poly([[37,-84],[44,-90],[51,-84]],'#1d1218');box(38,-84,12,17,'#ffdf9a');box(36.5,-67,15,4,'#1d1218');glow(LAMP,44,-76,36,36,.9)}if(o.held)o.held()}},t);
 if(c>.02){const dy=(o.pose==='sit'?24:o.pose==='kneel'?32:0),yy=-(1-ez(c))*60;at(x,y,s*(o.d||1),s,()=>{
   g.translate(0,dy);crownAt(2,-122+yy,1);
   if(softFace){
     glow(JADE,2,-135+yy,16,9,.4*c);
     glow(JADE,10,-120,5,4,.13*c);
   }else{
     glow(look().glow,11,-112,18,12,c*.9);
     glow(look().glow,2,-130+yy,36,28,.5*c);
   }
 })}}
const crownAt=(x,y,s)=>at(x,y,s,s,()=>{
 if(PATH==='d'){poly([[-12,3],[-22,-26],[-6,-8],[0,-12],[6,-8],[20,-24],[13,3]],'#2a1016');poly([[-12,3],[-22,-26],[-6,-8],[-5,3]],'#c8502e');box(-12,0,25,4,'#e8743c')}
 else if(PATH==='s'){box(-12,-1,25,4.5,'#dfeaf5');box(-12,-1,8,4.5,'#ffffff');poly([[2,-9],[7,-2],[2,5],[-3,-2]],'#7cc4ff')}
 else{poly([[-12,3],[-17,-19],[-8,-10],[-3,-29],[3,-11],[11,-23],[13,3]],'#d9f7e4');poly([[-12,3],[-17,-19],[-8,-10],[-6,3]],'#76c3a0');box(-12,0,25,4,'#a6e2c4')}});
// The dead guard: corroded plates over cloth, with the eyes visible in the visor.
const DEAD={
 mantle:new Path2D('M-11 -118 Q-25 -115 -28 -99 Q-24 -76 -27 -56 L-31 -34 L-20 -39 L-17 -33 L-9 -53 Q10 -65 17 -104 Q8 -117 -11 -118Z'),
 coat:new Path2D('M-14 -109 Q1 -120 20 -107 Q23 -94 17 -68 L22 -40 L12 -34 L6 -43 L1 -36 L-6 -42 L-17 -38 Q-15 -57 -19 -74 Q-24 -99 -14 -109Z'),
 breast:new Path2D('M-17 -106 Q0 -114 19 -105 L16 -83 Q12 -73 5 -70 Q-11 -75 -17 -85Z'),
 shoulder:new Path2D('M9 -102 Q13 -114 24 -107 L30 -95 Q24 -90 14 -91Z'),
 arm:new Path2D('M17 -94 L25 -97 Q28 -89 28 -80 L36 -94 L41 -91 Q39 -76 31 -68 Q27 -65 22 -70Z'),
 helm:new Path2D('M-14 -137 Q-17 -157 -2 -161 Q13 -165 19 -146 L18 -126 L13 -112 L4 -107 L-4 -112 L-10 -120Z'),
 crest:new Path2D('M-18 -138 Q-27 -166 -8 -175 Q9 -183 21 -154 L16 -150 Q7 -168 -4 -162 Q-13 -154 -13 -137Z'),
 visor:new Path2D('M-10 -140 Q3 -144 17 -141 L17 -132 L7 -128 L-7 -130Z'),
 hood:new Path2D('M-15 -107 Q-23 -125 -10 -139 Q-1 -149 10 -142 Q22 -136 18 -112 L13 -106 L7 -113 L-6 -105Z'),
 cowl:new Path2D('M-9 -125 Q-4 -137 8 -135 Q17 -130 14 -115 L8 -111 L0 -113Z'),
 shield:new Path2D('M-33 -94 Q-15 -105 1 -92 L0 -69 Q-8 -58 -16 -54 Q-29 -62 -34 -73Z'),
 rolledEdge:new Path2D('M-30 -93 Q-23 -97 -17 -97 M-31 -89 L-31 -74 Q-26 -64 -17 -59'),
 helmetEdge:new Path2D('M-12 -143 Q-12 -155 -1 -158 Q9 -160 14 -150'),
};
function dead(x,y,s,d,e,t,ph=0,o={}){
 const sprite=o.sprite||(!o.hood&&(o.walk?'dead-march':'dead-guard'));
 if(sprite&&paintedPerson(sprite,x,y,s,d,t,ph,{eyes:e,color:o.eye},o.walk))return;
 const w=Math.sin(t*1.1+ph*9)*1.4, stride=(o.walk||0)*Math.sin(t*4+ph*3);
 const shade=o.c||'#111c1e', metal=o.b||'#364c47', rim=o.l||'#869d87';
 const light=soften(metal,rim,.56), cloth=soften(shade,metal,.58), grip=36+w;
 at(x,y,s*d,s,()=>{
   oval(0,0,22,4,'rgba(11,14,19,.44)');
   line([[grip-1,0],[grip+2,-178]],'#272125',4.4);
   line([[grip,0],[grip+3,-177]],soften(shade,rim,.45),1.35);
   poly([[grip-3,-176],[grip+2,-201],[grip+7,-176]],light);
   poly([[grip+2,-197],[grip+1,-176],[grip-3,-176]],rim);
   for(const [hip,knee,ankle,depth] of [[-9,-12,-13+stride*12,.66],[8,12,11-stride*12,1]]){
     const bend=knee+(ankle-hip)*.22;
     poly([[hip-7,-54],[hip+6,-53],[bend+6,-27],[ankle+5,-7],[ankle+11,-4],[ankle+11,0],[ankle-7,0],[bend-6,-25]],shade);
     poly([[hip-4,-52],[hip+6,-49],[bend+6,-27],[ankle+4,-8],[ankle-3,-10],[bend-5,-27]],depth<1?cloth:metal);
     line([[bend+4,-28],[ankle+1,-11],[ankle+6,-6]],depth<1?metal:light,1.7);
     line([[ankle-5,-3],[ankle+9,-3]],cloth,2);
   }
   figureFill(DEAD.mantle,figurePaint(-28,-104,8,-61,[[0,metal],[.7,shade],[1,shade]]));
   figureFill(DEAD.coat,figurePaint(-18,-82,20,-75,[[0,shade],[.47,cloth],[1,metal]]));
   line([[-15,-63],[-12,-48],[-13,-42]],shade,2);
   line([[7,-64],[11,-51],[12,-42]],cloth,2.4);
   figureFill(DEAD.breast,figurePaint(-18,-97,19,-91,[[0,shade],[.43,metal],[.78,light],[1,metal]]));
   line([[-7,-102],[7,-104],[15,-101]],light,1.6);
   line([[-17,-72],[-2,-65],[16,-69]],shade,3);
   figureFill(DEAD.arm,figurePaint(20,-92,33,-72,[[0,light],[.6,metal],[1,cloth]]));
   figureFill(DEAD.shoulder,figurePaint(13,-103,27,-94,[[0,metal],[.55,light],[1,cloth]]));
   line([[17,-105],[23,-105],[27,-98]],light,1.4);
   oval(grip+1,-91,4.4,5.6,light,.37);
   if(!o.noshield){
     figureFill(DEAD.shield,figurePaint(-34,-83,2,-74,[[0,metal],[.32,light],[.72,metal],[1,shade]]));
     figureLine(DEAD.rolledEdge,light,1.7);
     disc(-17,-78,7,cloth);oval(-18,-80,3.3,2.4,light,-.3);
   }
   if(Math.abs(s)*S>.49){
     g.save();g.clip(DEAD.coat);brush(-24,-112,49,77,.18);g.restore();
     line([[-1,-93],[4,-97]],shade,1.1);
   }
   g.translate(w*.6,0);
   if(o.hood){
     figureFill(DEAD.hood,figurePaint(-13,-119,14,-132,[[0,shade],[.57,cloth],[1,light]]));
     figureFill(DEAD.cowl,shade);
     line([[-13,-121],[-10,-132],[-2,-139],[5,-139]],light,1.3);
   }else{
     figureFill(DEAD.crest,figurePaint(-17,-150,12,-173,[[0,shade],[.48,o.crest||metal],[1,light]]));
     figureFill(DEAD.helm,figurePaint(-15,-137,18,-131,[[0,cloth],[.44,metal],[.79,light],[1,metal]]));
     figureFill(DEAD.visor,shade);figureLine(DEAD.helmetEdge,light,1.55);
     line([[-5,-128],[5,-126],[14,-130]],light,1.2);
     line([[4,-124],[4,-116],[9,-114]],cloth,2);
   }
   if(e>0){
     const a=e*(.8+.2*Math.sin(t*3+ph*20)),yy=o.hood?-126:-136,eye=o.eye||'#c9ffe4';
     alpha(a,()=>{oval(-3,yy,2.5,1.75,eye);oval(8,yy-.4,2.5,1.75,eye)});
     glow(o.eye?WHITE:JADE,2,yy+1,20,14,a*.76);
   }
 });
}
const MALKETH={
 cloak:new Path2D('M-43 4 C-45 -25 -43 -57 -39 -72 Q-29 -94 -15 -103 Q4 -113 21 -103 Q40 -91 43 -66 L49 3 Q32 4 24 -4 Q15 7 1 -2 Q-11 7 -22 -2 Q-31 6 -43 4Z'),
 collar:new Path2D('M-27 -108 Q-13 -96 2 -98 Q18 -98 28 -108 L35 -81 Q18 -78 3 -69 Q-11 -81 -34 -83Z'),
 skull:new Path2D('M-17 -10 C-20 -24 -11 -29 1 -29 Q18 -28 20 -14 L17 -2 Q12 2 12 7 L9 16 Q3 21 -7 17 L-12 9 L-13 2 Q-18 -1 -17 -10Z'),
 leftSocket:new Path2D('M-15 -12 Q-8 -12 -3 -7 L-5 -1 Q-13 2 -15 -4Z'),
 rightSocket:new Path2D('M3 -7 Q8 -13 16 -13 L15 -4 Q11 1 5 -1Z'),
};
function malkethFace(eyes,flare,spectral=false){
 const bone=spectral?'#82c1a4':'#b6b8a3', rim=spectral?'#beecd5':'#dbd8bc';
 figureFill(MALKETH.skull,figurePaint(-16,-3,16,-11,[[0,'#526a61'],[.42,bone],[.74,rim],[1,bone]]));
 figureFill(MALKETH.leftSocket,'#101d20');figureFill(MALKETH.rightSocket,'#101d20');
 line([[-14,-15],[-8,-14],[-3,-10]],rim,1.2);
 line([[3,-10],[8,-15],[15,-16]],rim,1.2);
 poly([[-3,3],[0,-4],[3,2],[1,6]],'#253733');
 line([[-10,5],[-7,9],[2,11],[10,7]],'#465c50',1.7);
 for(let i=0;i<4;i++)line([[-6+i*3.7,10],[-6+i*3.7,14]],'#607268',.85);
 if(eyes>.02)for(const x of[-8,9]){
   alpha(eyes,()=>oval(x,-6.7,2.05,1.43,'#e8fff3',x*.028));
   glow(JADE,x,-6.7,13+flare*16,10+flare*12,eyes*.68);
 }
}
function paintedMalketh(eyes,crown,flare){
 const image=cutoutImage('people/malketh');
 if(!image)return false;
 const width=111,height=width*image.height/image.width;
 g.rotate(crown*.035);
 g.drawImage(image,-width*.5,4-height,width,height);
 if(eyes>.02){
   alpha(eyes,()=>oval(-6,14-height,2,.93,'#e5ffea'));
   glow(JADE,-6,14-height,14+flare*12,9+flare*12,eyes*.72);
 }
 if(crown<.5)paintedCrown(0,8-height,1,1);
 return true;
}
function malkethGhost(x,y){
 const image=cutoutImage('portraits/malketh-ghost');
 if(!image){at(x,y,-3.2,3.2,()=>malkethFace(1,.2,true));crownAt(x-2,y-80,2.45);return;}
 g.save();
 g.filter='sepia(30%) hue-rotate(78deg) brightness(1.15)';
 g.drawImage(image,x-51,y-81,102,91);
 g.restore();
 paintedCrown(x-8,y-66,2.4,1);
 glow(JADE,x-18,y-45,26,24,.6);
}
const skull=(x,y,s,c,k,e=0,d=1)=>at(x,y,s*d,s,()=>{disc(0,-7,9,c);box(-4,-3,11,8,c);disc(4.6,-7,2.8,k);disc(-2,-7,2.6,k);line([[-1,2],[-1,5]],k,1.2);line([[2.5,2],[2.5,5]],k,1.2);if(e)glow(JADE,3,-7,12,10,e)});
function tent(x,y,w,h,c,l){poly([[x-w,y],[x,y-h],[x+w,y]],c);poly([[x-w,y],[x,y-h],[x-w*.35,y]],l);poly([[x-w*.02,y],[x,y-h*.72],[x+w*.3,y]],'#160d14')}
function tree(x,y,h,c,i){line([[x,y],[x+(R(i)-.5)*20,y-h]],c,9+R(i)*8);for(let k=0;k<5;k++){const q=.35+k*.13,s=k%2?1:-1;line([[x+(R(i)-.5)*20*q,y-h*q],[x+s*(26+R(i+k)*36),y-h*(q+.14)],[x+s*(40+R(i+k)*46),y-h*(q+.24)]],c,4.5-k*.5)}}
function fire(x,y,s,t,k=0,soft=false){const f=i=>1+.16*Math.sin(t*(7+i*2.3)+i);glow(k>.5?JADE:LAMP,x,y-40*s,230*s,190*s,.62+.05*Math.sin(t*9));
 line([[x-34*s,y],[x+30*s,y-12*s]],'#1a0f14',9*s);line([[x+34*s,y],[x-30*s,y-12*s]],'#1a0f14',9*s);
 [[30,82,'#e8623c','#1f8f6c'],[21,58,'#ffab4f','#6fe3b0'],[11,34,'#fff0b8','#e8fff3']].forEach(([w,h,a,b],i)=>{
   const H=h*s*f(i),W=w*s,l=Math.sin(t*4+i)*6*s,color=mx(a,b,k);
   g.beginPath();g.moveTo(x-W,y-4*s);g.bezierCurveTo(x-W*1.3,y-H*.45,x-W*.2,y-H*.5,x+l,y-H);
   g.bezierCurveTo(x+W*.4,y-H*.55,x+W*1.3,y-H*.4,x+W,y-4*s);g.closePath();
   if(soft){
     const flame=g.createLinearGradient(0,y-H,0,y);
     flame.addColorStop(0,'transparent');flame.addColorStop(.28,color);
     flame.addColorStop(.78,soften(color,'#fff3b7',.16));flame.addColorStop(1,mx('#a64c25','#2b8c75',k));
     g.fillStyle=flame;
   }else g.fillStyle=color;
   g.fill();
 })}
const seal=(x,y,s,a,b)=>at(x,y,s,s,()=>{disc(0,0,15,a);poly([[-8,8],[-8,-6],[-4,-6],[-4,-2],[-2,-2],[-2,-9],[2,-9],[2,-2],[4,-2],[4,-6],[8,-6],[8,8]],b)});

const SCENES={
home(t,a){const fl=.94+.06*Math.sin(t*8)*Math.sin(t*5.3),L=ez(a.legend||0);
 const returning=!!st.d, hearth=201;
 box(-hw-5,-900,hw*2+10,2600,'#271b26');
 const painted=backdrop('home',-677,-48,1340,856);
 if(painted){
   const shade=g.createLinearGradient(-677,0,663,0);
   shade.addColorStop(0,'#271b26');shade.addColorStop(.115,'rgba(39,27,38,0)');
   shade.addColorStop(.885,'rgba(39,27,38,0)');shade.addColorStop(1,'#271b26');
   box(-677,-48,1340,856,shade);
   if(!returning)for(const [x,y,w,h] of [[-278,249,66,74],[-195,249,66,74],[-278,339,66,79],[-195,339,66,79]]){
     g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
     for(let i=0;i<11;i++){
       const q=(t*.85+R(i+15))%1,xx=x+R(i+4)*w;
       line([[xx-q*10,y+q*h],[xx-q*10-3,y+q*h+11]],'rgba(154,194,208,.53)',1.1);
     }
     g.restore();
   }
 }else{
 wash(168,578,740,610,[[0,'#bd7549'],[.41,'#764935'],[.78,'#4a302e'],[1,'rgba(39,27,38,0)']]);
 for(let i=Math.floor(-hw/66)-1;i*66<hw+66;i++){
   const x=i*66+R(i+87)*9,w=64+(R(i+88)-.5)*18;
   poly([[x,81],[x+w,83],[x+w-4,648],[x-4,644]],'rgba(206,138,78,.044)');
   line([[x,91],[x+2,230],[x,432],[x-4,650]],'rgba(28,15,22,.64)',2.7);
   line([[x+4,94],[x+5,232],[x+4,427],[x,647]],'rgba(236,168,102,.17)',1.6);
   for(let j=0;j<9;j++){
     const k=i*53+j*11,l=x+R(k+50)*52,top=96+R(k+7)*510;
     line([[l,top],[l-2,top+30],[l+1,top+66]],j%2?'rgba(39,23,27,.29)':'rgba(220,156,94,.12)',.8+R(k+12)*1.8);
   }
   if(R(i+32)>.44){
     const y=170+R(i+94)*370;
     oval(x+29,y,4,14,'rgba(44,22,22,.42)',.08);
     oval(x+29,y-1,2,8,'rgba(212,147,94,.21)',.08);
   }
 }
 for(const y of[73,102]){
   box(-hw-5,y,hw*2+10,y===73?26:4,'#2d1c21');
   box(-hw-5,y+3,hw*2+10,2,'#634435');
 }
 box(-hw-5,-900,hw*2+10,974,'#1d1721');
 for(let i=Math.floor(-hw/190)-1;i*190<hw+60;i++){
   const x=i*190;
   poly([[x-17,86],[x+20,86],[x+9,164],[x-8,158]],'#342024');
   poly([[x+10,91],[x+20,86],[x+9,164],[x+4,162]],'#593b31');
 }
 brush(-hw-5,0,hw*2+10,650,.8);
 // hanging herbs and pans
 [[-96,1],[-64,2],[-34,1],[64,3],[98,2]].forEach(([x,k],i)=>{const s=Math.sin(t*.9+i)*2;line([[x,92],[x+s,130]],'#1d0f17',1.6);if(k===3){disc(x+s,146,17,'#7c4a3a');disc(x+s-3,143,12,'#a5644a')}else for(let j=-2;j<3;j++)oval(x+s+j*4,146+Math.abs(j)*-3,3,13,j%2?'#5f6244':'#7b7a4e',j*.18)});
 // window: rain and night
 poly([[-221,223],[-108,230],[-107,362],[-222,365]],'#39242a');
 box(-215,231,107,125,'#9a6547');box(-212,236,98,118,'#211925');
 box(-205,243,84,104,'#294253');
 wash(-157,252,42,104,[[0,'rgba(142,195,215,.62)'],[1,'rgba(84,144,177,0)']]);g.save();g.beginPath();g.rect(-205,243,84,104);g.clip();oval(-150,352,60,26,'#182a38');for(let i=0;i<24;i++){const q=(t*1.7+R(i))%1,x=-212+R(i+4)*100;line([[x-q*14,240+q*110],[x-q*14-3,252+q*110]],'#7fa3b5',1.2)}g.restore();box(-166,243,5,104,'#1d0f17');box(-205,292,84,5,'#1d0f17');box(-220,352,114,9,'#54303a');
 }
 // the story on the wall
 alpha(L,()=>{glow(DARK,-10,300,330,240,.55);glow(LAMP,-10,300,230,170,.35*fl);const c='#1c0d15',k=Math.round(a.kind||0),s=Math.sin(t*1.2)*3;
  if(k===0){at(-10,410,1.15,1.15,()=>{poly([[-46,0],[-46,-150],[-30,-168],[30,-168],[46,-150],[46,0]],c);poly([[-30,0],[-24,-88],[-14,-104],[14,-104],[24,-88],[36,0]],'#a4513b');poly([[-26,0],[-20,-84],[-12,-98],[12,-98],[20,-84],[30,0]],c);disc(s*.3,-112,14,c);poly([[-15,-120],[-20,-146],[-9,-134],[0,-154],[9,-134],[20,-146],[15,-120]],c);disc(-5+s*.3,-113,2.4,'#ffcf8a');disc(5+s*.3,-113,2.4,'#ffcf8a');for(const x of[-96,-74,74,96])poly([[x-8,0],[x-6,-130],[x+6,-130],[x+8,0]],c)})}
  if(k===1){at(-10,300,1.2,1.2,()=>{const f=Math.sin(t*2)*14;poly([[0,10],[-46,-42-f],[-118,-52-f],[-98,-22-f*.5],[-104,4],[-72,-6],[-60,20],[-34,10],[0,34]],c);poly([[0,10],[46,-42-f],[118,-52-f],[98,-22-f*.5],[104,4],[72,-6],[60,20],[34,10],[0,34]],c);g.beginPath();g.moveTo(-10,0);g.bezierCurveTo(-16,-40,10,-50,8,-76);g.lineTo(-2,-90);g.lineTo(12,-86);g.lineTo(34,-78);g.lineTo(40,-70);g.lineTo(22,-68);g.bezierCurveTo(26,-40,10,-20,12,20);g.bezierCurveTo(12,60,-20,70,-44,96);g.bezierCurveTo(-26,60,-16,40,-10,0);g.fillStyle=c;g.fill();disc(16,-78,2.2,'#ffcf8a')})}
  if(k===2){at(-10,400,1.1,1.1,()=>{[[-86,.7,3],[0,1.15,1],[88,.8,5]].forEach(([x,z,i])=>at(x,Math.sin(t*1.1+i)*6-20*z,z,z,()=>{poly([[-52,0],[52,0],[30,26],[8,56],[-14,34],[-36,24]],c);poly([[-9,0],[-7,-104],[0,-140],[7,-104],[9,0]],c);poly([[-28,0],[-26,-50],[-21,-68],[-16,-50],[-14,0]],c);poly([[16,0],[18,-36],[23,-52],[28,-36],[30,0]],c);box(-2,-92,4,8,'#ffcf8a')}))})}});
 // Hearth and floor are part of the painting when it has loaded.
 if(!painted){
 box(112,310,190,347,'#3a252b');
 masonry(109,312,190,340,45,35,['#855a48','#402b32','#a97453'],28);
 poly([[96,314],[310,309],[320,320],[317,339],[99,339]],'#503236');
 line([[99,317],[311,313],[318,320]],'#bf8457',3);
 g.beginPath();g.moveTo(136,651);g.lineTo(136,515);g.bezierCurveTo(140,432,259,434,266,513);g.lineTo(269,651);g.closePath();g.fillStyle='#3c252a';g.fill();
 for(let i=0;i<=8;i++){
   const a=Math.PI+i*Math.PI/8,b=a+.028,ex=a+.35;
   poly([[201+64*Math.cos(b),519+68*Math.sin(b)],[201+79*Math.cos(b),519+83*Math.sin(b)],[201+79*Math.cos(ex),519+83*Math.sin(ex)],[201+62*Math.cos(ex),519+68*Math.sin(ex)]],i%2?'#986448':'#80513f');
 }
 g.beginPath();g.moveTo(146,653);g.lineTo(146,516);g.bezierCurveTo(151,444,251,446,257,514);g.lineTo(259,653);g.closePath();g.fillStyle='#261721';g.fill();
 wash(205,595,81,96,[[0,'rgba(173,68,24,.58)'],[.8,'rgba(86,32,23,.21)'],[1,'rgba(86,32,23,0)']]);
 line([[201,480],[201,520]],'#0f070b',3);g.beginPath();g.arc(201,536,20,0,3.2);g.closePath();g.fillStyle='#0f070b';g.fill();
 const floor=g.createLinearGradient(0,639,0,710);floor.addColorStop(0,'#664436');floor.addColorStop(1,'#241a23');
 ground(640,floor);
 for(let i=Math.floor(-hw/94)-1;i*94<hw+100;i++){
   const x=i*94;line([[x,641],[x*1.16-12,714]],'#3d2829',2);
   line([[x+2,644],[(x+2)*1.16-12,714]],'#79543b',.7);
 }
 brush(-hw-5,640,hw*2+10,75,.83);
 }
 const grate=painted?638:640,flameHeight=68*fl;
 if(propCutout('hearth',hearth-43,grate-flameHeight,86,flameHeight)){
   glow(LAMP,hearth-1,grate-22,91,83,.79*fl);
   glow(EMBER,hearth+2,grate-18,47,39,.26+.12*Math.sin(t*6));
 }else fire(hearth,grate,painted?.83:.98,t);
 if(painted){
   glow(LAMP,hearth,597,147,138,.41*fl);
   oval(57,655,42,7,'rgba(32,15,24,.33)');
   oval(-122,656,76,10,'rgba(32,15,24,.34)');
 }
 glow(LAMP,170,650,260,40,.4*fl);
 if(returning){
   // The adult returns to the same building, now occupied by a different family.
   box(-208,577,53,80,'#513c34');oval(-181,577,28,7,'#886752');
   person(45,652,1.11,{d:-1,c:['#557273','#34474d','#b6b48c'],skin:'#cc9779',hair:'#372822',style:'long',apron:'#a6aa84',arm:[[15,-69],[23,-62]]},t);
   person(-173,646,.53,{d:1,c:['#647087','#3a4359','#a9a4a1'],hair:'#9b653e',pose:'sit',bow:.58},t);
   at(115,653,1,1,()=>{
     oval(0,0,40,5,'rgba(34,19,26,.45)');oval(0,-12,29,13,'#683e30',.08);
     oval(18,-15,15,7,'#9b6744',.12);oval(27,-21,10,10,'#835137',.15);
     oval(30,-27,4,7,'#3e2a2b',.24);oval(34,-18,8,4,'#bd8861');disc(41,-18,2.5,'#37222a');
   });
   const age=ADULT;ADULT=1;
   hero(-55,650,1.08,{d:1,nocoat:1},t);
   ADULT=age;
   embers(t,hearth,56,606,212,.54);
   return;
 }
 // The supper group grows around its floor line, with space beside the hearth for Skip.
 const familyScale=hw<310?1.23:1.16;
 at(0,652,familyScale,familyScale,()=>{g.translate(0,-652);
 if(!propCutout('bench',-168,596,145,58)){
   box(-160,596,58,6,'#2a161c');line([[-154,600],[-156,650]],'#2a161c',6);line([[-108,600],[-106,650]],'#2a161c',6);
   box(-77,608,53,6,'#4e3229');line([[-71,613],[-72,652]],'#3d2723',5);line([[-31,613],[-31,651]],'#412921',5);
 }
 const u=ez(a.coat||0);
 person(-137,652,1.12,{d:1,c:['#59747a','#344956','#bfba99'],sprite:'mother',figure:'mother',skin:'#d8a286',legs:'#2f434c',hair:'#5a2f22',style:'bun',pose:'sit',apron:'#d9c3a3',arm:[[16,-64-u*8],[30,-58-u*34]],held:()=>{at(30,-58-u*34,1,1,()=>{const w=Math.sin(t*1.7)*2;g.beginPath();g.moveTo(-14,-6);g.lineTo(20,-8);g.lineTo(26+w,30+u*32);g.quadraticCurveTo(6,24+u*34,-16+w,32+u*28);g.closePath();g.fillStyle='#a13338';g.fill();poly([[8,-8],[20,-8],[26+w,30+u*32],[14+w,28+u*32]],'#ea7a50');line([[2,-2],[4,18+u*20]],'#5c1d2b',2)})}},t);
 hero(-49,650,1,{d:1,sprite:'boy',nocoat:1,pose:'sit',arm:[[14,-62],[27,-54]]},t);
 person(71,652,1.16,{d:-1,c:['#876747','#52382f','#d5a06a'],sprite:'father',figure:'father',skin:'#ce9577',legs:'#3a2a28',hair:'#3a2320',beard:'#3a2320',ph:2,belt:'#2a1a1c',arm:[[20,-74+Math.sin(t*1.9)*3],[33,-88+Math.sin(t*1.9)*7]]},t);
 if(!propCutout('supper-table',-39,567,122,89)){
 const oak=figurePaint(-38,591,61,599,[[0,'#53332a'],[.57,'#7e5338'],[1,'#9e6945']]);
 poly([[-48,592],[-39,586],[60,586],[66,591],[64,599],[-47,601]],oak);
 line([[-46,593],[-8,592],[63,592]],'#aa7750',1.1);
 for(const x of[-38,48]){
   poly([[x,600],[x+8,600],[x+6,656],[x,655]],'#4b3229');
   line([[x+6,606],[x+4,651]],'#724a34',1.25);
 }
 brush(-47,588,110,10,.43);
 oval(-16,587,15,4.3,'#a48260');oval(-16,586,10,2.1,'#674331');
 oval(28,585,14,7,figurePaint(18,587,39,578,[[0,'#815538'],[.65,'#b08253'],[1,'#c49160']]));
 line([[23,580],[25,584]],'#795439',1.1);line([[31,580],[34,583]],'#795439',1.1);
 poly([[3,573],[13,573],[12,588],[6,589]],'#697874');oval(8,573,5,.85,'#a49e8e');
 }
 });
 embers(t,hearth,60,600,230,.7);
},
gate(t,a){const n=a.night||0,G=ez(a.gate||0),B=ez(a.broken||0),E=a.army||0;
 sky(mx('#4f93a8','#071318',n),mx('#a8cfc4','#12302f',n),mx('#fbe0a8','#3b6b5a',n));
 const span=Math.max(hw+6,755);
 const valley=backdrop(n>.5?'gate-night':'gate',-span,-60,span*2,759);
 if(!valley){
   stars(n,t);
   if(n<.5){disc(-150,150,38,'#fff3cf');glow(WHITE,-150,150,150,150,.6)}
   clouds(t,mx('#ffffff','#1d423c',n),.4);
   ridge(470,60,.0062,1.1,mx('#8db7a4','#1d443c',n));ridge(540,36,.0092,2.2,mx('#6f9a74','#143229',n));
 }
 if(valley&&n<.5)wash(-127,538,500,140,[[0,'rgba(235,204,153,.2)'],[1,'rgba(235,204,153,0)']]);
 const smoke=a.smoke||0;
 for(let i=0;i<16;i++){
   const q=(t*.05+i/16)%1,x=-190+q*q*108+Math.sin(q*11+i)*12,y=530-q*380;
   glow(SMOKE,x,y,20+q*81,27+q*55,smoke*(.6-q*.49));
 }

 const W=[mx('#b9a287','#1b2c2c',n),mx('#8c7568','#101e20',n),mx('#e8d3a8','#4d8573',n)],dk=mx('#4a3a3e','#070f11',n);
 // Walls and buttresses keep the opening, curtain and winch in the same coordinates.
 const mortar=mx('#82776b','#122427',n);
 const period=n>.5?'night':'day',wallName=`gate-masonry-${period}`;
 const paintedWall=!!cutoutImage(wallName);
 const stones=(x,y,w,h,step,row,seed)=>{
   const surface=gateTexture(wallName,step*4.3,row*5.8);
   if(surface){box(x,y,w,h,surface);return}
   box(x,y,w,h,mortar);
   masonry(x,y,w,h,step,row,[n>.5?'#2b4745':'#c4a88a',n>.5?'#14272b':'#816b68',W[2]],seed);
 };
 const cren=(x,y,w)=>{for(let i=x;i<x+w-6;i+=26){box(i,y-18,16,20,W[0]);box(i,y-18,3,20,W[2])}};
 stones(-20,370,hw+45,292,56,30,19);cren(-20,372,hw+30);
 box(-20,372,hw+40,12,dk);box(-20,373,hw+40,4,W[0]);
 for(const[x,w,y]of[[-46,54,250],[214,64,220],[470,70,240]]){
   stones(x,y,w,662-y,35,27,x);alpha(paintedWall ? .52 : 1,()=>box(x,y,5,662-y,W[2]));box(x+w*.78,y,w*.22,662-y,'rgba(26,24,35,.36)');
   cren(x-6,y,w+16);box(x-6,y,w+12,10,W[1]);
   poly([[x+w*.36,y+48],[x+w*.52,y+39],[x+w*.58,y+71],[x+w*.37,y+74]],dk);
 }
 // gatehouse
 stones(12,276,196,384,44,25,62);
 alpha(paintedWall ? .52 : 1,()=>box(12,276,9,384,W[2]));box(176,276,32,384,'rgba(30,22,32,.3)');
 cren(4,276,216);box(4,276,212,10,W[1]);box(4,277,212,3,W[2]);
 for(const y of[303,450]){box(12,y,196,6,dk);box(12,y,196,2,W[2]);}
 // the lord's window
 const cur=ez(a.curtain||0);box(76,316,68,78,dk);box(81,321,58,68,mx('#ffe3a0','#ffd27a',n));glow(LAMP,110,355,70,70,.35+.35*n);
 if(cur<.98&&n<.5||n>.5&&(a.lord||0)<.1&&B<.1){g.save();g.beginPath();g.rect(81,321,58,68);g.clip();person(108,462,.92,{...LOOKS.perrin,d:-1,sprite:'perrin',arm:[[14,-72],[19,-92]]},t);g.restore()}
 const cw=29*cur+4;box(81,321,cw,68,'#8c2f3f');box(139-cw,321,cw,68,'#8c2f3f');for(let i=0;i<3;i++){box(83+i*cw/3,321,1.6,68,'#5c1d2b');box(139-cw+i*cw/3+2,321,1.6,68,'#5c1d2b')}box(70,392,80,7,W[2]);
 seal(110,424,1,mx('#8c2f3f','#4a1d28',n),W[2]);
 // arch and portcullis
 for(let i=0;i<9;i++){
   const angle=Math.PI+Math.PI*i/9,b=angle+.035,c=angle+Math.PI/9-.025;
   const tone=paintedWall?mx(W[0],W[2],i%2 ? .23 : .42):i%2?W[0]:W[2];
   poly([[110+51*Math.cos(b),507+39*Math.sin(b)],[110+72*Math.cos(b),507+59*Math.sin(b)],[110+72*Math.cos(c),507+59*Math.sin(c)],[110+51*Math.cos(c),507+39*Math.sin(c)]],tone);
 }
 for(const x of[41,162])for(let y=504;y<655;y+=25){
   poly([[x,y],[x+17,y-1],[x+17,y+23],[x,y+24]],y%3?W[0]:W[2]);
   box(x,y,17,2,W[2]);
 }
 g.save();g.beginPath();g.moveTo(58,662);g.lineTo(58,506);g.quadraticCurveTo(110,430,162,506);g.lineTo(162,662);g.closePath();g.fillStyle=mx('#6e5a4a','#0a1416',n);g.fill();g.clip();
 if(a.school){
   box(58,467,104,194,'#a8c9d4');
   poly([[58,562],[162,549],[162,661],[58,661]],'#90a977');
   box(96,541,62,47,'#ece3ca');poly([[89,542],[125,521],[163,541]],'#78899c');
   for(const x of[100,114,128,142])box(x,550,5,19,'#789db3');
   glow(AZURE,112,570,84,118,.55);
 }else if(n<.5){box(58,560,104,102,'#d8c08c');box(70,540,26,60,'#a8795a');poly([[64,542],[83,520],[102,542]],'#8c4a3c');box(116,546,30,60,'#b98d63')}else glow(LAMP,110,640,90,110,.6*B);
 const py=466-190*(1-G),br=B;for(let i=0;i<6;i++){const x=64+i*18.6,tw=(R(i)-.5)*60*br,dy=br*(60+R(i+3)*90);line([[x+tw*.3,py-20+dy],[x+tw,py+198+dy]],dk,6,'butt');if(br<.1)poly([[x-4,py+196],[x,py+206],[x+4,py+196]],dk)}
 if(br<.3)for(let i=0;i<6;i++)box(58,py+i*34,104,5,dk);
 g.restore();
 if(B>.02&&B<.98)for(let i=0;i<14;i++)alpha(1-B,()=>disc(110+(R(i)-.5)*(120+B*260),640-R(i+5)*B*170,8+R(i)*18,W[2]));
 if(B>.5)for(let i=0;i<9;i++)poly([[60+i*12,662],[64+i*12,650-R(i)*14],[74+i*12,662]],dk);
 // Bram's guardroom and the wheel
 box(176,470,52,66,dk);if(n<.5){box(180,474,44,58,'#7a5a48');g.save();g.beginPath();g.rect(180,474,44,58);g.clip();person(210,578,.86,{d:-1,sprite:'gate-bram',c:['#657e88','#384854','#b6c2bf'],figure:'bram',beard:'#786052',style:'helm',tear:1,arm:[[16,-70],[25,-76+Math.sin(t*3)*4*(G<.99?1:0)]]},t);g.restore();at(184,506,1,1,()=>{g.rotate(-G*5);g.beginPath();g.arc(0,0,17,0,TAU);g.strokeStyle='#3b2620';g.lineWidth=5;g.stroke();for(let i=0;i<4;i++){g.rotate(.785);line([[-22,0],[22,0]],'#3b2620',3)}})}
 // guards on the wall
 for(const[x,i]of[[34,1],[186,2],[260,3],[310,4],[370,5],[430,6],[540,7]]){
   const y=i<3?276:372;
   g.save();if(n>.5)g.filter='brightness(.57) saturate(.72)';
   person(x,y,.42,{d:-1,sprite:'gate-guard',c:['#5f7588','#33424f','#a3b7bd'],style:'helm',ph:i,arm:[[14,-70],[20,-62]],held:()=>line([[20,-10],[20,-150]],dk,4)},t);
   g.restore();
 }
 // ground and road
 const track=gateTexture(`gate-track-${period}`,475,225);
 ground(652,track||mx('#716f4c','#0e201d',n));
 alpha(track ? .26 : 1,()=>poly([[55,652],[166,652],[-60,1000],[-540,1000]],mx('#bc9d72','#233830',n)));
 if(!track)for(let i=0;i<115;i++){
   const x=(R(i+652)*2-1)*hw,y=652+R(i+640)*50,k=1+(y-652)*.13;
   oval(x,y,k*(.8+R(i+13)*1.2),k*.23,R(i+17)>.45?W[1]:W[2],-.14);
 }
 if(!track){
   brush(-hw-5,652,hw*2+10,55,.8);
   if(n<.5)grass(mx('#5d6a44','#0f201d',n),t,664);
 }
 // people
 if(a.crowd>.5&&n<.5){const run=ez(a.run||0),C=[['#7a8c5a','#4c5a3e','#b9bb7c'],['#a86a4a','#6b4037','#dc9a66'],['#6d7f96','#43506a','#a4b5bd'],['#8c5a72','#573750','#c08a94']];
  const villagers=['gate-worker','gate-basket','town-elder','town-seller'];
  for(let i=0;i<9;i++){const k=(t*(run>.1?.16:.035)+R(i))%1,x=-hw-30+k*(hw+70),pz=run>.1?'run':'stand';if(x<48||G<.7)person(Math.min(x,G>.6?44-R(i)*150:x),650+R(i+5)*10,.86+R(i+2)*.12,{d:1,sprite:villagers[i%4],c:C[i%4],hair:['#3b2420','#6b4a2c','#2a1a1c'][i%3],style:['short','long','bun','cap'][i%4],pose:pz,walk:1,ph:i,arm:run>.1?[[18,-74],[26,-90]]:null},t)}}
 if(a.family>.5&&n<.5){const sh=ez(a.shield||0),rn=(a.run||0)>.2,p=rn?'run':undefined,X=-100;
  person(X-54+sh*20,672,1.12,{d:sh>.5?-1:1,sprite:sh>.5||rn?'gate-mother-shield':'gate-mother',c:['#59747a','#344956','#bfba99'],figure:'mother',skin:'#d8a286',hair:'#5a2f22',style:'bun',pose:p,walk:rn?1:0,apron:'#d9c3a3',ph:1,arm:sh>.5?[[20,-84],[34,-86]]:null},t);
  person(X-96-sh*14,674,1.18,{d:sh>.5?-1:1,sprite:sh>.5||rn?'gate-father-shield':'gate-father',c:['#876747','#52382f','#d5a06a'],figure:'father',skin:'#ce9577',hair:'#3a2320',beard:'#3a2320',pose:p,walk:rn?1:0,ph:2,belt:'#2a1a1c',arm:sh>.5?[[20,-78],[36,-74]]:null},t);
  if(!a.nohero)hero(X+16,674,1.02,{d:sh>.5?-1:1,pose:p,walk:.6},t)}
 if(E>.05){const lx=ez(a.lord||0);if(PATH==='d')dragonHead(-151,389,1.07,t,{d:-1,eye:1,jaw:.1});
  if(PATH!=='d')for(let r=0;r<2;r++)for(let i=0;i<Math.ceil(hw/46);i++)host(-176-i*46-r*20,642+r*22,.72+r*.12,1,1,t,R(i+r*30));
  alpha(ez((a.lanterns||0)*1.5),()=>{for(let i=0;i<5;i++){const x=150+i*32;person(x-60,668+R(i)*8,.94,{d:-1,sprite:'gate-lantern',c:[['#54604a','#2b3630','#c98a4a'],['#6b4a3f','#38262a','#e09a5c']][i%2],style:['cap','bun','long','short'][i%4],ph:i,arm:[[18,-80],[24,-98]],held:()=>{box(19,-122,10,14,'#ffdf9a');glow(LAMP,24,-114,44,44,.9)}},t)}});
  if(lx>.02&&!(a.lanterns>.6)){const rr=ez(a.lordrun||0);alpha(lx*(1-rr*.0),()=>person(66-lx*46+rr*(hw+60),672,1.02,{...LOOKS.perrin,d:rr>.05?1:-1,c:['#c7b9ae','#79737b','#e3d4bd'],robe:rr<.05,legs:'#d9a58c',pose:rr>.05?'run':(a.kneel||0)>.5?'kneel':undefined,bow:(a.kneel||0)*.35,style:'cap',hat:'#d8d0c4',arm:[[16,-72],[26,-76]]},t))}
  hero(-104,676,1.12,{d:1,cr:1,walk:0},t);drift(look().mist,t,.2,620,5)}
 if(track){
   const fade=g.createLinearGradient(0,662,0,689);
   fade.addColorStop(0,'rgba(18,15,23,0)');fade.addColorStop(1,'#120f17');
   box(-hw-5,662,hw*2+10,27,fade);
 }else grass(mx('#2f3b2c','#060d0d',n),t,686);
 ground(track?689:684,'#120f17');alpha(ez(a.dark||0),()=>box(-hw-5,-900,hw*2+10,3000,'#0a0608'));
},
field(t,a){const e=a.eve||0,r=ez(a.rise||0);
 sky(mx('#1b2b40','#2a4a5e',e),mx('#6b4a5c','#c9695a',e),mx('#c98a72','#f9c98c',e));
 const span=Math.max(hw+10,630), painted=backdrop('field',-span-63,-59,span*2+95,850);
 if(painted){
   const shade=g.createLinearGradient(0,0,0,649);
   shade.addColorStop(0,'rgba(19,21,39,.78)');shade.addColorStop(.57,'rgba(31,28,49,.45)');shade.addColorStop(1,'rgba(30,19,31,.77)');
   alpha(1-e*.85,()=>box(-hw-5,-900,hw*2+10,2600,shade));
   for(const [x,y] of [[204,420],[218,428],[238,426]])glow(LAMP,x,y,22,18,.74-e*.42);
 }else{
 stars(.8-e*.5,t);clouds(t,mx('#8a5a62','#f0a07c',e),.4);
 ridge(480,60,.0062,1.1,mx('#584055','#a5604f',e));
 // the keep, warm and shut
 at(150,520,.42,.42,()=>{const w=mx('#33273a','#5d3a42',e);ridge;poly([[-420,160],[-260,20],[260,10],[420,160]],w);box(-200,-120,400,160,w);box(-240,-240,80,280,w);box(160,-270,90,310,w);box(-60,-220,130,260,w);for(const[x,y,W]of[[-200,-120,400],[-246,-240,92],[154,-270,102],[-66,-220,142]])for(let i=0;i<W-10;i+=26)box(x+i,y-16,15,18,w);for(const[x,y]of[[-206,-180],[-20,-160],[22,-160],[196,-200],[-110,-60],[90,-60],[-20,-90]]){box(x,y,16,26,'#ffd98a');glow(LAMP,x+8,y+13,46,46,.8)}});
 ridge(560,28,.0098,.6,mx('#3f2f42','#7a4648',e));
 }
 // Burned silhouettes and their smoke are foreground landmarks.
 const rebuild=st.node==='dyn'&&!!st.c&&!st.d&&e>.95&&!a.wagon;
 for(const[x,s,i]of[[-196,1,1],[-120,.8,2],[-300,1.2,3],[330,1,4],[440,1.2,5],[-420,1,6]]){
  if(rebuild&&i===1){
    at(x,629,1,1,()=>{
      box(-35,-69,69,71,'#4d3838');poly([[-43,-65],[-1,-103],[43,-65]],'#382c35');
      line([[-43,-65],[-1,-103],[43,-65]],'#966a55',2);box(-15,-49,22,32,'#e6a068');
      glow(LAMP,-3,-35,50,57,.63);line([[52,2],[22,-63]],'#694936',3);line([[65,0],[34,-65]],'#694936',3);
      for(let j=0;j<5;j++)line([[50-j*6,-9-j*10],[61-j*6,-10-j*10]],'#815941',2);
      person(29,-40,.6,{d:-1,c:['#586879','#303a4b','#a19178'],hair:'#736050',figure:'bram',arm:[[12,-70],[25,-91]]},t);
    });
    continue;
  }
  at(x,628,s,s,()=>{const c='#241923';poly([[-34,0],[-34,-44],[-22,-52],[-20,-30],[-4,-62],[2,-40],[16,-58],[18,-20],[34,-34],[34,0]],c);line([[-30,-40],[0,-82],[8,-70]],c,5);line([[32,-30],[14,-60]],c,5);if(e<.5)glow(LAMP,0,-6,40,20,.6+.15*Math.sin(t*5+i))});
  for(let j=0;j<8;j++){
    const q=(t*.04+j/8+i*.13)%1;
    glow(SMOKE,x+q*q*70+Math.sin(q*8+i)*12,592-q*247,16+q*46,19+q*37,(.48-q*.4)*(1-e*.8));
  }
 }
 if(!painted)ground(630,mx('#30232c','#54343a',e));drift(HAZE,t,.16,600,5);
 if((a.wagon||0)>.02)alpha(ez(a.wagon),()=>{at(140,664,1.08,1.08,()=>{poly([[-62,-34],[58,-34],[66,-62],[-70,-62]],'#5a3a34');poly([[-66,-58],[62,-58],[66,-62],[-70,-62]],'#e09a5c');g.beginPath();g.moveTo(-10,-62);g.quadraticCurveTo(-14,-124,26,-124);g.quadraticCurveTo(66,-124,62,-62);g.closePath();g.fillStyle='#d9c3a3';g.fill();g.beginPath();g.moveTo(30,-124);g.quadraticCurveTo(66,-124,62,-62);g.lineTo(44,-62);g.quadraticCurveTo(50,-110,30,-124);g.fillStyle='#9a7f78';g.fill();for(const x of[-40,40]){g.beginPath();g.arc(x,-22,21,0,TAU);g.strokeStyle='#2a1a1f';g.lineWidth=5;g.stroke();for(let i=0;i<4;i++)line([[x+Math.cos(i*.785)*20,-22+Math.sin(i*.785)*20],[x-Math.cos(i*.785)*20,-22-Math.sin(i*.785)*20]],'#2a1a1f',2.6)}});
  person(92,602,1,{d:-1,c:['#6d6a45','#40402f','#e0b56c'],style:'cap',hat:'#3a3128',beard:'#a89a88',pose:'sit',arm:[[18,-72],[30,-70]]},t)});
 // graves, one stone at a time
 const n=Math.round((a.stones||0)*10);
 for(const k of[0,1]){const x=-58+k*82;oval(x,664,40,9,'#1f151c');if(r>.4)oval(x,660,36,10*cl(n/4+.4),'#3a2830');const m=Math.max(0,k?n-5:Math.min(5,n));const st=[[-20,658,11],[18,658,11],[-3,655,13],[-12,644,10],[8,642,11]];st.slice(0,m).forEach(([dx,y,w],i)=>{oval(x+dx,y,w,w*.7,'#5c4c58');oval(x+dx-2,y-2,w*.75,w*.45,mx('#8a7480','#c98a72',e))});if(m===5){at(x,642,1,1,()=>{g.rotate((k?.04:-.05));box(-3,-44,6,40,'#4a332f');box(-12,-34,24,5,'#4a332f')})}}
 if(r<.98)alpha(1-r,()=>{at(-20,664,1,1,()=>{g.beginPath();g.moveTo(-60,0);g.quadraticCurveTo(-46,-34,-10,-30);g.quadraticCurveTo(40,-34,58,0);g.closePath();g.fillStyle='#a13338';g.fill();g.beginPath();g.moveTo(-60,0);g.quadraticCurveTo(-46,-34,-10,-30);g.quadraticCurveTo(-30,-14,-30,0);g.closePath();g.fillStyle='#5c1d2b';g.fill()})});
 alpha(r,()=>{const w=a.wagon>.5;if(w||n>=10)hero(-126,668,1.08,{d:1,bow:n>=10&&!w?.35:0},t);else hero(-128+(n%2)*8,668,1.08,{d:1,pose:'kneel',bow:.25,arm:[[18,-66],[28,-50+(n%2)*8]]},t)});
 if(st.node==='dyn'&&st.c&&!st.d&&a.wagon)for(const x of[-58,24]){
   line([[x+4,660],[x+16,653]],'#52634d',1.6);
   for(let i=0;i<4;i++)disc(x+12+i*2,653+Math.sin(i)*3,1.9,'#d5b8a6');
 }
 grass('#120f17',t,684);ground(682,'#120f17');
},
hill(t,a){const o=ez(a.open||0);
 box(-hw-5,-900,hw*2+10,2600,'#171f25');
 const moonlit=backdrop('hill',-534,-50,1250,781);
 if(moonlit){
   const sides=g.createLinearGradient(-534,0,716,0);
   sides.addColorStop(0,'#171f25');sides.addColorStop(.12,'rgba(23,31,37,0)');
   sides.addColorStop(.88,'rgba(23,31,37,0)');sides.addColorStop(1,'#171f25');
   box(-534,-50,1250,781,sides);
   const dusk=g.createLinearGradient(0,569,0,687);dusk.addColorStop(0,'rgba(18,15,23,0)');dusk.addColorStop(1,'#120f17');
   box(-hw-5,569,hw*2+10,133,dusk);
 }else{
 sky('#0f2a33','#2b4f55','#8a9c86');stars(.7,t);const m=[-20,232];glow(WHITE,m[0],m[1],380,380,.5);disc(...m,136,'#f1efd6');for(const[x,y,r]of[[-60,-40,32],[-20,-76,19],[40,-50,25],[-84,20,17],[70,10,15]])disc(m[0]+x,m[1]+y,r,'#d5d6bb');clouds(t,'#6f8f88',.35);
 ridge(480,70,.0062,1.1,'#3f6466');ridge(540,40,.0085,3.4,'#2f4d52');
 poly([[-330,700],[-262,560],[-236,500],[-222,430],[-190,408],[-182,374],[196,374],[214,400],[238,412],[250,480],[320,590],[420,700]],'#243a42');poly([[-182,374],[-110,374],[-128,420],[-150,440],[-146,500],[-190,560],[-300,660],[-262,560],[-236,500],[-222,430],[-190,408]],'#3f6163');
 at(-12,376,1.12,1.12,()=>{const A='#1a2c34',L='#b9c7a8';box(-152,-8,304,9,A);box(-144,-16,288,9,A);box(-144,-16,288,2.5,L);[-104,-104,-104,-104,-104,-104,-62,-104,-38].forEach((h,i)=>{const x=-128+i*32;poly([[x-8,-16],[x-6.4,h],[x+6.4,h],[x+8,-16]],A);poly([[x-8,-16],[x-6.4,h],[x-3.4,h],[x-4,-16]],L);if(h===-104)box(x-10,h-5,20,6,A)});poly([[-142,-109],[-142,-126],[54,-126],[62,-116],[50,-109]],A);poly([[84,-109],[82,-120],[112,-125],[113,-109]],A);box(-142,-126,192,2.5,L);poly([[-148,-126],[-6,-172],[12,-166],[4,-154],[24,-150],[18,-138],[34,-126]],A);poly([[-148,-126],[-6,-172],[-6,-168],[-132,-127]],L)});
 for(const[x,h]of[[-290,190],[-330,140],[340,200],[-560,210],[600,230],[640,170]])tree(x,650,h,'#16262d',x+900);
 poly([[-hw-9,1010],[-hw-9,636],[-120,634],[-52,628],[-34,560],[-22,500],[2,462],[20,428],[74,414],[150,420],[186,446],[206,500],[232,540],[250,610],[hw+9,630],[hw+9,1010]],'#15242b');poly([[-52,628],[-34,560],[-22,500],[2,462],[20,428],[74,414],[40,440],[18,482],[4,520],[-6,580],[-10,630]],'#2c474c');
 }
 if(moonlit)oval(103,637,136,15,'rgba(7,12,15,.59)');
 at(100,632,1,1,()=>{const A='#2c434a',L='#8fae9c',K='#0d181d';box(-88,-10,176,14,K);box(-88,-10,176,3,L);box(-72,-150,144,134,A);masonry(-72,-150,144,134,40,24,['#465353','#273641','#73847a'],5);poly([[72,-150],[72,-16],[44,-16],[44,-150]],K);box(-31,-134,62,117,'#05100f');glow(JADE,0,-40,50,70,.5*o);const w=31*(1-o*.86);for(const s of[-1,1]){const x=s<0?-31:31-w;box(x,-134,w,117,'#1d3036');box(s<0?x+w-2:x,-134,2,117,L)}for(const x of[-58,58]){poly([[x-10,-18],[x-8,-140],[x+8,-140],[x+10,-18]],K);poly([[x-10,-18],[x-8,-140],[x-3,-140],[x-4,-18]],L);box(x-13,-148,26,9,A)}box(-84,-166,168,19,A);box(-84,-166,168,3,L);poly([[-92,-166],[0,-208],[92,-166]],A);poly([[-92,-166],[0,-208],[0,-203],[-74,-167]],L);skull(-1,-176,1,L,K,.5*o);glow(JADE,0,-50,130,110,.35*o)});
 hero(-96,644,1.06,{d:1,hood:1,lamp:1},t);drift(MIST,t,.3,610,7);grass('#0b1519',t,684);ground(682,'#120f17');
},
stairs(t,a){const d=ez(a.down||0);box(-hw-5,-900,hw*2+10,2600,'#0a1316');const px=d*60,py=d*90;
 wash(-185,65,390,540,[[0,'rgba(169,185,159,.35)'],[.56,'rgba(43,75,68,.27)'],[1,'rgba(43,75,68,0)']]);
 for(let i=-2;i<7;i++){
   const x=i*183-px*.55;
   poly([[x-24,-180],[x+12,-190],[x+47,620],[x+13,680]],'#112227');
   line([[x+11,-190],[x+37,570]],'#29433f',2);
 }
 brush(-hw-5,0,hw*2+10,750,.14);
 for(let i=0;i<9;i++)poly([[-hw-9,-60+i*92],[hw+9,-60+i*92+hw*.5],[hw+9,-60+i*92+hw*.5+5],[-hw-9,-60+i*92+5]],'#0f1d20');
 poly([[-hw-20,-200],[-hw-20,60],[-170,120],[-240,-200]],'#5a7a72');glow(WHITE,-250,20,220,260,.5*(1-d*.6));
 g.beginPath();g.moveTo(-hw-60,1200);let y0=300;for(let i=-9;i<17;i++){const x=-60+i*62,y=520+i*40;g.lineTo(x-px,y-40-py);g.lineTo(x+62-px,y-40-py)}g.lineTo(hw+400,1200);g.closePath();g.fillStyle='#1b2e31';g.fill();
 for(let i=-9;i<17;i++){
   const x=-60+i*62-px,y=480+i*40-py;
   poly([[x,y],[x+62,y],[x+62,y+37],[x+5,y+32]],'#243c40');
   line([[x,y+3],[x+10,y+1],[x+29,y+4],[x+61,y+1]],'#668077',2);
   line([[x+5,y+31],[x+60,y+37]],'#0e1f24',1.5);
 }
 brush(-hw-5,410,hw*2+10,280,.16);
 // those who came before, all facing the way out
 [[-3,0],[1.1,1],[3,2],[4.2,3],[6,4],[-5.4,5],[8,6]].forEach(([i,k])=>{const x=-30+i*62-px,y=480+Math.floor(i)*40-py;at(x,y,-1,1,()=>{g.rotate(-.1);const c=['#5b7a78','#7a5a52','#4f6a5a'][k%3];poly([[-34,0],[-22,-22],[8,-34],[24,-26],[30,0]],c);poly([[8,-34],[24,-26],[30,0],[18,0]],'#22383a');line([[18,-26],[38,-14],[52,-16]],'#c9d3bb',5);skull(30,-34,1.05,'#d5dcc4','#101c1e');if(k%2)line([[-20,-6],[-52,-30]],'#7f9c90',4)})});
 hero(-44+d*62*1.0,440+d*40-py*.0+0,1.0,{d:1,hood:1,lamp:1,walk:d>.02&&d<.98?.8:.1},t);
 glow(JADE,hw*.75,760,300,240,.22+.3*d);drift(MIST,t,.14,560,5);const G=g.createLinearGradient(0,590,0,700);G.addColorStop(0,'rgba(18,15,23,0)');G.addColorStop(1,'#120f17');box(-hw-5,590,hw*2+10,112,G);ground(700,'#120f17');
},
lich(t,a){const e=ez(a.eyes||0),c=ez(a.crown||0),f=ez(a.flare||0),le=ez(a.lean||0)*(1-c),h=ez(a.hush||0),near=ez(a.near||0);
 box(-hw-5,-900,hw*2+10,2600,'#080e15');
 const crypt=backdrop('lich',-835,-73,1450,837);
 if(crypt){
   const edge=g.createLinearGradient(-835,0,615,0);
   edge.addColorStop(0,'#080e15');edge.addColorStop(.15,'rgba(8,14,21,0)');edge.addColorStop(.86,'rgba(8,14,21,0)');edge.addColorStop(1,'#080e15');
   box(-835,-73,1450,837,edge);
 }else{
 wash(72,390,740,560,[[0,mx('#294e49','#3a7867',f)],[.5,'#1c3235'],[1,'rgba(14,24,29,0)']]);
 // Ribbed bays recede toward the darker edges of the crypt.
 for(const [x,s] of [[-650,.92],[-455,.85],[-276,.77],[-118,.72],[284,.78],[464,.85],[650,.92]]){
   at(x,649,s,s,()=>{
     const stone=g.createLinearGradient(-49,0,45,0);
     stone.addColorStop(0,'#101922');stone.addColorStop(.29,'#3a5650');stone.addColorStop(.58,'#253a3d');stone.addColorStop(1,'#101923');
     poly([[-63,0],[-62,-25],[-48,-35],[-42,-460],[-55,-480],[-55,-509],[54,-510],[52,-477],[40,-458],[45,-31],[61,-21],[61,0]],stone);
     poly([[-61,-21],[-48,-34],[43,-36],[60,-22],[57,-18],[-57,-17]],'#405953');
     for(let y=-449;y<-35;y+=51){line([[-41,y],[8,y+4],[42,y-2]],'#182a2f',1.5);line([[-38,y+2],[7,y+6]],'#45594f',.8);}
     line([[-29,-450],[-32,-74],[-43,-32]],'#556c61',2);
   });
   g.beginPath();g.moveTo(x,298);g.bezierCurveTo(x+4,120,x+75,125,x+100,30);
   g.bezierCurveTo(x+122,131,x+192,150,x+192,298);g.strokeStyle='#12242b';g.lineWidth=21;g.stroke();
   g.strokeStyle='#39544f';g.lineWidth=2.5;g.stroke();
 }
 brush(-hw-5,5,hw*2+10,649,.78);
 // Stone steps and the carved back of the throne.
 poly([[-73,652],[-36,606],[186,606],[226,652]],'#293f40');box(-36,606,222,8,'#506d61');
 poly([[-36,608],[-12,576],[161,576],[186,608]],'#23363b');box(-12,576,173,7,'#536b61');
 const throne=g.createLinearGradient(-24,180,162,522);
 throne.addColorStop(0,'#557168');throne.addColorStop(.27,'#314b4b');throne.addColorStop(.73,'#152930');throne.addColorStop(1,'#0d1b26');
 poly([[-11,583],[-28,154],[-4,120],[8,70],[32,129],[76,36],[115,126],[143,72],[152,119],[178,151],[159,582]],throne);
 poly([[16,547],[8,189],[27,158],[43,170],[74,102],[105,167],[126,151],[148,183],[135,547]],'#152a31');
 line([[16,547],[8,189],[27,158],[43,170],[74,102],[105,167],[126,151],[148,183],[135,547]],'#49685c',2);
 line([[-7,572],[-23,158],[-7,131],[8,78]],'#688375',3);
 for(let i=0;i<7;i++)skull(6+i*23,181+(i%2)*12,1.05,'#5f7c6e','#111e26',.12+.3*f);
 }
 for(const x of[-78,230]){line([[x,650],[x,520]],'#0c1a1c',7);poly([[x-24,520],[x+24,520],[x+14,536],[x-14,536]],'#0c1a1c');fire(x,520,.48,t+x,1);if(h)glow(DARK,x,480,120,140,h*.7)}
 // the king
 if(crypt)oval(79,565,77,10,'rgba(9,15,18,.48)');
 at(76,crypt?548:584,crypt?1.49:1.72,crypt?1.49:1.72,()=>{const sl=c,b=Math.sin(t*.9)*.8*(1-c);g.translate(-le*10,sl*18);
  if(paintedMalketh(e,c,f))return;
  const cloth=figurePaint(-45,-68,46,-64,[[0,'#354b46'],[.38,'#283d3c'],[.68,'#52685a'],[1,'#304845']]);
  figureFill(MALKETH.cloak,cloth);
  g.save();g.clip(MALKETH.cloak);brush(-48,-108,96,115,.52);g.restore();
  figureFill(MALKETH.collar,figurePaint(-24,-94,27,-87,[[0,'#263c3c'],[.63,'#738471'],[1,'#435a50']]));
  line([[-30,-83],[-12,-79],[3,-71],[17,-77],[30,-82]],'#9c9976',1.6);
  for(const x of[-25,-12,14,30])line([[x*.57,-72],[x*.88,-46],[x,-4]],'#213638',2);
  oval(3,-71,4.3,5.2,'#827b58',.18);disc(4,-72,1.7,'#adbb90');
  for(const d of[-1,1])at(d*41,-27,d,1,()=>{
    line([[0,5],[4,-18],[-4,-41]],'#213939',13);
    line([[3,-24],[3,-13],[0,-5]],'#53685d',2.1);
    oval(0,1,5.8,5.4,'#819285');
    for(let i=0;i<3;i++)line([[-3+i*3.1,1],[-4+i*3.3,10],[-1+i*3.4,14]],'#b6b79d',1.55);
  });
  at(-2-le*6,-118+b+sl*16,1,1,()=>{g.rotate(-le*.14+sl*.5);
   malkethFace(e,f);
   if(c<.5){at(0,-19,1.35,1.2,()=>crownAt(0,0,1));glow(JADE,0,-32,40,30,.4+.4*f)}})});
 if(f)glow(JADE,76,380,420,360,.3*f*(1-c));
 if(!crypt){
   ground(652,'#122128');
   box(-hw-5,650,hw*2+10,3,'#344843');
   for(let i=Math.floor(-hw/70)-1;i*70<hw+80;i++){
     const x=i*70;line([[x,652],[x*1.2,687]],'#1e3439',1.3);
   }
   brush(-hw-5,652,hw*2+10,32,.74);
 }
 if(near<.98&&c<.1)glow(LAMP,-120+near*40,640,160,40,.3);
 hero(-150+near*62,664,1.12,{d:1,lamp:c<.1,cr:c,hood:c<.05&&!near},t);
 embers(t,76,420,620,460,.5*(1-h)+.5*f+c*.4,JADE);alpha(h*.45,()=>box(-hw-5,-900,hw*2+10,3000,'#040809'));drift(MIST,t,.12,600,5);ground(684,'#120f17');
},
hall(t,a){const w=a.walk||0,LN=1500,off=w*LN,moving=a._mv||0;box(-hw-5,-900,hw*2+10,2600,'#081214');
 const corridor=cutoutImage('crypt-hall');
 if(corridor){
   const width=972,first=Math.floor((off*.5-hw-5)/width);
   for(let i=first,x=i*width-off*.5;x<hw+5;i++,x+=width){
     // Mirror every other section so each arch joins its reflection.
     if(i%2)at(x+width,0,-1,1,()=>g.drawImage(corridor,0,-26,width+1,820));
     else g.drawImage(corridor,x,-26,width+1,820);
   }
 }else{
 const G=g.createLinearGradient(0,60,0,650);G.addColorStop(0,'#0a1719');G.addColorStop(1,'#1d4640');box(-hw-5,0,hw*2+10,660,G);
 wash(0,460,hw*.95,445,[[0,'rgba(97,151,127,.26)'],[1,'rgba(31,65,64,0)']]);
 const P=190;for(let i=-1;i<hw*2/P+2;i++){const x=-hw+i*P-((off*.5)%P);box(x,-40,36,700,'#0c1b1d');box(x,-40,7,700,'#295049');
  box(x+7,-35,7,682,'#1b3837');
  for(let y=137;y<650;y+=57){line([[x-3,y],[x+36,y+1]],'#09171c',2);line([[x+1,y+3],[x+11,y+3]],'#4b6155',1);}
  poly([[x-8,642],[x+45,642],[x+49,657],[x-12,657]],'#203638');
  g.beginPath();g.moveTo(x+36,282);g.quadraticCurveTo(x+113,115,x+P,282);g.strokeStyle='#102326';g.lineWidth=19;g.stroke();g.strokeStyle='#294440';g.lineWidth=2.2;g.stroke();const q=((i*7+Math.floor(off*.5/P)*7)%3+3)%3;if(q===1){box(x+100,300,28,90,'#0a1719');glow(JADE,x+114,340,60,80,.25)}}
 brush(-hw-5,25,hw*2+10,629,.18);
 ground(652,'#0b1718');box(-hw-5,650,hw*2+10,3,'#2c5a50');
 for(let i=-Math.ceil(hw/88);i<Math.ceil(hw/88);i++){
   const x=i*88-off%88;
   line([[x,654],[x*1.15,706]],'#192f31',2);
 }
 }
 const dx=LN+30-off;if(dx<hw+200){glow(WHITE,dx+70,480,260,340,.7);box(dx,250,140,404,'#dfe9cf');poly([[dx-30,240],[dx+4,240],[dx+4,654],[dx-30,654]],'#0c1b1d');poly([[dx+136,240],[dx+170,240],[dx+170,654],[dx+136,654]],'#0c1b1d');poly([[dx-40,240],[dx+70,176],[dx+180,240]],'#0c1b1d');disc(dx+100,340,30,'#fffbe6')}
 wash(30,674,550,39,[[0,'rgba(68,131,114,.14)'],[1,'rgba(68,131,114,0)']]);
 for(let r=0;r<2;r++){const N=26;for(let i=0;i<N;i++){const wx=90+i*56+r*26-off,seen=-46;let x=wx,d=-1,e=.95,o={eye:'#fff3e0'},s=r?1.02:.8,y=r?654:634;
   if(wx<seen){const k=cl((seen-wx)/70),b=-118-((i*37+r*19)%Math.max(230,hw-60));x=Math.max(wx,b);d=k>.45?1:-1;e=1;o={walk:moving*(x>wx+1?1:0)};}else if(wx<120){const k=1-cl((wx-seen)/166);x=wx-8*k}
   if(x>-hw-60&&x<hw+60)dead(x,y,s,d,e,t,R(i+r*40),o)}
  if(r===1)hero(-40,678,1.24,{d:w>=.999&&(a.back||0)>.5?-1:1,cr:1,walk:moving},t)}
 drift(MIST,t,.16,620,6);ground(700,'#120f17');const V=g.createLinearGradient(0,660,0,704);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,660,hw*2+10,44,V);
},
camp(t,a){const k=ez(a.cold||0),d=ez(a.dead||0),e=ez(a.eyes||0),f=ez(a.flee||0),en=ez(a.enter||0),ch=ez(a.chest||0);
 sky('#0c1826',mx('#26364a',look().sky[0],k),mx('#5c4a50',look().sky[1],k));
 const span=Math.max(hw+5,535),painted=backdrop('bandit-camp',-span,-67,span*2,790);
 if(painted){
   alpha(k*.52,()=>box(-hw-5,-68,hw*2+10,795,look().sky[0]));
 }else{
 stars(.9,t);disc(-130,215,30,'#efe6cc');glow(WHITE,-130,215,120,120,.4);
 ridge(520,46,.0085,2.4,mx('#22303c','#143a35',k));box(-hw-5,548,hw*2+10,40,mx('#3b5363',look().water,k));for(let i=0;i<20;i++)box(((R(i)*hw*2+t*8)%(hw*2))-hw,554+R(i+4)*28,30+R(i)*50,1.8,mx('#8fa3a5','#a6f5d0',k));
 ridge(590,10,.012,1,mx('#1c222b','#0f2925',k));
 for(let i=-Math.ceil(hw/29);i<=Math.ceil(hw/29);i++){
   const x=i*29+R(i+99)*27,h=80+R(i+22)*135;
   line([[x-4,579],[x+2,579-h]],mx('#283743','#1b3837',k),1.4+R(i+6)*2);
   if(i%3===0)tree(x,584,h+29,mx('#263541','#17312d',k),i+66);
 }
 wash(-111,473,hw*.9,245,[[0,'rgba(141,155,154,.22)'],[1,'rgba(141,155,154,0)']]);
 for(let i=0;i<Math.ceil(hw/34)*2;i++){const x=-hw+i*34+R(i)*20;if(Math.abs(x-30)>60)tree(x,612,190+R(i)*150,mx('#141a22','#0a1c19',k),i)}
 }
 if(PATH==='n')for(let i=0;i<Math.ceil(hw*2/40);i++){const x=-hw+20+i*40+R(i)*12;if(d<.02)alpha(e,()=>{const y=520+R(i+3)*26;disc(x,y,1.9,'#c9ffe4');disc(x+7,y,1.9,'#c9ffe4');glow(JADE,x+3,y,18,12,.9)});else alpha(d*1.6,()=>dead(x,616+d*4,.62,x<30?1:-1,1,t,R(i)))}
 if(!painted){
   tent(-196,628,70,92,'#4a3a3c','#8c5f4c');tent(196,626,84,112,'#54383c','#b06f4e');tent(-360,630,80,104,'#443338','#8c5f4c');tent(380,630,76,96,'#443338','#8c5f4c');
   ground(626,mx('#30262b',look().ground,k));
 }
 wash(34,633,308,83,[[0,'rgba(213,119,61,.43)'],[.46,'rgba(174,99,62,.17)'],[1,'rgba(174,99,62,0)']]);
 if(!painted)for(let i=0;i<70;i++){
   const x=(R(i+31)*2-1)*hw,y=625+R(i+37)*57,w=2+R(i+5)*10;
   poly([[x-w,y],[x,y-2-R(i)*4],[x+w,y],[x+w*.65,y+2]],mx('#493039','#142322',k));
 }
 if(!painted)brush(-hw-5,626,hw*2+10,61,.83);
 const C=[['#5c4a44','#33272b','#c9804e'],['#6b3f38','#3a2228','#dd8a55'],['#4c5046','#2a2d2b','#b98f55'],['#5a4256','#33253a','#c0786a']],raised=ez(a.raised||0);
 const bandits=['bandit-hood','bandit-brown','bandit-sage','bandit-plum','bandit-brown','bandit-hood','bandit-sage','bandit-plum'];
 // spit
 const fx=34;line([[fx-54,650],[fx-46,560],[fx-54,548]],'#1a0f14',5);line([[fx+54,650],[fx+46,560],[fx+54,548]],'#1a0f14',5);line([[fx-60,562],[fx+60,562]],'#1a0f14',4);
 fire(fx,652,.95+(PATH==='d'?k*.5:0),t,PATH==='n'?k:0,painted);
 oval(fx,560,32,13,painted?figurePaint(fx,548,fx,575,[[0,'#ba7955'],[.39,'#905337'],[1,'#4b281f']]):'#7a3f30');oval(fx-2,555,26,7,'#b8623f');disc(fx+34,558,9,'#7a3f30');
 for(let i=0;i<8;i++){const bx=[-86,-52,96,128,164,-250,290,340][i],y=[646,640,648,644,652,650,650,648][i],s=.98,D=bx<fx?1:-1;
  if(raised>.02&&PATH==='s'){}else if(raised>.02){alpha(raised,()=>dead(bx,y+4,.86,-1,1,t,R(i),{hood:1,noshield:1,c:'#1a1518',b:'#3a2a2c',l:'#7a6a62'}))}
  else if(f<.97)alpha(1-f*f,()=>person(bx+f*(hw+90)*(i%3?1:-1)*(.6+R(i)*.6),y,s,{d:f>.02?(i%3?1:-1):D,sprite:f>.02?(i%2?'bandit-brown':'bandit-sage'):bandits[i],walk:f>.02?1:0,c:C[i%4],style:['hood','short','cap','bald'][i%4],hat:'#2a1a1c',beard:i%2?'#3a2420':null,pose:f>.02?'run':[1,0,0,1,0,1,0,1][i]?'sit':undefined,ph:i,belt:'#1a0f14',arm:[[15,-68],[24,-76-(i%3)*6]],held:()=>{if(i%3===0&&f<.02)box(21,-90,8,11,'#b98f55');if(i%3===1)line([[24,-60],[30,-108]],'#8b8f9c',3.4)}},t))}
 // Rusk
 if(raised>.02&&PATH==='s'){for(let i=0;i<40;i++){const q=(t*.07+R(i))%1,X=(R(i+3)-.5)*460+q*160*(R(i)-.5),Y=640-q*560,f=Math.sin(t*13+i)*7;poly([[X-13,Y-f],[X,Y-2],[X+13,Y-f],[X+3,Y+3],[X,Y+8],[X-3,Y+3]],'#0c1016')}}
 else if(raised>.02)alpha(raised,()=>dead(116,668,1.16,-1,1,t,.4,{hood:1,noshield:1,c:'#241318',b:'#5c2a2a',l:'#b0694c'}));
 else alpha(1-f*1.2,()=>person(116+f*170,668,1.3,{d:f>.05?1:-1,sprite:f>.05?'rusk-running':'rusk',walk:f>.05?1:0,c:['#7a2f2a','#41191e','#f0884e'],style:'short',hair:'#b5532f',beard:'#b5532f',fat:7,belt:'#d9a24a',legs:'#2a1a20',pose:f>.05?'run':undefined,arm:e>.5?[[14,-72],[20,-66]]:[[18,-76],[30,-86+Math.sin(t*2)*4]],held:()=>{if(e<.5){box(26,-103,10,14,'#d9a24a')}line([[-16,-40],[-26,-6]],'#8b8f9c',5)}},t));
 if(ch>.02)alpha(ch,()=>at(-6,672,1.1,1.1,()=>{box(-34,-30,68,30,'#4a2c26');box(-34,-30,68,5,'#d9a24a');poly([[-36,-32],[-30,-58],[30,-58],[36,-32]],'#6b4034');for(let i=0;i<9;i++)oval(-26+i*6.5,-32-(i%3)*3,6,4,i%2?'#e9e4d0':'#b9bcb8');for(const x of[-14,14]){disc(x,-42,12,'#a8895a');seal(x,-40,.5,'#8c2f3f','#f3ead2')}glow(WHITE,0,-36,70,40,.35)}));
 if(PATH==='d'&&d>.02)dragonHead(-60+(1-d)*-60,330-(1-d)*420,1.5,t,{d:-1,eye:1,jaw:.35+.1*Math.sin(t*2),fire:0});
 if(PATH==='s'&&e>.02)for(let i=0;i<22;i++){const X=-190+i*22+R(i)*12,Y=470-R(i+5)*150+(1-e)*160+Math.sin(t*1.6+i)*6;at(X,Y,1,1,()=>{g.rotate(1.57+(X-60)*-.002+Math.sin(t+i)*.05);poly([[-6,-3],[26,-3],[36,0],[26,3],[-6,3]],'#cfe0ee');box(-10,-6,4,12,'#6b4a3c');box(-20,-2,11,4,'#4a332f')});glow(AZURE,X,Y,30,30,.35*e)}
 if(PATH==='n'&&d>.02)for(let i=0;i<Math.ceil(hw/52)+1;i++)alpha(d*1.4,()=>dead(-hw-40+(i*52)+d*30-20>-150?-170-i*3:-hw-40+i*52+d*30,662+(i%2)*10,.98,1,1,t,R(i+9),{walk:d<.96?1:0}));
 if(st.node==='dyn'&&st.c&&!st.d&&f>.94&&e<.02){
   who2('pell',40,666,1.12,-1,t);
   line([[50,648],[70,559]],'#785346',4);
   poly([[43,649],[54,652],[52,665],[40,669],[38,657]],'#858783');
   for(const x of[2,104,172])oval(x,674,28,6,'#543b37');
 }
 hero(-116-(1-en)*130,674,1.14,{d:1,cr:1,walk:en>.02&&en<.97?1:0},t);
 embers(t,fx,90,600,330,.8,k>.5?look().glow:LAMP);if(k)drift(look().mist,t,.3*k,600,7);
 if(painted){
   const fade=g.createLinearGradient(0,660,0,690);
   fade.addColorStop(0,'rgba(18,15,23,0)');fade.addColorStop(1,'#120f17');
   box(-hw-5,660,hw*2+10,30,fade);
 }else grass('#0a0d12',t,686);
 ground(painted?690:684,'#120f17');
},
throne(t,a){const s=ez(a.sit||0),b=ez(a.bram||0),kn=ez(a.bkneel||0),su=ez(a.sun||0),bd=ez(a.bdead||0);
 const G=g.createLinearGradient(0,0,0,650);G.addColorStop(0,mx('#1d2230','#33303c',su));G.addColorStop(1,mx('#4a3a44','#8a5a50',su));box(-hw-5,-900,hw*2+10,2600,mx('#1d2230','#33303c',su));box(-hw-5,0,hw*2+10,660,G);
 const width=Math.max(hw*2+10,980,(hw-87)/.356),left=92-width*.644,top=-36,height=810;
 const painted=backdrop('old-court',left,top,width,height);
 if(painted){
   alpha((1-su)*.55,()=>box(-hw-5,-40,hw*2+10,835,'#222132'));
   if(PATH==='d'){
     for(const [l,r] of [[.148,.187],[.284,.322]]){
       const x0=left+l*width,x1=left+r*width,xm=(x0+x1)/2;
       const bottom=top+.58*height,shoulder=top+.375*height,crown=top+.317*height;
       g.save();g.beginPath();g.moveTo(x0,bottom);g.lineTo(x0,shoulder);
       g.quadraticCurveTo(x0,crown,xm,crown);g.quadraticCurveTo(x1,crown,x1,shoulder);
       g.lineTo(x1,bottom);g.closePath();g.clip();
       dragonHead(xm-113,top+height*.54+Math.sin(t*.7)*6,1.55,t,{d:-1,eye:1,jaw:0});
       g.restore();
     }
   }
 }else{
 masonry(-hw-5,102,hw*2+10,538,77,43,[su>.5?'#776053':'#4d4650',su>.5?'#50393f':'#322934',mx('#5d5261','#9a7762',su)],104);
 const vault=g.createLinearGradient(0,66,0,629);
 vault.addColorStop(0,'rgba(23,19,31,.8)');vault.addColorStop(.57,'rgba(27,22,33,.12)');vault.addColorStop(1,'rgba(32,22,31,.38)');
 box(-hw-5,70,hw*2+10,574,vault);
 for(const x of[-430,-242,-84,216,391,595]){
   const beam=g.createLinearGradient(x-17,0,x+27,0);
   beam.addColorStop(0,'#41353e');beam.addColorStop(.22,mx('#6c5f60','#b28b6b',su));beam.addColorStop(.57,'#594748');beam.addColorStop(1,'#32252f');
   poly([[x-18,88],[x+20,86],[x+18,610],[x+26,641],[x-26,641],[x-17,610]],beam);
   box(x-30,635,58,7,'#3a2c35');
 }

 for(const x of[-520,-330,-140,280,470]){g.beginPath();g.moveTo(x-34,470);g.lineTo(x-34,230);g.quadraticCurveTo(x,160,x+34,230);g.lineTo(x+34,470);g.closePath();g.fillStyle=mx('#8a7a82','#ffe0a0',su);g.fill();box(x-2.5,180,5,290,'#241c28');box(x-34,320,68,5,'#241c28');box(x-42,468,84,9,'#241c28');glow(WHITE,x,330,110,190,.2+.3*su)}
 for(let i=-6;i<8;i++){const x=i*150;box(-hw-5,90,hw*2+10,16,'#1b1620');poly([[x-10,106],[x+10,106],[x+44,60],[x-44,60]],'#1b1620')}
 // banners
 for(const x of[-40,190]){poly([[x-30,120],[x+30,120],[x+30,330],[x,306],[x-30,330]],'#5c2430');poly([[x-30,120],[x-20,120],[x-20,324],[x-30,330]],'#9a4a48');seal(x,200,1.3,'#3a1720','#d9b27c')}
 if(PATH==='d'){const q=(t*.03)%1.6;for(const X of[-330,-140]){g.save();g.beginPath();g.moveTo(X-34,470);g.lineTo(X-34,230);g.quadraticCurveTo(X,160,X+34,230);g.lineTo(X+34,470);g.closePath();g.clip();dragonHead(-60+0*q,380+Math.sin(t*.7)*8,1.9,t,{d:-1,eye:1,jaw:0});g.restore();box(X-2.5,180,5,290,'#241c28');box(X-34,320,68,5,'#241c28')}}
 ground(640,mx('#33262e','#5c3a3a',su));
 for(let i=-Math.ceil(hw/88);i<Math.ceil(hw/88);i++){
   const x=i*88;line([[x,641],[x*1.18-10,700]],'#372933',1.3);
 }
 poly([[-20,640],[150,640],[60,1000],[-420,1000]],'#6b2a34');
 line([[-19,641],[-400,991]],'#a86253',3);line([[149,641],[55,994]],'#96554e',3);
 brush(-hw-5,640,hw*2+10,57,.8);
 // light falling from the windows
 for(const x of[-520,-330,-140])alpha(.10+.24*su,()=>poly([[x-30,240],[x+34,240],[x+330,690],[x+190,690]],'#ffe0a0'));
 // dais and chair
 poly([[-14,668],[8,636],[172,636],[194,668]],'#453039');box(8,636,164,5,mx('#8a6a62','#f0b878',su));
 poly([[48,636],[42,400],[62,372],[90,392],[118,372],[138,400],[132,636]],'#3a2228');poly([[48,636],[42,400],[62,372],[64,400],[56,410],[60,636]],mx('#8a5a4a','#e8a060',su));box(58,560,66,20,'#8c2f3f');for(const x of[42,122])box(x,528,18,12,'#5a3634');seal(90,430,1.1,'#5c2430','#d9b27c');
 }
 if(s<.5)hero(-60+s*180,668,1.14,{d:1,cr:1,walk:s>.02?1:0},t);else hero(92,634,1.26,{d:-1,cr:1,sprite:ADULT?'corin-court':'corin-youth-court',pose:'sit',arm:[[14,-64],[24,-52]]},t);
 if(su)glow(WHITE,70,560,190,170,(painted ? .14 : .45)*su);
 // Bram
 if(bd>.5)dead(-104,674,1.02,1,1,t,.3,{c:'#1c2a35',b:'#3b4a5c',l:'#a3b7bd',noshield:1,hood:0,crest:'#5f7588'});
 else alpha(b*3,()=>person(-hw-40+(hw+40-108)*b,674,1.14,{d:b<.5&&(a._bout||0)?-1:1,c:['#5f7588','#33424f',mx('#a3b7bd','#ffd9a0',su)],style:b>.94?'youth':'helm',sprite:kn>.5?null:'bram',figure:'bram',hair:'#736050',beard:'#7a6a5c',walk:b>.02&&b<.98?1:0,pose:kn>.5?'kneel':undefined,bow:kn*.4,belt:'#2a1a1c',arm:kn>.5?[[15,-68],[22,-54]]:null},t));
 if((a.keys||0)>.4&&bd<.5)at(-58,676,1,1,()=>{g.beginPath();g.arc(0,-5,8,0,TAU);g.strokeStyle='#e9d6a0';g.lineWidth=2.4;g.stroke();for(const[r,l]of[[.2,24],[.7,21],[-.3,22]]){line([[7,-3],[7+Math.cos(r)*l,-3+Math.sin(r)*l*.4]],'#e9d6a0',3)}glow(WHITE,8,-4,34,20,.4)});
 embers(t,-100,400,640,300,.35+.3*su,WHITE);ground(690,'#120f17');const V=g.createLinearGradient(0,664,0,694);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,664,hw*2+10,32,V);
},
map(t,a){atlasWater(t);
 const land=(p,c,e)=>{g.beginPath();p.forEach((q,i)=>{const n=p[(i+1)%p.length],mxx=(q[0]+n[0])/2,my=(q[1]+n[1])/2;i?g.quadraticCurveTo(q[0],q[1],mxx,my):g.moveTo(mxx,my)});const n=p[0],m=p[1];g.quadraticCurveTo(n[0],n[1],(n[0]+m[0])/2,(n[1]+m[1])/2);g.closePath();g.fillStyle=c;g.fill();g.save();g.clip();brush(-230,75,455,583,.35);g.restore();g.strokeStyle=e;g.lineWidth=3;g.stroke()};
 const E='#6e5a44',X=1;land([[-215,190],[-120,110],[20,130],[110,90],[205,150],[214,300],[204,420],[200,530],[70,640],[-20,612],[-120,650],[-206,560],[-190,430],[-220,310]],'#b99a68',E);
 land([[-205,200],[-120,122],[0,142],[-20,240],[-90,290],[-200,300]],'#a89070',E);land([[10,142],[110,102],[196,160],[204,300],[90,300],[0,240]],'#9c9a72',E);land([[-196,330],[-90,310],[-70,430],[-110,520],[-196,540],[-180,430]],'#c2a878',E);land([[90,330],[200,330],[196,430],[190,520],[120,590],[96,480]],'#ad8a60',E);
 const p=.5+.5*Math.sin(t*2);glow(JADE,0,420,150,140,.35+.2*p);land([[-70,330],[10,290],[84,340],[66,480],[0,560],[-84,520],[-60,430]],'#a13338','#ffd9a0');
 const lab=(s,x,y,c='#2c1f1c',z=17)=>{
   g.font=`700 ${z}px Almendra,Georgia,serif`;g.textAlign='center';g.lineJoin='round';g.lineWidth=2.5;
   g.strokeStyle=c==='#2c1f1c'?'#d7b98e':'#27414a';g.strokeText(s,x,y);
   g.fillStyle=c;g.fillText(s,x,y);
 };
 for(const[x,y,s]of[[-150,190,1],[-118,178,1.3],[-84,196,1],[-52,186,.8]]){poly([[x-20*s,y+16],[x,y-24*s],[x+20*s,y+16]],'#6b5a50');poly([[x-20*s,y+16],[x,y-24*s],[x-4*s,y+16]],'#e9dfc4')}lab('The snow line',-104,238);
 const cas=(x,y,s,c)=>at(x,y,s,s,()=>{box(-18,-16,36,18,c);box(-22,-28,10,30,c);box(12,-28,10,30,c);box(-5,-24,10,26,c);for(const q of[-22,-16,12,18])box(q,-32,4,5,c)});
 cas(110,200,1.1,'#5a4a50');lab('Highmark',110,226);cas(-134,420,.9,'#5a4a50');lab('Westfold',-134,446);cas(146,440,.95,'#5a4a50');lab('Rivermouth',146,466);line([[64,250],[92,320],[82,420],[92,520],[60,640]],'#4f7f86',5);
 cas(0,410,1.5,'#2c0f16');at(0,360,1,1,()=>{line([[0,4],[0,-44]],'#1d0a10',3);const w=Math.sin(t*3)*4;poly([[0,-44],[34,-38+w],[28,-30+w],[34,-20+w],[0,-22]],'#0c1716');crownAt(14,-27+w*.5,.42)});lab('Your valley',0,446,'#ffe9cf',21);
 for(const[x,y,s]of[[-170,662,.7],[-196,690,.5]])0;at(170,600,1,1,()=>{for(const[x,y,s]of[[-20,4,.8],[24,10,.55]]){oval(x,y,26*s,9*s,'#a89070');poly([[x-3*s,y-2],[x,y-34*s],[x+3*s,y-2]],'#5a4a50')}lab("The wizards' isles",-14,32,'#cfe0d2',15)});
 clouds(t,'#ffffff',.10);
 ground(690,'#120f17');
}
};

// move the camera closer on wide screens, where there's room: [most zoom, half-width that must stay in view]
const CAM={home:[1.5,235],field:[1.25,260],camp:[1.2,300],throne:[1.15,300],lich:[1.1,260]};
for(const n in CAM){const f=SCENES[n],[m,w]=CAM[n];SCENES[n]=(t,a)=>{const z=Math.max(1,Math.min(m,hw/w));g.save();g.translate(0,672*(1-z));g.scale(z,z);f(t,a);g.restore();if(z>1)ground(688,'#120f17')}}
