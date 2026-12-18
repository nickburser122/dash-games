const GRAV=2900,JV=1000;
const ZN=[['KITCHEN KERFUFFLE','Scene 1 · 6:02 AM · zero coffees deep'],['NOODLE ALLEY','Scene 2 · neon, steam and bad decisions'],['ROOFTOP RUSH HOUR','Scene 3 · the city never sleeps, neither does she'],['MIDNIGHT MEGA-MART','Scene 4 · aisle 13 · frozen peas, fresher grudges'],['SUGAR RUSH PIER','Scene 5 · one more ride before breakfast'],['DEEP SEA DINER','Scene 6 · bottomless coffee, literally'],['COFFEE WORLD','Scene 7 · the last espresso']];
const WORD={spikes:'YEOW!',steam:'PSSSST!',cart:'BEEP BEEP!',press:'FLAT WHITE!',brew:'SPLORP!',pop:'POP!',jelly:'ZING!',bonk:'BONK!',chop:'SLICE!',flambo:'FWOOSH!',zappy:'BZZZT!',lo:'OOF!',hi:'CLANG!',wl:'DOINK!',brr:'BRRR!',gummy:'SPLORT!',drone:'DECAF!'};
let cam={x:0,y:0},G=null,P=null,last=0,paused=false;
function setPause(v){
  if(v===paused)return;paused=v;
  if(AC){if(v)AC.suspend();else AC.resume()}
  if(!v)jumpQ=0;
  const pi=document.getElementById('pi');
  if(pi)pi.setAttribute('d',v?'M8 5v14l11-7z':'M7 5h4v14H7zM13 5h4v14h-4z');
}

function reset(){
  segs=[];obs=[];cups=[];parts.length=0;cs=0;cx=0;cy=0;lastPat='';pn=0;
  P={s:220,h:0,vh:0,ground:true,jumps:0,slide:false,ab:null,abT:0,inv:0,hurt:0,t:0,sx:1,sy:1,sq:0,sqv:0,a:0,wx:0,wy:0,flip:0,xray:0,coy:0,falling:false,caf:1,sleep:false,seg:null,em:0};
  G={mode:G?G.mode:'title',t:0,hits:0,coffee:0,combo:0,shake:0,flash:0,stop:0,card:0,cardT:0,zone:-1,refill:-1,debut:-1,speed:560,best:+(localStorage.getItem('jitters_best')||0),why:''};
  gen();P.seg=findSeg(P.s);place();cam.x=P.wx-W*.26;cam.y=-H*.66;
}
function place(){const p=trk(P.s,P.h);P.wx=p.x;P.wy=p.y;P.a+=(p.a-P.a)*.25;}
function headPos(){const lx=12,ly=-(P.ab==='slice'?50:95)*P.sy,c=Math.cos(P.a),s=Math.sin(P.a);return[P.wx+lx*c-ly*s,P.wy+lx*s+ly*c];}
function say(t,col,size=54){spawn({k:'txt',x:P.wx+30,y:P.wy-150,vy:-70,life:.9,txt:t,col,r:size,rot:rnd(-.2,.2)});}
function puffs(n){for(let i=0;i<n;i++)spawn({k:'puff',x:P.wx+rnd(-16,16),y:P.wy-4,vx:rnd(-160,60),vy:rnd(-90,-10),r:rnd(8,15),life:.4,col:'rgba(255,255,255,.8)'});}

function setAb(k){
  P.ab=k;P.abT=10;const A=AB[k];
  setTimeout(()=>{if(G.mode==='play')say(A[1]+'!',A[3],50);},260);
  if(k==='hammer'){SFX.bonk();P.sqv=-14;}
  else if(k==='slice')SFX.slice();
  else if(k==='torch')SFX.burn();
  else if(k==='zap'){SFX.zap();P.xray=.8;}
  else SFX.boing();
}
function damage(word,give,gag){
  G.hits++;P.inv=.72;P.hurt=.46;P.gag=gag;G.shake=8;G.flash=.38;G.combo=0;say(word,'#fff35c',54);
  if(gag==='spikes'){tone(560,.18,'triangle',.3,920);tone(1240,.22,'triangle',.2,-950,.1);}
  if(gag==='cart'||gag==='press')SFX.bonk();
  for(let i=0;i<8;i++)spawn({k:'star',x:P.wx,y:P.wy-60,vx:rnd(-380,380),vy:rnd(-520,-80),g:900,r:rnd(8,15),life:.7,col:pick(['#fff35c','#ff8fd0','#7df9ff']),vr:rnd(-8,8)});
  if(give)setAb(give);else SFX.hit();
  if(G.hits>=hitLimit)over('TOO MANY OUCHES');
}
function smash(o){
  const A=AB[P.ab],cols=[A[3],'#fff','#ffd166'];
  for(let i=0;i<12;i++)spawn({k:'chunk',x:o.x,y:o.y-40,vx:rnd(-200,560),vy:rnd(-620,-100),g:1500,r:rnd(6,13),life:.9,col:pick(cols),vr:rnd(-12,12)});
  if(P.ab==='torch')for(let i=0;i<6;i++)spawn({k:'flame',x:o.x+rnd(-30,30),y:o.y-rnd(10,80),vy:-120,r:rnd(14,24),life:.4});
  spawn({k:'txt',x:o.x,y:o.y-130,vy:-60,life:.7,txt:A[4],col:A[3],r:50,rot:rnd(-.2,.2)});
  if(o.goon){P.caf=Math.min(1,P.caf+.1);G.coffee++;spawn({k:'txt',x:o.x,y:o.y-190,vy:-90,life:.9,txt:'+☕',col:'#ffd166',r:40});}
  SFX.smash();G.shake=6;obs.splice(obs.indexOf(o),1);
}
function stomp(){
  spawn({k:'ring',x:P.wx,y:P.wy,r:230,life:.3,col:'#b58cff'});G.shake=8;
  for(const o of obs.slice())if(Math.abs(o.s-P.s)<210&&canKill(o))smash(o);
}
function fallHit(){
  const i=segs.indexOf(P.seg);let n=P.seg;for(let j=i+1;j<segs.length;j++)if(segs[j].t==='g'&&segs[j].len>200){n=segs[j];break;}
  P.seg=n;P.s=n.s0+60;P.h=175;P.vh=0;P.falling=false;P.ground=false;P.jumps=1;damage('SPLAT!');P.inv=1.05;
}
function over(why){
  if(G.mode!=='play')return;G.mode='over';G.why=why;G.t=0;SFX.over();
  const sc=Math.floor(P.s/10);if(sc>G.best){G.best=sc;localStorage.setItem('jitters_best',sc);}
}

function emit(dt){
  P.em-=dt;if(P.em>0)return;P.em=.045;
  const[hx,hy]=headPos(),wl=P.seg.t==='w';
  if(P.ground&&!P.sleep)spawn({k:'puff',x:P.wx-(wl?0:14),y:P.wy+(wl?14:-5),vx:wl?rnd(-40,-90):rnd(-140,-60),vy:wl?rnd(60,140):rnd(-50,-10),r:rnd(7,13),life:.35,col:'rgba(255,255,255,.75)'});
  if(P.sleep){if(Math.random()<.12)spawn({k:'txt',x:hx+10,y:hy-20,vx:20,vy:-50,life:1.4,txt:'Z',col:'#cfe8ff',r:rnd(24,40)});return;}
  if(Math.random()<.4)spawn({k:'dot',x:hx+24,y:hy+10,vx:rnd(-260,-80),vy:rnd(-260,-80),g:1100,r:4,life:.5,col:'#7b4a2b'});
  if(stage()===6&&P.caf>.75)spawn({k:'star',x:hx-30,y:hy+rnd(-16,32),vx:-260,vy:rnd(-85,85),r:rnd(4,9),life:.28,col:'#ffba39',vr:12});
  if(stage()===6&&P.caf<.25&&Math.random()<.18)spawn({k:'txt',x:hx-10,y:hy-20,vy:-110,life:.6,txt:'Z',col:'#cfe8ff',r:27});
  if(P.caf>.55&&Math.random()<.4)spawn({k:'dot',x:hx-10,y:hy-10,vx:rnd(-240,-100),vy:rnd(-160,-40),g:800,r:3.5,life:.45,col:'#9fe8ff'});
  if(P.ab==='torch'){spawn({k:'flame',x:hx+rnd(-18,10),y:hy-14,vx:-G.speed*.3,vy:rnd(-160,-60),r:rnd(12,20),life:.45});spawn({k:'puff',x:hx-30,y:hy-30,vx:-G.speed*.4,vy:-90,r:12,life:.6,col:'rgba(60,50,60,.5)'});}
  if(P.ab==='zap'&&Math.random()<.6)spawn({k:'star',x:hx+rnd(-30,30),y:hy+rnd(-30,50),vx:rnd(-200,200),vy:rnd(-200,200),r:rnd(4,8),life:.25,col:'#ffe14a'});
  if(P.ab==='frost'&&Math.random()<.5)spawn({k:'star',x:hx+rnd(-40,40),y:hy+rnd(-40,60),vx:rnd(-120,0),vy:rnd(20,90),r:5,life:.5,col:'#eaffff'});
  if(P.ab==='hammer'&&Math.random()<.25)spawn({k:'star',x:hx+rnd(-30,30),y:hy-30,vx:rnd(-80,80),vy:-60,r:8,life:.5,col:'#fff35c',vr:6});
}

function play(dt){
  const brew=stage()===6;
  const pace=brew?(P.caf<.25?.86:P.caf>.75?1.13:1):P.caf<.2?.9:1;
  G.speed=(620+Math.min(300,P.s/155))*pace*(P.ab==='zap'?1.05:1);
  P.t+=dt;P.inv-=dt;P.hurt-=dt;P.xray-=dt;P.coy-=dt;jumpQ-=dt;
  P.s+=G.speed*dt*(P.falling?.2:P.seg.t==='w'?.85:1);
  if(P.falling)P.s=Math.min(P.s,P.seg.s0+P.seg.len-26);
  let n=0;
  while(findSeg(P.s)!==P.seg&&n++<8){
    const o=P.seg,nx=segs[segs.indexOf(o)+1];if(!nx)break;
    if(nx.t==='w'){P.s=Math.min(nx.s0+Math.max(0,P.h),nx.s0+nx.len-10);P.h=0;P.vh=0;P.sqv-=5;P.ground=true;P.jumps=0;P.seg=nx;place();say('ZOOP!','#7df9ff',46);SFX.jump();continue;}
    if(o.t==='w'){P.h=6;P.vh=560;P.flip=-TAU;P.jumps=1;P.ground=false;}
    else P.h+=nx.y0-o.y0;
    P.seg=nx;
  }
  const wl=P.seg.t==='w';
  if(jumpQ>0&&!P.falling){
    if(P.ground||(P.coy>0&&P.jumps===0)){P.vh=JV*(wl?.72:1);P.h=Math.max(P.h,1);P.ground=false;P.jumps=1;P.coy=0;jumpQ=0;P.sqv+=5;SFX.jump();puffs(4);}
    else if(P.ab==='hammer'&&P.jumps<2){P.vh=JV*1.08;P.jumps=2;jumpQ=0;P.sqv+=12;SFX.boing();say('BOI-OI-OING!','#b58cff',46);}
  }
  if(!P.ground||P.seg.t==='gap'){P.vh-=GRAV*dt*(slideHeld&&!(P.s<P.launchEnd)?2.4:stage()===5?.72:P.ab==='gum'&&P.vh<0?.55:1);P.h+=P.vh*dt;}
  if(P.seg.t!=='gap'&&!P.falling&&P.h<=0){
    if(!P.ground){P.sqv-=Math.min(9,-P.vh/170);puffs(5);if(P.ab==='hammer'&&!wl)stomp();}
    P.h=0;P.vh=0;P.ground=true;P.jumps=0;P.coy=.1;
  }else P.ground=false;
  if(P.seg.t==='gap'&&!P.falling){const nx=segs[segs.indexOf(P.seg)+1];if(P.h<-(nx?Math.max(0,nx.y0-P.seg.y0):0)-16){P.falling=true;SFX.fall();say('AAAAH!','#fff',52);}}
  if(P.falling&&P.h<-480)fallHit();
  P.flip*=Math.pow(.0004,dt);if(Math.abs(P.flip)<.05)P.flip=0;
  P.slide=slideHeld&&P.ground&&!wl;
  const bh=P.slide?44:P.ab==='slice'?52:P.ab==='hammer'?58:100;
  for(let i=obs.length-1;i>=0;i--){
    const o=obs[i];
    updateTrap(o);
    if(o.k==='pad')continue;
    const ds=o.s-P.s;
    if(o.k==='drone'){o.hc=78+52*Math.sin(P.t*2.4+o.r);o.h0=o.hc-26;o.h1=o.hc+26;}
    if(P.ab==='zap'&&o.goon&&ds>-40&&ds<320){const[hx,hy]=headPos();spawn({k:'bolt',x:hx,y:hy,dx:o.x-hx,dy:o.y-(o.hc||50)-hy,life:.2});smash(o);continue;}
    if(Math.abs(ds)<o.w/2+16&&P.h<o.h1&&P.h+bh>o.h0){
      if(canKill(o)){if(P.ab==='gum'&&!P.ground){P.vh=780;P.jumps=1;}smash(o);}
      else if(P.inv<=0&&G.mode==='play'){damage(WORD[o.k],o.give,o.k);if(o.k==='drone')P.caf-=.12;o.goon=0;}
    }
  }
  for(let i=cups.length-1;i>=0;i--){
    const c=cups[i];
    if(c.reserve&&c.s-P.s<Math.max(1150,W*.85)){
      if(P.caf>.62){cups.splice(i,1);continue;}
      c.reserve=false;c.big=P.caf<.4;
    }
    if(P.ab==='zap'&&!brew&&!c.milk&&Math.abs(c.s-P.s)<430){c.s=lerp(c.s,P.s+20,dt*8);c.h=lerp(c.h,P.h+50,dt*8);const p=trk(c.s,c.h);c.x=p.x;c.y=p.y;}
    if(Math.abs(c.s-P.s)<48&&c.h>P.h-36&&c.h<P.h+bh+56){
      cups.splice(i,1);
      if(c.milk){P.caf=Math.max(.15,P.caf-.24);say('CHILL!','#8fe3ff',42);tone(760,.18,'sine',.28,-450);continue;}
      G.coffee++;G.combo++;P.caf=Math.min(1,P.caf+(c.big?.5:brew?.22:.2));SFX.sip(G.combo%10);P.sqv+=1.5;
      for(let k=0;k<(c.big?12:5);k++)spawn({k:'dot',x:c.x,y:c.y,vx:rnd(-220,220),vy:rnd(-320,-40),g:900,r:rnd(3,6),life:.45,col:pick(['#7b4a2b','#ffe8c2','#fff'])});
      if(c.big)say('MEGA SIP!','#ffd166',48);else if(G.combo%15===0)say(pick(['YESSS!','MORE!!','BEANS!','SLURP!']),'#ffd166',44);
    }
  }
  if(brew)P.caf=Math.max(.01,P.caf-dt*.073);
  else if(P.ab!=='frost')P.caf-=dt*(.04+Math.min(.02,P.s/3e6));
  if(P.ab){P.abT-=dt;if(P.abT<=0){P.ab=null;puffs(10);say('POP!','#fff',44);SFX.jump();P.sqv+=6;}}
  if(P.caf<=0){P.caf=0;P.sleep=true;P.ground=true;P.h=Math.max(0,P.h);over('CAFFEINE CRASH');}
  const base=P.ab==='hammer'?-.42:0;
  P.sqv+=((base-P.sq)*230-P.sqv*9)*dt;P.sq+=P.sqv*dt;P.sy=clamp(1+P.sq,.3,1.8);P.sx=clamp(1-P.sq*.9,.5,1.7);
  emit(dt);place();
  const tx=P.wx-W*(wl?.5:.26),ty=(wl?P.wy:P.seg.y0)-H*(wl?.62:.66);
  cam.x+=(tx-cam.x)*Math.min(1,dt*(wl?5:9));cam.y+=(ty-cam.y)*Math.min(1,dt*5);
  gen();
  while(segs.length>3&&segs[1].s0+segs[1].len<P.s-1500)segs.shift();
  while(obs.length&&obs[0].s<=P.s-900)obs.shift();
  while(cups.length&&cups[0].s<=P.s-900)cups.shift();
  const z=Math.floor(P.s/ZLEN);if(z!==G.zone){G.zone=z;G.cardT=1.85;if(z%7===6)P.caf=.52;else if(z%7===0&&z)P.caf=Math.max(.52,P.caf);}
  music(Math.max(0,z),clamp(.105-G.speed/40000,.078,.1));
}

function step(dt){
  G.t+=dt;G.shake*=Math.pow(.002,dt);G.flash=Math.max(0,G.flash-dt*4);
  G.cardT=Math.max(0,G.cardT-dt);G.card=clamp(Math.min(G.cardT,1.85-G.cardT)*3,0,1);
  updParts(dt);
  if(G.mode==='play'){anyTap=false;play(dt);return;}
  P.t+=dt*(G.mode==='over'?.5:1);emit(dt);place();
  if(G.mode==='over')P.hurt-=dt;
  if(G.mode==='over'&&!P.sleep&&P.h>-900){P.vh-=GRAV*dt;P.h+=P.vh*dt;if(P.h<=0&&P.seg.t!=='gap'&&!P.falling){P.h=0;P.ground=true;P.sleep=true;}}
  if(anyTap&&(G.mode==='title'||G.t>1)){G.mode='play';reset();jumpQ=0;}
  anyTap=false;
}

function hud(T){
  const lb=20+G.card*46;ctx.fillStyle='#0d0712';ctx.fillRect(0,0,W,lb);ctx.fillRect(0,H-lb,W,lb);
  if(G.card>.01&&G.mode==='play'){const z=ZN[G.zone%ZN.length],k=G.card;ctx.globalAlpha=k;ctx.save();ctx.translate(W/2-(1-k)*120,H*.32);ctx.rotate(-.04);txt(z[0],0,0,Math.min(70,W*.066),'#fff35c','center');txt(cues[G.zone%7],0,34,22,'#fff','center','Fredoka');ctx.restore();ctx.globalAlpha=1;}
  if(G.mode!=='play')return;
  const x=26,y=lb+16,low=P.caf<.25,jx=low?rnd(-2,2):0;
  txt('CAFFEINE',x+jx,y+22,26,low&&Math.sin(T*14)>0?'#ff4d4d':'#fff');
  rr(x+112,y,300,26,13,'#2a1830',4);ctx.save();ctx.beginPath();ctx.roundRect(x+114,y+2,296,22,11);ctx.clip();
  const gr=ctx.createLinearGradient(x+114,0,x+410,0);gr.addColorStop(0,P.ab==='frost'?'#6fb8e6':'#5a2d0c');gr.addColorStop(1,P.ab==='frost'?'#eaffff':'#ffb347');ctx.fillStyle=gr;ctx.fillRect(x+114,y+2,296*P.caf,22);
  for(let k=0;k<4;k++)blob(x+114+296*P.caf,y+5+k*6+Math.sin(T*8+k)*2,5,5,'#ffe8c2',0);ctx.restore();
  for(let i=0;i<hitLimit;i++)rr(x+i*10,y+41,8,16,3,i<G.hits?'#ff637f':'#fff4cf',2);
  txt('OUCHES '+G.hits+'/'+hitLimit,x+312,y+57,20,G.hits>=24?'#ff637f':'#fff');
  if(stage()===6){
    const high=P.caf>.75;
    for(const n of [74,222])rr(x+111+n,y-3,6,32,3,'#fff',2);
    txt(low?'SLEEPY · SLOW':high?'WIRED · TURBO':'JUST RIGHT',x+261,y+87,24,low?'#9fd8ff':high?'#ff8293':'#77ffe1','center');
  }
  if(P.ab){
    const A=AB[P.ab],ax=Math.max(480,W/2-90),ay=lb+44;blob(ax,ay,26,26,'#2a1830',4);ctx.beginPath();ctx.arc(ax,ay,26,-Math.PI/2,-Math.PI/2+TAU*P.abT/10);ctx.strokeStyle=A[3];ctx.lineWidth=7;ctx.stroke();
    ctx.font='26px sans-serif';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(A[0],ax,ay+9);txt(A[1],ax+38,ay+4,36,A[3]);txt(A[2],ax+38,ay+26,16,'#fff','left','Fredoka');
  }
  txt(Math.floor(P.s/10)+' m',W-170,y+30,42,'#fff','right');txt('☕ '+G.coffee,W-170,y+64,28,'#ffd166','right');
  txt((stage()+1)+' / 7',W-26,H-38,27,'#fff','right');
  const progress=(P.s%ZLEN)/ZLEN;
  rr(W-280,H-53,175,13,7,'#372037',3);rr(W-279,H-52,Math.max(10,173*progress),11,6,'#ffd166',0);star(W-275+164*progress,H-47,13,'#fff35c');
  if(G.combo>4)txt('x'+G.combo+' SIP STREAK',W-170,y+92,22,'#ff8fd0','right');
}

function screens(T){
  if(G.mode==='play')return;
  ctx.fillStyle='rgba(20,8,30,.55)';ctx.fillRect(0,0,W,H);
  const cxm=W/2,bl=Math.sin(T*6)>-.3;
  if(G.mode==='title'){
    ctx.save();ctx.translate(cxm,H*.3);ctx.rotate(Math.sin(T*2)*.03-.04);ctx.scale(1+Math.sin(T*24)*.008,1);txt('JITTERS!',0,0,Math.min(190,W*.17),'#fff35c','center');ctx.restore();
    txt('starring MOCHA — a girl with a very small, very manageable coffee problem',cxm,H*.3+50,Math.min(24,W*.021),'#fff','center','Fredoka');
    const l=[['SPACE / ↑ / TAP','jump · hop off walls'],['↓ / HOLD LEFT SIDE','slide · dive-bomb'],['☕ COFFEE','stay awake · survive 7 scenes in under 30 hits'],['🔨 🔪 🔥 ⚡ 🧊 🍬','a hit mutates her 10s · white flag = she can wreck it']];
    l.forEach((r,i)=>{const yy=H*.5+i*40;txt(r[0],cxm-20,yy,28,'#ffd166','right');txt(r[1],cxm+4,yy-3,19,'#fff','left','Fredoka');});
    if(bl)txt('PRESS SPACE OR TAP TO RUN',cxm,H*.84,44,'#7df9ff','center');
    if(G.best)txt('BEST '+G.best+' m',cxm,H*.84+36,24,'#ff8fd0','center');
  }else{
    ctx.save();ctx.translate(cxm,H*.32);ctx.rotate(-.05);txt(G.why,0,0,Math.min(120,W*.105),G.why[0]==='C'?'#9fd8ff':'#ff7a8a','center');ctx.restore();
    txt(G.why[0]==='C'?'she is asleep in a puddle of regret':'even cartoons have limits',cxm,H*.32+44,24,'#fff','center','Fredoka');
    txt(Math.floor(P.s/10)+' m',cxm,H*.56,84,'#fff35c','center');
    txt('☕ '+G.coffee+' coffees   ·   best '+G.best+' m',cxm,H*.56+44,26,'#ffd166','center');
    if(G.t>1&&bl)txt('TAP OR SPACE FOR ANOTHER CUP',cxm,H*.82,40,'#7df9ff','center');
  }
}

let painter=null,paintPending=false,backdrop=null;
function stopPainter(){
  painter?.terminate();painter=null;paintPending=false;
  backdrop?.image.close();backdrop=null;
}
if(window.Worker&&window.OffscreenCanvas&&OffscreenCanvas.prototype.transferToImageBitmap){
  try{
    painter=new Worker('js/worker.js');
    painter.onerror=stopPainter;
    painter.onmessageerror=stopPainter;
    painter.onmessage=({data})=>{
      paintPending=false;
      backdrop?.image.close();backdrop=data;
    };
  }catch{stopPainter();}
}
function paintScene(time,zone,f,by){
  if(painter&&!paintPending){
    paintPending=true;
    painter.postMessage({width:cv.width,height:cv.height,w:W,h:H,scale:SC,x:cam.x,time,zone,f,by});
  }
  if(backdrop&&backdrop.zone===zone&&backdrop.image.width===cv.width&&backdrop.image.height===cv.height&&time-backdrop.time<.12&&Math.abs(cam.x-backdrop.x)<110){
    ctx.drawImage(backdrop.image,0,0,W,H);
  }else{
    ctx.save();scenery(time,zone,f,by);ctx.restore();
  }
}
function render(){
  const T=performance.now()/1000;ctx.setTransform(SC,0,0,SC,0,0);
  const z=P.s/ZLEN,zi=Math.floor(z),f=z-zi,by=clamp(-cam.y*.06,-90,90);
  paintScene(T,zi,f,by);
  const sh=G.shake;ctx.save();ctx.translate(-cam.x+rnd(-sh,sh),-cam.y+rnd(-sh,sh));
  for(const g of segs)if(g.t==='g')drawBlock(g);
  for(const g of segs)if(g.t==='w')drawWall(g,T);
  for(const o of obs){if(o.x<cam.x-200||o.x>cam.x+W+200)continue;ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.a);drawOb(o,T);ctx.restore();}
  for(const c of cups)if(c.x>cam.x-60&&c.x<cam.x+W+60)drawCup(c,T);
  if(P.seg.t==='g'&&P.h>=0){ctx.globalAlpha=.28;blob(P.wx,P.seg.y0+3,Math.max(8,34-P.h*.08),Math.max(2,8-P.h*.02),'#000',0);ctx.globalAlpha=1;}
  {ctx.save();ctx.translate(P.wx,P.wy);ctx.rotate(P.a);drawImpact(P);if(P.inv>0&&P.hurt<=0)ctx.translate(Math.sin(T*50)*2,0);drawGirl(P);if(P.ab==='gum')blob(0,-52*P.sy,58,62,'rgba(255,150,215,.3)',3);ctx.restore();}
  drawParts();ctx.restore();
  if(G.mode==='play'){
    const n=Math.floor(6+G.speed/70),q=Math.floor(T*14);ctx.fillStyle='rgba(255,255,255,.22)';
    for(let i=0;i<n;i++)ctx.fillRect(hash(i*3+q+5)*W,hash(i+q)*H,110+hash(i)*220,3);
  }
  if(P.caf<.25&&G.mode==='play'){ctx.fillStyle='rgba(40,50,90,'+(.28*(1-P.caf/.25)+Math.sin(T*8)*.04)+')';ctx.fillRect(0,0,W,H);}
  const v=ctx.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,Math.max(W,H)*.75);v.addColorStop(0,'rgba(20,5,30,0)');v.addColorStop(1,'rgba(20,5,30,.5)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
  if(G.flash>0){ctx.fillStyle='rgba(255,255,255,'+G.flash*.5+')';ctx.fillRect(0,0,W,H);}
  hud(T);screens(T);
}

function frame(ts){const dt=Math.min(.033,(ts-last)/1000||0);last=ts;if(!paused){const n=Math.ceil(dt*120)||1;for(let i=0;i<n;i++)step(dt/n);render();}requestAnimationFrame(frame);}
reset();requestAnimationFrame(frame);
const pzBtn=document.getElementById('pz');
if(pzBtn)pzBtn.addEventListener('click',()=>{if(window.Dash)Dash.toggle()});
Dash.init({
  id:'jitters',name:'Jitters',
  pause:()=>setPause(true),
  resume:()=>setPause(false),
  playing:()=>G&&G.mode==='play'&&!paused,
  save:()=>G&&G.best>0?{best:Math.floor(G.best)}:null,
  load(d){
    if(!d||typeof d!=='object'||!G)return false;
    const b=Math.max(G.best,Math.floor(+d.best)||0);
    if(b>G.best){G.best=b;try{localStorage.setItem('jitters_best',b)}catch(e){}}
    return true;
  }
});
