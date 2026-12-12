const C=document.getElementById('c'),X=C.getContext('2d'),INK='#3a2748',TAU=6.2832,SKIN='#ffd9b8',HAIR='#8a4b2a',DRESS='#ff6fae';
const RB=['#ff5e7e','#ffa24d','#ffe14d','#7ddc5a','#5ac8ff','#b48cff'];
let W,H,S,VW,VH,GY,DPR,boil=0,T=0,cam=0,lt=0,night=0,muted=false,paused=false;
const P={},PAL=[
{s1:[126,205,255],s2:[255,240,214],h1:[176,230,190],h2:[120,205,160],g:[120,214,110],d:[224,170,120],sun:[255,221,87],cast:[150,205,175]},
{s1:[255,150,175],s2:[255,228,160],h1:[255,190,205],h2:[232,140,195],g:[255,130,185],d:[200,130,170],sun:[255,245,190],cast:[235,165,195]},
{s1:[40,36,110],s2:[160,110,205],h1:[96,86,176],h2:[70,60,146],g:[90,220,200],d:[92,80,160],sun:[255,250,220],cast:[78,68,152]}];
const pl={x:0,y:-60,vy:0,g:true,hov:0,hovUse:0,hu:false,slam:false,spin:0,spinCd:0,perfect:0,leap:0,leapDur:.82,lFrom:0,lTo:0,sc:1,ph:0,sq:0,coy:0,stp:0,mood:0,moodT:0,boost:0,kb:0,stun:0,dizzy:0,rushEye:0};
let rush=0,mag=0,giant=0,cake=0,gems=0,bopped=0,combo=0,comboT=0,shake=0,speed=640,taps=0,genX=0;
let plats=[],foes=[],gms=[],pws=[],ps=[],tr=[],pendingPs=[],bubbles=[];
let AC,musT=0,musI=0,pat,worker=null,WORLD=window.PDWorld;

const FFA=/Android/.test(navigator.userAgent)&&/Firefox/.test(navigator.userAgent);
function rs(){DPR=Math.min(devicePixelRatio||1,FFA?1:2);W=innerWidth;H=innerHeight;C.width=W*DPR;C.height=H*DPR;S=Math.min(H/720,W/640);VW=W/S;VH=H/S;GY=VH-Math.min(290,VH*.2)}
function r(n){const s=Math.sin(n*127.1+boil*311.7)*43758.5453;return s-Math.floor(s)-.5}
function fin(f,lw){X.fillStyle=f;X.fill();if(lw!==0){X.lineWidth=lw||4;X.strokeStyle=INK;X.lineJoin=X.lineCap='round';X.stroke()}}
function sm(p){const n=p.length;X.beginPath();X.moveTo((p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2);for(let i=0;i<n;i++){const q=p[(i+1)%n];X.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+q[0])/2,(p[i][1]+q[1])/2)}X.closePath()}
function blob(x,y,rx,ry,sd,f,lw){const p=[];for(let i=0;i<8;i++){const a=i/8*TAU,k=1.08+r(sd+i)*.12;p.push([x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k])}sm(p);fin(f,lw)}
function limb(x1,y1,x2,y2,c,w){X.lineCap='round';X.beginPath();X.moveTo(x1,y1);X.lineTo(x2,y2);X.strokeStyle=INK;X.lineWidth=w+6;X.stroke();X.strokeStyle=c;X.lineWidth=w;X.stroke()}
function star(x,y,R,rot,f,lw){X.beginPath();for(let i=0;i<10;i++){const a=rot+i*TAU/10-TAU/4,q=i%2?R*.5:R;X.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}X.closePath();fin(f,lw)}
function heart(x,y,s,f){X.beginPath();X.moveTo(x,y+s*.9);X.bezierCurveTo(x-s*1.6,y-s*.2,x-s*.6,y-s*1.3,x,y-s*.4);X.bezierCurveTo(x+s*.6,y-s*1.3,x+s*1.6,y-s*.2,x,y+s*.9);fin(f,3.5)}
function dot(x,y,rad,f){X.beginPath();X.arc(x,y,rad,0,TAU);X.fillStyle=f;X.fill()}
function txt(s,x,y,sz,f,al){X.font='700 '+sz+'px Fredoka,"Comic Sans MS",sans-serif';X.textAlign=al||'center';X.lineJoin='round';X.lineWidth=Math.max(3,sz/4.2);X.strokeStyle=INK;X.strokeText(s,x,y);X.fillStyle=f;X.fillText(s,x,y)}
function cloud(x,y,s,sd){for(let k=0;k<2;k++){blob(x-34*s,y+4*s,34*s,22*s,sd,'#fff',k?0:4);blob(x+34*s,y+6*s,36*s,20*s,sd+9,'#fff',k?0:4);blob(x,y-10*s,40*s,30*s,sd+18,'#fff',k?0:4)}}
function soap(x,y,rad,ph){X.beginPath();X.arc(x,y,rad,0,TAU);X.fillStyle='rgba(180,246,255,.34)';X.fill();X.lineWidth=Math.max(2.5,rad*.13);X.strokeStyle='rgba(255,255,255,.9)';X.stroke();X.beginPath();X.arc(x-rad*.35,y-rad*.42,rad*.22,0,TAU);X.fillStyle='rgba(255,255,255,.85)';X.fill();X.beginPath();X.arc(x+rad*.32,y+rad*.34,rad*.13,0,TAU);X.fillStyle='rgba(255,180,230,.6)';X.fill()}
function sprinkle(x,y,c){X.beginPath();X.ellipse(x,y,4.5,2.2,Math.sin(x*3+y)*2,0,TAU);X.fillStyle=c;X.fill()}

function audio(){if(muted)return;if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume()}
function tone(f,d,ty,v,f2,dl){if(muted||!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(dl||0);o.type=ty||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}
function arp(){[0,4,7,12,16].forEach((n,i)=>tone(523*Math.pow(2,n/12),.22,'triangle',.12,0,i*.065))}
function sfxBoing(){tone(190,.28,'sine',.14,760);tone(280,.2,'triangle',.08,920,.05)}
function sfxToot(){tone(135,.16,'sawtooth',.1,72);tone(110,.22,'square',.07,52,.07)}
function sfxSpin(){tone(520,.14,'triangle',.12,1180);tone(780,.18,'sine',.1,1560,.06)}
function sfxGiggle(){[0,3,7,10].forEach((n,i)=>tone(680*Math.pow(2,n/12),.08,'sine',.08,820,i*.055))}
function sfxPop(){tone(320,.09,'sine',.12,920)}
function sfxBlow(){tone(300,.13,'sine',.09,1120)}
function sfxOof(){tone(300,.18,'sawtooth',.09,120);tone(200,.22,'triangle',.07,90,.06)}
function music(dt){if(muted||!AC)return;musT+=dt;if(musT<.15)return;musT=0;const m=[0,4,7,4,9,7,4,0,7,9,12,9,16,12,9,7][musI%16];tone(392*Math.pow(2,m/12),.14,'triangle',.032);if(musI%4==0)tone(98*Math.pow(2,[0,0,5,7][(musI>>2)%4]/12),.3,'sine',.07);musI++}

function pt(x,y,vx,vy,l,c,s,k,tx){pendingPs.push({x,y,vx,vy,l,m:l,c,s,k,tx})}
function burst(x,y,n,cols,sp){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=(sp||540)*(.3+Math.random()*.7);pt(x,y,Math.cos(a)*v+speed,Math.sin(a)*v-210,.45+Math.random()*.5,cols[i%cols.length],7+Math.random()*11,i%3===0?'s':i%3===1?'cf':'c')}}
function puff(x,y,n){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=120+Math.random()*280;pt(x,y,Math.cos(a)*v+speed*.7,Math.sin(a)*v-140,.7+Math.random()*.7,'rgba(190,245,255,.85)',9+Math.random()*14,'b')}}
function say(tx,x,y,c,s){pt(Math.min(x,cam+VW*.69),y,speed,-145,.58,c,Math.min(36,s||36,VW/(tx.length*.97)),'t',tx)}
function multi(){return Math.min(5,1+Math.floor(combo/3))}
function addGems(n){gems+=n;score+=n*10*multi()}
function damage(fall){
if(mode!=='run'||(!fall&&shield>0))return;
shield=1.4;combo=comboT=0;lives--;score=Math.floor(score*.75);rush=mag=giant=cake=0;sfxOof();
if(lives){say('-25%',pl.x+60,-300,'#ff86b4',44);return}
mode='over';$('reason').textContent=(fall?'Missed a jump':'Out of hearts')+'  ·  '+Math.floor(pl.x/10)+' m';$('points').textContent=(score>record?'New best! ':'Score ')+score;record=Math.max(score,record);Dash.save();$('best').textContent=record;$('result').hidden=false;$('logo').hidden=true;$('play').querySelector('span').textContent='Retry';$('menu').hidden=false;
[392,330,261].forEach((f,i)=>tone(f,.32,'triangle',.12,0,i*.16));
}
function resetWorld(){plats=[];foes=[];gms=[];pws=[];ps=[];tr=[];bubbles=[];pendingPs=[];genX=0;if(WORLD)WORLD.reset();if(worker)worker.postMessage({type:'reset'})}
function generateTo(tx){if(!WORLD)return;const c=WORLD.gen(tx);plats.push(...c.plats);foes.push(...c.foes);gms.push(...c.gms);pws.push(...c.pws)}

function ringTarget(){
let best=null,bd=1e9;
for(const e of foes){
if(e.t!==5||e.st)continue;
const dx=e.x-pl.x;
if(dx<-80||dx>500)continue;
if(Math.abs(e.y-pl.y)>330)continue;
if(dx<bd){bd=dx;best=e}
}
return best;
}
function spinTarget(){
let best=null,bd=1e9;
for(const e of foes){
if(e.t===5||e.st||e.cakeT>0)continue;
const dx=e.x-pl.x;
if(dx<-8||dx>320)continue;
if(e.t===2&&Math.abs(e.y-150-pl.y)>260)continue;
if(dx<bd){bd=dx;best=e}
}
return best;
}

function startLeap(){
let best=null;
for(const p of plats){if(p.x>pl.x+30&&(!best||p.x<best.x))best=p}
pl.leapDur=.8;pl.leap=pl.leapDur;pl.lFrom=pl.y;pl.lFromX=pl.x;
pl.lTo=-(best?best.h:60);pl.lX=(best?best.x+70:pl.x+600);
pl.g=false;pl.vy=0;pl.hov=0;pl.hovUse=0;pl.slam=false;pl.spin=.9;pl.boost=0;pl.mood=1;pl.moodT=1;
shake=Math.max(shake,7);
sfxSpin();arp();
combo++;comboT=2;addGems(5);say(['Lunaria!','Dulcera!','Glacialis!','Floralia!'][zone],pl.x+70,-230,'#ffe14d',58);
burst(pl.x,pl.y-50,18,RB,520);
}

function rescueArc(){
let best=null;
for(const p of plats){if(p.x+p.w>pl.x+20&&(!best||p.x<best.x))best=p}
pl.leapDur=.66;pl.leap=pl.leapDur;pl.lFrom=VH-GY+40;pl.lFromX=pl.x;
pl.lTo=-(best?best.h:60);
pl.lX=best?Math.max(best.x+120,Math.min(best.x+best.w-60,pl.x+200)):pl.x+320;
pl.g=false;pl.vy=0;pl.hov=0;pl.hovUse=0;pl.slam=false;pl.spin=.7;pl.mood=2;pl.moodT=1.2;
pl.dizzy=.7;pl.stun=.3;
shield=1.65;
sfxBoing();sfxOof();
}

function tap(mx,my){
if(Dash.isOpen()){Dash.resume();return}
if(mx!==undefined&&mx>VW-134&&my<72){if(mx>VW-72){muted=!muted;if(!muted)audio()}else Dash.pause();return}
audio();taps++;
if(pl.leap>0||pl.stun>0||pl.spinCd>0)return;
if(giant>0&&!pl.g&&!pl.slam){pl.slam=true;pl.hov=0;pl.vy=1900;return}
const ring=ringTarget();
if(ring){
ring.st=1;ring.d=.35;
startLeap();
for(const e of foes)if(e.t===5&&e!==ring&&Math.abs(e.x-pl.x)<900&&!e.st){e.st=1;e.d=.35}
return;
}
const tg=spinTarget();
if(tg){
pl.spin=.22;pl.spinCd=.17;pl.sq=.26;pl.mood=1;pl.moodT=.9;
const d=tg.x-pl.x;
const perfect=d>83&&d<212;
pl.perfect=perfect?1:0;
sfxSpin();
burst(pl.x+20,pl.y-55*pl.sc,perfect?22:14,perfect?RB:['#fff','#ffe14d','#ff8fd6','#7df3ff'],perfect?640:470);
if(perfect){
pl.boost=300;say('Perfect!',pl.x+90,-250,'#ffe14d',44);
if(rush>0){rush=Math.min(5,rush+.65);score+=150*multi();pl.boost=500}
else if(mag>0){pt(pl.x,pl.y-50,speed,0,.45,'#ffe14d',620,'r');for(const o of foes)if(o!==tg&&!o.st&&o.t!==5&&o.x>tg.x&&o.x<pl.x+650)trap(o)}
else if(cake>0){for(let i=0;i<7;i++)gms.push({x:tg.x+115+i*46,y:tg.y-80-Math.sin(i*Math.PI/6)*148,k:1,bonus:true})}
else if(giant<=0&&combo%3===2)blow();
shake=Math.max(shake,12);arp();addGems(3);
if(!pl.g&&pl.vy>0){pl.vy=-220;pl.hov=.14}
}else pl.boost=130;
if(cake>0)toCake(tg);else launch(tg,perfect);
return;
}
if(pl.g||pl.coy>0){
pl.vy=-1060;pl.g=false;pl.coy=0;pl.hu=false;pl.slam=false;pl.hovUse=0;pl.sq=.3;pl.mood=1;pl.moodT=.5;
tone(420,.18,'sine',.12,860);
for(let i=0;i<6;i++)pt(pl.x-10,pl.y,speed-200-Math.random()*200,-Math.random()*200,.4,'#fff',10,'c');
}else if(pl.hovUse<1&&!pl.slam){
pl.hovUse++;pl.hu=true;pl.hov=.27;pl.vy=Math.min(pl.vy,-240);pl.mood=1;pl.moodT=.6;
tone(700+pl.hovUse*120,.3,'triangle',.08,1300);
burst(pl.x,pl.y-50,10,['#fff','#ffe14d','#ffb3d9'],330);
}else if(!pl.slam){
pl.slam=true;pl.hov=0;pl.vy=1700;
tone(600,.25,'sawtooth',.07,90);
}
}

function blow(){
const bx=pl.x+46*pl.sc,by=pl.y-62*pl.sc;
bubbles.push({x:bx,y:by,vx:speed+310,vy:-30,rad:26+Math.random()*6,l:3.4,ph:Math.random()*9});
sfxBlow();
pt(bx,by,160,-60,.3,'#fff',8,'c');
}
function fling(e,up){e.st=2;e.vx=speed+340+Math.random()*520;e.vy=up?-1320:-680-Math.random()*500;e.vr=(Math.random()-.5)*32}
function ko(e,bonus){combo++;comboT=2.4;bopped++;addGems(bonus||3);burst(e.x,e.y-35,14,['#ffe14d','#fff','#ff9ecb','#7df3ff'])}
function launch(e,perfect){
if(e.t===3){e.crown=1;fling(e,1);ko(e,5);sfxGiggle();say('SMOOCH!',e.x,e.y-118,'#ff8fd6',56)}
else if(e.t===4){e.st=3;e.vx=speed+760;e.vy=0;e.vr=24;ko(e,5);sfxSpin();say('BOWL STRIKE!',e.x,e.y-118,'#ffe14d',58)}
else{fling(e,1);ko(e,perfect?7:5);sfxSpin();say(perfect?'KA-POW!':['SUPER SPIN!','TWIRL POW!','BYE-BYE!','WOOHOO!'][Math.random()*4|0],e.x,e.y-120,perfect?'#ffe14d':'#7df3ff',perfect?62:56)}
}

function toCake(e){
e.cakeT=1;e.cakePh=e.ph;e.st=5;
combo++;comboT=2.4;bopped++;addGems(6);
sfxPop();sfxGiggle();
say(['CAKE-IFIED!','YUM YUM!','SO TASTY!','FROSTING!'][Math.random()*4|0],e.x,e.y-130,'#ffd9e8',58);
burst(e.x,e.y-40,16,['#ffd9e8','#fff3d6','#ff8fd6','#ffe14d'],520);shake=Math.max(shake,7);
}

function hit(e,ey){
if(e.st||e.cakeT>0||pl.leap>0)return;
if(e.t===5){
if(e.cool>0||pl.stun>0)return;
e.cool=.9;e.sq=1;
pl.vy=-980;pl.g=false;pl.hu=false;pl.hov=0;pl.hovUse=0;pl.slam=false;pl.sq=.3;
puff(e.x,e.y,12);sfxBoing();say('BOUNCE!',e.x,e.y-110,'#8ef3ff',54);
return;
}
if(shield>0)return;
if(cake>0&&pl.slam){toCake(e);return}
if(pl.stun>0||e.cool>0)return;
if(pl.spin>0){launch(e,0);return}
const stomp=(giant>0&&!pl.g&&pl.vy>0)||pl.slam;
if(stomp){
e.st=1;e.d=.7;
if(!pl.slam){pl.vy=-720;pl.hu=false;pl.hov=0;pl.sq=.3}
ko(e,4);
if(e.t===0){sfxToot();say('SQUISH! TOOT!',e.x,e.y-100,'#d4a6ff',52);puff(e.x,e.y-30,10)}
else{sfxBoing();say('BOP!',e.x,e.y-95,'#ffe14d',54)}
pl.boost=120;
return;
}
damage(false);if(mode!=='run')return;
e.cool=1.5;e.sq=1;
pl.stun=.3;pl.dizzy=.6;pl.mood=2;pl.moodT=.9;pl.sq=.3;
let kb=-340,up=-660;
if(e.t===0){kb=-260;up=-780;puff(e.x,e.y-40,12);say('ACHOO!',e.x,e.y-110,'#d4a6ff',56);sfxToot()}
else if(e.t===1){kb=-150;up=-1320;say('BOING!',e.x,e.y-110,'#ff9ecb',58);sfxBoing()}
else if(e.t===2){kb=-430;up=-520;say('BUZZ OFF!',e.x,e.y-110,'#ffe14d',54);tone(240,.2,'sawtooth',.09,300)}
else if(e.t===3){kb=-330;up=-900;say('RIBBIT!',e.x,e.y-110,'#8cf07a',54);sfxBoing()}
else if(e.t===4){kb=-220;up=-700;say('BONK!',e.x,e.y-105,'#ffd54a',54);tone(210,.15,'triangle',.1,380)}
else if(e.t===6){kb=-560;up=-560;say('HIC-GUST!',e.x,e.y-110,'#cfe4ff',54);tone(180,.3,'sine',.12,540);puff(e.x,e.y-40,10)}
else if(e.t===7){kb=-240;up=-1140;say('DING-DONG!',e.x,e.y-110,'#ff9ecb',54);sfxBoing()}
else if(e.t===8){kb=-720;up=-520;say('OUCHY SPIKES!',e.x,e.y-110,'#ff9a62',54);sfxOof()}
else{kb=-470;up=-600;say('SNIP SNAP!',e.x,e.y-110,'#ffb3d9',54);sfxOof()}
pl.kb=kb;pl.vy=up;pl.g=false;pl.hu=false;pl.hov=0;pl.hovUse=0;pl.slam=false;
shake=Math.max(shake,9);sfxGiggle();
for(let i=0;i<5;i++)pt(pl.x+20,pl.y-80,(Math.random()-.5)*260,-120-Math.random()*160,.5,'#ffe14d',9,'s');
}

function land(p){
pl.y=-p.h;pl.g=true;pl.vy=0;pl.sq=-.32;pl.hu=false;pl.hov=0;pl.hovUse=0;
for(let i=0;i<6;i++)pt(pl.x,pl.y,speed+(Math.random()-.5)*500,-Math.random()*250,.4,'#fff',10,'c');
if(pl.slam){
shake=22;pt(pl.x,pl.y,speed,0,.5,'#fff',440,'r');
say('BOOM!',pl.x+60,pl.y-150,'#ff9ecb',66);
tone(130,.4,'square',.14,40);
burst(pl.x,pl.y,20,RB,740);
foes.forEach(e=>{if(!e.st&&e.t!==5&&Math.abs(e.x-pl.x)<(giant>0?790:235)){if(cake>0)toCake(e);else{fling(e,1);ko(e,giant>0?10:4)}}});
}
pl.slam=false;
}

function trap(e){
e.st=4;e.tvy=-300-Math.random()*60;e.tr=0;e.tph=Math.random()*9;
combo++;comboT=2.4;bopped++;addGems(4);
sfxPop();sfxGiggle();
say(['BUBBLE CAPTURE!','POP GOES THE BADDIE!','FLY AWAY!'][Math.random()*3|0],e.x,e.y-125,'#8ef3ff',56);
burst(e.x,e.y-40,10,['#8ef3ff','#fff','#ff9ecb'],420);
}

function upd(dt){
T+=dt;boil=Math.floor(T*9);music(dt);
shield-=dt;notice-=dt;
const now=Math.floor(pl.x/9000);if(now!==segment){segment=now;zone=(stage+segment)%4;notice=1.6;arp()}
const tg=(745+Math.min(265,pl.x/140))*(rush>0?1.24:1)+pl.boost;
speed+=(tg-speed)*Math.min(1,dt*4.5);
pl.boost*=Math.exp(-dt*5);
pl.kb*=Math.exp(-dt*2.6);
pl.x+=(speed+pl.kb)*dt;cam=pl.x-VW*.27;
const want=cam+VW+1900;
if(want>genX){generateTo(want);genX=want}
rush-=dt;mag-=dt;giant-=dt;cake-=dt;
comboT-=dt;if(comboT<=0)combo=0;
pl.spin-=dt;pl.spinCd-=dt;pl.perfect=pl.spin>0?pl.perfect:0;
pl.stun-=dt;pl.dizzy-=dt;
pl.moodT-=dt;if(pl.moodT<=0)pl.mood=0;
shake*=Math.exp(-dt*9);pl.sq+=-pl.sq*Math.min(1,dt*10);
pl.sc+=((giant>0?1.95:1)-pl.sc)*Math.min(1,dt*8);
pl.rushEye=cake>0?1:0;
pl.fire=(pl.fire||0)-dt;
if(pl.y < -GY+175){pl.y=-GY+175;pl.vy=Math.max(0,pl.vy);pl.hov=0}

if(pl.leap>0){
pl.leap-=dt;
const t=Math.min(1,1-pl.leap/pl.leapDur),ease=t*t*(3-2*t);
pl.y=pl.lFrom+(pl.lTo-pl.lFrom)*ease-Math.sin(Math.PI*t)*(pl.leapDur>.7?150:64);
pl.x=pl.lFromX+(pl.lX-pl.lFromX)*ease;
pl.spin=Math.max(pl.spin,.3);pl.g=false;
if(Math.random()<.85)pt(pl.x-16,pl.y-46*pl.sc,speed*.55,-30,.45,RB[Math.random()*6|0],11,'s');
if(pl.leap<=0){
pl.leap=0;pl.y=pl.lTo;pl.x=pl.lX;pl.g=true;pl.vy=0;pl.sq=-.34;pl.spin=.3;pl.mood=1;pl.moodT=.8;
burst(pl.x,pl.y,16,RB,520);sfxGiggle();
if(pl.leapDur>.7)say('TA-DA!',pl.x+50,-190,'#ffe14d',54);
}
}else{
const cur=plats.find(p=>pl.x>=p.x-10&&pl.x<=p.x+p.w+10);
if(pl.g){
if(cur)pl.y+=(-cur.h-pl.y)*Math.min(1,dt*14);
else{pl.g=false;pl.coy=.12;pl.vy=0}
pl.ph+=dt*speed*.028;
const sp=Math.floor(pl.ph/Math.PI);
if(sp!=pl.stp){
pl.stp=sp;pt(pl.x-14,pl.y,speed-250,-80,.3,'#fff',7,'c');
if(giant>0){shake=Math.max(shake,8);tone(90,.12,'sine',.1,50)}
}
}else{
pl.coy-=dt;const py=pl.y;
if(pl.spin>0&&pl.vy>0){
pl.vy+=(-260-pl.vy)*Math.min(1,dt*6);
if(Math.random()<.6)pt(pl.x-16+Math.random()*32,pl.y-40,speed*.6,90,.4,RB[Math.random()*6|0],9,'s');
}else if(pl.hov>0&&!pl.slam){
pl.hov-=dt;pl.vy+=(-170-pl.vy)*Math.min(1,dt*7);
if(Math.random()<.7)pt(pl.x-22+Math.random()*44,pl.y-20,speed-150,120,.5,RB[Math.random()*6|0],9,'s');
}else pl.vy+=2650*dt;
pl.y+=pl.vy*dt;
if(cur&&pl.vy>=0&&py<=-cur.h+42&&pl.y>=-cur.h)land(cur);
else if(pl.y>VH-GY+65){
damage(true);if(mode!=='run')return;
pl.kb=-560;pl.x-=40;
burst(pl.x,VH-GY,22,RB,660);
pt(pl.x,VH-GY-10,speed,-60,.75,'#fff',1,'cl');
rescueArc();
}
}
}

if(rush>0||pl.spin>0||pl.leap>0||cake>0){tr.push({x:pl.x,y:pl.y-48*pl.sc});if(tr.length>28)tr.shift()}else if(tr.length)tr.shift();

const cy=pl.y-52*pl.sc;

for(let i=bubbles.length-1;i>=0;i--){
const b=bubbles[i];
b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=Math.sin(T*6+b.ph)*30*dt;b.l-=dt;
if(b.l<=0||b.x<cam-80){bubbles.splice(i,1);continue}
for(const e of foes){
if(e.st||e.cakeT>0)continue;
if(e.t!==5&&Math.abs(e.x-b.x)<54+b.rad&&Math.abs(e.y-(e.t===2?150:40)-b.y)<88&&e.x>cam-40){
trap(e);bubbles.splice(i,1);break;
}
}
}

for(const e of foes){
if(e.cool>0)e.cool-=dt;
if(e.sq>0)e.sq=Math.max(0,e.sq-dt*2.6);
if(e.cakeT>0){e.cakeT-=dt;if(e.cakeT<=0)e.done=1;continue}
if(e.st===1)e.d-=dt;
else if(e.st===2){e.x+=e.vx*dt;e.y+=e.vy*dt;e.vy+=1500*dt;e.rot+=e.vr*dt}
else if(e.st===3){
e.x+=e.vx*dt;e.rot+=e.vr*dt;
for(const o of foes){
if(o!==e&&o.t!==5&&!o.st&&o.cakeT<=0&&Math.abs(o.x-e.x)<70&&Math.abs(o.y-e.y)<84){
fling(o,1);ko(o,4);sfxBoing();say('STRIKE!',o.x,o.y-105,'#ffe14d',56);
}
}
}else if(e.st===4){
e.y+=e.tvy*dt;e.tr+=dt;e.x+=(Math.sin(e.tr*2+e.tph)*46-speed*.55)*dt;
if(e.tr>.6&&Math.random()<.05)pt(e.x,e.y-40,speed*.4+60,-120,.5,'#8ef3ff',8,'b');
}else if(e.st===5){
e.y+=Math.sin(T*4)*6*dt;
}else{
const ey=e.y-(e.t===2?148-Math.sin(T*4+e.ph)*22:0)-30;
const vt=e.t===5?110:46+50*pl.sc,ht=e.t===5?74:42+30*pl.sc;
if(Math.abs(e.x-pl.x)<ht&&Math.abs(ey-cy)<vt)hit(e,ey);
if(mode!=='run')return;
}
}

for(const g of gms){
const dx=pl.x-g.x,dy=cy-g.y;
if((mag>0||rush>0&&pl.spin>0)&&Math.abs(dx)<560&&Math.abs(dy)<560){g.x+=speed*dt+dx*Math.min(1,dt*10);g.y+=dy*Math.min(1,dt*10)}
if(Math.abs(dx)<54+14*pl.sc&&Math.abs(dy)<46+46*pl.sc){
g.got=1;addGems(g.bonus?5:1);
tone(660*Math.pow(2,[0,2,4,7,9,12,14,16][bopped%8]/12),.1,'triangle',.08);
for(let i=0;i<3;i++)pt(g.x,g.y,speed+(Math.random()-.5)*400,-Math.random()*400,.4,['#ffe14d','#ff8fc0','#6fe3ff'][g.k],8,'s');
}
}

for(const p of pws){
if(Math.abs(pl.x-p.x)<94&&Math.abs(cy-p.y)<128+40*pl.sc){
rush=mag=giant=cake=0;p.got=1;arp();shake=10;burst(p.x,p.y,28,RB,760);pl.mood=1;pl.moodT=1;
if(p.k===0){rush=4;say('Prismatic!',pl.x+VW*.18,-280,'#ff8fd6',60)}
else if(p.k===1){mag=5;say('Stellara!',pl.x+VW*.18,-280,'#ff6b6b',58)}
else if(p.k===2){giant=5;say('Titania!',pl.x+VW*.18,-280,'#8cf07a',58)}
else{cake=5;say('Sugarspell!',pl.x+VW*.18,-280,'#ffd9e8',60);burst(pl.x,cy,20,['#ffd9e8','#fff3d6','#ff8fd6'],600)}
}
}

if(worker){
worker.postMessage({type:'tick',dt,addPs:pendingPs});
pendingPs=[];
}else{
for(const q of pendingPs)if(ps.length<460)ps.push(q);
pendingPs=[];
let w=0;
for(let i=0;i<ps.length;i++){
const p=ps[i];p.x+=p.vx*dt;p.y+=p.vy*dt;
if(p.k==='c'||p.k==='s'||p.k==='cf')p.vy+=920*dt;
else if(p.k==='b'){p.vy-=60*dt;p.x+=Math.sin(p.l*12+p.s)*28*dt}
p.l-=dt;if(p.l>0)ps[w++]=p;
}
ps.length=w;
}

gms=gms.filter(g=>!g.got&&g.x>cam-200);
pws=pws.filter(p=>!p.got&&p.x>cam-200);
foes=foes.filter(e=>e.x>cam-360&&e.x<cam+VW+2400&&e.y<900&&!(e.st===1&&e.d<=0)&&!(e.st===2&&e.y>GY+340)&&!(e.st===4&&e.y<-420)&&!(e.cakeT<=0&&e.done));
plats=plats.filter(p=>p.x+p.w>cam-240);
}

function pal(){const b=pl.x/9500,i=Math.floor(b)%3,j=(i+1)%3,f=Math.max(0,(b%1)*4-3);for(const k in PAL[0]){const a=PAL[i][k],c=PAL[j][k];P[k]='rgb('+a.map((v,n)=>v+(c[n]-v)*f|0)+')'}night=i===2?1-f:j===2?f:0}
function hy(wx,base,sd){return base-Math.sin(wx*.0031+sd)*70-Math.sin(wx*.0083+sd*3)*28}
function hills(par,base,col,sd){const o=cam*par;X.beginPath();X.moveTo(-10,VH+10);for(let x=-10;x<=VW+60;x+=50)X.lineTo(x,hy(x+o,base,sd));X.lineTo(VW+70,VH+10);fin(col,4);return o}
function castle(x,y){
X.save();X.translate(x,y);
X.fillStyle=P.cast;X.strokeStyle=INK;X.lineWidth=3;
X.beginPath();X.rect(-42,-58,84,65);X.fill();X.stroke();
X.beginPath();X.rect(-56,-88,24,95);X.rect(32,-88,24,95);X.rect(-14,-108,28,115);X.fill();X.stroke();
[[-44,-88],[44,-88],[0,-108]].forEach(tq=>{
X.beginPath();X.moveTo(tq[0]-18,tq[1]);X.lineTo(tq[0],tq[1]-34);X.lineTo(tq[0]+18,tq[1]);X.closePath();fin('#ff8fd6',3);
limb(tq[0],tq[1]-34,tq[0],tq[1]-48,INK,2);
X.beginPath();X.moveTo(tq[0],tq[1]-48);X.lineTo(tq[0]+14,tq[1]-43);X.lineTo(tq[0],tq[1]-38);X.closePath();fin('#ffe14d',2);
});
dot(0,-42,8,'rgba(255,255,255,.55)');
X.restore();
}
function bg(){
const g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,P.s1);g.addColorStop(1,P.s2);X.fillStyle=g;X.fillRect(0,0,VW,VH);
if(night>0)for(let i=0;i<48;i++){X.globalAlpha=night*(.45+.55*Math.sin(T*3.5+i));dot(i*197.3%VW,i*89.7%Math.max(200,GY-190),2.5+i%3,'#fff')}X.globalAlpha=1;
const sx=VW-130,sy=115;
X.save();X.translate(sx,sy);X.rotate(T*.4);
for(let i=0;i<10;i++){const a=i/10*TAU;limb(Math.cos(a)*70,Math.sin(a)*70,Math.cos(a)*(88+Math.sin(T*5+i)*6),Math.sin(a)*(88+Math.sin(T*5+i)*6),P.sun,5)}
X.restore();
blob(sx,sy,52,52,5,P.sun,4);dot(sx-17,sy-8,5,INK);dot(sx+17,sy-8,5,INK);dot(sx-28,sy+10,8,'rgba(255,120,120,.45)');dot(sx+28,sy+10,8,'rgba(255,120,120,.45)');
X.beginPath();X.arc(sx,sy+6,16,.15*Math.PI,.85*Math.PI);X.lineWidth=4;X.strokeStyle=INK;X.stroke();
const cw=VW+400;for(let i=0;i<6;i++){const x=((i*340-cam*.12)%cw+cw)%cw-200;cloud(x,70+(i*97)%Math.max(200,GY-480),.8+(i%3)*.25,i*30+100)}
const o1=hills(.2,GY-115,P.h1,1);
for(let k=Math.floor((o1-150)/760);k*760<o1+VW+150;k++){const wx=k*760+260,x=wx-o1,y=hy(wx,GY-115,1)+8;castle(x,y)}
const o=hills(.48,GY-10,P.h2,2);
for(let k=Math.floor((o-100)/280);k*280<o+VW+100;k++){const wx=k*280+((k*73%100)+100)%100,x=wx-o,y=hy(wx,GY-10,2)+10;limb(x,y,x,y-50,'#b07a5a',8);blob(x,y-82,34,38,k,['#ff9ecb','#8fe3a0','#ffd36e'][((k%3)+3)%3],4);dot(x-10,y-94,7,'rgba(255,255,255,.45)')}
for(let i=0;i<8;i++){
const bx=((i*240-cam*.35+Math.sin(T*2+i)*40)%(VW+160)+(VW+160))%(VW+160)-80;
const by=140+(i*83)%(GY-220)+Math.sin(T*4+i*2)*24;
if(night>.4){X.globalAlpha=.4+.6*Math.sin(T*6+i);dot(bx,by,5,'#fff59d');X.globalAlpha=1}
else{const w=Math.abs(Math.sin(T*14+i))*8+3;blob(bx-w*.6,by,w,5,i,'#ffb3d9',2);blob(bx+w*.6,by,w,5,i+5,'#ffe14d',2)}
}
if(rush>0){X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=5;X.lineCap='round';for(let i=0;i<9;i++){const x=Math.random()*VW,y=Math.random()*VH;X.beginPath();X.moveTo(x,y);X.lineTo(x+160+Math.random()*200,y);X.stroke()}}
}

function drawPlat(p){
const x0=Math.max(p.x,cam-100),x1=Math.min(p.x+p.w,cam+VW+100);if(x1<x0)return;
const y=-p.h,B=VH-GY+30,e=p.x+p.w;
X.beginPath();X.moveTo(p.x,B);X.lineTo(p.x,y+24);X.quadraticCurveTo(p.x,y,p.x+24,y);X.lineTo(e-24,y);X.quadraticCurveTo(e,y,e,y+24);X.lineTo(e,B);fin(P.d,5);
X.strokeStyle='rgba(58,39,72,.25)';X.lineWidth=4;
for(let xx=Math.ceil((x0+30)/90)*90;xx<x1-30;xx+=90){const k=xx/90;X.beginPath();X.arc(xx,y+62+(k*53%70+70)%70,9,.2,2.6);X.stroke()}
X.beginPath();X.moveTo(p.x-4,y+14);X.quadraticCurveTo(p.x-4,y-6,p.x+20,y-6);X.lineTo(e-20,y-6);X.quadraticCurveTo(e+4,y-6,e+4,y+14);
const n=Math.round((p.w+8)/36),st=(p.w+8)/n;
for(let i=0;i<n;i++){const xx=e+4-i*st;X.quadraticCurveTo(xx-st/2,y+36,xx-st,y+14)}
X.closePath();fin(P.g,5);
for(let xx=Math.ceil((x0+40)/170)*170;xx<x1-40;xx+=170){
const k=Math.round(xx/170),sw=Math.sin(T*3+k)*4,m=((k%3)+3)%3;
if(m===0){limb(xx,y-6,xx+sw,y-36,'#5fc46a',4);for(let i=0;i<5;i++){const a=i/5*TAU+T;blob(xx+sw+Math.cos(a)*9,y-38+Math.sin(a)*9,6,6,k+i,['#fff','#ffb3d9','#ffe14d'][((k%9)+9)%3],2.5)}dot(xx+sw,y-38,5,'#ffb020')}
else if(m===1){limb(xx-8,y-6,xx-14+sw,y-24,P.g,4);limb(xx,y-6,xx+sw,y-30,P.g,4);limb(xx+8,y-6,xx+14+sw,y-24,P.g,4)}
else{limb(xx,y-6,xx-6+sw,y-26,P.g,4);limb(xx,y-6,xx+2+sw,y-34,P.g,4);limb(xx,y-6,xx+8+sw,y-24,P.g,4);blob(xx+2+sw,y-40,7,7,k,'#fff',2.5)}
}
}

function cakeBody(sd,scl){
X.save();X.scale(scl,scl);
const bob=Math.sin(T*6)*2.5;
X.beginPath();X.ellipse(0,-2,44,10,0,0,TAU);X.fillStyle='rgba(58,39,72,.12)';X.fill();
blob(0,-26+bob,44,26,sd,'#ffd9e8',4);
blob(0,-58+bob,33,20,sd+4,'#fff3d6',4);
blob(0,-84+bob,23,15,sd+8,'#ffd9e8',4);
X.beginPath();
for(let i=0;i<5;i++){const xx=-38+i*19;X.moveTo(xx-9,-44+bob);X.quadraticCurveTo(xx-4,-30+bob,xx+1,-44+bob);X.quadraticCurveTo(xx+7,-26+bob,xx+12,-44+bob)}
X.fillStyle='#fff';X.fill();
limb(0,-96+bob,3,-110+bob,'#7ddc5a',3);
dot(2,-114+bob,8,'#ff4f6d');dot(-1,-117+bob,2.5,'rgba(255,255,255,.9)');
limb(16,-78+bob,26,-84+bob,SKIN,5);limb(-16,-78+bob,-26,-84+bob,SKIN,5);
sprinkle(-26,-30+bob,'#7ddc5a');sprinkle(-4,-34+bob,'#ff8fd6');sprinkle(20,-30+bob,'#5ac8ff');sprinkle(-16,-62+bob,'#ffe14d');sprinkle(12,-62+bob,'#ff8fd6');
dot(-8,-86+bob,3.2,INK);dot(9,-86+bob,3.2,INK);dot(-7,-87+bob,1.2,'#fff');dot(10,-87+bob,1.2,'#fff');
dot(-16,-79+bob,4,'rgba(255,90,130,.45)');dot(17,-79+bob,4,'rgba(255,90,130,.45)');
X.beginPath();X.arc(1,-79+bob,4.5,.15*Math.PI,.85*Math.PI);X.lineWidth=2.5;X.strokeStyle=INK;X.stroke();
X.restore();
}

function foe(e){
if(e.cakeT>0){
X.save();X.translate(e.x,e.y-46-Math.sin(T*7+e.cakePh)*4);X.rotate(Math.sin(T*5+e.cakePh)*.25);
cakeBody(e.cakePh,.72);
star(0,-74,12,T*4,'#ffe14d',2);
X.restore();return;
}
if(e.st===4){
const rad=50,bx=e.x,by=e.y-38;
X.beginPath();X.ellipse(bx+4,e.y+10,rad*.7,9,0,0,TAU);X.fillStyle='rgba(58,39,72,.12)';X.fill();
soap(bx,by,rad,e.tph);
X.save();X.translate(bx,by);X.rotate(Math.sin(e.tr*2.4+e.tph)*.5);
blob(0,0,20,18,e.tph,'#b48cff',3);
dot(-7,-3,4.5,'#fff');dot(7,-3,4.5,'#fff');dot(-6,-2,2,INK);dot(8,-2,2,INK);
X.beginPath();X.arc(0,7,6,0,Math.PI);X.lineWidth=2.5;X.strokeStyle=INK;X.stroke();
X.restore();
star(bx+rad*.62,by-rad*.55,9,T*3,'#fff',2);
return;
}
if(e.t===5){
const bob=Math.sin(T*3+e.ph)*10+(e.sq>0?Math.sin(e.sq*22)*10:0);
const sq2=1+Math.sin(e.sq*24)*.16;
const near=Math.abs(e.x-pl.x)<440&&e.t===5;
X.save();X.translate(e.x,e.y);
X.save();X.scale(sq2,2-sq2);
soap(0,-40+bob,46,e.ph);
star(0,-40+bob,18,T*2.4,'#ffe14d',3);
star(-24,-56+bob,7,T*3+1,'#8ef3ff',2);star(26,-30+bob,6,-T*3,'#ff9ecb',2);
X.beginPath();X.arc(-16,-50+bob,10,0,TAU);X.fillStyle='rgba(255,255,255,.85)';X.fill();
X.beginPath();X.arc(16,-50+bob,10,0,TAU);X.fill();
dot(-14,-48+bob,4,INK);dot(18,-48+bob,4,INK);
X.beginPath();X.arc(2,-30+bob,8,.1*Math.PI,.9*Math.PI);X.lineWidth=3;X.strokeStyle=INK;X.stroke();
X.restore();
if(near&&!e.st){
const q=Math.max(0,Math.min(1,(e.x-pl.x)/440));
X.strokeStyle=q>.3&&q<.75?'#ffe14d':'rgba(255,255,255,.8)';
X.lineWidth=6;X.beginPath();X.arc(0,-40+bob,58+Math.sin(T*8)*5,0,TAU);X.stroke();
star(Math.cos(T*6)*66,Math.sin(T*6)*66-40+bob,9,T*4,'#ffe14d',2);
txt('TWIRL!',0,-116+bob,26,'#ffe14d');
}
X.restore();return;
}
X.save();
const y=e.y-(e.t===2?148-Math.sin(T*4+e.ph)*22:0);
const dx=e.x-pl.x;
if(!e.st&&mode==='run'&&dx>=-8&&dx<=320&&e.t!==5){
const p=Math.max(0,Math.min(1,(dx-30)/230));
const good=dx>83&&dx<212;
X.save();X.translate(e.x,y-40);
X.strokeStyle=good?'#ffe14d':'rgba(255,255,255,.85)';X.lineWidth=good?7:5;
X.beginPath();X.arc(0,0,52+p*40,0,TAU);X.stroke();
if(good){X.strokeStyle='#ff8fd6';X.lineWidth=3;X.beginPath();X.arc(0,0,52+p*40+7,-.5,1.1);X.stroke()}
star(Math.cos(T*7)*(52+p*40),Math.sin(T*7)*(52+p*40),10,T*4,good?'#ffe14d':'#fff',2.5);
txt(good?'NOW!':'SPIN!',0,-104-Math.sin(T*12)*5,good?30:24,good?'#ffe14d':'#fff');
X.restore();
}
if(e.t!==5){X.beginPath();X.ellipse(e.x+6,y+4,(e.t===2?34:e.t===8?40:48)+(e.st?16:0),10,0,0,TAU);X.fillStyle='rgba(58,39,72,.22)';X.fill()}
X.translate(e.x+(e.st?0:Math.sin(T*3+e.ph)*14),y);X.scale(1.3,1.3);
if(e.st===2||e.st===3){X.translate(0,-30);X.rotate(e.rot);X.translate(0,30)}
if(e.st===1)X.scale(1.5,.25);else{const b=Math.sin(T*10+e.ph)*.07+(e.sq>0?Math.sin(e.sq*20)*.14:0);X.scale(1-b,1+b)}
let ey=-36,ex=0,shared=true;
if(e.t===0){
blob(-16,-3,10,6,e.ph+1,'#8a63e0',3);blob(16,-3,10,6,e.ph+2,'#8a63e0',3);
blob(0,-32,34,30,e.ph,'#b48cff',4);
limb(-22,-56,-6,-50,INK,0);limb(22,-56,6,-50,INK,0);
X.beginPath();X.moveTo(-12,-14);X.lineTo(-6,-19);X.lineTo(0,-14);X.lineTo(6,-19);X.lineTo(12,-14);X.lineWidth=3.5;X.strokeStyle=INK;X.stroke();
}else if(e.t===1){
ey=-22;blob(0,-20,20,21,e.ph,'#fff1d6',4);blob(0,-48,42,21,e.ph+3,'#ff6b6b',4);
dot(-18,-52,6,'#fff');dot(4,-56,7,'#fff');dot(22,-46,5,'#fff');blob(3,-6,6,7,e.ph+5,'#ff8fb0',2.5);
}else if(e.t===2){
ex=-10;const f=Math.sin(T*40)*8;
blob(-12,-58-f,12,20,e.ph+1,'rgba(255,255,255,.85)',3);blob(12,-58+f,12,20,e.ph+2,'rgba(255,255,255,.85)',3);
blob(0,-30,32,25,e.ph,'#ffd54a',4);X.lineWidth=7;X.strokeStyle=INK;X.beginPath();X.moveTo(20,-48);X.lineTo(22,-12);X.stroke();
limb(31,-30,42,-30,INK,0);dot(-12,-18,4,INK);
}else if(e.t===3){
ey=-44;
blob(-18,-6,12,7,e.ph+1,'#58c468',3);blob(18,-6,12,7,e.ph+2,'#58c468',3);
blob(0,-26,34,24,e.ph,'#7ddc5a',4);blob(0,-18,22,14,e.ph+4,'#d9ff9e',0);
if(!e.st&&dx>0&&dx<240){
const tl=Math.sin(T*14)*16+26;
limb(-20,-24,-20-tl,-34,'#ff6fae',6);dot(-20-tl,-34,6,'#ff6fae');
}
if(e.crown){X.beginPath();[[-10,-62],[-12,-76],[-4,-69],[0,-79],[4,-69],[12,-76],[10,-62]].forEach(q=>X.lineTo(q[0],q[1]));X.closePath();fin('#ffd54a',3)}
}else if(e.t===4){
ey=-26;ex=-18;
blob(10,-28,26,24,e.ph,'#ff9a62',4);
X.beginPath();X.arc(10,-28,12,0,TAU*.85);X.lineWidth=3.5;X.strokeStyle=INK;X.stroke();
if(e.st!==3){
blob(-16,-14,24,13,e.ph+2,'#ffe17d',3.5);
limb(-24,-24,-30,-40,'#ffe17d',3);limb(-14,-24,-16,-40,'#ffe17d',3);
dot(-30,-42,4,INK);dot(-16,-42,4,INK);
}
}else if(e.t===6){
shared=false;
const hic=Math.max(0,Math.sin(T*2.4+e.ph));
const wv=Math.sin(T*9+e.ph)*4;
X.beginPath();X.moveTo(-32,-46);
X.quadraticCurveTo(-34,-6,-24,-2);
for(let i=0;i<6;i++){const xx=-24+i*10;X.quadraticCurveTo(xx+5,i%2?6:-4,xx+10,-2)}
X.quadraticCurveTo(34,-6,32,-46);
X.quadraticCurveTo(0,-78,-32,-46);X.closePath();fin('#cfe4ff',4);
blob(-14,-46,11,12,e.ph,'#fff',3);blob(14,-46,11,12,e.ph+2,'#fff',3);
dot(-13,-45,4.6,INK);dot(15,-45,4.6,INK);
X.beginPath();X.arc(1,-28-hic*5,7-hic*1.5,0,TAU);X.lineWidth=3;X.strokeStyle=INK;X.stroke();
dot(-22,-34,4.5,'rgba(140,170,255,.5)');dot(22,-34,4.5,'rgba(140,170,255,.5)');
if(hic>.5){X.strokeStyle='rgba(200,225,255,.85)';X.lineWidth=3;for(let i=0;i<2;i++){X.beginPath();X.arc(0,-30,26+i*10+hic*8,-.4,.5);X.stroke()}}
}else if(e.t===7){
shared=false;
const bn=Math.abs(Math.sin(T*4+e.ph))*10;
blob(0,-34-bn,34,33,e.ph,'#ff9ecb',4);
X.save();X.beginPath();X.arc(0,-34-bn,33,0,TAU);X.clip();
for(let i=-3;i<=3;i++){X.beginPath();X.moveTo(i*11,-70);X.lineTo(i*11+8,-70);X.lineTo(i*11-6,4);X.lineTo(i*11-14,4);X.closePath();X.fillStyle='rgba(255,255,255,.55)';X.fill()}
X.restore();
X.beginPath();X.arc(0,-34-bn,34,.2,Math.PI-1.1);X.lineWidth=4;X.strokeStyle=INK;X.stroke();
dot(-11,-42-bn,9,'#fff');dot(12,-42-bn,9,'#fff');dot(-10,-41-bn,4,INK);dot(13,-41-bn,4,INK);
dot(-19,-28-bn,4,'rgba(255,90,130,.45)');dot(20,-28-bn,4,'rgba(255,90,130,.45)');
X.beginPath();X.arc(1,-27-bn,6,.1*Math.PI,.9*Math.PI);X.lineWidth=2.5;X.strokeStyle=INK;X.stroke();
}else if(e.t===8){
shared=false;
const puffA=1+Math.sin(T*5+e.ph)*.05;
X.save();X.scale(puffA,2-puffA);
blob(0,-32,32,29,e.ph,'#ff9a62',4);
for(let i=0;i<11;i++){const a=i/11*TAU+T*.3;const sx2=Math.cos(a),sy2=Math.sin(a)*.92;
X.beginPath();X.moveTo(sx2*26,sy2*24-32);X.lineTo(sx2*46,sy2*44-32);X.lineTo(sx2*44+6,sy2*44+6-32);X.closePath();fin('#ffd54a',3)}
X.restore();
blob(-11,-38,9,9,e.ph+3,'#fff',3);blob(12,-38,9,9,e.ph+5,'#fff',3);
dot(-10,-37,4.4,INK);dot(13,-37,4.4,INK);
X.beginPath();X.moveTo(-13,-52);X.lineTo(-3,-47);X.moveTo(15,-52);X.lineTo(5,-47);X.lineWidth=3.5;X.strokeStyle=INK;X.stroke();
X.beginPath();X.arc(1,-22,8,Math.PI*1.1,Math.PI*1.9);X.lineWidth=3;X.strokeStyle=INK;X.stroke();
}else{
shared=false;
blob(-4,-30,30,28,e.ph,'#ffb3d9',4);
blob(22,-6,12,9,e.ph+3,'#ff8fc0',3);
blob(26,-14,7,7,e.ph+5,'#ff8fc0',3);
X.beginPath();X.moveTo(-30,-34);X.quadraticCurveTo(-20,-6,-6,-20);X.closePath();fin('#ff6fae',3);
if(!e.st){
const op=Math.abs(Math.sin(T*7+e.ph))*.5+.5;
X.beginPath();X.moveTo(6,-26);X.lineTo(20,-26+op*10);X.lineTo(6,-18);X.closePath();fin('#fff',2.5);
}
dot(-16,-40,9,'#fff');dot(2,-42,10,'#fff');dot(-15,-39,4.4,INK);dot(3,-41,4.8,INK);
X.beginPath();X.arc(20,-38,5,.1*Math.PI,.9*Math.PI);X.lineWidth=2.5;X.strokeStyle=INK;X.stroke();
}
if(shared){
blob(ex-11,ey,10,10,e.ph+7,'#fff',3);blob(ex+11,ey-2,12,12,e.ph+8,'#fff',3);
if(e.st){X.lineWidth=3;X.strokeStyle=INK;for(const q of[ex-11,ex+11]){X.beginPath();X.moveTo(q-5,ey-5);X.lineTo(q+5,ey+5);X.moveTo(q+5,ey-5);X.lineTo(q-5,ey+5);X.stroke()}}
else{const lx=-3+Math.sin(T*8+e.ph)*2;dot(ex-11+lx,ey+1,4.5,INK);dot(ex+11+lx,ey-1+Math.cos(T*6+e.ph)*2,5.5,INK)}
}
X.restore();
}

function girl(){
if(cake>0){
X.save();X.translate(pl.x,pl.y-(pl.g?4:0));X.scale(1-pl.sq*.5,1+pl.sq);
X.save();X.translate(0,-4);cakeBody(7,pl.sc);X.restore();
if(cake<2&&Math.sin(T*22)>0){X.globalAlpha=.35;X.beginPath();X.arc(0,-60*pl.sc,70*pl.sc,0,TAU);X.fillStyle='#ffe14d';X.fill();X.globalAlpha=1}
for(let i=0;i<6;i++){const a=T*2.4+i/6*TAU,r2=(76+Math.sin(T*7+i)*10)*pl.sc;sprinkle(pl.x+Math.cos(a)*r2-pl.x,Math.sin(a)*r2-58*pl.sc,RB[i])}
X.restore();return;
}
const s=pl.sc,air=!pl.g,hv=pl.hov>0&&air&&!pl.slam,sp=pl.spin>0,sw=Math.sin(pl.ph),cw=Math.cos(pl.ph),hw=Math.sin(T*14)*4;
X.save();X.translate(pl.x,pl.y);X.scale(s,s);X.scale(1-pl.sq*.5,1+pl.sq);
X.rotate(air?Math.max(-.22,Math.min(.22,pl.vy/4500)):.08);
if(sp){
X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=7;X.lineCap='round';
X.beginPath();X.ellipse(0,-45,74,17,0,pl.spin*26,pl.spin*26+4.2);X.stroke();
X.strokeStyle=pl.perfect?'#ffe14d':'#ff8fd6';X.lineWidth=5;
X.beginPath();X.ellipse(0,-92,60,14,0,pl.spin*26+3,pl.spin*26+7);X.stroke();
X.scale(Math.cos(pl.spin*(pl.leap>0?52:30)),1);
}
blob(-22,-112+hw*.3,15,13,40,HAIR,3.5);blob(-40,-104+hw,12,9,50,HAIR,3.5);blob(-55,-96+hw*1.6,8,6,60,HAIR,3.5);
blob(-24,-124,6,5,45,'#ff4f8b',2.5);blob(-2,-112,24,24,30,HAIR,3.5);
let f1x=0,f1y=0,f2x=0,f2y=0,h1x=0,h1y=0,h2x=0,h2y=0;
if(air){f1x=hv?-6:16;f1y=hv?-2:-14;f2x=hv?8:-18;f2y=hv?0:-8}else{f1x=sw*24;f1y=-Math.max(0,cw)*16;f2x=-sw*24;f2y=-Math.max(0,-cw)*16}
if(hv||sp){h1x=42;h1y=-98+hw*.5;h2x=-42;h2y=-98-hw*.5}else if(pl.slam){h1x=18;h1y=-128;h2x=-18;h2y=-128}else if(air){h1x=26;h1y=-120;h2x=-22;h2y=-116}else{h1x=sw*22+2;h1y=-64;h2x=-sw*22-2;h2y=-64}
limb(-6,-46,f2x,f2y-5,SKIN,6);blob(f2x+4,f2y-5,10,6,71,'#ff4f8b',3);
limb(6,-46,f1x,f1y-5,SKIN,6);blob(f1x+4,f1y-5,10,6,72,'#ff4f8b',3);
limb(-8,-86,h2x,h2y,SKIN,5);
const fl=hv?24:sp?20:air?8:0,sy=pl.g?sw*4:0,hm=hv?-48:-34;
sm([[-9,-96],[9,-96],[13,-74],[36+fl+sy,hm],[sy,hm+8],[-40-fl+sy,hm],[-13,-74]].map((q,i)=>[q[0]+r(80+i)*2.5,q[1]+r(90+i)*2.5]));fin(DRESS,4);
X.beginPath();X.moveTo(-26-fl*.8+sy,hm-7);X.quadraticCurveTo(sy,hm+5,25+fl*.8+sy,hm-7);X.strokeStyle='#fff';X.lineWidth=4;X.stroke();
dot(-10+sy*.5,-56,3,'#ffd1e6');dot(8+sy*.5,-60,3,'#ffd1e6');dot(0,-50,3,'#ffd1e6');blob(0,-76,6,4.5,85,'#ffe14d',2.5);
limb(8,-86,h1x,h1y,SKIN,5);
blob(2,-112,21,21,31,SKIN,3.5);
X.beginPath();X.arc(2,-112,23,Math.PI*.95,Math.PI*1.92);X.quadraticCurveTo(6,-120,-20,-108);X.closePath();fin(HAIR,3.5);
const bl=T%3<.12?.15:1;
if(rush>0){star(8,-109,5.5,T*5,'#ffe14d',1.5);star(19,-109,5,T*5,'#ffe14d',1.5)}
else{X.fillStyle=INK;X.beginPath();X.ellipse(8,-109,3,4.6*bl,0,0,TAU);X.fill();X.beginPath();X.ellipse(19,-109,2.6,4.6*bl,0,0,TAU);X.fill();dot(9,-111,1.2,'#fff');dot(20,-111,1.1,'#fff')}
dot(2,-101,4.8,'rgba(255,90,130,.5)');dot(21,-101,3.8,'rgba(255,90,130,.5)');
if(pl.mood===2){X.beginPath();X.ellipse(13,-102,4.5,5.5,0,0,TAU);fin('#d81b60',2)}
else if(air||sp||pl.mood===1){X.beginPath();X.arc(13,-103,5.5,0,Math.PI);X.closePath();fin('#d81b60',2)}
else{X.beginPath();X.arc(13,-104,4.5,.15*Math.PI,.85*Math.PI);X.lineWidth=2.5;X.strokeStyle=INK;X.stroke()}
X.beginPath();[[-9,-131],[-12,-147],[-4,-139],[2,-150],[8,-139],[16,-147],[13,-131]].forEach(q=>X.lineTo(q[0],q[1]));X.closePath();fin('#ffd54a',3);dot(2,-138,2.5,'#ff4f8b');
if(mag>0){X.strokeStyle='rgba(255,225,77,.75)';X.lineWidth=3;X.beginPath();X.arc(2,-140,22+Math.sin(T*12)*4,0,TAU);X.stroke()}
if(pl.dizzy>0){
for(let i=0;i<3;i++){const a=T*7+i*TAU/3;star(Math.cos(a)*26,Math.sin(a)*10-140,7,a,'#ffe14d',2)}
}
X.restore();
}

function draw(){
X.setTransform(DPR*S,0,0,DPR*S,0,0);scenery(false);
X.save();X.translate(-cam+(Math.random()-.5)*shake,GY+(Math.random()-.5)*shake);
if(tr.length>1){X.lineCap=X.lineJoin='round';for(let c=0;c<6;c++){X.beginPath();tr.forEach((q,i)=>X.lineTo(q.x,q.y+(c-2.5)*10*pl.sc+Math.sin(T*10+i*.5)*4));X.strokeStyle=RB[c];X.lineWidth=(rush>0?11:7)*pl.sc;X.stroke()}}
for(const p of plats)if(p.x<cam+VW+5&&p.x+p.w>cam-5)ledge(p.x,p.x+p.w,-p.h);
if(pl.g||pl.leap>0){X.beginPath();X.ellipse(pl.x,pl.y+2,30*pl.sc,9*pl.sc,0,0,TAU);X.fillStyle='rgba(58,39,72,.16)';X.fill()}
for(const g of gms){
if(g.x<cam-50||g.x>cam+VW+50)continue;
const y=g.y+Math.sin(T*5+g.x*.01)*5;
if(g.k===0)star(g.x,y,18,Math.sin(T*3+g.x)*.3,'#ffe14d',3.5);
else if(g.k===1)heart(g.x,y,13,'#ff8fc0');
else{X.beginPath();X.moveTo(g.x,y-18);X.lineTo(g.x+14,y);X.lineTo(g.x,y+18);X.lineTo(g.x-14,y);X.closePath();fin('#6fe3ff',3.5)}
dot(g.x-5,y-6,3,'rgba(255,255,255,.9)');
}
for(const p of pws){
const y=p.y+Math.sin(T*4)*10;
for(let i=0;i<6;i++){const a=T*3+i/6*TAU;star(p.x+Math.cos(a)*62,y+Math.sin(a)*62,8,a,RB[i],2)}
blob(p.x,y,46,46,p.x,'rgba(255,255,255,.62)',4);
if(p.k===0)star(p.x,y,30,T*2,'#ffe14d',4);
else if(p.k===1){X.lineCap='butt';X.beginPath();X.arc(p.x,y-4,18,0,Math.PI);X.strokeStyle=INK;X.lineWidth=20;X.stroke();X.strokeStyle='#ff5252';X.lineWidth=12;X.stroke();X.lineCap='round'}
else if(p.k===2){X.beginPath();[[0,-30],[26,0],[11,0],[11,28],[-11,28],[-11,0],[-26,0]].forEach(q=>X.lineTo(p.x+q[0],y+q[1]));X.closePath();fin('#7ddc5a',4)}
else{X.save();X.translate(p.x,y+20);cakeBody(p.x,.62);X.restore()}
}
foes.forEach(foe);
for(const b of bubbles){soap(b.x,b.y,b.rad,b.ph)}
if(shield>0)soap(pl.x,pl.y-76,91,T);
girl();
for(const p of ps){
const a=p.l/p.m;X.globalAlpha=Math.min(1,a*2.5);
if(p.k==='c')dot(p.x,p.y,p.s*(.4+a*.6),p.c);
else if(p.k==='cf'){X.save();X.translate(p.x,p.y);X.rotate(p.l*12);X.fillStyle=p.c;X.fillRect(-p.s*.6,-p.s*.35,p.s*1.2,p.s*.7);X.restore()}
else if(p.k==='s')star(p.x,p.y,p.s,p.l*9,p.c,2);
else if(p.k==='b'){X.beginPath();X.arc(p.x,p.y,p.s,0,TAU);X.fillStyle=p.c;X.fill();X.lineWidth=2;X.strokeStyle='#fff';X.stroke()}
else if(p.k==='t')txt(p.tx,p.x,p.y,p.s*Math.min(1,.4+(1-a)*5),p.c);
else if(p.k==='r'){X.beginPath();X.ellipse(p.x,p.y,(1-a)*p.s,(1-a)*p.s*.3,0,0,TAU);X.strokeStyle=p.c;X.lineWidth=16*a+1;X.stroke()}
else{cloud(p.x,p.y,1.35,7);dot(p.x-14,p.y-8,4,INK);dot(p.x+14,p.y-8,4,INK);X.beginPath();X.arc(p.x,p.y-2,9,.1*Math.PI,.9*Math.PI);X.lineWidth=3;X.strokeStyle=INK;X.stroke()}
}
X.globalAlpha=1;X.restore();

for(let i=0;i<3;i++){heart(38+i*45,44,20,i<lives?'#ff528c':'#655483');if(i<lives)dot(29+i*45,38,3,'#fff')}
txt(score.toLocaleString('en-US'),VW/2,59,47,'#fff');
txt(lands[zone],VW/2,94,23,'#ffeb86');
if(notice>0&&segment>0){X.globalAlpha=Math.min(1,notice*2);txt(lands[zone],VW/2,202,44,'#fff');X.globalAlpha=1}
blob(VW-100,44,24,24,7,'rgba(255,255,255,.78)',3.5);limb(VW-108,34,VW-108,54,INK,5);limb(VW-92,34,VW-92,54,INK,5);
blob(VW-38,44,24,24,12,'rgba(255,255,255,.78)',3.5);
txt(muted?'X':'♪',VW-38,54,28,muted?'#ff5e7e':'#3a2748');
const pq=[[rush,5,'Perfect = +150','#ff8fd6'],[mag,5,'Perfect = Pulse','#ff6b6b'],[giant,5,'Jump + Slam','#8cf07a'],[cake,5,'Perfect = Treats','#ffd9e8']].find(q=>q[0]>0);
if(pq){txt(pq[2],34,122,30,'#fff','left');limb(34,144,254,144,INK,26);limb(34,144,34+220*Math.max(.02,pq[0]/pq[1]),144,pq[3],16)}
if(combo>1)txt(combo+' chain  ×'+multi(),VW-25,121,29,'#ffe14d','right');
X.fillStyle=pat;X.fillRect(0,0,VW,VH);
}

function frame(t){const dt=Math.max(0,Math.min(.033,(t-lt)/1000||0));lt=t;if(mode==='run'){if(!paused)upd(dt);if(mode==='run')draw()}else if(t-lobbyTime>32){T+=(t-lobbyTime)*.001;lobbyTime=t;front()}requestAnimationFrame(frame)}

const pc=document.createElement('canvas');pc.width=pc.height=160;const px=pc.getContext('2d');
for(let i=0;i<900;i++){px.fillStyle=i%2?'rgba(60,40,80,.06)':'rgba(255,255,255,.08)';px.fillRect(Math.random()*160,Math.random()*160,1+Math.random()*2,1+Math.random()*2)}
pat=X.createPattern(pc,'repeat');

function initWorker(){
try{
worker=new Worker('js/sim-worker.js');
worker.onmessage=function(ev){const d=ev.data;if(d&&d.type==='state')ps=d.ps};
worker.onerror=function(){worker=null};
worker.postMessage({type:'tick',dt:0,addPs:[]});
}catch(e){worker=null}
}

const cnt=v=>Math.max(0,Math.min(99999999,Math.floor(+v)||0));
Dash.init({
  id:'princess',name:'Princess Dash',fresh:true,
  pause:()=>{paused=true},
  resume:()=>{paused=false},
  playing:()=>mode==='run'&&!paused,
  save:()=>({gems,bopped,record,muted}),
  load:d=>{gems=cnt(d.gems);bopped=cnt(d.bopped);record=cnt(d.record);muted=!!d.muted;return true}
});
addEventListener('resize',rs);rs();
resetWorld();initWorker();
const initial={...pl};let lobbyTime=0;
function speaker(){$('waves').setAttribute('d',muted?'M26 15L36 25M36 15L26 25':'M26 14Q32 20 26 26M31 9Q41 20 31 31');$('sound').setAttribute('aria-pressed',String(!muted))}
function start(){if(mode==='run')return;audio();arp();resetWorld();Object.assign(pl,initial,{fire:0});mode='run';$('menu').hidden=true;zone=stage;segment=shield=notice=score=combo=comboT=taps=shake=rush=giant=cake=mag=0;lives=3;speed=745;cam=-VW*.27;lt=performance.now();generateTo(VW+2000);speaker()}
function choose(n){zone=stage=(stage+n+4)%4;$('realm').textContent=lands[stage];audio();tone(500+stage*110,.14,'triangle',.1)}
$('prev').onclick=()=>choose(-1);$('next').onclick=()=>choose(1);$('play').onclick=start;
$('sound').onclick=()=>{muted=!muted;speaker();audio();sfxPop();Dash.save()};$('best').textContent=record;speaker();
$('help').onclick=()=>$('guide').showModal();$('ok').onclick=()=>$('guide').close();
C.addEventListener('pointerdown',e=>{if(mode!=='run')return;e.preventDefault();tap(e.clientX/S,e.clientY/S);speaker()},{passive:false});
addEventListener('keydown',e=>{if(e.repeat||$('guide').open)return;if(mode!=='run'){if(e.code==='ArrowLeft')choose(-1);else if(e.code==='ArrowRight')choose(1);else if(e.code==='Space'||e.code==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();start()}return}if(e.code==='KeyP'||e.code==='Escape'){Dash.toggle();return}if(e.code==='Space')e.preventDefault();tap()});
addEventListener('contextmenu',e=>e.preventDefault());
requestAnimationFrame(frame);
