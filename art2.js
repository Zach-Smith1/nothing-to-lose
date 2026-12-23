// Pictures for chapter two: the conquest map, eight lands with their rulers, the court, the tower and the sickroom.
// ---- the map. Lands are cells around these points; tap picks the nearest one.
const SEEDS={snow:[-128,170],high:[40,165],abbey:[168,232],west:[-150,325],valley:[4,335],east:[166,392],fen:[-120,488],river:[24,500],king:[146,560]};
const ISLE=[[-215,140],[-120,70],[0,96],[110,72],[214,130],[226,290],[210,420],[222,560],[120,652],[0,622],[-110,652],[-212,560],[-196,440],[-228,300]];
const ISLEPATH=()=>{g.beginPath();ISLE.forEach((q,i)=>{const n=ISLE[(i+1)%ISLE.length],a=(q[0]+n[0])/2,b=(q[1]+n[1])/2;if(!i){const l=ISLE[ISLE.length-1];g.moveTo((l[0]+q[0])/2,(l[1]+q[1])/2)}g.quadraticCurveTo(q[0],q[1],a,b)});g.closePath()};
const CELLS={};for(const k in SEEDS){let p=[[-260,30],[260,30],[260,690],[-260,690]];const[ax,ay]=SEEDS[k];for(const j in SEEDS)if(j!==k){const[bx,by]=SEEDS[j],mxx=(ax+bx)/2,my=(ay+by)/2,nx=bx-ax,ny=by-ay,f=q=>(q[0]-mxx)*nx+(q[1]-my)*ny,o=[];p.forEach((q,i)=>{const n=p[(i+1)%p.length],u=f(q),v=f(n);if(u<=0)o.push(q);if(u*v<0){const z=u/(u-v);o.push([q[0]+(n[0]-q[0])*z,q[1]+(n[1]-q[1])*z])}});p=o}
 // rough the straight edges so borders look drawn by hand
 const o=[];p.forEach((q,i)=>{const n=p[(i+1)%p.length];for(let s=0;s<6;s++){const z=s/6,x=q[0]+(n[0]-q[0])*z,y=q[1]+(n[1]-q[1])*z;o.push([x+Math.sin(y*.09+x*.05)*4,y+Math.sin(x*.08-y*.06)*4])}});CELLS[k]=o}
const landAt=(x,y)=>{let b=null,d=1e9;for(const k in SEEDS){const q=(SEEDS[k][0]-x)**2+(SEEDS[k][1]-y)**2;if(q<d){d=q;b=k}}return d<95*95?b:null};
const ICON={
 castle(c,l){box(-18,-16,36,18,c);box(-22,-28,10,30,c);box(12,-28,10,30,c);box(-5,-24,10,26,c);for(const q of[-22,-16,12,18])box(q,-32,4,5,c);box(-22,-28,3,30,l)},
 farm(c,l){box(-20,-14,24,16,c);poly([[-24,-14],[-8,-28],[8,-14]],l);line([[16,2],[16,-24]],c,4);at(16,-24,1,1,()=>{for(let i=0;i<4;i++){g.rotate(1.57);poly([[0,0],[14,-3],[14,3]],l)}});for(let i=0;i<5;i++)line([[-22+i*9,8],[-20+i*9,3]],l,2)},
 port(c,l){poly([[-22,-2],[22,-2],[14,8],[-14,8]],c);line([[0,-2],[0,-34]],c,3);poly([[2,-32],[20,-8],[2,-8]],l);poly([[-2,-28],[-14,-8],[-2,-8]],l)},
 fort(c,l){box(-24,-14,48,16,c);for(let i=0;i<5;i++)box(-24+i*10.5,-20,6,7,c);box(-8,-36,16,38,c);for(const q of[-8,-1,5])box(q,-41,4,6,c);box(-8,-36,4,38,l);poly([[8,-40],[8,-54],[22,-47]],l)},
 fen(c,l){for(let i=0;i<7;i++){const x=-22+i*7;line([[x,4],[x+(i%2?3:-2),-14-(i*5%11)]],c,2.4);oval(x+(i%2?3:-2),-18-(i*5%11),2.4,6,l)}line([[-24,8],[24,8]],c,2)},
 abbey(c,l){box(-18,-14,28,16,c);poly([[-22,-14],[-4,-28],[14,-14]],l);box(8,-34,12,36,c);poly([[6,-34],[14,-50],[22,-34]],l);line([[14,-50],[14,-60]],c,2);line([[10,-56],[18,-56]],c,2)},
 snow(c,l){for(const[x,s]of[[-20,.8],[0,1.25],[20,.75]]){poly([[x-18*s,6],[x,-32*s],[x+18*s,6]],c);poly([[x-7*s,-17*s],[x,-32*s],[x+7*s,-17*s],[x+2*s,-12*s],[x-2*s,-18*s]],l)}},
 manor(c,l){box(-24,-16,48,18,c);poly([[-28,-16],[-14,-30],[14,-30],[28,-16]],l);for(const x of[-18,-8,2,12])box(x,-11,5,7,l)},
 palace(c,l){box(-30,-18,60,20,c);for(const[x,h]of[[-26,34],[0,52],[26,34]]){box(x-7,-h,14,h+2,c);poly([[x-10,-h],[x,-h-18],[x+10,-h]],l)}}};
const LICON={valley:'castle',west:'farm',river:'port',high:'fort',fen:'fen',abbey:'abbey',snow:'snow',east:'manor',king:'palace'};
const LNAME={valley:'Your valley',west:'Westfold',river:'Rivermouth',high:'Highmark',fen:'Sallow Fen',abbey:'Greywater',snow:'The snow line',east:'Eastmarch',king:"The King's Seat"};
let MAPV={own:{},sel:null,near:[],foe:0,sworn:{},ppl:{}}; // campaign.js fills this in
// The offshore contours are decorative. SEEDS and landAt still control selection.
const atlasWater=(t)=>{
 const sea=g.createLinearGradient(0,-60,0,699);
 sea.addColorStop(0,'#112d38');sea.addColorStop(.54,'#27515a');sea.addColorStop(1,'#15353f');
 box(-hw-5,-900,hw*2+10,2600,sea);
 for(const [i,scale] of [1.025,1.063,1.103,1.17,1.25,1.38].entries()){
   at(0,354,scale,scale,()=>{
     g.translate(0,-354);ISLEPATH();g.strokeStyle=`rgba(148,187,178,${.27-i*.033})`;
     g.lineWidth=i===0?2:1;g.stroke();
   });
 }
 for(let i=0;i<64;i++){
   const x=(R(i+24)*2-1)*hw,y=25+R(i+91)*650+Math.sin(t*.8+i)*2,w=5+R(i+16)*14;
   line([[x-w,y],[x-w*.3,y-2],[x+w*.3,y-2],[x+w,y]],'rgba(166,203,195,.21)',1);
 }
 brush(-hw-5,10,hw*2+10,689,.24);
};
const atlasTerrain=(k,region)=>{
 const [cx,cy]=SEEDS[k],seed=k.charCodeAt(0)*13;
 g.save();g.beginPath();region.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();
 wash(cx-32,cy-43,128,104,[[0,'rgba(247,226,164,.26)'],[1,'rgba(247,226,164,0)']]);
 wash(cx+44,cy+51,133,94,[[0,'rgba(34,39,34,.25)'],[1,'rgba(34,39,34,0)']]);
 brush(cx-164,cy-167,328,334,.26);
 for(let i=0;i<23;i++){
   const x=cx+(R(seed+i*7)-.5)*230,y=cy+(R(seed+i*9+2)-.5)*238,h=4+R(i+seed)*9;
   if(Math.abs(y-cy)<32&&Math.abs(x-cx)<64)continue;
   if(k==='snow'||k==='high'){
     poly([[x-h,y],[x,y-h*1.75],[x+h,y]],'rgba(49,54,56,.33)');
     poly([[x-h*.48,y-h*.88],[x,y-h*1.75],[x+h*.46,y-h*.88],[x,y-h*1.04]],'rgba(239,228,201,.49)');
   }else if(k==='west'||k==='east'||k==='valley'){
     for(let stripe=0;stripe<3;stripe++){
       const row=y+stripe*3;
       line([[x-h,row],[x-2,row-2],[x+h,row-2.8]],'rgba(75,62,38,.25)',.8);
     }
   }else if(k==='fen'||k==='river'){
     line([[x-h,y+1],[x-h*.4,y-1],[x+h*.4,y-1],[x+h,y]],'rgba(39,74,64,.35)',1);
     if(k==='fen')line([[x+1,y],[x+2,y-h*.6]],'rgba(37,63,53,.43)',1.2);
   }else{
     poly([[x-4,y],[x,y-h],[x+4,y]],'rgba(50,68,45,.37)');
     line([[x,y],[x,y+3]],'rgba(50,68,45,.34)',1);
   }
 }
 g.restore();
};
SCENES.map2=(t,a)=>{atlasWater(t);
 g.save();g.translate(0,8);ISLEPATH();g.fillStyle='#0f262c';g.fill();g.restore();ISLEPATH();g.fillStyle='#b99a68';g.fill();
 g.save();ISLEPATH();g.clip();const base={snow:'#a9a79c',high:'#a08a72',abbey:'#b7a878',west:'#cdae62',valley:'#a13338',east:'#a98563',fen:'#7d8a62',river:'#b0a27c',king:'#c2a070'};
 for(const k in CELLS){const o=MAPV.own[k],sel=MAPV.sel===k;let c=base[k];if(o)c=o.how==='dest'?'#2a1c22':['#5a2028','#7c2830','#a13338','#c04440'][o.mood??2];const p=CELLS[k];poly(p,c);if(o?.how!=='dest')atlasTerrain(k,p);
  if(o&&o.how==='dest')for(let i=0;i<6;i++)glow(LAMP,SEEDS[k][0]+(R(i+k.length)-.5)*90,SEEDS[k][1]+(R(i+3)-.5)*70,14,10,.35+.2*Math.sin(t*4+i));
  if(MAPV.near.includes(k)&&!o)alpha(.10+.10*Math.sin(t*2.4),()=>poly(p,'#ffffff'));
  if(sel)alpha(.22,()=>poly(p,'#ffffff'))}
 for(const k in CELLS){const p=CELLS[k],sel=MAPV.sel===k;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.strokeStyle=sel?'#fff3dc':MAPV.own[k]?'#4a1620':'#6e5a44';g.lineWidth=sel?6:2.4;g.stroke()}
 const river=[[68,298],[79,338],[87,378],[80,420],[73,450],[62,485],[60,520],[68,568],[71,619],[70,660]];
 line(river,'#674f3e',9);line(river,'#558081',6);line(river,'#a1b5a3',1.4);
 g.restore();ISLEPATH();g.strokeStyle='#d5b98b';g.lineWidth=1.6;g.stroke();
 // one lamp for every thousand people who are glad to be there
 for(const k in MAPV.own){const o=MAPV.own[k],n=Math.round((MAPV.ppl[k]||0)*[.15,.45,.8,1.1][o.mood??0]*(o.how==='dest'?0:1));for(let i=0;i<n;i++){const x=SEEDS[k][0]+(R(i*3+k.length*7)-.5)*104,y=SEEDS[k][1]+12+(R(i*5+k.length*3)-.5)*88;disc(x,y,1.7,'#ffe9b0');glow(LAMP,x,y,9,9,.6+.2*Math.sin(t*2+i))}}
 for(const k in SEEDS){const[x,y]=SEEDS[k],o=MAPV.own[k],d=o&&o.how==='dest';at(x,y,1.05,1.05,()=>{if(d){for(const q of[-16,-4,9])poly([[q,2],[q+2,-16-q*q%9],[q+6,-6],[q+9,-14],[q+11,2]],'#120a0f')}else ICON[LICON[k]](o?'#2c0f16':'#4d3d40',o?'#e8a070':'#8c7560')});
  if(o){line([[x+24,y-6],[x+24,y-44]],'#1d0a10',2.6);const w=Math.sin(t*3+x)*3;poly([[x+24,y-44],[x+46,y-39+w],[x+42,y-34+w],[x+46,y-28+w],[x+24,y-28]],{n:'#0c1716',d:'#e8743c',s:'#1f3f66'}[PATH]);crownAt(x+33,y-32+w*.5,.28)}
  else if(MAPV.foe||(MAPV.sworn&&MAPV.sworn[k])){const w=Math.sin(t*4+x)*3;line([[x+24,y-6],[x+24,y-42]],'#2a1a10',2.6);poly([[x+24,y-42],[x+46,y-37+w],[x+24,y-28]],'#e8c04a')}
  g.font='700 17px Almendra,Georgia,serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle=o?(d?'#1a1014':'#4a1620'):'#d8bf96';g.lineJoin='round';g.strokeText(LNAME[k],x,y+24);g.fillStyle=o?'#ffe9cf':'#2c1f1c';g.fillText(LNAME[k],x,y+24)}
 if(PATH==='d'){const q=t*.18;dragonFly(4+Math.cos(q)*120,330+Math.sin(q)*170,.32*(Math.sin(q)>0?-1:1),t,0)}clouds(t,'#ffffff',.07);ground(690,'#120f17')};

// ---- rulers, visitors: how each person looks
const LOOKS={
 hessa:{c:['#77724d','#434333','#b7a075'],figure:'hessa',skin:'#cb9b80',hair:'#d9d2c4',style:'bun',apron:'#a8906a',arm:[[16,-70],[26,-78]],held(){line([[26,-80],[32,-104]],'#4a332f',4);box(25,-112,16,9,'#8b8f9c')}},
 nine:{c:['#3c6670','#253b4a','#97b7a6'],figure:'merchant',shawl:'#7a4e50',pin:'#c9a46c',hair:'#3a2320',style:'cap',hat:'#8c2f3f',fat:9,robe:1,belt:'#d9a24a',arm:[[17,-72],[28,-68]]},
 crane:{c:['#6b7584','#3b4656','#abafb3'],figure:'marshal',armor:['#77838e','#b8c4c8'],skin:'#bd8d76',style:'helm',beard:'#c9c4bc',belt:'#2a1a1c',fat:4,arm:[[15,-68],[22,-56]],held(){line([[22,-56],[24,-2]],'#c9ced6',4);line([[15,-52],[31,-54]],'#d9a24a',4)}},
 quill:{c:['#475947','#283c36','#98a57a'],figure:'lord',shawl:'#586a51',pin:'#879775',flare:4,hair:'#c9c9b8',style:'long',robe:1,arm:[[16,-74],[24,-92]],held(){line([[24,-92],[24,-8]],'#5a4a34',4);disc(24,-100,6,'#a6f5d0');glow(JADE,24,-100,40,40,.7)}},
 lucan:{c:['#d3c8b3','#94867b','#f0dfc6'],figure:'priest',shawl:'#8c765f',pin:'#c5ac7e',style:'bald',beard:'#8a7a70',robe:1,belt:'#6b4a2c',arm:[[14,-72],[20,-80]]},
 torva:{c:['#697e8e','#415261','#bfc9c7'],figure:'lord',shawl:'#a0998d',pin:'#a9b4b4',skin:'#bb8d75',hair:'#c2703a',style:'long',fat:7,arm:[[16,-68],[26,-60]],held(){line([[26,-60],[34,-110]],'#5a4034',4);poly([[24,-108],[46,-120],[48,-112],[34,-102]],'#8b8f9c')}},
 ysmay:{c:['#69516b','#3c313f','#b18ba6'],figure:'lord',shawl:'#785c53',pin:'#d0a772',skin:'#c49180',flare:4,hair:'#2a1a1c',style:'bun',robe:1,arm:[[14,-70],[22,-60]]},
 king:{sprite:'edric',c:['#a87a43','#5e4139','#dbb980'],figure:'edric',skin:'#cea185',ink:'#865e57',light:'#f0c6a0',hair:'#d8cbbc',style:'edric',beard:'#b8a89b',robe:1,fat:5,arm:[[14,-66],[20,-52]]},
 nan:{c:['#84677d','#51394d','#d5a99c'],figure:'nan',skin:'#d1a195',ink:'#9d7168',light:'#edc7ad',hair:'#c9c4bd',style:'bun',apron:'#e9dcc4',fat:5,arm:[[18,-66],[30,-60]],held(){oval(33,-58,13,6,'#6b4a3a');box(20,-58,26,11,'#8a5a44');for(let i=0;i<3;i++)glow(WHITE,30+i*4,-74-i*7,10,12,.18)}},
 pell:{c:['#5c4a44','#33272b','#c9804e'],hair:'#c98a4a',style:'messy',s:.92,arm:[[12,-64],[17,-50]]},
 woman:{c:['#54604a','#2b3630','#b9bb7c'],hair:'#5a2f22',style:'long',robe:1},
 knight:{c:['#9dabb4','#616f7d','#d8d4c7'],figure:'knight',armor:['#7a8590','#bcc5c3'],style:'helm',arm:[[18,-80],[28,-92]],held(){line([[28,-92],[46,-142]],'#e8edf2',4);line([[20,-88],[37,-98]],'#d9a24a',4)}},
 scholar:{c:['#3b4a6b','#232d47','#8fa3d0'],hair:'#8a7a70',style:'short',beard:'#8a7a70',robe:1,arm:[[16,-72],[25,-78]],held(){poly([[16,-88],[40,-92],[41,-72],[17,-68]],'#e9dcc4');line([[21,-83],[36,-86]],'#6b4a2c',1.4);line([[21,-77],[36,-80]],'#6b4a2c',1.4)}},
 trader:{c:['#6d6a45','#40402f','#e0b56c'],style:'cap',hat:'#3a3128',beard:'#a89a88',arm:[[14,-68],[20,-56]]},
 envoy:{c:['#b88a3a','#6e4a24','#ffdf8a'],hair:'#3a2320',style:'cap',hat:'#8c2f3f',arm:[[18,-76],[28,-84]],held(){line([[23,-84],[41,-88]],'#f3ead2',7);disc(33,-84,3.6,'#8c2f3f')}},
 farmer:{c:['#7b5a35','#4b3529','#dfa357'],hair:'#3a2320',style:'short',beard:'#3a2320',arm:[[14,-68],[20,-56]]},
 perrin:{c:['#704d75','#3d2c47','#a8869d'],figure:'perrin',skin:'#d1a18e',ink:'#986961',light:'#efd0ac',hair:'#b9ab91',style:'perrin',robe:1,fat:7,arm:[[14,-70],[22,-76]]},
 bram:{c:['#657e88','#384854','#b6c2bf'],figure:'bram',style:'helm',beard:'#7a6a5c',belt:'#2a1a1c'},
 merchant:{c:['#8c5a34','#5a3527','#f0a860'],hair:'#2a1a1c',style:'cap',hat:'#3f6b5a',fat:8,arm:[[17,-74],[29,-82]],held(){for(let i=0;i<3;i++){line([[24+i*6,-84],[24+i*6,-66]],'#d9a24a',1.4);disc(24+i*6,-63,4,'#8ff0c4')}}},
 killer:{c:['#2a2630','#15121a','#6a5f78'],style:'hood',arm:[[16,-68],[24,-60]],held(){poly([[24,-62],[46,-68],[26,-57]],'#dfe5ec')}},
 child:{sprite:'child-boy',c:['#a86a4a','#6b4037','#dc9a66'],figure:'child',hair:'#6b4a2c',style:'boy',s:.66},
 couple:{c:['#e4ddd0','#a39a94','#ffffff'],hair:'#5a2f22',style:'long',robe:1,arm:[[14,-70],[22,-66]],held(){for(let i=0;i<5;i++)disc(20+i*3,-70-(i%2)*4,3,['#e8623c','#ffd98a','#c08a94'][i%3])}},
 vell:{sprite:'vell',c:['#becbd1','#65758b','#ede3ce'],figure:'vell',skin:'#d4aa91',hair:'#e2ddd0',style:'vell',beard:'#d1cec4',robe:1,belt:'#4a7ab0',arm:[[14,-70],[22,-62]]},
 wiz2:{c:['#425a83','#2c385e','#9dafc7'],figure:'wizard',hair:'#2a1a1c',style:'bun',robe:1,belt:'#d9c27a'},wiz3:{c:['#4e7166','#2a4745','#96b1a2'],figure:'wizard',style:'bald',beard:'#c98a4a',robe:1,fat:6},
 girl:{sprite:'child-girl',c:['#8c5a72','#573750','#e0a0b0'],hair:'#c98a4a',style:'long',s:.74,arm:[[14,-70],[22,-62]],held(){box(18,-62,16,12,'#d9b27c')}},shepherd:{c:['#8a8a6a','#565a46','#d0cc98'],style:'cap',hat:'#5a4a34',arm:[[16,-74],[24,-90]],held(){line([[24,-120],[24,-2]],'#6b4a2c',4)}},
 dead1:0,none:0};
const VIS=['none','nan','pell','woman','knight','scholar','trader','envoy','farmer','perrin','bram','merchant','killer','child','couple','dead1','lucan','hessa','crane','torva','quill','ysmay','king','nine','vell','wiz2','wiz3','girl','shepherd'];
const who2=(n,x,y,s,d,t,detail=true)=>{const o=LOOKS[n];if(!o)return;person(x,y,s*(o.s||1),{...o,d,sprite:detail?(o.sprite||(PEOPLE_PAINT[n]&&n)):null,figure:detail?o.figure:null},t)};
function courtCrowd(t,visitors){
 const count=Math.max(0,Math.ceil((hw-130)/34));
 for(let i=count-1;i>=0;i--){
   who2(visitors[i%visitors.length],-166-i*34-R(i)*12,671+R(i+3)*10,.86+R(i+2)*.13,1,t+i);
 }
}
// ---- the court: the throne room by day or night, with a visitor
SCENES.court=(t,a)=>{SCENES.throne(t,{sit:1,sun:a.day??.6});const z=Math.max(1,Math.min(1.15,hw/300));g.save();g.translate(0,672*(1-z));g.scale(z,z);const n=VIS[Math.round(a.v||0)],n2=VIS[Math.round(a.v2||0)];
 if(a.crowd)courtCrowd(t,['farmer','woman','trader','pell','scholar']);
 if(n==='dead1')host(-104,676,1.08,1,1,t,.4);else who2(n,-104,676,1.1,1,t);
 if(n==='child'){who2('child',-140,672,.92,1,t+1);who2('child',-74,680,1.06,1,t+2)}
 if(n==='farmer')person(-158,672,1.04,{...LOOKS.farmer,sprite:'farmer-companion',c:['#6d7f96','#43506a','#a4b5bd'],beard:null,style:'cap',hat:'#3a3128',ph:3},t);
 if(n==='couple')person(-150,676,1.12,{...LOOKS.farmer,sprite:'couple-partner',c:['#3b4a6b','#232d47','#8fa3d0'],beard:null,ph:3},t);
 if(n2==='dead1')host(-190,668,1.04,1,1,t,.7);else if(n2!=='none')who2(n2,-176,672,1.08,1,t+2);
 g.restore();const V=g.createLinearGradient(0,664,0,694);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,664,hw*2+10,32,V);ground(690,'#120f17')};
// ---- the tower at night: he looks out at his lands
SCENES.tower=(t,a)=>{
 const L=a.lights??.5,d=a.dawn||0,span=Math.max(hw+5,690);
 sky(mx('#0a1626','#35587a',d),mx('#1d3345','#c98a7a',d),mx('#3d5560','#ffd9a0',d));
 stars(1-d,t);clouds(t,mx('#2f4c5a','#ffd0b0',d),.4);
 ridge(430,60,.0062,1.1,mx('#1a2d3b','#8a6a70',d));ridge(490,40,.0085,3.4,mx('#142430','#6b5058',d));
 let painted=false;
 alpha(1-ez(d),()=>{painted=backdrop('tower',-span,40,span*2,625);});
 if(!painted&&d<.5){disc(150,150,34,'#efe6cc');glow(WHITE,150,150,130,130,.4);}
 const settlements=[[-.74,576],[-.40,578],[-.23,599],[.36,586],[.68,529]];
 for(let i=0;i<130;i++){
   if(R(i+200)>L)continue;
   const [site,y0]=settlements[i%settlements.length];
   const x=painted?(site+(R(i)-.5)*.18)*span:(R(i)*2-1)*hw;
   const y=painted?y0+(R(i+61)-.5)*26:498+R(i+60)*98;
   alpha(1-d*.75,()=>{disc(x,y,1+R(i+31)*.8,'#ffe0a0');glow(LAMP,x,y,7,6,.47+.25*Math.sin(t*2+i));});
 }
 const cap=mx('#647483','#caa98c',d),base=d>.5?'#665154':'#394654',shadow=d>.5?'#332e3b':'#1c2633';
 box(-hw-5,613,hw*2+10,85,shadow);
 masonry(-hw-5,610,hw*2+10,80,73,23,[base,shadow,cap],32);box(-hw-5,607,hw*2+10,7,cap);
 for(let i=-Math.ceil(hw/104)-1;i<=Math.ceil(hw/104);i++){
   const x=i*104;
   poly([[x,609],[x,569],[x+6,561],[x+48,562],[x+50,610]],base);
   poly([[x,569],[x+6,561],[x+48,562],[x+51,569]],cap);
   poly([[x+46,569],[x+51,569],[x+51,609],[x+42,609]],shadow);
   line([[x+1,587],[x+28,587],[x+46,586]],shadow,1.1);
 }
  hero(a.ghost&&PATH==='d'?-128:-50,676,1.24,{d:1,cr:1},t);const n=VIS[Math.round(a.v||0)];if(n==='dead1')host(60,674,1.1,-1,1,t,.4);else who2(n,64,676,1.16,-1,t);
 if(a.ghost){if(PATH==='n')alpha(.75,()=>{glow(JADE,120,470,170,200,.5);malkethGhost(96,430)});else if(PATH==='d')dragonHead(150,470,1.15,t,{d:1,eye:1,jaw:.06+.05*Math.sin(t)});else alpha(.8,()=>{glow(AZURE,90,580,130,170,.7);who2('vell',84,676,1.24,-1,t)})}
 if(a.fox){at(70,676,1.2,1.2,()=>{oval(0,-14,20,9,'#d9703a');poly([[14,-18],[34,-24],[24,-10]],'#d9703a');poly([[16,-24],[19,-34],[23,-23]],'#d9703a');poly([[28,-20],[38,-18],[27,-13]],'#fff0dc');line([[-10,-8],[-12,0]],'#5c2d1f',4);line([[10,-8],[11,0]],'#5c2d1f',4);const w=Math.sin(t*2)*6;g.beginPath();g.moveTo(-14,-16);g.quadraticCurveTo(-34,-16,-44,-34+w);g.quadraticCurveTo(-20,-34,-14,-16);g.fillStyle='#e8864a';g.fill();disc(-42,-33+w,4,'#fff0dc');disc(25,-20,1.5,'#1d1218')})}
 ground(690,'#120f17')};
// ---- the sickroom
SCENES.bed=(t,a)=>{box(-hw-5,-900,hw*2+10,2600,'#241c28');const G=g.createRadialGradient(-10,520,20,-10,520,480);G.addColorStop(0,'#7a5040');G.addColorStop(1,'#241c28');box(-hw-5,-200,hw*2+10,860,G);
 const span=Math.max(hw+5,625), dawn=a.dawn||0;
 const painted=backdrop('bed',-span,-65,span*2,800);
 if(!painted){
 for(let i=0;i<44;i++)box((R(i)*2-1)*hw,120+R(i+40)*460,40,14,'#33262f');
 box(-60,200,100,140,'#1a141e');box(-52,208,84,124,mx('#1d3345','#ffd9a0',a.dawn||0));box(-13,208,6,124,'#1a141e');box(-52,266,84,6,'#1a141e');
 box(-hw-5,640,hw*2+10,60,'#33252a');
 }else if(dawn){
   const colors=[[0,'rgba(255,216,163,.63)'],[.55,'rgba(250,188,135,.24)'],[1,'rgba(238,170,112,0)']];
   alpha(dawn,()=>wash(-2,290,264,510,colors));
 }
 oval(115,656,120,11,'rgba(33,21,28,.4)');
 poly([[26,600],[205,594],[225,615],[221,640],[29,646]],'#523935');
 line([[28,605],[113,608],[207,600],[222,615]],'#a47054',2.6);
 for(const [x,y] of[[31,576],[215,534]]){
   poly([[x-5,657],[x-4,y],[x+8,y],[x+7,656]],'#69463b');oval(x+2,y-2,7,6,'#916348');
   line([[x-2,y+5],[x-2,654]],'#96694f',1.6);
 }
 oval(184,590,31,14,'#d4bbad');oval(184,585,27,11,'#f0dfc5');
 g.beginPath();g.moveTo(40,612);g.lineTo(40,584);g.quadraticCurveTo(80,556+Math.sin(t)*1.5,150,578);g.lineTo(162,612);g.closePath();
 const quilt=g.createLinearGradient(0,566,0,617);
 quilt.addColorStop(0,'#7e9a95');quilt.addColorStop(.42,'#506f76');quilt.addColorStop(1,'#304753');
 g.fillStyle=quilt;g.fill();g.save();g.clip();
 for(let i=0;i<11;i++){
   const x=36+i*14;
   line([[x,568],[x+12,591],[x+9,615]],'rgba(213,216,187,.28)',1.2);
 }
 for(let i=0;i<3;i++)line([[40,586+i*8],[80,579+i*13],[161,590+i*10]],'rgba(32,46,57,.31)',1);
 brush(38,563,126,60,.35);g.restore();line([[44,590],[92,570],[150,584]],'#9fb4a6',2.9);
 if((a.gone||0)<.5){
   const spouse=a.young&&st.d?.wives?.[0]?FACES[st.d.wives[0]]:null;
   const skin=spouse?.skin||'#d9b8a4',hair=spouse?.hair||(a.young?'#8a4a2c':'#e4ddd0');
   at(180,584,1,1,()=>{
     const face=figurePaint(8,-15,-8,4,[[0,'#aa7970'],[.46,skin],[1,'#edc7a7']]);
     oval(0,-3,13,11,face,-.1);poly([[-10,-5],[-16,-1],[-10,2]],face);
     g.beginPath();g.moveTo(-11,-8);g.quadraticCurveTo(-6,-17,4,-16);g.quadraticCurveTo(14,-14,15,-5);
     g.quadraticCurveTo(14,4,7,6);g.quadraticCurveTo(9,-8,-11,-8);g.fillStyle=hair;g.fill();
     line([[-7,-11],[2,-13],[8,-10]],'rgba(255,224,193,.45)',1.25);
     line([[-9,-5],[-6,-4],[-2,-5]],'#694e49',1.25);
     if(!a.young)line([[-5,-2],[-2,-1],[1,-2]],'rgba(133,83,76,.61)',.73);
   });
 }
 if(a.risen)dead(150,664,.01,1,0,t);box(-10,590,34,5,'#5a3630');line([[-4,594],[-4,648]],'#5a3630',5);line([[18,594],[18,648]],'#5a3630',5);box(3,570,8,20,'#efe3cc');glow(LAMP,7,560,150,150,.6+.05*Math.sin(t*7));poly([[4,568],[7,554+Math.sin(t*9)*2],[10,568]],'#fff0b8');
 if(a.young)hero(-131,667,1.16,{d:1,cr:0,bow:.19},t);
 else{
   box(-76,628,46,7,'#5a3630');line([[-70,634],[-72,664]],'#5a3630',5);line([[-38,634],[-36,664]],'#5a3630',5);
   hero(-52,668,1.2,{d:1,cr:1,sprite:ADULT?'corin-sickbed':'corin-youth-sickbed',pose:'sit',bow:.35,arm:[[20,-58],[44,-60]]},t);
 }
 ground(690,'#120f17')};
// ---- the eight lands. a.k picks one; battle, burn and fled change it
const LANDS=['west','river','high','fen','abbey','snow','east','king'];
const LORD={west:'hessa',river:'nine',high:'crane',fen:'quill',abbey:'lucan',snow:'torva',east:'ysmay',king:'king'};
const LSKY={west:['#6b8fa0','#f0b070','#ffe3a8'],river:['#3f6b80','#8fb8b0','#f0dcb0'],high:['#3a4452','#6b7683','#a9b0b2'],fen:['#1f3034','#4a6058','#9aa57a'],abbey:['#5a7a94','#d8b79a','#ffe9c4'],snow:['#4a6a8a','#a5bccb','#eef3f0'],east:['#4a3f5c','#c0705a','#f4bf80'],king:['#3a5a8a','#e0a878','#ffe6b0']};
const SCAPE={
 west(t){ridge(507,44,.007,1,'#918a70');ridge(540,29,.009,2,'#ad874e');
 for(let r=0;r<5;r++){
   const y=574+r*20, colors=['#cfaa65','#bd8f47','#d3aa5e','#ba873f','#c69d56'];
   poly([[-hw-8,y+11],[-hw*.38,y-13],[31,y+3],[hw*.47,y-12],[hw+8,y-1],[hw+8,y+34],[-hw-8,y+33]],colors[r]);
   for(let j=0;j<11;j++){const x=(R(r*19+j)*2-1)*hw;line([[x-22,y+10],[x+1,y+7],[x+28,y+11]],'rgba(101,75,43,.15)',1.3);}
 }
 g.beginPath();for(let x=-hw,i=0;x<hw;x+=7,i++){const y=600+R(i)*56,s=Math.sin(t*1.4+x*.03)*4;g.moveTo(x,y);g.lineTo(x+s,y-16)}g.strokeStyle='#f0c868';g.lineWidth=2;g.stroke();
  const oak=-167;
 tree(oak,611,196,'#594633',108);
 for(let i=0;i<26;i++)oval(oak+(R(i+49)-.5)*208,427+R(i+22)*93,17+R(i+12)*36,9+R(i+33)*22,['#6f7049','#79784a','#8c8353'][i%3],-.1);
 for(let x=-259;x<82;x+=39){line([[x,626],[x+3,609]],'#725843',2.7);line([[x,612],[x+42,613]],'#806748',1.6);}
 at(150,590,1,1,()=>{poly([[-24,0],[-15,-120],[15,-120],[24,0]],'#8c5a44');poly([[-24,0],[-15,-120],[-6,-120],[-8,0]],'#d98a5c');poly([[-18,-120],[0,-142],[18,-120]],'#4a2c2a');box(-6,-22,12,22,'#3a2226');at(0,-116,1,1,()=>{g.rotate(t*.35);for(let i=0;i<4;i++){g.rotate(1.571);line([[0,0],[84,0]],'#4a2c2a',4);poly([[14,2],[82,2],[82,20],[14,20]],'#efe3cc')}})});at(-190,596,1,1,()=>{box(-50,-46,100,46,'#7c3a34');poly([[-58,-46],[-34,-78],[34,-78],[58,-46]],'#4a2c2a');box(-14,-30,28,30,'#2a1a1f')})},
 river(t){ridge(485,39,.007,3,'#8aa39a');ridge(520,24,.008,2,'#668b8a');
  const water=g.createLinearGradient(0,551,0,648);water.addColorStop(0,'#83aaa6');water.addColorStop(.38,'#4e858c');water.addColorStop(1,'#32535f');box(-hw-5,552,hw*2+10,88,water);for(let i=0;i<34;i++)box(((R(i)*hw*2+t*9)%(hw*2))-hw,566+R(i+4)*60,24+R(i)*50,2,'#a9d0c8');for(const[x,s]of[[-190,1],[20,1.3],[210,1.05],[-420,1.1],[430,.9]])at(x,596+Math.sin(t+x)*2,s,s,()=>{poly([[-52,-12],[56,-14],[40,10],[-38,10]],'#5a3a34');line([[-14,-12],[-14,-128]],'#3a2628',4);line([[22,-12],[22,-108]],'#3a2628',4);poly([[-12,-120],[-50,-80],[-46,-36],[-12,-34]],'#efe3cc');poly([[-50,-80],[-27,-89],[-22,-39],[-46,-36]],'#c3b4a8');
 line([[-14,-125],[-52,-80],[-47,-37],[-14,-12]],'#604b43',.85);
 line([[-47,-54],[-28,-58],[-14,-57]],'#baa993',1.1);
 poly([[24,-100],[54,-70],[50,-32],[24,-30]],'#e0c8a0');
 line([[24,-102],[55,-70],[50,-33],[24,-14]],'#574442',.75);poly([[-14,-128],[8,-123],[-14,-117]],'#c04440')});
  for(let i=0;i<14;i++){const x=-hw+i*hw/7,h=50+R(i)*50;if(Math.abs(x-20)<70)continue;box(x,560-h,40,h,['#a8765a','#c49a6a','#8c6a72'][i%3]);poly([[x-4,560-h],[x+20,540-h],[x+44,560-h]],'#5a3a3c');box(x+14,560-h+16,10,12,'#ffe3a0')}box(-hw-5,632,hw*2+10,30,'#6b4a3f');for(let x=-hw;x<hw;x+=44)box(x,626,9,50,'#4a322e')},
 high(t){poly([[-hw-9,700],[-hw-9,470],[-260,430],[-150,520],[-60,560],[40,620],[hw+9,640],[hw+9,700]],'#4a525e');poly([[60,700],[80,470],[100,320],[hw+9,280],[hw+9,700]],'#59616d');for(let x=96;x<hw+40;x+=34)box(x,300,20,26,'#6d7682');box(96,322,hw,330,'#434956');masonry(96,322,hw,330,54,30,['#77828c','#454957','#9ca8ac'],223);
 box(96,322,14,330,'#a3acb5');box(150,210,64,440,'#424752');masonry(150,210,64,440,34,26,['#677783','#404654','#9fa5a6'],105);
 box(150,210,8,440,'#a3acb5');
 for(const y of[277,407,536]){poly([[168,y+37],[170,y+6],[178,y],[186,y+8],[184,y+37]],'#293442');line([[168,y+37],[184,y+37]],'#a1abb0',1.6);}
 for(const x of[146,170,194])box(x,194,16,20,'#59616d');poly([[182,194],[182,140],[222,154],[182,168]],'#c9a24a')},
 fen(t){ridge(520,20,.01,2,'#3f5248');for(let i=0;i<11;i++)tree(-hw+i*hw/5+R(i)*30,590,120+R(i)*110,'#22302c',i+60);box(-hw-5,586,hw*2+10,80,'#26383a');for(let i=0;i<24;i++)box((R(i)*2-1)*hw,592+R(i+4)*60,30+R(i)*60,1.6,'#6b8a7a');
  if(PATH==='d'){
  g.save();g.beginPath();g.rect(-hw-5,586,hw*2+10,65);g.clip();
  line([[-210,620],[-143,611],[-61,616],[28,620],[120,624]],'rgba(165,173,153,.32)',4);
  for(let i=0;i<8;i++){
    const x=-156+i*31,y=612+i*.9;
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-26,y-36,x-11,y-44);
    g.strokeStyle='rgba(183,188,164,.36)';g.lineWidth=3.8;g.stroke();
  }
  g.restore();
 }g.beginPath();for(let x=-hw,i=0;x<hw;x+=16,i++){const h=30+R(i)*50,s=Math.sin(t+x*.02)*4;g.moveTo(x,662);g.lineTo(x+s,662-h)}g.strokeStyle='#5c6a42';g.lineWidth=2.6;g.stroke()},
 abbey(t){ridge(497,40,.008,1,'#ad9190');ridge(520,34,.007,3,'#b79979');ridge(570,16,.011,1,'#a8744f');at(120,632,1,1,()=>{
  box(-90,-130,190,130,'#bca78c');masonry(-90,-130,190,130,44,20,['#e3d2b7','#bdae9b','#f2e7ce'],252);
  box(-90,-130,11,130,'#eee3cb');
  poly([[-102,-130],[5,-200],[112,-130]],'#744b48');poly([[-102,-130],[5,-200],[24,-191],[-75,-130]],'#a86f57');
  for(let i=1;i<5;i++){const y=-200+i*13;line([[-102+i*21,y],[5+i*21,y]],'rgba(40,32,42,.28)',1.2);}
 for(const x of[-60,-20,20,60]){g.beginPath();g.moveTo(x-9,-30);g.lineTo(x-9,-80);g.quadraticCurveTo(x,-100,x+9,-80);g.lineTo(x+9,-30);g.fillStyle='#4a5a78';g.fill()}box(84,-270,52,270,'#d8c8ac');box(84,-270,14,270,'#fff6e0');poly([[78,-270],[110,-330],[142,-270]],'#8c5a4a');box(98,-248,24,34,'#5a4a50');at(110,-240,1,1,()=>{g.rotate(Math.sin(t*2.4)*.3);poly([[-9,16],[-5,-2],[5,-2],[9,16]],'#d9a24a')});line([[110,-330],[110,-356]],'#6b4a3c',4);line([[101,-346],[119,-346]],'#6b4a3c',4)});for(const[x,h]of[[-220,120],[-170,90],[-400,130],[-330,100],[400,140]]){tree(x,640,h,'#5a3a34',x+500);for(let i=0;i<9;i++)disc(x+(R(i+x)-.5)*80,640-h*.6-R(i)*70,13+R(i)*9,['#d9803c','#c0602f','#e8a04a'][i%3])}box(-hw-5,632,hw*2+10,40,'#8a7a4a')},
 snow(t){const span=Math.max(hw+5,680);
 const painted=backdrop('peak',-span,-96,span*2,830);
 if(!painted){
 poly([[-hw-9,640],[-260,300],[-150,440],[-20,180],[90,360],[190,230],[hw+9,560],[hw+9,700],[-hw-9,700]],'#7a90a4');poly([[-20,180],[-74,300],[-40,280],[-20,320],[6,276],[36,280]],'#ffffff');poly([[190,230],[150,300],[180,290],[200,316],[230,280]],'#ffffff');poly([[-260,300],[-310,384],[-270,366],[-246,390],[-222,350]],'#ffffff');poly([[-hw-9,700],[-hw-9,560],[-60,600],[60,560],[hw+9,520],[hw+9,700]],'#dfe8ea');
 }
 if(painted){
   poly([[-hw-5,645],[-hw*.42,631],[-70,618],[45,609],[131,607],[hw+5,562],[hw+5,697],[-hw-5,697]],'#c5d3d9');
   for(let i=0;i<29;i++){const x=(R(i)*2-1)*hw,y=650+R(i+4)*35;line([[x,y],[x+12+R(i)*35,y-1]],'#9eafb9',.9);}
 }
 at(150,640,1,1,()=>{poly([[-70,0],[-60,-90],[-10,-120],[60,-100],[84,0]],'#5a6a78');poly([[-34,0],[-30,-62],[30,-62],[36,0]],'#141a22');line([[-36,0],[-32,-66]],'#6b4a3c',8);line([[38,0],[32,-66]],'#6b4a3c',8);line([[-40,-66],[40,-66]],'#6b4a3c',9);glow(LAMP,0,-24,60,50,.6)});if(!painted)box(-hw-5,636,hw*2+10,40,'#eef3f0')},
 east(t){ridge(512,44,.008,1,'#78596b');ridge(530,30,.007,2,'#70505b');
 at(110,630,1,1,()=>{box(-130,-130,270,130,'#674647');masonry(-130,-130,270,130,62,25,['#a07c6b','#64484c','#b89477'],266);
 box(-130,-130,10,130,'#c99576');poly([[-144,-130],[-110,-182],[120,-182],[154,-130]],'#43303c');for(let r=0;r<2;r++)for(let i=0;i<6;i++)box(-108+i*42,-112+r*54,18,30,'#ffd98a');box(-10,-50,34,50,'#2a1a22');box(-60,-214,14,50,'#43303c');box(70,-214,14,50,'#43303c')});for(let i=0;i<9;i++){const x=-hw+i*hw/4.5+16;if(x>-40&&x<250)continue;poly([[x-20,634],[x,540-R(i)*30],[x+20,634]],'#3a4a3c');poly([[x-20,634],[x,540-R(i)*30],[x-6,634]],'#a5804a')}box(-hw-5,630,hw*2+10,40,'#5a4a3c');
 for(const [x,shape] of [[-215,0],[152,1],[-360,1],[361,0]]){
   oval(x,636,48,11,'#333d31');oval(x,611,38,22,'#526449');oval(x-7,606,35,21,'#66744e');
   if(shape){oval(x+24,589,13,16,'#5c6d4c');oval(x+21,575,7,11,'#576a48',-.25);}
   else{g.beginPath();g.moveTo(x-1,612);g.bezierCurveTo(x+29,604,x+35,565,x+47,577);g.strokeStyle='#64734c';g.lineWidth=9;g.stroke();oval(x+50,576,9,5,'#68764c');}
   for(let i=0;i<16;i++)oval(x+(R(i+12)-.5)*59,599+R(i+9)*22,2+R(i+11)*5,1.7,['#a2a467','#6f8156','#3f5444'][i%3],-.2);
 }
 for(let i=0;i<30;i++){const q=(t*.07+R(i))%1;oval((R(i+4)*2-1)*hw+Math.sin(q*8+i)*20,q*660,4,2,'#d9703a',q*9)}},
 king(t){ridge(470,50,.007,1,'#9b8484');ridge(500,30,.006,2,'#b8806a');wash(5,383,hw*.8,325,[[0,'rgba(255,219,167,.41)'],[1,'rgba(255,219,167,0)']]);for(let i=0;i<26;i++){const x=-hw+i*hw/13,h=60+R(i)*70;box(x,600-h,46,h+40,['#d8b48c','#c69a78','#e4c8a0'][i%3]);poly([[x-4,600-h],[x+23,576-h],[x+50,600-h]],'#8c4a44');box(x+10,612-h,9,12,'#fff0c0');box(x+28,612-h,9,12,'#fff0c0')}at(110,620,1,1,()=>{for(const[x,w,h]of[[-120,46,250],[0,70,350],[110,46,270]]){box(x-w/2,-h,w,h,'#ac9687');masonry(x-w/2,-h,w,h,31,21,['#e9d7bc','#ac9b8f','#f5e8d6'],h);
 box(x-w/2,-h,w*.15,h,'#f4e9d5');
 poly([[x-w/2-8,-h],[x,-h-70],[x+w/2+8,-h]],'#3f6b8c');poly([[x-w/2-8,-h],[x,-h-70],[x-4,-h]],'#6e8da0');
 for(let y=0;y<5;y++){const yy=-h-56+y*11,lean=(y+1)*w*.1;line([[x-lean,yy],[x+lean,yy]],'#344f6c',1);}
 line([[x,-h-70],[x,-h-96]],'#8c4a44',3);poly([[x,-h-96],[x+22,-h-89+Math.sin(t*3+x)*3],[x,-h-80]],'#e8c04a');for(let i=1;i<h/54;i++)box(x-5,-i*54,10,20,'#5a7a94')}box(-150,-130,300,130,'#e4c8a0');for(let i=0;i<11;i++)box(-150+i*28,-144,16,16,'#e4c8a0');g.beginPath();g.moveTo(-24,0);g.lineTo(-24,-60);g.quadraticCurveTo(0,-90,24,-60);g.lineTo(24,0);g.fillStyle='#6b4a3c';g.fill()});box(-hw-5,618,hw*2+10,50,'#c9a878')}};
SCENES.land=(t,a)=>{const k=LANDS[Math.round(a.k||0)]||'west',B=ez(a.battle||0),F=ez(a.burn||0),s=LSKY[k],armed=marching()&&!a.nohost;
 sky(mx(s[0],'#1a1014',F),mx(s[1],'#8a3024',F),mx(s[2],'#f08040',F));
 const center={west:-25,high:-88,abbey:-42,snow:-35,king:-45}[k]||0;
 const span=Math.max(hw+Math.abs(center)+5,560);
 const painted=backdrop(`land-${k}`,center-span,-72,span*2,787);
 if(!painted){
   clouds(t,mx('#fff4de','#3a2024',F),.35);
   wash(-126,246,hw*.84,347,[[0,'rgba(255,228,181,.26)'],[1,'rgba(255,228,181,0)']]);
   if(k==='west'||k==='king'||k==='abbey')disc(-150,190,34,'#fff6dc');
   SCAPE[k](t);
 }
 if(k==='high')for(let i=0;i<70;i++){
   const q=(t*1.5+R(i))%1,x=(R(i+4)*2-1)*hw;
   line([[x-q*30,-20+q*700],[x-q*30-5,-20+q*700+20]],'#b9c4cc',1.1);
 }
 if(k==='snow')for(let i=0;i<70;i++){
   const q=(t*(.08+R(i)*.08)+R(i+5))%1;
   disc((R(i+9)*2-1)*hw+Math.sin(q*9+i)*16,q*680,1.3+R(i)*2,'#ffffff');
 }
 if(k==='fen')drift(MIST,t,.45,590,8);
 if(F>.02){alpha(F*.55,()=>box(-hw-5,-900,hw*2+10,2600,'#2a0f14'));for(let i=0;i<9;i++){const x=(R(i+3)*2-1)*Math.min(hw,420);alpha(F,()=>fire(x,636,.7+R(i)*.7,t+i));for(let j=0;j<4;j++)alpha(F*.4,()=>{const q=(t*.05+j/4+R(i))%1;disc(x+q*q*90,570-q*420,12+q*46,'#1a0f14')})}}
 drift(HAZE,t,.12,620,4);
 if(B>.02){const n=Math.ceil(hw/44),colors=LOOKS[LORD[k]].c;
  if(F<.5)alpha(B*(1-F*2),()=>{
   for(let r=0;r<2;r++)for(let i=0;i<n;i++){
    const x=26+i*44+r*22+(1-B)*120;
    if(x>hw+52)break;
    livingSoldier(x,650+r*18,.92+r*.08,-1,t,i+r*.39,{colors,cap:i%3===0});
   }
  });
  if(armed)for(let r=0;r<3;r++)for(let i=0;i<n+1;i++)host(-150-i*46-r*16+B*46,640+r*18,.86+r*.09,1,1,t,R(i+r*20),{walk:B<.98?1:.0})}
 else if(armed)for(let i=0;i<Math.ceil(hw/60);i++)host(-190-i*58,650,.9,1,1,t,R(i));
 if(PATH==='d'&&!(a.bare&&k==='high'))dragonFly(-70+Math.sin(t*.5)*50,170+Math.sin(t*.8)*14,B>.4||F>.2?1.25:.75,t,B>.4||F>.2?1:0);
 if((a.lord??1)>.5&&F<.5)alpha(1-F*2,()=>who2(LORD[k],B>.5?0:64,676,1.24,-1,t));if(a.guest)alpha(1,()=>who2('perrin',138,668,1.1,-1,t));
 if(!a.nohero){
   hero(-84,680,1.22,{d:1,cr:a.bare&&PATH==='n'?0:1},t);
   if(a.bare&&PATH==='s')at(-84,680,1.22,1.22,()=>poly([[1,-111],[14,-109],[14,-103],[2,-104]],'#c9c0b4'));
 }
 if(a.bare&&PATH==='n')at(6,682,1.1,1.1,()=>{crownAt(0,-2,1);glow(JADE,0,-14,40,30,.7)});
 if(!painted)grass(k==='snow'?'#c9d6da':mx('#2f2a26','#120a0f',F),t,686);
 const fade=g.createLinearGradient(0,658,0,687);
 fade.addColorStop(0,'rgba(18,15,23,0)');fade.addColorStop(1,'#120f17');
 box(-hw-5,658,hw*2+10,30,fade);ground(687,'#120f17')};
