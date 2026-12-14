const inWorker=typeof document==='undefined';
const cv=inWorker?new OffscreenCanvas(1,1):document.getElementById('game'),ctx=cv.getContext('2d');
let W=1280,H=720,SC=1;
function resize(){
  const d=Math.min(window.devicePixelRatio||1,2),vw=innerWidth,vh=Math.min(innerHeight,vw*.8);
  cv.style.width=vw+'px';cv.style.height=vh+'px';cv.width=vw*d;cv.height=vh*d;
  SC=Math.min(cv.height/720,cv.width/1000);W=cv.width/SC;H=cv.height/SC;
}
if(!inWorker){addEventListener('resize',resize);resize();}

const TAU=Math.PI*2,INK='#221528';
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const pick=a=>a[Math.random()*a.length|0];
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};

function blob(x,y,rx,ry,fill,lw=3,rot=0){ctx.beginPath();ctx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),rot,0,TAU);if(fill){ctx.fillStyle=fill;ctx.fill();}if(lw){ctx.lineWidth=lw;ctx.strokeStyle=INK;ctx.stroke();}}
function rr(x,y,w,h,r,fill,lw=3){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill();}if(lw){ctx.lineWidth=lw;ctx.strokeStyle=INK;ctx.stroke();}}
function poly(p,fill,lw=3){ctx.beginPath();for(let i=0;i<p.length;i+=2)i?ctx.lineTo(p[i],p[i+1]):ctx.moveTo(p[i],p[i+1]);ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(lw){ctx.lineWidth=lw;ctx.strokeStyle=INK;ctx.lineJoin='round';ctx.stroke();}}
function noodle(x0,y0,cx,cy,x1,y1,w,col){ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(cx,cy,x1,y1);ctx.strokeStyle=INK;ctx.lineWidth=w+5;ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();}
function star(x,y,r,col){ctx.beginPath();for(let i=0;i<10;i++){const a=i*TAU/10-Math.PI/2,q=i%2?r*.45:r;ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=INK;ctx.stroke();}
function eyes(x,y,r,d=10,mad=1){for(const s of[-1,1]){blob(x+s*d,y,r,r*1.15,'#fff',2.5);blob(x+s*d-r*.35,y+r*.1,r*.42,r*.42,INK,0);}if(mad){ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-d-r,y-r*1.7);ctx.lineTo(x-d+r*.7,y-r*.9);ctx.moveTo(x+d+r,y-r*1.7);ctx.lineTo(x+d-r*.7,y-r*.9);ctx.stroke();}}
function txt(s,x,y,size,col,al='left',fam='Bangers'){ctx.font=(fam==='Fredoka'?'600 ':'')+size+'px '+fam;ctx.textAlign=al;ctx.lineJoin='round';ctx.lineWidth=size*.2;ctx.strokeStyle=INK;ctx.strokeText(s,x,y);ctx.fillStyle=col;ctx.fillText(s,x,y);}

let jumpQ=0,slideHeld=false,anyTap=false,slideId=-1;
if(!inWorker){
addEventListener('keydown',e=>{
  const k=e.code;
  if(['Space','ArrowUp','ArrowDown'].includes(k))e.preventDefault();
  if(e.repeat)return;initAudio();
  if(k==='KeyP'||k==='Escape'){if(window.Dash)Dash.toggle();return}
  const pz=window.Dash&&Dash.isOpen();
  if(k==='Space'||k==='ArrowUp'||k==='KeyW'){if(pz){Dash.resume();return}jumpQ=.14;anyTap=true;}
  if(k==='ArrowDown'||k==='KeyS')slideHeld=true;
  if(k==='Enter'){if(pz){Dash.resume();return}anyTap=true;}
  if(k==='KeyM')setMuted(!muted);
});
addEventListener('keyup',e=>{if(e.code==='ArrowDown'||e.code==='KeyS')slideHeld=false;});
cv.addEventListener('pointerdown',e=>{
  initAudio();anyTap=true;
  if((e.pointerType!=='mouse'&&e.clientX<innerWidth*.35)||e.button===2){slideHeld=true;slideId=e.pointerId;}else jumpQ=.14;
});
addEventListener('pointerup',e=>{if(e.pointerId===slideId){slideHeld=false;slideId=-1;}});
addEventListener('pointercancel',()=>{slideHeld=false;slideId=-1;});
addEventListener('contextmenu',e=>e.preventDefault());
}

let AC=null,master=null,muted=false,nb=null;
try{muted=localStorage.getItem('jt_mute')==='1'}catch(e){}
if(!inWorker){
const sndBtn=document.getElementById('snd');
if(sndBtn){sndBtn.classList.toggle('off',muted);sndBtn.addEventListener('pointerdown',e=>{e.stopPropagation();initAudio();setMuted(!muted);});}
if(document.fonts&&document.fonts.load){document.fonts.load('10px Bangers');document.fonts.load('600 10px Fredoka');}
}
function setMuted(v){
  muted=v;
  if(master)master.gain.value=v?0:.32;
  try{localStorage.setItem('jt_mute',v?'1':'0')}catch(e){}
  const b=document.getElementById('snd');if(b)b.classList.toggle('off',v);
}
function initAudio(){if(AC){if(AC.state==='suspended')AC.resume();return;}try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=muted?0:.32;master.connect(AC.destination);}catch(e){AC=null;}}
function tone(f,d,type='square',v=.2,sl=0,dl=0){
  if(!AC||muted)return;const t=AC.currentTime+dl,o=AC.createOscillator(),g=AC.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+sl),t+d);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02);
}
function noise(d,v=.25,fq=1200,dl=0){
  if(!AC||muted)return;
  if(!nb){nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const c=nb.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1;}
  const t=AC.currentTime+dl,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
  s.buffer=nb;f.type='bandpass';f.frequency.value=fq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);
  s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*.5,d+.05);
}
const SFX={
  jump(){tone(300,.16,'square',.1,420);},
  boing(){tone(150,.4,'sine',.35,520);tone(230,.3,'triangle',.16,-110,.06);},
  sip(n){tone(620+n*45,.08,'triangle',.2,300);tone(930+n*45,.12,'sine',.13,220,.05);},
  hit(){noise(.25,.4,500);tone(140,.25,'sawtooth',.2,-90);},
  bonk(){tone(90,.4,'sine',.5,-40);noise(.12,.3,300);[0,1,2].forEach(i=>tone(1300+i*220,.1,'sine',.08,0,.15+i*.08));},
  slice(){noise(.18,.3,5200);tone(1800,.22,'sawtooth',.08,-1400);},
  burn(){noise(.6,.32,900);tone(200,.5,'sawtooth',.1,300);},
  zap(){for(let i=0;i<7;i++)tone(rnd(300,1700),.05,'sawtooth',.12,0,i*.04);},
  smash(){noise(.3,.38,700);tone(110,.2,'square',.15,-60);},
  fall(){tone(950,.9,'sine',.2,-850);},
  over(){[392,330,262,196].forEach((f,i)=>tone(f,.32,'triangle',.25,0,i*.22));}
};
const SCALES=[[0,2,4,7,9],[0,2,5,7,10],[0,3,5,7,10]],MEL=[0,2,4,2,5,4,2,-1,0,2,4,7,5,4,2,-1];
let mStep=0,mNext=0;
function music(z,rate){
  if(!AC||muted)return;const now=AC.currentTime;if(mNext<now)mNext=now+.02;
  while(mNext<now+.12){
    const sc=SCALES[z%3],i=mStep%16,root=[0,0,3,2][(mStep>>4)%4],d=mNext-now,n=k=>sc[((k%5)+5)%5]+12*Math.floor(k/5);
    if(i%2===0)tone(65.4*2**(n(root)/12)*(i%4===2?2:1),.1,'sawtooth',.1,0,d);
    if(MEL[i]>=0)tone(261.6*2**(n(MEL[i]+root)/12),.07,'square',.04,0,d);
    if(i%4===0)noise(.05,.14,200,d);else if(i%2===0)noise(.03,.06,7000,d);
    mNext+=rate;mStep++;
  }
}

const parts=[];
function spawn(o){if(parts.length<420)parts.push(Object.assign({x:0,y:0,vx:0,vy:0,g:0,life:1,t:0,r:6,col:'#fff',k:'dot',rot:0,vr:0},o));}
function updParts(dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.t+=dt;if(p.t>p.life){parts.splice(i,1);continue;}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;}}
function drawParts(){
  for(const p of parts){
    const k=p.t/p.life,a=1-k;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=Math.min(1,a*2.2);
    if(p.k==='dot')blob(0,0,p.r*a+1,p.r*a+1,p.col,2);
    else if(p.k==='puff'){ctx.globalAlpha=a*.75;blob(0,0,p.r*(.5+k),p.r*(.5+k),p.col,2);}
    else if(p.k==='flame'){const r=p.r*(1-k*.7);blob(0,0,r,r*1.3,k<.3?'#fff3a0':k<.6?'#ffb02e':'#ff4d2e',0);}
    else if(p.k==='star')star(0,0,p.r,p.col);
    else if(p.k==='chunk')rr(-p.r,-p.r*.7,p.r*2,p.r*1.4,3,p.col,2.5);
    else if(p.k==='ring'){ctx.strokeStyle=p.col;ctx.lineWidth=10*a+1;ctx.beginPath();ctx.ellipse(0,0,p.r*k+1,p.r*k*.28+1,0,0,TAU);ctx.stroke();}
    else if(p.k==='bolt'){ctx.strokeStyle='#ffe14a';ctx.lineWidth=7;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(0,0);for(let j=1;j<6;j++)ctx.lineTo(p.dx*j/6+rnd(-16,16),p.dy*j/6+rnd(-16,16));ctx.lineTo(p.dx,p.dy);ctx.stroke();}
    else if(p.k==='txt'){const s=k<.15?k/.15*1.3:1.3-Math.min(.3,(k-.15)*2);ctx.scale(s,s);txt(p.txt,0,0,p.r,p.col,'center');}
    ctx.restore();
  }
}
