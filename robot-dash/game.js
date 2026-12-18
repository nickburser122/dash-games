(()=>{
'use strict';
const cv=document.getElementById('g'),c=cv.getContext('2d'),mb=document.getElementById('m'),sl=document.getElementById('sl'),pb=document.getElementById('pause'),hm=document.getElementById('home');
const backdrop=window.RoboBackdrop,workerURL=new URL('backdrop.js',document.currentScript.src);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,rnd=Math.random,min=Math.min,max=Math.max,rd=Math.round,fl=Math.floor;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k;
const hs=n=>{const x=sin(n*127.1+311.7)*43758.5453;return x-fl(x)};
const mk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
const OL='#0a0c1c',CM=16,GR=900,DBG=window.RRT;
const SH={wal:1,dro:1,mis:1,gun:1,tnk:1,hov:1,jmp:1,bom:1,bos:1},RF={brl:1,bar:1,shd:1},CUT={brl:1,bar:1,wal:1,dro:1,mis:1,tnk:1,gun:1,hov:1,jmp:1,bom:1,bos:1,shl:1},EN={las:1,shd:1,shl:1},CR={wal:1,dro:1,brl:1,bar:1,tnk:1,hov:1,jmp:1,shl:1},COL={wal:1,dro:1,brl:1,bar:1,las:1,shd:1,mis:1,tnk:1,gun:1,hov:1,jmp:1,shl:1,bom:1};
const PTS={wal:40,dro:40,brl:20,bar:30,mis:30,gun:120,tnk:150,shd:80,hov:30,jmp:60,shl:90,bom:120,bos:1500},HN={las:'DASH',shd:'DASH',bar:'SLASH',brl:'SLASH',shl:'DASH',bom:'JUMP+FIRE',jmp:'FIRE'},MN={jet:'JET STRIKE',flip:'GRAVITY FLIP',mech:'MECH ARMOR',train:'RUSH TRAIN'},MC={jet:'#7df9ff',flip:'#82ffbf',mech:'#ffd23f',train:'#ffb347'},MD={jet:10,flip:10,mech:14,train:6},MODES=['jet','flip','mech','train'];
const PL={b:'#2f6bff',l:'#8cc0ff',d:'#1a3a9c',k:'#0d1024',w:'#7df9ff',y:'#ffd23f',s:'#aab3c5',S:'#e6ecf7',g:'#6f7d3c',G:'#a3b05e',e:'#3a4420',r:'#ff3b3b',n:'#5a6072',m:'#343949',R:'#a8432a',Q:'#d9703f',q:'#6a2416'};
const ZP=[
 {C:['#080a1c','#10102a','#1e1538','#351b42','#562444','#80303f','#ad4438','#d46332','#ee8e3a','#f8c267'],F:'#6b2d45',M:'#2b1a33',N:'#150f1f',s:'#ffe9a8',g:'#ffb347'},
 {C:['#04080f','#061018','#0a1c22','#0f2a2c','#163a34','#1f4d3c','#2f6444','#4a7d4c','#77985a','#b5b874'],F:'#2c5440',M:'#12282a',N:'#081214',s:'#e4f0c0',g:'#9bd68a'},
 {C:['#0c0408','#1a0810','#2c0c16','#44101a','#5e161c','#7c1f1c','#9c2e1c','#bc481e','#d86a24','#f09a3a'],F:'#70241f',M:'#32101a',N:'#16080e',s:'#ffd27a',g:'#ff7a2b'},
 {C:['#060a14','#0a1222','#101c34','#182a48','#243c5e','#345274','#4c6c8a','#6c8aa0','#94aab4','#c8d2cc'],F:'#3c5874',M:'#18263c',N:'#0a101c',s:'#f4f8ff',g:'#a8c8ff'}];

function raw(map){const a=mk(map[0].length,map.length),g=a.getContext('2d');
 map.forEach((r,y)=>{for(let x=0;x<r.length;x++){const k=PL[r[x]];if(k){g.fillStyle=k;g.fillRect(x,y,1,1)}}});return a}
function outl(a){const w=a.width,h=a.height,s=mk(w,h),sg=s.getContext('2d'),o=mk(w+2,h+2),og=o.getContext('2d');
 sg.drawImage(a,0,0);sg.globalCompositeOperation='source-in';sg.fillStyle=OL;sg.fillRect(0,0,w,h);
 [[0,1],[2,1],[1,0],[1,2]].forEach(p=>og.drawImage(s,p[0],p[1]));og.drawImage(a,1,1);return o}
const HEAD=raw(['...bbbbb..','..bllbbbb.','.bllbbbbbd','.bbbbbyybd','dbbkkkkkkk','dbSkwwkwwk','dbSkwwkwwk','.dbkkkkkkk','.ddbsssss.','..dddddd..']);
const WAL=outl(raw(['....gggggg....','..ggGGGGGGgg..','.gGGGGGGGGGGg.','gGkkkkGGGGGGge','gGkrrkGGGggege','gGkkkkGGgGGGge','ggggggggggggge','.eeeeeeeeeeee.','..nn......nn..']));
const DRO=outl(raw(['....ssss....','..ssSSSSss..','.sSSkkkkSSs.','sSSkrrrrkSSs','sSSSkkkkSSSs','.nssssssssn.','...mm..mm...']));
const BRL=outl(raw(['.RRRRRRRR.','RQQRRRRRqq','nnnnnnnnnm','RQQRRRRRqq','RQRyyyyRqq','RQRykkyRqq','RQRyyyyRqq','RQQRRRRRqq','nnnnnnnnnm','RQQRRRRRqq','RQQRRRRRqq','.qqqqqqqq.']));
const GUN=outl(raw(['.........nn.........','.....ssSSSSSSss.....','...ssSSkkkkSSSSss...','..sSSkwwwkSSSSSSsn..','.sSSSkkkkSSSSSSSSnn.','rrsssssssssssssnnnmm','.yy.nnnnnnnnnnnn....','....mm......mm......']));
const BAR=(()=>{const a=mk(12,46),g=a.getContext('2d');for(let j=0;j<46;j++)for(let k=0;k<3;k++){g.fillStyle=((j+k*4)>>3)&1?'#e8b321':'#23232b';g.fillRect(k*4,j,4,1)}
 g.fillStyle='#7d8597';g.fillRect(0,0,12,3);g.fillRect(0,43,12,3);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(0,0,2,46);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(10,0,2,46);return outl(a)})();
const HB=mk(48,48),hb=HB.getContext('2d'),H2=mk(48,48),h2=H2.getContext('2d'),H3=mk(48,48),h3=H3.getContext('2d');

let VW=320,VH=200,GY=158,CY=54,JT=34,HSX=90,SK,VG,Z=ZP[0],zn=0,BT=[],tch=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
let st='title',paused=false,t=0,tsp=150,camX=0,cof=0,spd=150,shk=0,fz=0,fla=0,hp=4,chg=0,sc=0,best=0,deadT=0,nx=0,nPw=0,pwi=0,lEn=-999,ltn=0,lnT=5,jb=0,msg='',msgT=0,ms=0,mt=0,gl=0,md=0,mdT=0,mdK=0,arm=0,gd=1,cA=0;
try{best=+localStorage.getItem('roborush_best')||0}catch(e){}
let E=[],P=[],T=[],gh=[],B=[],EB=[],bl=null,FAR,MID,boss=null,nBs=650,bsN=0,cmb=0,cmbT=0,nPk=260,pki=0;
const PK={dash:0,sword:0,gun:0},PKS=['dash','sword','gun'],PKN={dash:'DASH STRIKE',sword:'PLASMA BLADE',gun:'SPREAD SHOT'},PKC={dash:'#bb69ff',sword:'#ffd23f',gun:'#9bff8a'},PKD=20;
const K={q:0,j:0,s:0,d:0,w:0},PT=new Map(),KT=new Map();
let easy=!DBG,blastQueued=false;
let mission=-1,clock=0,eventIndex=0,finished=0,route=0;
const has=RD.has,maxHP=()=> (mission<0&&easy?14:mission===0?5:4)+(has(0)?2:0);
let releaseQueued=false,kbd=!tch;
const hero={x:0,y:158,vy:0,gr:1,j:0,ph:0,inv:0,ht:0,sq:0,flip:0,sw:null,bx:0,rc:0,fire:0,cut:0,ds:0,dcd:0,ad:0,sl:0,scd:0,sn:0,fcd:0,gs:1};
const scarf=[],rain=[];
for(let i=0;i<7;i++)scarf.push({x:0,y:0});
const etop=e=>e.up?CY+e.a:GY-e.a-(e.h||0),ecy=e=>etop(e)+(e.h||0)/2,hcy=()=>hero.y-(12+(md=='mech'?15*mdK:md=='train'?17:0))*gd,mm=()=>hero.x/10+(st=='title'?700:0);

let ac,mg,nb,mute=0;
const LEAD=[440,523,659,523,349,440,523,440,392,494,587,494,330,392,494,659];
function au(){if(DBG)return;if(ac){if(ac.state=='suspended')ac.resume().catch(()=>{});return}
 try{ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=mute?0:.5;mg.connect(ac.destination);
 nb=ac.createBuffer(1,ac.sampleRate*.5|0,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=rnd()*2-1}catch(e){ac=null}}
function tone(f,f2,d,ty,v,dl){if(!ac||mute||paused||ac.state!='running')return;const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+(dl||0);o.type=ty||'square';
 o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(v||.1,s);g.gain.exponentialRampToValueAtTime(.001,s+d);
 o.connect(g);g.connect(mg);o.start(s);o.stop(s+d+.02)}
function noi(d,v,fq){if(!ac||mute||paused||ac.state!='running')return;const n=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter(),s=ac.currentTime;n.buffer=nb;n.loop=true;
 f.type='lowpass';f.frequency.value=fq||1200;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);n.connect(f);f.connect(g);g.connect(mg);n.start(s);n.stop(s+d+.02)}

function disc(g,x,y,r,col){g.fillStyle=col;if(r<1){g.fillRect(x,y,1,1);return}for(let j=-r;j<=r;j++){const w=Math.sqrt(r*r-j*j+r)|0;g.fillRect(x-w,y+j,w*2+1,1)}}
function ln(g,x0,y0,x1,y1,th,col){g.fillStyle=col;const n=max(abs(x1-x0),abs(y1-y0))|0||1,o=th>>1;for(let i=0;i<=n;i++)g.fillRect(rd(x0+(x1-x0)*i/n)-o,rd(y0+(y1-y0)*i/n)-o,th,th)}
function txt(s,x,y,col,sz){c.font=(sz||8)+'px "Press Start 2P",monospace';c.fillStyle=OL;c.fillText(s,x+1,y+1);c.fillStyle=col||'#fff';c.fillText(s,x,y)}
const liveParticle=p=>p.l>0,liveShot=b=>!b.dead,liveHazard=e=>!e.dead&&e.x+(e.w||0)>camX-140&&e.x<camX+VW+600;
function compact(items,keep){let n=0;for(let i=0;i<items.length;i++)if(keep(items[i]))items[n++]=items[i];items.length=n}
function pt(x,y,vx,vy,l,k,col,r,g){if(P.length<(reduced.matches?130:320))P.push({x,y,vx,vy,l,m:l,k,c:col,r,g})}
function pop(x,y,s,col){T.push({x,y,s,l:.9,c:col})}
function kill(e,pts){if(e.dead)return;e.dead=1;const y=e.t=='las'?hcy():ecy(e);boom(e.x,y,e.t=='bar'||e.t=='tnk'||e.t=='bom'?15:10);
 if(e.t=='bos')bossDown(e);
 if(pts){cmb++;cmbT=2.6;const mu=min(5,1+(cmb/4|0));pts*=mu;sc+=pts;pop(e.x,y-14,'+'+pts+(mu>1?' x'+mu:''),mu>1?'#ff8fa3':'#ffd23f')}}
function hit(e,d){e.hp=(e.hp||1)-d;e.fl=.1;if(e.hp<=0)kill(e,PTS[e.t]);else{tone(700,0,.03,'square',.05);pt(e.x-e.w/2,ecy(e),-60,rnd()*80-40,.2,4,'#fff',1,0)}}

const skyCache=new Map();
let skyKey='',skyJob=0,skyTimer=0,skyWorker;
function localSky(sector){const p=ZP[sector],[f,m]=backdrop.strips(mk,p),v={s:backdrop.sky(mk(VW,VH),VW,VH,GY,p),f,m};skyCache.set(sector,v);return v}
const shut=d=>{for(const l of [d.layer||d.s,d.far||d.f,d.mid||d.m])l?.close?.()};
function stopSkyWorker(){skyWorker?.terminate();skyWorker=null;cv.dataset.backdrop='fallback';if(DBG?.fallback)console.log('PASS worker disabled; local backdrop active')}
function queueSkies(){
 if(DBG?.fallback||!window.Worker||!window.OffscreenCanvas){stopSkyWorker();return}
 const sector=zn%ZP.length,order=ZP.map((_,i)=>(sector+i+1)%ZP.length).filter(i=>!skyCache.has(i));
 if(!order.length){cv.dataset.backdrop='cached';return}
 try{const worker=skyWorker=new Worker(workerURL);cv.dataset.backdrop='pending';
  worker.onmessage=({data})=>{if(worker!=skyWorker){shut(data);return}if(data.failed){stopSkyWorker();return}const {id,sector,layer,far,mid}=data;
   if(id!=skyJob||skyCache.has(sector)){shut(data);return}skyCache.set(sector,{s:layer,f:far,m:mid});cv.dataset.backdrop='worker';
   if(skyCache.size==ZP.length){worker.terminate();skyWorker=null;
    if(DBG){const ahead=(zn+1)%ZP.length,image=skyCache.get(ahead)?.s;if(image instanceof ImageBitmap&&image.width==VW&&image.height==VH)console.log('PASS worker prebuilt the sector backdrops');else console.error('FAIL worker bitmap dimensions')}}};
  worker.onerror=worker.onmessageerror=()=>{if(worker==skyWorker)stopSkyWorker()};
  worker.postMessage({id:skyJob,w:VW,h:VH,gy:GY,palettes:ZP,order});
 }catch(e){stopSkyWorker()}}
function mkSky(){const key=VW+'x'+VH+':'+GY,sector=zn%ZP.length;
 if(key!=skyKey){skyKey=key;skyJob++;clearTimeout(skyTimer);skyWorker?.terminate();skyWorker=null;
  for(const v of skyCache.values())shut(v);skyCache.clear();
  VG=backdrop.shade(mk(VW,VH),VW,VH);skyTimer=setTimeout(queueSkies,90)}
 const v=skyCache.get(sector)||localSky(sector);SK=v.s;FAR=v.f;MID=v.m}
function rs(){const ww=innerWidth||320,wh=innerHeight||200,a=ww/wh,og=GY;
 if(a>=1.15){VH=200;VW=min(560,Math.ceil(200*a))}else{VW=230;VH=min(580,Math.ceil(230/a))}
 cv.width=VW;cv.height=VH;GY=VH-max(42,VH*.2|0);CY=GY-104;JT=max(34,GY-128);HSX=VW*(VW<260?.22:.27)|0;hero.y+=GY-og;camX=hero.x-HSX-cof;
 for(const g of gh)g.y+=GY-og;for(const p of P)p.y+=GY-og;for(const p of T)p.y+=GY-og;
 for(const b of B)b.y+=GY-og;for(const b of EB)b.y+=GY-og;if(bl)bl.y+=GY-og;for(const p of scarf)p.y+=GY-og;mkSky();
 rain.length=0;for(let i=0;i<50;i++)rain.push({x:rnd()*(VW+60),y:rnd()*GY});
 sl.style.backgroundSize='100% '+wh/VH+'px';
 const s=VW<260?34:33,y=VH-s-6;BT=[{k:'j',x:6,l:'JUMP',q:'W/↑',c:'#9bff8a'},{k:'d',x:12+s,l:'DASH',q:'D/→',c:'#bb69ff'},{k:'q',x:(VW-s)>>1,l:'CHARGE',q:'Q',c:'#68ddff'},{k:'w',x:VW-2*s-12,l:'CUT',q:'A/←',c:'#ffd23f'},{k:'s',x:VW-s-6,l:'FIRE',q:'S/↓',c:'#7df9ff'}];BT.forEach(b=>{b.y=y;b.s=s})}

function reset(){E=[];P=[];T=[];gh=[];B=[];EB=[];bl=null;
 Object.assign(hero,{phase:0,x:0,y:GY,vy:0,gr:1,j:0,ph:0,inv:0,ht:0,sq:0,sw:null,bx:0,fire:0,flip:0,rc:0,cut:0,ds:0,dcd:0,ad:0,sl:0,scd:0,sn:0,fcd:0,gs:1});
 if(zn){zn=0;Z=ZP[0];mkSky()}
 boss=null;nBs=650;bsN=0;cmb=cmbT=0;nPk=260;pki=0;PK.dash=PK.sword=PK.gun=0;
 md=0;mdT=mdK=arm=0;gd=1;cA=0;cof=0;hp=maxHP();blastQueued=false;chg=0;sc=0;spd=tsp=150;nx=300;lEn=-999;nPw=st=='title'?705:120;pwi=st=='title'?3:0;camX=-HSX;ms=mt=0;msgT=deadT=jb=shk=fz=fla=ltn=gl=0;lnT=5;releaseQueued=false;scarf.forEach(p=>{p.x=HSX-4;p.y=GY-18})}
function add(o){E.push(o);return o}
function gears(x,n,a0,arc,up){for(let i=0;i<n;i++)add({t:'gear',x:x+(i-(n-1)/2)*13,a:a0+sin(i/(n-1)*PI)*arc,up})}
for(const group of [SH,CUT,CR,COL])Object.assign(group,{wheel:1,kite:1,prism:1});
Object.assign(PTS,{wheel:65,kite:85,prism:100});Object.assign(HN,{wheel:'CUT',kite:'FIRE',prism:'DASH'});EN.prism=1;
const mkE={
 wheel:(x,u)=>{add({t:'wheel',x,up:u,w:16,h:16,a:0,hp:2,s:0})},
 kite:(x,u)=>{add({t:'kite',x,up:u,w:18,h:12,a:52,hp:2,s:0})},
 prism:(x,u)=>{add({t:'prism',x,up:u,w:18,h:24,a:0,hp:3,s:0})},
 las:(x,u)=>{add({t:'las',x,a:0,w:6,get h(){return u?GY-CY:GY},up:u})},
 shd:(x,u)=>{const a=4+rnd()*10;add({t:'shd',x,a,b:a,w:14,h:14,up:u,s:rnd()*6})},
 dro:(x,u)=>{const b=8+rnd()*26;add({t:'dro',x,a:b,b,w:12,h:9,hp:1,up:u,s:rnd()*6})},
 wal:(x,u)=>{const n=1+(rnd()*3|0);for(let i=0;i<n;i++)add({t:'wal',x:x+i*20,a:0,w:14,h:14,hp:2,up:u,s:rnd()*6});return n*20-20},
 bar:(x,u)=>{add({t:'bar',x,a:0,w:12,h:46,up:u})},
 brl:(x,u)=>{const n=1+(rnd()*2|0);for(let i=0;i<n;i++)add({t:'brl',x:x+i*11,a:0,w:10,h:13,up:u});return n*11-11},
 mis:(x,u)=>{add({t:'mis',x,a:rnd()<.55?9:30,w:12,h:6,hp:1,up:u,wt:.7})},
 gun:(x,u,a)=>{a=a||46;add({t:'gun',x,a,b:a,w:20,h:10,hp:4,mh:4,up:u,s:rnd()*6,ft:1,lt:6})},
 tnk:(x,u)=>{add({t:'tnk',x,a:0,w:26,h:26,hp:5,mh:5,up:u,s:rnd()*6})},
 hov:(x,u)=>{const n=3+(rnd()*3|0),b=8+rnd()*34,v=rnd()<.5;for(let i=0;i<n;i++)add({t:'hov',x:x+i*17,a:b,b:b+(v?i*5:0),w:10,h:8,hp:1,up:u,s:i*.7});return n*17-17},
 jmp:(x,u)=>{add({t:'jmp',x,a:0,w:12,h:11,hp:2,mh:2,up:u,vy:0,s:.2+rnd()*.4})},
 shl:(x,u)=>{add({t:'shl',x,a:0,w:14,h:18,hp:2,up:u,gd:1,s:rnd()*6})},
 bom:(x,u)=>{add({t:'bom',x,a:56,b:56,w:20,h:10,hp:3,mh:3,up:u,ft:.5,lt:6,s:rnd()*6})}};
function put(k,x,u){if(EN[k]){if(x-lEn<(v=>max(v*.85,v*.5+115))(max(spd,tsp)))k='bar';else lEn=x}return mkE[k](x,u)||0}
function spawn(){if(st=='title'){gears(nx,5,15,10);nx+=172;return}const h=hero,m=mm(),x=nx,u=md=='flip'?1:0,df=clamp(m/2500,0,1),r=rnd();let w=0,g=1;
 if(md=='jet'&&!boss){const top=GY-JT-12;
  if(r<.3){const a=14+rnd()*(top-76);add({t:'las',x,a:0,w:6,h:a});add({t:'las',x,a:a+56,w:6,get h(){return GY-this.a}});gears(x,3,a+28,0)}
  else if(r<.55){const b=24+rnd()*(top-48),n=3+(rnd()*3|0);for(let i=0;i<n;i++){const a=b+sin(i*1.3)*14;add({t:'dro',x:x+i*18,a,b:a,w:12,h:9,hp:1,s:i*1.3})}w=n*18;gears(x+w+30,3,b,0)}
  else if(r<.8){add({t:'mis',x,a:clamp(GY-h.y+8,4,top),w:12,h:6,hp:1,wt:.6});g=.5}
  else if(r<.9)mkE.gun(x,0,top*.55);
  else{const b=20+rnd()*(top-40);add({t:'shd',x,a:b,b,w:14,h:14,s:rnd()*6})}
  nx=x+w+spd*lerp(.8,.5,df)*(.8+rnd()*.5)*g;return}
 const pick=()=>{const extra=rnd();if(m>85&&extra<.08)return 'wheel';if(m>165&&extra<.15)return 'kite';if(m>225&&extra<.22)return 'prism';const q=rnd();return q<.12?'las':q<.2?'shd':q<.29?'dro':q<.38?'wal':q<.45?'bar':q<.51?'brl':q<.58?'mis':q<.68?(m>180?'hov':'dro'):q<.76?(m>120?'jmp':'wal'):q<.85?(m>260?'shl':'wal'):q<.92?(m>420&&!u?'bom':'hov'):m<150?'wal':q<.96?'gun':'tnk'};
 if(boss&&!boss.dead){if(rnd()<.6)gears(x,3,14+rnd()*30,0);else if(hp<maxHP()&&rnd()<.25)add({t:'etk',x,a:30});nx=x+spd*1.1;return}
 if(st=='play'&&!md&&m>nPk&&m<nPw-60){add({t:'pk',x,a:30,k:PKS[pki++%3]});nPk=m+480;nx=x+spd;return}
 if(!md&&m>nPw){const k=MODES[pwi%MODES.length];add({t:'pw',x,a:k=='train'?45:24,k});pwi++;nPw=m+340;g=1.3}
 else if(st=='play'&&!md&&[300,520,780,1010,1220].includes(x)){const i=[300,520,780,1010,1220].indexOf(x),k=['brl','wal','las','shd','bar'][i];put(k,x,0);gears(x-48,3,12,0);nx=[520,780,1010,1220,1480][i];return}
 else if(!md&&r<.1){w=spd*.55+rnd()*40|0;add({t:'vat',x,w,a:0});add({t:'anc',x:x+w/2,a:80});gears(x+w/2,5,34,-12)}
 else if(!md&&r<.18&&m>150){w=spd*1.43|0;add({t:'vat',x,w,a:0,dv:1});add({t:'shd',x:x+w*.42,a:30,b:30,w:14,h:14,s:rnd()*6});lEn=x+w*.42;gears(x+w*.75,5,40,20)}
 else{const k=pick();w=put(k,x,u);if(rnd()<df*.55+(md=='mech'?.3:0)){let k2=pick();if(k2==k||k2=='gun'||k2=='mis'||EN[k]&&EN[k2])k2=EN[k]?'bar':'las';w+=75+rnd()*30;w+=put(k2,x+w,u)}if(rnd()<.5)gears(x-36,3,12,0,u)}
 if(hp<maxHP()&&rnd()<.08)add({t:'etk',x:x+50,a:40,up:u});
 nx=x+w+(spd*lerp(1.2,.62,df)*(.8+rnd()*.5)+(m<60?90:0))*(md=='mech'?.75:md=='flip'?.85:1)*g}
const BN=['FOUNDRY TITAN','VOLT KNIGHT','IRON CRAWLER','SUN MOTH','KING CLAMP','FROST FANG','PYRO HYDRA','STORM ARK','ZERO EMPEROR'],fr=(q,a,b,w,h)=>{c.fillStyle=q;c.fillRect(a,b,w,h)};
function spawnBoss(){bsN++;const v=[1,3,4,2,5,0,6,7,8][mission<0?(has(8)?zn%9:(route+bsN-1)%9):mission],hp=mission>=0?[58,68,92,102,108,118,126,138,158][mission]:60+bsN*17;boss=add({t:'bos',v,x:camX+VW+70,a:v==3?48:v?0:60,b:60,w:[34,26,60,42,54,52,54,64,54][v],h:[28,42,38,32,36,34,46,40,56][v],hp,mh:hp,ph:0,pt:2.2,en:1,s:0,ox:0,vy:0,bu:0,bt:0});
 for(const e of E)if(e!==boss&&COL[e.t]&&e.x>hero.x+40)e.dead=1;nx=max(nx,hero.x+VW);msg='WARNING! '+BN[v];msgT=2.2;fla=.4;shk=6;tone(110,55,.8,'sawtooth',.12);tone(98,49,.8,'square',.08,.4)}
function bossDown(e){if(mission>=0){finished=.85;hero.inv=2;for(const a of E)if(COL[a.t])a.dead=1}boss=null;EB.length=0;for(let i=0;i<6;i++)setTimeout(()=>{if(st=='play')boom(e.x+rnd()*40-20,ecy(e)+rnd()*30-15,14)},i*110);
 add({t:'pk',x:hero.x+150,a:30,k:PKS[pki++%3]});add({t:'etk',x:hero.x+200,a:30});hp=min(maxHP(),hp+1);nBs=hero.x/10+700;nPw=min(nPw,hero.x/10+160);
 msg='BOSS DOWN!';msgT=1.8;fla=.6;fz=.12;shk=10;tone(523,1046,.3,'square',.08);tone(659,1318,.3,'square',.08,.15);tone(784,1568,.5,'square',.08,.3)}
function hurtf(){const h=hero;if(h.inv>0)return;cmb=0;cmbT=0;shk=7;fz=.08;tone(400,90,.3,'sawtooth',.14);noi(.2,.2,2000);
 for(let i=0;i<8;i++)pt(h.x,hcy(),rnd()*200-100,rnd()*200-140,.4,4,'#ffe066',1,300);
 if(md=='mech'){arm--;h.inv=.9;if(arm<=0)endMode();return}
 hp--;h.inv=1.5;h.ht=.4;spd*=.6;h.cut=0;h.ds=0;if(md!='jet'){h.vy=-170*gd;h.gr=0;h.j=1}
 if(hp<=0){st='dead';clearInputs();syncPause();deadT=0;shk=10;fla=.6;tone(600,50,.9,'square',.15);
  for(let i=0;i<16;i++){const a=i*PI/4,v=i<8?55:110;pt(h.x,hcy(),cos(a)*v,sin(a)*v,1.6,3,0,3,0)}
  const tot=sc+fl(h.x/10);if(mission<0&&tot>best){best=tot;try{if(!DBG)localStorage.setItem('roborush_best',best)}catch(e){}}}}
function rel(){const h=hero,s=h.sw,v=s.L*s.w;h.vy=-v*sin(s.a)-70;h.bx=max(0,v*cos(s.a)-spd)+40;h.sw=null;h.gr=0;h.j=1;h.cut=0;h.flip=1;
 sc+=100;pop(h.x,h.y-34,'SWING +100','#7df9ff');tone(500,1200,.2,'triangle',.1)}
function jump(){const h=hero,d=h.j>0;h.vy=(d?-250:-290)*gd;h.j=d?h.j+1:1;h.gr=0;h.cut=1;h.sq=.7;h.ds=0;jb=0;
 if(d){h.flip=1;tone(520,1040,.14,'square',.06);for(let i=0;i<8;i++)pt(h.x,h.y-2*gd,cos(i*PI/4)*70,(sin(i*PI/4)*30+40)*gd,.3,4,i%2?'#7df9ff':'#fff',1,0)}
 else{tone(300,620,.12,'square',.06);for(let i=0;i<4;i++)pt(h.x-3+i*2,h.y-gd,rnd()*40-30,-rnd()*20*gd,.35,1,'#8a8fa8',2,0)}}
function dash(){const h=hero;if(st=='dead'||md=='train'||h.dcd>0||h.sw||(!h.gr&&h.ad&&md!='jet'))return;h.phase=.32;h.ds=.2;h.dcd=PK.dash>0||has(2)?.32:.5;if(!h.gr)h.ad=1;h.flip=0;h.inv=max(h.inv,.3);shk=max(shk,2);noi(.18,.2,2600);tone(180,700,.15,'sawtooth',.06);
 for(let i=0;i<6;i++)pt(h.x-6,hcy()+rnd()*14-7,-80-rnd()*90,rnd()*30-15,.25,4,'#7df9ff',1,0)}
function slash(){const h=hero;if(st=='dead'||h.scd>0||h.sw)return;h.sl=.16;h.scd=PK.sword>0?.24:.3;h.sn++;
 if(PK.sword>0){B.push({x:h.x+12,y:hcy(),dm:2,r:10,wave:1,id:h.sn,l:.4});tone(400,1400,.14,'triangle',.06)}tone(900,300,.1,'sawtooth',.07);noi(.08,.12,5000)}
function fire(){const h=hero;if(st=='dead'||h.sw||h.fire>0)return;
 if(chg>=CM&&!bl&&blastQueued){blastQueued=false;h.fire=.22;h.fcd=.4;tone(200,1600,.22,'sawtooth',.06);return}
 if(h.fcd>0||blastQueued)return;
 const mc=md=='mech';h.fcd=mc?.2:md=='jet'||has(1)?.08:.11;h.rc=1;B.push({x:h.x+(mc?24:12),y:hcy()+(mc?2:-gd),dm:mc?3:1,r:mc?9:2,big:mc,aim:!!boss});if(has(8)&&mission<0)B.push({x:h.x+7,y:hcy()-8,dm:1,r:2,aim:!!boss});if(PK.gun>0){const y=hcy()-gd;B.push({x:h.x+12,y,vy:-95,dm:1,r:2});B.push({x:h.x+12,y,vy:95,dm:1,r:2})}tone(mc?300:880,mc?80:220,.06,'square',.045)}
function pw(k){const h=hero;if(md)endMode();md=k;mdT=MD[k];mdK=0;h.inv=1.3;h.sw=null;h.ds=0;fla=.45;fz=.07;shk=6;msg=MN[k]+'!';msgT=1.4;EB=[];
 for(const e of E)if(COL[e.t]&&e.x>h.x-30){e.dead=1;pt(e.x,e.t=='las'?hcy():ecy(e),0,0,.3,2,0,8,0)}
 nx=max(nx,h.x+VW*.8);
 if(k=='jet'){h.gr=0;h.vy=-160;h.j=2;msg=kbd?'JET: UP/DOWN FLY':'JET: HOLD JUMP'}else if(k=='flip'){gd=-1;h.gr=0;h.j=1;h.vy=-60}else if(k=='train'){h.y=GY;h.gr=1;h.j=0;h.vy=0;h.ad=0}else arm=3;
 tone(330,1320,.4,'square',.08);tone(660,1980,.4,'triangle',.08,.1);noi(.4,.25,3000)}
function endMode(){const h=hero,k=md;md=0;mdK=0;h.inv=max(h.inv,1.5);fla=.3;h.gr=0;h.j=1;h.flip=1;h.ds=0;
 if(k=='flip'){gd=1;h.vy=80}else if(k=='mech'){boom(h.x,h.y-16,16);h.vy=-250}else{boom(h.x,h.y+4,12);h.vy=-140}
 for(const e of E)if(e.t=='las'||e.up||(k=='jet'&&COL[e.t])||(k=='train'&&e.t=='vat'&&e.x<hero.x+45))e.dead=1;
 nx=max(nx,h.x+VW*.7);nPw=mm()+220+rnd()*160;tone(880,220,.4,'square',.08)}

function upd(dt){
 if(st=='play'&&mission>=0){clock+=dt;if(finished>0){finished-=dt;if(finished<=0||clock>=30){finish(true);return}}else if(clock>=30){finish(false,true);return}else scriptStage()}
 t+=dt;if(fla>0)fla-=dt*3;if(fz>0){fz-=dt;return}
 const h=hero,m=h.x/10,ai=st=='title'||DBG&&DBG.p;
 const ts=st=='dead'?0:st=='title'?150:(165+85*clamp(m/2000,0,1)+min(60,m*.004))*(md=='train'?1.58:md=='jet'?1.2:md=='flip'?1.12:1);
 tsp=ts;spd+=(ts-spd)*min(1,dt*(st=='dead'?5:1.6));
 if(msgT>0)msgT-=dt;
 if(cmbT>0&&st=='play'){cmbT-=dt;if(cmbT<=0)cmb=0}if(st=='play'&&!paused)for(const k of PKS)if(PK[k]>0){PK[k]-=dt;if(PK[k]<=0)tone(600,200,.2,'square',.05)}
 lnT-=dt;if(lnT<0){lnT=6+rnd()*10;ltn=1;noi(1.2,.18,260)}if(ltn>0)ltn-=dt*2.5;
 for(const g of gh)g.l-=dt;compact(gh,liveParticle);
 cA+=((md=='flip'?1:0)-cA)*min(1,dt*7);h.gs+=(gd-h.gs)*min(1,dt*16);
 if(st=='dead')deadT+=dt;
 else{
  if(mission<0&&st=='play'&&route+fl(m/500)>zn){zn=route+fl(m/500);Z=ZP[zn%ZP.length];mkSky();ltn=1;fla=.7;msg='SECTOR '+(zn+1);msgT=1.6;sc+=250;noi(1.2,.25,260);tone(220,880,.5,'square',.07)}
  if(md){mdK=min(1,mdK+dt*4);mdT-=dt;if(mdT<=0)endMode()}
  if(mission<0&&st=='play'&&!md&&!boss&&m>nBs&&!E.some(e=>e.t=='pw'&&!e.dead))spawnBoss();
  if(st=='title')h.inv=1;
  if(ai&&st!='title'){fire();if(md=='jet')K.j=h.y>GY-70+sin(t*2)*26?1:0;
   for(const e of E){const dx=e.x-h.x,k=e.t;if(e.dead||!!e.up!=(gd<0))continue;
    if(EN[k]&&dx>0&&dx<56)dash();
    else if(CUT[k]&&dx>0&&dx<(k=='tnk'?44:30)&&abs(ecy(e)-hcy())<30)slash();
    else if(k=='vat'&&!md){if(h.gr&&dx>0&&dx<16)jb=.1;else if(!h.gr&&!h.sw&&dx<0&&dx>-e.w&&h.vy>90&&h.j<2)jb=.1}
    else if(k=='pw'&&e.k=='train'&&dx>0&&dx<24&&h.gr)jb=.1}}
  if(K.q&&chg<CM&&h.fire<=0&&!blastQueued){chg=min(CM,chg+dt*CM/(has(5)?.85:1.4));if(chg==CM)tone(880,1760,.2,'square',.07)}
  if(md=='jet'||K.s||blastQueued)fire();
  if(jb>0){jb-=dt;if(md!='jet'&&md!='train'){if(h.sw){if(h.sw.a>-.3){rel();jb=0}}else if(h.j<(md=='mech'?1:has(7)?3:2)){jump();if(releaseQueued&&!K.j)shortHop();releaseQueued=false}}}
  h.ph+=dt*(8+spd*.06);h.sq+=(0-h.sq)*min(1,dt*10);if(h.flip>0)h.flip-=dt*2.8;h.phase-=dt;h.inv-=dt;h.ht-=dt;if(h.rc>0)h.rc-=dt*7;h.dcd-=dt;h.scd-=dt;h.fcd-=dt;
  const dsh=h.ds>0;if(dsh){h.ds-=dt;cof+=280*dt;if(h.ds<=0)h.bx=70;pt(h.x-6,hcy()+rnd()*16-8,-60,0,.2,4,'#7df9ff',1,0)}
  cof*=Math.exp(-3.5*dt);
  if(h.sw){const s=h.sw;s.L+=(min(s.L,50)-s.L)*min(1,dt*8);
   s.w=Math.sqrt(max(1,s.w0*s.w0+2*(GR/s.L)*(cos(s.a)-s.c0)));s.a+=s.w*dt;
   h.x=s.e.x+sin(s.a)*s.L;h.y=GY-s.e.a+cos(s.a)*s.L+22;h.vy=0;
   if(rnd()<.5)pt(h.x-4,h.y-10,-30,0,.2,4,'#7df9ff',1,0);
   if(s.a>s.end)rel()}
  else{h.x+=(spd+h.bx+(dsh?330:0))*dt;h.bx*=Math.exp(-2.5*dt);
   if(md=='train'){h.y=GY;h.vy=0;h.gr=1;h.j=0;h.ad=0;h.inv=.25;if(rnd()<.3)pt(h.x-26,GY-23,-30,-35,.6,1,'#8a8fa8',3,0)}
   else if(md=='jet'){if(!dsh){const tg=K.j?-190:KT.has('ArrowDown')||KT.has('KeyS')?220:kbd&&!ai?0:170;h.vy+=(tg-h.vy)*min(1,dt*(tg==170?4:8));h.y+=h.vy*dt}h.gr=0;
    if(h.y<JT){h.y=JT;h.vy=max(0,h.vy)}if(h.y>GY-4){h.y=GY-4;h.vy=min(0,h.vy)}
    if(rnd()<.7)pt(h.x-22,h.y+3,-90-rnd()*60,rnd()*20-10,.3,4,'#ffe066',1,0)}
   else{if(dsh)h.vy=0;else{h.vy+=GR*gd*dt;h.y+=h.vy*dt}
    const f=gd>0?GY:CY;
    if((h.y-f)*gd>=0&&h.vy*gd>=0){if(!h.gr){h.sq=-.8;noi(.05,.08,800);if(md=='mech')shk=max(shk,4);for(let i=0;i<5;i++)pt(h.x-5+i*2,f-gd,(i-2)*18,-rnd()*14*gd,.35,1,'#8a8fa8',2,0)}h.y=f;h.vy=0;h.gr=1;h.j=0;h.ad=0}
    else if((f-h.y)*gd>1)h.gr=0}}
  if(h.gr&&rnd()<dt*16)pt(h.x-4,h.y-gd,-20-rnd()*20,(-8-rnd()*16)*gd,.3,1,'#8a8fa8',1,0);
  camX=h.x-HSX-cof;
  if(h.fire>0){h.fire-=dt;const a=rnd()*PI*2;pt(h.x+11+cos(a)*18,hcy()+sin(a)*18,spd-cos(a)*60,-sin(a)*60,.28,0,'#7df9ff',1,0);
   if(h.fire<=0){h.fire=0;bl={x:h.x+12,y:rd(hcy()-gd)};if(boss)boss.bh=0;chg=0;h.rc=1;shk=6;fz=.05;fla=.5;msg='MEGA BLAST!';msgT=.9;tone(1400,80,.5,'sawtooth',.16);noi(.5,.3,3000)}}
  if(bl){bl.x+=(spd+430)*dt;pt(bl.x-8,bl.y+rnd()*10-5,-40,rnd()*40-20,.3,4,'#7df9ff',1,0);
   for(const e of E)if(COL[e.t]&&!e.dead&&!(e.wt>0)&&abs(e.x-bl.x)<15)kill(e,40);else if(e.t=='bos'&&!e.dead&&!e.bh&&abs(e.x-bl.x)<22){e.bh=1;hit(e,has(6)?24:14);shk=8}if(bl.x>camX+VW+30)bl=null}
  if(h.sl>0){h.sl-=dt;const R=(md=='mech'?50:34)+(PK.sword>0||has(3)?14:0),cy=hcy();
   for(const e of E){const dx=e.x-h.x;if(e.dead||e.wt>0||!CUT[e.t]||e.sh==h.sn||dx<-8||dx>R+e.w/2)continue;const tp=etop(e);if(tp>cy+26||tp+e.h<cy-26)continue;
    e.sh=h.sn;hit(e,PK.sword>0||has(3)?5:3);if(e.dead){fz=.04;sc+=10}for(let i=0;i<5;i++)pt(e.x,ecy(e),rnd()*200-40,rnd()*200-100,.25,4,'#fff',1,0)}
   for(const b of EB)if(!b.dead&&b.x-h.x>-10&&b.x-h.x<R+6&&abs(b.y-cy)<28){b.dead=1;B.push({x:b.x,y:b.y,dm:3,r:5,big:1});sc+=20;pop(b.x,b.y-10,'DEFLECT','#7df9ff');tone(1500,2400,.08,'square',.07)}}
  while(mission<0&&nx<camX+VW+60)spawn();
  const hcY=hcy();
  for(const e of E){if(e.dead)continue;let dx=e.x-h.x;const k=e.t;if(e.fl>0)e.fl-=dt;
   if(k=='wheel'){e.s+=dt*(dx<105?18:6);e.x-=dt*(dx<105?95:10)}
   else if(k=='kite'){e.s+=dt;e.x-=dt*22;e.a=max(4,min(52,(dx-55)*.48))+sin(e.s*6)*3}
   else if(k=='prism'){e.s+=dt;e.a=2+sin(e.s*5)*2}
   else if(k=='wal')e.x-=30*dt;else if(k=='tnk')e.x-=16*dt;
   else if(k=='dro'){e.x-=14*dt;e.a=e.b+sin(t*3+e.s)*4}
   else if(k=='shd')e.a=e.b+sin(t*2.5+e.s)*3;
   else if(k=='hov'){e.x-=55*dt;e.a=max(4,e.b+sin(t*4+e.s)*14)}
   else if(k=='shl')e.x-=24*dt;
   else if(k=='jmp'){e.x-=35*dt;e.vy-=760*dt;e.a+=e.vy*dt;if(e.a<=0){e.a=0;e.vy=0;e.s-=dt;if(e.s<=0&&dx<170&&dx>-10){e.vy=300;e.s=.85;tone(200,420,.08,'square',.04)}}}
   else if(k=='bom'){e.lt-=dt;e.x+=(e.lt>0?spd*.9:spd+200)*dt;e.a=e.b+sin(t*2+e.s)*4;e.ft-=dt;
    if(e.ft<=0&&e.lt>0&&dx<VW*.6&&dx>-20){e.ft=.85;EB.push({x:e.x,y:ecy(e)+6,vx:spd*.9-20,vy:30,g:420,bm:1});tone(500,150,.15,'triangle',.05)}}
   else if(k=='bos'){const v=e.v,tx=camX+VW-(v==2?42:46)-e.ox;e.ox*=Math.exp(-1.1*dt);e.x+=spd*dt;e.x+=(tx-e.x)*min(1,dt*2);if(e.en&&abs(e.x-tx)<6)e.en=0;
    if(v>=5)specialBoss(e,dt);else if(v==1){e.vy-=760*dt;e.a+=e.vy*dt;if(e.a<=0){if(e.vy<-60){shk=max(shk,3);noi(.06,.12,500)}e.a=0;e.vy=0}}else if(!v)e.a=e.b+sin(t*1.7)*22;else if(v==3)e.a=31+30*sin(t*2.3);else if(v==4)e.a=e.s>0?max(0,36*sin(PI*e.s/.85)):0;
    if(v==4&&e.s>0){e.s-=dt;if(e.s<=0){shk=6;noi(.22,.22,230);for(let i=0;i<2;i++)EB.push({x:e.x-22+i*70,y:GY-5,vx:spd-145,vy:0,wv:1})}}
    if(e.hp<e.mh*.4&&rnd()<dt*12)pt(e.x+rnd()*20-10,ecy(e),-20,-30,.7,1,'#3a3444',3,0);
    if(e.bu>0&&(e.bt-=dt)<=0){e.bu--;e.bt=.13;const y=v==1?ecy(e):GY-13,a=v==1?Math.atan2(hcY-y,h.x-e.x):PI;EB.push({x:e.x-(v==1?26:38),y,vx:spd+cos(a)*(v==1?150:220),vy:sin(a)*150});tone(v==1?900:160,v==1?300:80,.06,'square',.05)}
    e.pt-=dt;
    if(v<5&&e.pt<=0&&!e.en){const p=e.ph++%4,y=ecy(e),lv=min(3,1+((bsN-1)/BN.length|0)),rg=e.hp<e.mh*.4?.75:1;
     if(v==3){
      if(p==0||p==2){for(let i=0;i<6;i++){const d=(e.x-h.x-16)/1.35;EB.push({x:e.x-16,y,vx:spd-d,vy:(GY-12-y)/1.35+(i-2.5)*24,ripple:i*PI/3})}tone(920,310,.45,'triangle',.14)}
      else if(p==1){mkE.kite(e.x,0);mkE.kite(e.x+78,0)}else{mkE.prism(e.x-20,0);e.ox=VW*.26}e.pt=2.3}
     else if(v==4){if(p==0||p==3){e.s=.85;e.ox=VW*.29;tone(180,560,.42,'square',.08)}
      else if(p==1){mkE.wheel(e.x-28,0);mkE.wheel(e.x+62,0)}
      else{for(let i=0;i<5;i++)EB.push({x:e.x-27,y:GY-24,vx:spd-132-i*12,vy:-110-i*15,g:215,skip:2});tone(280,800,.18,'triangle',.16)}e.pt=2.5}
     else if(v==1){if(p==0){e.vy=300;e.bu=2+lv;e.pt=1.7}
      else if(p==1){e.ox=VW*.3;EB.push({x:e.x-14,y:GY-5,vx:spd-210,vy:0,wv:1});e.pt=1.7;tone(180,700,.2,'sawtooth',.08)}
      else if(p==2){e.vy=400;for(let i=0;i<2+lv;i++)EB.push({x:e.x-10,y:y-10,vx:spd-(e.x-10-h.x)*(.7+i*.3)/1.25,vy:-190,g:330});e.pt=1.9;tone(300,900,.25,'triangle',.08)}
      else{mkE.jmp(e.x-20,0);if(lv>1)mkE.jmp(e.x+12,0);e.pt=2}}
     else if(v==2){if(p==0){for(let i=0;i<1+lv;i++){const vy=-150-i*50,T=(-vy+Math.sqrt(vy*vy+32760))/420;EB.push({x:e.x-30,y:GY-42,vx:spd-(e.x-30-h.x+(i%2?-12:8))/T,vy,g:420,bm:1})}e.pt=1.9;shk=max(shk,3);tone(140,50,.3,'sawtooth',.12);noi(.2,.2,700)}
      else if(p==1){e.bu=3+lv;e.pt=1.7}
      else if(p==2){mkE.wal(e.x-44,0);e.pt=1.9}
      else{EB.push({x:e.x-34,y:GY-5,vx:spd-200,vy:0,wv:1});add({t:'mis',x:0,a:30,w:12,h:6,hp:1,wt:.9});e.pt=2.2;shk=max(shk,4);tone(90,40,.4,'sawtooth',.12)}}
     else
     if(p==0){const a0=Math.atan2(hcY-y,h.x-e.x);for(let i=-2;i<=2;i++){const a=a0+i*.2;EB.push({x:e.x-14,y,vx:spd+cos(a)*125,vy:sin(a)*125})}e.pt=1.5;tone(260,120,.2,'square',.08)}
     else if(p==1){EB.push({x:e.x-10,y:GY-5,vx:spd-190-lv*15,vy:0,wv:1});if(lv>1)EB.push({x:e.x+60,y:GY-5,vx:spd-190,vy:0,wv:1});e.pt=1.5;tone(90,40,.4,'sawtooth',.12);shk=max(shk,4)}
     else if(p==2){mkE.hov(e.x+30,0);e.pt=1.9}
     else{for(let i=0;i<1+lv;i++)add({t:'mis',x:0,a:[9,30,9,30][i],w:12,h:6,hp:1,wt:.5+i*.5});e.pt=2.4}e.pt*=rg}}
   else if(k=='mis'){if(e.wt>0){e.wt-=dt;e.x=camX+VW+16;if(e.wt<=0)noi(.2,.15,1500)}else{e.x-=200*dt;if(rnd()<.5)pt(e.x+8,ecy(e),20,-10,.4,1,'#8a8fa8',1,0)}}
   else if(k=='gun'){e.lt-=dt;e.x+=(e.lt>0?spd*.82:spd+220)*dt;e.a=e.b+sin(t*2+e.s)*6;e.ft-=dt;
    if(e.ft<=0&&e.lt>0&&dx<VW*.72&&dx>40){e.ft=1.25;const y=ecy(e),d=Math.hypot(dx,hcY-y)||1;EB.push({x:e.x-9,y,vx:spd-dx/d*120,vy:(hcY-y)/d*120});tone(240,120,.12,'square',.07)}}
   dx=e.x-h.x;
   if(k=='gear'||k=='etk'||k=='pw'||k=='pk'){const dy=ecy(e)-hcY,d=Math.hypot(dx,dy)||1;const handle=k=='pw'&&e.k=='train';if(!handle&&d<(k=='pw'||k=='pk'?64:has(4)?68:34)){e.x-=dx/d*260*dt;e.a+=(e.up?-1:1)*dy/d*260*dt}
    if(handle?abs(dx)<15&&!h.gr&&abs(dy)<18:d<12){e.dead=1;for(let i=0;i<4;i++)pt(e.x,ecy(e),rnd()*80-20,rnd()*80-40,.25,4,'#fff',1,0);
     if(k=='gear'){if(st=='title')continue;sc+=10;if(chg<CM){chg=min(CM,chg+1);if(chg==CM)tone(880,1760,.2,'square',.07)}tone(1100+chg*40,0,.06,'square',.045)}
     else if(k=='pw')pw(e.k);
     else if(k=='pk'){PK[e.k]=PKD;msg=PKN[e.k]+'!';msgT=1.5;fla=.3;fz=.05;shk=4;tone(440,1760,.3,'square',.07);tone(660,2200,.3,'triangle',.07,.1)}
     else{hp=min(maxHP(),hp+1);pop(e.x,ecy(e)-10,'ENERGY','#ff8fa3');tone(660,0,.08);tone(990,0,.08,'square',.1,.08);tone(1320,0,.12,'square',.1,.16)}}}
   else if(k=='anc'){const dy=h.y-22-(GY-e.a);if(!e.u&&!h.sw&&!h.gr&&!md&&h.ds<=0&&dx>-4&&dx<72&&dy>4){const L=Math.hypot(dx,dy),a=Math.atan2(-dx,dy);
     h.sw={e,L,a,c0:cos(a),w0:max(spd/L,1.8)+1,w:0,end:clamp(-a,.5,.95)};e.u=1;h.flip=0;tone(900,1800,.08,'square',.06);
     for(let i=0;i<8;i++)pt(e.x,GY-e.a,rnd()*160-80,rnd()*120-20,.3,4,'#fff',1,300)}}
   else if(k=='vat'){if(!md&&h.gr&&gd>0&&dx<-3&&dx>-e.w+3&&h.inv<=0&&h.ds<=0){hurtf();if(st!='dead'){h.vy=-270;for(let i=0;i<8;i++)pt(h.x,GY,rnd()*80-40,-60-rnd()*80,.5,0,'#ff8a2b',2,300)}}
    if(rnd()<.25)pt(e.x+rnd()*e.w,GY,rnd()*10-5,-25-rnd()*30,.9,0,rnd()<.5?'#ffe066':'#ff8a2b',1,0)}
   else if(COL[k]&&!(e.wt>0)){const tp=etop(e),mc=md=='mech',hw=mc?10:4,hh=mc?36:22,y0=gd>0?h.y-hh:h.y,y1=y0+hh;
    if(md=='train'&&abs(e.x-h.x)<e.w/2+31)kill(e,PTS[k]);
    else if(!h.sw&&abs(e.x-h.x)<e.w/2+hw&&y1>tp&&y0<tp+e.h){
     if(h.ds>0||EN[k]&&h.phase>0){if(k=='las'){e.dead=1;h.dcd=h.ad=0}else if(k=='shl'||k=='prism'||PK.dash>0&&CUT[k]){kill(e,PTS[k]);pop(e.x,ecy(e)-26,'DASH BREAK','#bb69ff');h.dcd=h.ad=0;fz=.04}else if(k=='shd'){kill(e,80);pop(e.x,ecy(e)-26,'DASH BREAK','#bb69ff');h.ad=0;h.dcd=0;fz=.06;if(!h.gr){h.ds=0;h.vy=-250*gd;h.j=1;h.flip=1}}else if(mc&&CR[k])kill(e,PTS[k])}
     else if(h.inv>0){}
     else if(mc&&CR[k]){kill(e,PTS[k]);shk=max(shk,5)}
     else if(EN[k])hurtf();
     else if(!h.gr&&md!='jet'&&h.vy*gd>40&&(gd>0?h.y-tp:tp+e.h-h.y)<11){h.vy=-230*gd;h.j=1;h.cut=0;h.sq=.6;h.ad=0;if(k=='bar')tone(300,500,.1,'square',.06);else{hit(e,3);fz=.04}}
     else{hurtf();if(k!='bar'&&k!='tnk')kill(e,0)}}}
   if(st=='dead')return}
  compact(E,liveHazard);
  for(const b of B){if(b.aim&&boss)b.y+=(ecy(boss)-b.y)*min(1,dt*470/max(12,boss.x-b.x-boss.w/2));b.x+=(spd+(b.wave?300:470))*dt;b.y+=(b.vy||0)*dt;if(b.x>camX+VW+12||b.y<-10||b.y>GY+4||b.wave&&(b.l-=dt)<=0){b.dead=1;continue}
   if(b.wave){for(const e of E){if(e.dead||e.wt>0||!e.w||e.wv==b.id||!(CUT[e.t]||SH[e.t])||abs(e.x-b.x)>e.w/2+6)continue;const tp=etop(e);if(b.y<tp-b.r||b.y>tp+e.h+b.r)continue;e.wv=b.id;hit(e,e.t=='bos'?3:b.dm+1)}continue}
   for(const e of E){if(e.dead||e.wt>0||!e.w||abs(e.x-b.x)>e.w/2+4)continue;const k=e.t,tp=etop(e);if(b.y<tp-b.r||b.y>tp+e.h+b.r)continue;
    if(SH[k]||k=='shl'&&!e.gd){hit(e,b.dm);b.dead=1;break}
    if(RF[k]||k=='shl'){b.dead=1;e.fl=.08;tone(1800,0,.03,'square',.03);pt(b.x,b.y,-90,rnd()*120-60,.2,4,'#fff',1,0);break}}}
  compact(B,liveShot);
  for(const b of EB){if(b.dead)continue;if(b.ripple!=null){b.ripple+=dt*8;b.y+=cos(b.ripple)*68*dt}if(b.skip>0&&b.y>=GY-5&&b.vy>0){b.skip--;b.vy=-103;b.y=GY-5}if(b.g)b.vy+=b.g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
   if(!b.bm&&!b.wv&&h.phase>0&&abs(b.x-h.x)<13&&abs(b.y-hcy())<24){b.dead=1;h.ad=h.dcd=0;continue}
   if(b.bm&&b.y>=GY-3){b.dead=1;boom(b.x,GY-4,9);if(abs(b.x-h.x)<16&&h.y>GY-24&&gd>0&&h.ds<=0&&h.inv<=0){hurtf();if(st=='dead')return}continue}
   if(b.x<camX-10||b.y>GY||b.y<-10)b.dead=1;
   else if(abs(b.x-h.x)<7&&abs(b.y-hcy())<(md=='mech'?18:12)&&h.ds<=0&&h.inv<=0){b.dead=1;hurtf();if(st=='dead')return}}
  compact(EB,liveShot);
  mt-=dt;if(mt<=0){mt+=md?.1:.115;if(st=='play'){const s=ms++,b=[110,87.3,98,82.4][(s>>3)%4];
   tone(b*(s%4==3?2:1),0,.11,'square',.045);if(s%4==0)tone(130,40,.12,'sine',.22);if(s%4==2)noi(.04,.06,7000);
   if(s%2==0)tone(LEAD[(s>>1)%16]*(md?2:1),0,.12,'triangle',.06);if(md)noi(.1,.08,180)}}
 }
 for(const p of P){p.l-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.g&&p.y>GY-1&&p.vy>0){p.y=GY-1;p.vy*=-.4;p.vx*=.6}}
 compact(P,liveParticle);
 for(const p of T){p.l-=dt;p.y-=22*dt}compact(T,liveParticle);
 for(const r of rain){r.y+=dt*270;r.x-=dt*(60+spd*.4);if(r.y>GY){r.y=-rnd()*40;r.x=rnd()*(VW+80)}if(r.x<-4)r.x+=VW+60}
 let px=h.x-camX-3,py=hcy()-6*gd;scarf.forEach((p,i)=>{const tx=px-3,ty=py+sin(t*17-i*.9)*i*.35+max(0,1.5-spd/100);
  p.x+=(tx-p.x)*min(1,dt*30);p.y+=(ty-p.y)*min(1,dt*(20-i*2.2));px=p.x;py=p.y});
 shk*=Math.exp(-9*dt)}

function leg(g,x,y,a,k,c1,c2){const kx=x+sin(a)*4,ky=y+cos(a)*4,fx=kx+sin(a-k)*4,fy=ky+cos(a-k)*4;
 ln(g,x,y,kx,ky,3,c1);ln(g,kx,ky,fx,fy,3,c2);g.fillStyle=c2;g.fillRect(rd(fx)-2,rd(fy)-1,5,3);g.fillStyle=PL.d;g.fillRect(rd(fx)-2,rd(fy)+1,5,1)}
function drawJet(x,y,k){const f=fl(t*30)%2;c.save();c.translate(x,y);c.rotate(clamp(hero.vy/700,-.3,.3));c.scale(k,k);
 c.fillStyle=f?'#ffe066':'#ff8a2b';c.fillRect(-27-f*4,1,9+f*4,4);c.fillStyle='#fff';c.fillRect(-22,2,4,2);
 c.fillStyle=OL;c.fillRect(-19,-2,36,9);c.fillRect(17,0,6,5);c.fillRect(-20,-8,8,7);
 c.fillStyle='#aab3c5';c.fillRect(-18,-1,34,7);c.fillStyle='#e6ecf7';c.fillRect(-18,-1,34,2);c.fillStyle='#5a6072';c.fillRect(-18,4,34,2);
 c.fillStyle='#ff3b3b';c.fillRect(16,1,6,3);c.fillStyle='#2f6bff';c.fillRect(-10,3,15,3);c.fillRect(-19,-7,6,6);c.fillStyle='#8cc0ff';c.fillRect(-19,-7,6,1);
 c.fillStyle='#7df9ff';c.fillRect(7,0,6,2);c.restore()}
function drawMech(x,y,k,f){const h=hero,s=h.gr?sin(h.ph*.5):.5;c.save();c.translate(x,y);c.scale(k,k);
 if(!f){for(let i=0;i<2;i++){const a=(i?s:-s)*.7,hx=-5+i*10,kx=hx+sin(a)*7,fx=hx+sin(a)*11,fy=-3-max(0,i?s:-s)*3;
   ln(c,hx,-17,kx,-9,7,OL);ln(c,kx,-9,fx,fy,7,OL);ln(c,hx,-17,kx,-9,5,i?'#6f7d3c':'#3a4420');ln(c,kx,-9,fx,fy,5,i?'#a3b05e':'#6f7d3c');
   c.fillStyle=OL;c.fillRect(rd(fx)-5,rd(fy)-1,12,5);c.fillStyle='#5a6072';c.fillRect(rd(fx)-4,rd(fy),10,3)}
  c.fillStyle=OL;c.fillRect(-13,-35,27,21);c.fillStyle='#6f7d3c';c.fillRect(-12,-34,25,19);c.fillStyle='#a3b05e';c.fillRect(-12,-34,25,2);c.fillStyle='#0d1024';c.fillRect(-7,-32,15,14)}
 else{c.fillStyle=OL;c.fillRect(-13,-27,27,10);for(let i=0;i<5;i++){c.fillStyle=i%2?'#23232b':'#e8b321';c.fillRect(-12+i*5,-26,5,8)}
  const rx=-rd(h.rc*3);c.fillStyle=OL;c.fillRect(8+rx,-34,19,10);c.fillStyle='#7d8597';c.fillRect(9+rx,-33,17,8);c.fillStyle='#aeb7c9';c.fillRect(9+rx,-33,17,2);c.fillStyle=h.rc>.5?'#fff':'#0d1024';c.fillRect(24+rx,-31,2,4);
  c.fillStyle=OL;c.fillRect(-18,-34,7,13);c.fillStyle='#a3b05e';c.fillRect(-17,-33,5,11);c.fillStyle='#3a4420';c.fillRect(-17,-24,5,2);
  for(let i=0;i<arm;i++){c.fillStyle='#9bff8a';c.fillRect(-10+i*8,-18,6,1)}}
 c.restore()}
function drawTrain(x,y){const f=fl(t*16)%4;c.save();c.translate(x,y);
 c.fillStyle=OL;c.fillRect(-38,-19,60,19);c.fillRect(-26,-26,19,11);c.fillRect(12,-25,8,12);c.fillRect(22,-7,14,7);
 c.fillStyle='#a8432a';c.fillRect(-36,-17,57,11);c.fillRect(-24,-24,15,8);c.fillRect(14,-23,4,9);
 c.fillStyle='#d9703f';c.fillRect(-36,-17,57,2);c.fillRect(-29,-14,18,6);c.fillStyle='#ffd23f';c.fillRect(-22,-22,11,2);c.fillRect(19,-14,4,5);c.fillRect(-35,-7,55,2);
 c.fillStyle='#343949';c.fillRect(22,-5,12,4);for(let i=0;i<3;i++){const wx=-29+i*19;disc(c,wx,-3,5,OL);disc(c,wx,-3,3,'#7d8597');c.fillStyle='#ffd23f';c.fillRect(wx-2+f,-4,2,2)}c.restore()}
function drawHero(x,y){const h=hero,mc=md=='mech',ry=mc?rd(15*mdK):md=='train'?17:0;
 hb.setTransform(1,0,0,1,0,0);hb.globalCompositeOperation='source-over';hb.clearRect(0,0,48,48);hb.translate(24,40);pose(hb);hb.setTransform(1,0,0,1,0,0);
 if(h.ht>.25){hb.globalCompositeOperation='source-atop';hb.fillStyle='#fff';hb.fillRect(0,0,48,48)}
 h2.globalCompositeOperation='source-over';h2.clearRect(0,0,48,48);h2.drawImage(HB,0,0);h2.globalCompositeOperation='source-in';h2.fillStyle=OL;h2.fillRect(0,0,48,48);
 h3.globalCompositeOperation='source-over';h3.clearRect(0,0,48,48);h3.drawImage(HB,0,0);h3.globalCompositeOperation='source-in';h3.fillStyle=md?MC[md]:h.ds>0?'#bb69ff':'#7df9ff';h3.fillRect(0,0,48,48);
 let rot=0,py=0;if(h.sw){rot=-h.sw.a*.7;py=22}else if(h.flip>0){rot=(1-h.flip)*PI*2;py=13}else if(md=='jet')rot=clamp(h.vy/700,-.3,.3);else if(h.ht>0&&!h.gr){rot=-.5;py=13}
 if(!paused&&(h.flip>0||h.sw||h.bx>25||h.ds>0||md=='jet')&&t-gl>.035){gl=t;gh.push({x:h.x,y:h.y-ry*gd,r:rot,p:py,s:h.gs,l:.26})}
 for(const g of gh){c.save();c.globalAlpha=min(.6,g.l*2);c.translate(rd(g.x-camX),rd(g.y));c.scale(1,g.s||.01);c.translate(0,-g.p);c.rotate(g.r);c.drawImage(H3,-24,-40+g.p);c.restore()}
 if(md=='jet')drawJet(x,y,mdK);if(md=='train')drawTrain(x,y);if(mc)drawMech(x,y,mdK,0);
 c.save();if(h.inv>.35&&st=='play'&&fl(t*24)%2)c.globalAlpha=.4;
 c.translate(x,y-ry*gd);c.scale(1,h.gs||.01);c.translate(0,-py);c.rotate(rot);c.scale(1-h.sq*.18,1+h.sq*.25);c.translate(0,py);
 c.drawImage(H2,-25,-40);c.drawImage(H2,-23,-40);c.drawImage(H2,-24,-41);c.drawImage(H2,-24,-39);c.drawImage(HB,-24,-40);c.restore();
 if(mc)drawMech(x,y,mdK,1)}

function ceil(){const y=rd(CY-(1-cA)*(CY+16)),o=fl(camX);c.fillStyle='#12151f';c.fillRect(0,-20,VW,y+13);c.fillStyle='#454d60';c.fillRect(0,y-8,VW,7);
 c.fillStyle='#aeb7c9';c.fillRect(0,y-1,VW,1);c.fillStyle='#262b3a';c.fillRect(0,y-9,VW,1);
 for(let x=-(o%8+8)%8-8;x<VW;x+=8){c.fillStyle=fl(t*8)%2?'#ff8237':'#7a3fb0';c.fillRect(x,y-12,4,2)}
 for(let x=-(o%24+24)%24;x<VW;x+=24){c.fillStyle='#2a3040';c.fillRect(x,y-7,1,5)}}
function chain(x,y){for(let j=y%3;j<y;j+=3){c.fillStyle=(j/3|0)%2?'#343949':'#5a6072';c.fillRect(x,j,1,2)}}
function dE(e,x,y,k){if(k=='bos'&&e.v>=5){paintBoss(e,x,y);return}
 if(k=='vat'){const i0=max(0,-x)&~1,i1=min(e.w,VW-x);c.fillStyle='#1a0d0d';c.fillRect(x,GY,e.w,11);
  for(let i=i0;i<i1;i+=2){const hh=(sin(t*5+i*.35+e.x)+sin(t*3.1+i*.9))|0;c.fillStyle='#ff8a2b';c.fillRect(x+i,GY+2-hh,2,9+hh);c.fillStyle='#ffe066';c.fillRect(x+i,GY+2-hh,2,1)}
  c.fillStyle='#b83a1e';c.fillRect(x,GY+8,e.w,3);c.fillStyle=OL;c.fillRect(x-4,GY-2,5,13);c.fillRect(x+e.w-1,GY-2,5,13);
  c.fillStyle='#e8b321';c.fillRect(x-3,GY-1,3,11);c.fillRect(x+e.w,GY-1,3,11);
  for(let i=0;i<6;i++){c.globalAlpha=.22-i*.035;c.fillStyle='#ff8a2b';c.fillRect(x,GY-5-i*5,e.w,5)}c.globalAlpha=1;
  if(hero.x<e.x&&e.x-hero.x<190&&fl(t*6)%2)txt(e.dv?'JUMP+DASH':'JUMP!',x-(e.dv?40:24),GY-42,'#9bff8a')}
 else if(k=='anc'){chain(x,y-8);c.fillStyle=OL;c.fillRect(x-5,y-9,11,9);c.fillStyle='#e8b321';c.fillRect(x-4,y-8,9,3);c.fillStyle='#7d8597';c.fillRect(x-4,y-5,9,4);
  c.fillStyle=e.u?'#343949':fl(t*6)%2?'#9bff8a':'#2f8f4a';c.fillRect(x-1,y-4,3,2);
  c.fillStyle=OL;c.fillRect(x-3,y,7,7);c.fillStyle='#e6ecf7';c.fillRect(x-2,y,5,6);c.fillStyle='#2b1a33';c.fillRect(x-1,y+1,3,4)}
 else if(k=='wheel'){
  disc(c,x,y-8,8,OL);disc(c,x,y-8,7,'#52576b');disc(c,x,y-8,5,'#ed5625');disc(c,x,y-8,3,OL);fr('#ffec7d',x-2,y-9,4,2);
  for(let j=0;j<6;j++){const a=e.s+j*PI/3;fr(e.x-hero.x<105?'#ff5322':'#ffbf42',x-1+rd(cos(a)*7),y-9+rd(sin(a)*7),3,3)}}
 else if(k=='kite'){
  for(const d of [-1,1]){const dy=rd(4*sin(e.s*14));ln(c,x,y-5,x+10*d,y-9+dy,5,OL);ln(c,x,y-5,x+10*d,y-9+dy,3,'#48dbba');ln(c,x,y-6,x+10*d,y-10+dy,1,'#e9fff1')}
  disc(c,x,y-6,6,OL);disc(c,x,y-6,5,'#209389');fr(OL,x-5,y-8,9,4);fr('#ff6132',x-4,y-7,6,2);fr('#ffdf6d',x-6,y-4,3,2)}
 else if(k=='prism'){
  for(let j=-12;j<=12;j++){const w=10-fl(abs(j)*.7);fr(OL,x-w,y-12+j,2*w+1,1);fr(j<-6?'#edc4ff':j>5?'#792acd':'#b25bff',x-w+2,y-12+j,2*w-3,1)}
  fr(OL,x-6,y-16,13,9);arrows(x,y-12)}
 else if(k=='brl')c.drawImage(BRL,x-6,GY-13);
 else if(k=='bar'){c.drawImage(BAR,x-7,GY-47);c.fillStyle=OL;c.fillRect(x-2,GY-51,5,4);c.fillStyle=fl(t*5)%2?'#ff3b3b':'#6a1a1a';c.fillRect(x-1,GY-50,3,3)}
 else if(k=='wal'){const f=fl(t*9+e.s)%2;for(let i=0;i<2;i++){const lx=x-5+i*8,l=i==f?2:0;c.fillStyle=OL;c.fillRect(lx-2,GY-6-l,7,6);c.fillStyle='#7d8597';c.fillRect(lx,GY-5-l,2,3);c.fillStyle='#454d60';c.fillRect(lx-1,GY-2-l,5,2)}
  c.drawImage(WAL,x-8,GY-15+f);if(fl(t*4+e.s)%4==0){c.fillStyle='#fff';c.fillRect(x-4,GY-10+f,2,1)}}
 else if(k=='tnk'){const f=fl(t*6+e.s)%2;for(let i=0;i<2;i++){const lx=x-9+i*14,l=i==f?3:0;c.fillStyle=OL;c.fillRect(lx-4,GY-9-l,11,9);c.fillStyle='#7d8597';c.fillRect(lx-2,GY-8-l,5,5);c.fillStyle='#454d60';c.fillRect(lx-3,GY-3-l,9,3)}
  c.drawImage(WAL,x-16,GY-30+f,32,22);c.fillStyle=OL;c.fillRect(x-20,GY-21+f,9,5);c.fillStyle=fl(t*10)%2?'#ff3b3b':'#ffd23f';c.fillRect(x-19,GY-20+f,7,3)}
 else if(k=='dro'){c.globalAlpha=.09;c.fillStyle='#ff3b3b';c.beginPath();c.moveTo(x-1,y);c.lineTo(x+2,y);c.lineTo(x-4,GY);c.lineTo(x-22,GY);c.fill();c.globalAlpha=1;
  const rw=fl(t*30)%2?7:3;c.fillStyle=OL;c.fillRect(x,y-11,1,2);c.fillStyle='#e6ecf7';c.fillRect(x-rw,y-11,rw*2+1,1);c.drawImage(DRO,x-7,y-9);
  c.fillStyle=fl(t*20)%2?'#ffe066':'#ff8a2b';c.fillRect(x-3,y,1,2);c.fillRect(x+2,y,1,2)}
 else if(k=='gun'){const rw=fl(t*30)%2?12:5;c.fillStyle='#e6ecf7';c.fillRect(x-rw,y-12,rw*2+1,1);c.drawImage(GUN,x-11,y-11);
  c.fillStyle=fl(t*20)%2?'#ffe066':'#ff8a2b';c.fillRect(x+10,y-5,2+(fl(t*20)%2),2);if(e.ft<.35)disc(c,x-11,y-4,2,fl(t*30)%2?'#fff':'#ff9134')}
 else if(k=='mis'){if(e.wt>0){if(fl(t*14)%2){c.fillStyle=OL;c.fillRect(VW-11,y-10,7,13);c.fillStyle='#ff3b3b';c.fillRect(VW-9,y-9,3,7);c.fillRect(VW-9,y,3,2)}c.globalAlpha=.2;c.fillStyle='#ff3b3b';c.fillRect(0,y-3,VW,1);c.globalAlpha=1}
  else{c.fillStyle=OL;c.fillRect(x-7,y-7,14,8);c.fillStyle='#e6ecf7';c.fillRect(x-4,y-6,9,6);c.fillStyle='#ff3b3b';c.fillRect(x-6,y-5,2,4);c.fillRect(x-4,y-6,2,6);c.fillStyle='#5a6072';c.fillRect(x+3,y-6,2,6);
   c.fillStyle=fl(t*30)%2?'#ffe066':'#ff8a2b';c.fillRect(x+6,y-5,3+(fl(t*30)%2)*3,4)}}
 else if(k=='las'){const y0=y-e.h,f=fl(t*30)%2;c.globalAlpha=.22;c.fillStyle='#bb69ff';c.fillRect(x-4,y0,9,e.h);c.globalAlpha=1;c.fillStyle=f?'#bb69ff':'#e6beff';c.fillRect(x-1,y0,3,e.h);c.fillStyle='#fff';c.fillRect(x,y0,1,e.h);
  for(const yy of[y0,y]){c.fillStyle=OL;c.fillRect(x-5,yy-3,11,6);c.fillStyle='#7d8597';c.fillRect(x-4,yy-2,9,4);c.fillStyle='#bb69ff';c.fillRect(x-1,yy-1,3,2)}}
 else if(k=='shd'){const f=fl(t*14)%2,cy=y-7;c.globalAlpha=.18;disc(c,x,cy,11,'#bb69ff');c.globalAlpha=1;disc(c,x,cy,8,OL);disc(c,x,cy,7,f?'#bb69ff':'#e6beff');disc(c,x,cy,5,'#2a1038');
  c.fillStyle='#fff';c.fillRect(x-3,cy-1,6,2);c.fillStyle='#ff3b3b';c.fillRect(x-3+fl(t*4+e.s)%3*2,cy-1,2,2)}
 else if(k=='gear'){const w=abs(cos(t*5+e.x*.05))*4|0;c.fillStyle=OL;c.fillRect(x-w-1,y-5,w*2+3,10);c.fillStyle='#7df9ff';c.fillRect(x-w,y-4,w*2+1,8);
  c.fillStyle='#fff';c.fillRect(x-w,y-4,1,8);if(w>1){c.fillStyle='#1f8fa8';c.fillRect(x-1,y-2,3,4);c.fillStyle='#fff';c.fillRect(x,y-1,1,2)}}
 else if(k=='hov'){const f=fl(t*30+e.s*9)%2;c.fillStyle=OL;c.fillRect(x-6,y-8,12,7);c.fillRect(x-8,y-10-f,5,3);c.fillRect(x+3,y-10-f,5,3);
  c.fillStyle='#ff8a2b';c.fillRect(x-5,y-7,10,5);c.fillStyle='#ffd23f';c.fillRect(x-5,y-7,10,1);c.fillStyle='#e6ecf7';c.fillRect(x-7,y-9-f,3,1);c.fillRect(x+4,y-9-f,3,1);
  c.fillStyle=OL;c.fillRect(x-4,y-5,3,2);c.fillStyle=fl(t*12)%2?'#ff3b3b':'#fff';c.fillRect(x-4,y-5,2,1);c.fillStyle='#5a6072';c.fillRect(x+1,y-2,2,2)}
 else if(k=='jmp'){const sq=e.a<=0&&e.s<.2?2:0,ex=e.vy>0?3:0;c.fillStyle=OL;c.fillRect(x-7,y-12+sq,14,10-sq);c.fillStyle='#9bff8a';c.fillRect(x-6,y-11+sq,12,8-sq);c.fillStyle='#e6ffe0';c.fillRect(x-6,y-11+sq,12,1);
  c.fillStyle=OL;c.fillRect(x-4,y-9+sq,8,3);c.fillStyle='#ff3b3b';c.fillRect(x-4,y-8+sq,3,1);c.fillRect(x+1,y-8+sq,3,1);
  for(let i=0;i<3+ex;i++){c.fillStyle=i%2?'#aab3c5':'#5a6072';c.fillRect(x-3,y-3+sq+i,6,1)}c.fillStyle=OL;c.fillRect(x-5,y-1+ex,10,2)}
 else if(k=='shl'){const f=fl(t*8+e.s)%2;for(let i=0;i<2;i++){const lx=x-4+i*6,l=i==f?2:0;c.fillStyle=OL;c.fillRect(lx-1,y-5-l,4,5);c.fillStyle='#7d8597';c.fillRect(lx,y-4-l,2,4)}
  c.fillStyle=OL;c.fillRect(x-5,y-19,11,15);c.fillStyle='#454d60';c.fillRect(x-4,y-18,9,13);c.fillStyle='#aab3c5';c.fillRect(x-4,y-18,9,1);c.fillStyle='#ffd23f';c.fillRect(x-1,y-15,4,2);
  c.globalAlpha=.25+.15*sin(t*12);c.fillStyle='#bb69ff';c.fillRect(x-11,y-22,4,22);c.globalAlpha=1;c.fillStyle=OL;c.fillRect(x-9,y-21,4,20);c.fillStyle=f?'#bb69ff':'#e6beff';c.fillRect(x-8,y-20,2,18);c.fillStyle='#fff';c.fillRect(x-8,y-20,1,18)}
 else if(k=='bom'){const rw=fl(t*30)%2?13:6;c.fillStyle='#e6ecf7';c.fillRect(x-rw,y-12,rw*2+1,1);c.fillStyle=OL;c.fillRect(x,y-12,1,2);
  c.fillStyle=OL;c.fillRect(x-11,y-10,22,10);c.fillStyle='#a8432a';c.fillRect(x-10,y-9,20,8);c.fillStyle='#d9703f';c.fillRect(x-10,y-9,20,2);c.fillStyle='#ffd23f';c.fillRect(x-10,y-4,20,1);
  c.fillStyle=OL;c.fillRect(x-7,y-7,5,3);c.fillStyle='#7df9ff';c.fillRect(x-6,y-7,3,2);c.fillStyle=OL;c.fillRect(x-3,y,7,3);c.fillStyle=e.ft<.25&&fl(t*30)%2?'#fff':'#343949';c.fillRect(x-2,y,5,2)}
 else if(k=='bos'&&e.v==3){
  const cy=y-16,span=20+rd(6*sin(t*10));glow(x,cy,37,'#ffbf21',.42);
  for(const d of [-1,1]){
   const end=x+span*d;ln(c,x,cy,end,cy-18,16,OL);ln(c,x,cy,end,cy-18,13,'#f06622');ln(c,x,cy-3,end,cy-21,6,'#ffce3c');
   ln(c,x,cy,end,cy+10,13,OL);ln(c,x,cy,end,cy+10,10,'#e34935');ln(c,x,cy,end,cy+10,4,'#ffb82f');
   disc(c,end,cy-16,6,OL);disc(c,end,cy-16,4,'#5debff');disc(c,end,cy-16,2,'#fff');disc(c,end,cy+10,3,OL);disc(c,end,cy+10,1,'#fff');
   ln(c,x,cy-7,x+d*9,cy-23,2,OL);disc(c,x+d*9,cy-23,2,'#fff282')}
  disc(c,x,cy+4,10,OL);for(let j=0;j<3;j++)fr('#ffa426',x-5,cy+j*5,11,3);disc(c,x,cy-5,10,OL);disc(c,x,cy-5,8,'#ffe767');fr(OL,x-9,cy-9,19,8);for(const d of [-5,2])fr(e.pt<.4?'#fff':'#ff4d27',x+d,cy-7,4,4)}
 else if(k=='bos'&&e.v==4){
  for(const d of [-1,1]){
   for(let j=0;j<3;j++){const a=x+d*(10+j*5),b=y-2-rd(2*sin(t*14+j));ln(c,x,y-19,a,b,6,OL);ln(c,x,y-19,a,b,3,'#e54930')}
   const a=x+d*27,b=y-23+rd(3*sin(t*5));ln(c,x,y-12,a,b,9,OL);ln(c,x,y-12,a,b,6,'#b73b2a');disc(c,a,b,11,OL);disc(c,a,b,9,'#ff5937');fr('#ffab6a',a-5,b-7,10,3);fr(OL,a-2,b-11,5,e.pt<.5?3:10);fr('#a52921',a-5,b+5,10,3)}
  box(x-18,y-29,37,20,'#cb3828','#ffb264','#852128');fr('#ff6740',x-15,y-31,31,16);fr(OL,x-10,y-20,21,7);for(let j=-8;j<10;j+=5)fr('#fff',x+j,y-19,3,4);
  for(const d of [-9,9]){disc(c,x+d,y-30,7,OL);disc(c,x+d,y-30,5,'#fff6bf');disc(c,x+d-2,y-30,3,OL);fr('#fff',x+d-3,y-32,2,2)}
  fr('#ffce29',x-6,y-41,13,6);for(let j=-6;j<7;j+=5)fr('#fff184',x+j,y-44,3,5);fr('#ff4637',x-1,y-40,3,3)}
 else if(k=='bos'&&e.v==1){const f=fl(t*30)%2,l=e.a>1?4:0,hurt=e.hp/e.mh<.4,A='#cc4428',L='#ffac63',D='#802222',W='#e6ecf7',ch=e.pt<.35||e.bu>0,ey=hurt&&f?'#fff':'#ff3b3b';
  c.globalAlpha=.22;disc(c,x,y-22,27,hurt?'#ff3b3b':'#ff8237');c.globalAlpha=1;c.save();c.translate(x,y);
  if(l){fr(f?'#ffe066':'#7df9ff',-8,-5,4,5+f*4);fr(f?'#ffe066':'#7df9ff',5,-5,4,5+f*4)}
  fr(OL,-11,-14,10,14-l);fr(OL,2,-14,10,14-l);fr(D,-10,-13,7,9-l);fr(A,3,-13,7,9-l);fr(W,-10,-5-l,8,4);fr(W,3,-5-l,8,4);fr('#7d8597',-10,-2-l,8,1);fr('#7d8597',3,-2-l,8,1);
  fr(OL,-12,-30,24,17);fr(A,-11,-29,22,15);fr(L,-11,-29,22,2);fr(D,-11,-17,22,3);fr(D,7,-27,4,10);
  fr(OL,-5,-26,9,8);fr(ch&&f?'#fff':'#ffd23f',-4,-25,7,6);fr('#fff',-4,-25,2,2);
  fr(OL,-17,-34,10,10);fr(W,-16,-33,8,8);fr('#aab3c5',-16,-27,8,2);fr(OL,8,-34,10,10);fr('#aab3c5',9,-33,8,8);fr(W,9,-33,8,2);
  fr(OL,-28,-26,14,9);fr(L,-27,-25,12,7);fr(D,-27,-20,12,2);fr(ch?(f?'#fff':'#7df9ff'):'#0d1024',-28,-24,2,5);
  fr(OL,-8,-44,16,15);fr(A,-7,-43,14,13);fr(L,-7,-43,14,2);fr(OL,-8,-38,12,5);fr(ey,-7,-37,4,3);fr(ey,-2,-37,4,3);fr('#fff',-7,-37,1,1);fr('#fff',-2,-37,1,1);
  fr(OL,-2,-50,5,7);fr('#ffd23f',-1,-49,3,6);fr('#ffd23f',-10,-46,2,5);fr('#ffd23f',8,-46,2,5);c.restore()}
 else if(k=='bos'&&e.v==2){const f=fl(t*30)%2,hurt=e.hp/e.mh<.4,G='#6f7d3c',GL='#a3b05e',GD='#3a4420',o=fl(t*40)%8,ey=hurt&&f?'#fff':'#ff3b3b';
  c.globalAlpha=.2;disc(c,x,y-20,36,hurt?'#ff3b3b':'#ff8a2b');c.globalAlpha=1;c.save();c.translate(x,y);
  ln(c,-12,-33,-30,-43,7,OL);ln(c,-12,-33,-30,-43,5,'#7d8597');ln(c,-13,-35,-30,-45,1,'#aeb7c9');fr(OL,-35,-48,9,9);fr('#454d60',-34,-47,7,7);fr('#0d1024',-35,-45,2,3);if(e.pt<.35&&e.ph%4==0)disc(c,-33,-44,3,f?'#fff':'#ff8a2b');
  fr(OL,-31,-26,61,15);fr(G,-30,-25,59,13);fr(GL,-30,-25,59,2);fr(GD,-30,-15,59,3);for(let i=0;i<5;i++)fr(i%2?'#23232b':'#e8b321',8+i*4,-21,4,4);fr('#ffd23f',-26,-21,3,3);fr('#ffd23f',-20,-21,3,3);
  fr(OL,-15,-39,32,16);fr(G,-14,-38,30,14);fr(GL,-14,-38,30,2);fr(GD,-14,-27,30,3);fr(OL,-11,-35,10,7);fr(ey,-10,-34,8,5);fr('#fff',-9,-33,2,2);
  fr(OL,3,-43,11,5);fr(GD,4,-42,9,3);fr(OL,15,-49,1,10);fr(f?'#ff3b3b':'#6a1a1a',14,-51,3,3);
  fr(OL,-38,-19,9,7);fr('#7d8597',-37,-18,7,5);fr('#0d1024',-38,-17,2,3);if(e.bu>0&&f)fr('#ffe066',-43,-18,5,5);
  fr(OL,-33,-12,66,12);fr('#262b3a',-32,-11,64,10);for(let i=0;i<8;i++){fr('#5a6072',-32+i*8+o,-11,2,2);fr('#5a6072',-32+i*8+o,-3,2,2)}fr(OL,32,-12,1,12);
  for(let i=0;i<6;i++){disc(c,-26+i*10,-6,3,'#7d8597');disc(c,-26+i*10,-6,1,'#262b3a')}c.restore()}
 else if(k=='bos'){const f=fl(t*30)%2,cy=y-14,hurt=e.hp/e.mh<.4;c.globalAlpha=.25;disc(c,x,cy,24,hurt?'#ff3b3b':'#ff8a2b');c.globalAlpha=1;
  c.fillStyle='#e6ecf7';c.fillRect(x-14-f*6,y-31,29+f*12,1);c.fillStyle=OL;c.fillRect(x,y-31,1,4);
  c.fillStyle=OL;c.fillRect(x-18,y-27,36,26);c.fillRect(x-22,y-18,6,12);c.fillRect(x+16,y-20,8,16);
  c.fillStyle='#454d60';c.fillRect(x-17,y-26,34,24);c.fillStyle='#7d8597';c.fillRect(x-17,y-26,34,3);c.fillStyle='#262b3a';c.fillRect(x-17,y-6,34,4);
  c.fillStyle='#a8432a';c.fillRect(x+17,y-19,6,14);c.fillStyle='#ffd23f';for(let i=0;i<4;i++)c.fillRect(x-15+i*8,y-5,4,2);
  c.fillStyle=OL;c.fillRect(x-13,y-21,20,9);c.fillStyle=hurt&&f?'#fff':'#ff3b3b';c.fillRect(x-12,y-20,7,6);c.fillRect(x-2,y-20,7,6);c.fillStyle='#fff';c.fillRect(x-10,y-19,2,2);c.fillRect(x,y-19,2,2);
  c.fillStyle=OL;c.fillRect(x-25,y-14,6,5);c.fillStyle=e.pt<.35?(f?'#fff':'#ff9134'):'#343949';c.fillRect(x-24,y-13,4,3);
  c.fillStyle=f?'#ffe066':'#ff8a2b';c.fillRect(x-8,y,4,3+f*3);c.fillRect(x+4,y,4,3+f*3)}
 else if(k=='pk'){const b=y+rd(sin(t*5)*2),col=PKC[e.k];c.globalAlpha=.25+.1*sin(t*9);disc(c,x,b,13,col);c.globalAlpha=1;disc(c,x,b,9,OL);disc(c,x,b,8,col);disc(c,x,b,5,'#0d1024');
  if(e.k=='dash'){c.fillStyle=col;c.fillRect(x-3,b-1,5,2);c.fillRect(x+1,b-3,1,6);c.fillRect(x+2,b-2,1,4)}else if(e.k=='sword'){c.fillStyle='#fff';c.fillRect(x-3,b+2,1,1);c.fillRect(x-2,b+1,1,1);c.fillRect(x-1,b,1,1);c.fillRect(x,b-1,1,1);c.fillRect(x+1,b-2,1,1);c.fillRect(x+2,b-3,1,1);c.fillStyle=col;c.fillRect(x-3,b-1,3,1)}
  else{c.fillStyle=col;c.fillRect(x-3,b,6,1);c.fillRect(x-2,b-3,1,1);c.fillRect(x-2,b+3,1,1);c.fillRect(x,b-2,1,1);c.fillRect(x,b+2,1,1)}
  if(fl(t*5)%2)txt(PKN[e.k],x,b-17,col,5)}
 else if(k=='etk'){const b=y+rd(sin(t*5)*2);c.fillStyle=OL;c.fillRect(x-5,b-5,10,10);c.fillStyle='#ff5d73';c.fillRect(x-4,b-4,8,8);c.fillStyle='#fff';c.fillRect(x-1,b-3,2,6);c.fillRect(x-3,b-1,6,2)}
 else if(k=='pw'&&e.k=='train'){c.fillStyle=OL;c.fillRect(x-11,y-7,22,12);c.fillStyle='#a8432a';c.fillRect(x-10,y-6,20,10);c.fillStyle='#ffb347';c.fillRect(x-8,y-5,16,2);txt('TRAIN',x,y-1,'#fff',5);txt('JUMP',x,y-14,'#ffd23f',6)}
 else if(k=='pw'){const b=y+rd(sin(t*5)*2),col=MC[e.k];c.globalAlpha=.22+.1*sin(t*9);disc(c,x,b,14,col);c.globalAlpha=1;c.fillStyle=OL;c.fillRect(x-9,b-9,18,18);c.fillStyle=col;c.fillRect(x-8,b-8,16,16);
  c.fillStyle='#fff';c.fillRect(x-8,b-8,16,2);c.fillStyle=OL;c.fillRect(x-5,b-4,10,10);txt(e.k[0].toUpperCase(),x+1,b+2,'#fff');if(fl(t*5)%2)txt(e.k.toUpperCase(),x,b-17,col)}}
function arrows(x,y){for(const d of [-3,2])for(let i=-2;i<=2;i++)fr('#fff',x+d-abs(i)+1,y+i,2,1)}
function drawE(e){const x=rd(e.x-camX),k=e.t;if(x+(e.w||0)<-40||x>VW+40)return;
 if(e.up){c.save();c.translate(0,CY+GY);c.scale(1,-1)}
 dE(e,x,rd(GY-e.a),k);
 if(EN[k]&&k!='prism'){const y=rd(GY-e.a-(k=='las'?min(29,e.h/2):e.h/2));fr('#612198',x-6,y-4,13,9);arrows(x,y)}
 if(e.fl>0&&k!='las'){c.globalAlpha=.65;c.fillStyle='#fff';c.fillRect(x-e.w/2,GY-e.a-e.h,e.w,e.h);c.globalAlpha=1}
 if(e.mh&&e.hp<e.mh){c.fillStyle=OL;c.fillRect(x-7,GY-e.a-e.h-6,14,3);c.fillStyle='#ff3b3b';c.fillRect(x-6,GY-e.a-e.h-5,12*e.hp/e.mh|0,1)}
 if(e.up)c.restore();
 else if(st=='play'&&hero.x<7000&&HN[k]&&!md&&x>HSX&&x<HSX+190&&fl(t*6)%2)txt(HN[k],x,k=='las'?GY-58:GY-e.a-e.h-10,EN[k]?'#bb69ff':'#ffd23f')}

ZP.splice(1,0,{coast:true,C:['#071942','#0e3268','#11548a','#167cac','#20a9cc','#57cada','#97e2d8','#ffe9b0','#ffa57c','#ec7e68'],F:'#498caa',M:'#175479',N:'#0d2c49',s:'#fff8cb',g:'#6bffff'});
const SECTORS=RD.worlds.map(w=>w[0].toUpperCase());
for(const [sky,base,F,M,N,g] of [['#160d35','#fe95da','#834283','#44285f','#150e31','#db8aff'],['#1e0714','#ffe452','#b33b23','#642030','#210e21','#ff9531'],['#041638','#3ef6dc','#17699d','#0e335e','#071530','#45fffa'],['#100621','#ff406f','#702053','#361339','#120b26','#ff4162']]){
 const C=Array.from({length:10},(_,i)=>'#'+[1,3,5].map(k=>rd(lerp(parseInt(sky.slice(k,k+2),16),parseInt(base.slice(k,k+2),16),i/9)).toString(16).padStart(2,'0')).join(''));ZP.push({C,F,M,N,s:'#fffbd7',g})}
function finish(win,timeout=false){pb.hidden=true;clearInputs();paused=true;syncAudio();RD.result(win,fl(sc+hero.x/10),best,timeout)}
function landmarks(){const sector=zn%9,glow=Z.g,shadow=Z.N,mid=Z.M;
 if(sector===1)return;
 c.save();c.globalAlpha=.74;
 for(let i=0;i<VW+180;i+=152){const x=i-fl(camX*.29%152),y=GY-12;
 if(sector===3){fr(shadow,x,y-85,6,100);fr(mid,x-7,y-84,19,4);fr(shadow,x-7,y-82,3,37);fr(shadow,x+9,y-82,3,37);fr(shadow,x-69,y-87,156,3);for(let j=0;j<4;j++)fr(glow,x-5,y-78+j*8,2,2)}
 if(sector===4){for(let j=0;j<4;j++){const h=29+fl(18*sin(i+2*j));for(let k=0;k<h;k+=2){const w=fl(8*(1-k/h));fr(mid,x+j*10-w,y-k,w*2,2);fr(glow,x+j*10-w,y-k,1,2)}}}
 if(sector===5){const a=y-65+rd(7*sin(t+x*.013));fr(shadow,x-16,a,32,8);fr(mid,x-11,a+8,22,3);fr(glow,x-6,a+11,12,2);for(let j=0;j<3;j++)fr(mid,x-9+j*7,a-10,4,10)}
 if(sector===6||sector===2){fr(shadow,x-4,y-70,8,85);fr(mid,x-6,y-71,12,7);for(let j=0;j<13;j++){const q=(j*11+fl(t*27))%39;fr(glow,x+rd(sin(j+q*.1)*q*.27),y-71-q,2,2)}}
 if(sector===7){fr(shadow,x-3,y-80,6,94);disc(c,x,y-79,7,mid);disc(c,x,y-79,3,glow);for(let j=0;j<14;j++)ln(c,x+j*11,y-79+rd(sin(j+t*8)*4),x+j*11+11,y-79+rd(sin(j+1+t*8)*4),1,glow)}
 if(sector===8){for(let j=-1;j<=1;j++){const a=x+j*15,b=y-95+abs(j)*20;fr(shadow,a-6,b,12,114);fr(mid,a-3,b-8,6,8);fr(glow,a-1,b-18,2,18);for(let l=0;l<6;l++)fr(glow,a-2,b+6+l*8,4,2)}}
 }c.restore()}
function scriptStage(){
 const events=RD.worlds[mission][4].split(' ');
 if(eventIndex<events.length&&clock>=1+eventIndex*1.24){const k=events[eventIndex++],x=camX+VW+10,u=md=='flip';
 if(MODES.includes(k)){pw(k);mdT=7.9;return}
 if(k==='pit'||k==='swing'){add({t:'vat',x,w:k==='pit'?75:163,a:0});if(k==='swing')add({t:'anc',x:x+80,a:80});gears(x+42,5,35,17);return}
 if(k==='wal'||k==='brl'){for(let j=0;j<2;j++)add({t:k,x:x+j*18,a:0,w:13,h:14,hp:1,up:u,s:0})}
 else if(k==='mis')add({t:k,x,a:10,w:12,h:6,hp:1,wt:.75});else mkE[k](x,u);
 gears(x-43,4,eventIndex%2?12:31,eventIndex%2?0:12,u);
 }
 if(clock>=10.5&&eventIndex===events.length){eventIndex++;if(md)endMode();E=[];EB=[];hero.sw=null;spawnBoss();boss.pt=1.6}
}
function specialBoss(e,dt){const v=e.v,phase=e.hp/e.mh<.5;
 e.age=(e.age||0)+dt;
 e.a=v==5?max(0,42*sin(e.age*3)):v==6?0:v==7?33+23*sin(e.age*2):12+12*sin(e.age*3);
 if(v===8&&phase&&!e.enraged){e.enraged=true;shk=9;fla=.45;msg='CROWN OVERDRIVE';msgT=1.1;EB=[];e.pt=1;boom(e.x,ecy(e),25)}
 if(e.pt>0||e.en)return;
 const n=e.ph++,x=e.x-e.w*.42,y=ecy(e),d=max(.62,(x-hero.x)/188),fireAt=(i,offset=0)=>EB.push({x,y:y+offset,vx:spd-(x-hero.x)/d,vy:(hcy()-y-offset)/d+i*32}),wave=i=>EB.push({x:x+i*53,y:GY-6,vx:spd-185,vy:0,wv:1});
 if(v===5){if(n%2){e.ox=VW*.24;wave(0);wave(1)}else for(let i=-1;i<=1;i++)fireAt(i)}
 if(v===6){if(n%3===2){mkE.wheel(x,0);mkE.wheel(x+68,0)}else for(let i=-1;i<=1;i++){const time=1+i*.18;EB.push({x,y:y-8,vx:spd-(x-hero.x+i*24)/time,vy:(GY-y+6)/time-185*time,g:370,bm:1})}}
 if(v===7){if(n%2)for(let i=0;i<3;i++)add({t:'mis',x,a:i===1?38:8,w:12,h:6,hp:1,wt:.45+i*.34});else{for(let i=-2;i<=2;i++)fireAt(i);mkE.kite(x+50,0)}}
 if(v===8){switch(n%4){case 0:for(let i=-2;i<=2;i++)fireAt(i);break;case 1:wave(0);wave(1);e.ox=VW*.21;break;case 2:mkE.las(x,0);break;case 3:for(let i=0;i<4;i++)EB.push({x,y,vx:spd-125-i*16,vy:-80-i*24,g:235,skip:2})}if(phase&&n%2===0)mkE.kite(x+70,0)}
 e.pt=phase?(v===8?1.12:1.38):1.75;tone(190,50,.22,'sawtooth',.1);shk=3
}
function paintBoss(e,x,y){const v=e.v,f=e.enraged,light=f?'#ff435c':['#59faff','#ff832e','#9b84ff','#ffcf46'][v-5],steel='#8e9bbd',dark='#323758',white='#fff5e0',black='#090925';
 const box=(a,b,w,h,col)=>{fr(black,x+a-1,y+b-1,w+2,h+2);fr(col,x+a,y+b,w,h);fr(white,x+a,y+b,w,1);fr(dark,x+a,y+b+h-2,w,2)},eye=(a,b,r)=>{disc(c,x+a,y+b,r+2,black);disc(c,x+a,y+b,r,light);disc(c,x+a-1,y+b-1,r>>1,white)};
 if(v===5){for(let i=-1;i<=1;i+=2){const a=i*15+rd(4*sin(t*14)*i);box(a-4,-13,9,12,steel);box(a-7,-6,12,6,light)}box(-18,-25,38,15,steel);for(let i=0;i<5;i++)ln(c,x-5+i*5,y-24,x+i*5,y-33+i,4,light);box(-26,-27,19,14,dark);box(-29,-18,13,6,light);eye(-19,-22,3);ln(c,x+17,y-17,x+30,y-26+rd(5*sin(t*6)),4,steel)}
 if(v===6){box(-22,-12,44,12,dark);for(let i=-1;i<=1;i++){const a=i*16,b=-31-i*6+rd(sin(t*4+i*2)*4);ln(c,x+a,y-11,x+a+7,y+b,9,black);ln(c,x+a,y-11,x+a+7,y+b,6,steel);box(a-9,b-5,18,12,light);box(a-12,b+2,11,5,dark);eye(a,b,3);eye(a,-6,3)}}
 if(v===7){for(let i=-1;i<=1;i+=2){box(i*23-6,-27,12,23,dark);fr(light,x+i*23-4,y-4,8,fl(t*70)%6+6);box(i*23-9,-26,18,8,light)}box(-25,-21,50,14,steel);box(-13,-32,26,18,dark);box(-7,-39,14,10,light);eye(0,-20,7);fr(light,x-37,y-35,74,2)}
 if(v===8){for(let i=-1;i<=1;i+=2){for(let j=0;j<5;j++)ln(c,x+i*11,y-31+j*3,x+i*(36-j*2),y-50+j*8+rd(5*sin(t*5)),4,j%2?dark:light);box(i*20-6,-34,12,21,steel);box(i*20-7,-21,14,13,light);box(i*7-5,-15,10,15,dark)}box(-13,-37,26,23,dark);box(-11,-50,22,15,steel);box(-13,-51,26,5,light);for(let i=-1;i<=1;i++)fr(light,x+i*10-2,y-57,5,8);fr(black,x-9,y-45,18,6);fr('#ff254e',x-8,y-44,15,3);eye(0,-26,7)}
 if(e.pt<.42&&fl(t*12)%2)txt('!',x-28,y-29,'#ffea50',11)
}
function draw(){const h=hero,hx=rd(h.x-camX),hy=rd(h.y);
 c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.textAlign='center';c.textBaseline='middle';c.globalAlpha=1;
 c.fillStyle='#080a1c';c.fillRect(0,0,VW,VH);
 if(!paused&&!reduced.matches&&shk>.5)c.translate(rd((rnd()-.5)*shk),rd((rnd()-.5)*shk));
 c.drawImage(SK,0,0);
 if(ltn>0){c.globalAlpha=reduced.matches?ltn*.1:ltn>.8||ltn>.45&&ltn<.6?.42:ltn*.16;c.fillStyle='#d6e2ff';c.fillRect(0,0,VW,GY);c.globalAlpha=1}
 bg();landmarks();if(!Z.coast)c.fillStyle='rgba(170,190,255,.3)';if(!Z.coast)for(let i=0;i<(reduced.matches?min(22,rain.length):rain.length);i++){const r=rain[i];c.fillRect(r.x|0,r.y|0,1,3);c.fillRect((r.x|0)+1,(r.y|0)-3,1,3)}
 if(cA>.02)ceil();
 ground();shadows();E.forEach(drawE);
 if(md=='jet'||h.ds>0){c.fillStyle='rgba(255,255,255,.2)';for(let i=0;i<6;i++)c.fillRect(rnd()*VW|0,rnd()*GY|0,20+rnd()*30|0,1)}
 if(st!='dead'){
  c.fillStyle=OL;scarf.forEach((p,i)=>c.fillRect(rd(p.x)-2,rd(p.y)-1,i>4?4:5,4));
  scarf.forEach((p,i)=>{c.fillStyle=i%2?'#e8343c':'#ff5a5a';c.fillRect(rd(p.x)-1,rd(p.y),i>4?2:3,2)});
  if(h.sw)ln(c,hx+2,hy-24,rd(h.sw.e.x-camX),GY-h.sw.e.a+3,1,'#e6ecf7');
  drawHero(hx,hy);
  const cy=rd(hcy());
  if(h.rc>.55&&md!='mech')disc(c,hx+13,cy-gd,2,'#fff');
  if(K.q||chg==CM){const r=2+fl(4*chg/CM);glow(hx+13,cy,3*r,'#69edff',.8);disc(c,hx+13,cy,r,'#46bfff');disc(c,hx+13,cy,r-1,'#e0ffff')}
  if(h.fire>0)disc(c,hx+12,cy-gd,(1-h.fire/.22)*6|0,fl(t*30)%2?'#fff':'#7df9ff');
  if(h.sl>0){const k=1-h.sl/.16,R=md=='mech'?46:30,a1=-1.3+2.6*min(1,k*1.5+.25);c.save();c.translate(hx+3,cy);c.scale(1,gd);c.globalAlpha=1-k*.5;
   c.fillStyle='#7df9ff';c.beginPath();c.arc(0,0,R,-1.3,a1);c.arc(-8,0,R-2,a1,-1.3,true);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(0,0,R-1,-1.3,a1);c.arc(-4,0,R-2,a1,-1.3,true);c.fill();c.restore()}}
 for(const b of B){const x=rd(b.x-camX),y=rd(b.y);if(b.wave){c.globalAlpha=min(1,b.l*3);c.fillStyle='#ffd23f';c.beginPath();c.arc(x-6,y,12,-1.2,1.2);c.arc(x-10,y,10,1.2,-1.2,true);c.fill();c.fillStyle='#fff';c.fillRect(x+4,y-6,2,12);c.globalAlpha=1;continue}if(b.big){c.fillStyle=OL;c.fillRect(x-6,y-3,11,7);c.fillStyle='#ffd23f';c.fillRect(x-5,y-2,9,5);c.fillStyle='#fff';c.fillRect(x-1,y-1,4,3)}
  else{c.fillStyle='#2f6bff';c.fillRect(x-8,y,5,1);c.fillStyle='#7df9ff';c.fillRect(x-4,y-1,6,3);c.fillStyle='#fff';c.fillRect(x-1,y,3,1)}}
 for(const b of EB){const x=rd(b.x-camX),y=rd(b.y);if(b.wv){c.fillStyle=OL;c.fillRect(x-4,y-7,9,8);c.fillStyle=fl(t*20)%2?'#ffd23f':'#ff8a2b';c.fillRect(x-3,y-6,7,6);c.fillStyle='#fff';c.fillRect(x-3,y-6,7,1);continue}
  if(b.bm){disc(c,x,y,4,OL);disc(c,x,y,3,'#343949');c.fillStyle=fl(t*16)%2?'#ff3b3b':'#ffd23f';c.fillRect(x-1,y-4,2,2);continue}
  disc(c,x,y,4,OL);disc(c,x,y,3,'#bb69ff');disc(c,x,y,1,fl(t*20)%2?'#fff':'#e6beff')}
 if(bl){const x=rd(bl.x-camX),f=fl(t*30)%2;c.globalAlpha=.2;disc(c,x,bl.y,16,'#7df9ff');c.globalAlpha=1;
  for(let i=4;i>0;i--)disc(c,x-i*7,bl.y,8-i*1.5|0,(i+f)%2?'#7df9ff':'#2f6bff');disc(c,x,bl.y,9,'#7df9ff');disc(c,x,bl.y,6,'#fff')}
 for(const p of P){const k=p.l/p.m,x=rd(p.x-camX),y=rd(p.y);if(x<-36||x>VW+36||y<-36||y>VH+36)continue;
  if(p.k==2||p.k==5)fxp(p,k,x,y);
  else if(p.k==0){c.fillStyle=p.c;c.fillRect(x,y,p.r,p.r)}
  else if(p.k==1){c.globalAlpha=k*.55;disc(c,x,y,p.r*(1.7-k)|0,p.c);c.globalAlpha=1}
  else if(p.k==2){const rr=p.r*(1.2-k*.7)|0;disc(c,x,y,rr,k>.7?'#fff':k>.45?'#ffe066':k>.2?'#ff8a2b':'#7a2a1e');if(k<.45)disc(c,x,y-1,rr*(1-k*2.2)|0,'#2a1a22')}
  else if(p.k==3){disc(c,x,y,4,OL);disc(c,x,y,3,fl(t*16)%2?'#fff':'#7df9ff')}
  else{c.fillStyle=p.c;c.fillRect(x,y,2,1);c.fillRect(x-rd(p.vx*.02),y-rd(p.vy*.02),1,1)}}
 lights();for(const p of T)txt(p.s,rd(p.x-camX),rd(p.y),p.c);
 const ox=camX*1.5,cw=420;for(let i=fl(ox/cw)-1,e=i+VW/cw+3;i<e;i++){if(st=='title'||Z.coast||hs(i*4.4)<.45)continue;const x=rd(i*cw-ox);
  c.globalAlpha=clamp((abs(x+6-hx)-24)/58,.20,1);
  c.fillStyle='#05060f';c.fillRect(x,0,12,VH);c.fillRect(x-4,GY-60,20,6);c.fillRect(x-4,GY-110,20,6);c.fillStyle='#1c2036';c.fillRect(x,0,1,VH)}
 c.globalAlpha=1;
 c.setTransform(1,0,0,1,0,0);
 if(fla>0){c.globalAlpha=min(reduced.matches?.08:.4,fla);c.fillStyle='#fff';c.fillRect(0,0,VW,VH);c.globalAlpha=1}
 c.drawImage(VG,0,0);
 const cx=VW>>1;
 if(st!='title'){
  panel(5,5,62,35,'#7df9ff');c.textAlign='left';txt('ENERGY',9,11,'#e6ecf7',5);
  for(let i=0;i<maxHP();i++){const x=9+fl(i*54/maxHP()),w=fl((i+1)*54/maxHP())+8-x;fr(i<hp?'#ffd23f':'#343047',x,16,w,5);if(i<hp)fr('#fff0a9',x,16,w,1)}txt(String(hp),51,11,'#ffd23f',5);
  txt(chg>=CM?'BLAST READY':'BLAST',9,27,chg>=CM?'#7df9ff':'#aab3c5',5);
  c.fillStyle='#27334c';c.fillRect(9,32,50,3);c.fillStyle='#7df9ff';c.fillRect(9,32,rd(chg/CM*50),3);c.textAlign='center';
  panel(cx-43,5,86,31,md?MC[md]:Z.g);txt(String(sc+fl(h.x/10)).padStart(6,'0'),cx,15,'#fff',11);
  txt(mission<0?fl(h.x/10)+'m':'0'+(mission+1)+'  '+Math.ceil(30-clock)+'s',cx,28,mission>=0&&clock>24?'#ff647a':'#e6ecf7',6);
  if(md&&st=='play'){const k=clamp(mdT/MD[md],0,1);panel(cx-52,40,104,20,MC[md]);txt(MN[md],cx,46,MC[md],6);c.fillStyle='#27334c';c.fillRect(cx-44,53,88,3);c.fillStyle=MC[md];c.fillRect(cx-44,53,rd(88*k),3)}
  let py=44;c.textAlign='left';for(const k of PKS)if(PK[k]>0){panel(5,py,62,13,PKC[k]);txt(PKN[k].split(' ')[0],9,py+5,PKC[k],5);c.fillStyle='#27334c';c.fillRect(9,py+9,54,2);c.fillStyle=PKC[k];c.fillRect(9,py+9,rd(54*PK[k]/PKD),2);py+=16}
  c.textAlign='center';
  if(cmb>=4&&st=='play'){const mu=min(5,1+(cmb/4|0));txt(cmb+' COMBO',VW-46,48,'#ff8fa3',6);txt('x'+mu,VW-46,60,'#ffd23f',10);c.fillStyle='#27334c';c.fillRect(VW-76,68,60,2);c.fillStyle='#ff8fa3';c.fillRect(VW-76,68,rd(60*cmbT/2.6),2)}
  if(boss&&!boss.dead&&st=='play'){const w=min(180,VW-150),bx=cx-w/2,by=md?64:41;panel(bx-4,by,w+8,15,'#ff3b3b');txt(BN[boss.v]+' MK'+(1+((bsN-1)/BN.length|0)),cx,by+5,'#ff647a',5);c.fillStyle='#27334c';c.fillRect(bx,by+10,w,3);c.fillStyle=fl(t*10)%2&&boss.fl>0?'#fff':'#ff3b3b';c.fillRect(bx,by+10,rd(w*max(0,boss.hp)/boss.mh),3)}}
 if(msgT>0&&st=='play'){const y=max(74,VH*.29|0),size=min(12,fl((VW-28)/msg.length)),w=max(108,size*msg.length+16),sector=msg.startsWith('SECTOR');
  panel(cx-(w>>1),y-9,w,sector?28:18,Z.g);txt(msg,cx,y,'#ffd23f',size);if(sector)txt(SECTORS[zn%SECTORS.length],cx,y+12,'#e6ecf7',6)}
 if(st=='title'){titleScreen(cx);return}
 if(st=='dead'&&deadT>.8){const y=VH*.24|0;panel(cx-100,y-15,200,87,'#ff647a');txt('SYSTEM DOWN',cx,y,'#ff647a',15);txt('SCORE '+(sc+fl(h.x/10)),cx,y+21,'#fff',9);txt('BEST '+best,cx,y+37,'#ffd23f');txt(tch?'TAP TO RETRY':'SPACE TO RETRY',cx,y+57,'#7df9ff')}
 for(const b of BT){const {x,y,s}=b,on=K[b.k];panel(x,y,s,s,b.c);c.fillStyle=on?'#3b4b61':'#20293e';c.fillRect(x+3,y+4,s-6,s-8);
  if(b.k=='d'&&h.dcd>0){c.fillStyle='rgba(0,0,0,.45)';c.fillRect(x+3,y+4,s-6,(s-8)*min(1,h.dcd/.5))}
  if(b.k=='q')fr('#7df9ff',x+3,y+s-6,rd((s-6)*chg/CM),2);txt(b.k=='q'&&chg>=CM?(on?'LET GO':'BLAST'):b.l,x+s/2,y+s/2+(tch?0:-4),b.c,b.k=='q'?5:6);if(!tch)txt(b.q,x+s/2,y+s/2+6,'#fff',6)}
 }

Object.assign(PL,{W:'#ffffff',p:'#ff7ab0'});
Object.assign(ZP[0],{C:['#1a1446','#2a1a5e','#47227a','#74308c','#a43f8e','#d2527f','#f0706a','#fb9a5c','#ffc56b','#ffe9a0'],F:'#8a3f78',M:'#4a2560',N:'#22143a'});
Object.assign(ZP[1],{C:['#06122a','#0a1f3e','#0f3254','#15496a','#1d647c','#2a8288','#44a08c','#6fbf8e','#a6d994','#e0f0a8'],F:'#2f7a80',M:'#16405a',N:'#0a1c30',s:'#f4ffd8',g:'#9bffd0'});
const HD=raw(['...lllllbb....','..llSSlbbbb...','.llSlbbbbbbb..','.blbbbbbbbbbd.','bbbbkkkkkkkkkd','bbbkkWwkkWwkkd','bbbkkwwkkwwkkd','bbbkkwwkkwwkkd','dbbkpkkkkkkpkd','dbbbkkkWWkkkd.','.ddbbbbbbbbdd.','..dddddddddd..']);
const hx2=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),mixC=new Map(),glC=new Map();
function mix(a,b,k){const key=a+b+k;let v=mixC.get(key);if(!v){const A=hx2(a),B2=hx2(b);v='#'+A.map((q,i)=>rd(q+(B2[i]-q)*k).toString(16).padStart(2,'0')).join('');mixC.set(key,v)}return v}
function hues(){if(!Z.t){const{F,M,N,s,g}=Z;Z.t={Fl:mix(F,s,.45),Fd:mix(F,M,.55),Ml:mix(M,g,.5),Md:mix(M,N,.6),Mw:mix(M,F,.55),Nl:mix(N,g,.4),Nm:mix(N,M,.6)}}return Z.t}
function glow(x,y,r,col,a){let g=glC.get(col);if(!g){g=mk(32,32);const q=g.getContext('2d'),G=q.createRadialGradient(16,16,0,16,16,16);G.addColorStop(0,col);G.addColorStop(.35,col+'99');G.addColorStop(1,col+'00');q.fillStyle=G;q.fillRect(0,0,32,32);glC.set(col,g)}
 c.globalCompositeOperation='lighter';c.globalAlpha=a;c.drawImage(g,rd(x-r),rd(y-r),r*2,r*2);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
function box(x,y,w,h,b,l,d){c.fillStyle=b;c.fillRect(x,y,w,h);c.fillStyle=d;c.fillRect(x,y,max(2,w>>2),h);c.fillStyle=l;c.fillRect(x,y,w,1);c.fillRect(x+w-1,y,1,h)}
function smoke(x,y,seed,col){for(let j=0;j<5;j++){const k=(t*.22+j/5+hs(seed))%1,r=1+k*6|0,px=rd(x+k*k*22+sin(t+j)*1.5),py=rd(y-k*28);c.globalAlpha=(1-k)*.7;disc(c,px,py,r,col);if(r>2){c.globalAlpha=(1-k)*.45;disc(c,px+1,py-1,r-2,Z.C[8])}}c.globalAlpha=1}
function bay(){
 fr('#277eaa',0,GY-44,VW,44);fr('#fff3c0',0,GY-44,VW,1);
 for(let i=0;i<110;i++){const y=fl(hs(i)*42),x=fl((hs(i+42)*VW+VW-(camX*.14+sin(t+i)*3)%VW)%VW);fr(i%3?'#49c9d0':'#ffd996',x,GY-42+y,2+fl(hs(i+5)*14),1)}
 for(let l=0;l<2;l++){const pitch=l?133:85,o=camX*(l?.21:.07);for(let i=fl(o/pitch)-1;i*pitch-o<VW+45;i++){
 const x=fl(i*pitch-o),y=GY-(l?93:69)+fl(hs(i)*16),r=l?34:19,base=GY-(l?15:35),paint=l?'#22668b':'#5799ae';
 box(x-2,y,5,base-y,paint,'#bee5dd','#215777');box(x-10,base,21,5,'#194165','#ffab5b','#193351');
 for(let j=0;j<3;j++){const a=i+j*PI*2/3+(reduced.matches?0:t*.8),dx=cos(a),dy=sin(a);ln(c,x,y,x+r*dx,y+r*dy,l?3:2,paint);ln(c,x,y-1,x+r*dx,y+r*dy-1,1,'#c7f8f2');ln(c,x+r*.82*dx,y+r*.82*dy,x+r*dx,y+r*dy,2,'#ff7544')}
 disc(c,x,y,4,paint);disc(c,x,y,2,'#ffe49e')}}
 for(let x=-(fl(camX*.55)%44);x<VW;x+=44)box(x,GY-11,3,11,'#0b304a','#469fc0','#09253a');fr('#143f61',0,GY-11,VW,2)
}
function bg(){if(Z.coast)return bay();const Q=hues(),{F,M,N}=Z,S=Z.C[5];let ox=camX*.06,cw=46;
 c.fillStyle=Z.s;c.globalAlpha=.08;for(let i=0;i<2;i++){const W=VW+80,x=(((i*.55+.2)*VW-camX*.04)%W+W)%W-40,a=sin(t*.5+i*2.4)*.55,L=GY*1.2;
  c.beginPath();c.moveTo(x-2,GY);c.lineTo(x+2,GY);c.lineTo(x+sin(a+.07)*L,GY-cos(a+.07)*L);c.lineTo(x+sin(a-.07)*L,GY-cos(a-.07)*L);c.fill()}c.globalAlpha=1;
 const strip=(img,o,h)=>{const P=img.width,sx=rd((o%P+P)%P);c.drawImage(img,-sx,GY-h);if(P-sx<VW)c.drawImage(img,P-sx,GY-h)},wrap=(i,n)=>(i%n+n)%n;
 strip(FAR,ox,backdrop.FH);
 for(let i=fl(ox/cw)-1,e=i+VW/cw+3;i<e;i++){const j=wrap(i,backdrop.FN),r=hs(j),x=rd(i*cw-ox),y=GY-(20+hs(j+.5)*38|0);
  if(r>=.35&&r<.6){smoke(x+12,y-28,j,S);if(fl(t*1.5+j)%2){c.fillStyle='#ff5a5a';c.fillRect(x+12,y-29,1,1)}}else if(r>=.6&&r<.8)smoke(x+16,y-2,j+3,S)}
 c.globalAlpha=.22;c.fillStyle=Z.C[8];c.fillRect(0,GY-30,VW,30);c.globalAlpha=1;
 ox=camX*.2;cw=90;
 strip(MID,ox,backdrop.MH);
 for(let i=fl(ox/cw)-1,e=i+VW/cw+3;i<e;i++){const j=wrap(i,backdrop.MN),r=hs(j*3.1+7),x=rd(i*cw-ox),y=GY-(34+hs(j*1.7)*44|0);
  if(r<.45)continue;
  if(r<.72){const f=hs(fl(t*14)+i)*6|0;glow(x+32,y-36,22+f,'#ff8a2b',.5);
   c.fillStyle='#ff8a2b';c.fillRect(x+29,y-38-f,6,8+f);c.fillStyle='#ffe066';c.fillRect(x+30,y-35-(f>>1),4,5+(f>>1));c.fillStyle='#ffffff';c.fillRect(x+31,y-32,2,2)}
  else{const tx=rd(sin(t*.5+i)*16);c.fillStyle=M;c.fillRect(x+30+tx,y-20,8,4);c.fillRect(x+34+tx,y-16,1,16);box(x+28+tx,y,13,7,F,Q.Fl,Q.Fd)}}
 ox=camX*.5;cw=128;c.fillStyle=N;c.fillRect(0,GY-84,VW,5);c.fillStyle=Q.Nl;c.fillRect(0,GY-84,VW,1);
 c.fillStyle=N;c.fillRect(0,GY-15,VW,2);for(let x=-((fl(ox)%16)+16)%16;x<VW;x+=16)c.fillRect(x,GY-15,1,15);c.fillStyle=Q.Nl;c.fillRect(0,GY-15,VW,1);
 for(let i=fl(ox/cw)-1,e=i+VW/cw+3;i<e;i++){const x=rd(i*cw-ox),lx=x+64;c.fillStyle=N;c.fillRect(x,GY-84,7,84);c.fillRect(x-3,GY-87,13,10);
  for(let j=6;j<80;j+=12)c.fillRect(x-4,GY-j,15,2);
  c.fillStyle=Q.Nm;c.fillRect(x+1,GY-77,2,77);c.fillStyle=Q.Nl;c.fillRect(x+6,GY-77,1,77);c.fillRect(x-3,GY-87,13,1);for(let j=6;j<80;j+=12)c.fillRect(x-4,GY-j,15,1);
  c.fillStyle=N;c.fillRect(lx,GY-79,1,10);c.fillRect(lx-3,GY-70,7,3);
  if(hs(i*5.1)>.25||fl(t*9+i)%7>1){c.fillStyle='#fff1c0';c.fillRect(lx-2,GY-67,5,1);c.globalAlpha=.1;c.fillStyle='#ffc56b';
   c.beginPath();c.moveTo(lx-2,GY-66);c.lineTo(lx+3,GY-66);c.lineTo(lx+27,GY);c.lineTo(lx-26,GY);c.fill();c.globalAlpha=1;glow(lx,GY-66,14,'#ffc56b',.7);glow(lx,GY,22,'#ffc56b',.22)}
  if(hs(i*2.3)>.45)smoke(x+32,GY-86,i+9,'#b9b3c9')}}
function ground(){const o=fl(camX),g=Z.g,D=VH-GY;
 c.fillStyle='#0b0d1c';c.fillRect(0,GY,VW,D);
 for(let i=fl(o/48);i*48-o<VW;i++){const x=i*48-o+18;c.fillStyle='#1b2033';c.fillRect(x,GY+12,8,D);c.fillStyle='#333b55';c.fillRect(x,GY+12,2,D);c.fillStyle='#10131f';c.fillRect(x+6,GY+12,2,D);
  c.fillStyle='#262c42';c.fillRect(x-3,GY+12,14,3);c.fillStyle='#4a5472';c.fillRect(x-3,GY+12,14,1)}
 c.fillStyle='#232a40';c.fillRect(0,GY+19,VW,6);c.fillStyle='#55607f';c.fillRect(0,GY+20,VW,1);c.fillStyle='#3a435e';c.fillRect(0,GY+21,VW,1);c.fillStyle='#141829';c.fillRect(0,GY+24,VW,1);
 for(let i=fl(o/64);i*64-o<VW+8;i++){const x=i*64-o;c.fillStyle='#141829';c.fillRect(x,GY+18,5,8);c.fillStyle='#6a7697';c.fillRect(x+1,GY+19,1,6);c.fillStyle='#39425d';c.fillRect(x+2,GY+19,2,6)}
 for(let x=-(o%8+8)%8-8;x<VW;x+=8)for(let r=0;r<3;r++){c.fillStyle=r?'#e8b321':'#ffd95a';c.fillRect(x+r,GY+9+r,4,1);c.fillStyle='#17171d';c.fillRect(x+r+4,GY+9+r,4,1)}
 c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,GY+12,VW,2);
 c.fillStyle='#5d6782';c.fillRect(0,GY+1,VW,2);c.fillStyle='#4a5369';c.fillRect(0,GY+3,VW,3);c.fillStyle='#333a4e';c.fillRect(0,GY+6,VW,2);c.fillStyle='#1c2030';c.fillRect(0,GY+8,VW,1);
 const wet=mix('#5d6782',g,.5);
 for(let i=fl(o/24);i*24-o<VW;i++){const x=i*24-o,r=hs(i*1.37);
  c.fillStyle='#2a3042';c.fillRect(x,GY+1,1,7);c.fillStyle='#7a85a3';c.fillRect(x+1,GY+1,1,6);
  c.fillStyle='#9aa5c2';c.fillRect(x+4,GY+3,1,1);c.fillRect(x+20,GY+3,1,1);c.fillStyle='#2a3042';c.fillRect(x+4,GY+4,1,1);c.fillRect(x+20,GY+4,1,1);
  if(r>.6){const w=6+r*9|0,s=sin(t*3+i)*2|0;c.fillStyle=wet;c.fillRect(x+7,GY+2,w,1);c.fillRect(x+9+s,GY+4,w-4,1);c.fillStyle='#e8f0ff';c.fillRect(x+9+s,GY+2,2,1)}
  else if(r<.15){c.fillStyle='#1c2030';for(let j=0;j<4;j++)c.fillRect(x+7+j*3,GY+2,2,4)}}
 c.fillStyle='#d5def2';c.fillRect(0,GY,VW,1);c.fillStyle=mix('#d5def2',g,.6);for(let i=fl(o/24);i*24-o<VW;i++)if(hs(i*2.9)>.5)c.fillRect(i*24-o+3,GY,9,1);
 c.fillStyle='rgba(210,225,255,.55)';for(let i=0;i<6;i++){const x=rnd()*VW|0;c.fillRect(x,GY-1,1,1);c.fillRect(x-1,GY-2,1,1);c.fillRect(x+1,GY-2,1,1)}
 const q=c.createLinearGradient(0,GY+12,0,VH);q.addColorStop(0,'rgba(8,10,28,0)');q.addColorStop(1,'rgba(8,10,28,.85)');c.fillStyle=q;c.fillRect(0,GY+12,VW,D)}
function shadows(){const h=hero;c.fillStyle='rgba(4,5,16,.45)';
 const sh=(x,w,d)=>{const ww=rd(w*clamp(1-d/90,.3,1));x=rd(x);c.fillRect(x-ww,GY+2,ww*2+1,2);c.fillRect(x-ww+2,GY+1,ww*2-3,1);c.fillRect(x-ww+2,GY+4,ww*2-3,1)};
 for(const e of E){if(e.dead||e.up||!COL[e.t]||e.t=='las'||e.wt>0)continue;sh(e.x-camX,e.w*.6,e.a)}
 if(boss&&!boss.dead)sh(boss.x-camX,boss.w*.6,boss.a);
 if(st!='dead'&&gd>0)sh(h.x-camX,md=='train'?30:md=='mech'?13:7,GY-h.y)}
function lights(){const h=hero,hx=h.x-camX,cy=hcy();
 for(const e of E){if(e.dead)continue;const x=e.x-camX,k=e.t;if(x+(e.w||0)<-30||x>VW+30)continue;const y=ecy(e);
  if(k=='gear')glow(x,y,8,'#7df9ff',.4);
  else if(k=='pw')glow(x,y,26+sin(t*6)*3,MC[e.k],.55);
  else if(k=='etk')glow(x,y,14,'#ff5d73',.5);
  else if(k=='shd')glow(x,y,20,'#bb69ff',.45);
  else if(k=='las'){for(let j=7;j<e.h;j+=14)glow(x,etop(e)+j,13,'#bb69ff',.35)}
  else if(k=='vat'){for(let j=8;j<e.w;j+=16)glow(x+j,GY+3,20,'#ff8a2b',.4)}
  else if(k=='dro'||k=='gun'||k=='hov')glow(x,y,10,'#ff3b3b',.25)
  else if(k=='shl')glow(x-7,y,14,'#bb69ff',.4)
  else if(k=='pk')glow(x,y,24+sin(t*6)*3,PKC[e.k],.55)
  else if(k=='bos')glow(x,y,30,'#ff3b3b',.3)}
 for(const k of PKS)if(PK[k]>0&&st=='play'&&(PK[k]>3||fl(t*8)%2))glow(hx,cy,k=='dash'&&h.ds>0?40:20,PKC[k],.18);
 for(const b of B)glow(b.x-camX,b.y,b.big?13:7,b.big?'#ffd23f':'#7df9ff',.55);
 for(const b of EB)glow(b.x-camX,b.y,9,b.bm||b.wv?'#ff822c':'#bb69ff',.5);
 if(bl)glow(bl.x-camX,bl.y,34,'#7df9ff',.7);
 for(const p of P){if(p.k==2){const k=p.l/p.m;if(k>.25)glow(p.x-camX,p.y,p.r*2.4,'#ff8a2b',k*.6)}else if(p.k==3)glow(p.x-camX,p.y,10,'#7df9ff',.5)}
 if(st!='dead'){if(md)glow(hx,cy,36,MC[md],.2);if(md=='jet')glow(hx-26,h.y+3,16,'#ff8a2b',.6);if(h.ds>0)glow(hx-6,cy,28,'#bb69ff',.4);
  if(h.rc>.3)glow(hx+14,cy-gd,8+h.rc*9,'#7df9ff',.7);if(h.fire>0)glow(hx+12,cy-gd,10+(1-h.fire/.22)*22,'#7df9ff',.8);
  if(chg>=CM)glow(hx+11,cy,9+sin(t*10)*2,'#7df9ff',.5)}}
function fxp(p,k,x,y){
 if(p.k==5){c.globalAlpha=k;c.strokeStyle='#fff3c4';c.lineWidth=1+k*3;c.beginPath();c.arc(x,y,p.r*(1-k*k),0,7);c.stroke();c.globalAlpha=1;return}
 const rr=p.r*(1.25-k*.75)|0;
 if(k>.25){disc(c,x,y,rr+1,OL);disc(c,x,y,rr,k>.6?'#ff8a2b':'#c8441f');disc(c,x-1,y-1,rr*.72|0,k>.6?'#ffd23f':'#ff8a2b');if(k>.5)disc(c,x-1,y-1,rr*.42|0,k>.8?'#ffffff':'#fff3c4')}
 else{const up=rd((.25-k)*24);c.globalAlpha=k*3;disc(c,x,y-up,rr,'#4a3f52');disc(c,x+1,y-up-1,rr*.6|0,'#6b6078');c.globalAlpha=1}}
function boom(x,y,r){pt(x,y,0,0,.3,5,0,r*1.9,0);pt(x,y,0,0,.38,2,0,r*1.15,0);
 for(let i=0;i<5;i++){const a=i*1.257+rnd();pt(x+cos(a)*r*.7,y+sin(a)*r*.6,cos(a)*26,sin(a)*20-14,.3+rnd()*.25,2,0,r*(.45+rnd()*.3)|0,0)}
 for(let i=0;i<5;i++)pt(x+rnd()*r-r/2,y-rnd()*r*.4,rnd()*36-18,-22-rnd()*30,.8+rnd()*.5,1,i%2?'#3a3444':'#5b5468',r*.55|0,0);
 for(let i=0;i<10;i++)pt(x,y,rnd()*260-90,-70-rnd()*190,.7+rnd()*.5,0,i%3?'#5a6072':i%2?'#ffd23f':'#ff8a2b',1+i%2,520);
 for(let i=0;i<6;i++){const a=rnd()*PI*2;pt(x,y,cos(a)*190,sin(a)*190,.22,4,'#fff3c4',1,0)}
 shk=max(shk,r*.45);noi(.3,.3,900);tone(120,30,.25,'sawtooth',.12)}
function leg2(g,x,y,a,k,c1,c2,c3){const kx=x+sin(a)*4,ky=y+cos(a)*4,fx=rd(kx+sin(a-k)*5),fy=rd(ky+cos(a-k)*5);
 ln(g,x,y,kx,ky,3,c1);ln(g,kx,ky,fx,fy,3,c2);g.fillStyle=c3;g.fillRect(fx-2,fy-1,6,3);g.fillStyle=PL.d;g.fillRect(fx-2,fy+1,6,1);g.fillStyle=PL.W;g.fillRect(fx+2,fy-1,2,1)}
function pose(g){const h=hero,ride=md=='jet'||md=='mech',v=h.vy*gd;let la,ka,lb,kb,bob=0,ab=0,lean=1;
 if(h.sw){la=.7;ka=.5;lb=-.1;kb=1;lean=0}
 else if(h.ds>0){la=-1.1;ka=.2;lb=-.7;kb=.8;lean=3}
 else if(ride){la=.5;ka=.6;lb=-.5;kb=.3;bob=-1;lean=2}
 else if(!h.gr){const k=clamp(v/220,-1,1)*.5+.5;la=lerp(1.3,.5,k);ka=lerp(1.6,.3,k);lb=lerp(-.1,-.9,k);kb=lerp(1.3,.5,k);
  if(h.ht>0){la=1.2;ka=.2;lb=-1.1;kb=.3;lean=-1}}
 else{const p=h.ph;la=sin(p)*.95;ka=.25+1.1*max(0,cos(p));lb=-la;kb=.25+1.1*max(0,-cos(p));bob=abs(sin(p))*2;ab=sin(p*2)}
 const run=h.gr&&!ride&&h.ds<=0&&!h.sw,hy=-11-rd(bob),ty=hy-7,bx=-4+lean,aa=h.sw?0:run?-sin(h.ph)*.9:-.7,ex=rd(-2+lean+sin(aa)*5),ey=rd(ty+2+cos(aa)*5);
 ln(g,-2+lean,ty+2,ex,ey,2,PL.d);g.fillStyle='#3f7fe0';g.fillRect(ex-1,ey,3,2);
 leg2(g,-1,hy,lb,kb,PL.d,'#3f7fe0','#aab3c5');leg2(g,1,hy,la,ka,PL.b,PL.l,'#e6ecf7');
 g.fillStyle=PL.b;g.fillRect(bx,ty+1,8,7);g.fillRect(bx+1,ty,6,9);
 g.fillStyle=PL.l;g.fillRect(bx+1,ty+1,2,4);g.fillRect(bx+2,ty,4,1);
 g.fillStyle=PL.d;g.fillRect(bx+1,ty+7,6,2);g.fillRect(bx,ty+4,1,3);
 g.fillStyle=PL.y;g.fillRect(bx,ty+6,8,1);
 g.fillStyle=chg>=CM&&fl(t*12)%2?PL.W:PL.p;g.fillRect(bx+4,ty+2,1,2);g.fillRect(bx+6,ty+2,1,2);g.fillRect(bx+5,ty+3,1,2);
 const hd=ty-11+(run?(sin(h.ph*2-.9)>.2?1:0):v<0?0:-1),X=-6+lean,sw=clamp(spd/90,0,2.5)+sin(t*11)*.7+(h.gr?0:clamp(v/110,-2,2)),ax=rd(lean-1-sw);
 ln(g,lean-1,hd,lean-1-sw*.5,hd-3,1,PL.s);g.fillStyle=fl(t*4)%2?PL.p:PL.y;g.fillRect(ax-1,hd-6,3,3);g.fillStyle=PL.W;g.fillRect(ax-1,hd-6,1,1);
 g.drawImage(HD,X,hd);
 if(h.ht>0){g.fillStyle=PL.k;g.fillRect(X+5,hd+5,6,3);g.fillStyle=PL.W;[[5,5],[6,6],[5,7],[10,5],[9,6],[10,7]].forEach(q=>g.fillRect(X+q[0],hd+q[1],1,1))}
 else if(t%3.1<.12||h.flip>0||h.ds>0){g.fillStyle=PL.k;g.fillRect(X+5,hd+5,2,3);g.fillRect(X+9,hd+5,2,3);g.fillStyle=PL.w;g.fillRect(X+5,hd+6,2,1);g.fillRect(X+9,hd+6,2,1)}
 if(h.sw)ln(g,1,ty+2,2,ty-10,2,PL.b);
 else{const rx=-rd(h.rc*3),cy=ty+2+rd(ab)+(h.gr?0:v<0?-2:1);ln(g,1+lean,ty+3,4+rx,cy+2,3,PL.b);
  g.fillStyle=PL.l;g.fillRect(4+rx,cy,7,5);g.fillStyle=PL.W;g.fillRect(4+rx,cy,6,1);g.fillStyle=PL.d;g.fillRect(4+rx,cy+4,7,1);g.fillRect(10+rx,cy,1,5);g.fillStyle=PL.y;g.fillRect(6+rx,cy+1,1,3);
  g.fillStyle=h.fire>0||chg>=CM||h.rc>.5?(fl(t*20)%2?PL.W:PL.w):PL.k;g.fillRect(11+rx,cy+1,1,3)}
 if(h.sl>0){const a=-1.5+2.7*(1-h.sl/.16),sx=lean,sy=ty+3;ln(g,sx,sy,sx+cos(a)*14,sy+sin(a)*14,2,PL.W);ln(g,sx+cos(a)*4,sy+sin(a)*4,sx+cos(a)*14,sy+sin(a)*14,1,PL.w)}}
function panel(x,y,w,h,accent){c.fillStyle='rgba(0,0,0,.4)';c.fillRect(x+2,y+3,w,h);
 const q=c.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'rgba(40,48,88,.94)');q.addColorStop(1,'rgba(10,12,32,.94)');c.fillStyle=q;c.fillRect(x+1,y,w-2,h);c.fillRect(x,y+1,w,h-2);
 c.fillStyle='rgba(255,255,255,.16)';c.fillRect(x+2,y+1,w-4,1);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(x+2,y+h-2,w-4,1);
 c.fillStyle=accent;c.fillRect(x+1,y,w-2,1);c.fillRect(x+1,y+h-1,w-2,1);c.fillRect(x,y+1,1,h-2);c.fillRect(x+w-1,y+1,1,h-2)}
const menuY=()=>72+fl((VH-200)*.42);
function titleScreen(cx){
 const y=menuY(),s=min(4,fl((VW-12)/57)),top=y-16-7*s;
 const glyphs={R:[62,63,51,63,60,54,51],O:[30,63,51,51,51,63,30],B:[62,63,51,62,51,63,62],U:[51,51,51,51,51,63,30],S:[31,63,48,30,3,63,62],H:[51,51,51,63,63,51,51]};
 const paint=(pad,dy,col)=>{for(let i=0;i<8;i++)for(let j=0;j<7*s;j++){
 const mask=glyphs['ROBORUSH'[i]][fl(j/s)],x=cx-29*s+i*7*s+(i>=4?3*s:0)+fl((3*s-j)/4);
 for(let b=0;b<6;b++)if(mask&(32>>b))fr(col||(i<4?['#fff','#ecfdff','#a0f6ff','#55dfff','#2ba6ff']:['#fffac3','#ffeb63','#ffca28','#ff9b18','#ff7120'])[j==0?0:j<3*s?1:j<4*s?2:j<6*s?3:4],x+b*s-pad,top+j+dy-pad,s+2*pad,1+2*pad)}};
 paint(2,4,OL);paint(2,0,OL);paint(0,3,'#5c234d');paint(0,2,'#a13942');paint(0,0);
 for(const [x,a] of [[cx-26*s,top],[cx+13*s,top-1],[cx+25*s,top+6*s]]){const r=reduced.matches?3:3+rd(sin(t*4+x));fr('#fff',x-r,a,2*r+1,1);fr('#fff',x,a-r,1,2*r+1)}
 for(let i=0;i<2;i++){const x=cx-72+74*i,on=easy==!i,col=on?'#7affab':'#939fc8';panel(x,y,70,20,on?col:'#59668c');if(on)fr('#174743',x+2,y+2,66,16);txt(i?'NORMAL':'EASY',x+35,y+7,on?'#eafff4':col,7);txt(((i?4:14)+(has(0)?2:0))+' HITS',x+35,y+15,col,5);if(on){fr(col,x+6,y+7,2,5);fr(col,x+8,y+8,2,3);fr(col,x+10,y+9,1,1)}}
 const a=y+26;fr(OL,cx-74,a,148,22);fr(OL,cx-72,a-2,144,26);fr('#bb4d14',cx-72,a,144,22);fr('#ffbf21',cx-72,a,144,18);fr('#fff48d',cx-72,a,144,2);fr('#ff9517',cx-72,a+16,144,2);
 c.fillStyle='#251634';c.font='9px "Press Start 2P",monospace';c.fillText(tch?'TAP TO RUN':'SPACE TO RUN',cx,a+10);
 for(let i=0;i<5;i++)for(const side of [-1,1])fr('#4a2432',cx+side*(62-i),a+5+i,2,9-2*i);
 if(best)txt('BEST '+best,cx,a+31,'#fff4be',6);
 const by=GY+fl((VH-GY)/2)+2;fr('#0c0e23',0,by-15,VW,32);fr('#465376',0,by-15,VW,1);
 BT.forEach((b,i)=>{const x=cx+(i-2)*min(56,fl(VW/5));panel(x-11,by-10,22,12,b.c);txt(tch?['↑','»','Q','/','•'][i]:['W','D','Q','A','S'][i],x,by-4,'#fff',7);txt(i==2?(tch?'CHARGE':'HOLD Q'):b.l,x,by+9,b.c,6)})
}

const KM={KeyQ:'q',Space:'j',ArrowUp:'j',KeyW:'j',ArrowDown:'s',KeyS:'s',KeyJ:'s',KeyZ:'s',KeyF:'s',ArrowRight:'d',KeyD:'d',KeyK:'d',KeyX:'d',ShiftLeft:'d',ShiftRight:'d',ArrowLeft:'w',KeyA:'w',KeyL:'w',KeyC:'w'};
function syncAudio(){if(mg)mg.gain.value=mute||paused?0:.5}
function syncPause(){if(hm)hm.hidden=st=='play'&&!paused;if(!pb)return;pb.hidden=st!='play';pb.textContent=paused?'▶':'Ⅱ';pb.title=paused?'Resume (Esc)':'Pause (Esc)';pb.setAttribute('aria-label',paused?'Resume game':'Pause game')}
function clearInputs(){blastQueued=false;PT.clear();KT.clear();for(const k in K)K[k]=0;jb=0;releaseQueued=false}
function setPause(on){if(st!='play'||paused==on)return;paused=on;clearInputs();syncPause();syncAudio();if(!paused)au();draw()}
function start(){st='play';paused=false;clearInputs();reset();syncPause();syncAudio()}
function accept(){au();if(Dash.isOpen()){Dash.resume();return false}if(st=='title'){RD.endless();return false}if(st=='dead')return false;return true}
function press(k){if(K[k])return;K[k]=1;if(k=='j'){jb=.14;releaseQueued=false}else if(k=='d')dash();else if(k=='w')slash();else if(k=='s')fire()}
function shortHop(){const h=hero;if(st=='play'&&h.cut&&!h.sw&&md!='jet'&&h.vy*gd<-120){h.vy=-120*gd;h.cut=0}}
function release(map,id){const k=map.get(id);if(!k)return;map.delete(id);if([...PT.values(),...KT.values()].includes(k))return;K[k]=0;if(k=='q'&&chg>=CM&&hero.fire<=0&&st=='play'&&!paused){blastQueued=true;fire()}if(k=='j'){releaseQueued=jb>0;shortHop()}}
function toggleMute(){mute^=1;mb.classList.toggle('off',!!mute);mb.setAttribute('aria-label',mute?'Unmute sound':'Mute sound');mb.setAttribute('aria-pressed',String(!!mute));mb.title=mute?'Unmute (M)':'Mute (M)';au();syncAudio()}
cv.addEventListener('pointerdown',e=>{if(e.button!=0)return;e.preventDefault();if(e.pointerType=='touch')tch=true;kbd=0;
 const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*VW/r.width,y=(e.clientY-r.top)*VH/r.height;
 if(st=='title'&&abs(x-(VW>>1))<=74&&y>=menuY()-4&&y<menuY()+23){easy=x<VW/2;au();tone(560,900,.09);draw();return}if(!accept())return;
 const b=BT.find(b=>x>=b.x-5&&x<=b.x+b.s+5&&y>=b.y-8&&y<=b.y+b.s+8),k=b?b.k:x<VW/2?'j':'s';PT.set(e.pointerId,k);press(k);try{cv.setPointerCapture(e.pointerId)}catch(e){}},{passive:false});
const pu=e=>{if(e.type!='pointerup'&&PT.get(e.pointerId)=='q'){PT.delete(e.pointerId);K.q=Number([...KT.values(),...PT.values()].includes('q'));return}release(PT,e.pointerId)};
addEventListener('pointerup',pu);addEventListener('pointercancel',pu);cv.addEventListener('lostpointercapture',pu);
addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const code=e.code,k=KM[code];
 if(st=='title'&&(k=='w'||k=='d')){e.preventDefault();easy=k=='w';draw();return}
 if(code=='Escape'||code=='KeyP'){e.preventDefault();if(!e.repeat)Dash.toggle();return}
 if(code=='KeyM'){e.preventDefault();if(!e.repeat)toggleMute();return}
 if(!k||e.target instanceof HTMLButtonElement&&(code=='Space'||code=='Enter'))return;e.preventDefault();if(e.repeat)return;
 if(paused&&k!='j')return;if(st!='play'&&k!='j')return;kbd=1;if(!accept())return;KT.set(code,k);if(md!='jet'||code!='ArrowDown'&&code!='KeyS')press(k)});
addEventListener('keyup',e=>release(KT,e.code));
const autoPause=()=>{clearInputs();if(st=='play'&&!paused)Dash.pause()};
addEventListener('blur',autoPause);
addEventListener('visibilitychange',()=>{if(document.hidden)autoPause()});
cv.addEventListener('contextmenu',e=>e.preventDefault());
mb.addEventListener('click',toggleMute);
if(pb)pb.addEventListener('click',()=>Dash.toggle());
if(hm)hm.addEventListener('click',()=>Dash.save());
addEventListener('resize',()=>{rs();draw()});
if(document.fonts&&document.fonts.load)document.fonts.load('8px "Press Start 2P"');
rs();reset();
RD.bind({run(i,startAt){mission=i;route=startAt;clock=eventIndex=finished=0;au();start();zn=i<0?route:i;Z=ZP[zn%9];mkSky();msg=SECTORS[zn];msgT=1.25},stop(){mission=-1;route=0;st='title';paused=false;clearInputs();reset();syncAudio();syncPause()}});
Dash.init({id:'robo',name:'Robo Rush',pause:()=>setPause(true),resume:()=>setPause(false),playing:()=>st==='play'&&!paused,
 save:()=>best>0?{best}:null,
 load:d=>{const b=Math.max(0,Math.min(1e9,Math.floor(+d.best)||0));if(b>best){best=b;try{localStorage.setItem('roborush_best',best)}catch{}}return true}
});

const titleButton=document.createElement('button');
titleButton.className='small';titleButton.type='button';titleButton.textContent='Title';
titleButton.onclick=()=>{Dash.resume();RD.home()};
document.getElementById('dash-tools').append(titleButton);
if(DBG){if(DBG.p){st='play';reset()}let dth=0,hits=0,lh=4;for(let i=0;i<DBG.f;i++){const s=DBG.q&&DBG.q[i];if(s)pw(s);upd(1/60);if(i%7==0)draw();if(hp<lh)hits++;lh=hp;
  if(st=='dead'&&DBG.p){dth++;console.log('dead frame '+i+' m '+(hero.x/10|0)+' md '+md);st='play';reset();lh=4}}
 console.log('RRT '+JSON.stringify({st,md,hp,sc,m:hero.x/10|0,E:E.length,P:P.length,B:B.length,dth,hits,y:hero.y|0,GY,CY}))}
if(DBG&&DBG.verify){DBG.p=0;let passed=0,failed=0;
 const check=(name,test)=>{try{if(!test())throw Error('assertion failed');passed++;console.log('PASS '+name)}catch(e){failed++;console.error('FAIL '+name+': '+e.message)}};
 const step=(n=1)=>{for(let i=0;i<n;i++)if(!paused)upd(1/120);draw()};
 const key=(code,on=true)=>window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code,cancelable:true}));
 const tap=(id,on=true,k='j')=>{const b=BT.find(b=>b.k==k),r=cv.getBoundingClientRect();(on?cv:window).dispatchEvent(new PointerEvent(on?'pointerdown':'pointerup',{pointerId:id,pointerType:'touch',button:0,clientX:r.left+(b.x+b.s/2)*r.width/VW,clientY:r.top+(b.y+b.s/2)*r.height/VH,cancelable:true,bubbles:on}))};
 const clean=()=>{start();nx=hero.x+2000};
 check('Local backdrop renderer and cache',()=>{const sector=zn%ZP.length,a=localSky(sector),b=skyCache.get(sector);mkSky();return a==b&&SK==a.s&&a.s.width==VW&&a.s.height==VH&&VG.height==VH&&FAR.width==backdrop.FN*backdrop.FW});
 check('Boss fight, perks and combo',()=>{clean();spawnBoss();const b=boss;for(let i=0;i<40&&!b.dead;i++)hit(b,5);clean();add({t:'pk',k:'sword',x:6,a:12});step();const s=PK.sword>0;clean();const w=add({t:'shl',x:14,a:0,w:14,h:18,hp:2,gd:1,s:0});key('KeyK');step(5);key('KeyK',false);return b.dead&&!boss&&s&&w.dead&&cmb>0});
 check('Five bosses rotate',()=>{clean();const n=[];for(let i=0;i<6;i++){spawnBoss();const b=boss;n.push(b.v);b.en=0;for(let j=0;j<5;j++){b.pt=0;hero.inv=9;step(50)}for(let q=0;q<80&&!b.dead;q++)hit(b,9)}return n.join()=='0,1,2,3,4,0'&&!boss});
 check('Boss waits for mode pickups',()=>{clean();nBs=-1;const p=add({t:'pw',k:'jet',x:hero.x+150,a:24});step(3);const waits=!boss;p.dead=1;step(3);const ok=waits&&!!boss&&!md;clean();return ok});
 check('Lasers leave room for the dash cooldown',()=>{clean();spd=165;lEn=-999;put('las',1000,0);put('las',1180,0);put('las',1400,0);const k=E.map(e=>e.t).join();clean();return k=='las,bar,las'});
 check('Boss waits for a transformation to end',()=>{clean();pw('jet');nBs=-1;step(3);const ok=!boss;endMode();clean();return ok});
 check('Jet dives on Down without the fire key',()=>{clean();pw('jet');step(12);hero.y=JT+10;hero.vy=0;key('ArrowDown');step(14);const ok=hero.vy>80&&!K.s&&B.length>0;key('ArrowDown',false);endMode();return ok});
 check('Start with keyboard',()=>{st='title';reset();key('Space');key('Space',false);return st=='play'&&!K.j});
 check('WASD, arrows and overlapping aliases',()=>{clean();for(const [primary,alias,k] of [['KeyW','ArrowUp','j'],['KeyA','ArrowLeft','w'],['KeyS','ArrowDown','s'],['KeyD','ArrowRight','d']]){key(primary);key(alias);key(primary,false);if(!K[k])return false;key(alias,false);if(K[k])return false}return true});
 check('Tap, held jump, double jump',()=>{clean();key('Space');key('Space',false);step();const short=hero.vy;clean();key('Space');step();const tall=hero.vy;key('Space',false);key('Space');step();return short>=-120&&tall<-250&&hero.j==2&&hero.flip>0});
 check('Multitouch and canceled input',()=>{clean();tap(1);tap(2,true,'s');step();tap(1,false);const ok=!K.j&&K.s&&B.length>0;window.dispatchEvent(new PointerEvent('pointercancel',{pointerId:2}));return ok&&!K.s});
 check('Pause freezes the run and resumes',()=>{clean();step();const x=hero.x;key('Escape');step(25);const frozen=paused&&hero.x==x;key('Escape');step();return frozen&&!paused&&hero.x>x});
 check('Mute toggles',()=>{const m=mute;mb.click();const ok=mute!=m&&mb.getAttribute('aria-pressed')==String(!!mute);mb.click();return ok&&mute==m});
 check('Dash breaks shields, slash cuts gates',()=>{clean();const shield=add({t:'shd',x:14,a:2,b:2,w:14,h:14,s:0});key('KeyK');step(5);const broken=shield.dead;clean();const gate=add({t:'bar',x:20,a:0,w:12,h:46});key('KeyL');step();return broken&&gate.dead});
 check('Cannon and charged Mega Blast',()=>{clean();const enemy=add({t:'wal',x:38,a:0,w:14,h:14,hp:1,s:0});key('KeyJ');step(12);if(!enemy.dead)return false;clean();key('KeyQ');step(180);key('KeyJ');step(18);key('KeyJ',false);if(chg!=CM||hero.fire||bl)return false;const laser=add({t:'las',x:hero.x+120,a:0,w:6,h:GY});key('KeyQ',false);step(62);if(!laser.dead||chg!=0)return false;key('KeyQ');step(180);return chg==CM});
 check('Purple clears on dash',()=>{for(const k of Object.keys(EN)){clean();mkE[k](24,0);const e=E[0];if(k=='shd')e.a=e.b=4;dash();step(48);if(!e.dead||hp!=4)return false}clean();EB.push({x:25,y:hcy(),vx:0,vy:0});dash();step(48);return !EB.length&&hp==4});
 check('Easy takes fourteen hits',()=>{easy=true;try{clean();for(let i=1;i<=14;i++){hero.inv=0;hurtf();if(hp!=14-i||i<14&&st!='play')return false}return st=='dead'}finally{easy=false;clean()}});
 check('Automatic grapple and release',()=>{clean();const hook=add({t:'anc',x:58,a:80});key('Space');step(3);const latched=hero.sw&&hook.u;step(125);return latched&&!hero.sw&&sc>=100});
 check('Jet thrust and normal gravity return',()=>{clean();pw('jet');step(12);const y=hero.y;key('Space');step(26);const rises=hero.y<y;endMode();return rises&&md==0&&gd==1});
 check('Gravity flip reaches the ceiling',()=>{clean();pw('flip');step(95);const top=hero.y==CY&&hero.gr;endMode();step(100);return top&&hero.y==GY&&gd==1});
 check('Mech armor absorbs three hits',()=>{clean();pw('mech');for(let i=0;i<3;i++){hero.inv=0;hurtf()}return !md&&hp==4});
 check('Train pickup, smash, and safe exit',()=>{clean();hero.y=GY-33;hero.gr=0;hero.vy=0;add({t:'pw',k:'train',x:8,a:45});step();if(md!='train')return false;const tank=add({t:'tnk',x:34,a:0,w:26,h:26,hp:5,s:0});step(15);endMode();return tank.dead&&!md&&hero.inv>0});
 check('Chips and energy pickups',()=>{clean();hp=3;add({t:'gear',x:4,a:12});add({t:'etk',x:8,a:12});step();return hp==4&&chg==1&&sc==10});
 check('Sector shift, game over, and clean retry',()=>{clean();hero.x=5001;nx=7000;step();const sector=zn==1&&Z.coast&&sc==250;hp=1;hurtf();const lost=st=='dead'&&best>=750;step(130);key('Space');key('Space',false);return sector&&lost&&st=='play'&&hero.x==0&&hp==4&&sc==0&&zn==0});
 cv.dataset.qa=failed?'failed':'passed';console.log('ROBO RUSH: '+passed+' passed, '+failed+' failed');st='title';reset();syncPause();skyCache.clear();mkSky();}
let last=0,acc=0;const tick=1/120;
function loop(ts){const dt=last?min(.05,(ts-last)/1000):0;last=ts;
 if(!RD.isOpen()&&!Dash.isOpen()&&!paused&&!document.hidden){acc+=dt;while(acc>=tick&&!paused){upd(tick);acc-=tick;if(st=='dead'&&deadT>.63)finish(false)}draw()}else acc=0;
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
