// "The Wooden Horse" - 37 s. One world: Troy's wall and gate on the left, the beach and sea on the right.
// Floor line GB. Every shot is a camera on this world.
const GB=900, HZ=560;
const GREEK={skin:'#E9C7A2',cloth:'#B8452E',hood:'#8E2F2C',hand:'#E9C7A2',face:INK,leg:'#3A2A2A',shoe:'#17141F',finger:INK};
const TROJ_M={skin:'#E4BE98',cloth:'#3A5C9A',hood:'#223A6C',hand:'#E4BE98',face:INK,leg:'#2C2A49',shoe:'#17141F',finger:INK,hair:'#3A2230'};
const TROJ_W=WOMAN;
const MODE=t=>t<12.5?'dusk':t<25?'dawn':t<31?'night':'fire';   // sky and light by time
const SKYC={dusk:['#3F3480','#7A56A0','#C96BB0','#FF8F7A','#FFC66E'],dawn:['#5B6FB0','#B58CC0','#F2A5A0','#FFC49A','#FFE2A8'],night:['#0B0C24','#161A40','#252A5C','#2E3470','#3A3E7A'],fire:['#1A0C22','#3A1630','#8A2C2C','#E8602C','#FFA640']};
function sky(x,mode,t){const c=SKYC[mode],g=x.createLinearGradient(0,-300,0,HZ+40);c.forEach((s,i)=>g.addColorStop(i/(c.length-1),s));x.fillStyle=g;x.fillRect(-600,-600,W+1200,HZ+700);
 const r=rng(5);if(mode==='night'||mode==='fire'){x.fillStyle='rgba(255,255,235,.85)';for(let i=0;i<60;i++){const sx=-300+r()*2500,sy=-100+r()*520,tw=.5+.5*Math.sin(t*2+i);x.globalAlpha=(mode==='night'?.9:.3)*tw;x.fillRect(sx,sy,3,3)}x.globalAlpha=1}
 if(mode==='night'){x.fillStyle='#EDEBD0';x.beginPath();x.arc(1450,200,62,0,7);x.fill();x.fillStyle='rgba(20,20,60,.18)';x.beginPath();x.arc(1470,185,50,0,7);x.fill();const gl=x.createRadialGradient(1450,200,40,1450,200,360);gl.addColorStop(0,'rgba(220,220,255,.25)');gl.addColorStop(1,'rgba(220,220,255,0)');x.fillStyle=gl;x.fillRect(1000,-200,900,800)}
 if(mode==='dusk'||mode==='dawn'){const sx=mode==='dusk'?1500:1250,sy=mode==='dusk'?HZ-30:HZ-60,gl=x.createRadialGradient(sx,sy,10,sx,sy,640);gl.addColorStop(0,mode==='dusk'?'rgba(255,230,170,.95)':'rgba(255,240,200,.9)');gl.addColorStop(.3,'rgba(255,190,130,.4)');gl.addColorStop(1,'rgba(255,160,120,0)');x.fillStyle=gl;x.fillRect(sx-700,sy-700,1400,1400);x.fillStyle=mode==='dusk'?'#FFE9B0':'#FFF3C8';x.beginPath();x.arc(sx,sy,54,0,7);x.fill()}
 if(mode==='fire'){const gl=x.createRadialGradient(560,HZ-80,10,560,HZ-80,900);gl.addColorStop(0,'rgba(255,150,60,.65)');gl.addColorStop(1,'rgba(255,100,40,0)');x.fillStyle=gl;x.fillRect(-400,-300,1900,1300)}
 x.fillStyle=mode==='night'?'rgba(40,44,92,.55)':'rgba(60,44,100,.38)';for(const cl of [[300,160,520,44],[1100,110,640,52],[1700,230,460,36],[700,300,420,30]]){x.beginPath();x.ellipse(cl[0]+Math.sin(t*.05+cl[0])*20,cl[1],cl[2],cl[3],0,0,7);x.fill()}}
function sea(x,mode,t){const c={dusk:['#6A4A9A','#2A2A6A'],dawn:['#7A8CC0','#3A5A90'],night:['#161C44','#0A0E2A'],fire:['#6A2A3A','#2A1020']}[mode],g=x.createLinearGradient(0,HZ,0,HZ+300);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);x.fillStyle=g;x.fillRect(-600,HZ,W+1200,340);
 x.fillStyle=mode==='night'?'rgba(230,230,255,.16)':'rgba(255,220,170,.22)';for(let i=0;i<26;i++){const y=HZ+8+i*11,wv=Math.sin(t*.8+i*1.7)*30,wd=40+((i*37)%90);x.fillRect(1200+((i*173)%800)+wv,y,wd*(1+i*.04),3)}}
function ship(x,sx,sy,sc,col='#2A1A2A'){x.save();x.translate(sx,sy);x.scale(sc,sc);x.fillStyle=col;x.beginPath();x.moveTo(-150,0);x.lineTo(150,0);x.quadraticCurveTo(120,50,60,58);x.lineTo(-90,58);x.quadraticCurveTo(-140,45,-150,0);x.closePath();x.fill();x.fillRect(-4,-190,8,190);
 x.fillStyle='#EBD9B8';x.beginPath();x.moveTo(8,-180);x.quadraticCurveTo(120,-120,100,-20);x.lineTo(8,-20);x.closePath();x.fill();x.fillStyle='#B8452E';x.fillRect(8,-110,98,14);x.restore()}
function city(x,mode,t){ // Troy: wall, towers, gate, houses on the hill. world x -300..1000
 const lit=mode==='night'?.25:mode==='fire'?.9:.6,wall=mode==='night'?'#3A3560':mode==='fire'?'#6A3A3A':'#B88A78',dark=mode==='night'?'#262248':mode==='fire'?'#4A2428':'#8A5E58';
 x.fillStyle=dark;for(let i=0;i<9;i++){x.fillRect(-300+i*120,330-((i*53)%90),100,300)} // houses behind
 x.fillStyle=wall;x.fillRect(-340,400,1380,260);for(let i=0;i<23;i++)x.fillRect(-340+i*62,372,38,32); // wall + battlements
 for(const tx of [-200,980]){x.fillStyle=wall;x.fillRect(tx,250,150,410);for(let i=0;i<4;i++)x.fillRect(tx-6+i*40,222,28,32);x.fillStyle=dark;x.fillRect(tx+55,330,40,70)}
 x.fillStyle=dark;x.beginPath();x.moveTo(380,660);x.lineTo(380,520);x.quadraticCurveTo(480,430,580,520);x.lineTo(580,660);x.closePath();x.fill(); // gate arch (frame)
 x.fillStyle=`rgba(255,200,120,${lit})`;const r=rng(11);for(let i=0;i<14;i++){const wx=-280+r()*1280,wy=420+r()*160;if(mode!=='night'||r()<.35)x.fillRect(wx,wy,12,20)}
 if(mode==='fire'){for(const fx of [-110,1060,150,760,320]){for(let k=0;k<3;k++){const fl=Math.sin(t*9+fx+k*2)*.5+.5,hh=70+fl*70+k*18;x.fillStyle=['rgba(255,120,40,.85)','rgba(255,180,60,.9)','rgba(255,240,160,.9)'][k];x.beginPath();x.moveTo(fx-48+k*12,230+k*30);x.quadraticCurveTo(fx-30,230-hh+k*30,fx+4+k*4,230-hh*1.2+k*30);x.quadraticCurveTo(fx+36,230-hh*.4+k*30,fx+48-k*12,230+k*30);x.closePath();x.fill()}}}}
function gateDoors(x,open,mode){ // two leaves, hinged on the outside of the arch
 const col=mode==='night'?'#3A2A24':'#6A4A38';x.fillStyle=col;const w=100*(1-open*.9);x.fillRect(380,520,w,140);x.fillRect(580-w,520,w,140);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(380,520,w,8);x.fillRect(580-w,520,w,8);
 if(open>.1){x.fillStyle=mode==='fire'?'rgba(255,150,60,.9)':'rgba(255,200,120,.5)';x.beginPath();x.rect(380+w,540,200-2*w,120);x.fill()}}
function ground(x,mode){const c={dusk:['#B88A5A','#6A4A38'],dawn:['#C8A070','#7A5A44'],night:['#2A2A48','#14142A'],fire:['#5A3030','#2A1418']}[mode],g=x.createLinearGradient(0,660,0,1080);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);x.fillStyle=g;x.fillRect(-600,660,W+1200,500);
 x.fillStyle=mode==='night'?'rgba(180,190,255,.2)':'rgba(255,255,255,.35)';x.beginPath();x.moveTo(1050,665);for(let i=0;i<=20;i++)x.lineTo(1050+i*50,665+Math.sin(i*1.3)*6);x.lineTo(2100,672);x.lineTo(1050,672);x.closePath();x.fill()}
function horse(x,cx,gy,sc,t,hatch=0){ // wooden horse on a wheeled base; hatch 0..1 opens the belly
 x.save();x.translate(cx,gy);x.scale(sc,sc);const wood='#A8703A',dk='#7A4A22',lt='#C88E52';
 x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(0,6,260,26,0,0,7);x.fill();
 x.fillStyle=dk;x.fillRect(-250,-52,500,28);for(const wx of [-190,0,190]){x.fillStyle='#4A2E18';x.beginPath();x.arc(wx,-18,34,0,7);x.fill();x.fillStyle=lt;x.beginPath();x.arc(wx,-18,12,0,7);x.fill()}
 for(const lx of [-170,-95,95,170]){x.fillStyle=wood;x.fillRect(lx-24,-310,48,262);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(lx+8,-310,16,262)}
 x.fillStyle=wood;x.beginPath();x.ellipse(0,-370,250,120,0,0,7);x.fill();
 x.beginPath();x.moveTo(110,-440);x.lineTo(175,-660);x.lineTo(250,-720);x.lineTo(330,-712);x.lineTo(470,-610);x.lineTo(478,-566);x.lineTo(430,-540);x.lineTo(330,-572);x.lineTo(270,-430);x.closePath();x.fill();
 x.fillStyle=dk;x.beginPath();x.moveTo(168,-650);for(let i=0;i<6;i++){x.lineTo(150-i*6,-620+i*34);x.lineTo(176-i*4,-600+i*34)}x.lineTo(112,-430);x.lineTo(210,-640);x.closePath();x.fill(); // mane
 x.fillStyle=wood;x.beginPath();x.moveTo(262,-716);x.lineTo(280,-790);x.lineTo(312,-716);x.closePath();x.fill();x.beginPath();x.moveTo(316,-712);x.lineTo(346,-780);x.lineTo(362,-704);x.closePath();x.fill(); // ears
 x.fillStyle=dk;x.beginPath();x.ellipse(452,-574,8,6,0,0,7);x.fill();
 x.beginPath();x.moveTo(-240,-420);x.quadraticCurveTo(-330,-400,-340,-290);x.lineTo(-300,-300);x.quadraticCurveTo(-290,-380,-230,-380);x.closePath();x.fill(); // tail
 x.fillStyle='#2A1A10';x.beginPath();x.arc(372,-640,9,0,7);x.fill();
 x.strokeStyle=dk;x.lineWidth=5;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*80,-470);x.quadraticCurveTo(i*80+20,-370,i*80,-270);x.stroke()}
 x.fillStyle='rgba(255,255,255,.1)';x.beginPath();x.ellipse(-30,-420,200,50,0,0,7);x.fill();
 x.fillStyle=hatch>0?'#140C08':dk;x.save();x.translate(-20,-290);x.scale(1,1);x.fillRect(-45,0,90,10+hatch*50);x.restore();x.restore()}
function helmet(x,p,plume='#B8452E'){const hy=p.y+(-HR-20+(p.headY||0))*p.s,hx=p.x+(p.headX||0)*p.s,s=p.s;x.save();x.translate(hx,hy);x.rotate(p.tilt||0);x.scale(s,s);x.fillStyle='#B8873A';x.beginPath();x.moveTo(-HR-6,6);x.quadraticCurveTo(-HR-10,-HR-26,0,-HR-24);x.quadraticCurveTo(HR+10,-HR-26,HR+6,6);x.lineTo(HR-14,-26);x.quadraticCurveTo(0,-52,-HR+14,-26);x.closePath();x.fill();x.fillStyle=plume;x.beginPath();x.moveTo(-26,-HR-20);x.quadraticCurveTo(0,-HR-110,70,-HR-70);x.quadraticCurveTo(30,-HR-60,26,-HR-20);x.closePath();x.fill();x.restore()}
function spear(x,hx,hy,len=520,s=.66){x.strokeStyle='#5A3A22';x.lineWidth=9*s;x.lineCap='round';x.beginPath();x.moveTo(hx,hy+len*.28*s);x.lineTo(hx,hy-len*s);x.stroke();x.fillStyle='#C8C8D0';x.beginPath();x.moveTo(hx-12*s,hy-len*s);x.lineTo(hx,hy-len*s-60*s);x.lineTo(hx+12*s,hy-len*s);x.closePath();x.fill()}
// ---------------- world timeline ----------------
const S=.66;
const hx=t=>t<20.2?600:t<25.2?lerp(1500,900,0)+0:900;                    // placeholder replaced below
const HORSE_X=t=>t<20.0?560:lerp(1500,980,ramp(t,20.2,25.0));              // beach (left of sea) then dragged to the gate
const horseAtGate=t=>t>=20;
const hatchOpen=t=>ease(seg(t,26.5,27.8))*(1-ease(seg(t,30.6,31.4)));
// Greek soldiers at the horse (shots 1) and who climb out (shot 5)
const climb={y0:GB-420,y1:GB};
function greek1(t){const p={x:1010,y:standY(GB,S),s:S,face:-1,breath:t*2.1,look:-.5,brow:0,mouth:.2,blink:blinkAt(t,[2.2,8.4]),hands:{r:[88,-150]},showH:{r:true}};return p}
function greekWalkOff(t){const w=makeWalk({pts:[[1500,GB],[2250,GB]],t0:9.4,t1:13.0,steps:7,s:S}).at(t),p={x:w.c[0],y:standY(w.c[1],S),s:S,face:1,breath:t*2.1,brow:-.3,mouth:.1};return walkPose(p,w)}
const walkT1=makeWalk({pts:[[2100,GB],[1180,GB]],t0:12.9,t1:16.4,steps:6,s:S}),walkT2=makeWalk({pts:[[2350,GB],[1360,GB]],t0:13.3,t1:16.8,steps:6,s:S});
function trojan(w,t,face=-1){const q=w.at(t),p={x:q.c[0],y:standY(q.c[1],S),s:S,face,breath:t*2,look:-.4,lookY:-.3,brow:kf(t,[[12.9,0],[16.4,.9]]),wide:kf(t,[[12.9,0],[16.4,1.2]]),mouth:kf(t,[[12.9,.1],[16.4,.1]]),open:kf(t,[[12.9,0],[16,0],[16.6,.5]]),blink:blinkAt(t,[14.2])};return walkPose(p,q)}
const pullPts=i=>[[1500+i*130,GB],[1500+i*130-520,GB]];
const pullers=[0,1,2].map(i=>makeWalk({pts:[[760+i*150,GB],[760+i*150-0,GB]],t0:20.2,t1:25,steps:8,s:S}));
const hpath=t=>HORSE_X(t);
function puller(i,t){const x0=HORSE_X(t)-420-i*170,q=pullers[i].at(t),mv=ramp(t,20.2,25.0),w={c:[x0,GB],s:S,lW:[x0-30,GB-(Math.sin(t*7+i)>0?18:0)],rW:[x0+30,GB-(Math.sin(t*7+i)<=0?18:0)],bob:Math.abs(Math.sin(t*7+i))*6*S,moving:mv>0&&mv<1,U:mv},p={x:x0,y:standY(GB,S),s:S,face:-1,breath:t*2+i,mouth:.7,brow:.4,laugh:t>21&&i!==1?1:0,look:-.5,blink:0,hands:{l:[-120,60],r:[-120,60]},tuck:{}};return walkPose(p,w,{arms:false})}
function crowdCheer(x,t){for(let i=0;i<5;i++){const cx=560-i*120,p={x:cx,y:standY(GB,S*.8),s:S*.8,face:1,breath:t*2+i,laugh:1,mouth:.8,brow:.5,blink:0,hands:{l:[-100,-190-Math.abs(Math.sin(t*5+i))*30],r:[100,-190-Math.abs(Math.sin(t*5+i+1))*30]},showH:{l:true,r:true}};actor(x,'c'+i,[TROJ_M,TROJ_W,GUEST_A,GUEST_B,TROJ_M][i],p,{z:1})}}
// shot 5: soldier slides down a rope from the hatch, then three run to the gate (shots 5-6)
const runPts=i=>[[HORSE_X(30)-60-i*70,GB],[480,GB]];
const runW=[0,1,2].map(i=>makeWalk({pts:[[960-i*120,GB],[600-i*210,GB]],t0:28.9+i*.7,t1:31.9+i*.2,steps:9,s:S}));
function soldier(i,t){const q=runW[i].at(t),down=kf(t,[[27.2,GB-420],[27.9,GB-230],[28.8,GB],[29,GB]]);const p={x:q.c[0],y:t<28.9&&i===0?standY(down,S):standY(q.c[1],S),s:S,face:-1,breath:t*2,brow:-.4,mouth:.2,blink:blinkAt(t,[28.2]),hands:t<28.9?{l:[-70,-60],r:[70,-60]}:undefined};if(t<28.9&&i===0)return Object.assign(p,{x:HORSE_X(t)-12,hands:{l:[-60,-120],r:[60,-120]}});return walkPose(p,q)}
// ---------------- film ----------------
const CUTS=[0,180,375,525,600,750,930,1110];
FILM={dur:37,cuts:CUTS,fadeIn:.6,fadeOut:.9,
 cam(s,u,t){return [
  {x:lerp(960,1080,ease(u)),y:540,z:.95,b:[2,1,0]},
  {x:lerp(1100,860,ease(u)),y:lerp(560,500,ease(u)),z:lerp(.95,1.25,ease(u)),b:[3,1.5,0]},
  {x:lerp(1500,1250,ease(u)),y:600,z:1.05,b:[3,1.5,0]},
  {x:1230,y:lerp(560,520,ease(u)),z:lerp(2.2,2.5,u),b:[10,6,0]},
  {x:lerp(1300,780,ease(u)),y:600,z:1.0,b:[3,1.5,0]},
  {x:lerp(1200,900,ease(u)),y:lerp(600,560,ease(u)),z:lerp(1.1,1.3,ease(u)),b:[3,1.8,0]},
  {x:lerp(820,700,ease(u)),y:lerp(560,520,u),z:lerp(.95,.9,u),b:[2,1.2,0]}][s]},
 warm(t){return t>31?.8:t<12.5?.1:t>25?0:.3},
 draw(t,cam,sh,u){const mode=MODE(t);
  let x=layer('bg',cam,.35);sky(x,mode,t);sea(x,mode,t);if(t<12){const k=ease(seg(t,7.5,12.5));ship(x,lerp(1500,2100,k),HZ-14,.55,'#2A1A32');ship(x,lerp(1100,1750,k),HZ-6,.7,'#2A1A32');ship(x,lerp(1800,2500,k),HZ-10,.45,'#2A1A32')}else if(t<19){ship(x,2100,HZ-14,.5,'#2A1A32')}
  x=layer('mid',cam,.7);city(x,mode,t);gateDoors(x,t<30?0:ease(seg(t,31.2,32.4)),mode);
  x=layer('act',cam);ground(x,mode);
  // horse
  const hxx=HORSE_X(t),ha=hatchOpen(t);horse(x,hxx,GB+4,.62,t,ha);
  if(t>=2&&t<12.5){const k=ease(seg(t,3,6));x.strokeStyle='#5A3A22';x.lineWidth=6;x.beginPath();x.moveTo(hxx+120,GB-210*.62);x.lineTo(hxx+170,GB+ (1-k)*0)}
  // actors
  if(t<12.5&&sh<=1){const a=greek1(t),b=greekWalkOff(t);actor(x,'g1',GREEK,a,cam,'rgba(255,196,150,1)',1);helmet(x,a);spear(x,a.x+88*S,a.y-150*S,560,S);if(t>9.4){actor(x,'g2',GREEK,b,cam,'rgba(255,196,150,1)',1);helmet(x,b)}}
  if(t>=12.6&&t<20.2){const a=trojan(walkT1,t),b=trojan(walkT2,t);actor(x,'t1',TROJ_M,a,cam,'rgba(255,214,170,1)',-1);actor(x,'t2',TROJ_W,b,cam,'rgba(255,214,170,1)',-1)}
  if(t>=20&&t<25.4){for(let i=0;i<3;i++){const p=puller(i,t);actor(x,'p'+i,[TROJ_M,GUEST_B,TROJ_W][i],p,cam,'rgba(255,200,150,1)',-1);x.strokeStyle='#C8A878';x.lineWidth=5;x.beginPath();x.moveTo(p.x-60*S,p.y+120*S);x.quadraticCurveTo((p.x+hxx)/2,GB-60,hxx+260*.62,GB-300*.62);x.stroke()}crowdCheer(x,t)}
  if(t>=27&&t<35.5){for(let i=0;i<3;i++){const p=soldier(i,t);if(i===0||t>28.9){const emerge=i===0&&t<28.9;if(emerge){x.save();x.beginPath();x.rect(-600,GB-142,W+1200,600);x.clip()}actor(x,'s'+i,GREEK,p,cam,'rgba(255,170,110,1)',-1);helmet(x,p,i?'#8A2C2C':'#B8452E');if(emerge)x.restore()}}
   if(t>27.2&&t<28.9){const p=soldier(0,t);x.strokeStyle='#C8A878';x.lineWidth=5;x.beginPath();x.moveTo(HORSE_X(t)-12,GB-250*.62);x.lineTo(HORSE_X(t)-12,p.y+120*S);x.stroke()}}
  // lights
  const f=layer('fg',cam);if(mode==='night'||mode==='fire'){const g=f.createRadialGradient(480,640,40,480,640,900);g.addColorStop(0,mode==='fire'?'rgba(255,150,60,.28)':'rgba(120,140,255,.10)');g.addColorStop(1,'rgba(0,0,0,0)');f.fillStyle=g;f.fillRect(-400,-300,2800,1600)}
  comp([['bg',cam.b[0]],['mid',cam.b[1]],['act',cam.b[1]*.4],['fg',0]])}
 ,plants(){return {g:[],t:walkT1.plants()}}};
say(9.4,'whoosh');say(12.9,'whoosh');say(20.2,'thud');say(23.5,'thud');say(27.0,'creak');say(28.8,'thud');say(32.0,'gate');
