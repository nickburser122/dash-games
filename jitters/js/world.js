const ZLEN=15000;
const AB={hammer:['🔨','PANCAKED','double jump · landings stomp goons + junk','#b58cff','SPLAT!'],slice:['🔪','HALF OFF','auto-duck · legs slice goons','#ff8a5c','SLICED!'],torch:['🔥','EXTRA ROAST','smashes everything she touches','#ff6a2e','TOASTED!'],zap:['⚡','WIRED','coffee magnet · zaps goons ahead','#ffe14a','FRIED!'],frost:['🧊','BRAIN FREEZE','caffeine frozen · shatters goons','#8fe3ff','SHATTER!'],gum:['🍬','BUBBLEGUM','floaty jumps · bounces off goons','#ff7ac8','BOING!']};
const GIVE={bonk:'hammer',chop:'slice',flambo:'torch',zappy:'zap',brr:'frost',gummy:'gum'},GK=Object.keys(GIVE);
Object.assign(GIVE,{pop:'gum',jelly:'zap'});
const canKill=o=>!!P.ab&&(o.goon||P.ab==='torch'||(P.ab==='hammer'&&o.k==='lo'));
const GLY=['麵','茶','龍','福','酒','咖啡','餃子'],ADS=['SLEEP IS A MYTH','EAT MORE BEANS','HOT BEAN WATER','DECAF = LIES'];
let segs=[],obs=[],cups=[],cs=0,cx=0,cy=0,lastPat='',pn=0;

function findSeg(s){for(const g of segs)if(s<g.s0+g.len)return g;return segs[segs.length-1];}
function trk(s,h){const g=findSeg(s),d=s-g.s0;return g.t==='w'?{x:g.x0-h,y:g.y0-d,a:-Math.PI/2,g}:{x:g.x0+d,y:g.y0-h,a:0,g};}
function addSeg(t,len){segs.push({t,s0:cs,len,x0:cx,y0:cy,z:Math.floor(cs/ZLEN)});cs+=len;if(t==='w')cy-=len;else cx+=len;}
function addOb(k,s,o){const p=trk(s,0);obs.push(Object.assign({k,s,x:p.x,y:p.y,a:p.a,z:Math.floor(s/ZLEN),r:rnd(9),w:56,h0:0,h1:78,give:GIVE[k],goon:!!GIVE[k]||k==='drone'},o));}
function addCup(s,h,big){const p=trk(s,h);cups.push({s,h,x:p.x,y:p.y,big,r:rnd(9)});}
function gen(){
  while(cs<P.s+2800){
    const d=Math.min(1,cs/70000),S=cs,v=540+Math.min(430,cs/110),jd=v*.69,fc=60+v*.06,R=Math.random;
    if(cs<1200){addSeg('g',1200);continue;}
    if(P.caf<.56&&P.s>G.refill+100){
      addSeg('g',v*1.25);
      G.refill=S+v*.6;
      addCup(G.refill,204,true);
      cups[cups.length-1].reserve=true;
      continue;
    }
    const zone=Math.floor(S/ZLEN),local=[null,null,null,null,'pop','jelly'][zone%6];
    const o=['hop','duck','gap','gap','enemy','enemy','mob','drone','combo','isle'];
    if(cy>-1000)o.push('wall','wall');
    if(cy<-250)o.push('drop','drop','stairs');
    let p;do p=pick(o);while(p===lastPat);
    if(pn<4)p=['hop','gap','enemy','mob'][pn];else if(lastPat==='enemy'&&R()<.45)p='mob';
    const debut=local&&G.debut!==zone;
    if(debut){p='enemy';G.debut=zone;}
    pn++;lastPat=p;
    const goon=s=>addOb(local&&(debut||R()<.6)?local:pick(GK),s,{w:60,h1:92}),hang=s=>addOb('hi',s,{w:120,h0:62,h1:240});
    if(p==='hop'){addSeg('g',820);addOb('lo',S+400);if(R()<.5)addCup(S+400-fc,36);if(R()<d+.2)addOb('lo',S+720);}
    else if(p==='duck'){addSeg('g',560+jd);hang(S+420);if(R()<.35+d*.4){addOb('lo',S+460+jd*.8);if(R()<.6)addCup(S+460+jd*.8-fc,36);}}
    else if(p==='gap'){addSeg('g',300);if(R()<.65)addCup(cs+30,36);addSeg('gap',rnd(210,300+d*90));addSeg('g',300);}
    else if(p==='enemy'){addSeg('g',860);goon(S+430);if(R()<.5)addCup(S+430-fc,36);}
    else if(p==='mob'){addSeg('g',780+v*2);for(let i=0;i<3;i++)goon(S+460+v*i);addCup(S+460+v*2-fc,36);}
    else if(p==='drone'){addSeg('g',800);addOb('drone',S+420,{w:60,hc:95});if(R()<.7)addCup(S+420,30);}
    else if(p==='combo'){addSeg('g',1200);addOb('lo',S+300);hang(S+680);addOb('lo',S+1040);if(R()<.6)addCup(S+1040-fc,36);}
    else if(p==='isle'){addSeg('g',320);addSeg('gap',jd*.24);addSeg('g',jd*.32);addCup(cs-jd*.16,36,true);addSeg('gap',jd*.24);addSeg('g',320);}
    else if(p==='wall'){
      addSeg('g',420);const h=rnd(650,1150),ws=cs;addSeg('w',h);
      for(let u=260;u<h-220;u+=rnd(270,350))if(R()<.7){addOb('wl',ws+u,{w:50,h1:52});if(R()<.3)addCup(ws+u+70,30);}
      addSeg('g',460);
    }
    else if(p==='drop'){addSeg('g',340);cy+=rnd(380,720);addSeg('g',760);}
    else{for(let i=0;i<3;i++){addSeg('g',250);addSeg('gap',150);cy+=170;}addSeg('g',420);}
    addSeg('g',rnd(240,400)*(1-d*.35));
  }
}

function tiles(par,tw,fn){const off=cam.x*par,i0=Math.floor(off/tw)-1,n=Math.ceil(W/tw)+2;for(let i=i0;i<i0+n;i++){ctx.save();ctx.translate(i*tw-off,0);fn(i);ctx.restore();}}
function sky(a){const g=ctx.createLinearGradient(0,0,0,H);a.forEach((c,i)=>g.addColorStop(c[0],c[1]));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);return g;}
function roofCap(c,y,w,fill){ctx.beginPath();ctx.moveTo(c-w/2-26,y-6);ctx.quadraticCurveTo(c-w/2+6,y+12,c-w*.26,y-24);ctx.lineTo(c+w*.26,y-24);ctx.quadraticCurveTo(c+w/2-6,y+12,c+w/2+26,y-6);ctx.lineTo(c+w/2,y+12);ctx.lineTo(c-w/2,y+12);ctx.closePath();ctx.fillStyle=fill;ctx.fill();}

function bgKitchen(T,by){
  sky([[0,'#ffe8b8'],[.6,'#ffc48f'],[1,'#f0866e']]);
  tiles(.05,120,i=>{ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(0,0,60,H);ctx.fillStyle='rgba(240,110,80,.16)';for(let y=30;y<H;y+=120){ctx.beginPath();ctx.moveTo(90,y);ctx.lineTo(108,y+26);ctx.lineTo(90,y+52);ctx.lineTo(72,y+26);ctx.fill();}});
  tiles(.09,1500,i=>{
    const y=60+by*.4;rr(260,y,420,300,26,'#fff7e6',6);
    const s=ctx.createLinearGradient(0,y,0,y+300);s.addColorStop(0,'#7fd8ff');s.addColorStop(1,'#ffe9a8');rr(278,y+18,384,264,14,s,0);
    blob(560,y+112,46,46,'#fff6b0',0);rr(330,y+70,120,30,15,'rgba(255,255,255,.8)',0);rr(360,y+52,70,30,15,'rgba(255,255,255,.8)',0);
    ctx.fillStyle='#fff7e6';ctx.fillRect(464,y+18,12,264);ctx.fillRect(278,y+140,384,12);
    ctx.fillStyle='rgba(255,250,200,.17)';ctx.beginPath();ctx.moveTo(278,y+18);ctx.lineTo(662,y+18);ctx.lineTo(1280,H);ctx.lineTo(520,H);ctx.fill();
    rr(236,y-14,70,210,22,'#ff5a4f',5);rr(634,y-14,70,210,22,'#ff5a4f',5);rr(220,y-26,500,18,9,'#b5651d',4);
  });
  const ty=H*.6+by;ctx.fillStyle='#2a9d8f';ctx.fillRect(0,ty,W,H);ctx.fillStyle='rgba(255,255,255,.13)';
  tiles(.12,64,i=>ctx.fillRect(0,ty,3,H));for(let y=ty+60;y<H+90;y+=64)ctx.fillRect(0,y,W,3);
  ctx.fillStyle='#1d6f66';ctx.fillRect(0,ty-10,W,14);
  tiles(.2,560,i=>{
    const y=H*.3+hash(i)*90+by*.7;rr(30,y,420,16,6,'#c9773c',4);
    for(let j=0;j<4;j++){const h=hash(i*7+j),x=60+j*95,jh=50+h*40;rr(x,y-jh,56,jh,10,['#ff8a5c','#ffd166','#8ecae6','#b5e48c'][(i+j)&3],4);rr(x-4,y-jh-12,64,14,5,'#6b3e26',4);rr(x+10,y-jh*.62,36,18,3,'#fff8e7',2);}
    for(let j=0;j<3;j++){
      ctx.save();ctx.translate(110+j*120,y+16);ctx.rotate(Math.sin(T*2+i+j)*.13);ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,70);ctx.stroke();
      if(j===1){ctx.lineWidth=3;for(let k=-1;k<=1;k++){ctx.beginPath();ctx.ellipse(0,92,5+Math.abs(k)*9,24,0,0,TAU);ctx.stroke();}}else blob(0,88,20,20,j?'#e9c46a':'#d9dee3',4);
      ctx.restore();
    }
  });
  tiles(.42,820,i=>{
    const y=H*.66+by*1.3+70;
    rr(80,y-150,190,150,24,'#e63946',5);rr(60,y-166,230,22,10,'#c1121f',5);blob(175,y-176,16,9,'#221528',0);
    for(let k=0;k<4;k++){const u=(T*.5+k*.25+hash(i))%1;ctx.globalAlpha=(1-u)*.5;blob(175+Math.sin(u*6+k)*26,y-190-u*190,18+u*26,18+u*26,'#fff',0);}ctx.globalAlpha=1;
    rr(480,y-230,70,230,16,'#8ecae6',5);rr(492,y-262,46,36,8,'#219ebc',5);rr(494,y-150,42,60,6,'#fff8e7',3);
    for(let k=0;k<5;k++)rr(630,y-22-k*14,150,14,7,k%2?'#fff':'#ffe3b0',4);
  });
}

function bgChina(T,by){
  sky([[0,'#140b3a'],[.55,'#4a1766'],[1,'#c2305f']]);
  ctx.fillStyle='#fff';for(let i=0;i<50;i++){ctx.globalAlpha=.3+.7*Math.abs(Math.sin(T*2+i));ctx.fillRect(hash(i)*W,hash(i+99)*H*.5,2.5,2.5);}
  ctx.globalAlpha=.12;blob(W*.78,120+by*.3,112,112,'#fff3c4',0);ctx.globalAlpha=1;blob(W*.78,120+by*.3,70,70,'#fff3c4',0);blob(W*.78-22,105+by*.3,13,13,'#f0dca0',0);blob(W*.78+26,140+by*.3,9,9,'#f0dca0',0);
  tiles(.07,640,i=>{const b=H*.72+by*.5;for(let k=0;k<4;k++){const w=230-k*44,y=b-150-k*72;ctx.fillStyle='#2c1560';ctx.fillRect(210-w*.36,y,w*.72,74);roofCap(210,y,w,'#3a1c78');}ctx.fillStyle='#2c1560';ctx.fillRect(100,b-150,220,500);});
  tiles(.18,300,i=>{
    const h=200+hash(i)*220,b=H*.8+by;ctx.fillStyle=i&1?'#3a1668':'#451a72';ctx.fillRect(10,b-h,270,h+400);
    for(let r=0;r<5;r++)for(let c=0;c<4;c++){const lit=hash(i*31+r*7+c+Math.floor(T*.5+hash(i+r+c)))>.45;ctx.fillStyle=lit?(hash(i+r*c)>.5?'#ffd76a':'#ff8fd0'):'#2a104d';ctx.fillRect(34+c*60,b-h+44+r*58,34,36);}
    roofCap(145,b-h,270,'#1b0a3d');
    if(hash(i+5)>.3){
      const col=['#3ff','#ff4fd8','#ffe14a','#7CFF6B'][i&3],gl=GLY[Math.abs(i)%GLY.length];
      ctx.globalAlpha=Math.sin(T*9+i*4)>-.86?1:.25;ctx.shadowColor=col;ctx.shadowBlur=22;rr(108,b-h+34,56,gl.length>1?130:84,8,'#1a0933',0);ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();
      ctx.fillStyle=col;ctx.font='40px sans-serif';ctx.textAlign='center';for(let k=0;k<gl.length;k++)ctx.fillText(gl[k],136,b-h+90+k*46);
      ctx.shadowBlur=0;ctx.globalAlpha=1;
    }
  });
  tiles(.32,520,i=>{
    const y=70+by*.8;ctx.strokeStyle='#1a0933';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,y);ctx.quadraticCurveTo(260,y+90,520,y);ctx.stroke();
    for(let k=1;k<5;k++){
      const u=k/5;ctx.save();ctx.translate(520*u,y+180*u*(1-u));ctx.rotate(Math.sin(T*2.2+k+i)*.16);
      ctx.globalAlpha=.25;blob(0,40,38,38,'#ff6a3d',0);ctx.globalAlpha=1;
      ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,14);ctx.stroke();
      blob(0,40,22,26,'#e63946',3);ctx.beginPath();ctx.ellipse(0,40,10,26,0,0,TAU);ctx.stroke();
      rr(-12,11,24,7,2,'#ffd166',2);rr(-12,62,24,7,2,'#ffd166',2);ctx.strokeStyle='#ffd166';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,69);ctx.lineTo(0,90);ctx.stroke();
      ctx.restore();
    }
  });
  const g=ctx.createLinearGradient(0,H*.6,0,H);g.addColorStop(0,'rgba(255,120,160,0)');g.addColorStop(1,'rgba(255,120,160,.3)');ctx.fillStyle=g;ctx.fillRect(0,H*.6,W,H*.4);
}

function bgUrban(T,by){
  const g=sky([[0,'#2b1a6b'],[.45,'#b8336a'],[.75,'#ff7a45'],[1,'#ffd36e']]);
  const sx=W*.6,sy=H*.56+by*.4;blob(sx,sy,150,150,'#fff0a0',0);ctx.fillStyle=g;for(let k=0;k<5;k++)ctx.fillRect(sx-160,sy+24+k*26,320,5+k*3);
  tiles(.03,700,i=>{const y=70+hash(i)*160+by*.2;rr(100,y,260,34,17,'rgba(255,190,200,.55)',0);rr(160,y-22,150,34,17,'rgba(255,190,200,.55)',0);});
  const bx=((T*18)%(W+500))-250,bl=150+by*.3;poly([bx-80,bl,bx-118,bl-26,bx-118,bl+26],'#e63946',4);blob(bx,bl,95,34,'#ffd166',4);rr(bx-22,bl+32,44,14,5,'#6b3e26',3);txt('COFFEE?',bx,bl+9,26,'#e63946','center');
  tiles(.1,230,i=>{const h=160+hash(i)*240,b=H*.82+by*.6;ctx.fillStyle='#7a2f86';ctx.fillRect(8,b-h,210,h+400);if(hash(i+3)>.6)ctx.fillRect(100,b-h-70,6,70);});
  tiles(.24,360,i=>{
    const h=220+hash(i+40)*260,b=H*.9+by;ctx.fillStyle='#3c1a5e';ctx.fillRect(14,b-h,320,h+400);
    for(let r=0;r<6;r++)for(let c=0;c<5;c++){ctx.fillStyle=hash(i*13+r*5+c+Math.floor(T*.3+hash(i*r+c)))>.5?'#ffd36e':'#2a1145';ctx.fillRect(40+c*56,b-h+34+r*54,30,34);}
    const e=hash(i+77);
    if(e>.66){ctx.fillStyle='#2a1145';ctx.fillRect(70,b-h-50,6,50);ctx.fillRect(134,b-h-50,6,50);rr(58,b-h-116,94,70,8,'#2a1145',0);poly([52,b-h-114,105,b-h-150,158,b-h-114],'#2a1145',0);}
    else if(e>.3){ctx.fillStyle='#2a1145';ctx.fillRect(180,b-h-40,8,40);ctx.fillRect(280,b-h-40,8,40);rr(140,b-h-124,190,88,6,'#ffe9c2',5);txt(ADS[Math.abs(i)%ADS.length],235,b-h-70,25,'#e63946','center');}
  });
  ctx.strokeStyle='#2b1a4b';ctx.lineWidth=3;ctx.lineCap='round';
  for(let k=0;k<6;k++){const x=((T*60+k*230)%(W+200))-100,y=140+k*22+Math.sin(T+k)*20,f=Math.sin(T*10+k)*8;ctx.beginPath();ctx.moveTo(x-12,y-f);ctx.lineTo(x,y);ctx.lineTo(x+12,y-f);ctx.stroke();}
}
function bgMart(T,by){
  sky([[0,'#0e2a47'],[.5,'#1f6f8b'],[1,'#9be3e0']]);
  tiles(.06,420,i=>{const y=40+by*.3;rr(60,y,300,26,13,'#eaffff',0);ctx.globalAlpha=.12+.05*Math.sin(T*30+i);ctx.fillStyle='#eaffff';ctx.beginPath();ctx.moveTo(60,y+26);ctx.lineTo(360,y+26);ctx.lineTo(470,H);ctx.lineTo(-50,H);ctx.fill();ctx.globalAlpha=1;});
  tiles(.14,340,i=>{const b=H*.8+by*.7;rr(20,b-380,300,480,10,'#17425f',0);for(let r=0;r<4;r++){ctx.fillStyle='#0f3048';ctx.fillRect(30,b-286+r*92,280,8);for(let c=0;c<6;c++){const h=hash(i*17+r*5+c),bh=40+h*36;ctx.fillStyle=['#ff8a5c','#ffd166','#b58cff','#7CFF6B','#ff5a8a','#8ecae6'][(h*6)|0];ctx.fillRect(40+c*45,b-286+r*92-bh,34,bh);}}});
  tiles(.3,760,i=>{
    const b=H*.74+by*1.1;rr(90,b-300,230,400,14,'#dff6fb',5);rr(108,b-282,194,250,8,'rgba(120,210,235,.75)',4);
    ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.moveTo(120,b-270);ctx.lineTo(170,b-270);ctx.lineTo(130,b-60);ctx.lineTo(120,b-60);ctx.fill();rr(286,b-190,10,70,5,'#5b6b7a',3);
    for(let k=0;k<3;k++){const u=(T*.3+k/3+hash(i))%1;ctx.globalAlpha=(1-u)*.4;blob(200+Math.sin(u*5+k)*30,b-20+u*90,20+u*30,12+u*10,'#fff',0);}ctx.globalAlpha=1;
    rr(470,b-420,190,60,8,'#e63946',5);txt(['AISLE 13','2-FOR-1 NAPS','FROZEN HOPES','NO REFUNDS'][Math.abs(i)%4],565,b-378,30,'#fff35c','center');
  });
}
const BGS=[bgKitchen,bgChina,bgUrban,bgMart,bgPier,bgReef];

function scenery(T,zi,f,by){
  BGS[zi%BGS.length](T,by);
  if(f>.955){const k=(f-.955)/.045,xw=W*(1-k*1.25);ctx.save();ctx.beginPath();ctx.moveTo(xw+140,0);ctx.lineTo(W+10,0);ctx.lineTo(W+10,H);ctx.lineTo(xw,H);ctx.closePath();ctx.clip();BGS[(zi+1)%BGS.length](T,by);ctx.restore();ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(xw+140,0);ctx.lineTo(xw,H);ctx.stroke();}
}

function drawBlock(g){
  const x=g.x0,w=g.len,y=g.y0,b=cam.y+H+60;if(x>cam.x+W+80||x+w<cam.x-80||y>b)return;
  const z=g.z%BGS.length,a=cam.x-200,e=cam.x+W+200;
  ctx.save();ctx.beginPath();ctx.rect(x-18,y-6,w+36,b-y+10);ctx.clip();
  ctx.fillStyle=['#fff0cf','#a01f33','#b85a3e','#cfeef5','#b55052','#176481'][z];ctx.fillRect(x,y,w,b-y);
  if(z===2){ctx.strokeStyle='rgba(70,20,20,.28)';ctx.lineWidth=2;ctx.beginPath();for(let yy=y+44;yy<b;yy+=24){ctx.moveTo(Math.max(x,a),yy);ctx.lineTo(Math.min(x+w,e),yy);}ctx.stroke();}
  for(let dx=x+14;dx<x+w-50;dx+=150){
    if(dx>e||dx+150<a)continue;const dw=Math.min(130,x+w-dx-14);if(dw<40)continue;
    for(let yy=y+(z?70:42);yy<b;yy+=z===0?232:z===1?150:170){
      if(z===0){rr(dx,yy,dw,150,10,'#ffd9a0',4);rr(dx+12,yy+12,dw-24,126,6,'#ffe7c2',2);blob(dx+dw-16,yy+75,6,6,'#ff5a4f',3);rr(dx,yy+164,dw,50,8,'#ffc98a',4);rr(dx+dw/2-18,yy+184,36,8,4,'#ff5a4f',3);}
      else if(z===1){rr(dx+10,yy,dw-20,84,6,'#ffd76a',4);ctx.lineWidth=3;ctx.beginPath();for(let k=1;k<4;k++){ctx.moveTo(dx+10+(dw-20)*k/4,yy);ctx.lineTo(dx+10+(dw-20)*k/4,yy+84);}ctx.moveTo(dx+10,yy+28);ctx.lineTo(dx+dw-10,yy+28);ctx.moveTo(dx+10,yy+56);ctx.lineTo(dx+dw-10,yy+56);ctx.stroke();rr(dx-8,yy-30,10,150,3,'#4a1626',3);}
      else if(z===3){rr(dx,yy,dw,140,8,'#e9fbff',4);rr(dx+8,yy+8,dw-16,124,5,'#8fd3e8',2);for(let k=0;k<3;k++)rr(dx+14+k*(dw-46)/2,yy+84,18,40,4,['#ff8a5c','#ffd166','#b58cff'][k],2);}
      else if(z===4){rr(dx,yy-22,dw,154,6,'#ed9062',4);star(dx+dw/2,yy+48,Math.min(dw*.4,32),'#ffe074');}
      else if(z===5){const r=Math.min(dw*.46,54);blob(dx+dw/2,yy+40,r,r,'#ffd166',4);blob(dx+dw/2,yy+40,r*.78,r*.78,'#093e66',4);blob(dx+dw/2-r*.3,yy+40-r*.34,r*.24,r*.12,'#99f9ff',0,-.65);}
      else{rr(dx+20,yy,74,96,6,hash(dx+yy)>.5?'#ffe08a':'#2c2550',4);rr(dx+12,yy+96,90,10,3,'#d9cfc6',3);}
    }
  }
  ctx.fillStyle='rgba(50,15,40,.2)';ctx.fillRect(x,y+24,16,b-y);
  ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.strokeRect(x,y,w,b-y+20);
  if(z===0){rr(x-10,y,w+20,26,8,'#e0924c',4);ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(x-4,y+4,w+8,5);}
  else if(z===1){rr(x-14,y,w+28,30,6,'#145a54',4);for(let sx=Math.max(x-8,a-(a-x+8)%26);sx<Math.min(x+w,e);sx+=26){ctx.beginPath();ctx.arc(sx+13,y+30,13,0,Math.PI);ctx.fillStyle='#1b7a70';ctx.fill();ctx.lineWidth=3;ctx.stroke();}ctx.fillStyle='#ffd166';ctx.fillRect(x-12,y+5,w+24,4);}
  else if(z===3){rr(x-10,y,w+20,24,5,'#3b6ea5',4);ctx.fillStyle='#fff';for(let sx=Math.max(x,a-(a-x)%40);sx<Math.min(x+w,e)-26;sx+=40)ctx.fillRect(sx+6,y+9,20,6);}
  else if(z>=4){rr(x-10,y,w+20,30,6,z===4?'#e63946':'#49d8be',4);for(let j=x+16;j<x+w;j+=42)blob(j,y+15,7,7,z===4?'#fff495':'#bafff7',2);}
  else{rr(x-10,y,w+20,24,4,'#d9cfc6',4);ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(x-8,y+15,w+16,7);}
  ctx.restore();
}
function drawWall(g,T){
  const x=g.x0,y1=g.y0,y0=g.y0-g.len;if(x>cam.x+W+80||x<cam.x-80)return;
  rr(x-9,y0+14,12,g.len-14,5,'#ffd166',3);
  ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=7;ctx.lineCap='round';ctx.lineJoin='round';
  for(let yy=y1-40-(T*240)%90;yy>y0+50;yy-=90){ctx.beginPath();ctx.moveTo(x+20,yy+16);ctx.lineTo(x+38,yy);ctx.lineTo(x+56,yy+16);ctx.stroke();}
}

function drawOb(o,T){
  const z=o.z%BGS.length,w=Math.sin(T*6+o.r),ck=canKill(o);if(ck)ctx.translate(rnd(-2.5,2.5),0);
  if(o.k==='lo'){
    if(z>=4)drawLocalLow(z,w);
    else if(z===0){const ty=-56-Math.abs(Math.sin(T*5+o.r))*30;rr(-22,ty-10,18,34,4,'#e3a35c',3);rr(2,ty-4,18,34,4,'#f0b872',3);rr(-32,-54,64,54,12,'#dfe7ec',4);rr(-26,-50,52,8,4,'#39424a',0);eyes(-2,-30,8,12);rr(-12,-15,22,7,3,INK,0);rr(30,-34,10,8,3,'#e63946',3);}
    else if(z===1){for(let k=0;k<3;k++)rr(-34,-24-k*22,68,22,6,k%2?'#c99a4e':'#e2bb6f',4);blob(0,-76+w*3,26,20,'#fff6e6',4);eyes(-2,-79+w*3,6,9);blob(0,-66+w*3,5,3,'#ff7a8a',0);for(let k=0;k<3;k++){const u=(T*.8+k/3+o.r)%1;ctx.globalAlpha=(1-u)*.6;blob(Math.sin(u*7+k)*14,-100-u*60,8+u*12,8+u*12,'#fff',0);}ctx.globalAlpha=1;}
    else if(z===3){rr(-30,-62,60,40,6,'#cfd8dc',4);ctx.lineWidth=2;ctx.beginPath();for(let k=-2;k<3;k++){ctx.moveTo(k*10,-62);ctx.lineTo(k*10,-22);}ctx.stroke();eyes(-2,-70,7,9);blob(-18,-8,8,8,'#39424a',3);blob(18,-8,8,8,'#39424a',3);rr(26,-76,14,6,3,'#e63946',3);}
    else{ctx.strokeStyle='#8fe3ff';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-32,-40);ctx.quadraticCurveTo(-62,-72-w*10,-80,-8);ctx.stroke();rr(-20,-58,40,58,8,'#e63946',4);rr(-26,-14,52,14,4,'#c1121f',4);blob(0,-62,18,12,'#e63946',4);rr(-32,-46,14,14,4,'#ffd166',3);rr(18,-46,14,14,4,'#ffd166',3);eyes(-1,-38,7,9);rr(-9,-24,16,6,3,INK,0);}
  }else if(o.k==='hi'){
    ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-52,-520);ctx.lineTo(-52,-238);ctx.moveTo(52,-520);ctx.lineTo(52,-238);ctx.stroke();
    if(z>=4)drawLocalHigh(z,w);
    else if(z===0){
      rr(-72,-246,144,14,7,'#8d99ae',4);
      for(let k=-1;k<=1;k++){ctx.save();ctx.translate(k*46,-232);ctx.rotate(Math.sin(T*2.4+o.r+k)*.14);ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,k?72:92);ctx.stroke();
        if(k){blob(0,102,26,26,'#3d4852',4);blob(0,102,17,17,'#5c6b78',0);}else{blob(0,122,34,34,'#3d4852',4);eyes(0,116,8,11);rr(-10,134,20,6,3,'#ff5a4f',0);}ctx.restore();}
    }else if(z===1){
      rr(-64,-246,128,12,6,'#4a1626',4);ctx.save();ctx.translate(0,-234);ctx.rotate(Math.sin(T*2+o.r)*.09);
      ctx.globalAlpha=.22;blob(0,96,80,80,'#ff6a3d',0);ctx.globalAlpha=1;
      blob(0,96,54,60,'#e63946',4);ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,96,26,60,0,0,TAU);ctx.stroke();
      rr(-26,30,52,10,3,'#ffd166',3);rr(-26,152,52,10,3,'#ffd166',3);eyes(0,84,10,17);poly([-16,110,16,110,10,124,4,112,-4,112,-10,124],'#fff',2.5);ctx.restore();
    }else if(z===3){
      ctx.save();ctx.translate(0,-238);ctx.rotate(w*.05);rr(-66,0,132,172,10,'#e63946',4);txt('SALE',0,62,44,'#fff35c','center');eyes(0,104,10,16);rr(-18,132,36,10,4,INK,0);ctx.restore();
    }else{
      ctx.beginPath();ctx.moveTo(-96,-244);ctx.quadraticCurveTo(0,-222,96,-244);ctx.stroke();
      ctx.save();ctx.translate(-12,-230);poly([-46,0,46,0,52+w*5,150,8,150,0,72,-8,150,-52+w*5,150],'#fff',4);
      for(let k=0;k<7;k++)blob(-30+(k%4)*20+w*2,24+Math.floor(k/4)*34+(k%2)*10,5,5,'#ff5a8a',0);rr(-46,0,92,12,3,'#ff5a8a',3);ctx.restore();
      ctx.save();ctx.translate(66,-234);ctx.rotate(w*.1);rr(-10,0,20,58,8,'#ffd166',4);rr(-10,44,34,16,8,'#ffd166',4);ctx.restore();
    }
  }else if(o.k==='wl'){
    rr(-28,-50,56,50,8,'#cfd8dc',4);ctx.beginPath();ctx.arc(-6,-25,19,0,TAU);ctx.fillStyle='#90a4ae';ctx.fill();ctx.stroke();
    ctx.save();ctx.translate(-6,-25);ctx.rotate(T*14);for(let k=0;k<3;k++){ctx.rotate(TAU/3);blob(0,-9,5,10,'#eceff1',2);}ctx.restore();
    blob(19,-38,5,6,'#fff',2);blob(19,-37,2,2,INK,0);rr(14,-18,10,5,2,'#e63946',2);
  }else if(o.k==='pop')drawPop(T,w);
  else if(o.k==='jelly')drawJelly(T,w);
  else if(o.k==='bonk'){
    const sw=Math.sin(T*5+o.r);blob(0,-42,36,42,'#8e5bd6',4);blob(2,-28,24,22,'#b58cff',0);rr(-22,-94,44,20,9,'#ffd166',4);rr(-29,-79,58,9,4,'#ffd166',3);
    eyes(-4,-56,9,11);rr(-15,-33,28,9,3,INK,0);rr(-11,-40,7,9,2,'#fff',2);rr(3,-40,7,9,2,'#fff',2);
    ctx.save();ctx.translate(-24,-48);ctx.rotate(-1.15+sw);rr(-6,-72,12,76,5,'#b5651d',4);rr(-36,-108,72,42,10,'#e63946',4);rr(-36,-108,15,42,6,'#fff',3);rr(21,-108,15,42,6,'#fff',3);ctx.restore();
  }else if(o.k==='chop'){
    blob(0,-36,32,36,'#ff8a5c',4);rr(-30,-68,60,12,5,'#fff',3);blob(0,-62,6,6,'#e63946',0);eyes(-4,-44,9,10);rr(-13,-24,24,11,5,'#7a1f3d',3);rr(-7,-24,12,5,2,'#fff',1.5);
    for(const s of[-1,1]){ctx.save();ctx.translate(s*42,-50-s*12);ctx.rotate(T*10*s+o.r);rr(-4,-4,8,30,3,'#8d5524',3);rr(-20,-36,38,34,4,'#e9eef2',4);ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(-15,-31,5,24);ctx.restore();}
  }else if(o.k==='flambo'){
    ctx.save();ctx.rotate(w*.06);
    for(let k=0;k<5;k++){const u=(T*2.5+k/5)%1;ctx.globalAlpha=1-u;blob(-24-u*66,-38+Math.sin(u*9+k)*8,8+u*17,6+u*11,u<.4?'#fff3a0':u<.7?'#ffb02e':'#ff4d2e',0);}ctx.globalAlpha=1;
    blob(0,-46,24,46,'#e63946',4);blob(8,-58,7,15,'#ff8a8a',0);rr(-6,-106,12,20,5,'#2a9d8f',4);
    rr(-27,-66,23,14,5,INK,0);rr(-1,-66,23,14,5,INK,0);ctx.fillStyle=INK;ctx.fillRect(-6,-62,8,4);blob(-13,-38,8,7,'#3a0d12',3);
    ctx.restore();
  }else if(o.k==='zappy'){
    rr(-26,-80,52,80,14,'rgba(170,240,255,.55)',4);rr(-22,-92,44,14,5,'#8d99ae',4);
    ctx.strokeStyle='#ffe14a';ctx.lineWidth=11;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();for(let k=0;k<=8;k++){const yy=-12-k*7,xx=Math.sin(T*8+k*.9)*12;k?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.stroke();
    eyes(Math.sin(T*8+7.2)*12,-68,5,5);
    if(Math.sin(T*23+o.r)>0){ctx.strokeStyle='#fff9c4';ctx.lineWidth=4;for(let k=0;k<3;k++){const a=rnd(TAU);let x=Math.cos(a)*30,y=-45+Math.sin(a)*45;ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<3;j++){x+=Math.cos(a)*12+rnd(-10,10);y+=Math.sin(a)*12+rnd(-10,10);ctx.lineTo(x,y);}ctx.stroke();}}
  }else if(o.k==='brr'){
    poly([-22,-44,22,-44,0,0],'#e2a85c',4);blob(0,-62,30,26,'#bfefff',4);blob(-10,-86,16,14,'#fff',4);eyes(-3,-60,8,10);rr(-10,-46,20,6,3,INK,0);
    for(let k=0;k<3;k++){const u=(T+k/3+o.r)%1;ctx.globalAlpha=1-u;star(-40+k*40,-100+u*70,6,'#fff');}ctx.globalAlpha=1;
  }else if(o.k==='gummy'){
    const b=14+Math.abs(w)*14;blob(0,-34,34,34+w*3,'#ff7ac8',4);blob(-12,-52,9,6,'#ffc2e6',0);eyes(-4,-44,8,11);blob(24,-26,b,b,'rgba(255,190,230,.75)',3);
  }else if(o.k==='drone'){
    const y=-o.hc,f=4+Math.abs(Math.sin(T*30+o.r))*5;ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-30,y-22);ctx.lineTo(30,y-22);ctx.stroke();
    blob(-30,y-25,20,f,'#cfd8dc',2);blob(30,y-25,20,f,'#cfd8dc',2);rr(-26,y-20,52,42,12,'#5b6b7a',4);eyes(-3,y-5,8,11);rr(-19,y+8,38,12,3,'#7a4a2b',2);txt('DECAF',0,y+18,10,'#fff','center','Fredoka');
  }
  if(ck){
    const fy=o.k==='drone'?-o.hc-30:o.k==='lo'?-70:-100;ctx.save();ctx.translate(30,fy);ctx.rotate(.25+Math.sin(T*16+o.r)*.3);rr(-2,-52,4,56,2,'#8d5524',2);poly([2,-52,38,-42,2,-28],'#fff',3);ctx.restore();
    for(let k=0;k<2;k++){const u=(T*2.2+k/2+o.r)%1;ctx.globalAlpha=1-u;blob(-34+k*14,fy+10+u*46,4,7,'#9fe8ff',2);}ctx.globalAlpha=1;
  }
  else if(o.give){const by=-160+Math.sin(T*5+o.r)*6;poly([-8,by+16,8,by+16,0,by+34],'#fff',3);blob(0,by,23,23,'#fff',4);ctx.font='24px sans-serif';ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText(AB[o.give][0],0,by+9);}
}

function drawCup(c,T){
  const b=Math.sin(T*5+c.r)*5,s=c.big?1.7:1;ctx.save();ctx.translate(c.x,c.y+b);ctx.scale(s,s);ctx.rotate(Math.sin(T*3+c.r)*.15);
  ctx.globalAlpha=.25;blob(0,-2,27,27,c.big?'#ffe14a':'#fff',0);ctx.globalAlpha=1;
  poly([-13,-14,13,-14,10,16,-10,16],c.big?'#ffd166':'#fff',3);poly([-12,-5,12,-5,11,7,-11,7],'#9a6240',2);blob(0,1,3.5,3,'#ffd9b0',0);rr(-15,-20,30,7,3,c.big?'#e63946':'#3a2a2a',3);
  ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-4,-26);ctx.quadraticCurveTo(-10+b,-34,-3,-42);ctx.moveTo(5,-26);ctx.quadraticCurveTo(11-b,-36,5,-44);ctx.stroke();
  ctx.restore();
}
