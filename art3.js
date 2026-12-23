// The dragon, the isles, and who stands with him on each path.
// whoever marches with him: the dead, living soldiers in red, or empty suits of armor
// on the dragon path, nobody marches with him until he's recruited living soldiers
const marching=()=>PATH!=='d'||!!(st.c&&st.c.levy>0);
function host(x,y,s,d,e,t,ph=0,o={}){
 if(PATH==='n')return dead(x,y,s,d,e,t,ph,o);
 if(PATH==='s')return dead(x,y,s,d,e,t,ph,{...o,c:'#4a586c',b:'#6b7f98',l:'#b9d2e8',crest:'#7fa8cc',eye:'#d8f0ff'});
 person(x,y,s*1.12,{d,c:['#9a3a34','#5a2028','#f08a54'],style:'helm',legs:'#33222d',ph,walk:o.walk,arm:[[16,-74],[24,-80]],held(){line([[24,-4],[24,-158]],'#4a332f',3.4);poly([[20.5,-156],[24,-178],[27.5,-156]],'#dfe5ec');poly([[24,-150],[50,-144+Math.sin(t*3+ph*9)*3],[24,-134]],'#e8743c')}},t)}
const DC={b:'#4a1a1e',dk:'#260c12',l:'#b8432c',e:'#ffb347',w:'#6b2426'};
// far away, flying to the right. negative s flies left
function dragonFly(x,y,s,t,f=0,rider=0){const sy=Math.abs(s),w=Math.sin(t*2.6),b=Math.sin(t*2.6-.8)*8;at(x,y+b*sy,s,sy,()=>{
 const wing=(k,c,l)=>{const u=w*k;g.beginPath();g.moveTo(24,-12);g.quadraticCurveTo(6,-70-u*46,-44,-112-u*70);g.quadraticCurveTo(-60,-92-u*40,-96,-70-u*66);g.quadraticCurveTo(-88,-56-u*30,-116,-30-u*50);g.quadraticCurveTo(-84,-30-u*20,-60,-4);g.lineTo(-20,-4);g.closePath();g.fillStyle=c;g.fill();line([[24,-12],[4,-66-u*44],[-44,-112-u*70]],l,4);line([[-10,-50-u*30],[-96,-70-u*66]],l,2.4);line([[-10,-34-u*20],[-116,-30-u*50]],l,2.4)};
 at(16,-2,.92,.92,()=>wing(.9,DC.dk,DC.dk));
 g.beginPath();g.moveTo(-40,-6);g.bezierCurveTo(-90,-14,-130,20,-190,2+w*10);g.lineTo(-206,-10+w*12);g.lineTo(-200,8+w*11);g.lineTo(-212,16+w*12);g.lineTo(-186,12+w*9);g.bezierCurveTo(-120,40,-80,24,-30,18);g.closePath();g.fillStyle=DC.b;g.fill();
 g.beginPath();g.moveTo(-50,-4);g.bezierCurveTo(-20,-24,40,-26,66,-20);g.bezierCurveTo(90,-20,100,-40,120,-46);g.lineTo(126,-32);g.bezierCurveTo(108,-24,96,2,66,8);g.bezierCurveTo(30,28,-20,28,-50,12);g.closePath();g.fillStyle=DC.b;g.fill();
 g.beginPath();g.moveTo(-40,14);g.bezierCurveTo(-10,28,30,26,66,8);g.bezierCurveTo(92,0,104,-20,122,-32);g.lineTo(118,-38);g.bezierCurveTo(100,-24,84,-4,60,0);g.bezierCurveTo(30,12,-10,16,-40,14);g.fillStyle=DC.l;g.fill();
 poly([[112,-50],[132,-54],[160,-42],[164,-35],[136,-34],[120,-30]],DC.b);poly([[118,-52],[98,-72],[128,-54]],DC.dk);poly([[126,-53],[114,-76],[136,-53]],DC.dk);disc(134,-45,2.6,DC.e);line([[0,20],[10,34]],DC.dk,6);line([[-30,18],[-26,34]],DC.dk,6);
 if(rider){poly([[26,-20],[22,-46],[34,-48],[40,-20]],'#a13338');disc(31,-54,6.5,'#eab08d');poly([[24,-55],[28,-63],[36,-61],[38,-56],[30,-57]],'#2c1a1c');g.beginPath();g.moveTo(24,-46);g.quadraticCurveTo(0,-54+w*3,-18,-40+w*6);g.lineTo(-10,-34+w*5);g.quadraticCurveTo(8,-40,24,-30);g.fillStyle='#ea7a50';g.fill()}
 wing(1,DC.w,DC.l);
 if(f)for(let i=0;i<12;i++){const q=(t*1.7+i/12)%1;glow(q<.4?LAMP:EMBER,168+q*210,-34+q*q*170,16+q*52,14+q*44,(1-q)*.95*f)}})}
// close up: neck and head. faces left; d:-1 faces right. eye, jaw and fire are 0 to 1
function dragonHead(x,y,s,t,o={}){const d=o.d||1,j=o.jaw||0,e=o.eye??1,br=Math.sin(t*1.1)*4;at(x,y+br,s*d,s,()=>{
 // neck
 g.beginPath();g.moveTo(30,-60);g.bezierCurveTo(150,-70,190,60,176,420);g.lineTo(190,900);g.lineTo(760,900);g.bezierCurveTo(560,420,420,-60,60,-66);g.closePath();g.fillStyle=DC.b;g.fill();
 g.beginPath();g.moveTo(40,20);g.bezierCurveTo(120,20,140,120,130,420);g.lineTo(140,900);g.lineTo(230,900);g.lineTo(200,420);g.bezierCurveTo(200,120,150,-20,60,-30);g.closePath();g.fillStyle=DC.l;g.fill();for(let i=0;i<9;i++){const q=i/9;line([[74+q*66,6+q*q*330],[118+q*74,-16+q*q*330]],DC.dk,3)}
 for(let i=0;i<7;i++){const q=i/6;const X=92+q*200,Y=-84+q*q*170;poly([[X-8,Y+8],[X+22,Y-34],[X+30,Y+14]],DC.dk)}
 // horns, lower jaw, mouth
 poly([[34,-56],[86,-116],[150,-134],[96,-86],[70,-34]],DC.dk);poly([[34,-56],[86,-116],[150,-134],[92,-104],[54,-52]],'#8a5a4a');poly([[62,-36],[120,-62],[160,-56],[110,-36],[74,-8]],DC.dk);
 g.save();g.translate(28,16);g.rotate(-j*.5);poly([[0,-4],[-50,12],[-130,16],[-176,8],[-166,26],[-94,44],[-10,46],[34,26]],DC.dk);poly([[-10,46],[-94,44],[-166,26],[-172,16],[-90,32],[0,34]],DC.l);for(let i=0;i<8;i++)poly([[-164+i*17,12+i*.4],[-158+i*17,-5],[-152+i*17,13]],'#efe3cc');g.restore();
 if(j>.05||o.fire)glow(EMBER,-40,18,110,60,.5*j+.8*(o.fire||0));
 // upper head
 g.beginPath();g.moveTo(-172,14);g.lineTo(-176,-6);g.quadraticCurveTo(-160,-26,-116,-32);g.quadraticCurveTo(-76,-40,-54,-62);g.quadraticCurveTo(-10,-92,44,-62);g.quadraticCurveTo(84,-36,72,14);g.lineTo(28,28);g.lineTo(-60,18);g.closePath();g.fillStyle=DC.b;g.fill();
 g.beginPath();g.moveTo(-176,-6);g.quadraticCurveTo(-160,-26,-116,-32);g.quadraticCurveTo(-76,-40,-54,-62);g.quadraticCurveTo(-10,-92,44,-62);g.quadraticCurveTo(0,-74,-40,-48);g.quadraticCurveTo(-76,-24,-118,-20);g.quadraticCurveTo(-156,-14,-176,-6);g.fillStyle=DC.l;g.fill();
 for(let i=0;i<9;i++)poly([[-166+i*18,13+i*.7],[-160+i*18,30+(i%3)*4],[-153+i*18,14+i*.7]],'#efe3cc');oval(-158,-6,5,3,DC.dk,.4);
 for(let i=0;i<14;i++){const X=6+R(i)*56,Y=-42+R(i+5)*50;g.beginPath();g.arc(X,Y,6,.4,2.6);g.strokeStyle=DC.dk;g.lineWidth=2;g.stroke()}
 // eye
 g.save();g.translate(-22,-34);g.rotate(-.22);oval(0,0,20,13,DC.dk);if(e>.03){oval(0,0,16,10.5*e,'#ff9a30');oval(0,0,12,7.5*e,'#ffd166');oval(0,0,2.7,10*e,'#1a0608');glow(EMBER,0,0,46,34,.6*e)}g.restore();line([[-44,-42],[-20,-54],[6,-46]],DC.dk,7);
 if(o.fire)for(let i=0;i<20;i++){const q=(t*1.5+i/20)%1;glow(q<.35?WHITE:q<.6?LAMP:EMBER,-150-q*330,24+q*70+(R(i)-.5)*70*q,24+q*92,20+q*78,(1-q)*o.fire)}
 else if(e>.5)for(let i=0;i<3;i++){const q=(t*.3+i/3)%1;alpha(.25*(1-q),()=>disc(-170-q*40,-8-q*70,5+q*18,'#8a7a78'))}})}

SCENES.peak=(t,a)=>{const u=a.up||0;sky('#26415f','#6f93b0','#e8d8c8');clouds(t,'#ffffff',.4);poly([[-hw-9,700],[-hw-9,520],[-330,330],[-250,420],[-150,240],[-60,360],[40,130],[150,330],[230,220],[hw+9,470],[hw+9,700]],'#7e95ab');poly([[40,130],[-8,226],[26,208],[46,250],[72,204],[96,232]],'#ffffff');poly([[-150,240],[-190,312],[-154,296],[-126,320],[-110,294]],'#ffffff');poly([[230,220],[196,286],[228,270],[262,292]],'#ffffff');
 poly([[-hw-9,700],[-hw-9,660],[-200,600],[-60,560],[80,470],[190,420],[hw+9,400],[hw+9,1000],[-hw-9,1000]],'#e4edf0');poly([[-hw-9,700],[-hw-9,672],[-200,616],[-60,580],[90,494],[200,446],[hw+9,430],[hw+9,1000]],'#c3d2da');
 at(178,428,1,1,()=>{poly([[-70,14],[-62,-70],[-20,-112],[44,-104],[82,-40],[90,14]],'#51606f');poly([[-36,12],[-28,-48],[4,-74],[42,-52],[52,12]],'#160c12');glow(EMBER,8,-14,70,60,.55+.2*Math.sin(t*1.2));for(let i=0;i<4;i++){const q=(t*.12+i/4)%1;alpha(.3*(1-q),()=>disc(10+q*50,-60-q*130,8+q*30,'#dfe5ea'))}});
 for(const[x,y,k]of[[-150,604,0],[-20,566,1],[70,506,2],[-250,640,1],[-90,640,2],[120,560,0]])at(x,y,1,1,()=>{if(k===0){g.beginPath();g.moveTo(-18,0);g.lineTo(-16,-30);g.quadraticCurveTo(0,-44,16,-28);g.quadraticCurveTo(20,-10,12,-4);g.quadraticCurveTo(12,8,6,0);g.closePath();g.fillStyle='#6b5a5a';g.fill();disc(0,-20,5,'#c98a5a')}if(k===1){g.beginPath();g.arc(0,-6,11,3,6.4);g.closePath();g.fillStyle='#7d8494';g.fill();box(-13,-8,26,4,'#5a6070')}if(k===2){line([[-3,2],[10,-52]],'#5a4034',4);poly([[7,-50],[14,-70],[14,-49]],'#8b8f9c')}});
 hero(-150+u*250,650-u*172,1.02-u*.2,{d:1,hood:1,lamp:1,walk:u>.02&&u<.98?1:0},t);for(let i=0;i<80;i++){const q=(t*(.1+R(i)*.1)+R(i+5))%1;disc((R(i+9)*2-1)*hw-q*120,q*720-20,1.3+R(i)*2,'#ffffff')}ground(690,'#120f17');const V=g.createLinearGradient(0,650,0,694);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,650,hw*2+10,46,V)};
SCENES.cave=(t,a)=>{const e=ez(a.eye||0),r=ez(a.rear||0),c=ez(a.close||0),b=a.burn||0,F=b>.01&&b<.995?.35+.65*(a._mv||0):0;box(-hw-5,-900,hw*2+10,2600,'#1a0c12');const G=g.createRadialGradient(60,430,20,60,430,560);G.addColorStop(0,mx('#7a3424','#e8703a',F));G.addColorStop(.6,mx('#381620','#8a3024',F));G.addColorStop(1,'#1a0c12');box(-hw-5,-300,hw*2+10,1000,G);
 for(let i=0;i<16;i++){const x=-hw+i*hw/8+R(i)*30,h=70+R(i+4)*190;poly([[x-26,-300],[x-20,40],[x,40+h],[x+20,40],[x+26,-300]],'#240f18')}
 poly([[-hw-9,700],[-hw-9,150],[-hw+90,330],[-hw+60,520],[-hw+130,660]],'#240f18');
 // the hoard
 for(let r2=0;r2<4;r2++){g.beginPath();g.moveTo(-hw-9,720);for(let x=-hw-9;x<hw+20;x+=20)g.lineTo(x,560+r2*30-Math.max(0,60-Math.abs(x-150)*.16)*(1-r2*.2)-14*Math.sin(x*.02+r2*2));g.lineTo(hw+9,720);g.closePath();g.fillStyle=['#8a5a24','#a87030','#c98a3a','#a06a2c'][r2];g.fill()}
 for(let i=0;i<150;i++){const x=(R(i)*2-1)*hw,y=570+R(i+50)*96;oval(x,y,7,3.4,['#ffd36b','#e8a83c','#fff0b0'][i%3]);if(i%17===0)glow(WHITE,x,y,16,16,.5+.5*Math.sin(t*2+i))}
 at(-190,600,1,1,()=>{poly([[-14,0],[-20,-34],[20,-34],[14,0]],'#ffd36b');box(-4,0,8,16,'#e8a83c');box(-14,14,28,5,'#ffd36b')});at(210,560,1.4,1.4,()=>poly([[-14,3],[-18,-14],[-8,-6],[0,-20],[8,-6],[18,-14],[14,3]],'#ffe08a'));
 const X=96-c*20,Y=430-r*190+c*70;dragonHead(X,Y,1.12+c*.12,t,{eye:e,jaw:F?.9:r*.25,fire:F});
 if(e<.98)alpha(.62*(1-e),()=>box(-hw-5,-900,hw*2+10,2600,'#140810'));
 if(F){for(let i=0;i<9;i++){const x=[-250,-215,-182,-40,-14,20,-290,60,-330][i];fire(x,672+(i%2)*8,(1.1+R(i)*.9)*(.6+b*.8)*F,t+i)}}
 hero(-112+(a.near?14:0),676,1.1,{d:1,cr:a.crown||0},t);if(F&&b>.68)glow(LAMP,-96,612,26,26,.9);
 embers(t,0,hw*1.4,680,460,.5+F*.5,EMBER);ground(692,'#120f17');const V=g.createLinearGradient(0,660,0,696);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,660,hw*2+10,38,V)};
SCENES.fly=(t,a)=>{const q=a.soar||0,n=cl((q-.5)*2);sky(mx('#3f7ea8','#0c1826',n),mx('#a8cfe0','#26364a',n),mx('#ffe0b0','#7a4a4a',n));stars(n,t);disc(150,120,34,mx('#fff3cf','#efe6cc',n));glow(WHITE,150,120,140,140,.5);
 // the island far below
 at(-20,560+Math.sin(t*.4)*4,1.5,.34,()=>{g.translate(0,-350);ISLEPATH();g.fillStyle=mx('#8aa86a','#1c2f30',n);g.fill();for(const k in SEEDS){const[x,y]=SEEDS[k];oval(x,y,46,46,mx(['#b9a860','#7a9a5c','#a8b878','#8a8a6a'][k.length%4],'#223a38',n));if(n>.3)glow(LAMP,x,y,30,60,.7*n)}});
 for(let i=0;i<9;i++)alpha(n,()=>glow(LAMP,-80+R(i)*60,600+R(i+3)*16,14,10,.9));
 for(let i=0;i<12;i++){const sp=hw*2+500,v=60+R(i)*220,x=hw+250-((t*v+R(i+7)*sp)%sp),y=60+R(i+2)*600;alpha(.25+.3*R(i+4),()=>{oval(x,y,120+R(i)*120,9+R(i+1)*14,mx('#ffffff','#4a5a70',n));oval(x+50,y-10,70,10,mx('#ffffff','#4a5a70',n))})}
 const fall=q>.06&&q<.24?Math.sin((q-.06)/.18*3.14):0;g.save();g.translate(0,fall*150);g.translate(20,330);g.rotate(fall*.7);dragonFly(0,0,1.55,t*(fall>.3?.2:1),0,1);g.restore();ground(700,'#120f17');const V=g.createLinearGradient(0,620,0,704);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,620,hw*2+10,86,V)};
const floatIsle=(x,y,s,t,lit)=>at(x,y+Math.sin(t*.7+x)*6,s,s,()=>{poly([[-110,0],[110,0],[70,34],[44,40],[20,96],[-6,52],[-36,78],[-58,34]],'#3a4658');poly([[-110,0],[110,0],[104,8],[-100,8]],'#6b8a78');for(const[a,w,h]of[[-62,24,90],[-20,34,150],[28,26,110],[66,20,70]]){box(a-w/2,-h,w,h,'#54637c');box(a-w/2,-h,w*.26,h,'#8fa3c0');poly([[a-w/2-6,-h],[a,-h-w*1.5],[a+w/2+6,-h]],'#2c3a55');for(let i=0;i<h/30;i++){box(a-3,-h+12+i*28,7,11,'#ffe3a0');if(lit)glow(LAMP,a,-h+17+i*28,20,20,.6)}}});
SCENES.sea=(t,a)=>{const l=ez(a.land||0);sky('#0c1830','#24406b','#6f8fb0');stars(1,t);disc(-150,130,34,'#efe6cc');glow(WHITE,-150,130,140,140,.5);clouds(t,'#4a628a',.35);
 floatIsle(90,400,1.15,t,1);floatIsle(-190,330,.55,t+2,1);floatIsle(250,270,.5,t+4,1);floatIsle(-60,250,.34,t+5,1);if(hw>400){floatIsle(-430,380,.7,t+1,1);floatIsle(470,360,.65,t+3,1)}glow(AZURE,90,520,220,120,.35);
 for(let r=0;r<6;r++){g.beginPath();g.moveTo(-hw-9,1000);for(let x=-hw-9;x<hw+20;x+=16)g.lineTo(x,560+r*22+Math.sin(x*.02+t*(1.2-r*.1)+r*2)*(3+r));g.lineTo(hw+9,1000);g.closePath();g.fillStyle=mx('#2c4a72','#101c30',r/5);g.fill()}
 for(let i=0;i<14;i++)alpha(l,()=>{const q=i/13,x=60-q*122,y=440+q*196;box(x-26,y,52,7,'#a9c4e0');box(x-26,y,52,2,'#e8f4ff');glow(AZURE,x,y,34,14,.4)});
 at(-104,648+Math.sin(t*1.3)*4,1,1,()=>{g.rotate(Math.sin(t*1.1)*.03);if(!l||1)hero(0,-4,1,{d:1,hood:1,pose:'sit',arm:[[20,-62],[34,-58]]},t);poly([[-70,-20],[74,-24],[52,14],[-48,14]],'#5a3a34');poly([[-70,-20],[74,-24],[70,-17],[-66,-13]],'#c98a5a');const o=l>.5?0:Math.sin(t*1.8)*.35;g.save();g.translate(32,-22);g.rotate(.7+o);line([[-34,-20],[60,36]],'#c9a878',4);oval(64,38,14,5,'#c9a878',.6);g.restore()});ground(692,'#120f17')};
SCENES.isle=(t,a)=>{const o=ez(a.ajar||0);sky('#4f8ac0','#a8d4ea','#fff0d0');clouds(t,'#ffffff',.6);floatIsle(-220,330,.6,t,0);floatIsle(230,260,.45,t+3,0);floatIsle(20,220,.3,t+5,0);if(hw>400){floatIsle(-460,280,.5,t+2,0);floatIsle(480,380,.7,t+4,0)}
 for(const[x,h]of[[-hw+40,240],[hw-50,260],[-hw*.55,190],[hw*.6,200]]){if(Math.abs(x)<170)continue;box(x-24,632-h,48,h,'#cdd6e0');box(x-24,632-h,12,h,'#ffffff');poly([[x-34,632-h],[x,632-h-60],[x+34,632-h]],'#4a6a9a')}
 box(-hw-5,626,hw*2+10,80,'#c9cfd4');box(-hw-5,626,hw*2+10,5,'#f3f6f8');for(let x=-hw;x<hw;x+=70)line([[x,630],[x-26,690]],'#a3acb5',2);
 at(60,640,1,1,()=>{glow(AZURE,0,-100,150,180,.3+.5*o);box(-60,-236,120,240,'#54637c');box(-60,-236,14,240,'#a9c0dc');box(-70,-246,140,16,'#6b7f9c');box(-70,-246,140,4,'#dfeaf5');box(-44,-222,88,224,o>.02?'#fff6e0':'#241a2a');if(o>.02)glow(WHITE,0,-110,120,160,.8*o);const w=88*(1-o*.8);box(-44,-222,w,224,'#6b3f38');box(-44,-222,w*.12,224,'#b8704e');for(const y of[-196,-118])box(-44+w*.2,y,w*.6,60,'#57302e');disc(-44+w*.88,-108,5,'#ffd36b');for(let i=0;i<4;i++)poly([[0,-300],[4,-290],[0,-280],[-4,-290]],'#ffffff')});
 box(150,626,40,6,'#8a6a4a');line([[156,630],[154,660]],'#8a6a4a',5);line([[184,630],[186,660]],'#8a6a4a',5);person(168,662,1.12,{...LOOKS.vell,d:-1,pose:'sit',arm:[[16,-72],[24,-82]],held(){oval(26,-86,5,6.5,'#fff6e8');box(20,-80,12,5,'#c9d4e0')}},t);
 hero(-120,672,1.12,{d:1,hood:0},t);ground(690,'#120f17');const V=g.createLinearGradient(0,660,0,694);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,660,hw*2+10,36,V)};
SCENES.trial=(t,a)=>{const q=a.through||0,z=q>.22&&q<.85;SCENES.gate(t*(q>0?.35:1),{gate:.05+.6*cl(q*1.6),crowd:1,run:q>0?.15:1,smoke:1,family:1,shield:q>.2?1:0,nohero:1,curtain:0,night:0});glow(WHITE,110,560,120,170,.5+.5*q);
 alpha(.16,()=>box(-hw-5,-900,hw*2+10,1590,'#a9d4ff'));for(const s of[-1,1])glow(AZURE,s*hw,300,hw*.6,520,.55);hero(-218+q*320,678,1.08,{d:1,walk:a._mv||0},t);if(q>.93)alpha((q-.93)*14,()=>box(-hw-5,-900,hw*2+10,1590,'#ffffff'));grass('#6b7a5a',t,686);ground(686,'#120f17')};
SCENES.study=(t,a)=>{const l=ez(a.learn||0),c=a.crown||0;box(-hw-5,-900,hw*2+10,2600,'#1a2238');const G=g.createRadialGradient(40,420,20,40,420,560);G.addColorStop(0,'#4a5f8a');G.addColorStop(1,'#1a2238');box(-hw-5,-300,hw*2+10,1000,G);
 for(let x=-hw-20,i=0;x<hw+20;x+=128,i++){if(Math.abs(x+64)<90)continue;box(x,60,116,580,'#2c2636');for(let r=0;r<8;r++){box(x+6,130+r*66,104,5,'#54404a');for(let b=0;b<10;b++){const h=36+R(i*31+r*7+b)*16;box(x+8+b*10,130+r*66-h,8.5,h,['#8c4a44','#4a6a8c','#a8814a','#5a7a5c','#6b4a72'][Math.floor(R(i+r*3+b*5)*5)])}}}
 g.beginPath();g.moveTo(-76,470);g.lineTo(-76,190);g.quadraticCurveTo(0,60,76,190);g.lineTo(76,470);g.closePath();g.fillStyle=mx('#a8d4ea','#16284a',l);g.fill();g.save();g.clip();if(l>.2)for(let i=0;i<30;i++)alpha(l,()=>disc((R(i)-.5)*150,110+R(i+4)*340,1.4,'#ffffff'));floatIsle(20,420,.4,t,l>.5);g.restore();box(-3,96,6,374,'#2c2636');box(-76,300,152,6,'#2c2636');box(-88,468,176,10,'#54404a');
 ground(640,'#2a2436');box(-hw-5,640,hw*2+10,4,'#54607c');
 who2('wiz2',28,650,1.04,-1,t+1);who2('vell',98,652,1.12,-1,t);who2('wiz3',170,650,1.06,-1,t+2);box(0,596,210,10,'#7a5340');box(0,596,210,3,'#d9a070');box(14,606,9,56,'#54362e');box(188,606,9,56,'#54362e');box(30,580,26,16,'#e9dcc4');box(120,584,12,12,'#8fb0d0');at(156,590,1,1,()=>{g.rotate(.9);box(-5,-10,10,12,'#e9dcc4')});
 for(let i=0;i<9;i++){const X=-190+i*46,Y=560-l*(170+R(i)*170)+Math.sin(t*1.2+i)*8*l;if(l<.03)continue;alpha(l,()=>{at(X,Y,1,1,()=>{g.rotate(Math.sin(t*.8+i)*.3);if(i%3===0){box(-4,-14,8,22,'#efe3cc');poly([[-3,-15],[0,-28+Math.sin(t*9+i)*2],[3,-15]],'#ffd98a');glow(LAMP,0,-20,34,34,.8)}else if(i%3===1){poly([[-18,-6],[0,-1],[18,-6],[18,8],[0,13],[-18,8]],'#e9dcc4');line([[0,-1],[0,13]],'#8c4a44',2)}else{box(-12,-4,24,5,'#7a5340');for(const q of[-10,10])line([[q,0],[q,18]],'#7a5340',3);line([[-12,-4],[-12,-30]],'#7a5340',4)}});glow(AZURE,X,Y,40,40,.3)})}
 hero(-118,674,1.14,{d:1,cr:c,arm:l>.5&&c<.1?[[20,-84],[30,-98]]:null},t);if(l)glow(AZURE,-84,570,70,70,.6*l);drift(AZURE,t,.07*l,560,5);ground(690,'#120f17');const V=g.createLinearGradient(0,660,0,694);V.addColorStop(0,'rgba(18,15,23,0)');V.addColorStop(1,'#120f17');box(-hw-5,660,hw*2+10,36,V)};

Object.assign(CAM,{bed:[1.6,220],tower:[1.25,260],peak:[1.2,300],isle:[1.25,260],study:[1.3,250],cave:[1.12,330]});
for(const n of['bed','tower','peak','isle','study','cave']){const f=SCENES[n],[m,w]=CAM[n];SCENES[n]=(t,a)=>{const z=Math.max(1,Math.min(m,hw/w));g.save();g.translate(0,676*(1-z));g.scale(z,z);f(t,a);g.restore();if(z>1)ground(690,'#120f17')}}
