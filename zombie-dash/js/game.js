(function(root){
const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k;
const SKIN=['#ffd9b3','#f2b98a','#c98a5e','#8d5a3c','#ffe3cc'],ZSKIN=['#86e85a','#6fdc6a','#a4ec62','#5fd38a','#7be0a0'];
const SHIRT=['#ff5d8f','#ffb703','#4cc9f0','#b388ff','#ff8a5b','#3ddc97','#f72585','#fee440'];
const HAIR=['#3b2314','#1a1026','#f4c542','#c0392b','#8e5bd9','#ff8fc7'],PANTS=['#34407a','#5a3d8a','#2d6a6a','#7a3d5a'];
const PCOL={vampire:'#ff4083',cyborg:'#55f6ff',pounce:'#ffd60a',giant:'#ff5d8f',tornado:'#4cc9f0',party:'#ff8aff',ball:'#3ddc97',fat:'#ff9f1c'},KINDS=['vampire','cyborg','fat','pounce','ball','giant','tornado','party'],TIERS=['','ZOMBIE GANG!','ZOMBIE PARTY!','MEGA HORDE!'];
const INK='#2a1038',MAXV=75,PDUR=6.5,HN=720,MDUR=9;
const BIO=[
  {n:'ZOMBIE CITY!',sky:['#160a3a','#5a2494','#d0509a','#ffb56b'],lay:['#6a3aa8','#43207f','#27104f'],gnd:'#1c0b3d',edge:'#8c5cff',mark:'rgba(255,217,122,.55)',moon:'#fff1c9'},
  {n:'VAMPIRE TOWN!',sky:['#0b0214','#3a0d40','#8f1d4a','#f0683c'],lay:['#6b2460','#42143f','#1f0a24'],gnd:'#1b0818',edge:'#e0405e',mark:'rgba(255,120,130,.45)',moon:'#ff9a8a'},
  {n:'SNOWY RUINS!',sky:['#0b1f52','#2c62b0','#8cc4ee','#eaf7ff'],lay:['#a9cdee','#6f9bcf','#3f6299'],gnd:'#cfe6fa',edge:'#ffffff',mark:'rgba(110,150,210,.5)',moon:'#eaf7ff'},
  {n:'SCRAP FACTORY!',sky:['#12283f','#35607a','#e09a55','#ffe0a0'],lay:['#a9825c','#73543f','#3a2c28'],gnd:'#43342c',edge:'#ffb92e',mark:'rgba(255,214,140,.45)',moon:'#ffe9b8'},
  {n:'DESERT DUNES!',sky:['#2b1763','#b23f7c','#ff8f4a','#ffdc8c'],lay:['#f0a765','#cc7140','#8a3b2e'],gnd:'#d48f45',edge:'#ffe6a6',mark:'rgba(125,60,20,.4)',moon:'#fff0b8'},
  {n:'FUN FAIR!',sky:['#070b2e','#1a2f86','#8a3fc9','#ff86cf'],lay:['#4a6fd6','#2c459e','#161d5e'],gnd:'#151a4c',edge:'#ff6fb5',mark:'rgba(255,214,10,.5)',moon:'#fff1c9'}];
const WAT=['#35c8ff','#a44cff','#7fe0ff','#ff8a2e','#27cfc0','#ff6fb5'],BLD=['#3b6fd6','#6b2a5a','#7fa7d6','#8a6248','#c2703c','#d9447c'],ROOF=['#ff8a5b','#b3123a','#fff','#b3123a','#2fb8a0','#ffd60a'],NXT=[6,0,1,2,5,3,7,4],SN='#f4fbff';
const COP=[{shirt:'#3a66ff',pants:'#1d2f6f',hs:0,hat:1},{skin:'#e9e4f7',shirt:'#241030',pants:'#241030',hair:'#120818',hs:0,cape:1},{skin:'#bfeaff',shirt:'#fff',pants:'#e6f6ff',hair:'#fff',hs:2,yeti:1},{shirt:'#6f8f3f',pants:'#3f5229',hs:0,helm:'#6f8f3f'},{skin:'#eadfc0',shirt:'#eadfc0',pants:'#d6c9a2',hair:'#d6c9a2',hs:0,mum:1},{skin:'#fff4ee',shirt:'#ffd60a',pants:'#4cc9f0',hair:'#ff5a3c',hs:2,clown:1}];
const COP2=[{skin:'#c9d3e6',shirt:'#6c7a99',pants:'#3c4763',hair:'#8b97b3',hs:0,bot:1},{skin:'#ead9ff',shirt:'#5b2a86',pants:'#2a1038',hair:'#ff7a1a',hs:1,witch:1},{skin:'#fff',shirt:'#22304f',pants:'#ff9f1c',hair:'#22304f',hs:0,beak:1},{shirt:'#ff8a2e',pants:'#3d4a6b',hs:0,helm:'#ffc21a'},{shirt:'#b5532a',pants:'#5a3a22',hs:0,cow:1},{shirt:'#d3223f',pants:'#1c1c3a',hair:'#1a1026',hs:0,top:1}];
BIO.push(
  {n:'OLD VICTORIAN!',sky:['#10182e','#335069','#c5806f','#ffd587'],lay:['#816472','#483852','#201b38'],gnd:'#20172e',edge:'#ffbd67',mark:'#bc8760',moon:'#ffe6a9'},
  {n:'ROBOT FUTURE!',sky:['#070d3b','#1f37a2','#127fc4','#66ffe8'],lay:['#3169bb','#362f90','#131b58'],gnd:'#101339',edge:'#52ffec',mark:'#3279b4',moon:'#befffc'});
WAT.push('#55a69c','#fd65ff');BLD.push('#834458','#274085');ROOF.push('#eca655','#38f8ff');
COP.push({shirt:'#472448',pants:'#20203a',hs:0,top:1},{skin:'#a8e5ff',shirt:'#38bdea',pants:'#2c3466',hair:'#727fe3',hs:0,bot:1});
COP2.push({shirt:'#193847',pants:'#212947',hs:0,hat:1},{skin:'#ffe4fa',shirt:'#de58ae',pants:'#2c3466',hair:'#c659ff',hs:0,bot:1});
BIO.push(
 {n:'COFFEE WORLD!',sky:['#361051','#b04266','#ff9864','#ffe7a1'],lay:['#cd6468','#8b374f','#492044'],gnd:'#421635',edge:'#ffcc80',mark:'#b45e50',moon:'#ffdd8a'},
 {n:'CRAZY KITCHEN!',sky:['#202061','#426bb6','#49d4ce','#fff8af'],lay:['#5ea8b9','#376999','#292860'],gnd:'#30235f',edge:'#71fff0',mark:'#725fc4',moon:'#ffedac'},
 {n:'ROOFTOP RUMBLE!',sky:['#141150','#6142ce','#ff63ad','#ffcf75'],lay:['#9c56af','#4a348a','#261752'],gnd:'#1d134e',edge:'#ff94cf',mark:'#6550a4',moon:'#ffefac'});
WAT.push('#cb6938','#53ebda','#df72ff');BLD.push('#9d4656','#3678a8','#523498');ROOF.push('#ffb566','#94fff9','#ff6fae');
NXT[0]=8;NXT.push(9,10,6);
COP.push({shirt:'#22c399',hair:'#633032',hs:1},{shirt:'#fff',hair:'#ff693e',hs:2},{shirt:'#5bc8fb',hair:'#6145bd',beak:1,hs:2});COP2.push({shirt:'#ff8fbf',top:1},{shirt:'#ff583e',helm:'#fff'},{shirt:'#fff',beak:1});
Object.assign(PCOL,{laser:'#ff386d',freeze:'#64faff',bubble:'#ff87e6'});
const specials={laser:'LASER EYES!',freeze:'FREEZE DASH!',bubble:'BUBBLE GUM!'};
const mkLook=()=>({skin:pick(SKIN),zskin:pick(ZSKIN),shirt:pick(SHIRT),pants:pick(PANTS),hair:pick(HAIR),hs:Math.random()*4|0,sty:pick([0,0,1,2])});
const mkCanvas=(w,h)=>{
  if(typeof document!=='undefined'){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
  return new OffscreenCanvas(w,h);
};
const raf=typeof root.requestAnimationFrame==='function'?cb=>root.requestAnimationFrame(cb):cb=>setTimeout(()=>cb(performance.now()),1000/60);

function createGame(cv,host){
const g=cv.getContext('2d',{alpha:false});
if(!g)throw new Error('2d context unavailable');
const hist=new Float32Array(HN);
let S=1,VW=0,VH=0,GY=0,layers=[],skyG,vig,gnG,hz,gd,rv,hdG,bdG,shG,sunG,mnG,mgG,gtl,trG=[],FX=1,adt=0;const pool=[];
let t=0,last=0,speed=560,dist=0,started=false,menuA=1,shake=0,flash=0,punch=0,army=0,cntPop=0,curTier=0,lastTier=0;
let power=null,powerT=0,nextPowerAt=3,orbOut=false,ki=0,stepT=0,dustT=0,nextSpawn=300,hh=0,hacc=0,ban=null,warm=0,combo=0,comboT=0,cq=0,mount=null,mountT=0,nextMountAt=0,mntOut=false,slow=0,nextBird=0,fl=0,bi=0,nextBio=1e9,mk=0,plT=0,ghT=0,cam=0,streak=0,lm=0,OL=0,pts=0,dpts=0,chain=0,mult=1,tix=0,hornT=0,dang=0,fatK=0,eaten=0,fwT=0,nomT=0;const tum=[],mY=()=>L.y-(56+Math.max(0,50*fatK-15))*1.15*L.size;
let qual=1,running=false,looping=false,wn=0,wsum=0,best=1e9,bad=0,wskip=0,ps=-1,pt=-1,pp=-1;
const dim={w:1,h:1,dpr:1};
const L={x:300,y:0,vy:0,jumps:0,ph:0,sq:0,size:1,rot:0,flip:0,hurt:0};
const leaderLook={zskin:'#8df25c',shirt:'#c266ff',pants:'#6a35c9',hair:'#ff4d9d',hs:1,bow:1,shoe:'#ff5d8f'};
const horde=[],ents=[],parts=[],flyers=[],stars=[],lines=[];
const FH=84,SETS=['tower','bowl','parade','boot','bus'],gul=[],SIGN=['TOY SHOP','PIZZA','HOTEL','CANDY','CINEMA'];
let setI=0,setT=0,setK=0,boot=null,ouch=0,lossN=0,lossT=0,nextHou=500,wheeT=0,brg=0,jb=0,jbv=0,fatV=0,mop=.4;
for(let i=0;i<70;i++)stars.push({x:Math.random(),y:Math.random(),r:rnd(1,2.6),p:rnd(0,6)});
for(let i=0;i<16;i++)lines.push({x:Math.random(),y:Math.random(),l:rnd(60,180),v:rnd(1.3,2.2)});

const emit=(n,a,b)=>host.sfx(n,a,b);
const sfx={
  jump:n=>emit('jump',n),
  collect(){streak=comboT>0?streak+1:1;if(streak%5===0)P({k:3,txt:pick(['NICE!','SUPER!','WOW!','AMAZING!','YUMMY!']),x:L.x+130,y:GY-270,vy:-120,life:.8,size:54,col:'#ff9ecb',sc:.2,rot:rnd(-.2,.2)});combo=comboT>0?Math.min(8,combo+1):0;comboT=.9;emit('collect',combo,cq);cq+=.04},
  bonk:()=>emit('bonk'),
  smash:()=>emit('smash'),
  stomp:()=>emit('stomp'),
  power:()=>emit('power'),
  tier:()=>emit('tier'),
  whistle:()=>emit('whistle'),
  siren:()=>emit('siren'),
  end:()=>emit('end'),
  tornado:()=>emit('tornado'),
  partyup:()=>emit('partyup')
};

function applySize(){
  const w=dim.w,h=dim.h,dpr=dim.dpr*qual;
  cv.width=Math.max(1,Math.round(w*dpr));cv.height=Math.max(1,Math.round(h*dpr));
  S=Math.min(h/720,w/760)*dpr;VW=cv.width/S;VH=cv.height/S;
  GY=started?Math.min(VH-150,560+(VH-720)*.55):VH*.761;L.x=clamp(VW*.3,210,420);
  skyG=g.createLinearGradient(0,0,0,GY);
  BIO[bi].sky.forEach((c,i)=>skyG.addColorStop([0,.5,.82,1][i],c));
  vig=g.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.45,VW/2,VH/2,Math.max(VW,VH)*.75);
  vig.addColorStop(0,'rgba(15,0,40,0)');vig.addColorStop(1,'rgba(15,0,40,.5)');
  gnG=g.createLinearGradient(0,GY,0,GY+80);gnG.addColorStop(0,BIO[bi].edge+'77');gnG.addColorStop(1,BIO[bi].edge+'00');
  hz=g.createLinearGradient(0,GY-260,0,GY);hz.addColorStop(0,BIO[bi].sky[3]+'00');hz.addColorStop(1,BIO[bi].sky[3]+'66');
  gd=g.createLinearGradient(0,GY,0,VH);gd.addColorStop(0,'rgba(10,0,30,0)');gd.addColorStop(1,'rgba(10,0,30,.45)');
  rv=g.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.32,VW/2,VH/2,Math.max(VW,VH)*.7);rv.addColorStop(0,'rgba(255,40,90,0)');rv.addColorStop(1,'rgba(255,40,90,.85)');
  layers=[mkLayer(.05,BIO[bi].lay[0],300,0,11),mkLayer(.14,BIO[bi].lay[1],210,1,29),mkLayer(.34,BIO[bi].lay[2],130,2,53)];
  const mx=VW*(started?.78:.843),my=started?Math.max(130,GY-440):GY*(VW<960?.59:.293),B3=BIO[bi].sky[3],gs=(G,a)=>{for(let i=0;i<a.length;i+=2)G.addColorStop(a[i],a[i+1]);return G};
  FX=qual>.99;gtl=mkGround();
  hdG=gs(g.createRadialGradient(8,-78,2,2,-70,25),[0,'rgba(255,255,255,.34)',.55,'rgba(255,255,255,0)',1,'rgba(40,0,80,.3)']);
  bdG=gs(g.createLinearGradient(0,-52,0,-20),[0,'rgba(255,255,255,.28)',.45,'rgba(255,255,255,0)',1,'rgba(30,0,70,.32)']);
  shG=gs(g.createLinearGradient(0,-96,0,0),[0,'rgba(255,255,255,.3)',.5,'rgba(255,255,255,0)',1,'rgba(30,0,70,.3)']);
  sunG=gs(g.createRadialGradient(VW*.28,GY,10,VW*.28,GY,Math.max(VW,GY)*.62),[0,B3+'aa',1,B3+'00']);
  mgG=gs(g.createRadialGradient(mx,my,50,mx,my,230),[0,'rgba(255,241,201,.42)',.35,'rgba(255,241,201,.16)',1,'rgba(255,241,201,0)']);
  mnG=gs(g.createRadialGradient(mx-22,my-24,6,mx,my,66),[0,'rgba(255,255,255,.7)',.5,'rgba(255,255,255,0)',1,'rgba(110,40,140,.35)']);
  trG=['#ff5d8f','#ffd60a','#4cc9f0'].map(c=>gs(g.createLinearGradient(L.x,0,L.x-380,0),[0,c,1,c+'00']));
}
function mkLayer(par,col,maxH,kind,seed){
  const tw=1600,h=maxH+70,ls=Math.min(S,1.5),c=mkCanvas(Math.ceil(tw*ls),Math.ceil(h*ls));
  const q=c.getContext('2d');q.scale(ls,ls);
  let s=seed;const r=(a,b)=>{s=s*16807%2147483647;return a+s/2147483647*(b-a)};
  const dot=(x,y,rad)=>{q.beginPath();q.arc(x,y,rad,0,TAU);q.fill()};
  let x=0;
  const tri=(a,b,c2,d,e,f)=>{q.beginPath();q.moveTo(a,b);q.lineTo(c2,d);q.lineTo(e,f);q.fill()};
  const des=()=>{
    q.fillStyle=col;q.strokeStyle=col;q.lineCap='round';q.lineJoin='round';
    if(kind===2){
      const k=r(0,1);
      if(k<.35){const th=r(70,115);q.lineWidth=20;q.beginPath();q.moveTo(x+44,h);q.lineTo(x+44,h-th);q.stroke();q.lineWidth=12;q.beginPath();q.moveTo(x+44,h-th*.4);q.lineTo(x+16,h-th*.4);q.lineTo(x+16,h-th*.75);q.moveTo(x+44,h-th*.55);q.lineTo(x+72,h-th*.55);q.lineTo(x+72,h-th*.95);q.stroke()}
      else if(k<.65){const th=r(90,125),tx=x+58,ty=h-th;q.lineWidth=10;q.beginPath();q.moveTo(x+40,h);q.quadraticCurveTo(x+38,h-th*.5,tx,ty);q.stroke();q.lineWidth=8;for(let i=0;i<6;i++){const a=-Math.PI*(.04+i*.184),ca=Math.cos(a),sa=Math.sin(a);q.beginPath();q.moveTo(tx,ty);q.quadraticCurveTo(tx+ca*30,ty+sa*44-4,tx+ca*52,ty+sa*30+18*Math.abs(ca));q.stroke()}dot(tx-5,ty+7,6);dot(tx+6,ty+8,6)}
      else if(k<.85){q.fillRect(x+30,h-64,7,64);q.fillRect(x+20,h-70,27,8);q.fillStyle='rgba(255,170,60,.26)';dot(x+33,h-84,30);q.fillStyle='#ffb347';tri(x+23,h-70,x+33,h-100,x+44,h-70);q.fillStyle='#ffe9a8';tri(x+28,h-70,x+33,h-86,x+39,h-70)}
      else{dot(x+30,h,26);dot(x+58,h,34);dot(x+86,h,22)}
      x+=r(140,270);return 1;
    }
    if(kind===0)for(let px=r(60,200);px<tw-470;px+=r(420,640)){const w=r(280,440),mh=r(maxH*.55,maxH*.92);q.fillStyle=col;tri(px,h,px+w/2,h-mh,px+w,h);q.fillStyle='rgba(255,255,255,.2)';tri(px+w/2,h-mh,px+w*.6,h,px+w,h)}
    else for(let px=r(40,160);px<tw-280;px+=r(300,520)){const w=r(150,250),mh=r(maxH*.45,maxH*.8);q.fillStyle=col;q.beginPath();q.moveTo(px,h);q.lineTo(px+w*.2,h-mh);q.lineTo(px+w*.8,h-mh);q.lineTo(px+w,h);q.fill();q.fillRect(px+w*.3,h-mh-16,w*.22,18);q.fillStyle='rgba(60,10,30,.16)';q.fillRect(px+w*.2,h-mh+16,w*.6,7);q.fillRect(px+w*.17,h-mh+40,w*.66,7)}
    q.fillStyle=col;q.beginPath();q.moveTo(0,h);for(let i=0;i<=tw;i+=20)q.lineTo(i,h-maxH*(.2+.09*Math.sin(i/tw*TAU*(2+kind)+seed)+.05*Math.sin(i/tw*TAU*(5+kind*2)+1)));q.lineTo(tw,h);q.fill();
    x=tw;return 1;
  };
  const fair=()=>{
    const C=['#ff5d8f','#ffd60a','#4cc9f0','#8dff5a','#ff8a5b'],k=r(0,1);
    q.fillStyle=col;q.strokeStyle=col;q.lineCap='round';q.lineJoin='round';
    if(kind===2){
      if(k<.3){q.fillRect(x+40,h-70,4,70);for(let i=0;i<3;i++){const bx=x+24+i*18,by=h-108-(i===1?22:0);q.lineWidth=2;q.beginPath();q.moveTo(x+42,h-68);q.lineTo(bx,by+19);q.stroke();q.fillStyle=C[(i+(x|0))%5];q.beginPath();q.ellipse(bx,by,15,19,0,0,TAU);q.fill();q.fillStyle='rgba(255,255,255,.4)';dot(bx-5,by-7,4)}}
      else if(k<.55){q.fillRect(x+12,h-74,96,74);q.fillStyle='rgba(255,217,122,.55)';q.fillRect(x+24,h-56,72,26);for(let i=0;i<6;i++){q.fillStyle=i%2?'#fff':'#ff5d8f';q.fillRect(x+6+i*18,h-92,18,18);dot(x+15+i*18,h-74,9)}}
      else if(k<.8){q.fillRect(x+36,h-96,6,96);q.fillStyle='rgba(255,143,199,.25)';dot(x+39,h-106,34);q.fillStyle='#ff8fc7';dot(x+39,h-106,22);q.fillStyle='#fff';dot(x+39,h-106,14);q.fillStyle='#ff8fc7';dot(x+39,h-106,6)}
      else{dot(x+30,h,26);dot(x+58,h,34);dot(x+86,h,22)}
      x+=r(140,270);return 1;
    }
    if(kind===0){
      if(tw-x<330){x=tw;return 1}
      if(!x||k<.35||tw-x<640){
        const R=r(100,125),cx=x+R+20,cy=h-R-34;
        q.lineWidth=9;q.beginPath();q.moveTo(cx-R*.6,h);q.lineTo(cx,cy);q.lineTo(cx+R*.6,h);q.stroke();
        q.lineWidth=7;q.beginPath();q.arc(cx,cy,R,0,TAU);q.stroke();
        q.lineWidth=3;q.beginPath();q.arc(cx,cy,R*.7,0,TAU);for(let i=0;i<12;i++){const a=i*TAU/12;q.moveTo(cx,cy);q.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R)}q.stroke();
        for(let i=0;i<12;i++){const a=i*TAU/12;q.fillStyle=C[i%5];dot(cx+Math.cos(a)*R,cy+Math.sin(a)*R+8,11)}
        q.fillStyle='#ffd60a';dot(cx,cy,12);
        x+=R*2+r(70,150);
      }else{
        const w=r(440,580),fy=u=>h-8-maxH*.78*Math.sqrt(Math.sin(u*Math.PI))*(.58+.42*Math.sin(u*TAU*2.5-1.3));
        q.lineWidth=3;q.beginPath();for(let i=1;i<40;i++){const u=i/40;q.moveTo(x+u*w,fy(u));q.lineTo(x+u*w,h)}q.stroke();
        q.lineWidth=7;q.beginPath();for(let i=0;i<=80;i++){const u=i/80;q.lineTo(x+u*w,fy(u))}q.stroke();
        for(let i=0;i<3;i++){const u=.15+i*.03;q.fillStyle=C[i];dot(x+u*w,fy(u)-10,10)}
        x+=w+r(50,130);
      }
      return 1;
    }
    if(x<20)x=20;
    if(tw-x<230){x=tw;return 1}
    if(k<.45){
      const w=r(140,200),bh=r(maxH*.28,maxH*.45),top=h-bh,ax=x+w/2,ay=top-r(60,95),sg=(w+28)/6;
      q.fillRect(x,top,w,bh);tri(x-14,top+1,ax,ay,x+w+14,top+1);q.fillRect(ax-2,ay-30,4,32);
      q.fillStyle='rgba(255,255,255,.2)';for(let i=0;i<w-13;i+=28)q.fillRect(x+i,top,14,bh);
      for(let i=0;i<6;i+=2)tri(ax,ay,x-14+i*sg,top+1,x-14+(i+1)*sg,top+1);
      q.fillStyle='#ff5d8f';tri(ax+2,ay-30,ax+30,ay-22,ax+2,ay-14);
      for(let i=0;i<=w+28;i+=14){q.fillStyle=i/14%2?'#ffd97a':'#ff8fc7';dot(x-14+i,top+3,3.5)}
      x+=w+r(50,110);
    }else if(k<.75){
      const top=h-r(maxH*.3,maxH*.42);
      tri(x-8,top,x+75,top-52,x+158,top);q.fillRect(x,top,150,10);q.fillRect(x,h-14,150,14);
      for(let i=0;i<5;i++){q.fillStyle=col;q.fillRect(x+12+i*30,top,5,h-top);q.fillStyle=C[i];dot(x+14+i*30,top+(h-top)*(.45+.15*(i%2)),9)}
      q.fillStyle='#ffd60a';dot(x+75,top-56,7);
      for(let i=0;i<=150;i+=15)dot(x+i,top+5,3.5);
      x+=150+r(50,110);
    }else{
      const th=r(maxH*.7,maxH*.98),cy=h-th*r(.35,.75);
      q.fillRect(x+30,h-th,14,th);q.fillRect(x+10,h-12,54,12);
      q.fillStyle='rgba(255,255,255,.18)';for(let y=h-th+14;y<h-20;y+=24)q.fillRect(x+30,y,14,8);
      q.fillStyle='rgba(255,214,10,.25)';dot(x+37,h-th-6,26);q.fillStyle='#ffd60a';dot(x+37,h-th-6,9);
      q.fillStyle='#ff5d8f';q.fillRect(x+10,cy,54,16);
      for(let i=0;i<4;i++){q.fillStyle=C[i+1];dot(x+17+i*13,cy+20,5)}
      x+=74+r(50,110);
    }
    return 1;
  };
  const ind=()=>{
    q.fillStyle=col;
    if(kind===2){
      const k=r(0,1);
      if(k<.3)for(let i=0;i<3;i++){const bx=x+(i<2?i*32:16),by=h-(i<2?40:80);q.fillStyle=i===1?'#c9552e':i?'#e0a030':col;q.fillRect(bx,by,28,40);q.fillStyle='rgba(0,0,0,.25)';q.fillRect(bx,by+9,28,4);q.fillRect(bx,by+27,28,4)}
      else if(k<.55){q.fillRect(x+30,h-140,8,140);q.fillRect(x+62,h-140,8,140);q.strokeStyle=col;q.lineWidth=4;q.beginPath();for(let i=0;i<5;i++){q.moveTo(x+34,h-i*28);q.lineTo(x+66,h-i*28-28);q.moveTo(x+66,h-i*28);q.lineTo(x+34,h-i*28-28)}q.stroke();q.fillRect(x+18,h-152,64,14);q.fillStyle='rgba(255,90,60,.3)';dot(x+50,h-164,26);q.fillStyle='#ff5a3c';dot(x+50,h-164,8)}
      else if(k<.8)for(let i=0;i<5;i++){q.fillStyle=i%2?'#b89a6a':'#a08458';q.beginPath();q.ellipse(x+(i<3?i*36:18+(i-3)*36)+20,h-(i<3?11:31),21,12,0,0,TAU);q.fill()}
      else{const cx=x+60,cy=h-6;for(let i=0;i<10;i++){q.save();q.translate(cx,cy);q.rotate(i*TAU/10);q.fillRect(-9,-62,18,20);q.restore()}dot(cx,cy,48);q.fillStyle='#ffb92e';dot(cx,cy,14)}
      x+=r(140,270);
    }else{
      const w=Math.min(r(120,210),tw-x),bh=r(maxH*.3,maxH*.7),top=h-bh,k=r(0,1),cx=x+w*r(.15,.7),ch=r(40,maxH*.3+10);
      q.fillRect(x,top,w+1,bh);
      for(let i=0;i+40<=w;i+=40)tri(x+i,top+1,x+i,top-22,x+i+40,top+1);
      q.fillRect(cx,top-ch,18,ch+2);
      if(k>.65){const kx=x+w*.5;q.fillRect(kx,top-120,7,122);q.fillRect(kx-28,top-120,104,7);q.fillRect(kx+68,top-116,3,34);q.fillRect(kx+62,top-84,15,10)}
      q.fillStyle=kind?'#ff5a3c':'rgba(255,255,255,.3)';q.fillRect(cx,top-ch+8,18,6);q.fillRect(cx,top-ch+22,18,6);
      q.fillStyle='rgba(255,255,255,.13)';dot(cx+12,top-ch-12,11);dot(cx+26,top-ch-28,15);dot(cx+44,top-ch-46,19);
      for(let wx=x+12;wx<x+w-30;wx+=34){const v=r(0,1);q.fillStyle=v<.45?'#ffc35a':v<.6?'#ff7a3c':'rgba(255,255,255,.07)';q.fillRect(wx,top+16,22,12);if(bh>90)q.fillRect(wx,top+44,22,12)}
      q.fillStyle=col;q.fillRect(x+w,h-34,60,9);
      x+=w+r(20,60);
    }
    return 1;
  };
  const alt=()=>{
    if(bi>=6){
      const future=bi===7,light=future?'#56fff4':'#ffd48a',accent=future?'#fc6eff':'#ff995c';
      q.fillStyle=col;
      if(kind===2){
        if(future){
          q.fillRect(x+42,h-99,16,100);q.fillRect(x+8,h-131,84,53);q.fillStyle=light;q.fillRect(x+9,h-131,82,3);
          dot(x+34,h-108,6);dot(x+65,h-108,6);q.fillRect(x+43,h-96,13,3);q.fillStyle=accent;dot(x+50,h-143,5);q.fillRect(x+48,h-143,4,13);
        }else{
          q.fillRect(x+8,h-150,7,150);q.fillRect(x,h-12,23,12);tri(x-9,h-146,x+11,h-173,x+32,h-146);q.fillRect(x-3,h-147,29,36);
          q.fillStyle='#ffb14035';dot(x+11,h-130,51);q.fillStyle=light;q.fillRect(x+1,h-143,21,27);q.fillStyle=col;q.fillRect(x+10,h-143,3,28);
          q.fillRect(x,h-44,226,5);for(let i=0;i<225;i+=15){q.fillRect(x+i,h-52,4,52);tri(x+i-3,h-50,x+i+2,h-60,x+i+7,h-50)}
        }
        x+=future?280:225;return 1;
      }
      const w=future?100:80,mid=x+w/2,tower=!future&&!kind&&x%400===80,y=tower?h-288:h-r(maxH*.32,maxH*.85);
      q.fillRect(x+3,y,w-6,h-y);
      if(future){
        dot(mid,y,46);q.fillRect(mid-3,y-65,6,55);q.fillStyle=accent;dot(mid,y-64,5);q.fillRect(x+8,y,4,h-y);
        q.fillStyle=light;q.fillRect(x-2,y,104,4);q.fillRect(x-2,y+9,104,2);
        for(let i=y+23;i<h;i+=18){q.fillStyle=r(0,1)<.32?light:'#91baff66';q.fillRect(x+24,i,r(16,64),5)}
      }else{
        tri(x,y+1,mid,y-(tower?64:32),x+w,y+1);q.fillRect(x+10,y-35,11,40);q.fillRect(x+7,y-37,17,6);q.fillRect(x,y+2,w,5);
        if(tower){q.fillStyle=light;dot(mid,y+38,27);q.fillStyle=col;q.fillRect(mid-2,y+15,4,25);q.fillRect(mid,y+36,17,4);q.fillRect(x,y+70,w,6)}
        for(let i=y+(tower?96:26);i<h;i+=37)for(let j=x+16;j<x+70;j+=18){q.fillStyle=r(0,1)<.46?light:'#ffffff22';dot(j,i,6);q.fillRect(j-6,i,12,17);q.fillStyle=col;q.fillRect(j-6,i+5,12,2);q.fillRect(j-1,i-6,2,23)}
      }
      x+=w;return 1;
    }
    if(bi===3)return ind();if(bi===4)return des();if(bi===5)return fair();
    q.fillStyle=col;
    if(kind===2){
      const k=r(0,1);
      if(bi===1){
        if(k<.4){const th=r(70,110);q.fillRect(x+34,h-th,9,th);q.strokeStyle=col;q.lineWidth=5;q.lineCap='round';q.beginPath();q.moveTo(x+38,h-th+34);q.lineTo(x+8,h-th+2);q.moveTo(x+38,h-th+16);q.lineTo(x+72,h-th-12);q.moveTo(x+38,h-th+2);q.lineTo(x+28,h-th-22);q.stroke()}
        else if(k<.75){q.fillRect(x+20,h-44,34,44);dot(x+37,h-44,17);q.fillRect(x+74,h-60,8,60);q.fillRect(x+63,h-46,30,8)}
        else{q.fillRect(x+20,h-120,6,120);q.fillRect(x+12,h-124,22,6);q.fillStyle='rgba(255,120,90,.25)';dot(x+23,h-136,30);q.fillStyle='#ffb38a';dot(x+23,h-136,9)}
      }else if(k<.5){const th=r(80,125);q.fillRect(x+35,h-24,8,24);for(let i=0;i<3;i++){const y=h-20-i*th*.27,w=40-i*9;q.fillStyle=col;tri(x+39-w,y,x+39,y-th*.42,x+39+w,y);q.fillStyle=SN;tri(x+39-w*.36,y-th*.27,x+39,y-th*.42,x+39+w*.36,y-th*.27)}}
      else if(k<.8){const ch=r(40,90);q.fillRect(x+24,h-ch,30,ch);q.fillRect(x+18,h-12,42,12);q.fillStyle=SN;q.fillRect(x+20,h-ch-8,38,10)}
      else{q.fillStyle=SN;dot(x+30,h,26);dot(x+58,h,34);dot(x+86,h,22)}
      x+=r(140,270);
    }else if(bi===1){
      const w=Math.min(r(60,130),tw-x),bh=r(maxH*.4,maxH),top=h-bh,k=r(0,1);
      q.fillRect(x,top,w+1,bh);
      if(k<.55)tri(x,top+1,x+w/2,top-r(30,66),x+w+1,top+1);
      else for(let i=0;i<w-8;i+=18)q.fillRect(x+i,top-10,10,11);
      for(let wy=top+18;wy<h-16;wy+=30)for(let wx=x+10;wx<x+w-14;wx+=22){const v=r(0,1);q.fillStyle=v<.28?'#ffb347':v<.38?'#ff4d5e':'rgba(255,255,255,.06)';q.fillRect(wx,wy,9,12);tri(wx,wy+.5,wx+4.5,wy-7,wx+9,wy+.5)}
      x+=w;
    }else if(kind===0){
      if(tw-x<220){x=tw;return 1}
      const w=Math.min(r(300,480),tw-x),mh=r(maxH*.55,maxH),cx=x+w/2;
      tri(x,h,cx,h-mh,x+w,h);q.fillStyle=SN;tri(cx-w*.15,h-mh*.7,cx,h-mh,cx+w*.15,h-mh*.7);x+=w*.7;
    }else{
      const n=2+(r(0,3)|0),k=r(0,1),bh=r(maxH*.5,maxH);
      if(x+n*56>tw){x=tw;return 1}
      for(let i=0;i<n;i++){const ch=k<.5?bh:bh*r(.35,1),cx=x+i*56;q.fillStyle=col;q.fillRect(cx,h-ch,24,ch);q.fillRect(cx-5,h-ch,34,9);q.fillStyle=SN;q.fillRect(cx-5,h-ch-7,34,8)}
      if(k<.5){q.fillStyle=col;q.fillRect(x-8,h-bh-18,56*(n-1)+40,18);q.fillStyle=SN;q.fillRect(x-8,h-bh-26,56*(n-1)+40,9)}
      x+=n*56+r(60,160);
    }
    return 1;
  };
  while(x<(kind<2?tw:tw-100)){
    if(bi&&alt())continue;
    if(kind<2){
      const w=Math.min(r(60,130),tw-x),bh=r(maxH*.4,maxH),top=h-bh,k=r(0,1);
      q.fillStyle=col;q.fillRect(x,top,w+1,bh);
      if(k<.3){q.beginPath();q.moveTo(x,top+1);q.lineTo(x+w/2,top-r(20,45));q.lineTo(x+w+1,top+1);q.fill()}
      else if(k<.5)q.fillRect(x+w/2-2,top-40,4,40);
      else if(k<.65){q.beginPath();q.arc(x+w/2,top+1,w/2,Math.PI,0);q.fill()}
      for(let wy=top+14;wy<h-16;wy+=24)for(let wx=x+10;wx<x+w-14;wx+=20){const v=r(0,1);q.fillStyle=v<.3?'#ffd97a':v<.38?'#ff8fc7':'rgba(255,255,255,.07)';q.fillRect(wx,wy,9,12)}
      x+=w;
    }else{
      const k=r(0,1);q.fillStyle=col;
      if(k<.55){const th=r(60,105),cr=r(26,38);q.fillRect(x+34,h-th,10,th);dot(x+39,h-th,cr);dot(x+39-cr*.7,h-th+cr*.4,cr*.7);dot(x+39+cr*.7,h-th+cr*.4,cr*.7)}
      else if(k<.8){q.fillRect(x+20,h-120,6,120);q.fillRect(x+20,h-120,28,6);q.fillStyle='rgba(255,217,122,.22)';dot(x+46,h-106,28);q.fillStyle='#ffe9a8';dot(x+46,h-110,8)}
      else{dot(x+30,h,26);dot(x+58,h,34);dot(x+86,h,22)}
      x+=r(140,270);
    }
  }
  q.globalCompositeOperation='source-atop';const sh=q.createLinearGradient(0,0,0,h);sh.addColorStop(0,'rgba(255,255,255,.22)');sh.addColorStop(.5,'rgba(255,255,255,0)');sh.addColorStop(1,kind<2?BIO[bi].sky[3]+'66':'rgba(10,0,40,.45)');q.fillStyle=sh;q.fillRect(0,0,tw,h);
  return{c,par,tw,h};
}
function mkGround(){
  const B=BIO[bi],ls=Math.min(S,1.5),c=mkCanvas(Math.ceil(640*ls),Math.ceil(46*ls)),q=c.getContext('2d');q.scale(ls,ls);
  let s=91+bi;const r=(a,b)=>{s=s*16807%2147483647;return a+s/2147483647*(b-a)};
  const gr=q.createLinearGradient(0,0,0,46);gr.addColorStop(0,B.lay[1]);gr.addColorStop(1,B.lay[1]+'00');q.fillStyle=gr;q.fillRect(0,0,640,46);
  for(let x=0;x<640;x+=80){q.fillStyle='rgba(10,0,30,.3)';q.fillRect(x,7,3,24);q.fillStyle='rgba(255,255,255,.12)';q.fillRect(x+3,7,2,24)}
  q.fillStyle=B.edge;
  for(let x=8;x<612;x+=r(26,80)){const w=r(8,15),l=r(9,26);q.beginPath();q.arc(x+w/2,l-w/2,w/2,0,TAU);q.fill();q.fillRect(x,0,w,l-w/2)}
  q.fillRect(0,0,640,bi===2?12:7);
  q.fillStyle='rgba(255,255,255,.5)';q.fillRect(0,0,640,2.5);
  for(let x=20;x<620;x+=r(40,110)){q.fillStyle='rgba(10,0,30,.28)';q.beginPath();q.arc(x,r(24,38),r(2,4.5),0,TAU);q.fill()}
  return c;
}

const line=(a,b,c,d)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const circle=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const limb=(a,b,c,d,w,col,bx)=>{for(let i=OL?0:1;i<2;i++){g.strokeStyle=i?col:INK;g.lineWidth=i?w:w+5;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c)/2+bx,(b+d)/2,c,d);g.stroke()}};
const rr=(x,y,w,h,r)=>{g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fill()};
function star(x,y,r,rot,col){
  g.fillStyle=col;g.beginPath();
  for(let i=0;i<10;i++){const a=rot+i*TAU/10,q=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}
  g.closePath();g.fill();
}
function txt(s,x,y,size,col,al,stroke){
  g.font='700 '+size+'px Fredoka,system-ui,sans-serif';g.textAlign=al||'center';g.textBaseline='middle';
  if(stroke){g.lineJoin='round';g.lineWidth=size*.24;g.strokeStyle=stroke;g.strokeText(s,x,y+size*.08);g.strokeText(s,x,y)}
  g.fillStyle=col;g.fillText(s,x,y);
}
function drawChar(x,y,sc,c,pose,ph,rot,st,air,dir){
  const z=pose==='z',skin=z?c.zskin:c.skin,still=(pose==='cop'&&!c.run)||pose==='hang',ko=c.ko,F=c.fat||0,FR=18+F*25;OL=sc>=1;
  g.save();g.translate(x,y);
  if(rot){g.translate(0,-45*sc);g.rotate(rot);g.translate(0,45*sc)}
  st=st||1;g.scale(sc*(dir===undefined?1:dir)*(2-st),sc*st);
  if(z)g.rotate(.1+(air?-.08:Math.sin(ph)*.045));
  let s=Math.sin(ph),k=Math.cos(ph);
  if(air){s=.9;k=.6}else if(still){s=.3;k=0}
  g.lineCap='round';
  limb(-4,-24,s*14-2,-Math.max(0,k)*10-4,9,c.pants,6);limb(4,-24,-s*14+2,-Math.max(0,-k)*10-4,9,c.pants,6);
  g.fillStyle=c.shoe||INK;g.beginPath();g.ellipse(s*14+4,-Math.max(0,k)*10-3,8,5.5,0,0,TAU);g.ellipse(-s*14+8,-Math.max(0,-k)*10-3,8,5.5,0,0,TAU);g.fill();
  if(!air&&!still)g.translate(0,-Math.abs(s)*4);
  if(c.cape){g.fillStyle='#b3123a';g.beginPath();g.moveTo(-10,-52);g.lineTo(-38,-10);g.lineTo(0,-18);g.closePath();g.fill()}
  if(c===leaderLook&&power==='vampire'){
    g.save();g.translate(-12,-48);g.scale(1.55,1.4);wings(Math.sin((t-flapAt)*14),'#c83270');g.restore();
  }else if(c.hero){
    const v=Math.sin(ph*.82),r=air?clamp(L.vy/80,-13,13):0,q=-55-7*k-(tour.boost?18:0);
    g.beginPath();g.moveTo(-6,-51);g.bezierCurveTo(-28,-63+6*v,q+20,-34+r,q,-49+9*s-r);g.quadraticCurveTo(q+12,-36-r,q-3,-17+v*9-r);g.bezierCurveTo(q+15,-5-r,-31,-37+10*v,-4,-22);g.closePath();g.strokeStyle=INK;g.lineWidth=4;g.stroke();g.fillStyle=power==='freeze'?'#26c6ff':'#ff3987';g.fill();
    g.beginPath();g.moveTo(-9,-48);g.bezierCurveTo(-27,-58+6*v,q+20,-29+r,q+4,-44+9*s-r);g.strokeStyle='#fff6';g.lineWidth=3;g.stroke();star(-30,-37+v*4-r*.3,8,v*.3-1.57,'#ffe777')
  }
  if(F){const cy=-8-FR,j=Math.sin(t*17)*.018+jb,lp=[];
    for(let i=0;i<3;i++){const a=i*2.1-1+Math.sin(t*2+i)*.6,d=FR-9+Math.max(0,Math.sin(t*7+i*2.4))*9;lp.push(Math.cos(a)*d,cy+Math.sin(a)*d)}
    g.save();g.translate(0,-8);g.scale(1+j,1-j);g.translate(0,8);
    g.fillStyle=INK;circle(0,cy,FR+2.5);for(let i=0;i<6;i+=2)circle(lp[i],lp[i+1],11.5);
    g.fillStyle=c.shirt;circle(0,cy,FR);for(let i=0;i<6;i+=2)circle(lp[i],lp[i+1],9);
    g.fillStyle=skin;g.beginPath();g.arc(0,cy,FR,.42,Math.PI-.42);g.quadraticCurveTo(0,cy+FR*(.12-jb),Math.cos(.42)*FR,cy+Math.sin(.42)*FR);g.fill();g.strokeStyle='#ff9ecb';g.lineWidth=5;g.beginPath();g.moveTo(-Math.cos(.42)*FR,cy+Math.sin(.42)*FR);g.quadraticCurveTo(0,cy+FR*(.12-jb),Math.cos(.42)*FR,cy+Math.sin(.42)*FR);g.stroke();
    g.fillStyle=INK;g.beginPath();g.ellipse(FR*.12,cy+FR*.68,3.2,4.5+jb*8,0,0,TAU);g.fill();
    star(FR*.1,cy-FR*.22,FR*.3,-Math.PI/2+jb,'#ffd60a');
    if(FX){const gr=g.createRadialGradient(FR*.3,cy-FR*.4,FR*.1,0,cy,FR);gr.addColorStop(0,'rgba(255,255,255,.34)');gr.addColorStop(.55,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(30,0,70,.34)');g.fillStyle=gr;circle(0,cy,FR)}
    g.restore();
    for(const q of gul){const u=(t-q)/.38;if(u<0||u>1)continue;const b=(7+6*Math.sin(u*Math.PI))*(.7+F*.3),bx=FR*(.35+.35*Math.sin(u*Math.PI)),by=lerp(-2*FR,cy+FR*.2,u*u);g.fillStyle=INK;circle(bx,by,b+2.5);g.fillStyle=c.shirt;circle(bx,by,b);g.fillStyle='rgba(255,255,255,.4)';circle(bx+b*.25,by-b*.35,b*.35)}
    }else{g.fillStyle=INK;rr(-16.5,-54.5,33,37,12);g.fillStyle=c.shirt;rr(-14,-52,28,32,10);g.fillStyle=FX?bdG:'rgba(20,0,50,.16)';if(FX)rr(-14,-52,28,32,10);else rr(-14,-35,28,15,8);
  if(c===leaderLook&&power==='cyborg'){g.fillStyle='#93a3c0';rr(-19,-46,38,26,8);g.fillStyle='#253254';rr(-15,-42,30,18,5);g.fillStyle='#60ffff';rr(-10,-37,20,5,2)}
  else if(c.bow){g.fillStyle='#ff9ecb';g.beginPath();g.moveTo(-13,-31);g.lineTo(-24,-15);g.lineTo(24,-15);g.lineTo(13,-31);g.closePath();g.fill();star(1,-41,6,-Math.PI/2,'#ffd60a')}}
  if(F){g.save();g.translate(FR*.94-12,Math.min(0,34-1.35*FR))}g.strokeStyle=skin;g.lineWidth=8;
  if(ko){const w=Math.sin(t*30)*9;limb(-9,-46,-25,-72+w,8,skin,-4);limb(9,-46,27,-72-w,8,skin,4)}
  else if(z){const q=c.sty||0,a1=Math.sin(ph*2)*5,a2=Math.cos(ph*2)*5,x1=q===1?27:32,y1=q===1?-74+a1*2:-46+a1,x2=q===1?-24:q===2?-25:28,y2=q===1?-72+a2*2:q===2?-32+a2*2:-37+a2;limb(6,-44,x1,y1,8,skin,0);limb(q?-6:2,-40,x2,y2,8,skin,0);if(OL){g.fillStyle=INK;circle(x1+1,y1,7.6);circle(x2+1,y2,7.6)}g.fillStyle=skin;circle(x1+1,y1,5.2);circle(x2+1,y2,5.2)}
  else if(pose==='cop'&&!c.hat){line(-8,-44,-24,-68);line(8,-44,26,-68)}
  else if(pose==='cop'){line(-10,-44,-15,-30);line(8,-44,27,-60);g.fillStyle='#ff3b3b';circle(31,-71,14);g.fillStyle='#fff';g.fillRect(22,-73.5,18,5)}
  else{const w=Math.sin(ph*2)*6;line(-10,-46,-22,-74+w);line(10,-46,22,-74-w);g.fillStyle=skin;circle(-22,-75+w,5.6);circle(22,-75-w,5.6)}
  g.fillStyle=c.hair;
  if(F){g.restore();g.fillStyle=c.hair;g.translate(0,-Math.max(0,2*FR-51))}g.translate(2,-50);g.rotate(ko?Math.sin(t*22)*.2:still||air?0:Math.sin(ph*(z?1:2))*.07);g.translate(-2,50);
  if(c.hs===1){circle(-21,-62,11);circle(-27-Math.abs(s)*4,-47+s*3,7)}
  if(c.hs===3)circle(-4,-97,10);
  g.fillStyle=INK;circle(2,-70,25.6);g.fillStyle=skin;circle(2,-70,23);if(FX){g.fillStyle=hdG;circle(2,-70,23)}
  g.fillStyle=c.hair;g.beginPath();g.arc(2,-70,24.5,Math.PI*.95,Math.PI*1.8);g.closePath();g.fill();if(FX){g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=3.5;g.beginPath();g.arc(2,-70,19,Math.PI*1.25,Math.PI*1.55);g.stroke()}
  if(c.hs===2){circle(-6,-93,6);circle(3,-96,6);circle(12,-93,5)}
  g.fillStyle='rgba(255,80,150,.4)';circle(-3,-59,5);
  if(c===leaderLook&&power==='laser'&&tour.base){const m=tour.base.multiply(g.getTransform());tour.eye=[m.transformPoint({x:6,y:-71}),m.transformPoint({x:19,y:-69})]}
  g.fillStyle='#fff';circle(6,-71,z?8:6.5);circle(19,-69,z?6:5.5);
  g.strokeStyle=INK;g.lineWidth=2.6;
  if(ko){line(2,-75,10,-67);line(10,-75,2,-67);line(15.5,-72.5,22.5,-65.5);line(22.5,-72.5,15.5,-65.5)}
  else if(pose!=='panic'&&(t+(c.bs||(c.bs=.1+Math.random()*3)))%3.1<.11){g.fillStyle=skin;circle(6,-71,z?8.4:6.9);circle(19,-69,z?6.4:5.9);line(0,-70,12,-70);line(14.5,-68,23.5,-68)}
  else{g.fillStyle=INK;const px=z?1.5+Math.sin(ph*2)*1.3:-2.2;circle(6+px,-71,z?3.2:2.8);circle(19+px,-69,z?2.3:2.4);g.fillStyle='#fff';circle(7.2+px,-72.4,1.2);circle(19.9+px,-70.2,1)}
  g.fillStyle=INK;
  if(ko){g.beginPath();g.ellipse(13,-57,6.5,5,0,0,TAU);g.fill();g.fillStyle='#ff7aa8';rr(10,-58,7,11+Math.sin(t*18)*2.5,3.5)}
  else if(F&&mop<.13){for(const q of [-7,27]){g.fillStyle=INK;circle(q,-57,11.5);g.fillStyle=skin;circle(q,-57,9.2);g.fillStyle='rgba(255,80,150,.5)';circle(q,-56,5)}g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(6,-55);g.quadraticCurveTo(10,-59,13,-55);g.quadraticCurveTo(16,-52,19,-56);g.stroke()}
  else if(F){const o=3+mop*11,w=9+mop*6,q=-57+mop*7;g.beginPath();g.ellipse(12,q+1,w+6.5,o+6.5,0,0,TAU);g.fill();g.fillStyle=skin;g.beginPath();g.ellipse(12,q+1,w+4,o+4,0,0,TAU);g.fill();g.fillStyle=INK;g.beginPath();g.ellipse(12,q,w,o,0,0,TAU);g.fill();g.fillStyle='#ff7aa8';g.beginPath();g.ellipse(12,q+o*.5,w*.62,o*.42,Math.sin(t*20)*.1,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(6,q+.5-o,5,4.5);g.fillRect(13,q+.5-o,5,4.5)}
  else if(z&&ouch>0&&c!==leaderLook){g.beginPath();g.ellipse(13,-57,6.5,8,0,0,TAU);g.fill();g.fillStyle='#ff7aa8';g.beginPath();g.ellipse(13,-53.5,4,3,0,0,TAU);g.fill()}
  else if(z){g.beginPath();g.arc(12,-60,8,.15,Math.PI-.15);g.closePath();g.fill();g.fillStyle='#fff';g.fillRect(9,-59,4.5,4.5);g.fillRect(14.6,-59,4,4)}
  else{g.beginPath();g.ellipse(14,-56,4,5.5,0,0,TAU);g.fill()}
  if(pose==='panic'&&!ko){const q=ph*.5%1;g.fillStyle='#9fe3ff';circle(-22-q*16,-90+q*q*16,3.6-q*2);circle(-12-q*20,-97+q*q*14,3-q*1.6)}
  if(ko)for(let i=0;i<3;i++){const a=t*7+i*2.1;star(2+Math.cos(a)*27,-101+Math.sin(a)*7,5.5,a,'#ffd60a')}
  if(c.cape&&!z){g.fillStyle='#fff';g.fillRect(10,-57,3,7);g.fillRect(15,-57,3,7)}
  if(pose==='cop'){g.strokeStyle=INK;g.lineWidth=3.5;line(-2,-83,11,-78);line(27,-81,15,-77)}
  if(c.bot){g.strokeStyle='#8b97b3';g.lineWidth=4;line(2,-93,2,-108);g.fillStyle='#ff3b3b';circle(2,-111,5.5);g.fillStyle='rgba(76,201,240,.4)';rr(-4,-80,32,17,8)}
  if(c.witch){g.fillStyle='#3a1463';g.beginPath();g.moveTo(-18,-88);g.lineTo(-2,-130);g.lineTo(24,-90);g.closePath();g.fill();rr(-28,-93,62,9,4);g.fillStyle='#ffd60a';g.fillRect(-9,-100,24,5)}
  if(c.beak){g.fillStyle='#ff9f1c';g.beginPath();g.moveTo(22,-66);g.lineTo(41,-60);g.lineTo(22,-54);g.closePath();g.fill()}
  if(c.big){g.fillStyle='#ffd60a';g.beginPath();g.moveTo(-16,-86);g.lineTo(-24,-112);g.lineTo(-4,-92);g.closePath();g.moveTo(10,-93);g.lineTo(24,-114);g.lineTo(24,-88);g.closePath();g.fill()}
  if(c.helm){g.fillStyle=INK;g.beginPath();g.arc(2,-86,27,Math.PI,0);g.fill();g.fillStyle=c.helm;g.beginPath();g.arc(2,-86,24.5,Math.PI,0);g.fill();rr(-25,-90,58,8,4);g.fillStyle='rgba(255,255,255,.35)';circle(-8,-100,5)}
  if(c.yeti){g.fillStyle='#7fd0ff';circle(-14,-92,6);circle(18,-90,6)}
  if(c.hat){g.fillStyle='#1d2f6f';g.beginPath();g.arc(2,-86,22,Math.PI,0);g.fill();rr(2,-90,32,7,3);g.fillStyle='#ffd60a';circle(10,-97,4.5)}
  if(c.mum){g.strokeStyle='rgba(120,96,50,.55)';g.lineWidth=2.5;line(-19,-83,23,-80);line(-20,-60,-6,-55);line(-12,-45,12,-41);line(-12,-30,12,-34);g.strokeStyle=c.shirt;g.lineWidth=5;line(-18,-64,-30,-50+Math.sin(ph)*4)}
  if(c.cow){g.fillStyle=INK;g.beginPath();g.ellipse(2,-88,37,8.5,0,0,TAU);g.fill();rr(-15,-113,34,27,9);g.fillStyle='#9a6431';g.beginPath();g.ellipse(2,-88,34,6,0,0,TAU);g.fill();rr(-12,-110,28,23,7);g.fillStyle='#ffd60a';g.fillRect(-12,-96,28,4);g.fillStyle='#d3223f';g.beginPath();g.moveTo(-8,-52);g.lineTo(14,-52);g.lineTo(3,-40);g.fill()}
  if(c.clown){g.fillStyle=c.hair;circle(-21,-76,10);circle(24,-82,8);g.fillStyle='#ff2e4d';circle(15,-62.5,5.5);g.fillStyle='rgba(255,255,255,.55)';circle(13.5,-64.5,1.8)}
  if(c.top){g.fillStyle=INK;rr(-25,-94,56,9,4);rr(-13,-123,32,32,5);g.fillStyle='#d3223f';g.fillRect(-13,-101,32,6);g.strokeStyle=INK;g.lineWidth=3;line(4,-62,12,-64);line(12,-64,22,-61)}
  if(c.crown){g.fillStyle='#ffd60a';g.beginPath();g.moveTo(-10,-90);g.lineTo(-13,-113);g.lineTo(-4,-101);g.lineTo(4,-118);g.lineTo(11,-101);g.lineTo(20,-113);g.lineTo(18,-90);g.closePath();g.fill();g.fillStyle='#ff4d9d';circle(4,-97,3.5)}
  if(c===leaderLook&&power==='vampire'){
    g.fillStyle=INK;rr(3,-61,19,8,4);g.fillStyle='#fff';for(const j of [5,15]){g.beginPath();g.moveTo(j,-60);g.lineTo(j+5,-60);g.lineTo(j+2,-50);g.fill()}
  }
  if(c===leaderLook&&power==='cyborg'){
    g.fillStyle='#a3b6d2';rr(-24,-79,19,19,6);g.fillStyle='#445073';circle(-15,-70,6);g.fillStyle='#5efcff';circle(-15,-70,3);g.save();g.translate(10,-70);visor();g.restore();
  }
  if(c.bow){g.translate(-18,-86);g.rotate(Math.sin(ph*1.07)*.18+(air?.17:0));g.scale(1+.09*Math.cos(ph),1-.09*Math.cos(ph));g.translate(18,86);g.fillStyle='#ff9ecb';g.beginPath();g.moveTo(-18,-86);g.lineTo(-34,-97);g.lineTo(-33,-75);g.closePath();g.moveTo(-18,-86);g.lineTo(-6,-100);g.lineTo(-3,-80);g.closePath();g.fill();g.fillStyle='#fff';circle(-18,-86,5)}
  g.restore();
}
function drawCar(){
  const b=Math.sin(t*22)>0;
  g.globalAlpha=.28;g.fillStyle=b?'#ff3b3b':'#4c7dff';circle(0,-90,40);g.globalAlpha=1;
  g.fillStyle=INK;rr(-45.5,-85.5,93,43,17);rr(-81.5,-57.5,163,49,17);g.fillStyle='#e9ecff';rr(-42,-82,86,36,14);
  g.fillStyle='#7fd8ff';rr(-34,-76,32,22,6);rr(6,-76,30,22,6);
  g.fillStyle='#fff';rr(-78,-54,156,42,14);
  g.fillStyle='#2f55ff';g.fillRect(-78,-38,156,10);g.fillStyle=shG;rr(-78,-54,156,42,14);
  star(8,-33,9,-Math.PI/2,'#ffd60a');
  g.fillStyle='#1b1030';circle(-46,-13,15);circle(46,-13,15);
  g.fillStyle='#cfd3ff';circle(-46,-13,6);circle(46,-13,6);
  g.fillStyle=b?'#ff3b3b':'#4c7dff';rr(-15,-94,14,13,4);
  g.fillStyle=b?'#4c7dff':'#ff3b3b';rr(1,-94,14,13,4);
  g.fillStyle='#ffe98a';circle(-73,-42,5);
}
function drawBarrier(){
  g.fillStyle=INK;rr(-45,-65,91,28,6);g.fillRect(-35,-52,12,52);g.fillRect(23,-52,12,52);g.fillStyle='#6a5a8f';g.fillRect(-32,-52,6,52);g.fillRect(26,-52,6,52);
  for(let i=0;i<6;i++){g.fillStyle=i%2?'#fff':'#ff7a1a';g.fillRect(-42+i*14,-62,14.5,22)}
  g.fillStyle=Math.sin(t*10)>0?'#ffd60a':'#a37b00';circle(-36,-69,6);circle(36,-69,6);
}
function drawDino(ph,air){
  const s=air?.7:Math.sin(ph),k=air?-.5:Math.cos(ph),b=.3+.25*Math.sin(t*13);
  g.lineCap='round';g.lineJoin='round';
  g.strokeStyle='#8a5cff';g.lineWidth=36;g.beginPath();g.moveTo(-40,-98);g.quadraticCurveTo(-120,-104,-168,-62+s*14);g.stroke();
  g.strokeStyle='#6a3fe0';g.lineWidth=27;line(-24,-72,-24+s*40,-14-Math.max(0,k)*24);
  g.fillStyle='#ffd60a';for(let i=0;i<5;i++){const x=-62+i*23,y=-146-i*5;g.beginPath();g.moveTo(x-12,y+8);g.lineTo(x,y-22);g.lineTo(x+12,y+8);g.fill()}
  g.fillStyle='#8a5cff';g.beginPath();g.ellipse(-5,-106,74,57,-.25,0,TAU);g.fill();g.fillStyle=shG;g.fill();
  g.fillStyle='#ffe9a8';g.beginPath();g.ellipse(16,-88,44,33,-.25,0,TAU);g.fill();
  g.strokeStyle='#8a5cff';g.lineWidth=29;line(12,-68,12-s*40,-14-Math.max(0,-k)*24);
  g.lineWidth=46;line(40,-132,72,-176);
  g.save();g.translate(66,-168);g.rotate(b);g.fillStyle='#6a3fe0';rr(0,-6,80,24,11);g.fillStyle='#ff8fb0';rr(10,-6,60,8,4);g.restore();
  g.fillStyle='#8a5cff';rr(50,-218,102,58,26);
  g.fillStyle='#fff';for(let i=0;i<4;i++){g.beginPath();g.moveTo(92+i*14,-162);g.lineTo(99+i*14,-149);g.lineTo(106+i*14,-162);g.fill()}
  circle(88,-198,14);g.fillStyle=INK;circle(93,-197,6.5);circle(140,-202,3);
  g.fillStyle='rgba(255,80,150,.45)';circle(72,-180,8);
  g.strokeStyle='#8a5cff';g.lineWidth=11;line(50,-114,72,-102+s*6);
  g.fillStyle='#ff5d8f';rr(-40,-170,60,20,10);
}
function drawUni(ph,air){
  const s=air?.8:Math.sin(ph),k=air?-.4:Math.cos(ph);
  g.lineCap='round';g.lineJoin='round';
  ['#ff5d8f','#ffd60a','#4cc9f0'].forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=11;g.beginPath();g.moveTo(-58,-96+i*9);g.quadraticCurveTo(-112,-100+i*12,-126,-50+i*10+s*10);g.stroke()});
  g.strokeStyle='#e6d9ff';g.lineWidth=17;line(-40,-66,-40+s*34,-12-Math.max(0,k)*20);line(34,-66,34-s*34,-12-Math.max(0,-k)*20);
  g.fillStyle='#fff';g.beginPath();g.ellipse(-4,-88,62,38,0,0,TAU);g.fill();
  g.strokeStyle='#fff';g.lineWidth=18;line(-28,-64,-28-s*34,-12-Math.max(0,-k)*20);line(44,-64,44+s*34,-12-Math.max(0,k)*20);
  g.lineWidth=34;line(42,-104,70,-150);
  g.fillStyle='#fff';rr(52,-186,78,46,22);
  g.fillStyle='#ffd60a';g.beginPath();g.moveTo(84,-184);g.lineTo(106,-234);g.lineTo(101,-182);g.fill();
  g.fillStyle='#ff5d8f';circle(52,-176,14);g.fillStyle='#b388ff';circle(40,-154,14);g.fillStyle='#4cc9f0';circle(34,-130,13);
  g.fillStyle=INK;circle(98,-168,6);g.fillStyle='#fff';circle(100,-170,2);g.fillStyle='rgba(255,80,150,.5)';circle(112,-154,7);
  g.fillStyle='#ffe3f4';g.beginPath();g.moveTo(-10,-104);g.lineTo(-62,-150-s*26);g.lineTo(-22,-152-s*20);g.lineTo(18,-108);g.fill();
  g.fillStyle='#b388ff';rr(-34,-128,56,16,8);
}
function drawTrain(ph){
  const s=Math.sin(ph),k=Math.cos(ph),b=Math.abs(Math.sin(t*16))*3;
  g.lineCap='round';
  g.fillStyle='rgba(255,241,201,.16)';g.beginPath();g.moveTo(112,-116);g.lineTo(430,-200);g.lineTo(430,-8);g.fill();
  g.fillStyle=INK;rr(-100,-166,90,70,14);rr(-98,-108,206,86,22);rr(44,-164-b,48,62,8);circle(96,-62,39);
  g.fillStyle='#8df25c';rr(-94,-150,78,56,10);
  g.fillStyle='#ff5d8f';rr(-104,-162,98,16,8);
  g.fillStyle=INK;rr(-82,-138,54,32,8);
  g.fillStyle='#fff';circle(-64,-122,7);circle(-46,-122,7);g.fillStyle=INK;circle(-62,-122,3);circle(-44,-122,3);
  g.fillStyle='#7b3fe4';rr(-94,-104,198,78,18);g.fillStyle=shG;rr(-94,-104,198,78,18);
  g.fillStyle='rgba(255,255,255,.16)';rr(-84,-98,150,14,7);
  g.fillStyle='#ffd60a';g.fillRect(-14,-104,9,78);g.fillRect(30,-104,9,78);
  g.fillStyle='#ff5d8f';g.beginPath();g.moveTo(52,-104);g.lineTo(48,-150-b);g.lineTo(88,-150-b);g.lineTo(84,-104);g.fill();
  g.fillStyle='#ffd60a';rr(42,-160-b,52,12,6);circle(8,-106,13);
  g.fillStyle='#fff1c9';circle(108,-116,11);
  g.fillStyle='#8df25c';circle(96,-62,36);
  g.fillStyle='#fff';circle(86,-72,11);circle(110,-70,9);g.fillStyle=INK;circle(89,-72,4.5);circle(112,-70,3.5);
  g.beginPath();g.arc(98,-52,13,.1,Math.PI-.1);g.closePath();g.fill();g.fillStyle='#fff';g.fillRect(91,-51,6,6);g.fillRect(100,-51,6,6);
  g.fillStyle='rgba(255,80,150,.45)';circle(72,-52,7);
  g.fillStyle='#ffd60a';g.beginPath();g.moveTo(100,-30);g.lineTo(146,-2);g.lineTo(86,-2);g.fill();
  for(let i=-62;i<60;i+=56){g.fillStyle=INK;circle(i,-24,25);g.fillStyle='#ff5d8f';circle(i,-24,19);g.strokeStyle=INK;g.lineWidth=4;line(i-k*17,-24-s*17,i+k*17,-24+s*17);line(i+s*17,-24-k*17,i-s*17,-24+k*17);g.fillStyle='#ffd60a';circle(i,-24,7)}
  g.strokeStyle='#e9ecff';g.lineWidth=7;line(-62+k*12,-24+s*12,50+k*12,-24+s*12);
}
function drawWagon(i){
  const n=Math.min(3,army-i*3);
  for(let j=0;j<n;j++){const x=-36+j*36,y=-98-Math.abs(Math.sin(t*9+j*1.7+i))*10;g.fillStyle=INK;circle(x,y,19);g.fillStyle=ZSKIN[(i+j)%5];circle(x,y,16.5);g.fillStyle='#fff';circle(x+2,y-2,5.5);circle(x+11,y-1,4.5);g.fillStyle=INK;circle(x+3.5,y-2,2.4);circle(x+12,y-1,2);g.fillRect(x+2,y+7,10,3)}
  g.fillStyle=INK;rr(-66,-90,132,70,14);g.fillRect(64,-40,22,7);
  g.fillStyle=SHIRT[(i*3+1)%8];rr(-62,-86,124,62,11);
  g.fillStyle='rgba(20,0,50,.18)';rr(-62,-52,124,28,11);
  g.fillStyle='#ffd60a';g.fillRect(-62,-74,124,7);star(0,-46,13,-Math.PI/2,'#fff');
  for(let x=-36;x<40;x+=72){g.fillStyle=INK;circle(x,-18,19);g.fillStyle='#ff5d8f';circle(x,-18,13);g.fillStyle='#ffd60a';circle(x,-18,5)}
}
function drawBall(x,y,R,a){
  g.save();g.translate(x,y-R);g.rotate(a);g.lineCap='round';g.lineWidth=R*.13;
  for(let i=0;i<8;i++){const q=i*TAU/8;g.strokeStyle=ZSKIN[i%5];line(Math.cos(q)*R*.9,Math.sin(q)*R*.9,Math.cos(q+.2)*R*1.2,Math.sin(q+.2)*R*1.2)}
  g.fillStyle='#5fd38a';circle(0,0,R);g.fillStyle='rgba(255,255,255,.18)';circle(-R*.3,-R*.3,R*.45);
  for(let i=0;i<6;i++){
    const q=i*TAU/6,cx=Math.cos(q)*R*.6,cy=Math.sin(q)*R*.6;
    g.fillStyle=ZSKIN[i%5];circle(cx,cy,R*.27);g.fillStyle='#fff';circle(cx-R*.09,cy-R*.03,R*.09);circle(cx+R*.1,cy-R*.03,R*.075);
    g.fillStyle=INK;circle(cx-R*.08,cy-R*.03,R*.04);circle(cx+R*.11,cy-R*.03,R*.033);g.fillRect(cx-R*.08,cy+R*.1,R*.17,R*.05);
  }
  g.restore();
}
function drawAlt(k,b){
  if(b===4){
    g.lineCap='round';g.lineJoin='round';
    if(k==='bar'){
      for(let i=0;i<2;i++){g.strokeStyle=i?'#3fae5a':INK;g.lineWidth=i?24:30;line(0,-12,0,-56);g.lineWidth=i?13:19;g.beginPath();g.moveTo(0,-24);g.lineTo(-30,-24);g.lineTo(-30,-44);g.moveTo(0,-34);g.lineTo(30,-34);g.lineTo(30,-58);g.stroke()}
      g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=4;line(5,-14,5,-56);line(-27,-30,-27,-44);line(33,-40,33,-58);
      g.fillStyle=INK;circle(0,-70,10.5);g.fillStyle='#ff5d8f';circle(0,-70,8);g.fillStyle='#ffd60a';circle(0,-70,3.5);
      g.fillStyle='#fff';circle(-5,-46,5.5);circle(6,-46,5.5);g.fillStyle=INK;circle(-6.5,-45.5,2.6);circle(4.5,-45.5,2.6);g.strokeStyle=INK;g.lineWidth=3;line(-11,-54,-2,-50);line(12,-54,3,-50);
      return;
    }
    const w=Math.sin(t*16)*4,sg=[[-18,-30,25],[12,-32,27],[40,-30,22],[60,-46,15],[68,-66,13],[60,-84,12],[44,-93,11]];
    g.strokeStyle=INK;g.lineWidth=8;for(let i=0;i<4;i++){const x=-22+i*20;line(x,-16,x-8+(i%2?w:-w),-3)}
    g.lineWidth=17;line(-34,-26,-60,-20);line(-32,-42,-54,-54+w);
    g.fillStyle=INK;for(const s of sg)circle(s[0],s[1],s[2]+3);circle(-64,-20,19);circle(-58,-56+w,17);
    g.beginPath();g.moveTo(42,-108);g.lineTo(17,-88);g.lineTo(44,-80);g.fill();
    g.strokeStyle='#e8622c';g.lineWidth=11;line(-34,-26,-60,-20);line(-32,-42,-54,-54+w);
    g.fillStyle='#ffd60a';g.beginPath();g.moveTo(40,-103);g.lineTo(23,-88);g.lineTo(42,-85);g.fill();
    g.fillStyle='#ff7a3c';for(const s of sg)circle(s[0],s[1],s[2]);
    g.fillStyle='#e8622c';circle(-64,-20,16);circle(-58,-56+w,14);
    g.fillStyle=INK;g.beginPath();g.moveTo(-82,-27);g.lineTo(-66,-20);g.lineTo(-82,-13);g.fill();g.beginPath();g.moveTo(-74,-64+w);g.lineTo(-60,-56+w);g.lineTo(-74,-49+w);g.fill();
    g.fillStyle='rgba(255,255,255,.25)';circle(6,-44,10);circle(-24,-40,8);circle(64,-70,5);
    g.fillStyle='#fff';circle(-30,-36,8);circle(-12,-38,8);g.fillStyle=INK;circle(-33,-35,3.6);circle(-15,-37,3.6);
    g.strokeStyle=INK;g.lineWidth=4;line(-40,-47,-25,-41);line(-2,-49,-17,-43);
    return;
  }
  if(b===5){
    if(k==='bar'){
      const pc=[[-24,-58,12],[-5,-64,14],[15,-62,13],[28,-56,10],[4,-76,10]];
      g.fillStyle=INK;for(const p of pc)circle(p[0],p[1]+Math.sin(t*9+p[0])*1.5,p[2]+3);
      pc.forEach((p,i)=>{g.fillStyle=i%2?'#ffe9a8':'#fff8dc';circle(p[0],p[1]+Math.sin(t*9+p[0])*1.5,p[2])});
      g.fillStyle=INK;g.beginPath();g.moveTo(-38,-56);g.lineTo(38,-56);g.lineTo(29,3);g.lineTo(-29,3);g.fill();
      for(let i=0;i<5;i++){g.fillStyle=i%2?'#fff':'#ff3b5c';g.beginPath();g.moveTo(-34+i*13.6,-53);g.lineTo(-34+(i+1)*13.6,-53);g.lineTo(-26+(i+1)*10.4,0);g.lineTo(-26+i*10.4,0);g.fill()}
      g.fillStyle='rgba(30,0,70,.18)';g.beginPath();g.moveTo(-30,-26);g.lineTo(30,-26);g.lineTo(26,0);g.lineTo(-26,0);g.fill();
      g.fillStyle='#ffd60a';circle(0,-28,12);star(0,-28,8,-Math.PI/2,'#ff3b5c');
      return;
    }
    const bl=Math.sin(t*20)>0;
    g.lineCap='round';g.strokeStyle=INK;g.lineWidth=5;line(56,-58,66,-116);star(66,-118,bl?13:9,t*9,'#ffd60a');
    g.fillStyle=INK;rr(26,-92,40,44,12);g.fillStyle='#0f8f96';rr(29,-89,34,40,10);
    g.fillStyle=INK;circle(2,-82,21.5);circle(19,-91,13.5);circle(7,-103,11.5);
    g.fillStyle='#ff5a3c';circle(19,-91,11);circle(7,-103,9);
    g.fillStyle='#fff4ee';circle(2,-82,19);
    g.fillStyle=INK;circle(-9,-86,3.2);circle(3,-87,3.2);g.lineWidth=3;line(-16,-94,-5,-90);line(11,-95,0,-91);g.beginPath();g.arc(-4,-75,7,.2,Math.PI-.2);g.fill();
    g.fillStyle='#ff2e4d';circle(-13,-80,5.5);
    g.fillStyle=INK;rr(-80,-64,160,56,26);g.fillStyle='#19c2c9';rr(-76,-60,152,48,22);
    g.fillStyle='#ffd60a';g.fillRect(-76,-42,152,7);g.fillStyle=shG;rr(-76,-60,152,48,22);
    g.fillStyle='#fff';circle(22,-38,13);star(22,-38,9,-Math.PI/2,'#ff5d8f');
    g.fillStyle='#ffe98a';circle(-66,-49,6);
    g.fillStyle=INK;rr(-88,-26,176,27,13);g.fillStyle='#3a2a5a';rr(-85,-23,170,21,10);g.fillStyle='rgba(255,255,255,.3)';rr(-76,-20,152,4,2);
    return;
  }
  if(b===3){
    if(k==='bar'){for(let i=0;i<2;i++){const x=-40+i*42;g.fillStyle=INK;rr(x-2,-64,42,66,9);g.fillStyle=i?'#d9482b':'#e0a030';rr(x,-62,38,62,7);g.fillStyle='rgba(20,0,50,.25)';g.fillRect(x,-46,38,6);g.fillRect(x,-22,38,6)}g.fillStyle=Math.sin(t*12)>0?'#ffd60a':'#ff7a1a';g.beginPath();g.moveTo(-34,-62);g.lineTo(-20,-88-Math.sin(t*20)*6);g.lineTo(-6,-62);g.fill();return}
    const rc=Math.sin(t*9)*3;
    g.lineCap='round';g.strokeStyle=INK;g.lineWidth=20;line(-26,-78,-88+rc,-84);g.strokeStyle='#55703a';g.lineWidth=13;line(-26,-78,-88+rc,-84);
    g.fillStyle=INK;rr(-84,-36,166,38,19);rr(-74,-66,146,42,16);rr(-40,-102,84,46,20);
    g.fillStyle='#6f8f3f';rr(-70,-62,138,36,13);g.fillStyle='#8fb04e';rr(-36,-98,76,40,17);
    g.fillStyle='#fff';circle(-18,-80,9);circle(4,-80,9);g.fillStyle=INK;circle(-21,-79,4);circle(1,-79,4);g.strokeStyle=INK;g.lineWidth=4;line(-28,-92,-12,-86);line(14,-92,-2,-86);
    star(40,-44,10,-Math.PI/2,'#ffd60a');
    g.fillStyle='#2e2822';rr(-80,-32,158,30,15);
    for(let i=0;i<5;i++){g.fillStyle='#b8bfa0';circle(-58+i*29,-17,9);g.fillStyle='#2e2822';circle(-58+i*29+Math.cos(t*14)*4,-17+Math.sin(t*14)*4,2.5)}
    g.fillStyle='#ff5a3c';circle(-66,-52,5);
    return;
  }
  if(k==='bar'){
    if(b===1){g.fillStyle='#1a0d24';g.fillRect(-42,-42,84,6);g.fillRect(-42,-14,84,6);for(let i=0;i<6;i++){const x=-39+i*15;g.fillRect(x,-58,5,58);g.beginPath();g.moveTo(x-4,-56);g.lineTo(x+2.5,-74);g.lineTo(x+9,-56);g.fill()}g.fillStyle='#ff4d5e';circle(0,-28,8)}
    else for(let i=0;i<4;i++){const x=-36+i*24,q=44+(i%2)*28;g.fillStyle=i%2?'#bfeaff':'#7fd0ff';g.beginPath();g.moveTo(x-15,0);g.lineTo(x,-q);g.lineTo(x+15,0);g.fill();g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.moveTo(x-4,-q*.45);g.lineTo(x,-q);g.lineTo(x+5,-q*.4);g.fill()}
  }else if(b===1){
    g.fillStyle='#1a0d24';circle(-46,-18,19);circle(40,-18,19);
    g.fillStyle='#3a1242';rr(-76,-88,132,62,14);g.fillStyle='#b3123a';rr(-80,-92,140,14,7);
    g.fillStyle=Math.sin(t*9)>0?'#ffd97a':'#ffb347';rr(-60,-70,34,30,8);rr(-12,-70,34,30,8);
    g.fillStyle='#b3123a';circle(-46,-18,7);circle(40,-18,7);g.fillStyle='#ffd60a';circle(-70,-60,6);
  }else{
    g.fillStyle='#fff';circle(0,-48,48);
    g.save();g.translate(0,-48);g.rotate(-t*7);g.fillStyle='#cfe6fa';circle(-18,-14,11);circle(20,16,14);circle(6,-30,7);g.restore();
    g.fillStyle=INK;circle(-22,-52,6);circle(-2,-52,6);g.strokeStyle=INK;g.lineWidth=4;g.lineCap='round';line(-32,-64,-14,-58);line(8,-64,-8,-58);
  }
}
function drawBld(e,x0,y0){
  const b=e.b||0;
  g.fillStyle=BLD[b];g.fillRect(x0,y0,e.w,e.top);
  g.beginPath();g.moveTo(x0-e.rmp,GY);g.lineTo(x0-40,y0);g.lineTo(x0+1,y0);g.lineTo(x0+1,GY);g.fill();
  if(b===5){g.fillStyle='rgba(255,255,255,.32)';for(let i=x0+29;i<x0+e.w-45;i+=78)g.fillRect(i,y0,40,e.top)}
  if(b===4){g.fillStyle='rgba(90,40,10,.2)';for(let i=y0+40;i<GY-6;i+=36)g.fillRect(x0,i,e.w,4)}
  g.fillStyle='rgba(0,0,20,.22)';g.fillRect(x0,y0+18,e.w,e.top-18);
  g.fillStyle=b===2?'rgba(255,255,255,.55)':'#ffd97a';
  {const wc=g.fillStyle;for(let wx=x0+34;wx<x0+e.w-50;wx+=78)for(let wy=y0+48;wy<GY-56;wy+=74){g.fillStyle=INK;rr(wx-3,wy-3,36,44,6);g.fillStyle=wc;rr(wx,wy,30,38,4);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(wx+4,wy+4,8,13)}}
  for(let i=1;i<4;i++)star(x0-e.rmp+(e.rmp-40)*i/4+34,GY-e.top*i/4+16,10,t*3+i,'#ffd60a');
  g.fillStyle=INK;rr(x0-47,y0-9,e.w+56,26,12);g.fillStyle=ROOF[b];rr(x0-44,y0-6,e.w+50,20,9);
  if(b===1)for(let i=x0;i<x0+e.w-20;i+=52)g.fillRect(i,y0-18,26,14);
}
function drawHop(b){
  g.fillStyle=INK;circle(-14,-4,8);circle(14,-4,8);circle(0,-34,34);
  g.fillStyle=['#ff7a1a','#b23bd6','#59b8ff','#d9482b','#3fae5a','#ff4d9d'][b||0];
  for(let i=-1;i<2;i++){g.beginPath();g.moveTo(i*20-11,-54);g.lineTo(i*20,-82-(i?0:8));g.lineTo(i*20+11,-54);g.fill()}
  circle(0,-34,31);g.fillStyle='rgba(255,255,255,.25)';circle(-10,-47,11);
  g.fillStyle='#fff';circle(-12,-38,9);circle(10,-38,9);g.fillStyle=INK;circle(-14,-37,4);circle(8,-37,4);
  g.strokeStyle=INK;g.lineWidth=4;g.lineCap='round';line(-23,-51,-5,-45);line(21,-51,3,-45);
  g.beginPath();g.arc(-2,-22,10,0,Math.PI);g.fill();g.fillStyle='#fff';g.fillRect(-8,-22,5,5);g.fillRect(1,-22,5,5);
}
function bldFx(e,x0,y0){
  const rx=x0-e.rmp,dx=e.rmp-40,fx=x0+e.w-80;
  g.lineCap='round';g.lineJoin='round';g.lineWidth=7;
  ['#ff5d8f','#ffd60a','#4cc9f0'].forEach((c,i)=>{g.strokeStyle=c;line(rx+8+i*11,GY-3,x0-32+i*11,y0+6)});
  g.strokeStyle='#fff';g.lineWidth=6;
  for(let i=0;i<4;i++){const p=(i+t*1.8%1)/4,px=rx+dx*p+58,py=GY-e.top*p+22;g.globalAlpha=Math.sin(p*Math.PI);g.beginPath();g.moveTo(px-11,py+9);g.lineTo(px,py-7);g.lineTo(px+11,py+9);g.stroke()}
  g.globalAlpha=1;
  if(e.cl)for(let wx=x0+34;wx<x0+e.w-50&&wx<L.x+20;wx+=78)for(let wy=y0+48;wy<GY-56;wy+=74){g.fillStyle='#8dff5a';rr(wx,wy,30,38,6);g.fillStyle='#fff';circle(wx+9,wy+16,6);circle(wx+21,wy+16,6);g.fillStyle=INK;circle(wx+10,wy+16,2.6);circle(wx+22,wy+16,2.6);g.fillRect(wx+9,wy+27,12,3)}
  for(let i=x0-26,j=0;i<x0+e.w;i+=46,j++){g.fillStyle=(j+(t*5|0))%2?'#ffd60a':'#ff5d8f';circle(i,y0+4,5)}
  g.fillStyle='#e9ecff';g.fillRect(fx,y0-100,5,96);
  g.fillStyle=e.cl>1?'#8dff5a':'#ff5d8f';g.beginPath();g.moveTo(fx+5,y0-100);g.lineTo(fx+62,y0-82+Math.sin(t*7)*5);g.lineTo(fx+5,y0-62);g.fill();
  if(e.cl>1){g.fillStyle=INK;circle(fx+20,y0-84,3.5);circle(fx+33,y0-83,3)}
}
function drawFly(v){
  if(v===2){
    const rw=Math.abs(Math.sin(t*40))*70+14;
    g.lineCap='round';g.strokeStyle=INK;g.lineWidth=4;line(0,24,0,58);g.beginPath();g.arc(0,70,12,Math.PI*.9,Math.PI*2.1);g.stroke();
    g.fillStyle='#55703a';rr(20,-16,84,12,6);g.beginPath();g.moveTo(92,-34);g.lineTo(108,-34);g.lineTo(104,-6);g.lineTo(92,-6);g.fill();
    g.fillStyle='#6f8f3f';g.beginPath();g.ellipse(0,0,52,30,0,0,TAU);g.fill();
    g.fillStyle='#9fe3ff';g.beginPath();g.ellipse(-22,-4,24,18,0,0,TAU);g.fill();
    star(24,2,9,-Math.PI/2,'#ffd60a');
    g.fillStyle='#3f5229';g.fillRect(-4,-40,8,12);rr(-rw,-44,rw*2,6,3);rr(-34,32,68,6,3);
    g.fillStyle='#fff';circle(-30,0,6);circle(-14,0,6);g.fillStyle=INK;circle(-32,0,2.8);circle(-16,0,2.8);g.strokeStyle=INK;g.lineWidth=3;line(-38,-9,-26,-5);line(-8,-9,-20,-5);
    return;
  }
  if(v){
    const fw=Math.sin(t*12)*30;
    g.fillStyle='#2b2140';g.beginPath();g.moveTo(-10,-10);g.lineTo(30,-70-fw);g.lineTo(84,-40-fw*.6);g.lineTo(40,6);g.fill();
    g.fillStyle='#4a3a6b';g.beginPath();g.ellipse(6,0,46,30,0,0,TAU);g.fill();
    g.beginPath();g.moveTo(40,-8);g.lineTo(80,-16);g.lineTo(74,10);g.fill();
    g.lineCap='round';g.strokeStyle='#ff9f1c';g.lineWidth=5;line(-4,26,-8,42);line(12,26,10,42);
    g.strokeStyle='#ff9eb5';g.lineWidth=13;g.beginPath();g.moveTo(-30,-8);g.quadraticCurveTo(-52,-14,-52,-34);g.stroke();
    g.fillStyle='#fff';circle(-30,-8,13);g.fillStyle='#ff9eb5';circle(-54,-40,15);
    g.fillStyle='#ffb703';g.beginPath();g.moveTo(-66,-46);g.lineTo(-92,-36);g.lineTo(-82,-24);g.lineTo(-64,-32);g.fill();
    g.fillStyle='#fff';circle(-58,-44,6);g.fillStyle=INK;circle(-60,-44,2.8);g.strokeStyle=INK;g.lineWidth=3;line(-66,-53,-52,-49);
  }else{
    const fw=Math.sin(t*24)*22;
    g.fillStyle='#3b1466';
    for(let d=-1;d<2;d+=2){g.beginPath();g.moveTo(8*d,0);g.lineTo(60*d,-20-fw);g.lineTo(46*d,4);g.lineTo(32*d,-4);g.lineTo(20*d,12);g.closePath();g.fill();g.beginPath();g.moveTo(18*d,-12);g.lineTo(14*d,-38);g.lineTo(4*d,-18);g.fill()}
    g.fillStyle='#5a23a0';circle(0,0,22);
    g.fillStyle='#ffd60a';circle(-9,-3,6.5);circle(7,-3,6.5);g.fillStyle=INK;circle(-11,-3,2.8);circle(5,-3,2.8);
    g.fillStyle='#fff';g.beginPath();g.moveTo(-8,8);g.lineTo(-5,17);g.lineTo(-2,8);g.moveTo(1,8);g.lineTo(4,17);g.lineTo(7,8);g.fill();
  }
}
function drawBox(v){
  if(v===3){
    for(const x of [-24,24]){oval(x,-8,10,10,'#5a3d8a',4);oval(x,-8,3,3,'#ffd60a')}
    pipe(-32,-40,-32,-92,8,INK);pipe(32,-40,32,-92,8,INK);pipe(-32,-40,-32,-92,3,'#fff1c9');pipe(32,-40,32,-92,3,'#fff1c9');
    pill(-42,-46,84,34,8,'#d9803f');g.fillStyle='rgba(60,20,0,.22)';g.fillRect(-38,-29,76,4);
    for(let i=0;i<5;i++)oval(-29+i*14.5,-51-(i%2)*7,8.5,8.5,['#ff5d5d','#ffb703','#8dff5a'][i%3],3);
    for(let i=0;i<6;i++){g.fillStyle=i%2?'#fff':'#ff5d8f';rr(-45+i*15,-108,15,24,5)}g.strokeStyle=INK;g.lineWidth=4;g.strokeRect(-46,-109,92,17);return}
  if(v===4){
    pill(-13,-10,26,10,4,'#5a3d8a');pipe(0,-8,0,-150,12,INK);pipe(0,-8,0,-150,5,'#7d62b8');pipe(0,-148,24,-148,12,INK);pipe(0,-148,24,-148,5,'#7d62b8');
    oval(26,-132,34,34,'rgba(255,217,122,.22)');oval(26,-136,14,11,'#ffe9a8',4);return}
  if(v===5){
    const q=Math.sin(t*26)*1.6;g.save();g.rotate(q*.012);pill(-30,-104,60,104,9,'#4cc9f0');pill(-34,-114,68,17,8,'#2f86d6');pill(-21,-88,42,82,6,'#8ae2fb',3);
    oval(0,-72,10,10,'#fff',3);g.fillStyle=INK;circle(-3,-73,2.4);circle(4,-73,2.4);pipe(-4,-67,4,-67,2.5,INK);oval(14,-42,3.5,3.5,'#ffd60a',2);pipe(-14,-22,14,-22,3,'#2f86d6');g.restore();return}
  if(v===6){
    pill(-20,-34,40,34,7,'#ff4d6d');pill(-9,-24,18,13,4,'#3a1c5c',3);oval(0,-61,29,29,'#e8fbff',5);
    for(let i=0;i<9;i++)oval(-15+(i%4)*10+(i>3?4:0),-46-(i/4|0)*11,6,6,SHIRT[i%8]);
    oval(-10,-73,7,5,'rgba(255,255,255,.8)');pill(-15,-98,30,12,5,'#ff4d6d');return}
  if(v===2){g.fillStyle='#ff4d4d';rr(-13,-46,26,46,6);rr(-19,-34,38,10,4);g.beginPath();g.arc(0,-46,13,Math.PI,0);g.fill();g.fillStyle='#ffd60a';circle(0,-22,5);return}
  const c=v?['#4cc9f0','#ff8fc7','#ffd60a']:['#ffb703','#ff8a5b','#3ddc97'];
  [[-34,-32],[2,-32],[-16,-64]].forEach((p,i)=>{g.fillStyle=INK;rr(p[0]-2.5,p[1]-2.5,37,37,7);g.fillStyle=c[i];rr(p[0],p[1],32,32,5);g.fillStyle=shG;rr(p[0],p[1],32,32,5);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(p[0]+4,p[1]+13,24,5)});
}
function drawRoof(w,b,y){
  pill(-w/2-13,y-16,w+26,20,9,ROOF[b||0],5);g.fillStyle='rgba(255,255,255,.35)';rr(-w/2-5,y-12,w+8,5,3);
}
function drawTire(){oval(0,-26,26,26,'#33264d',5);oval(0,-26,12,12,'#ffd60a',4);pipe(-6,-26,6,-26,3,INK)}
function drawHouse(e){
  const T=e.type==='twr',w=e.w,x0=-w/2;
  if(e.n<1){g.save();g.translate(e.x,GY);for(let i=0;i<8;i++){const u=i/7,h=(T?34:18)*Math.sin(.4+u*2.3);pill(x0+u*(w-34),-h,40,h+4,6,i%3?e.hc:ROOF[e.b],4)}g.restore();return}
  g.save();g.translate(e.x,GY+e.dy);g.rotate(e.ln+(e.st?Math.sin(t*46)*.006:0));g.lineJoin='round';g.lineCap='round';
  const cols=Math.max(2,Math.floor(w/64));
  for(let i=0;i<e.n;i++){
    const y=-(i+1)*FH,gr=!i&&!e.st;
    g.fillStyle=e.hc;g.fillRect(x0,y,w,FH+1);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x0,y,w*.16,FH);g.fillStyle='rgba(20,0,50,.2)';g.fillRect(x0+w*.8,y,w*.2,FH);g.fillRect(x0,y+FH-7,w,7);
    if(gr){
      pill(x0+16,-58,34,60,7,'#7a3d5a',4);oval(x0+42,-28,3,3,'#ffd60a');pill(x0+62,-56,w-80,38,7,'#ffe9a8',4);
      const p=x0+62+(w-80)/2;g.fillStyle=INK;circle(p,-34,15);g.fillStyle=SKIN[e.sd%5];circle(p,-34,12.5);g.fillStyle='#fff';circle(p-5,-36,4.5);circle(p+5,-36,4.5);g.fillStyle=INK;circle(p-6,-36,2);circle(p+4,-36,2);g.beginPath();g.ellipse(p,-28,3,4,0,0,TAU);g.fill();
      const m=Math.ceil(w/20),sw=(w+8)/m;for(let j=0;j<m;j++){g.fillStyle=j%2?'#fff':ROOF[e.b];g.fillRect(x0-4+j*sw,-72,sw+.5,11);g.beginPath();g.arc(x0-4+(j+.5)*sw,-61,sw/2,0,Math.PI);g.fill()}
      txt(e.nm,0,-FH-6,Math.min(30,w*.14),'#fff6c6','center',INK);
      continue;
    }
    for(let j=0;j<cols;j++){
      const wx=x0+(j+.5)*w/cols,k=(e.sd+i*3+j*2)%4,by=Math.abs(Math.sin(t*11+j*2+i))*5;
      pill(wx-17,y+18,34,44,6,k===1?'#6b4ea8':'#ffd97a',4);
      if(k===0||(e.st&&k===2)){g.fillStyle=SKIN[(e.sd+j+i)%5];circle(wx,y+47-by,11);pipe(wx-11,y+54-by,wx-15,y+34-by,5,g.fillStyle);pipe(wx+11,y+54-by,wx+15,y+34-by,5,SKIN[(e.sd+j+i)%5]);g.fillStyle='#fff';circle(wx-4,y+45-by,4);circle(wx+5,y+45-by,4);g.fillStyle=INK;circle(wx-4,y+45-by,1.8);circle(wx+5,y+45-by,1.8);g.beginPath();g.ellipse(wx,y+53-by,2.6,3.6,0,0,TAU);g.fill()}
      else{g.fillStyle='rgba(255,255,255,.45)';g.fillRect(wx-12,y+23,8,14)}
    }
  }
  const top=-e.n*FH;g.strokeStyle=INK;g.lineWidth=5;g.strokeRect(x0,top,w,e.n*FH);
  if(e.st){g.lineWidth=4;for(let i=0;i<3;i++){const u=x0+w*(.2+i*.3);g.beginPath();g.moveTo(u,0);g.lineTo(u+12,-24);g.lineTo(u-7,-42);g.lineTo(u+9,-70);g.stroke()}}
  if(T){
    pipe(-70,top-10,-70,top-74,10,INK);pipe(-26,top-10,-26,top-74,10,INK);pill(-86,top-112,76,56,12,'#ff8a5b',5);poly(INK,-92,top-108,-48,top-142,-4,top-108);poly(ROOF[e.b],-82,top-111,-48,top-136,-14,top-111);
    pipe(80,top-10,80,top-104,8,INK);oval(80,top-108,10,10,Math.sin(t*10)>0?'#ff3b5c':'#ffd60a',4);
  }else if(e.sd%2)pill(x0+w*.62,top-52,26,44,5,e.hc,5);
  drawRoof(w,e.b,top);
  g.restore();
}
function drawBowl(e){
  oval(e.x,GY+5,100,11,'rgba(10,0,30,.35)');
  badge(e.x,GY-110,1,()=>{oval(0,0,110,110,'#7b3fe4',7);oval(8,12,96,92,'rgba(30,0,90,.22)');oval(-10,-12,88,86,'#8d55f2');star(0,62,24,.2,'#ffd60a');for(const [x,y] of [[-24,-34],[24,-34]]){oval(x,y,18,22,'#fff',5);oval(x-4,y+3,9,11,INK)}pipe(-46,-66,-14,-54,8,INK);pipe(46,-66,14,-54,8,INK);oval(0,18,30,20,INK);oval(0,27,17,9,'#ff689d');g.fillStyle='#fff';g.fillRect(-15,0,13,10);g.fillRect(3,0,13,10)},e.rot);
  oval(e.x-40,GY-168,26,15,'rgba(255,255,255,.5)');
}
function drawBus(e){
  const j=e.st?Math.sin(t*70)*6:Math.abs(Math.sin(t*11))*4;
  oval(e.x,GY+5,e.w*e.c*.52,10,'rgba(10,0,30,.35)');
  g.save();g.translate(e.x+(e.st?j:0),GY);g.scale(e.c,1+(1-e.c)*.28);g.lineJoin='round';
  for(const x of [-118,112])badge(x,0,1.05,drawTire);
  g.translate(0,-(e.st?0:j));
  pill(-188,-178,376,150,26,'#ffc21a',7);g.fillStyle='rgba(120,50,0,.22)';rr(-182,-70,364,38,16);g.fillStyle='rgba(255,255,255,.4)';rr(-168,-171,336,9,5);
  for(let i=0;i<5;i++){
    const x=-116+i*60,b=Math.abs(Math.sin(t*9+i*1.3))*12;pill(x-24,-154,48,56,9,'#8ae2fb',5);
    g.save();g.beginPath();g.rect(x-22,-152,44,52);g.clip();const s=SKIN[i%5];oval(x,-112-b,15,15,s,3);g.fillStyle=HAIR[i];g.beginPath();g.arc(x,-114-b,16,Math.PI,0);g.fill();g.fillStyle='#fff';circle(x-5,-111-b,4.5);circle(x+6,-111-b,4.5);g.fillStyle=INK;circle(x-5,-111-b,2);circle(x+6,-111-b,2);if(e.st)oval(x,-102-b,4,5,INK);else pipe(x-4,-103-b,x+4,-103-b,2.5,INK);g.restore();
  }
  g.fillStyle=INK;g.fillRect(-184,-84,368,6);
  txt('PARTY BUS',14,-55,36,'#ff4d9d','center','#fff');
  oval(-178,-58,11,13,'#fff6c6',5);pill(-197,-42,26,13,6,'#cfd3ff',4);
  for(let i=0;i<9;i++)oval(-160+i*40,-181,6,6,(i+(t*6|0))%2?'#ff5d8f':'#4cc9f0',3);
  g.restore();
}
function drawBoot(){
  const b=boot,h=clamp(1+b.y/VH,.15,1);
  if(b.st<4)oval(b.x+20,GY+6,150*h,13*h,'rgba(10,0,30,.42)');
  g.save();g.translate(b.x,GY+b.y);g.rotate(b.r);g.scale(1+b.sq*.16,1-b.sq*.16);g.lineJoin='round';g.lineCap='round';
  pill(-62,-VH-900,112,VH+730,8,'#4f7bff',7);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(-46,-VH-890,18,VH+700);pill(-74,-206,136,38,14,'#8fb0ff',7);
  pill(-68,-180,122,166,24,'#ff5d8f',7);pill(-68,-92,208,78,38,'#ff5d8f',7);g.fillStyle='#ff5d8f';rr(-61,-150,108,118,18);
  g.fillStyle='rgba(255,255,255,.35)';rr(-50,-164,18,96,9);oval(104,-66,17,9,'rgba(255,255,255,.4)');
  for(let i=0;i<3;i++){pipe(8,-140+i*27,46,-130+i*27,10,INK);pipe(8,-140+i*27,46,-130+i*27,5,'#fff')}
  pill(-76,-26,224,27,10,'#ffd60a',7);for(let i=0;i<6;i++)pipe(-56+i*36,-6,-56+i*36,1,5,INK);
  g.restore();
  if(b.st===2&&b.n>1)txt('TAP!',b.x+150,GY-240-Math.abs(Math.sin(t*12))*22,64,'#8dff5a','center',INK);
}
function drawBrawl(e){
  const s=e.big?1.5:1,q=e.type==='hop'?'#ff9ecb':'#fff';
  g.save();g.translate(e.x,GY-52*s);g.scale(s,s);
  for(let k=0;k<2;k++)for(let i=0;i<8;i++){const a=i*TAU/8+t*7,r=36+Math.sin(t*23+i*2)*9;g.fillStyle=k?(i%2?'#fff':'#e9dcff'):INK;circle(Math.cos(a)*r,Math.sin(a)*r*.72,k?25:29)}
  g.fillStyle='#fff';circle(0,0,37);
  for(let i=0;i<4;i++){const a=t*11+i*1.6,r=54+Math.sin(t*19+i)*12,x=Math.cos(a)*r,y=Math.sin(a)*r*.7;if(i%2){limb(x*.5,y*.5,x,y,9,ZSKIN[i],0);oval(x,y,9,9,ZSKIN[i],3)}else star(x,y,13,a,'#ffd60a')}
  txt(['@!','*!?','#!'][(t*7|0)%3],0,0,32,'#ff4d6d','center',q);g.restore();
}
function chute(x,y){
  pipe(x-34,y-126,x-6,y-52,3,'#fff');pipe(x+34,y-126,x+8,y-52,3,'#fff');
  g.fillStyle=INK;g.beginPath();g.arc(x,y-124,45,Math.PI,0);g.fill();
  for(let i=0;i<4;i++){g.fillStyle=i%2?'#fff':'#ff5d8f';g.beginPath();g.moveTo(x,y-124);g.arc(x,y-124,41,Math.PI+i*Math.PI/4,Math.PI+(i+1)*Math.PI/4);g.fill()}
}
function drawProp(k,e){
  if(k==='roof'){drawRoof(e.w,e.b,0);return}
  if(k==='tire'){drawTire();return}
  if(k==='uni')drawUni(t*14,0);else if(e.b&&(k==='car'||k==='bar'))drawAlt(k,e.b);
  else if(k==='hop')drawHop(e.b);else if(k==='car')drawCar();else if(k==='bar')drawBarrier();else if(k==='box')drawBox(e.v);else if(k==='dino')drawDino(t*14,0);else if(k==='train')drawTrain(t*14);
  else{g.fillStyle=e.col;rr(-16,-51,32,32,5);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(-12,-38,24,5)}
}
function drawNs(e,y){
  if(e.wd){if(e.type==='bowl')drawBowl(e);else if(e.type==='bus')drawBus(e);else drawHouse(e);return}
  const x0=e.x-e.w/2;
  if(e.type==='pit'){
    g.fillStyle='#0d0424';g.fillRect(x0,GY-1,e.w,92);
    e.in.forEach((c,i)=>drawChar(x0+e.w*(i+1)/(e.in.length+1),GY+76+Math.sin(t*5+i*2)*6,.8,c,'z',t*7+i,Math.sin(t*4+i)*.2,1,1));
    g.fillStyle=WAT[e.b||0];g.fillRect(x0,GY+28,e.w,63);
    g.fillStyle=e.b===3?'#ffe08a':e.b===5?'#ffe1f1':'#b6ecff';for(let i=10;i<e.w-36;i+=46)rr(x0+i+Math.sin(t*3+i)*6,GY+25,28,7,3);
  }else if(e.type==='spr'){
    const q=e.u?60:30;
    g.fillStyle='#5a3d8a';rr(e.x-30,GY-10,60,10,4);
    g.strokeStyle='#cfd3ff';g.lineWidth=5;g.lineJoin='round';g.beginPath();for(let i=0;i<5;i++)g.lineTo(e.x+(i%2?14:-14),GY-10-i*(q-14)/4);g.stroke();
    g.fillStyle='#ff4d6d';rr(e.x-44,GY-q-12,88,18,9);g.fillStyle='#fff';circle(e.x-22,GY-q-3,5);circle(e.x,GY-q-3,5);circle(e.x+22,GY-q-3,5);
    if(!e.u)star(e.x,GY-q-52-Math.sin(t*6)*8,13,t*2,'#ffd60a');
  }else if(e.type==='plat'){
    const y0=GY-e.top;
    if(e.rmp){drawBld(e,x0,y0);bldFx(e,x0,y0);return}
    g.fillStyle='#5a3d8a';g.fillRect(x0+16,y0+12,10,e.top-12);g.fillRect(x0+e.w-26,y0+12,10,e.top-12);
    g.fillStyle=INK;rr(x0-3,y0-3,e.w+6,30,12);g.fillStyle='#ff8a5b';rr(x0,y0,e.w,24,9);
    g.fillStyle='#ffd60a';for(let i=14;i<e.w-30;i+=44)g.fillRect(x0+i,y0+5,22,5);
  }else{
    if(e.car)e.car.forEach((c,i)=>drawChar(e.x-4+i*24,y+(e.v?112:84),.85,c,'z',0,Math.sin(t*9+i)*.25,1,1));
    g.save();g.translate(e.x,y);if(e.st===2)g.scale(-1,1);
    drawFly(e.v);
    g.restore();
  }
}
function wings(f,col){
  for(const d of [-1,1]){
    g.save();g.scale(d,1);g.rotate(f*.38);g.fillStyle=col;g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(0,1);g.quadraticCurveTo(19,-34,49,-22);g.quadraticCurveTo(34,-15,38,3);g.quadraticCurveTo(24,-4,20,12);g.quadraticCurveTo(9,7,0,18);g.closePath();g.fill();g.stroke();g.strokeStyle='#ffffff40';g.lineWidth=2;line(7,0,32,-16);g.restore();
  }
}
function bat(x,y,size,phase){
  g.save();g.translate(x,y);g.scale(size,size);wings(Math.sin(phase),'#6e44bb');g.fillStyle=INK;g.beginPath();g.moveTo(-14,0);g.lineTo(-14,-21);g.lineTo(0,-9);g.lineTo(14,-21);g.lineTo(14,0);g.fill();circle(0,0,16);g.fillStyle='#fff597';circle(-6,-2,3);circle(6,-2,3);g.fillStyle='white';g.fillRect(-4,5,3,4);g.fillRect(2,5,3,4);g.restore();
}
function visor(){
  g.fillStyle='#d5faff';rr(-22,-12,44,24,10);g.fillStyle='#293051';rr(-20,-9,40,18,8);g.fillStyle='#ff205c';rr(-16,-3,32,6,3);g.fillStyle='#fff';circle(Math.sin(t*8)*12,0,3);
}
function drawOrb(e){
  const x=e.x,y=GY+e.y+Math.sin(t*5)*10,c=PCOL[e.kind],gr=g.createRadialGradient(x,y,8,x,y,95);
  gr.addColorStop(0,c);gr.addColorStop(1,c+'00');g.globalAlpha=.65;g.fillStyle=gr;circle(x,y,95);g.globalAlpha=1;
  g.fillStyle=c;circle(x,y,36);g.fillStyle='rgba(255,255,255,.35)';circle(x-11,y-13,12);
  for(let i=0;i<4;i++){const a=t*3+i*TAU/4;star(x+Math.cos(a)*54,y+Math.sin(a)*54,9,a,'#fff')}
  g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=6;g.lineCap='round';g.lineJoin='round';
  if(e.kind==='laser'){line(x-18,y-10,x+18,y-4);line(x-18,y+4,x+18,y+10);gleam(x+16,y+4,13,'#fff993')}
  else if(e.kind==='freeze')flake(x,y,22);
  else if(e.kind==='bubble'){circle(x-7,y+6,11);circle(x+10,y-9,8);g.fillStyle=c;circle(x-4,y+3,4)}
  else if(e.kind==='vampire')bat(x,y,.55,t*11);
  else if(e.kind==='cyborg'){g.save();g.translate(x,y);visor();g.restore()}
  else if(e.kind==='pounce'){g.beginPath();g.moveTo(-12+x,y-2);g.lineTo(x,y-16);g.lineTo(x+12,y-2);g.moveTo(x-12,y+14);g.lineTo(x,y);g.lineTo(x+12,y+14);g.stroke()}
  else if(e.kind==='giant'){g.beginPath();g.ellipse(x,y+6,10,13,0,0,TAU);g.fill();circle(x-10,y-11,4.5);circle(x,y-15,4.5);circle(x+10,y-11,4.5)}
  else if(e.kind==='party'){
    g.save();g.translate(x,y);g.rotate(-.35);g.beginPath();g.moveTo(-9,12);g.lineTo(9,12);g.lineTo(0,-11);g.closePath();g.fill();
    g.fillStyle=PCOL.party;g.fillRect(-7,3,14,4);g.restore();
    for(let i=0;i<5;i++){const a=t*4+i*TAU/5;g.fillStyle=['#ffd60a','#4cc9f0','#8dff5a','#ff4d9d','#b388ff'][i];circle(x+Math.cos(a)*32,y+Math.sin(a)*32,4.5)}
  }
  else if(e.kind==='ball'){g.beginPath();g.arc(x,y,15,0,TAU);g.stroke();circle(x-5,y-3,3);circle(x+6,y-3,3)}
  else if(e.kind==='fat'){g.beginPath();g.moveTo(x-2,y);g.arc(x-2,y,18,.55,TAU-.55);g.closePath();g.fill();g.fillStyle=c;circle(x-3,y-9,3.5)}
  else{line(x-18,y-13,x+18,y-13);line(x-11,y,x+11,y);line(x-5,y+13,x+5,y+13)}
}
function drawTornado(x){
  g.lineCap='round';g.lineWidth=16;
  for(let i=0;i<16;i++){
    const p=i/15,y=GY-8-p*370,w=26+p*p*150+Math.sin(t*5+i)*6,ox=Math.sin(t*4+i*.45)*(8+p*40),a=t*14+i*1.3;
    g.strokeStyle=i%3===0?'rgba(255,255,255,.6)':i%3===1?'rgba(76,201,240,.55)':'rgba(179,136,255,.55)';
    g.beginPath();g.ellipse(x+ox,y,w,w*.22,0,a,a+4.2);g.stroke();
  }
}

function drawParty(){
  g.lineCap='round';
  for(let i=0;i<9;i++){
    const k=i/9,r=110+k*190;
    g.strokeStyle='hsla('+((t*110+i*40)%360)+',100%,70%,'+(.5-k*.38)+')';g.lineWidth=14-k*10;
    g.beginPath();g.ellipse(L.x,GY-40-k*46,r,r*.36,0,t*2.4+i*.7,t*2.4+i*.7+3.1);g.stroke();
  }
  for(let i=0;i<18;i++){
    const a=t*2+i*.9,r=70+(i%4)*80;
    star(L.x+Math.cos(a)*r,GY-120+Math.sin(a)*r*.5,6+i%3,a*3,'hsl('+((i*53+t*150)%360)+',100%,66%)');
  }
}
const MD={uni:drawUni,dino:drawDino,train:drawTrain};
function P(o){
  if(o.k===3){
    let c=0;for(const p of parts)if(p.k===3)c++;
    if(c>2)return;
    for(let i=0;i<4;i++){const q=parts.find(p=>p.k===3&&Math.abs(p.y-o.y)<(p.size+o.size)*.55&&Math.abs(p.x-o.x)<(p.txt.length*p.size+o.txt.length*o.size)*.34);if(!q)break;o.y=q.y-(q.size+o.size)*.6}
  }
  if(parts.length<420){const p=pool.pop()||{};p.vx=p.vy=p.g=p.k=p.rot=p.grow=0;p.life=.5;p.size=6;p.col='#fff';p.sc=1;Object.assign(p,o);p.max=p.life;parts.push(p)}}
function burst(x,y,col,n,sp){sp=sp||420;for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(sp*.3,sp);P({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,g:900,life:rnd(.3,.6),size:rnd(5,10),col:i%3?col:'#fff',k:i%2,rot:a})}}
function ring(x,y,col,r,flat,w){P({k:2,x,y,col,r0:10,r1:r,flat:flat||1,size:w||10,life:.4})}
function dust(x,n,s){for(let i=0;i<n;i++)P({x:x+rnd(-30,60)*s,y:GY-4,vx:rnd(-200,260),vy:rnd(-260,-40),g:300,life:rnd(.3,.6),size:rnd(8,14)*s,col:'rgba(255,255,255,.4)',grow:1})}
function splash(x,s,tx){for(let i=0;i<8*s;i++)P({x:x+rnd(-18,18),y:GY+22,vx:rnd(-170,170),vy:rnd(-620,-260)*s,g:1900,life:rnd(.4,.7),size:rnd(5,10),col:i%3?'#7fd8ff':'#fff',sc:1});P({k:3,txt:tx,x,y:GY-90*s,vy:-150,life:.6,size:26*s+8,col:'#7fd8ff',sc:1,rot:rnd(-.2,.2)})}
function banner(s,col){if(started)ban={txt:s,col,t:0}}
const histAt=d=>hist[(hh-Math.min(HN-1,Math.round(d*120))+HN)%HN];
const slotDx=(i,n)=>44+(i/3|0)*clamp((L.x+10)/Math.ceil(n/3),10,30)+(i%3)*7;

let pulseAt=0,flapAt=-2,bufferUntil=-1;
function jump(){
  if(boot&&boot.st===2&&boot.n>1)kick();
  if(tour.boss&&t>=tour.tap){tour.tap=t+.28;boost()}
  if(tour.wall>.01){if(t>=tour.tap){tour.tap=t+.24;boost();L.vy=-800;L.y=Math.min(L.y,fl-.01);L.flip=1;L.jumps=1;sfx.jump(2)}return}
  if(specials[power]){if(t>=tour.tap){tour.tap=t+.24;boost()}return}
  if(power==='vampire'){
    L.vy=-790;L.y=Math.min(fl-.01,L.y);L.jumps=1;L.flip=L.rot=0;flapAt=t;ring(L.x,GY+L.y-60,'#ff88bf',125,.45);emit('flap');return;
  }
  if(power==='cyborg'&&t>=pulseAt){pulseAt=t+.48;shock(540);emit('pulse');ring(L.x,GY+L.y-76,'#55ffff',520,.56,18);return}
  if(power==='cyborg')return;
  if(power==='pounce'){if(L.y<-10)L.vy=2600;return}
  if(mount==='uni'){L.vy=-950;if(L.y>=fl)L.y=fl-.01;L.jumps=1;ring(L.x,GY+L.y-40,'#ff9ecb',80);sfx.jump(2);return}
  if(mount==='train'&&t>hornT){hornT=t+.4;honk()}
  if(L.jumps>=2&&!power&&!mount&&L.vy>0)bufferUntil=t+.13;
  if(L.jumps<2){
    for(let i=0;i<7;i++)P({k:1,x:L.x+rnd(-32,22),y:GY+L.y-6,vx:rnd(-300,80),vy:rnd(-300,-60),g:840,life:.31,size:rnd(4,9),col:i%2?'#efff76':'#ff8ec4',sc:.42});
    L.vy=L.jumps?-1050:-1180;if(L.y>=0)L.y=-.01;L.jumps++;if(L.jumps===2){L.flip=1;ring(L.x,GY+L.y-40,'#fff',70)}else dust(L.x,4,1);sfx.jump(L.jumps)}
}
function honk(){
  emit('horn');punch=.9;shake=Math.max(shake,14);
  P({k:3,txt:'CHOO CHOO!',x:L.x+170,y:GY+L.y-270,vy:-120,life:.7,size:52,col:'#fff',sc:.2,rot:rnd(-.15,.15)});
  for(let i=0;i<3;i++)P({k:2,x:L.x+130,y:GY+L.y-80,vx:650+i*280,col:i%2?'#ffd60a':'#fff',r0:14,r1:90+i*50,flat:1.7,size:14,life:.5,sc:0});
  for(const e of ents)if(!e.ns&&e.type!=='orb'&&e.type!=='mnt'&&e.x>L.x&&e.x<VW+40&&e.suck===undefined){e.suck=0;e.y0=e.y;e.tr=1}
}
function dev(b,k){
  started=true;menuA=0;bi=b===undefined?3:b;applySize();
  for(let i=0;i<14;i++)addZombie({look:mkLook(),x:L.x,y:0});
  if(k)startPower(k);else startMount('train');
  ents.push({type:'car',x:VW-140,y:0,w:156,h:82,n:5,b:3,ph:0,vx:1},{type:'bar',x:VW-320,y:0,w:84,h:62,n:2,b:3,ph:0,vx:1},{type:'cop',x:VW-430,y:0,w:44,h:92,n:1,sc:1,b:3,ph:0,vx:1,look:Object.assign(mkLook(),COP[3])},{type:'cop',x:VW-500,y:0,w:44,h:92,n:1,sc:1,b:3,ph:0,vx:1,look:Object.assign(mkLook(),COP2[3])},{type:'bird',ns:1,x:VW-260,y:-300,vx:1,st:1,v:2,ph:0,b:3});
  let c=0;for(const e of ents){e.b=bi;if(e.type==='cop')e.look=Object.assign(mkLook(),(c++?COP2:COP)[bi])}
}
function press(){
  if(!started){started=true;applySize();burst(L.x,GY-60,'#c0ff65',16,560);speed=Math.max(speed,700);nextMountAt=t+15;nextBird=t+9;newScene()}
  jump();
}
function land(v){
  L.sq=1;jbv+=Math.min(5,v/330);
  const big=L.roof&&!fl;if(!fl)L.roof=0;
  if(power==='pounce'){shock(560);L.vy=-1500;L.y=fl-.01;L.jumps=2}
  else if(power==='giant'||power==='ball'||power==='fat'||mount)shock(mount?400:power==='fat'?340:250);
  else if((v>1650||big)&&!fl){slow=big?.14:.08;shock(big?430:330);flash=Math.max(flash,.25);P({k:3,txt:big?'SUPER LANDING!':'KA-BOOM!',x:L.x+40,y:GY-150,vy:-160,life:.7,size:52,col:'#ffd60a',sc:.3,rot:rnd(-.2,.2)})}
  else {dust(L.x,5,1);if(v>760)ring(L.x,GY+fl,'#fff6c6',78,.16,5)}
  if(t<bufferUntil&&!power&&!mount){bufferUntil=-1;jump()}
}
function shock(r){
  shake=Math.max(shake,22);punch=.8;sfx.stomp();dust(L.x,12,2);
  ring(L.x,GY,PCOL[power]||'#fff',r,.3,26);ring(L.x,GY,'#fff',r*.6,.3,14);
  for(const e of ents)if(!e.ns&&e.type!=='orb'&&e.type!=='mnt'&&e.x-L.x<r&&e.x-L.x>-260)consume(e);
}
function startPower(k){
  power=k;powerT=PDUR;stepT=0;L.sv=-5;morph(PCOL[k]);flash=.55;punch=1;shake=Math.max(shake,16);
  banner(specials[k]|| (k==='ball'?'ZOMBIE BALL!':k==='fat'?'BIG BELLY!':k.toUpperCase()+'!'),PCOL[k]);sfx.power();burst(L.x,GY+L.y-50,PCOL[k],22,700);ring(L.x,GY+L.y-50,PCOL[k],260,1,18);
  if(k==='pounce'){L.vy=-1500;L.y=Math.min(L.y,-.01);L.jumps=2}
  if(k==='vampire'||k==='cyborg'){pulseAt=0;jump()}
  if(k==='tornado')sfx.tornado();
  if(k==='party')sfx.partyup();
  if(k==='fat'){eaten=0;fatK=.12;fatV=3;jbv=-4;mop=1;gul.length=0;slow=.3;const n=horde.length;horde.forEach((f,i)=>{f.cv=1;tum.push(f);flyers.push({k:'z',m:5,look:f,x:L.x-f.dx,y:f.y,x0:L.x-f.dx,y0:f.y,dl:i*Math.min(.045,1.1/n),a:0,vx:0,vy:0,g:0,rot:0,vr:0,sc:.85,life:9})});horde.length=0}
}
function endPower(){
  if(L.y<0)L.flip=1;
  for(const e of ents)if(e.suck||e.h)consume(e);
  morph(PCOL[power]);if(power==='fat')burp();ring(L.x,GY+L.y-50,PCOL[power],160);power=null;nextPowerAt=t+Math.max(9,15-curTier*2);sfx.end();
}
const seenK=new Set();let lastK=null,nOrb=0;
function nextKind(){if(tour.feature){const k=tour.feature;tour.feature=null;return k}const featured=bi===6?'vampire':bi===7?'cyborg':null;if(featured&&!seenK.has(featured)){seenK.add(featured);nOrb++;lastK=featured;return featured}const left=10-nOrb,un=KINDS.filter(k=>!seenK.has(k));let pool=KINDS;if(nOrb<10&&un.length>=left)pool=un;const p=pool.filter(k=>k!==lastK),c=p.length?p:pool,k=c[Math.random()*c.length|0];seenK.add(k);lastK=k;nOrb++;return k}
function nom(big){
  eaten++;fatV+=big?2.6:1;jbv+=big?3:1.2;mop=0;gul.push(t);if(gul.length>6)gul.shift();L.sq=Math.max(L.sq,.5);
  if(t>nomT){nomT=t+.07;emit('nom',eaten%6)}
  const my=GY+mY();
  if(big||eaten%4===1)P({k:3,txt:pick(['NOM!','CHOMP!','YUM!','GULP!','MUNCH!']),x:L.x+110,y:my-50,vy:-150,life:.55,size:big?56:42,col:'#ffb347',sc:.2,rot:rnd(-.2,.2)});
  for(let i=big?8:3;i--;)P({x:L.x+30*L.size,y:my,vx:rnd(80,460),vy:rnd(-340,140),g:1300,life:rnd(.25,.45),size:rnd(4,8),col:pick(['#ffd60a','#fff','#ff9f1c']),sc:.3});
}
function burp(){
  const n=tum.length,my=mY();
  tum.forEach((f,i)=>{f.dx=slotDx(i,n)+f.jit;f.ox=f.dx+26*L.size;f.oy=my+30;f.pop=1;f.cv=1;f.y=-1;f.vy=-rnd(300,950);f.sp=rnd(-13,13);f.rot=0;horde.push(f)});tum.length=0;
  emit('burp');shake=Math.max(shake,24);punch=1;flash=Math.max(flash,.3);slow=Math.max(slow,.12);
  P({k:3,txt:'BUUURP!',x:L.x+60,y:GY+my-70,vy:-110,life:1,size:64,col:'#8dff5a',sc:.1,rot:-.1});
  for(let i=0;i<3;i++)P({k:2,x:L.x-40,y:GY+my,vx:-300-i*220,col:i%2?'#fff':'#8dff5a',r0:14,r1:80+i*50,flat:1.6,size:14,life:.5,sc:0});
  burst(L.x-30,GY+my,'#8dff5a',20,700);
}
function startMount(k){
  mount=k;mountT=MDUR;stepT=0;punch=1;slow=.25;shake=Math.max(shake,18);
  tix=0;banner(k==='train'?'ZOMBIE TRAIN!':k==='uni'?'UNICORN RIDE!':'DINO RIDE!',k==='uni'?'#ff9ecb':k==='train'?'#8dff5a':'#b388ff');emit(k==='uni'?'partyup':k==='train'?'horn':'roar');burst(L.x,GY+L.y-90,'#b388ff',24,760);ring(L.x,GY-90,'#ffd60a',300,1,20);
  L.vy=-820;L.y=Math.min(L.y,-.01);L.jumps=1;L.flip=0;L.rot=0;
}
function endMount(){
  nextMountAt=t+rnd(26,36);nextPowerAt=Math.max(nextPowerAt,t+6);sfx.end();
  for(const e of ents)if(e.h)consume(e);
  if(mount==='train'){const n=Math.min(tix,15);for(let i=0;i<n;i++)addZombie({look:mkLook(),x:L.x-rnd(60,320),y:-rnd(80,320)});if(n)banner('ALL ABOARD! +'+n,'#8dff5a');tix=0}
  flyers.push({k:mount,x:L.x,y:0,vx:760,vy:0,g:0,rot:0,vr:0,life:1.8});mount=null;
  ring(L.x,GY-90,'#b388ff',220);L.vy=-1050;L.y=Math.min(L.y,-.01);L.jumps=1;L.flip=1;
}
function addZombie(e){
  army++;cntPop=1;sfx.collect();if(mount==='train')tix++;chain++;if(chain%8===0&&mult<9){mult++;P({k:3,txt:'STARS x'+mult+'!',x:L.x+110,y:GY-330,vy:-90,life:.9,size:46,col:'#ffd60a',sc:.1,rot:-.12})}pts+=10*mult;
  const H=power==='fat'?tum:horde;if(H.length<MAXV){
    const f=Object.assign({},e.look,{ph:rnd(0,6),pop:0,jit:rnd(-5,5),y:0,vy:0,rot:0,sp:rnd(-13,13),ko:0,sq:0,pit:0,gy:0,ox:0,oy:0,cv:H===tum?1:0,cx:e.x,cy:e.y,ch:rnd(110,230),cs:Math.random()<.7?-1:-2});
    f.dx=slotDx(H.length,H.length+1);H.push(f);
  }
}
function smash(e){
  const bx=e.type==='box',m=mount||power?1.4:1;
  if(bx&&e.v>2){if(e.v===4)splinters(e.x,-110,'#ffd97a',7,2);else if(e.v===5){splinters(e.x,-60,'#4cc9f0',5,4);addZombie({look:mkLook(),x:e.x,y:-60})}else splinters(e.x,-64,'#ff5d5d',13,5)}
  if(bx&&e.v===2)for(let i=0;i<20;i++)P({x:e.x+rnd(-8,8),y:GY-40,vx:rnd(-110,110),vy:rnd(-1250,-500),g:1900,life:rnd(.6,1.1),size:rnd(6,11),col:i%3?'#7fd8ff':'#fff',sc:1});
  for(let i=bx&&e.v<2?4:1;i--;)flyers.push({k:bx&&e.v<2?'crate':e.type,v:e.v,b:e.b,col:pick(SHIRT),look:e.look,x:e.x,y:e.y-(bx?rnd(0,50):0),vx:rnd(bx?250:500,900)*m,vy:rnd(-1300,-900)*m,g:2600,rot:0,vr:rnd(8,16),life:1.5});
  burst(e.x,GY-40,e.type==='car'?'#9fb4ff':'#ff7a1a',bx?7:12,600);shake=Math.max(shake,bx?8:13);
  if(bx){emit('crash');return}
  sfx.smash();if(e.type==='car')slow=Math.max(slow,.07);
  P({k:3,txt:pick(['POW!','BAM!','BOOM!','WHAM!']),x:e.x,y:GY-130,vy:-160,life:.6,size:46,col:'#ffd60a',sc:.4,rot:rnd(-.2,.2)});
}
function consume(e){
  if(e.dead)return;e.dead=1;
  if(e.type==='p'||e.type==='b'||e.type==='cop'){
    burst(e.x,GY+e.y-45,'#8dff5a',8);ring(e.x,GY+e.y-45,'#8dff5a',64);P({k:5,x:e.x,y:GY+e.y-100,vy:-260,life:.7,size:13,col:'#ff5d8f',sc:.6});
    if(e.type==='b')flyers.push({k:'bal',x:e.x,y:e.y-140,vx:rnd(-60,60),vy:-460,g:0,rot:0,vr:0,life:1.2,col:e.bc});
    if(e.dz)P({k:3,txt:'GOTCHA!',x:e.x,y:GY+e.y-150,vy:-170,life:.6,size:42,col:'#8dff5a',sc:.4,rot:rnd(-.2,.2)});addZombie(e);if(e.big){for(let i=0;i<2;i++)addZombie({look:mkLook(),x:e.x+rnd(-50,50),y:e.y-rnd(20,90)});P({k:3,txt:'+3!',x:e.x,y:GY-190,vy:-180,life:.8,size:54,col:'#8dff5a',sc:.4})}
  }else{if(power==='fat'&&e.suck>=.92)shake=Math.max(shake,12);else smash(e);if(e.h)pts+=25*mult}
}
const tour={wall:0,at:0,tap:0,boost:0,ray:0,next:0,boss:null,feature:null,visit:0,things:[],bits:[],shots:[],eye:[],trail:[]};
const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
function newScene(){
 const a=tour;
 a.ride=0;a.stack=0;a.at=t;a.next=dist+240;a.wall=a.boost=a.ray=0;a.boss=null;a.shots.length=a.things.length=a.trail.length=0;
 a.theme=bi===8?1:bi===9?2:bi===10?3:0;
 a.show=bi===0||bi>=8;a.feature=a.show?['laser','freeze','bubble','laser'][(a.theme+Math.floor(a.visit/11))%4]:null;
 a.climb=a.show||a.visit%3===1;a.visit++;a.finale=false;a.ascended=false;boot=null;setT=0;
 a.plan=a.show?[a.theme?9.2:.6]:a.climb?[.8,24.5]:[.8,17,27];
 nextBio=t+(a.show?30:36);nextMountAt=t+(a.show||a.climb?99:7);nextPowerAt=t+(a.show?a.theme?1.1:6.8:7);nextSpawn=dist+100;
}
const HOW={cop:[1,6,8,1,2],car:[1,8,6,8,4],bar:[6,1,6],hop:[7],big:[4,1,8,2,6]};
function morph(col){
 for(let i=0;i<14;i++){const a=i*TAU/14;P({x:L.x+Math.cos(a)*24,y:GY+L.y-55+Math.sin(a)*30,vx:Math.cos(a)*420,vy:Math.sin(a)*360,life:rnd(.3,.5),size:rnd(16,28),col:i%2?'rgba(255,255,255,.75)':col,grow:1,sc:.15});if(i%2)P({k:1,x:L.x,y:GY+L.y-60,vx:Math.cos(a)*720,vy:Math.sin(a)*620,life:.45,size:15,col:'#fff',sc:.1,rot:a})}
}
function aim(o){
 const m=o.m,x=o.x;
 if(m===1){const T=rnd(.7,.95);o.vy=-1300*T;o.g=2600;o.vx=(L.x+rnd(250,Math.max(280,Math.min(540,VW-L.x-70)))-x)/(T*1.3);o.vr=rnd(9,15);o.bn=1;o.life=4}
 else if(m===2){o.vy=-700;o.g=-2200;o.vx=rnd(40,160);o.vr=22;o.life=.75}
 else if(m===3){o.vy=-190;o.vx=rnd(90,170);o.life=1.5}
 else if(m===4){o.x0=x;o.tx=VW*rnd(.42,.7);o.ty=rnd(60,140);o.life=1.7}
 else if(m===6){o.vy=-rnd(700,1150);o.g=2600;o.vx=-rnd(60,300);o.vr=-rnd(10,18);o.life=1.5}
 else if(m===7){o.y=0;o.life=4}
 else if(m===8){o.vy=-rnd(1050,1350);o.g=2400;o.vx=rnd(40,190);o.vr=14;o.life=7;o.tx=L.x+rnd(190,380)}
}
let lostAll=0;
function hurtArmy(c=1){ouch=.55;lossN+=c;lostAll+=c;lossT=1;cntPop=1;chain=0}
function fling(i,m){
 const f=horde.splice(i,1)[0],x=Math.max(26,L.x-f.dx),cost=Math.max(1,Math.round(army/(horde.length+1)));army=Math.max(horde.length,army-cost);
 if(army>horde.length&&horde.length<MAXV)horde.push(Object.assign({},mkLook(),{ph:rnd(0,6),pop:0,jit:rnd(-5,5),y:0,vy:0,rot:0,sp:0,ko:0,ox:0,oy:0,dx:L.x+70}));
 if(m===4&&flyers.some(q=>q.m===4))m=1;
 const o={k:'z',m,look:Object.assign({},f,{ko:1}),x,y:Math.min(-8,f.y),x0:x,rot:0,vr:0,g:0,vx:0,vy:0,a:0,life:2,trl:1};
 aim(o);flyers.push(o);hurtArmy(cost);shake=Math.max(shake,9);
 P({k:1,x,y:GY-55,life:.22,size:58,col:'#fff',sc:0,rot:rnd(0,6)});P({k:1,x,y:GY-55,life:.3,size:38,col:'#ffd60a',sc:0,rot:rnd(0,6)});
 if(t>wheeT){wheeT=t+.07;emit(m===7?'squish':'whee',lossN%6)}
 if(Math.random()<.35)P({k:3,txt:m===7?'SQUISH!':pick(['WHEEE!','YIKES!','AAAH!','BOING!','OOPS!']),x,y:GY-150-rnd(0,60),vy:-170,life:.6,size:36,col:pick(['#fff','#8dff5a','#ff9ecb']),sc:.1,rot:rnd(-.25,.25)});
}
function smack(n,x,r,ms){
 let c=0;for(let i=horde.length;i-->0&&c<n;){const f=horde[i];if(!f||f.cv<1||Math.abs(L.x-f.dx-x)>r)continue;c++;fling(i,pick(ms))}
 return c;
}
function spook(v){for(const f of horde)if(!(f.cv<1)&&f.y>=(f.gy||0)){f.y=(f.gy||0)-1;f.vy=-rnd(v*.55,v);f.sp=rnd(-6,6)}}
function charge(e,hard){
 if(power||mount||!horde.length){consume(e);L.sq=.68;punch=Math.max(punch,.4);return}
 const n=horde.length,heavy=e.big||e.type==='car';
 e.rg=clamp(Math.ceil((e.n||1)*(hard?1:.6)+n*(heavy?.13:.04)),1,Math.max(1,Math.ceil(n*.5)));e.at=e.ht=e.sw=0;e.rot=0;
 if(hard){brg=.32;L.sq=.7;shake=Math.max(shake,10);punch=Math.max(punch,.5);ring(e.x,GY+e.y-60,'#fff',120,1,12);cue(pick(['BOP!','BONK!','BUMP!']),e.x,e.y-160,'#fff');emit('bonk');splinters(e.x,e.y-60,'#ffd60a',5,2)}
}
function rampage(e,dt){
 if(power||mount){consume(e);return}
 const k=e.type;e.sw=Math.max(0,e.sw-dt*6);
 if(e.pl!==undefined){
  e.pl-=dt;e.vx=1;e.y=0;
  if(Math.random()<dt*30)P({k:1,x:e.x,y:GY-60,vx:rnd(-420,420),vy:rnd(-560,-120),g:900,life:.5,size:rnd(9,16),col:pick(['#ffd60a','#fff','#8dff5a']),sc:0,rot:rnd(0,6)});
  for(const f of horde)if(!(f.cv<1)&&f.y>=(f.gy||0)&&Math.abs(L.x-f.dx-e.x)<150&&Math.random()<dt*10){f.y=(f.gy||0)-1;f.vy=-rnd(400,720);f.sp=0}
  if(e.pl<=0){ring(e.x,GY-55,'#8dff5a',150,1,16);shake=Math.max(shake,10);consume(e)}
  return
 }
 e.at+=dt;e.vx=1-(k==='car'?430:k==='hop'?330:k==='bar'?520:e.big?230:300)/speed;
 if(k==='car'){e.rot=Math.sin(e.at*34)*.09;e.y=-Math.abs(Math.sin(e.at*17))*16;if(Math.random()<.6)P({x:e.x+70,y:GY-8,vx:rnd(60,240),vy:rnd(-160,-40),life:.4,size:rnd(10,18),col:'rgba(255,255,255,.5)',grow:1,sc:.2})}
 else if(k==='bar'){e.rot-=dt*11;e.y=-Math.abs(Math.sin(e.at*13))*46}
 if(e.rg>0&&t>=e.ht)for(let i=0;i<horde.length;i++){const f=horde[i];if(f.cv<1||f.y<-130||Math.abs(L.x-f.dx-e.x)>e.w/2+34)continue;e.rg--;e.ht=t+(k==='car'?.045:.1);e.sw=1;fling(i,pick(HOW[e.big?'big':k]||HOW.cop));break}
 const last=horde.length?Math.max(34,L.x-horde[horde.length-1].dx-30):L.x-60;
 if(e.rg<=0||e.x<last){
  if(!horde.length){e.win=1;e.h=0;e.vx=-.12;e.rot=0;e.y=0;delete e.rg;cue('HA HA!',e.x,-170,'#ff9ecb')}
  else if(k==='cop'||k==='hop'){e.pl=e.big?.75:.45;emit('brawl')}
  else consume(e)
 }
}
function dizzy(f,gy){
 f.life=0;dust(f.x,6,1.2);ring(f.x,GY+gy,'#fff',70,.3,8);ents.push({type:'p',x:f.x,y:gy,look:Object.assign(f.look,{skin:f.look.zskin}),ph:0,vx:.1,dz:1,b:bi})
}
function crowd(n,x,gap,vx){
 for(let i=0;i<n;i++){const k=mkLook();if(bi===7)Object.assign(k,{bot:1,skin:'#91edff',hs:0});if(bi===6&&i%2)k.top=1;ents.push({type:'p',x:x+i*gap+rnd(-9,9),y:0,look:k,ph:rnd(0,6),vx:vx||.25,b:bi})}
}
function mkHouse(type,x,w,n){return{type,ns:1,wd:1,x,y:0,w,n,st:0,dy:0,dv:0,ln:0,b:bi,sd:Math.random()*9|0,hc:pick([BLD[bi],BLD[bi],BIO[bi].lay[0]]),nm:pick(SIGN)}}
function startSet(){
 const k=SETS[setI++%SETS.length],x=VW+160;setT=4.8;nextSpawn=Math.max(nextSpawn,dist+speed*4.4);nextBird=Math.max(nextBird,t+6);nextHou=Math.max(nextHou,dist+500);emit('gang');
 if(k==='tower'){crowd(6,x,60);ents.push(mkHouse('twr',x+760,340,5));crowd(6,x+1230,60);banner('SMASH THE TOWER!','#ffd60a')}
 else if(k==='bowl'){crowd(10,x,55);ents.push({type:'bowl',ns:1,wd:1,x:x+860,y:0,w:220,st:0,rot:0,b:bi});banner('UH OH!','#ff9ecb')}
 else if(k==='parade'){crowd(30,x,44,.42);for(let i=0;i<3;i++)ents.push({type:'box',x:x+260+i*430,y:0,w:70,v:3+i,b:bi});banner('EVERYBODY RUN!','#8dff5a')}
 else if(k==='boot'){crowd(13,x,56);boot={st:0,t:-1.5,x:L.x-60,y:-VH,n:0,sq:0,r:0,vy:0,vr:0};banner('BIG BOOT!','#ff9ecb')}
 else{crowd(5,x,60);ents.push({type:'bus',ns:1,wd:1,x:x+680,y:0,w:380,st:0,c:1,ct:0,nx:0,b:bi});crowd(4,x+1250,60);banner('PARTY BUS!','#ffd60a');emit('beep')}
}
function crack(e){
 const T=e.type==='twr';e.n--;e.dv=0;e.dy=e.n>0?-FH:0;
 splinters(e.x,-44,e.hc,T?12:6,4);splinters(e.x,-34,ROOF[e.b],T?5:2,4);
 for(let i=T?10:5;i--;)P({x:e.x+rnd(-.5,.5)*e.w,y:GY-rnd(4,40),vx:rnd(-320,320),vy:rnd(-240,-20),life:rnd(.4,.75),size:rnd(18,34),col:'rgba(255,240,225,.6)',grow:1,sc:.5});
 shake=Math.max(shake,T?17:6);emit('crumble',T?1:.45);pts+=15*mult;
 if(T){for(let i=0;i<2;i++)addZombie({look:mkLook(),x:e.x+rnd(-120,120),y:-rnd(60,240)});if(horde.length>5&&Math.random()<.65)smack(1,L.x-120,240,[7])}
 else if(e.st===1&&Math.random()<.4)addZombie({look:mkLook(),x:e.x,y:-90});
 e.st=2;
 if(e.n<1){
  e.vx=0;flyers.push({k:'roof',w:e.w,b:e.b,x:e.x,y:-50,vx:rnd(160,380),vy:-rnd(900,1300),g:2400,rot:0,vr:rnd(4,9),life:1.5});
  if(T){banner('KA-BOOM!','#ffd60a');ring(e.x,GY-40,'#ffd60a',420,.4,26);flash=Math.max(flash,.3);slow=.12;emit('strike');spook(900);pts+=200*mult}
 }
}
function popBowl(e){e.dead=1;splinters(e.x,-110,'#7b3fe4',26,4);splinters(e.x,-110,'#fff',8,2);ring(e.x,GY-100,'#b388ff',300,1,22);shake=20;slow=.12;banner('SMASHED IT!','#8dff5a');emit('strike');pts+=250*mult}
function wreck(e,dt,dx){
 if(e.type==='bowl'){
  e.vx=1-640/speed;e.rot-=dt*6.1;if(Math.random()<.5)P({x:e.x+70,y:GY-6,vx:rnd(40,260),vy:rnd(-200,-40),life:.45,size:rnd(12,22),col:'rgba(255,255,255,.45)',grow:1,sc:.2});
  if(e.x<VW+80&&e.x>L.x)shake=Math.max(shake,4);
  if(!e.st&&dx<152){
   if(power||mount||(L.vy>0&&L.y<-150)){popBowl(e);if(!power&&!mount){L.vy=-1200;L.jumps=1;L.flip=1}return}
   e.st=1;e.q=clamp(Math.ceil(horde.length*.5),2,24);e.hit=0;emit('boing');
   if(L.y>-190){L.vy=-1380;L.y=Math.min(L.y,-.01);L.jumps=1;L.flip=1;L.sq=1;cue('WHOOPS!',L.x+60,-230,'#fff')}
  }
  if(e.st){
   for(let i=horde.length;i-->0;){const f=horde[i];if(!f||f.cv<1||Math.abs(L.x-f.dx-e.x)>95)continue;
    if(e.q>0){e.q--;e.hit++;fling(i,pick([1,8,6,1,8,2,4]))}else if(f.y>=(f.gy||0)){f.y=-1;f.vy=-rnd(900,1250);f.sp=rnd(-13,13)}}
   if(e.hit&&!e.say&&(e.q<=0||e.x<50)){e.say=1;banner('STRIKE!','#ff9ecb');emit('strike');slow=.18;punch=1}
  }
  return
 }
 if(e.type==='bus'){
  if(!e.st){e.vx=-.15;if(dx<e.w/2+46){e.st=1;slow=.14;shake=Math.max(shake,16);emit('crash');cue('CRUNCH!',e.x-60,-250,'#ffd60a')}return}
  e.ct+=dt;e.c=Math.max(.28,1-e.ct*1.5);e.vx=1;e.x=L.x+44+e.w*e.c/2;brg=.2;
  if(e.ct>e.nx){e.nx+=.055;addZombie({look:mkLook(),x:e.x+rnd(-60,60),y:-190});splinters(e.x,-170,'#ffc21a',2,4);shake=Math.max(shake,10)}
  if(e.c<=.28){
   e.dead=1;splinters(e.x,-90,'#ffc21a',26,4);splinters(e.x,-90,'#9fe3ff',9,1);ring(e.x,GY-80,'#ffd60a',380,1,26);burst(e.x,GY-90,'#ff7a1a',22,900);flash=Math.max(flash,.35);shake=24;punch=1;slow=.16;emit('strike');banner('BEEP BEEP BOOM!','#ffd60a');pts+=200*mult;
   for(let i=0;i<3;i++)flyers.push({k:'tire',x:e.x,y:-40,vx:rnd(100,800),vy:-rnd(700,1400),g:2400,rot:0,vr:14,life:1.6})
  }
  return
 }
 if(!e.st){if(dx<(e.type==='twr'?e.w/2+34:46)){e.st=1;e.vx=e.type==='twr'?.45:.25;if(e.type==='twr'){slow=.2;brg=.3;punch=1;cue('CRASH!',L.x+90,-190,'#fff')}crack(e)}return}
 if(e.n>0){e.ln=Math.min(.1,e.ln+dt*.16);e.dv+=5200*dt;e.dy+=e.dv*dt;if(e.dy>=0){e.dy=0;crack(e)}}
}
function kick(){
 const b=boot;b.st=4;b.t=0;b.vy=-1500;b.vr=rnd(2,4);shake=24;punch=1;slow=.15;ring(b.x,GY-60,'#ffd60a',260,1,22);splinters(b.x,-60,'#ffd60a',16,2);cue('KICK!',b.x+90,-280,'#ffd60a');emit('ow')
}
function bootTick(dt){
 const b=boot;if(tour.wall>.2){boot=null;return}
 b.t+=dt;b.sq=Math.max(0,b.sq-dt*4);
 if(b.st===0){const k=ease(b.t/.7);b.x=lerp(b.x,L.x-(b.n%2?40:120),1-Math.exp(-dt*5));b.y=lerp(-VH,-290,k)+Math.sin(t*22)*5*k;if(b.t>.78)b.st=1}
 else if(b.st===1){b.y+=4300*dt;if(b.y>=0){
  b.y=0;b.st=2;b.t=0;b.n++;b.sq=1;shake=30;punch=1;slow=.1;sfx.stomp();ring(b.x,GY,'#fff',430,.3,26);dust(b.x,18,2.4);cue('STOMP!',b.x+120,-300,'#ff9ecb');
  smack(clamp(Math.ceil(horde.length*.3),2,9),b.x,190,[7]);spook(1000);if(L.y>-60){L.vy=-1000;L.y=-.01;L.jumps=1}
 }}
 else if(b.st===2){b.r=b.n>1?Math.sin(t*44)*.03:0;if(b.t>(b.n>1?.85:.45)){if(b.n>2)kick();else{b.st=3;b.t=0;b.r=0}}}
 else if(b.st===3){b.y-=2100*dt;if(b.y<-VH){b.st=0;b.t=0}}
 else{b.y+=b.vy*dt;b.r+=b.vr*dt;if(b.t>.65){
  boot=null;shake=34;flash=Math.max(flash,.4);punch=1;banner('TIMBER!','#8dff5a');emit('strike');emit('crumble',1);pts+=300*mult;spook(900);
  for(let i=0;i<10;i++)addZombie({look:mkLook(),x:L.x+rnd(-140,520),y:-rnd(330,520)})
 }}
}
function mayhem(dt){
 const a=tour,age=t-a.at;
 ouch=Math.max(0,ouch-dt);brg=Math.max(0,brg-dt);lossT-=dt;if(lossT<=0)lossN=0;
 setT=Math.max(0,setT-dt);if(boot){setT=Math.max(setT,.2);bootTick(dt)}
 setK=lerp(setK,setT>0?1:0,1-Math.exp(-dt*5));
 if(a.plan&&a.plan.length&&age>=a.plan[0]&&!boot&&!power&&!mount&&!orbOut&&!mntOut&&!a.wall&&!a.boss&&!a.ride){
  if(nextBio-t<7||(a.climb&&age>11.8&&age<17)||(a.show&&age>11.8))a.plan.shift();
  else if(!ents.some(e=>e.ns&&e.x+(e.w||0)/2>VW+60)){a.plan.shift();startSet()}
 }
 if(dist>nextHou&&!a.wall&&!(a.climb&&age>14.8&&age<23)){
  const ok=!ents.some(e=>(e.type==='pit'||e.top||e.wd)&&e.x+e.w/2>VW+40);nextHou=dist+(ok?rnd(560,920):160);
  if(ok){const w=rnd(170,240);ents.unshift(mkHouse('hou',VW+60+w/2,w,2+(Math.random()*2|0)));nextSpawn=Math.max(nextSpawn,dist+260)}
 }
}
function splinters(x,y,c,n,kind){
 const d=tour.bits;
 for(let i=0;i<n&&d.length<170;i++){
  const b={x:x+rnd(-24,24),y:y+rnd(-18,18),c:i%4===0?'#fff7ca':i%4===1?pick(SHIRT):c,vx:rnd(-380,650),vy:rnd(-1050,-290),a:rnd(-3,3),spin:rnd(-13,13),life:rnd(.48,1.1),size:rnd(7,20),kind};
  if(kind===1)b.c=pick(['#68d9ff','#d9ffff','#73fffc']);d.push(b)
 }
}
function cue(s,x,y,c){P({k:3,txt:s,x,y:GY+y,vy:-120,life:.74,size:43,col:c,sc:.12,rot:rnd(-.13,.13)})}
function boost(){
 const a=tour;a.boost=.38;a.ray=0;punch=.62;shake=Math.max(shake,6);
 const col=PCOL[power]||'#ffcd49';ring(L.x,GY+L.y-52,col,210,.8,12);emit(a.wall?'climb':power||'boing');
 if(power==='bubble')for(const e of ents)if(e.gum)popGum(e);
 if(power==='freeze'){L.sq=.7;ghost();for(const e of ents)if(e.ice)shatter(e)}
 if(a.boss){for(const o of a.shots)if(!o.back)o.back=true;fireBack(L.x+46,L.y-64)}
}
function shatter(e){splinters(e.x,e.y-45,'#8affff',7,1);ring(e.x,GY+e.y-50,'#baffff',95);consume(e)}
function popGum(e){ring(e.x,GY+e.y-50,'#ff87e6',116);burst(e.x,GY+e.y-60,'#ffbcff',8,360);consume(e)}
function spell(e,dx,dt){
 const a=tour;if(dx< -100)return false;
 if(power==='laser'){
  if(dx<Math.min(VW-L.x-35,a.boost?970:610)&&(a.ray<=0||dx<125)){
   a.ray=a.boost?.055:.12;a.tx=e.x;a.ty=e.y-48;
   if(t>a.sound){emit('laser');a.sound=t+.23}consume(e);ring(e.x,GY+e.y-48,'#ff5794',86);return true
  }
 }else if(power==='freeze'&&dx<Math.min(570,VW-L.x)){
  if(!e.ice){e.ice=1;e.vx=0;ring(e.x,GY+e.y-40,'#7fffff',74);if(t>a.sound){emit('freeze');a.sound=t+.4}}
  if(dx<(a.boost?350:90))shatter(e);return true
 }else if(power==='bubble'&&dx<Math.min(645,VW-L.x)){
  if(!e.gum){e.gum=.001;e.vx=.32;emit('bubble')}
  e.gum+=dt;e.y-=dt*270;e.rot=Math.sin(e.gum*11)*.25;if(dx<85||e.gum>.76)popGum(e);return true
 }
 return false
}
function fireBack(x,y){tour.shots.push({x,y,back:true,ph:0})}
function burstBoss(b){
 const a=tour;a.boss=null;a.shots.length=0;pts+=500*mult;slow=.22;shake=18;punch=1;flash=.23;
 splinters(b.x,b.y,'#ffbd42',32,2);ring(b.x,GY+b.y,'#ffec8a',370,1,22);sfx.partyup();emit('burp');
 banner(['MOON POP!','FOAM PARTY!','TOAST STORM!','FEATHER PARTY!'][a.theme],'#ffdf55');
 for(let i=0;i<8;i++)addZombie({x:b.x+rnd(-130,125),y:b.y+rnd(-105,110),look:mkLook()});
 for(let i=0;i<32;i++)a.bits.push({x:rnd(0,VW+400),y:-GY-rnd(20,820),c:pick(SHIRT),vx:rnd(-160,95),vy:rnd(100,450),spin:rnd(-5,5),a:0,size:rnd(13,31),life:rnd(1.1,2),kind:3});
 L.y=Math.min(L.y,-1);L.vy=-1360;L.flip=1;L.jumps=1
}
function bossTick(b,dt){
 const a=tour,age=t-b.at;b.wobble*=Math.exp(-dt*7);b.blink-=dt;
 b.x=lerp(VW+170,Math.min(L.x+640,VW-150),ease(age/.85))+Math.sin(age*4)*24+b.wobble*42;
 b.y=-208+Math.sin(age*4.5)*47-55*b.wobble;
 const k=a.theme;
 if(k===3)b.x-=Math.max(0,Math.sin(age*5))*102;
 if(k===2)b.y=-138-110*Math.abs(Math.sin(age*3));
 if(k===1)b.y-=37*Math.cos(age*2);
 if(age>b.next){b.next=age+[.65,.89,1.06,.68][k];b.blink=.24;emit(k===3?'squawk':k===1?'bubble':'boing');for(let j=0;j<[1,2,3,1][k];j++)a.shots.push({x:b.x-58+j*47,y:b.y+34-j*39,ph:0,back:false,drift:j})}
 for(let i=a.shots.length;i--;){const o=a.shots[i];o.ph+=dt*8;
  if(o.back){o.x+=dt*1220;o.y=lerp(o.y,b.y,1-Math.exp(-dt*9));if(o.x>=b.x-76){a.shots.splice(i,1);b.hits++;b.wobble=1;shake=7;emit('smash');splinters(b.x-68,b.y,'#ffce58',7,2);ring(b.x,GY+b.y,'#ffdd56',134);if(b.hits>=5){burstBoss(b);return}}}
  else{o.x-=dt*(k===3?940:610);const f=clamp((o.x-L.x-64)/340,0,1);o.y=lerp(o.y,L.y-63-f*(k===1?126+98*Math.sin(o.ph+o.drift*3):k===2?260*Math.abs(Math.sin(o.ph*.64+o.drift)):k===3?220*Math.cos(o.ph):0),1-Math.exp(-dt*8));if(o.x<L.x+64&&!o.arm){if(a.boost||!horde.length){o.back=true;L.sq=.65;ring(o.x,GY+o.y,'#ffb6fb',95);emit('boing')}else{o.arm=1;brg=.2}}if(o.arm&&o.x<L.x-90){a.shots.splice(i,1);smack(2,o.x,170,[1,6,8]);ring(o.x,GY-50,'#ffd60a',150,1,14);burst(o.x,GY-50,'#ff7a1a',10,560);emit('crash')}}
 }
 if(age>5.7)burstBoss(b)
}
function tourTick(dt){
 const a=tour,age=t-a.at,prev=a.wall;a.boost=Math.max(0,a.boost-dt);a.ray=Math.max(0,a.ray-dt);a.sound=a.sound||0;
 a.wall=a.climb?ease((age-17)/.75)*ease((22.7-age)/.76):0;
 if(a.wall&&!prev){banner(['UP WE GO!','LATTE LIFT!','FRIDGE RACE!','UP THE WALL!'][a.theme],'#ffeb67');emit('climb');a.next=dist;L.flip=0;L.rot=0}
 if(a.wall&&a.boost||power==='freeze'&&a.boost)speed=lerp(speed,1650,1-Math.exp(-dt*12));
 if(prev&&!a.wall){L.vy=-1190;L.y=-1;L.flip=1;L.jumps=1;L.roof=1;emit('flap');ring(L.x,GY,'#ffde85',250,.35);a.ascended=true;confettiCrew(3)}
 if(a.show&&age>23.3&&!a.finale){a.finale=true;a.boss={at:t,x:VW+200,y:-190,next:.76,hits:0,blink:0,wobble:0};a.things.length=0;banner(['MOON MUNCH!','LATTE CAT!','TOAST KING!','SIR FLAPS!'][a.theme],'#ff9ccc');emit('roar')}
 if(a.boss)bossTick(a.boss,dt);
 const travel=speed*dt;
 if(a.theme){
  const ride=ease((age-4.1)/.55)*ease((8.45-age)/.63);
  if(ride&&!a.ride){cue(['','SURF’S UP!','FLIP IT!','AIR MAIL!'][a.theme],L.x+120,-245,'#fff38e');emit(a.theme===1?'splash':'flap')}
  if(ride){
   const up=ride*(a.theme===1?108+Math.sin(t*6)*32:a.theme===2?54+Math.min(9,a.stack)*13+70*Math.abs(Math.sin(t*5)):182+Math.sin(t*5)*64);
   L.vy=0;L.flip=0;L.rot=0;L.y=-up;L.jumps=0;
   if(a.theme===2&&a.stack<Math.floor((age-4.1)*3)){a.stack++;emit('boing');L.sq=.55;ring(L.x,GY+L.y,'#ffe187',105,.3)}
  }else if(a.ride){L.vy=-970;L.flip=1;L.jumps=1;emit('flap')}
  a.ride=ride
 }
 if(!a.boss&&age<(a.show?22.5:32)&&dist>=a.next){
  a.next=dist+(a.wall?435:rnd(1050,1540));const x=a.wall?L.x+VH*.8+90:VW+100;
  a.things.push({x,y:0,theme:a.theme,actor:Math.random()<.52,ph:rnd(0,6),look:mkLook()});
 }
 for(let i=a.things.length;i--;){const o=a.things[i];o.x-=travel;o.ph+=dt*8;o.y=o.actor?-Math.abs(Math.sin(o.ph*.75))*86:0;
  const dx=o.x-L.x;if(dx< (a.boost?320:power==='laser'?360:102)){
   a.things.splice(i,1);pts+=75*mult;const c=['#ffca55','#ff94b9','#53ecff','#ad9bff'][o.theme];
   if(power==='laser'){a.tx=o.x;a.ty=o.y-65;a.ray=.12}
   if(o.actor)addZombie(o);splinters(o.x,o.y-58,c,12,power==='freeze'?1:o.actor?3:0);ring(o.x,GY+o.y-58,c,124);shake=Math.max(shake,7);emit(o.actor?'boing':'crash');
   if(!a.wall)cue(['POW!','FROTH!','CRUNCH!','POOF!'][o.theme],o.x,o.y-155,c);
  }
 }
 for(let i=a.bits.length;i--;){const b=a.bits[i];b.life-=dt;b.a+=b.spin*dt;b.vy+=(b.kind===3?900:2100)*dt;b.x+=b.vx*dt-travel*.32;b.y+=b.vy*dt;if(b.y>0&&b.vy>0){b.y=0;b.vy*=-.46;b.spin*=-.72}if(b.life<=0)a.bits.splice(i,1)}
 if(power==='freeze'||a.wall){a.trail.unshift({x:L.x,y:L.y});if(a.trail.length>26)a.trail.pop();for(const o of a.trail)o.x-=travel}else a.trail.length=0
}
function confettiCrew(n){
  n=Math.min(n,horde.length);if(!n)return;
  for(let i=0;i<n;i++){
    const f=horde[horde.length-1-i],x=Math.max(30,f?L.x-f.dx:rnd(30,L.x-60)),o={k:'z',look:Object.assign({},f||mkLook(),{ko:1}),x,y:-10,rot:0,vr:0,g:0,vx:0,vy:0,a:0,life:1.6};
    let m=[1,2,1,3,1,4][lm++%6];
    if(m===4&&flyers.some(q=>q.m===4))m=1;
    o.m=m;
    if(m===1){const T=rnd(.7,.95);o.vy=-1300*T;o.g=2600;o.vx=(L.x+rnd(250,Math.min(540,VW-L.x-70))-x)/(T*1.3);o.vr=rnd(9,15);o.bn=1;o.life=4}
    else if(m===2){o.vy=-700;o.g=-2200;o.vx=rnd(40,160);o.vr=22;o.life=.75}
    else if(m===3){o.vy=-190;o.vx=rnd(90,170);o.life=1.5}
    else{o.x0=x;o.tx=VW*rnd(.42,.7);o.ty=rnd(60,140);o.life=1.7}
    flyers.push(o);
  }
  cntPop=1;
}
function fly(f,dt){
  const a=f.a+=dt,m=f.m;
  if(m===5){const k=clamp((a-f.dl)/.32,0,1),q=k*k;f.sc=.85-q*.6;f.x=lerp(f.x0,L.x+26*L.size,q);f.y=lerp(f.y0,mY()+45*f.sc,q)-Math.sin(k*Math.PI)*70;f.rot=q*6;f.life=k<1?1:0;if(k>=1)nom(0);return}
  if(f.trl&&m!==7&&!f.op&&Math.random()<.5)P({x:f.x,y:GY+f.y-40,vx:rnd(-30,30),vy:rnd(-30,30),life:.3,size:rnd(8,14),col:'rgba(255,255,255,.4)',grow:1,sc:.1});
  if(m===6){if(f.vy>0&&f.y>=0&&!f.bn){f.bn=1;f.y=0;f.vy*=-.55;f.vx-=160;dust(f.x,5,1);emit('boing')}return}
  if(m===7){
    if(a<.62){f.y=0;f.x-=speed*.3*dt;f.rot=0;f.st=.15+.1*Math.sin(a*34)*Math.exp(-a*7)}
    else{f.m=1;f.st=1;f.a=0;aim(f);emit('boing');P({k:3,txt:'POP!',x:f.x+20,y:GY-90,vy:-160,life:.5,size:38,col:'#8dff5a',sc:.1})}
    return;
  }
  if(m===8){
    if(a>.42){if(!f.op){f.op=1;emit('flap')}f.g=f.vr=0;f.vy=lerp(f.vy,250,1-Math.exp(-dt*9));f.vx=(f.tx-f.x)*1.2;f.rot=Math.sin(a*4)*.25;if(f.y>=0)dizzy(f,0)}
    return;
  }
  if(m===1){
    const gy=floorAt(f.x);
    if(f.vy>0&&f.y>=gy){
      f.y=gy;
      const pit=ents.some(e=>e.type==='pit'&&Math.abs(e.x-f.x)<e.w/2+20);
      if(f.bn||pit){if(pit)plop(f.x);else{dust(f.x,5,1);emit('boing')}f.bn=0;f.vy=pit?-700:f.vy*-.5;f.vx*=.5}
      else{f.life=0;dust(f.x,6,1.2);ring(f.x,GY+gy,'#fff',70,.3,8);ents.push({type:'p',x:f.x,y:gy,look:Object.assign(f.look,{skin:f.look.zskin}),ph:0,vx:.1,dz:1,b:bi})}
    }
  }else if(m===2){
    f.sc=.9*Math.max(.3,1-a*.9);P({x:f.x,y:GY+f.y-20,vx:rnd(-40,40),vy:rnd(40,160),life:.35,size:rnd(6,11),col:'rgba(255,255,255,.5)',grow:1});
    if(f.life<=0){const y=Math.max(60,GY+f.y);P({k:1,x:f.x,y,size:46,life:.45,col:'#fff'});ring(f.x,y,'#ffd60a',90,1,8);emit('collect',8,0)}
  }else if(m===3){
    f.sc=.9+a*.6;f.st=.82;f.rot=Math.sin(a*7)*.3;
    if(f.life<=0){const y=GY+f.y-50*f.sc;burst(f.x,y,f.look.zskin,16,560);ring(f.x,y,'#fff',120,1,10);P({k:3,txt:'POP!',x:f.x,y:y-40,vy:-120,life:.6,size:48,col:'#8dff5a',sc:0,rot:rnd(-.2,.2)});emit('crash')}
  }else if(a<.3){const k=a/.3;f.x=lerp(f.x0,f.tx,k);f.y=lerp(-10,f.ty,k)-Math.sin(k*Math.PI)*90;f.sc=.9+k*k*4.3;f.rot=k*TAU*2}
  else{
    if(!f.hit){f.hit=1;shake=Math.max(shake,20);emit('splash');f.rot=rnd(-.2,.2);P({k:3,txt:'SPLAT!',x:f.x,y:GY+f.y-520,vy:-60,life:.8,size:60,col:'#8dff5a',sc:0,rot:rnd(-.15,.15)})}
    f.sc=5.2;f.st=.86+Math.min(.14,(a-.3)*.6);f.y+=(a-.3)*260*dt;
  }
}

function spawn(){
  const x=VW+140,hot=mount||power,low=army<5&&!hot&&Math.random()<.6,r=low?.1:Math.random();let len;
  const ppl=(n,x0,gap,fy,gr)=>{for(let i=0;i<n;i++)ents.push({type:fy&&!gr?'b':'p',x:x0+i*gap,y:fy?fy(i):0,look:mkLook(),ph:rnd(0,6),vx:fy?0:.25,bc:pick(SHIRT)})};
  const foe=(x0,o)=>{ents.push(Object.assign({type:'cop',x:x0,y:0,w:44,h:92,n:1,sc:1,ph:rnd(0,6),look:Object.assign(mkLook(),Math.random()<.5?COP[bi]:COP2[bi],{run:o.vx?1:0,big:o.big})},o))};
  const gang=(x0,n,vx)=>{for(let i=0;i<n;i++)foe(x0+i*64,i===n-1&&Math.random()<.6?{vx,sc:1.3,h:118,n:2}:{vx});emit('gang')};
  const q=started&&!hot&&!low&&!tour.ride?Math.random()*1.4:1,n0=ents.length;
  if(q<.14){const w=rnd(900,1200),tp=rnd(210,260);ents.push({type:'plat',ns:1,x:x+220+w/2,y:0,w,top:tp,rmp:220});ppl(6,x+400,(w-300)/6,()=>-tp,1);gang(x+w+290+speed*.4,3+(Math.random()*2|0),0);ppl(3,x+w+940+speed*.4,58);len=w+1150+speed*.4}
  else if(q<.22){ents.push({type:'spr',ns:1,x,y:0,w:80});ppl(6,x+130,125,i=>{const a=.14*(i+1);return 60-1800*a+1800*a*a});len=1050}
  else if(q<.38){const w=rnd(190,260);ents.push({type:'pit',ns:1,x:x+w/2,y:0,w,cd:0,in:[]});ppl(3,x+w+150,58);len=w+330}
  else if(q<.52){const w=rnd(460,580);ents.push({type:'pit',ns:1,x:x+w/2+25,y:0,w:w-130,cd:0,in:[]},{type:'plat',ns:1,x:x+w/2,y:0,w,top:150});ppl(3,x+150,(w-300)/2,()=>-290);ppl(3,x+w+150,58);len=w+330}
  else if(hot&&r<.42){const n=2+(Math.random()*2|0);for(let i=0;i<n;i++)ents.push(i%2?{type:'bar',x:x+i*230,y:0,w:84,h:62,n:2}:{type:'car',x:x+i*230,y:0,w:156,h:82,n:5});ppl(4,x+n*230+60,58);len=n*230+300}
  else if(r<.24){const n=(low?8:4)+(Math.random()*4|0);ppl(n,x,58);len=n*58}
  else if(r<.36){ppl(4,x,95,i=>-150-Math.sin(i/3*Math.PI)*45);len=380}
  else if(r<.46){ents.push({type:'bar',x,y:0,w:84,h:62,n:2});ppl(3,x+300,58);len=480}
  else if(r<.64){const n=3+(Math.random()*2|0);gang(x,n,-.16);ppl(4,x+n*64+320,58);len=n*64+560}
  else if(r<.73){foe(x,{sc:1.7,w:70,h:160,n:4,big:1,vx:-.08});sfx.whistle();ppl(5,x+360,58);len=660}
  else if(r<.84){for(let i=0;i<2;i++)ents.push({type:'hop',x:x+i*260,y:0,w:60,h:66,n:2,ph:i*7,vx:-.1});emit('gang');ppl(3,x+580,58);len=760}
  else if(r<.92){const k=Object.assign(mkLook(),COP[bi]);ents.push({type:'cop',x,y:0,w:44,h:92,n:3,look:k,ph:0});sfx.whistle();ppl(4,x+320,58);len=560}
  else{ents.push({type:'car',x,y:0,w:156,h:82,n:5,vx:-.2});sfx.siren();ppl(5,x+380,58);len=680}
  if(Math.random()<.9)ents.push({type:'box',x:x-100,y:0,w:70,v:Math.random()*7|0});
  if(Math.random()<.6)ents.push({type:'box',x:x+len+90,y:0,w:70,v:Math.random()*7|0});
  if(mount==='uni')ppl(5,x+60,90,i=>-330-Math.sin(i*.8)*110);
  for(let i=n0;i<ents.length;i++){
    const e=ents[i];e.b=bi;
    if(e.look&&e.type!=='cop'){
      if(bi===7)Object.assign(e.look,{bot:1,skin:pick(['#d3e4ff','#91edff','#dfbcff']),hs:0});
      if(bi===6&&i%2===0)e.look.top=1;
    }
  }
  nextSpawn=dist+len+rnd(380,620)*(hot?.6:1);
}

function floorAt(x){
  let f=0;
  for(const e of ents)if(e.rmp){const a=e.x-e.w/2-x;if(a<e.rmp&&a>-e.w-16)f=Math.min(f,-e.top*clamp(1-(a-40)/(e.rmp-40),0,1))}
  return f;
}
function ghost(){if(t>ghT&&!mount&&power!=='ball'){ghT=t+.03;P({k:4,x:L.x,y:GY+L.y,rot:L.rot,life:.26,sc:1})}}
function plop(x){
  if(plT<=0){plT=.12;emit('splash');splash(x,1,pick(['PLOP!','SPLOOSH!','WHEE!','OOPS!']))}
  else P({x,y:GY+22,vx:rnd(-150,150),vy:rnd(-650,-300),g:1900,life:.5,size:8,col:'#7fd8ff',sc:1});
}
function arc(f){const q=ease(f.cv);return[lerp(f.cx,L.x-f.dx,q),lerp(f.cy,f.gy||0,q)-Math.sin(q*Math.PI)*f.ch]}
function crew(f,dt){
  const gy=f.pit?46:floorAt(L.x-f.dx);f.gy=gy;
  if(f.y>gy){f.y=gy;if(gy<0){f.vy=0;f.rot=-.6}else{f.vy=-rnd(500,900);f.sp=rnd(-13,13)}}else if(f.y===gy&&!f.vy)f.rot*=.7;
  if(f.y<gy||f.vy<0){
    f.vy+=2600*dt;f.y+=f.vy*dt;f.rot+=f.sp*dt;
    if(f.y>=gy&&f.vy>0){f.y=gy;if(f.pit){f.vy=-rnd(750,1150);f.sp=rnd(-13,13);plop(L.x-f.dx)}else{f.vy=0;f.rot=0;f.sq=1}}
  }
}
function chargedTrail(){return power==='cyborg'||power==='vampire'}
function update(dt){
  if(slow>0){slow-=dt;dt*=.4}
  t+=dt;cq=0;comboT-=dt;
  if(!started){dist+=dt*245;flash=Math.max(0,flash-2*dt);return}
  if(!warm&&t>8){warm=1;if(host.warm)host.warm()}
  curTier=army>=30?3:army>=15?2:army>=5?1:0;
  if(curTier>lastTier&&started&&!power){banner(TIERS[curTier],'#8dff5a');sfx.tier();burst(L.x,GY-80,'#ffd60a',18,700)}
  lastTier=curTier;leaderLook.crown=curTier>=2;leaderLook.ko=L.hurt>.25;cam=lerp(cam,clamp(-L.y*.32-25,0,140),1-Math.exp(-dt*4));leaderLook.hero=curTier>=1;
  speed=lerp(speed,(started?720:560)+Math.min(army,80)*4+(power?180:0)+(mount?220:0),1-Math.exp(-dt*2));
  tourTick(dt);mayhem(dt);
  dist+=speed*dt;
  hacc+=dt;while(hacc>=1/120){hacc-=1/120;hh=(hh+1)%HN;hist[hh]=L.y}
  if((chargedTrail()||specials[power])&&Math.random()<dt*35)P({k:1,x:L.x-35,y:GY+L.y-rnd(25,125),vx:rnd(-210,-80),vy:rnd(-130,60),life:.39,size:rnd(4,10),col:PCOL[power],sc:.6});
  fl=0;let rp=0,tp=0;
  for(const e of ents)if(e.top){
    const a=e.x-e.w/2-L.x,f=e.rmp?-e.top*clamp(1-(a-40)/(e.rmp-40),0,1):0;
    if(e.rmp&&a>0&&a<e.rmp&&L.y>=f-30){fl=f;rp=1;if(!e.cl&&f<0){e.cl=1;emit('climb');punch=.7;P({k:3,txt:'WALL RUN!',x:L.x+70,y:GY-190,vy:-110,life:.9,size:50,col:'#ffd60a',sc:.15,rot:-.15})}}
    else if(Math.abs(e.x-L.x)<e.w/2+16&&L.y<=26-e.top){fl=-e.top;if(e.cl===1){e.cl=2;tp=1}}
  }
  if(tp){L.y=fl-.01;L.vy=-900;L.jumps=1;L.flip=1;punch=.8;slow=.12;flash=Math.max(flash,.2);sfx.jump(2);ring(L.x,GY+fl,'#ffd60a',210,.35,18);burst(L.x,GY+fl-40,'#ff9ecb',16,650);P({k:3,txt:pick(['YEAH!','WOOHOO!','SO HIGH!']),x:L.x+40,y:GY+fl-150,vy:-140,life:.8,size:50,col:'#8dff5a',sc:.3,rot:rnd(-.2,.2)})}
  else if(rp&&L.y>=fl){
    L.y=fl;L.vy=-650;L.jumps=0;L.flip=0;L.rot=-1;slow=Math.max(slow,.05);ghost();
    if(fl<0)P({k:1,x:L.x-12,y:GY+fl,vx:rnd(-260,-80),vy:rnd(-80,120),life:.3,size:rnd(6,10),col:pick(['#ffd60a','#ff5d8f','#4cc9f0','#8dff5a']),sc:.3,rot:rnd(0,6)});
  }else
  if(L.y!==fl||L.vy<0){
    L.vy+=(power==='vampire'?1600:mount==='uni'?1900:3600)*dt;L.y+=L.vy*dt;
    if(L.y<150-GY){L.y=150-GY;L.vy=Math.max(0,L.vy)}
    if(L.flip||power==='pounce'){L.rot+=dt*(power==='pounce'?16:13);ghost()}else L.rot*=.8;
    if(L.y>=fl&&L.vy>=0){const v=L.vy;L.y=fl;L.vy=0;L.jumps=0;L.flip=0;L.rot=0;land(v)}
  }
  if(fl<-200&&L.y===fl)L.roof=1;
  L.ph+=dt*speed/38;L.sq=Math.max(0,L.sq-dt*5);L.hurt=Math.max(0,L.hurt-dt);
  const sz=specials[power]?1.36:power==='giant'?3:power==='fat'?1.7:power==='cyborg'?1.65:power==='vampire'?1.38:1,fatty=power==='fat',brew=fatty&&powerT<.75;
  L.sv=(L.sv||0)+((sz-L.size)*130-(L.sv||0)*13)*dt;L.size=Math.max(.6,L.size+L.sv*dt);
  fatV+=(((fatty?.8+Math.min(eaten,40)*.02+(brew?.25:0):0)-fatK)*150-fatV*(fatty?11:20))*dt;fatK=clamp(fatK+fatV*dt,0,2);if(!fatK)fatV=0;
  jbv+=(-jb*260-jbv*8)*dt;jb=clamp(jb+jbv*dt+(brew?Math.sin(t*70)*.025:0),-.3,.3);if(brew)shake=Math.max(shake,7);
  mop=lerp(mop,fatty?brew?0:ents.some(e=>e.suck>0)?1:.4+.15*Math.sin(t*9):.4,1-Math.exp(-dt*15));leaderLook.fat=fatK>.04?fatK:0;
  if(power){powerT-=dt;if(powerT<=0)endPower()}
  if(mount){mountT-=dt;if(mountT<=0)endMount()}
  if((power==='giant'||power==='fat'||mount)&&L.y===fl){stepT-=dt;if(stepT<=0){stepT=.24;jbv+=1.7;shake=Math.max(shake,11);sfx.stomp();dust(L.x,4,2.4);ring(L.x+30,GY,'#fff',150,.3,12)}}
  if(power==='party')for(let i=0;i<3;i++)P({x:L.x+rnd(-300,140),y:GY-rnd(40,430),vx:rnd(-140,140),vy:rnd(60,300),g:180,life:rnd(.6,1),size:rnd(5,10),col:pick(['#ffd60a','#4cc9f0','#8dff5a','#ff4d9d','#b388ff','#fff']),rot:rnd(0,6),sc:.7});
  if(mount==='train'){P({x:L.x+72,y:GY+L.y-185,vx:rnd(-60,40),vy:rnd(-260,-140),life:rnd(.5,.9),size:rnd(9,16),col:'rgba(255,255,255,.6)',grow:1,sc:.7});if(L.y===fl&&Math.random()<.5)P({k:1,x:L.x+rnd(-80,60),y:GY-4,vx:rnd(-300,-80),vy:rnd(-260,-60),g:900,life:.3,size:rnd(5,9),col:'#ffd60a',sc:.3,rot:rnd(0,6)})}
  if(power==='tornado'&&Math.random()<.7){const a=rnd(0,TAU);P({k:1,x:L.x+Math.cos(a)*rnd(40,140),y:GY-rnd(20,340),vx:Math.sin(a)*500,vy:rnd(-300,-80),life:.5,size:rnd(7,13),col:pick(['#fff','#4cc9f0','#b388ff','#8dff5a']),sc:0,rot:a})}
  if((curTier>1||mount==='uni')&&Math.random()<.25)P({k:1,x:L.x+rnd(-40,40),y:GY+L.y-rnd(10,110),vx:rnd(-200,-60),vy:rnd(-60,60),life:.45,size:rnd(5,9),col:pick(['#ffd60a','#fff','#ff9ecb']),sc:.3});
  if(L.y===fl){dustT-=dt;if(dustT<=0){dustT=.045;P({x:L.x-14,y:GY+fl-4,vx:rnd(-60,20),vy:rnd(-90,-20),life:.35,size:rnd(5,9)*L.size,col:'rgba(255,255,255,.35)',grow:1})}}
  if(dist>=nextSpawn&&tour.wall===0&&!tour.boss&&!(tour.show&&t-tour.at>21&&t-tour.at<23.4))spawn();
  plT-=dt;
  if(t>nextBio){bi=NXT[bi];newScene();applySize();flash=.32;banner(BIO[bi].n,BIO[bi].edge);sfx.tier();emit('biome')}
  if(bi===2&&Math.random()<.5)P({x:rnd(0,VW+300),y:-20,vx:rnd(-60,20),vy:rnd(170,300),life:3.5,size:rnd(4,7),col:'#fff',sc:.25});
  if(bi===3&&Math.random()<.3)P({k:1,x:rnd(0,VW+300),y:GY-rnd(0,200),vx:rnd(-40,40),vy:rnd(-160,-60),life:1.6,size:rnd(4,7),col:pick(['#ffb92e','#ff7a3c','#ffe08a']),sc:.25,rot:rnd(0,6)});
  if(bi===4&&Math.random()<.4)P({x:VW+rnd(0,200),y:GY-rnd(0,300),vx:rnd(-320,-140),vy:rnd(-15,25),life:1.8,size:rnd(3,6),col:'rgba(255,232,180,.6)',sc:.6});
  if(bi===5&&t>fwT){fwT=t+rnd(.7,1.6);const x=rnd(VW*.25,VW+250),y=rnd(50,Math.max(120,GY-330)),c=pick(['#ff5d8f','#ffd60a','#4cc9f0','#8dff5a','#ff8aff']);for(let i=0;i<14;i++){const a=i*TAU/14;P({k:1,x,y,vx:Math.cos(a)*230,vy:Math.sin(a)*230,g:170,life:rnd(.7,1),size:9,col:c,sc:.12,rot:a})}P({k:2,x,y,col:c,r0:6,r1:120,flat:1,size:6,life:.5,sc:.12})}
  if(bi===1&&Math.random()<.15)P({x:rnd(0,VW+300),y:GY-rnd(0,80),vx:rnd(-30,30),vy:rnd(-90,-30),life:2,size:rnd(3,5),col:'#ff8a6b',sc:.2});
  if(!power&&!orbOut&&!mount&&!mntOut&&t>nextMountAt&&tour.wall===0&&!tour.boss&&nextBio-t>10&&setT<=0){mntOut=true;ents.push({type:'mnt',x:VW+170,y:0,w:200,ph:0,k:['train','dino','uni'][mk++%3]})}
  if(!power&&!orbOut&&!mount&&!mntOut&&t>nextPowerAt&&!tour.boss&&!tour.wall&&nextBio-t>7&&setT<=0&&!(tour.show&&t-tour.at>13)){orbOut=true;ents.push({type:'orb',kind:nextKind(),x:VW+90,y:-85,ph:0})}
  if(started&&!power&&!mount&&t>nextBird){nextBird=t+rnd(7,11);if(horde.length>2){const v=bi===3?2:bi===1?0:bi===2||bi===4?1:Math.random()<.5?1:0;for(let i=0;i<(v?1:3);i++)ents.push({type:'bird',ns:1,x:VW+90+i*150,y:-240-i*18,vx:1,st:0,v,ph:0});emit('squawk')}}
  const reach=26+24*L.size+(mount?70:0)+(power==='ball'?60:0);
  for(const f of horde)f.pit=0;let dg=0;
  for(let i=ents.length-1;i>=0;i--){
    const e=ents[i];
    if(!e.dead){
      e.x-=speed*(1-(e.vx||0))*dt;e.ph+=dt*15;if(e.type==='hop'&&e.suck===undefined)e.y=-Math.abs(Math.sin(e.ph*.21))*150;
      const dx=e.x-L.x;
      if(e.ns){
        if(e.wd)wreck(e,dt,dx);
        else if(e.type==='pit'){
          if(!power&&!mount){
            if(L.y===0&&Math.abs(dx)<e.w/2-12){L.vy=-1500;L.y=-.01;L.jumps=1;L.flip=1;L.sq=1;shake=Math.max(shake,10);emit('boing');splash(L.x,2,'SPLASH!');if(!e.miss){e.miss=1;e.eat=Math.min(6,Math.ceil(horde.length*.22))}}
          }
          for(let j=horde.length;j-->0;){const f=horde[j],q=Math.abs(L.x-f.dx-e.x);if(f.cv<1)continue;if(e.miss){if(q<e.w/2-14){f.pit=1;if(e.eat>0&&f.y>18){e.eat--;horde.splice(j,1);army=Math.max(horde.length,army-1);e.in.push(f);hurtArmy();plop(L.x-f.dx)}}}else if(q<e.w/2+34&&f.y===0){f.y=-1;f.vy=-rnd(840,1000);f.sp=0}}
        }else if(e.type==='spr'){
          if(!e.u&&L.y===0&&Math.abs(dx)<60){e.u=1;L.vy=-1800;L.y=-.01;L.jumps=1;L.flip=1;L.sq=1;shake=Math.max(shake,10);emit('boing');ring(e.x,GY-20,'#ff4d6d',160,.3,16);P({k:3,txt:'BOING!',x:e.x,y:GY-150,vy:-200,life:.6,size:48,col:'#ff9ecb',sc:.3,rot:rnd(-.2,.2)})}
        }else if(e.type==='bird'){
          if(e.st===0){
            const f=horde[horde.length-1],tx=f?L.x-f.dx:-300;
            e.x-=(e.v?400:560)*dt;e.y=lerp(e.y,e.x<tx+230?-96:-240,1-Math.exp(-dt*5));
            if(power||mount||horde.length<2||(Math.abs(dx)<100&&L.y<e.y+130)){e.st=2;emit('squawk');burst(e.x,GY+e.y,'#b388ff',10,500);P({k:3,txt:'BONK!',x:e.x,y:GY+e.y-70,vy:-150,life:.6,size:40,col:'#fff',sc:0})}
            else if(e.x<tx+14){e.st=1;const c=horde.pop();if(c){army=Math.max(horde.length,army-1);e.car=[c];hurtArmy()}burst(e.x,GY+e.y,'#ffdf54',12,500);emit('squawk');P({k:3,txt:'BYE BYE!',x:e.x,y:GY-210,vy:-150,life:.7,size:40,col:'#ffd60a',sc:0})}
          }else{e.x+=(e.st===1?-240:330)*dt;e.y-=430*dt;if(e.y<-GY-160)e.dead=1}
        }
      }
      else if(e.type==='mnt'){if(dx<reach+80){e.dead=1;mntOut=false;startMount(e.k)}}
      else if(e.type==='orb'){if(Math.abs(dx)<reach+30){e.dead=1;orbOut=false;startPower(e.kind)}}
      else if(e.win){}
      else if(e.rg!==undefined)rampage(e,dt);
      else if(specials[power]&&spell(e,dx,dt)){}
      else if(e.tr){e.suck+=dt*3;e.x+=(L.x+70-e.x)*Math.min(1,dt*6);e.y=e.y0-Math.sin(Math.min(1,e.suck)*Math.PI)*130;e.rot=(e.rot||0)+dt*11;if(e.suck>=.9)consume(e)}
      else if(power==='vampire'&&dx<220&&dx>-75){ring(e.x,GY+e.y-40,'#ff66a9',75);consume(e)}
      else if(power==='tornado'&&dx<640&&dx>-150){
        if(e.suck===undefined){e.suck=0;e.y0=e.y}
        e.suck+=dt*2.6;e.x+=(L.x+30-e.x)*Math.min(1,dt*5);e.y=e.y0-e.suck*190-Math.sin(e.suck*8)*30;e.rot=(e.rot||0)+dt*13;
        if(e.suck>=1)consume(e);
      }
      else if(power==='party'&&dx<600&&dx>-160){
        if(e.suck===undefined){e.suck=0;e.y0=e.y}
        e.suck+=dt*3.4;e.x+=(L.x+24-e.x)*Math.min(1,dt*4.2);e.y=e.y0-Math.sin(Math.min(1,e.suck)*Math.PI)*70;e.rot=(e.rot||0)+dt*8;
        if(Math.random()<.5)P({x:e.x,y:GY+e.y-58,vx:rnd(-160,160),vy:rnd(-380,-90),g:700,life:.45,size:rnd(4,8),col:pick(['#ffd60a','#4cc9f0','#8dff5a','#ff4d9d']),rot:rnd(0,6)});
        if(e.suck>=.88)consume(e);
      }
      else if(power==='fat'&&dx<440&&dx>-150){
        if(e.suck===undefined){e.suck=0;e.y0=e.y}
        e.suck+=dt*3.4;const k=Math.min(1,e.suck);e.sk=1-k*.65;e.x+=(L.x+30*L.size-e.x)*Math.min(1,dt*7);e.y=lerp(e.y0,mY()+40*e.sk,k*k)-Math.sin(k*Math.PI)*40;e.rot=(e.rot||0)+dt*9;
        if(e.suck>=.92){const big=!!e.h&&e.type!=='cop';consume(e);nom(big)}
      }
      else if(e.h){if(dx>0&&dx<430&&!power&&!mount&&started){dg=0;if(e.type==='cop'&&!e.ch){e.ch=1;e.vx=(e.vx||0)-.2;e.look.run=1}}if(Math.abs(dx)<e.w/2+reach-12){if(power||mount||(e.type==='bar'&&curTier>2))consume(e);else if(L.y>e.y-e.h+16&&L.y-96<e.y)charge(e,1);else if(L.vy>0&&L.y>e.y-e.h-46&&L.y<=e.y-e.h+16){consume(e);L.vy=-880;L.jumps=1;L.flip=1;L.sq=1;emit('boing');ring(e.x,GY+e.y-e.h,'#8dff5a',120,.4,14);P({k:3,txt:'STOMP!',x:e.x,y:GY+e.y-e.h-50,vy:-160,life:.5,size:40,col:'#8dff5a',sc:.4,rot:rnd(-.2,.2)})}}else if(dx<-24)charge(e,0)}
      else if(e.type==='box'){if((dx<reach+30&&(L.y>-110||mount||power))||(dx<-50&&horde.length))consume(e)}
      else if(e.type==='p'){if(dx<420&&!e.fr&&!e.dz){e.fr=1;e.vx=Math.max(e.vx,.36);if(Math.random()<.3)P({k:3,txt:pick(['EEK!','!','AAH!']),x:e.x,y:GY+e.y-135,vy:-120,life:.45,size:32,col:'#fff',sc:.5})}if(dx<reach+14&&L.y<e.y+110)consume(e)}
      else if(dx<reach+24&&dx>-70&&(L.y<e.y+95||L.size>1.6||mount||power==='ball'))consume(e);
      if(e.x<-220-(e.top||e.wd?e.w/2:0)){e.dead=1;if(e.type==='orb')orbOut=false;if(e.type==='mnt')mntOut=false}
    }
    if(e.dead)ents.splice(i,1);
  }
  const k8=1-Math.exp(-dt*8),dec=Math.exp(-dt*9),n=horde.length;dang=lerp(dang,dg,k8);dpts+=(pts-dpts)*Math.min(1,dt*8);
  for(let i=0;i<n;i++){const f=horde[i];f.dx=lerp(f.dx,slotDx(i,n)+f.jit,k8);f.ox*=dec;f.oy*=dec;f.pop=Math.max(0,f.pop-dt*3);f.ph+=dt*speed/40;f.sq=Math.max(0,(f.sq||0)-dt*5);
    if(f.cv<1){
      const o=f.cv;f.cv=Math.min(1,o+dt*2.3);f.gy=f.y=floorAt(L.x-f.dx);f.vy=0;f.rot=0;
      if(o<.45&&f.cv>=.45){const h=arc(f);for(let j=0;j<5;j++)P({x:h[0]+rnd(-14,14),y:GY+h[1]-50+rnd(-20,20),vx:rnd(-160,160),vy:rnd(-160,160),life:.35,size:rnd(12,20),col:j%2?'rgba(141,255,90,.75)':'rgba(255,255,255,.7)',grow:1,sc:.1});P({k:1,x:h[0],y:GY+h[1]-50,life:.3,size:34,col:'#8dff5a',sc:.1})}
      if(f.cv===1){f.sq=1;f.pop=.45;P({x:L.x-f.dx,y:GY+f.y-4,vx:-60,vy:-50,life:.3,size:14,col:'rgba(255,255,255,.4)',grow:1})}
      continue;
    }
    crew(f,dt)}
  for(let i=flyers.length-1;i>=0;i--){const f=flyers[i];f.vy+=f.g*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.rot+=f.vr*dt;f.life-=dt;if(f.m)fly(f,dt);if(f.life<=0)flyers.splice(i,1)}
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.vy+=p.g*dt;p.x+=(p.vx-speed*p.sc)*dt;p.y+=p.vy*dt;p.life-=dt;if(p.life<=0){pool.push(p);parts[i]=parts[parts.length-1];parts.pop()}}
  for(const s of lines){s.x-=speed*s.v*dt/VW;if(s.x<-.3){s.x=1.1;s.y=Math.random()}}
  shake*=Math.exp(-dt*9);flash=Math.max(0,flash-dt*2.2);punch=Math.max(0,punch-dt*3);cntPop=Math.max(0,cntPop-dt*5);
  if(ban)ban.t+=dt;
  if(started)menuA=Math.max(0,menuA-dt*4);
}

const cast=[
  {zskin:'#78eda0',shirt:'#ff963e',hair:'#562687',pants:'#3b2465',hs:2,shoe:'#ffff9c'},
  {zskin:'#8fef58',shirt:'#4ebffc',hair:'#222056',pants:'#333076',hs:0,shoe:'#65fbfa'},
  leaderLook,
  {zskin:'#6aefb7',shirt:'#ffd043',hair:'#843cc1',pants:'#343279',hs:2,shoe:'#ff7a38'},
  {zskin:'#b2ee58',shirt:'#ff6085',hair:'#ff843f',pants:'#722f89',hs:3,shoe:'#ffdd59'}
];
function pill(x,y,w,h,r,c,l=4){g.fillStyle=c;rr(x,y,w,h,r);if(l){g.lineWidth=l;g.strokeStyle=INK;g.stroke()}}
function oval(x,y,w,h,c,l=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,TAU);g.fill();if(l){g.strokeStyle=INK;g.lineWidth=l;g.stroke()}}
function pipe(x,y,u,v,width,col){g.lineCap='round';g.lineWidth=width;g.strokeStyle=col;line(x,y,u,v)}
function poly(c,...p){g.fillStyle=c;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()}
function badge(x,y,s,fn,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);fn();g.restore()}
function flake(x,y,r){badge(x,y,r/20,()=>{for(let j=0;j<6;j++){g.rotate(TAU/6);pipe(0,0,0,-20,4,'#fff');pipe(0,-10,6,-15,3,'#fff');pipe(0,-10,-6,-15,3,'#fff')}})}
function bubble(x,y,r){
 const grad=g.createRadialGradient(x-r*.28,y-r*.32,1,x,y,r);grad.addColorStop(0,'#ffffff05');grad.addColorStop(.68,'#ffabf335');grad.addColorStop(.95,'#ff73dcbd');grad.addColorStop(1,'#fff');oval(x,y,r,r,grad);oval(x-r*.44,y-r*.58,r*.19,r*.1,'#fff');oval(x-r*.65,y-r*.32,r*.06,r*.06,'#fff');gleam(x+r*.66,y+r*.54,r*.21,'#fff')
}
function ice(x,y,w,h){
 pill(x-w,y-h,2*w,h*2,16,'#61f7ffaa',0);g.strokeStyle='#dbffff';g.lineWidth=5;g.stroke();poly('#ffffff88',x-w+5,y-h+14,x-w+27,y-h+3,x+w*.45,y-h+3,x-w+4,y+h*.63);poly('#84cdff',x+w-3,y,x+w-6,y+h-7,x-w+12,y+h-4);flake(x+w-14,y-h+16,19)
}
function mug(c,foam){
 oval(42,2,23,22,c,5);oval(44,2,10,10,INK);pill(-43,-32,86,68,23,c,5);pill(-37,-24,13,40,6,'#ffffff45',0);oval(0,-30,43,11,'#ffebce',4);oval(0,-29,36,7,'#763346');oval(0,-29,21,4,'#f9c383');
 if(foam){for(let j=0;j<4;j++)oval(-30+j*18,-34-Math.sin(j)*8,14,13,'#fff6d7');oval(-16,-28,8,16,'#fff6d7')}
}
function toast(c){pill(-34,-27,68,67,12,'#c55c26');pill(-43,-42,86,35,18,'#e58737');pill(-27,-30,54,62,9,c,0);pill(-35,-35,70,24,12,c,0);for(let i=0;i<5;i++)oval(-21+i*10,i%2?19:-21,3,2,'#e89042')}
function pigeon(){
 for(const k of [-1,1])badge(k*35,-7,1,()=>{for(let i=0;i<3;i++)oval(k*(13+i*6),i*10,24-i*3,10,'#cbcaff',3)},k*Math.sin(t*17)*.8);
 oval(0,3,40,39,'#9396ed',5);oval(0,15,32,24,'#faf5ff');oval(0,-13,35,28,'#a9a8ff');poly('#ffb53e',-14,1,0,15,14,1,0,-6);for(const k of [-1,1]){oval(16*k,-11,10,12,'#fff');oval(16*k-2,-10,5,7,INK);pipe(k*9,-19,k*23,-27,5,INK)}
}
function face(open,happy){
 for(const k of [-1,1]){
  oval(k*25,9,8,4,'#ff78a8');if(happy||t%3<.12){pipe(k*12,-4,k*21,-7,4,INK);continue}
  oval(k*16,-5,10,13,'#fff',2);oval(k*16-2,-5,6,8,INK);oval(k*16-4,-9,2.5,3,'#fff');pipe(k*9,-14,k*25,-22,5,INK)
 }
 oval(0,12,10,open?13:6,INK);oval(0,open?19:14,6,3,'#ff689d');pill(-6,open?0:6,6,5,1,'#fff',0)
}
function mascot(k,open,happy){
 if(k===3){pigeon();return}
 if(k===1){mug('#ff809c',true);for(const d of [-1,1]){poly(INK,36*d,-33,31*d,-62,9*d,-43);poly('#ffd49c',32*d,-37,29*d,-55,16*d,-43);for(let i=0;i<2;i++)pipe(30*d,4+i*5,48*d,1+i*10,2,INK)}}
 if(k===2){pill(-48,-30,96,68,16,'#ff5c55',5);pill(-41,-26,82,9,5,INK,0);badge(0,-31-(open?25:0)+Math.sin(t*7)*5,.82,()=>toast('#ffdb81'),Math.sin(t*6)*.1);pill(-43,-14,86,48,12,'#fe6866',0);pipe(47,4,55,4,6,INK);pill(51,-3,11,15,5,'#ffe671');for(const j of [-1,1])pill(28*j-8,34,16,8,4,'#76356a');}
 if(!k){oval(0,0,44,44,'#ffce49',5);oval(-7,-6,35,35,'#fff080');for(let i=0;i<4;i++)oval(Math.sin(i*2)*32,Math.cos(i*2)*30,4,4,'#efa445');for(const s of [-1,1])badge(s*35,-7,.77,()=>wings(Math.sin(t*18),'#b46aff'))}
 badge(0,k===2?7:0,k===2?.84:1,()=>face(open,happy));
}
function obstacle(o){
 const k=o.theme;
 if(o.actor){const f=Math.sin(o.ph*1.5);for(const s of [-1,1]){pipe(15*s,-31,22*s+f*9,-9,8,INK);pill(22*s+f*9-12,-13,26,12,6,'#ff6187')}
  badge(0,-61,1,()=>{g.scale(1+.08*f,1-.08*f);mascot(k,false,false)},Math.sin(o.ph)*.16);return}
 for(let j=0;j<3;j++)badge(4*Math.sin(o.ph+j),-22-43*j,.69,()=>{
  if(k===1)mug(['#ffaf40','#7eeae0','#fd79a9'][j]);else if(k===2){toast('#ffdc74');pill(-14,-10,28,21,5,'#fff58c',2)}else if(k===3){oval(0,0,48,33,'#c7b9ff',5);oval(0,0,40,24,'#fff8fe');pipe(-32,0,32,0,3,'#d3bef2')}else{pill(-49,-32,98,64,9,'#f0695b',6);pill(-43,-26,86,11,6,'#ffb679',0);pipe(-36,16,34,-14,8,'#ffcd61');star(0,0,18,0,'#ffed87')}
 },Math.sin(o.ph+j)*.055)
}
function landscape(){
 const a=tour,w=a.wall,k=bi-7;
 if(!w&&bi<8)return;
 g.save();g.lineJoin='round';
 if(w){
  g.globalAlpha=w;g.fillStyle=skyG;g.fillRect(-80,-220,VW+160,VH+400);
  for(let j=0;j<2;j++){
   const size=j?196:128;
   for(let i=0;i<VW/size+1;i++){
    const x=i*size-44,y=(dist*(j?.36:.16)+i*385)%(VH+1050)-850;
    g.fillStyle=BIO[bi].lay[j];g.fillRect(x,y,size-14,1170);g.fillRect(x+24,y-35,48,37);g.fillRect(x+52,y-95,6,80);
    for(let h=0;h<17;h++)for(let m=0;m<3;m++){g.fillStyle=(h*i+m)%3?'#ffefaa66':'#ffffff23';rr(x+12+m*(size-30)/3,y+15+h*65,size*.18,29,4)}
   }
  }
  for(let j=0;j<13;j++){const x=(j*157)%VW,y=(dist*.7+j*297)%(VH+390)-210;pipe(x,y,x,y+74,4,'#fff5')}
  for(let j=0;j<3;j++){const y=(dist*.55+j*537)%(VH+570)-220,x=VW*.16+j*37;badge(x,y,.76,()=>{oval(0,23,76,23,'#ffffff70');for(let i=0;i<3;i++)oval((i-1)*36,9,28,i===1?38:24,'#ffffff9c');face(false,true)})}
 }
 g.globalAlpha=1-w;
 if(bi===8){
  for(let x=-(dist*.28%590)-590;x<VW+150;x+=590){
   const y=GY-213;g.fillStyle='#662244';rr(x,y,390,225,24);pill(x+18,y+42,354,143,16,'#de7957',6);
   for(let j=0;j<7;j++){const u=x+27+j*48;g.fillStyle=j%2?'#ffdb94':'#d5475e';rr(u,y+48,49,77,20);pipe(u+8,y+56,u+38,y+56,5,'#fff6')}
   pill(x+60,y-56,271,88,28,'#60203f',6);txt('CAFÉ',x+194,y-12,63,'#ffd893','center','#a03856');
   for(let j=0;j<4;j++){const f=(t*.6+j/4)%1;g.globalAlpha=(1-w)*.44*(1-f);oval(x+478+Math.sin(f*7)*22,y-55-156*f,17+33*f,17+28*f,'#ffebcd')}
   g.globalAlpha=1-w;badge(x+476,y+14,1.85,()=>{mug('#ffb145',true);face(false,true)},-.12);
  }
 }else if(bi===9){
  g.fillStyle='#254177';g.fillRect(-65,GY-323,VW+140,330);
  for(let x=-(dist*.35%94)-94;x<VW+70;x+=94)for(let j=0;j<4;j++){g.fillStyle=j%2?'#5386ad':'#457aa3';rr(x,GY-316+86*j,89,81,11);g.fillStyle='#ffffff24';rr(x+5,GY-311+86*j,77,7,4)}
  pipe(-80,GY-310,VW+90,GY-310,17,'#233358');
  for(let x=-(dist*.35%540)-540;x<VW+180;x+=540){
   for(let i=0;i<3;i++)badge(x+110*i,GY-310,1,()=>{
    pipe(0,0,0,95,13,'#272048');pipe(0,6,0,91,5,'#a2bddb');if(i===1){pill(-22,81,44,54,9,'#ffc268');for(let j=-1;j<=1;j++)pipe(j*9,90,j*9,116,5,'#934342')}
    else{oval(0,110,42,42,'#a8dafa',5);oval(0,110,35,35,'#312749');if(!i){oval(0,107,25,26,'#fff8ee');oval(-2,109,14,14,'#ffb833')}}
   },Math.sin(t*3+i)*.19);
   badge(x+386,GY-163,1,()=>{pill(-81,-95,162,258,30,'#674089',6);pill(-70,-77,140,85,20,'#271851');pill(-67,16,134,116,15,'#392059');for(let j=-1;j<=1;j++)oval(j*39,-36,14,14,'#ff795e',4);pipe(-41,36,41,36,9,'#fff3aa')})
  }
 }else if(bi===10){
  for(let x=-(dist*.42%770)-770;x<VW+80;x+=770){const y=GY-294;
   pipe(x,y,x,GY,12,'#281345');pipe(x+770,y,x+770,GY,12,'#281345');
   g.strokeStyle='#301746';g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+385,y+173,x+770,y);g.stroke();
   for(let j=1;j<10;j++)badge(x+j*77,y+346*j*.1*(1-j*.1),1,()=>{
    if(j%2){oval(0,8,12,15,'#ffea91',3);oval(0,8,27,27,'#ffec7840')}
    else{poly(INK,-23,-2,23,-2,40,17,29,32,23,28,24,61,-24,61,-23,28,-29,32,-40,17);g.scale(.88,.9);poly(SHIRT[j%8],-23,1,23,1,40,17,29,32,23,28,24,61,-24,61,-23,28,-29,32,-40,17);star(0,31,13,0,'#fff2c7')}
   },.16+Math.sin(t*4+j)*.15)
  }
 }
 g.restore()
}
function turnTrack(){
 const a=tour,w=a.wall,dx=lerp(L.x,VW*.63,w),dy=lerp(GY,VH*.69,w);
 g.translate(dx,dy);g.rotate(-Math.PI*.5*w);g.translate(-L.x,-GY);
 const end=VW+VH+250;
 g.fillStyle=BIO[bi].gnd;g.fillRect(-VH,GY,end+VH,end);g.fillStyle=BIO[bi].edge;g.fillRect(-VH,GY,end+VH,12);
 for(let x=L.x-dist%160-VH;x<end;x+=160){g.fillStyle='#fff5';rr(x,GY+14,95,10,5)}
}
function windows(){
 const a=tour,w=a.wall;if(!w)return;g.save();g.globalAlpha=w;
 const end=VH+VW;
 for(let x=L.x-dist%220-220*(2+Math.ceil(VH/220)),i=Math.floor(dist/220);x<end;x+=220,i++){
  for(let j=0;j<Math.ceil(VW*.4/200);j++)badge(x,GY+114+j*200,1,()=>{
   pill(-76,-83,152,166,15,'#442164',6);pill(-65,-72,130,144,10,(i+j)%3?'#fa9969':'#9364da',0);pill(-60,-66,120,64,8,'#fff3',0);
   if((i+j)%2===0){badge(0,11,1,()=>mascot((i+j)%4,false,true),Math.sin(t*5+i)*.12);pipe(-49,25,-67+Math.sin(t*21)*13,-12,11,'#fff')}
   else{pipe(-64,-5,64,-5,10,'#462858');pipe(0,-70,0,70,10,'#462858')}
   pill(-86,61,172,20,8,BIO[bi].edge,4)
  },Math.PI/2);
  if(i%2===0){poly('#ffe047',x-32,GY-25,x+4,GY-49,x-32,GY-73,x-11,GY-73,x+25,GY-49,x-11,GY-25)}
 }
 g.restore()
}
function rideArt(){
 const a=tour,k=a.theme,z=a.ride,x=L.x,y=GY+L.y;
 if(!z)return;
 g.save();g.globalAlpha=z;g.lineJoin='round';g.lineCap='round';
 if(k===1){
  for(let i=0;i<3;i++){
   g.beginPath();g.moveTo(-60,GY+6);
   for(let u=-60;u<VW+90;u+=14){const h=Math.exp(-Math.pow((u-x)/290,2));g.lineTo(u,GY+10-z*(46+12*Math.sin(u*.027+t*10+i)+h*(72+32*Math.sin(t*6)+12*i)-i*19))}
   g.lineTo(VW+80,GY+27);g.closePath();g.fillStyle=['#7b361d','#fff0bd','#ba5d36'][i];g.fill()
  }
  for(let j=0;j<15;j++){const v=(t*1.9+j/15)%1;oval(x-58-v*221,y-96*Math.sin(v*Math.PI)+v*62,12-v*9,10-v*8,'#fff0c8')}
  badge(x,y+8,1,()=>{oval(0,0,90,15,'#ff5085',5);oval(0,-5,88,10,'#ffdf62');pipe(-44,-6,44,-6,6,'#ff7887');gleam(65,-8,13,'#fff')},Math.cos(t*6)*.19)
 }else if(k===2){
  const n=Math.min(9,a.stack);for(let j=n;j>=0;j--){const u=x+Math.sin(t*9-j*.51)*12,v=y+7+j*13;oval(u,v+5,64,15,'#c76627',4);oval(u,v,64,14,'#ffcb59',3);oval(u,v,54,9,'#ef963a');if(j%3===1)pill(u+24,v+5,10,21,5,'#ffa51d',0)}
  pill(x-22,y-5,44,13,4,'#fff6a0',2);badge(x+5,y+(n+1)*13+16,1,()=>{pipe(-50,0,-186,-19,19,INK);pipe(-50,0,-186,-19,11,'#ff5b64');oval(0,4,86,18,'#476c97',5);oval(0,-2,86,14,'#252040',4)},Math.sin(t*10)*.09)
 }else{
  badge(x,y+3,1,()=>{for(let j=0;j<4;j++){const v=(t*1.3+j*.25)%1;pipe(-74-v*207,5+j*9,-140-v*207,5+j*9,5,'#ffffff99')}
   poly(INK,-116,-16,133,0,-65,48,-58,12);poly('#f4f5ff',-103,-12,113,0,-57,9);poly('#bfaaff',-57,11,108,2,-61,41);poly('#8f79db',-30,17,108,2,-61,41);star(4,10,10,0,'#ff4682')
  },Math.sin(t*5)*.12)
 }
 g.restore()
}
function setPieces(){
 windows();rideArt();
 const a=tour;g.save();g.lineJoin='round';g.lineCap='round';
 for(const o of a.things)badge(o.x,GY+o.y,1,()=>obstacle(o));
 if(a.boss){const b=a.boss,k=a.theme,s=2.15+b.wobble*.42;
  badge(b.x,GY+b.y,s,()=>{
   g.scale(1+.16*b.wobble,1-.22*b.wobble);mascot(k,b.blink>0,b.hits>3);
   badge(0,-(k===2?89:k===1?66:54)-Math.abs(Math.sin(t*5))*6,1,()=>{
    poly(INK,-24,-15,-10,-6,0,-22,10,-6,24,-15,19,9,-19,9);poly('#ffcf28',-21,-11,-9,-2,0,-18,9,-2,21,-11,17,6,-17,6);oval(0,0,4,4,'#ff4289');gleam(-17,-10,6,'#fff')
   },-.2+Math.sin(t*6)*.12)
  },Math.sin(t*5)*.09+b.wobble*.28);
  for(let i=0;i<5;i++)star(b.x+(i-2)*31,GY+b.y+128,13,-1.57,i<b.hits?'#ffeb62':'#fff7');
  for(const o of a.shots)badge(o.x,GY+o.y,.57,()=>{if(o.back){star(0,0,60,0,'#ffb928');star(0,0,39,0,'#fffcaf')}else if(k===2)toast('#ffe7a1');else if(k===3)pigeon();else if(k===1)mug('#7bffda',true);else star(0,0,53,0,'#ffec64')},o.ph);
 }
 if(a.trail.length){for(let i=a.trail.length-1;i>=0;i-=2){const o=a.trail[i];g.globalAlpha=.68*(1-i/a.trail.length);poly(power==='freeze'?'#acffff':'#ffcc63',o.x-29,GY+o.y,o.x,GY+o.y-30-i%5*6,o.x+27,GY+o.y);if(power==='freeze'&&i%4===0)flake(o.x,GY+o.y-68,11)}}g.restore();
}
function showMagic(){
 const a=tour;g.save();g.lineJoin='round';
 if(power==='laser'){
  const fire=a.ray>0||a.boost>.03,x=a.ray>0?a.tx:VW+100,y=GY+(a.ray>0?a.ty:-92+Math.sin(t*19)*60);
  for(const p of a.eye){if(fire){g.globalCompositeOperation='lighter';pipe(p.x,p.y,x,y,a.boost?38:23,'#ff165c55');pipe(p.x,p.y,x,y,a.boost?17:9,'#ff173e');pipe(p.x,p.y,x,y,a.boost?8:4,'#fff5ba');g.globalCompositeOperation='source-over';gleam(x,y,32+Math.sin(t*48)*11,'#ffed89')}
   oval(p.x,p.y,8,7,'#ff2375');gleam(p.x,p.y,fire?14:6,'#fff')}
 }else if(power==='bubble'){
  for(let j=0;j<6;j++){const v=(t*1.3+j/6)%1;bubble(L.x+28+v*380,GY+L.y-66-v*(90+60*Math.sin(j)),9+v*24)}
 }else if(power==='freeze'){for(let j=0;j<5;j++){const f=t*6+j*TAU/5;flake(L.x+Math.sin(f)*61,GY+L.y-54+Math.cos(f)*64,10)}}
 for(const b of a.bits){g.globalAlpha=Math.min(1,b.life*4);badge(b.x,GY+b.y,b.size/16,()=>{
  if(b.kind===1){poly(b.c,-12,13,1,-25,13,10);poly('#fff',1,-25,3,5,13,10)}else if(b.kind===2)star(0,0,17,0,b.c);else if(b.kind===4){pill(-15,-11,30,22,4,b.c,3.5);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(-11,-7,20,4)}else if(b.kind===5){oval(0,0,12,12,b.c,3);oval(-4,-4,3,3,'#fff9')}else if(b.kind===3){if(a.theme===2)badge(0,0,.43,()=>toast('#ffce66'));else if(a.theme===3){oval(0,0,9,21,'#fff');pipe(0,-13,0,24,2,'#b298ff')}else if(a.theme===1){oval(0,0,17,17,'#fff2cf');oval(3,-6,6,5,'#fff')}else star(0,0,15,0,b.c)}else{pill(-15,-9,30,18,4,b.c,2);pipe(-9,-5,8,-5,3,'#ffffffa8')}
 },b.a)}g.restore()
}
function introCrew(){
  const size=Math.min(1.24,VW/838,1+(VH-720)/1900),gap=Math.min(VW*.163,172),cx=VW*.5;
  for(const i of [0,4,1,3,2]){
    const c=cast[i],main=i===2,u=i-2,x=cx+u*gap+Math.sin(t*2+i)*7,ph=t*12+i*1.8,j=Math.max(0,Math.cos(t*2.3+i*2.2)-.76)*(main?60:145),
    sc=size*(main?1.98:Math.abs(u)===1?1.56:1.27),y=GY-3-j;
    g.fillStyle='#13083295';g.beginPath();g.ellipse(x,GY+3,sc*34-j*.34,sc*6,0,0,TAU);g.fill();
    for(let k=0;k<6;k++){
      const p=(t*2.5+k/6+i*.12)%1;g.fillStyle='rgba(233,198,255,'+(.66*(1-p))+')';circle(x-(18+p*52)*sc,GY-4-p*(12+9*Math.sin(k*7)),(4+k%3*2)*sc*(1-p*.65));
    }
    g.strokeStyle=main?'#ffff9e':'#ffffff88';g.lineWidth=3;g.lineCap='round';
    for(let k=0;k<3;k++){const p=(t*1.7+k*.31)%1,a=x-sc*(22+p*32),b=y-sc*(30+k*13);g.globalAlpha=.78*Math.sin(Math.PI*p);line(a,b,a-sc*(12+k*5),b)}g.globalAlpha=1;
    c.hero=main;c.bot=bi===7&&!main;c.top=bi===6&&!main;c.cape=bi===1&&!main;
    drawChar(x,y,sc,c,'z',ph,main?-.03:0,1+.041*Math.sin(ph*2),j>4);
  }
  leaderLook.hero=false;
}
function gleam(x,y,r,col){
  g.fillStyle=col;g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x+1,y-1,x+r*.73,y);g.quadraticCurveTo(x+1,y+1,x,y+r);g.quadraticCurveTo(x-1,y+1,x-r*.73,y);g.quadraticCurveTo(x-1,y-1,x,y-r);g.fill();
}
function logo(){
  const sc=Math.min(VW/787,1+(VH-720)/1450,1.26),cx=VW/2,cy=GY*(VH>950?.368:.307);
  g.save();g.globalAlpha=menuA;g.translate(cx,cy+Math.sin(t*2)*4-140*(1-menuA));g.scale(sc,sc);g.rotate(-.055+.009*Math.sin(t*1.7));
  g.lineJoin='round';g.lineCap='round';
  for(const side of [-1,1]){
    g.save();g.scale(side,1);g.strokeStyle=INK;
    for(let i=0;i<3;i++){
      const x=213-i*4,y=39+i*21;g.lineWidth=20;line(x,y,x+82-i*18,y-5);g.lineWidth=10;g.strokeStyle=['#fff580','#ffca28','#ff852c'][i];line(x,y,x+82-i*18,y-5);g.strokeStyle=INK;
    }g.restore();
  }
  const word=(text,w,y,size,colors,outline)=>{
    g.save();g.translate(0,y);g.transform(1,0,-.095,1,0,0);g.textAlign='center';g.textBaseline='alphabetic';g.font='700 '+size+'px Fredoka, system-ui, sans-serif';
    const measure=g.measureText(text),width=measure.width||w;g.scale(w/width,1);
    const grad=g.createLinearGradient(0,-size*.71,0,2);colors.forEach((c,i)=>grad.addColorStop([0,.49,.51,1][i],c));
    for(const [d,b,c] of [[13,32,'#1c083b'],[1,32,'#1c083b'],[10,15,outline],[1,14,outline],[-2,7,colors[0]]]){g.lineWidth=b;g.strokeStyle=c;g.strokeText(text,0,d)}
    g.fillStyle=grad;g.fillText(text,0,0);g.restore();
  };
  word('DASH',433,121,139,['#fff584','#ffdf35','#ffcb17','#ff8b1c'],'#dc480d');
  word('ZOMBIE',568,1,139,['#e5ff92','#a0fb36','#85ed28','#4cd72c'],'#168943');
  for(const [x,y,h] of [[-262,-3,32],[-235,-2,16],[248,-7,25],[273,-5,14]]){
    const len=h+Math.sin(t*2+x)*3;g.strokeStyle='#1c083b';g.lineWidth=20;line(x,y+14,x,y+len+9);g.strokeStyle='#168943';g.lineWidth=13;line(x,y+4,x,y+len+5);g.strokeStyle='#59db2d';g.lineWidth=10;line(x,y,x,y+len);g.fillStyle='#bdff79';circle(x-1,y+len-1,2);
  }
  for(const [x,y,r] of [[-286,-91,14],[-201,71,9],[191,32,15],[268,114,12],[70,-104,10],[-94,7,11],[299,-65,13],[-302,95,15]])gleam(x,y,r*(1+.3*Math.sin(t*4+x)),'#fffccd');
  g.restore();
}
function draw(){
  const chrome=power==='cyborg',vamp=power==='vampire';
  leaderLook.zskin=chrome?'#bdd0e4':vamp?'#dbc5ff':'#8df25c';leaderLook.shirt=chrome?'#273652':vamp?'#940d45':'#c266ff';leaderLook.hair=chrome?'#35425d':vamp?'#39154a':'#ff4d9d';
  const sx=(Math.random()-.5)*shake,sy=(Math.random()-.5)*shake,z=1+punch*.05;
  g.setTransform(S*z,0,0,S*z,(sx-L.x*(z-1))*S,(sy+cam-GY*(z-1))*S);
  g.fillStyle=skyG;g.fillRect(-60,-240,VW+120,GY+300);g.fillStyle=sunG;g.fillRect(-60,-240,VW+120,GY+300);
  g.fillStyle='#fff';
  for(const s of stars){g.globalAlpha=.35+.5*Math.sin(t*2+s.p)**2;circle(((s.x*VW-dist*.004)%VW+VW)%VW,s.y*(GY-230),s.r)}
  g.globalAlpha=1;
  const mx=VW*(started?.78:.843),my=started?Math.max(130,GY-440):GY*(VW<960?.59:.293);
  g.fillStyle=mgG;circle(mx,my,230);
  if(!started)for(let i=0;i<24;i++){const x=(i*.618%1)*VW,y=((i*13)%23)/23*GY*.64;gleam(x,y,3+(1+Math.sin(t*3+i))*4,'#fff8c8')}
  if(FX){g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,241,201,.045)';for(let i=0;i<7;i++){const a=i*TAU/7+t*.05,w=.11+.05*Math.sin(t*.7+i*2);g.beginPath();g.moveTo(mx,my);g.lineTo(mx+Math.cos(a-w)*900,my+Math.sin(a-w)*900);g.lineTo(mx+Math.cos(a+w)*900,my+Math.sin(a+w)*900);g.fill()}g.globalCompositeOperation='source-over'}
  g.fillStyle=BIO[bi].moon;circle(mx,my,64);g.fillStyle=mnG;circle(mx,my,64);g.fillStyle='rgba(226,190,140,.45)';circle(mx-34,my-30,11);circle(mx+38,my-24,7);circle(mx-40,my+24,6);
  g.fillStyle='rgba(70,30,90,.6)';if(t%4.3<.14){g.fillRect(mx-24,my-2,14,3);g.fillRect(mx+10,my-2,14,3)}else{circle(mx-17,my-1,6);circle(mx+17,my-1,6)}
  g.beginPath();g.arc(mx,my+10,15,.25,Math.PI-.25);g.closePath();g.fill();g.fillStyle='rgba(255,120,160,.35)';circle(mx-34,my+12,8);circle(mx+34,my+12,8);
  const ss=t*.21%1;if(ss<.14){const k=ss/.14,x=VW*(.9-k*.55),y=40+k*150;g.strokeStyle='#fff';g.lineWidth=4;g.lineCap='round';g.globalAlpha=Math.sin(k*Math.PI)*.9;line(x,y,x+100,y-28);g.globalAlpha=1}
  g.fillStyle='rgba(255,255,255,.1)';
  for(let i=0;i<5;i++){const cw=VW+400,cx=((i*397-dist*.03)%cw+cw)%cw-200,cy=60+i*83%Math.max(120,GY-340);circle(cx,cy,34);circle(cx+40,cy+8,26);circle(cx-38,cy+10,22);rr(cx-50,cy+8,104,24,12);circle(cx-8,cy-10,22);circle(cx+34,cy,15)}
  g.strokeStyle=BIO[bi].lay[2];g.lineWidth=3;g.lineCap='round';
  for(let i=0;i<5;i++){const cw=VW+300,x=((i*311+t*(40+i*9)-dist*.02)%cw+cw)%cw-150,y=110+i*47%170+Math.sin(t*1.3+i)*14,f=Math.sin(t*11+i*2)*7;g.beginPath();g.moveTo(x-11,y-f);g.quadraticCurveTo(x-5,y-4,x,y);g.quadraticCurveTo(x+5,y-4,x+11,y-f);g.stroke()}
  if(!started){
    const spread=Math.min(VW*.407,415),dy=VW<960?.63:.4;
    bat(VW*.5-spread,GY*dy+Math.sin(t*2)*14,.93,t*8);bat(VW*.5+spread*.96,GY*(dy+.08)+Math.sin(t*2+3)*13,.74,t*9);
  }
  layers.forEach((l,i)=>{const off=dist*l.par%l.tw;for(let x=-off-l.tw;x<VW+60;x+=l.tw)g.drawImage(l.c,x,GY-l.h+2,l.tw,l.h);if(i===1){g.fillStyle=hz;g.fillRect(-60,GY-260,VW+120,262)}});
  if(bi===6){for(let j=0;j<9;j++){const x=((j*281-dist*.22)%(VW+500)+VW+500)%(VW+500)-250;g.fillStyle='#ffe2c617';g.beginPath();g.ellipse(x,GY-80-j%3*44+Math.sin(t+j)*14,230,35,0,0,TAU);g.fill()}}
  if(bi===7)for(let j=0;j<4;j++){
    const x=VW+100-(t*(98+j*36)+j*481)%(VW+200),y=GY-255-j*43+Math.sin(t*3+j)*17;
    g.save();g.translate(x,y);g.scale(.7,.7);g.fillStyle='#63ffd8';rr(0,-2,96,4,2);rr(-14,16,28,5,2);g.fillStyle='#dbebff';rr(-31,-9,10,18,5);rr(21,-9,10,18,5);visor();g.restore()
  }
  landscape();
  if(tour.wall>0)turnTrack();
  g.fillStyle=BIO[bi].gnd;g.fillRect(-60,GY,VW+120,VH-GY+60);
  g.fillStyle=gd;g.fillRect(-60,GY,VW+120,VH-GY+60);
  g.fillStyle=gnG;g.fillRect(-60,GY,VW+120,80);
  g.fillStyle=BIO[bi].edge;g.fillRect(-60,GY,VW+120,bi===2?12:7);
  for(let x=-(dist%640)-640;x<VW+60;x+=640)g.drawImage(gtl,x,GY,640,46);
  if(bi===5)for(let x=-(dist%48)-48,j=Math.floor(dist/48);x<VW+60;x+=48,j++){g.fillStyle=['#ffd60a','#4cc9f0','#8dff5a'][j%3];circle(x+24,GY+3.5,(j+(t*4|0))%2?5.5:4)}
  if(bi===3){g.fillStyle='#2e2822';for(let x=-(dist%56)-56;x<VW+60;x+=56){g.beginPath();g.moveTo(x,GY);g.lineTo(x+22,GY);g.lineTo(x+15,GY+7);g.lineTo(x-7,GY+7);g.fill()}}
  g.fillStyle='rgba(255,255,255,.05)';
  for(let x=-(dist%160)-160;x<VW+60;x+=160){g.beginPath();g.moveTo(x,GY+7);g.lineTo(x+80,GY+7);g.lineTo(x+40,GY+50);g.lineTo(x-40,GY+50);g.fill()}
  g.fillStyle=BIO[bi].mark;
  for(let r=0,y=GY+84;y<VH+30;r++,y+=110+r*50){const k=1.25+r*.5,gap=240*k,off=dist*k%gap;for(let x=-off-gap;x<VW+60;x+=gap)rr(x,y,90*k,9*k,4*k)}
  if(!started){
    introCrew();g.fillStyle=vig;g.fillRect(0,0,VW,VH);logo();
    if(flash>0){g.fillStyle='rgba(255,246,220,'+flash+')';g.fillRect(0,0,VW,VH)}return;
  }
  setPieces();
  g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=3;
  for(const s of lines){g.globalAlpha=.1+s.v*.07;const x=s.x*VW,y=GY-30-s.y*440;line(x,y,x+s.l*speed/700,y)}
  g.globalAlpha=1;
  if(curTier>0||power||mount){
    const cols=['#ff5d8f','#ffd60a','#4cc9f0'];g.lineWidth=9*L.size;g.lineJoin='round';
    for(let b=0;b<3;b++){
      g.strokeStyle=trG[b];g.beginPath();
      for(let i=0;i<24;i++)g.lineTo(L.x-8-i*16,GY+histAt(i*16/speed)-(28+b*9)*L.size);
      g.stroke();
    }
  }
  for(const e of ents){
    const y=GY+e.y;
    if(e.pl!==undefined){drawBrawl(e);continue}
    if(!e.suck&&!e.ns&&e.type!=='orb'){g.fillStyle='rgba(10,0,30,.3)';g.beginPath();g.ellipse(e.x,GY+5+(e.type==='p'?e.y:0),(e.w||36)/2+4,6,0,0,TAU);g.fill()}
    if(e.ice)ice(e.x,y-52,Math.max(56,e.w*.63||56),65);if(e.gum)bubble(e.x,y-48,65);
    if(e.h&&!e.suck&&!power&&!mount&&e.x>L.x+240)txt('!',e.x,y-e.h-44-Math.abs(Math.sin(t*9))*14,44,'#ff4d6d','center','#fff');
    if(e.type==='orb')drawOrb(e);
    else if(e.type==='p')drawChar(e.x,y,e.sk||1,e.look,'panic',e.ph,e.dz?Math.sin(t*9)*.2:e.rot);
    else if(e.type==='b'){
      g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;line(e.x,y-74,e.x,y-116);
      g.fillStyle=e.bc;g.beginPath();g.ellipse(e.x,y-142,22,27,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.4)';circle(e.x-7,y-151,6);
      drawChar(e.x,y,1,e.look,'hang',e.ph,e.rot);
    }
    else if(e.type==='cop')drawChar(e.x-(e.sw||0)*26,y-(e.win?Math.abs(Math.sin(t*11))*22:0),1.05*(e.sc||1)*(e.sk||1),e.look,'cop',e.ph,(e.rot||0)-(e.sw||0)*.45,1+(e.sw||0)*.12,0,-1);
    else if(e.ns)drawNs(e,y);
    else if(e.type==='mnt'){g.save();g.translate(e.x,y-Math.abs(Math.sin(t*5))*12);g.scale(e.k==='train'?1.1:-1.1,1.1);MD[e.k](0,0);g.restore();star(e.x,y-300-Math.sin(t*5)*8,18,t*2,'#ffd60a')}
    else{g.save();g.translate(e.x,y-35);g.rotate(e.rot||0);if(e.sk)g.scale(e.sk,e.sk);g.translate(0,35);drawProp(e.type,e);g.restore()}
  }
  const bl=power==='ball',tr=mount==='train',R=60+Math.min(army,50),ry=tr?186:mount?mount==='uni'?142:168:bl?R*2-10:0,tor=power==='tornado',ly=GY+L.y-(tor?50+Math.sin(t*8)*14:0);
  if(power){const c=PCOL[power],r=120*L.size,gr=g.createRadialGradient(L.x,ly-45*L.size,10,L.x,ly-45*L.size,r);gr.addColorStop(0,c+'aa');gr.addColorStop(1,c+'00');g.fillStyle=gr;circle(L.x,ly-45*L.size,r)}
  g.fillStyle='rgba(10,0,30,.3)';g.beginPath();g.ellipse(L.x,GY+fl+5,24*L.size*clamp(1+(L.y-fl)/500,.4,1),7*L.size,0,0,TAU);g.fill();
  if(!bl&&!tr){g.beginPath();for(const f of horde)if(!f.pit&&!(f.cv<1)){const hx=L.x-f.dx+f.ox,hy=GY+(f.gy||0)+5;g.moveTo(hx+15,hy);g.ellipse(hx,hy,15,4.5,0,0,TAU)}g.fill()}
  if(tr){
    g.fillStyle='#8a5cff';for(let x=-(dist%44)-44;x<VW+60;x+=44)g.fillRect(x,GY-3,20,9);
    g.fillStyle='#e9ecff';g.fillRect(-60,GY-8,VW+120,5);
    for(let i=Math.min(4,Math.ceil(army/3));i-->0;){const d=196+i*150;g.save();g.translate(L.x-d,GY+histAt(d/speed));g.rotate(clamp((histAt((d-70)/speed)-histAt((d+70)/speed))/140,-.6,.6));drawWagon(i);g.restore()}
  }
  for(let lane=0;lane<3;lane++){
    if(lane===2){
      g.globalAlpha=L.hurt>0&&Math.sin(t*50)>0?.35:1;
      if(mount){g.save();g.translate(L.x,ly);g.rotate(clamp(L.vy/12000,-.15,.15));g.scale(1.15,1.15-L.sq*.14);MD[mount](L.ph*.55,L.y!==fl);g.restore()}
      if(bl)drawBall(L.x,ly,R,L.ph*.4);
      if(power==='laser'){tour.eye=[];tour.base=g.getTransform().inverse()}
      drawChar(L.x-(tr?64:mount?10:0),ly-ry,1.15*L.size,leaderLook,'z',L.ph,mount?0:L.rot+(fatK>.3&&L.y===fl?Math.sin(L.ph*.5)*.08:0),L.y!==fl?1+clamp(Math.abs(L.vy)/7600-.045,-.06,.16):1-L.sq*.29+Math.sin(L.sq*Math.PI)*.125+Math.sin(L.ph*2)*.026,L.y!==fl||tor||(!!mount&&!tr),tor?Math.cos(t*16):1);
      g.globalAlpha=1;
    }
    if(!bl&&!tr)for(let i=horde.length-1-((horde.length-1-lane)%3+3)%3;i>=0;i-=3){
      const f=horde[i],s0=.8+lane*.07;
      if(f.cv<1){const h=arc(f),q=f.cv,k=Math.sin(q*Math.PI),z=q>=.45;drawChar(h[0],GY+h[1]+(lane-1)*7,lerp(1,s0,q)*(1+k*.22),f,z?'z':'panic',t*24,f.cs*TAU*ease(q),z?1+Math.sin((q-.45)*22)*.2*(1-q):1+Math.sin(q*40)*.1,1);continue}
      drawChar(L.x-f.dx+f.ox,GY+f.y+f.oy+(lane-1)*7-Math.sin(f.pop*Math.PI)*22,s0*(1+f.pop*.35),f,'z',f.ph,f.rot,1-(f.sq||0)*.3+clamp(Math.abs(f.vy)/6500,0,.16),f.y!==(f.gy||0));
    }
  }
  if(brg>0&&!power&&!mount){g.strokeStyle='#fff6c6';g.lineCap='round';for(let i=0;i<2;i++){g.globalAlpha=Math.min(1,brg*3)*(i?.9:.35);g.lineWidth=i?5:15;g.beginPath();g.arc(L.x-4,GY+L.y-58,78,-1.05,1.05);g.stroke()}g.globalAlpha=1;gleam(L.x+58,GY+L.y-104,20,'#fff')}
  if(boot)drawBoot();
  if(power==='fat'){const mx=L.x+30*L.size,my=GY+mY();g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=5;for(let i=0;i<8;i++){const p=(t*2.4+i*.37)%1,a=(i-3.5)*.17,d=60+390*(1-p),l=20+50*(1-p);g.globalAlpha=Math.sin(p*Math.PI)*.55;line(mx+Math.cos(a)*d,my+Math.sin(a)*d,mx+Math.cos(a)*(d-l),my+Math.sin(a)*(d-l))}g.globalAlpha=1}
  if(power==='vampire')for(let i=0;i<4;i++){const a=t*4+i*1.57;bat(L.x+Math.sin(a)*179,ly-105+Math.cos(a)*59,.39,a*3)}
  if(tor)drawTornado(L.x+10);
  if(power==='party')drawParty();
  showMagic();
  for(const f of flyers){
    const y=GY+f.y;
    if(f.k==='z'){g.globalAlpha=Math.min(1,f.life*4);if(f.m===8&&f.op)chute(f.x,y);drawChar(f.x,y,f.sc||.9,f.look,'z',t*26,f.rot,f.st||1,0);g.globalAlpha=1}
    else if(f.k==='cop')drawChar(f.x,y,1.05,f.look,'cop',0,f.rot,1,1,-1);
    else if(f.k==='bal'){g.fillStyle=f.col;g.beginPath();g.ellipse(f.x,y,22,27,0,0,TAU);g.fill()}
    else{g.save();g.translate(f.x,y-35);g.rotate(f.rot);g.translate(0,35);drawProp(f.k,f);g.restore()}
  }
  for(const p of parts){
    const a=p.life/p.max;g.globalAlpha=Math.min(1,a*2);g.globalCompositeOperation=p.k===1||p.k===2?'lighter':'source-over';
    if(p.k===2){const r=p.r0+(1-a)*p.r1;g.strokeStyle=p.col;g.lineWidth=p.size*a+1;g.beginPath();g.ellipse(p.x,p.y,r,r*p.flat,0,0,TAU);g.stroke()}
    else if(p.k===1)star(p.x,p.y,p.size*(.4+a*.6),p.rot+a*4,p.col);
    else if(p.k===3){g.save();g.translate(p.x,p.y);g.rotate(p.rot);txt(p.txt,0,0,p.size*(1.3-a*.3),p.col,'center',INK);g.restore()}
    else if(p.k===4){g.globalAlpha=a*.4;drawChar(p.x,p.y,1.15*L.size,leaderLook,'z',0,p.rot,1,1)}
    else if(p.k===5){const s=p.size*(.5+a*.5);g.fillStyle=p.col;g.beginPath();g.moveTo(p.x,p.y+s);g.bezierCurveTo(p.x-s*1.6,p.y-s*.3,p.x-s*.6,p.y-s*1.3,p.x,p.y-s*.4);g.bezierCurveTo(p.x+s*.6,p.y-s*1.3,p.x+s*1.6,p.y-s*.3,p.x,p.y+s);g.fill()}
    else{const r=p.size*(p.grow?1.8-a:a);g.fillStyle=p.col;circle(p.x,p.y,r);if(p.grow&&FX){g.fillStyle='rgba(255,255,255,.3)';circle(p.x-r*.28,p.y-r*.3,r*.5)}}
  }
  g.globalAlpha=1;
  g.globalCompositeOperation='source-over';g.fillStyle=BIO[bi].lay[2];
  for(let gap=620,x=-(dist*1.9%gap)-gap;x<VW+200;x+=gap){g.fillStyle=BIO[bi].lay[2];circle(x,VH+20-cam,100);circle(x+96,VH+36-cam,72);circle(x-88,VH+42-cam,62);g.fillStyle='rgba(255,255,255,.08)';circle(x-26,VH-8-cam,60);circle(x+84,VH+16-cam,42)}
  g.setTransform(S,0,0,S,0,0);
  g.fillStyle=vig;g.fillRect(0,0,VW,VH);
  const ra=Math.min(1,ouch*.9+dang*(.25+.15*Math.sin(t*14)));
  if(ra>.02){g.globalAlpha=ra;g.fillStyle=rv;g.fillRect(0,0,VW,VH);g.globalAlpha=1}
  const zl=Math.max(punch*.8,power||mount?.4:0,L.hurt);
  if(zl>.04){
    const cx=VW/2,cy=VH*.46,sd=t*18|0;
    g.fillStyle='#fff';g.globalAlpha=zl*.42;g.beginPath();
    for(let i=0;i<30;i++){const h=Math.abs(Math.sin(i*91.7+sd*37.3)),a=i*TAU/30+h*.15,k=.45+h*.25,w=.008+h*.022;g.moveTo(cx+Math.cos(a-w)*VW*.75,cy+Math.sin(a-w)*VH*.75);g.lineTo(cx+Math.cos(a)*VW*.75*k,cy+Math.sin(a)*VH*.75*k);g.lineTo(cx+Math.cos(a+w)*VW*.75,cy+Math.sin(a+w)*VH*.75)}
    g.fill();g.globalAlpha=1;
  }
  if(flash>0){g.globalAlpha=flash;g.fillStyle='#fff';g.fillRect(0,0,VW,VH);g.globalAlpha=1}
  const hs=VW<900?1.3:1;
  if(setK>.01){const h=VH*.045*setK;g.fillStyle='#160a3a';g.fillRect(0,0,VW,h);g.fillRect(0,VH-h,VW,h+2)}
  g.save();g.translate(22*hs,20*hs);g.scale(hs,hs);
  g.fillStyle='#8df25c';circle(28,30,24);g.fillStyle='#fff';circle(22,27,8);circle(37,28,6);g.fillStyle=INK;circle(23.5,27,3.2);circle(38,28,2.3);
  g.beginPath();g.arc(29,39,8,.15,Math.PI-.15);g.closePath();g.fill();
  g.fillStyle='#ff9ecb';g.beginPath();g.moveTo(12,10);g.lineTo(-2,2);g.lineTo(0,20);g.closePath();g.moveTo(12,10);g.lineTo(24,0);g.lineTo(26,16);g.closePath();g.fill();g.fillStyle='#fff';circle(12,10,4);
  txt(String(army),64,32,46*(1+cntPop*.35),ouch>0?'#ff8fb0':'#fff','left',INK);
  if(lossN&&lossT>0){g.globalAlpha=Math.min(1,lossT*3);txt('-'+lossN,82+String(army).length*28,30-(1-lossT)*10,34,'#ff8fb0','left',INK);g.globalAlpha=1}
  star(15,84,14,-Math.PI/2+Math.sin(t*3)*.2,'#ffd60a');txt(String(Math.round(dpts)),36,86,30,'#ffd60a','left',INK);
  g.fillStyle='rgba(10,0,30,.45)';rr(2,108,96,10,5);g.fillStyle=mult>1?'#ff9ecb':'#b388ff';rr(2,108,Math.max(10,96*(mult>8?1:chain%8/8)),10,5);
  txt('x'+mult,106,114,26*(1+(mult>1?cntPop*.3:0)),mult>1?'#ff9ecb':'#fff','left',INK);
  g.restore();
  if(power||mount){const w=Math.min(300,VW*.34),x=VW/2-w/2,y=30*hs;g.fillStyle='rgba(10,0,30,.45)';rr(x-4,y-4,w+8,26,13);g.fillStyle=power?PCOL[power]:'#b388ff';rr(x,y,Math.max(18,w*(power?powerT/PDUR:mountT/MDUR)),18,9);if(tr&&tix)txt('+'+tix+' ABOARD',VW/2,y+46,28,'#8dff5a','center',INK)}
  const by=Math.max(170,GY-410);
  if(ban){
    const k=ban.t,q=Math.min(1,k*4)-1,sc=1+2.7*q*q*q+1.7*q*q,a=k>1?1-(k-1)*3:1;
    if(a<=0)ban=null;
    else{g.globalAlpha=a;g.save();g.translate(VW/2,by);g.scale(sc,sc);g.rotate(Math.sin(t*10)*.03);txt(ban.txt,0,0,Math.min(100,VW*.1,VW*1.36/ban.txt.length),ban.col,'center',INK);g.restore();g.globalAlpha=1}
  }
  if(menuA>0)logo();
  if(tour.boss)txt('TAP TO BAT IT BACK!',VW/2,84*hs,26,'#ffef86','center',INK);
  if(tour.wall>.5||specials[power])txt(tour.wall>.5?'TAP TO ROCKET':power==='laser'?'TAP TO ZAP':power==='freeze'?'TAP TO DASH':'TAP TO POP',VW/2,84*hs,26,'#fff','center',INK);
  if(vamp||chrome)txt(vamp?'TAP TO FLAP':'TAP TO PULSE',VW/2,85*hs,25,'#fff','center',INK);
}

function pace(raw){
  if(wskip>0){wskip--;return}
  if(!(raw>0)||raw>100)return;
  wsum+=raw;
  if(++wn<60)return;
  const avg=wsum/wn;wn=0;wsum=0;
  if(avg<best)best=avg;
  if(avg>24&&avg>best*1.45){
    if(++bad>=2&&qual>.6){bad=0;qual=Math.max(.6,qual*.8);wskip=30;applySize()}
  }else bad=0;
}
let pgk='',pgT=-9;
function emitProg(force){
  if(!host.prog)return;
  if(!force&&t-pgT<1)return;
  pgT=t;
  const n=army,k=bi+'|'+n+'|'+(pts/20|0);
  if(k===pgk)return;
  pgk=k;host.prog({bi,n,pts:Math.round(pts)});
}
function sync(){
  const s=started?1:0,p=power||mount?1:0;
  if(s!==ps||curTier!==pt||p!==pp){ps=s;pt=curTier;pp=p;host.state(started,curTier,!!p)}
  emitProg(false);
}
function restore(d){
  if(!d||typeof d!=='object')return;
  const n=clamp(Math.round(+d.n)||0,0,99999999),b=clamp(Math.round(+d.bi)||0,0,BIO.length-1),p=clamp(Math.round(+d.pts)||0,0,Number.MAX_SAFE_INTEGER);
  if(b!==bi){bi=b;applySize()}
  horde.length=0;tum.length=0;
  for(let i=0;i<Math.min(n,MAXV);i++){
    const f=Object.assign({},mkLook(),{ph:rnd(0,6),pop:0,jit:rnd(-5,5),y:0,vy:0,rot:0,sp:rnd(-13,13),ko:0});
    f.dx=slotDx(i,n)+f.jit;f.ox=0;f.oy=0;horde.push(f);
  }
  army=n;pts=dpts=p;chain=0;mult=1;pgk='';
  if(started){ents.length=parts.length=flyers.length=0;power=mount=null;orbOut=mntOut=false;L.y=L.vy=L.rot=L.flip=L.jumps=0;nextSpawn=dist;newScene()}
  if(!started&&(n>0||p>0)){started=true;menuA=0;applySize();speed=Math.max(speed,700);nextMountAt=t+15;nextBird=t+9;newScene()}
  emitProg(true);
}
function still(){if(!running)try{draw()}catch(e){}}
function frame(now){
  if(!running){looping=false;return}
  try{pace(now-last);
  const raw=Math.min(.033,(now-last)/1000||0);last=now;adt=adt&&raw?adt+(raw-adt)*.12:raw;const dt=Math.abs(raw-adt)<adt*.35?adt:raw;
  update(dt);draw();sync();
  if(host.flush)host.flush();
  }finally{raf(frame)}
}

return{
  resize(w,h,dpr){dim.w=w;dim.h=h;dim.dpr=dpr;applySize()},
  press,dev,restore,still,
  stage(k){setI=Math.max(0,SETS.indexOf(k));startSet()},
  sim(n,tap){for(let i=0;i<n;i++){if(tap&&Math.random()<tap)jump();update(1/60)}draw();return{army,bi,lost:lostAll,fly:flyers.length,x:L.y,power,mount,ents:ents.length,horde:horde.length,fatK,age:t-tour.at}},
  world(b){if(!started&&BIO[b]){bi=b;applySize();flash=.19;emit('biome')}},
  setRunning(v){
    running=v;
    if(!v)emitProg(true);
    if(v&&!looping){looping=true;last=0;adt=0;wn=0;wsum=0;raf(frame)}
  }
};
}

root.ZombieDash={createGame};
})(typeof self!=='undefined'?self:globalThis);
