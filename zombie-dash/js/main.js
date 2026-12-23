(()=>{
let cv=document.getElementById('c');
const sb=document.getElementById('snd'),pb=document.getElementById('pau');
const FONT_URL='fonts/fredoka-700.woff2',PDUR=6.5;
const st={started:false,tier:0,power:false};
let worker=null,local=null,ready=false,moved=false,rp=0,paused=false,lastTap=0,prog=null,want=null;
let ac,master,nbuf,nextN=0,step=0,muted=false;
try{muted=localStorage.getItem('zd_mute')==='1'}catch(e){}
sb.classList.toggle('off',muted);
const mtof=m=>440*Math.pow(2,(m-69)/12),CH=[[57,60,64,69],[57,60,65,69],[55,60,64,67],[55,59,62,67]],PENT=[523,587,659,784,880,1047,1175,1319,1568];
function wake(){const r=ac.resume();if(r&&r.catch)r.catch(()=>{})}
function initAudio(){
  if(ac){if(ac.state!=='running'&&!paused)wake();return}
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  master=ac.createGain();master.gain.value=muted?0:.55;
  const cp=ac.createDynamicsCompressor();master.connect(cp);cp.connect(ac.destination);
  nbuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);
  const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
}
function tone(f,d,type,v,f2,w){
  if(!ac||muted)return;
  const t0=ac.currentTime+(w||0),o=ac.createOscillator(),a=ac.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);
  a.gain.setValueAtTime(v,t0);a.gain.exponentialRampToValueAtTime(.001,t0+d);
  o.connect(a);a.connect(master);o.start(t0);o.stop(t0+d+.03);
}
function noise(d,v,f,f2,w,type,lin){
  if(!ac||muted)return;
  const t0=ac.currentTime+(w||0),s=ac.createBufferSource(),fl=ac.createBiquadFilter(),a=ac.createGain();
  s.buffer=nbuf;s.loop=true;fl.type=type||'lowpass';fl.frequency.setValueAtTime(f,t0);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t0+d);
  a.gain.setValueAtTime(v,t0);if(lin){a.gain.setValueAtTime(v,t0+d*.7);a.gain.linearRampToValueAtTime(.0001,t0+d)}else a.gain.exponentialRampToValueAtTime(.001,t0+d);
  s.connect(fl);fl.connect(a);a.connect(master);s.start(t0);s.stop(t0+d+.03);
}
const sfx={
  jump:n=>tone(n===1?330:470,.15,'square',.07,n===1?680:1050),
  collect:(i,w)=>{tone(PENT[i],.13,'triangle',.24,0,w);tone(PENT[i]*2,.08,'sine',.08,0,w+.03)},
  laser(){tone(1280,.17,'triangle',.16,126);tone(670,.21,'sine',.14,74,.028);noise(.1,.08,3400,640)},
  bubble(){tone(310,.12,'sine',.22,962);tone(530,.14,'triangle',.1,1310,.07)},
  freeze(){[880,1318,1760,2349].forEach((f,i)=>tone(f,.27,'sine',.081,f*1.016,i*.038));noise(.28,.09,5100,1040,0,'highpass')},
  bonk(){tone(190,.26,'square',.13,50);noise(.2,.22,900,200)},
  smash(){noise(.3,.3,2600,300);tone(130,.22,'sawtooth',.1,40)},
  stomp(){tone(115,.32,'sine',.55,32);noise(.2,.25,420,80)},
  power(){[523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,.18,'square',.08,0,i*.055))},
  tier(){[392,523,659,784].forEach((f,i)=>{tone(f,.3,'triangle',.16,0,i*.07);tone(f*2,.2,'sine',.06,0,i*.07)})},
  whistle(){tone(2100,.1,'sine',.06,2500);tone(2100,.2,'sine',.06,2450,.13)},
  siren(){tone(700,.2,'triangle',.07,960);tone(960,.2,'triangle',.07,700,.2)},
  end(){tone(880,.32,'triangle',.12,220)},
  tornado(){noise(PDUR,.16,300,1500,0,'bandpass',1)},
  partyup(){[1047,1319,1568,2093].forEach((f,i)=>tone(f,.22,'triangle',.1,0,i*.06));noise(.45,.09,6000,2000,0,'highpass',1)},
  roar(){tone(120,.45,'sawtooth',.16,215);tone(180,.4,'square',.05,300);noise(.35,.12,600,1400)},
  crash(){noise(.2,.24,3800,500);tone(250,.12,'square',.06,90)},
  splash(){noise(.4,.28,1400,220);tone(300,.3,'sine',.2,900)},
  squawk(){tone(980,.11,'square',.055,620);tone(880,.14,'square',.055,520,.13)},
  boing(){tone(170,.28,'sine',.28,520)},
  climb(){[392,494,587,784,988].forEach((f,i)=>tone(f,.12,'square',.07,0,i*.05))},
  horn(){tone(311,.5,'sawtooth',.1);tone(392,.5,'sawtooth',.08);tone(466,.45,'square',.04);noise(.4,.1,2500,900,0,'highpass',1)},
  gang(){tone(196,.16,'sawtooth',.09);tone(175,.24,'sawtooth',.09,0,.17)},
  nom:i=>{tone(300+(i||0)*45,.1,'square',.08,130);noise(.07,.1,1600,500)},
  flap(){tone(420,.24,'sine',.18,1240);noise(.18,.08,800,2400)},
  pulse(){tone(200,.31,'triangle',.31,50);tone(1250,.18,'sine',.13,200);tone(680,.14,'sine',.12,140,.09)},
  biome(){[523,659,784,1046].forEach((f,i)=>tone(f,.26,'triangle',.17,0,i*.065))},
  burp(){tone(150,.55,'sawtooth',.2,52);tone(98,.5,'square',.09,46,.05);noise(.45,.1,520,140)},
  whee:i=>tone(480+(i||0)*80,.34,'sine',.12,1500+(i||0)*90),
  squish(){tone(420,.16,'sine',.2,90);noise(.14,.14,1300,260)},
  crumble:v=>{noise(.45,.28*(v||1),950,120);tone(82,.32,'sine',.42*(v||1),34)},
  strike(){noise(.35,.3,4200,420);tone(96,.4,'sine',.5,34);[784,1047,1319,1568].forEach((f,i)=>tone(f,.24,'triangle',.12,0,.1+i*.06))},
  brawl(){for(let i=0;i<5;i++){noise(.07,.16,1500-i*150,300,i*.09);tone(150+i*30,.07,'square',.05,80,i*.09)}},
  ow(){tone(760,.5,'triangle',.18,170);tone(540,.45,'sine',.12,120,.04)},
  beep(){tone(440,.13,'square',.07);tone(554,.13,'square',.05);tone(440,.2,'square',.07,0,.2);tone(554,.2,'square',.05,0,.2)}
};
function play(n,a,b){const f=sfx[n];if(f)f(a,b)}
function music(){
  if(!ac||muted||paused||!st.started||document.hidden)return;
  const now=ac.currentTime;if(nextN<now)nextN=now+.05;
  while(nextN<now+.15){
    const w=nextN-now,s=step%64,bar=s>>4,b=s%16,hot=st.tier>0||st.power;
    if(b%4===0)tone(150,.14,'sine',.5,40,w);
    if(b%4===2)noise(.04,.06,8000,0,w,'highpass');
    if(b%8===4)noise(.1,.11,1800,0,w,'bandpass');
    if(b%2===0)tone(mtof([45,41,48,43][bar]+(b%4===2?12:0)),.16,'triangle',.2,0,w);
    if(hot||b%2===0)tone(mtof(CH[bar][[0,1,2,3,2,1,2,3][(hot?b:b>>1)%8]]+(st.power?12:0)),.1,'square',.032,0,w);
    nextN+=60/(136+st.tier*6+(st.power?12:0))/4;step++;
  }
}
setInterval(music,25);

const FFA=/Android/.test(navigator.userAgent)&&/Firefox/.test(navigator.userAgent);
const dims=()=>({w:window.innerWidth,h:window.innerHeight,dpr:Math.min(window.devicePixelRatio||1,FFA?1:2)});
const localHost={
  sfx:(n,a,b)=>play(n,a,b),
  state:(s,k,p)=>{document.body.classList.toggle('playing',s);st.started=s;st.tier=k;st.power=p},
  prog:o=>{prog=o},
  warm:()=>document.body.setAttribute('data-warm','1')
};
function runLocal(){
  if(document.fonts&&document.fonts.load)document.fonts.load('700 16px Fredoka').catch(()=>{});
  const s=document.createElement('script');
  s.src='js/game.js';
  s.onload=()=>{
    const d=dims();
    local=window.ZombieDash.createGame(cv,localHost);
    local.resize(d.w,d.h,d.dpr);
    if(want)local.restore(want);
    local.setRunning(!document.hidden&&!paused);
    local.still();
  };
  document.head.appendChild(s);
}
function toLocal(){
  if(!worker)return;
  worker.terminate();worker=null;ready=false;
  if(moved){const n=cv.cloneNode(false);cv.replaceWith(n);cv=n;moved=false}
  runLocal();
}
async function sendFont(w){
  try{
    const f=await fetch(FONT_URL);
    if(!f.ok)return;
    const buf=await f.arrayBuffer();
    if(worker===w)w.postMessage({t:'font',buf},[buf]);
  }catch(e){}
}
function canOffscreen(){
  try{
    return typeof Worker!=='undefined'&&typeof OffscreenCanvas!=='undefined'&&typeof cv.transferControlToOffscreen==='function'&&!!new OffscreenCanvas(1,1).getContext('2d');
  }catch(e){return false}
}
function runWorker(){
  let w,off;
  try{w=new Worker('js/worker.js')}catch(e){return runLocal()}
  try{off=cv.transferControlToOffscreen()}catch(e){w.terminate();return runLocal()}
  worker=w;moved=true;
  w.onmessage=e=>{
    const m=e.data;
    if(m.t==='sfx'){for(const q of m.q)play(q[0],q[1],q[2])}
    else if(m.t==='state'){document.body.classList.toggle('playing',m.s);st.started=m.s;st.tier=m.k;st.power=m.p}
    else if(m.t==='prog')prog=m.o;
    else if(m.t==='warm')document.body.setAttribute('data-warm','1');
    else if(m.t==='ready')ready=true;
    else if(m.t==='fail')toLocal();
  };
  w.onerror=e=>{if(!ready){if(e.preventDefault)e.preventDefault();toLocal()}};
  const d=dims();
  w.postMessage({t:'init',canvas:off,w:d.w,h:d.h,dpr:d.dpr,hidden:document.hidden||paused},[off]);
  if(want)w.postMessage({t:'load',d:want});
  sendFont(w);
}

const picker=document.querySelector('#world'),playButton=document.querySelector('#play'),worlds=['Zombie City','Vampire Town','Snowy Ruins','Scrap Factory','Desert Dunes','Fun Fair','Old Victorian','Robot Future','Coffee World','Crazy Kitchen','Rooftops'],order=[0,8,9,10,6,7,4,5,3,2,1];
let choice=0;
picker.onclick=()=>{
  if(paused||st.started||(!local&&!worker))return;
  initAudio();choice=(choice+1)%order.length;const b=order[choice];picker.querySelector('span').textContent=worlds[b];
  if(worker)worker.postMessage({t:'world',b});else local.world(b);
  picker.blur();
};
playButton.onclick=()=>{if(!paused&&!st.started)press()};
function press(){
  initAudio();
  if(worker)worker.postMessage({t:'press'});else if(local)local.press();
}
function pushSize(){
  rp=0;
  const d=dims();
  if(worker)worker.postMessage({t:'resize',w:d.w,h:d.h,dpr:d.dpr});else if(local)local.resize(d.w,d.h,d.dpr);
}
window.addEventListener('resize',()=>{if(!rp)rp=requestAnimationFrame(pushSize)});
window.addEventListener('pointerup',initAudio);
function run(v){if(worker)worker.postMessage({t:'vis',v});else if(local)local.setRunning(v)}
function setPause(v){
  if(paused===v)return;
  paused=v;document.body.classList.toggle('paused',v);pb.setAttribute('aria-label',v?'Resume game':'Pause game');
  if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
  run(!v&&!document.hidden);
  if(ac){if(v){const r=ac.suspend();if(r&&r.catch)r.catch(()=>{})}else wake()}
}
document.addEventListener('visibilitychange',()=>run(!document.hidden&&!paused));
window.addEventListener('pointerdown',e=>{
  if(e.target.closest&&e.target.closest('button'))return;
  e.preventDefault();if(paused)return;
  lastTap=performance.now();press();
});
pb.addEventListener('click',()=>{if(paused||performance.now()-lastTap>350)Dash.toggle()});
window.addEventListener('keydown',e=>{
  if(e.repeat||e.target===picker||e.target===playButton)return;
  if(e.key==='m'||e.key==='M'){sb.dispatchEvent(new Event('pointerdown'));return}
  if(e.key==='p'||e.key==='P'||e.key==='Escape'){Dash.toggle();return}
  if(e.key===' '||e.key==='ArrowUp'||e.key==='Enter'||e.key==='w'){e.preventDefault();if(paused)Dash.resume();else press()}
});
sb.addEventListener('pointerdown',e=>{
  e.stopPropagation();muted=!muted;
  try{localStorage.setItem('zd_mute',muted?'1':'0')}catch(x){}
  initAudio();if(master)master.gain.value=muted?0:.55;sb.classList.toggle('off',muted);
});
sb.onclick=e=>{if(e.detail===0)sb.dispatchEvent(new Event('pointerdown'))};
[sb,pb].forEach(b=>b.addEventListener('keydown',e=>e.stopPropagation()));
document.addEventListener('contextmenu',e=>e.preventDefault());

function loadProg(d){
  if(!d||typeof d!=='object')return false;
  const o={bi:Math.round(+d.bi)||0,n:Math.round(+d.n)||0,pts:Math.round(+d.pts)||0};
  want=o;prog=o;
  if(worker)worker.postMessage({t:'load',d:o});else if(local){local.restore(o);local.still()}
  return o.n>0||o.pts>0?'hold':true;
}
Dash.init({
  id:'zombie',name:'Zombie Dash',fresh:true,
  pause:()=>setPause(true),
  resume:()=>setPause(false),
  playing:()=>st.started&&!paused,
  save:()=>prog&&(prog.n>0||prog.pts>0)?{bi:prog.bi,n:prog.n,pts:prog.pts}:null,
  load:loadProg
});
if(canOffscreen())runWorker();else runLocal();
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});
})();
