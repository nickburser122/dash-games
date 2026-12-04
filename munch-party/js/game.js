(()=>{
const W=384,H=216,G=188,GD=34,MT=G-60,INK='#1a1033',WIN=5,ZC=1.4;
const cv=document.getElementById('g'),cx=cv.getContext('2d');
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const R=Math.random,rnd=(a,b)=>a+R()*(b-a),cl=(v,a,b)=>v<a?a:v>b?b:v,sg=v=>v<0?-1:1,rd=Math.round;
const h2=(c,i)=>c.length<6?parseInt(c[i]+c[i],16):parseInt(c.substr(i*2-1,2),16),mix=(a,b,t)=>'rgb('+[1,2,3].map(i=>rd(h2(a,i)*(1-t)+h2(b,i)*t))+')';

function el(x,ox,oy,rx,ry,c){x.fillStyle=c;for(let j=Math.ceil(oy-ry);j<=oy+ry;j++){const t=(j-oy)/ry,hw=Math.sqrt(Math.max(0,1-t*t))*rx,a=rd(ox-hw),b=rd(ox+hw);if(b>a)x.fillRect(a,j,b-a,1)}}
function sh(x,ox,oy,rx,ry,p){el(x,ox,oy,rx,ry,p[0]);el(x,ox-.5,oy-1,rx-1,ry-1,p[1]);if(rx>5)el(x,ox-rx*.22,oy-ry*.3,rx*.6,ry*.48,mix(p[1],p[2],.3));el(x,ox-rx*.35,oy-ry*.45,rx*.3,ry*.22,p[2])}
function tri(x,ox,top,h,hw,c,inv){x.fillStyle=c;for(let k=0;k<h;k++){const w=Math.max(1,rd((k+1)/h*hw*2));x.fillRect(rd(ox-w/2),top+(inv?h-1-k:k),w,1)}}
function ol(c,col){const w=c.width,h=c.height,o=mk(w+2,h+2),x=o.getContext('2d'),t=mk(w,h),y=t.getContext('2d');y.drawImage(c,0,0);y.globalCompositeOperation='source-in';y.fillStyle=col;y.fillRect(0,0,w,h);for(let j=0;j<3;j++)for(let i=0;i<3;i++)x.drawImage(t,i,j);x.drawImage(c,1,1);return o}
function part(w,h,f){const c=mk(w,h);f(c.getContext('2d'));return ol(c,INK)}

const FUR={cat:['#5b4a9c','#a08fe8','#dcd2ff'],bun:['#a9a3cc','#f3f0ff','#ffffff'],fox:['#a8401a','#f4862a','#ffc670'],pan:['#9a9fbd','#eef1ff','#ffffff']};
const KIT=[['#9c1b5e','#ff4f9a','#ffb0d4'],['#1746a0','#2fa4ff','#a6e4ff']],DK='#2a2440',CONF=['#ff4f9a','#ffe14a','#2fa4ff','#7dff7a','#ffffff'];

function head(k,b){
const c=mk(26,26),x=c.getContext('2d'),f=FUR[k],pn=k=='pan';
if(k=='cat')for(const e of[6,20]){tri(x,e,3,8,4.5,f[1]);tri(x,e,6,4,2,'#ff8fc0')}
if(k=='fox')for(const e of[5,21]){tri(x,e,1,10,5,f[1]);tri(x,e,1,3,1.5,DK);tri(x,e,6,4,2,'#ffe2b0')}
if(k=='bun')for(const e of[8,18]){sh(x,e,7,3,7,f);el(x,e,7,1.2,4,'#ff9cc8')}
if(pn)for(const e of[5,21])el(x,e,9,4,4,DK);
sh(x,13,17,10.5,8,f);
if(k=='fox'){el(x,7,21,4,3,'#fff3df');el(x,20,21,4,3,'#fff3df')}
if(k=='cat'){x.fillStyle=f[0];x.fillRect(12,10,1,3);x.fillRect(15,10,1,3)}
for(const e of[10,18]){
if(pn)el(x,e,16.5,3,3.2,DK);
x.fillStyle=pn?'#fff':INK;
if(b){x.fillRect(e-1,17,1,1);x.fillRect(e,16,1,1);x.fillRect(e+1,17,1,1)}
else{x.fillRect(e-1,15,2,3);x.fillStyle=pn?INK:'#fff';x.fillRect(pn?e:e-1,pn?16:15,1,1)}}
x.fillStyle='#ff8fb8';x.fillRect(5,19,2,1);x.fillRect(21,19,2,1);
x.fillStyle=k=='cat'||k=='bun'?'#ff5c8a':DK;x.fillRect(13,19,2,1);
x.fillStyle=INK;x.fillRect(14,21,1,1);
if(b){x.fillRect(13,21,3,1);x.fillStyle='#ff5c8a';x.fillRect(13,22,3,1)}
return ol(c,INK)}

const SP={};
for(const k in FUR){const f=FUR[k];SP[k]={h:[head(k,0),head(k,1)],hd:part(5,5,x=>sh(x,2.5,2.5,2.5,2.5,f)),
tl:k=='fox'?part(13,8,x=>{sh(x,7,4,6,3.5,f);el(x,2.5,4,2.5,2.5,'#fff3df')}):k=='cat'?part(5,5,x=>el(x,2.5,2.5,2.5,2.5,f[1])):part(6,6,x=>k=='pan'?el(x,3,3,3,3,DK):sh(x,3,3,3,3,f))}}
const BODY=KIT.map(p=>part(14,13,x=>{sh(x,7,6.5,6.5,6,p);x.fillStyle='#fff';x.fillRect(7,6,3,1);x.fillRect(8,5,1,3)}));
const FOOT=KIT.map(p=>part(8,5,x=>sh(x,4,2.5,4,2.5,[p[0],'#fff','#fff'])));
const BC=['#c9781a','#ffd23a','#fff6b0'],BALL=[];
for(let i=0;i<8;i++)BALL.push(part(16,16,x=>{sh(x,8,8,7.5,7.5,BC);for(let s=0;s<3;s++){const a=i/8*2.094+s*2.094;el(x,8+Math.cos(a)*4,8+Math.sin(a)*4,2,2,'#ff4f9a')}}));
const PIP0=part(8,8,x=>el(x,4,4,4,4,'#3a2a66')),PIP1=part(9,9,x=>{sh(x,4.5,4.5,4.5,4.5,BC);x.fillStyle='#ff4f9a';x.fillRect(5,5,2,2)});
const SHD=mk(20,6);el(SHD.getContext('2d'),10,3,9,2.5,'#000');
const CLD=mk(42,16);{const x=CLD.getContext('2d');el(x,12,10,10,5,'#e88fb0');el(x,23,8,11,7,'#e88fb0');el(x,32,11,8,4,'#e88fb0');el(x,12,9,9,4,'#ffd9e8');el(x,23,7,10,6,'#ffd9e8');el(x,32,10,7,3,'#ffd9e8')}
const MC=[['#3d1f7a','#7b45d6','#b48cff'],['#0f5a5a','#1fb7a6','#8ff5e0']],EYES=[[13,34,6,7],[28,46,5,6]];
const MUN=MC.map(p=>part(46,92,x=>{el(x,4,84,38,82,p[0]);el(x,3,84,36,79,p[1]);el(x,10,16,4,6,p[2]);x.clearRect(0,84,46,8);el(x,24,66,4,3,p[0]);el(x,8,60,3,2,p[0]);el(x,33,76,2.5,2,p[0]);for(let i=0;i<5;i++)tri(x,5+i*8,84,6,3.5,'#fff',1);for(const e of EYES){el(x,e[0],e[1],e[2]+1,e[3]+1,INK);el(x,e[0],e[1],e[2],e[3],'#fff')}}));
const LIP=MC.map(p=>part(44,12,x=>{for(let i=0;i<4;i++)tri(x,7+i*9,0,6,3.5,'#fff');el(x,2,15,40,10,p[1]);el(x,2,17,38,10,p[0])}));

const BG=mk(W,H);{
const x=BG.getContext('2d'),B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],sk=['#1d1147','#3a1c6e','#6a2c8f','#a83f8f','#e8627a','#ff9a62','#ffd27a'];
for(let j=0;j<170;j++)for(let i=0;i<W;i++){const f=j/170*6,b=f|0;x.fillStyle=sk[(f-b)*16>B[j&3][i&3]?b+1:b];x.fillRect(i,j,1,1)}
for(let j=-30;j<=30;j++){if(j>2&&j%6<2)continue;const hw=Math.sqrt(900-j*j);x.fillStyle=j<0?'#fff3b0':'#ffe07a';x.fillRect(rd(192-hw),120+j,rd(hw*2),1)}
for(let i=0;i<W;i++){const y=132+Math.sin(i*.03)*9+Math.sin(i*.011+2)*13|0;x.fillStyle='#4b2a7a';x.fillRect(i,y,1,H-y);x.fillStyle='#7a44a8';x.fillRect(i,y,1,2)}
for(let i=0;i<W;i++){const y=152+Math.sin(i*.05+1)*5+Math.sin(i*.017)*8|0;if(i%19==7)tri(x,i,y-10,11,4,'#174840');x.fillStyle='#1f5a52';x.fillRect(i,y,1,H-y);x.fillStyle='#3a8a6a';x.fillRect(i,y,1,2)}
for(let i=0;i<16;i++){x.fillStyle=i&1?'#2fa84f':'#3cbf5a';x.fillRect(i*24,168,24,48)}
x.fillStyle='#9dff8a';x.fillRect(0,167,W,2);
x.fillStyle='#1f8a48';for(let j=G+3;j<H;j++)for(let i=(j&1);i<W;i+=2)if(j>G+12||((i>>1)+j)%3==0)x.fillRect(i,j,1,1);
x.fillStyle='#e8ffe0';x.fillRect(191,169,2,47);for(let a=0;a<6.28;a+=.03)x.fillRect(rd(192+Math.cos(a)*34),rd(G+2+Math.sin(a)*10),1,1);
for(let i=0;i<160;i++){x.fillStyle=i&1?'#7fe07a':'#1c7a40';x.fillRect(R()*W|0,170+R()*44|0,1,2)}
for(let i=0;i<16;i++){const fx=R()*W|0,fy=G+10+R()*14|0;x.fillStyle=i&1?'#ff8fc0':'#ffe14a';x.fillRect(fx-1,fy,3,1);x.fillRect(fx,fy-1,1,3);x.fillStyle='#fff';x.fillRect(fx,fy,1,1)}}

const TC=new Map();
const FG={'A':'.###./#...#/#...#/#####/#...#/#...#/#...#','B':'####./#...#/#...#/####./#...#/#...#/####.','C':'.###./#...#/#..../#..../#..../#...#/.###.','D':'####./#...#/#...#/#...#/#...#/#...#/####.','E':'#####/#..../#..../####./#..../#..../#####','F':'#####/#..../#..../####./#..../#..../#....','G':'.###./#...#/#..../#.###/#...#/#...#/.####','H':'#...#/#...#/#...#/#####/#...#/#...#/#...#','I':'.###./..#../..#../..#../..#../..#../.###.','J':'..###/...#./...#./...#./...#./#..#./.##..','K':'#...#/#..#./#.#../##.../#.#../#..#./#...#','L':'#..../#..../#..../#..../#..../#..../#####','M':'#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#','N':'#...#/##..#/##..#/#.#.#/#..##/#..##/#...#','O':'.###./#...#/#...#/#...#/#...#/#...#/.###.','P':'####./#...#/#...#/####./#..../#..../#....','Q':'.###./#...#/#...#/#...#/#.#.#/#..#./.##.#','R':'####./#...#/#...#/####./#.#../#..#./#...#','S':'.####/#..../#..../.###./....#/....#/####.','T':'#####/..#../..#../..#../..#../..#../..#..','U':'#...#/#...#/#...#/#...#/#...#/#...#/.###.','V':'#...#/#...#/#...#/#...#/#...#/.#.#./..#..','W':'#...#/#...#/#...#/#.#.#/#.#.#/##.##/#...#','X':'#...#/#...#/.#.#./..#../.#.#./#...#/#...#','Y':'#...#/#...#/.#.#./..#../..#../..#../..#..','Z':'#####/....#/...#./..#../.#.../#..../#####','0':'.###./#...#/#..##/#.#.#/##..#/#...#/.###.','1':'..#../.##../..#../..#../..#../..#../.###.','2':'.###./#...#/....#/...#./..#../.#.../#####','3':'####./....#/....#/.###./....#/....#/####.','4':'...#./..##./.#.#./#..#./#####/...#./...#.','5':'#####/#..../####./....#/....#/#...#/.###.','6':'.###./#..../#..../####./#...#/#...#/.###.','7':'#####/....#/...#./..#../.#.../.#.../.#...','8':'.###./#...#/#...#/.###./#...#/#...#/.###.','9':'.###./#...#/#...#/.####/....#/....#/.###.',':':'...../..#../..#../...../..#../..#../.....','!':'..#../..#../..#../..#../..#../...../..#..','?':'.###./#...#/....#/...#./..#../...../..#..','.':'...../...../...../...../...../...../..#..',',':'...../...../...../...../...../..#../.#...','+':'...../...../..#../#####/..#../...../.....','-':'...../...../...../.###./...../...../.....','\'':'..#../..#../...../...../...../...../.....','(':'...#./..#../.#.../.#.../.#.../..#../...#.',')':'.#.../..#../...#./...#./...#./..#../.#...','/':'....#/....#/...#./..#../.#.../#..../#....'};
function tx(s,size,c1,c2){const key=s+'|'+size+c1+c2;let o=TC.get(key);if(o)return o;
const sc=size>=22?3:size>=14?2:1,bd=sc==3?1:0,pt=Math.round(size*.19)+1,t=String(s).toUpperCase(),ad=6*sc,w=Math.max(1,t.length*ad-sc)+bd+(sc==3?2:0),h=pt+7*sc+bd+1,b=mk(w,h),bx=b.getContext('2d');
for(let k=0;k<t.length;k++){const g=FG[t[k]];if(!g)continue;const rw=g.split('/');for(let j=0;j<7;j++){bx.fillStyle=j<4?c1:c2;for(let i=0;i<5;i++)if(rw[j][i]=='#')bx.fillRect(k*ad+i*sc,pt+j*sc,sc+bd,sc+bd)}}
const o1=ol(b,INK),sl=mk(o1.width,o1.height),sx=sl.getContext('2d');sx.drawImage(o1,0,0);sx.globalCompositeOperation='source-in';sx.fillStyle=INK;sx.fillRect(0,0,sl.width,sl.height);
o=mk(o1.width,o1.height+2);const og=o.getContext('2d');og.drawImage(sl,0,2);og.drawImage(o1,0,0);TC.set(key,o);return o}
function T(s,x,y,size,c1,c2,al){const o=tx(s,size,c1,c2||c1);cx.drawImage(o,rd(al==0?x:al==2?x-o.width:x-o.width/2),rd(y))}

let AC=null,mute=false,mt=0,ms=0;
function au(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state=='suspended')AC.resume()}
function tone(f,d,type,v,f2,t0){if(!AC||mute)return;const t=AC.currentTime+(t0||0),o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}
function noise(d,v){if(!AC||mute)return;const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(R()*2-1)*(1-i/n);const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=v;s.buffer=b;s.connect(g);g.connect(AC.destination);s.start()}
const SFX={
jump:()=>tone(300,.12,'square',.05,620),
kick:()=>{tone(180,.1,'triangle',.22,70);noise(.05,.06)},
mega:()=>{tone(900,.35,'sawtooth',.09,90);noise(.25,.14)},
bounce:()=>tone(240,.05,'triangle',.08,160),
zoom:()=>tone(200,.18,'sawtooth',.05,900),
chomp:()=>{tone(120,.25,'square',.14,40);noise(.2,.15)},
goal:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,.14,'square',.08,0,i*.09)),
win:()=>[523,523,659,784,659,784,1047].forEach((f,i)=>tone(f,.2,'square',.08,0,i*.15)),
tick:()=>tone(660,.08,'square',.06),
go:()=>tone(990,.3,'square',.07),
bonk:()=>tone(400,.2,'square',.07,100)};
const LEAD=[0,,7,,4,,7,12,9,,5,,9,,12,,7,,11,,14,,11,7,12,,7,,4,7,0,,],BASS=[0,5,7,0];
function music(dt){if(!AC)return;mt+=dt;while(mt>.16){mt-=.16;const n=LEAD[ms%32];if(n!=null)tone(523.25*2**(n/12),.13,'square',.022);if(ms%2==0)tone(130.8*2**((BASS[ms>>3&3]+(ms%4?12:0))/12),.15,'triangle',.07);if(ms%4==2)noise(.03,.02);ms++}}

let gs='menu',mode=0,sel=0,pick=0,cup=0,rno=0,cend=0,wipe=1,cw=[0,0],ct=[0,0],sc=[0,0],phz='ready',ptm=1,tm=0,shake=0,freeze=0,flash=0,last=-1,gotx=0,paused=0;
const held=[[0,0],[0,0]],hit=[[0,0],[0,0]],zcd=[0,0],jaw=[0,0],ait=[0,0],pop=[0,0],P=[],DIR=[1,-1];
const ball={x:W/2,y:46,vx:0,vy:0,rot:0,fire:0,own:-1,dead:0,sq:0};
const ch=[['bun',0,1],['pan',1,1],['cat',0,0],['fox',1,0]].map(([k,team,role])=>({k,team,role,x:0,y:G,vx:0,vy:0,gr:1,ph:R()*6,sq:0,dash:0,stun:0,spin:0,cd:0,kick:0,bl:rnd(1,4),face:DIR[team]}));
const home=c=>c.role?(c.team?W-GD-48:GD+48):W/2-DIR[c.team]*46;
const fest=()=>phz=='goal'||phz=='win'||phz=='cup';
const clr=()=>{hit[0][0]=hit[0][1]=hit[1][0]=hit[1][1]=0};
function pt_(x,y,vx,vy,l,c,s,g){P.push({x,y,vx,vy,l,m:l,c,s:s||2,g:g||0})}
function burst(x,y,n,cols,sp,g,l){if(n>13)pt_(x,y,0,0,.35,'#fff',9);for(let i=0;i<n;i++){const a=R()*6.28,v=rnd(.3,1)*sp;pt_(x,y,Math.cos(a)*v,Math.sin(a)*v,rnd(.5,1)*(l||.5),cols[i%cols.length],R()<.3?3:2,g==null?200:g)}}
function dust(x,y,n){for(let i=0;i<n;i++)pt_(x+rnd(-4,4),y-1,rnd(-40,40),rnd(-40,-5),rnd(.2,.4),'#e8ffe0',2,90)}
function kickoff(t){phz='ready';ptm=t;ball.x=W/2;ball.y=46;ball.vx=ball.vy=0;ball.fire=0;ball.dead=0;for(const c of ch){c.x=home(c);c.y=G;c.vx=c.vy=0;c.gr=1;c.dash=c.stun=c.spin=0;c.face=DIR[c.team]}if(game)k2()}
function start(m){mode=m;gs=m?'play':'menu';wipe=1;cup=m&&pick>4?pick-4:0;rno=0;cw=[0,0];ct=[0,0];if(cup)game=0;else if(pick<5)game=pick;sc=[0,0];zcd[0]=zcd[1]=0;P.length=0;last=-1;for(const h of held)h[0]=h[1]=0;kickoff(m?2:1);if(m)SFX.goal()}
function goal(t){sc[t]++;last=t;phz='goal';ptm=2.3;jaw[1-t]=.9;pop[t]=.6;ball.dead=1;ball.fire=0;shake=8;flash=.6;freeze=.1;SFX.chomp();SFX.goal();burst(t?GD:W-GD,G-30,30,CONF,220,300,1.6);for(let i=0;i<40;i++)pt_(rnd(0,W),rnd(-30,0),rnd(-20,20),rnd(40,110),2.5,CONF[i%5],2,40)}
function wallX(y){const h=MT-y;return h<82?4+38*Math.sqrt(1-(h/82)**2):0}

const KM={KeyA:[0,0],KeyW:[0,0],KeyS:[0,1],KeyD:[0,1],KeyK:[1,0],ArrowUp:[1,0],ArrowLeft:[1,0],KeyL:[1,1],ArrowDown:[1,1],ArrowRight:[1,1]};
function press(p,b){au();if(mode==1)p=0;if(!held[p][b])hit[p][b]=1;held[p][b]=1}
function rel(p,b){if(mode==1)p=0;held[p][b]=0}
addEventListener('keydown',e=>{const k=KM[e.code],c=e.code;if(Dash.isOpen()){if(c=='Escape'||c=='KeyP'||c=='Enter'||c=='Space')Dash.resume();e.preventDefault();return}if(k||c=='Space')e.preventDefault();if(e.repeat)return;au();
if(c=='KeyM')mute=!mute;
else if(c=='KeyF'){const d=document;if(d.fullscreenElement)d.exitFullscreen();else if(d.documentElement.requestFullscreen)d.documentElement.requestFullscreen()}
else if(c=='Escape'||c=='KeyP')Dash.toggle();
else if(c=='Backspace'){if(gs=='menu')Dash.hub();else start(0)}
else if(gs=='menu'&&(c=='Digit1'||c=='Numpad1'))start(1);
else if(gs=='menu'&&(c=='Digit2'||c=='Numpad2'))start(2);
else if(gs=='menu'&&(c=='Enter'||c=='Space'))start(sel+1);
else if(k)press(k[0],k[1])});
addEventListener('keyup',e=>{const k=KM[e.code];if(k)rel(k[0],k[1])});
const ptrs=new Map();
function pd(x,y,m,btn,id){if(Dash.isOpen())return;au();const r=cv.getBoundingClientRect(),gx=(x-r.left)/r.width*W,gy=(y-r.top)/r.height*H;
if(gs=='menu'){if(gx<48&&gy<20){Dash.hub();return}if(gy>30&&gy<63){pick=cl(gx/77|0,0,4);start(0);SFX.tick()}else if(gy>=63&&gy<85){pick=gx<W/2?5:6;start(0);SFX.tick()}else if(gy>=85&&gy<111)start(gx<W/2?1:2);return}
if(gx>160&&gx<224&&gy>2&&gy<17){Dash.pause();return}
if(gx>160&&gx<224&&gy>17&&gy<38){start(0);SFX.tick();return}
const p=m?1:gx<W/2?0:1,b=m?(btn==2?1:0):gy<H/2?1:0;ptrs.set(id,[p,b]);press(p,b)}
function pu(id){const v=ptrs.get(id);if(v){rel(v[0],v[1]);ptrs.delete(id)}}
addEventListener('mousedown',e=>{e.preventDefault();pd(e.clientX,e.clientY,1,e.button,'m'+e.button)});
addEventListener('mouseup',e=>pu('m'+e.button));
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('touchstart',e=>{e.preventDefault();for(const t of e.changedTouches)pd(t.clientX,t.clientY,0,0,t.identifier)},{passive:false});
for(const n of['touchend','touchcancel'])addEventListener(n,e=>{for(const t of e.changedTouches)pu(t.identifier)});
addEventListener('blur',()=>{for(const h of held)h[0]=h[1]=0;if(gs!='menu')Dash.pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){for(const h of held)h[0]=h[1]=0;if(gs!='menu')Dash.pause()}});

const GN=['MUNCH BALL','ZOOMY RACE','BEAR BUMP','BALLOON POP','SPLAT DASH'],GS=['FEED THE MONSTER','RUN, BONK, WIN!','PUSH THEM OFF!','POP THEIR BALLOONS!','PAINT THE FLOOR!'],GT=['GOAL!','WINNER!','SPLASH!','POP!','SPLAT!'],FXN=['BIG!','TINY!','ZOOM!','BRRR!','SWAP!'],WD=['#6b3a1a','#b06a34','#e0a060'],BF=[['#a9a3cc','#f3f0ff','#ffffff'],WD],LEN=2600,O=[],FT=[];
let game=0,camx=0,IW=124,IA=0,IX=W/2,IY=162,itm=3,box=null,pen=null,ptn=4,rt=0,rs=0;
const wn=()=>game?3:WIN,sz=c=>c.big>0?1.6:c.tiny>0?.6:1,scr=c=>game==1?[c.x-camx,c.y-15]:game>2?[c.x,c.y-15]:[IX+c.x*Math.cos(IA),IY+c.x*Math.sin(IA)+c.y-18];
SFX.pow=()=>[659,880,1319].forEach((f,i)=>tone(f,.1,'square',.07,0,i*.06));
SFX.splash=()=>{noise(.4,.2);tone(320,.35,'sine',.12,60)};
const LOG=part(20,10,x=>{sh(x,10,5,10,5,WD);el(x,3,5,2,3.5,WD[2])}),
SPR=part(18,14,x=>{x.fillStyle='#fff3df';x.fillRect(6,6,6,8);sh(x,9,5,9,5,['#b01030','#ff4060','#ff9ab0']);el(x,5,5,1.5,1.5,'#fff');el(x,12,4,2,2,'#fff')}),
BOX=part(14,14,x=>{x.fillStyle='#c9781a';x.fillRect(0,0,14,14);x.fillStyle='#ffd23a';x.fillRect(1,1,12,12);x.fillStyle='#fff6b0';x.fillRect(1,1,12,2);x.fillStyle=INK;x.fillRect(4,3,6,2);x.fillRect(8,5,2,2);x.fillRect(6,7,2,2);x.fillRect(6,10,2,2)}),
BEAR=BF.map((f,t)=>part(38,20,x=>{el(x,3,9,2.5,2.5,f[1]);sh(x,16,11,13,8,f);el(x,15,4,7,2.5,KIT[t][1]);el(x,25,3,2.5,2.5,f[0]);sh(x,29,9,7,6.5,f);el(x,34,11,3,2.5,'#fff3df');x.fillStyle=INK;x.fillRect(35,9,2,2);x.fillRect(29,7,2,2)})),
PAW=BF.map(f=>part(7,8,x=>sh(x,3.5,4,3.5,4,f)));
function say(s,x,y,c){FT.push({s,x:cl(x,30,W-30),y,l:1,c})}
function pow(c,o){const ld=game==1?c.x-o.x:0,e=(ld>30?[1,3,4,4,0]:ld<-30?[0,2,2,4,0]:[0,1,2,3,4])[R()*5|0],p=scr(c),bad=e==1||e==3;
if(e==0){c.big=5;c.tiny=0}else if(e==1){c.tiny=5;c.big=0}else if(e==2){if(game%3==1)c.rock=2;else{c.dash=.5;c.face=sg(o.x-c.x);c.vx=c.face*260}}else if(e==3)c.frz=1.6;else{const q=c.x;c.x=o.x;o.x=q;if(game==3){const w=c.y;c.y=o.y;o.y=w}flash=.25}
say(FXN[e],p[0],p[1]-30,bad?'#2fa4ff':'#ffe14a');burst(p[0],p[1],14,CONF,170);(bad?SFX.bonk:SFX.pow)()}
function bonk(c,v){const p=scr(c);c.stun=1;c.iv=1.8;c.vx=v;c.vy=-190;c.gr=0;c.dash=0;shake=5;SFX.bonk();burst(p[0],p[1],10,['#fff','#ffe14a'],160);say('BONK!',p[0],p[1]-20,'#ff4f9a')}
function fall(c){const p=scr(c);c.out=1;c.wx=p[0];c.wy=p[1]+18;c.vy=-130;c.vx=sg(c.x)*Math.max(50,Math.abs(c.vx));c.spin=0;SFX.bonk();say('WHOA!',p[0],p[1]-30,'#fff')}
function win2(t){sc[t]++;last=t;phz='goal';ptm=2.6;pop[t]=.6;shake=6;flash=.5;SFX.goal();for(let i=0;i<50;i++)pt_(rnd(0,W),rnd(-40,0),rnd(-20,20),rnd(40,110),2.5,CONF[i%5],2,40)}
function k2(){const a=ch[2],b=ch[3];FT.length=0;box=null;itm=2;
for(const c of[a,b]){c.big=c.tiny=c.rock=c.frz=c.iv=c.mud=c.out=c.sq=c.kick=0;c.y=game==2?0:G;c.bal=2;c.aj=0;c.face=DIR[c.team]}
if(game==1){a.x=44;b.x=60;a.face=b.face=1;camx=0;O.length=0;for(let x=260;x<LEN-120;x+=rnd(60,120)){const k=[0,1,2,3,3,4][R()*6|0];O.push({x,k,y:k==3&&R()<.5?G-44:G-9})}}
else if(game==2){a.x=-60;b.x=60;IW=124;IA=0;pen=null;ptn=4}
else{a.x=game==3?120:70;b.x=W-a.x;rt=20;PT.fill(0);NB.x=W/2;NB.v=R()<.5?26:-26;if(game==3)a.y=b.y=130,a.gr=b.gr=0}}
function g2(dt,live,fe){
const A=[ch[2],ch[3]],rc=game==1,oc=camx;
for(let t=0;t<2;t++){const c=A[t],o=A[1-t],s=sz(c),ok=c.stun<=0&&c.frz<=0&&!c.out;
zcd[t]-=dt;for(const k of['dash','stun','big','tiny','rock','frz','iv','mud','cd','bl','kick'])c[k]-=dt;c.sq-=dt*6;if(c.bl<0)c.bl=rnd(1.5,4);
if(c.stun>0&&!c.gr)c.spin+=dt*16;else if(c.stun<=0&&!c.out)c.spin=0;
let j=0,z=0;
if(mode==0||(mode==1&&t)){ait[t]-=dt;if(ait[t]<=0&&live){ait[t]=rnd(.2,.5);const sk=mode?cl(.4+(sc[0]-sc[1])*.15,.2,.8):.6,d=o.x-c.x;
if(rc){if(O.some(q=>!q.hit&&q.k==0&&q.x-c.x>8&&q.x-c.x<60))j=R()<sk+.2;if(d>0&&d<60?R()<sk:R()<sk*.2)z=1}
else if(pen&&Math.abs(pen.x-c.x)<45&&R()<sk+.2)j=1;else if(Math.abs(d)<80&&R()<sk*.5)z=1;else if(o.dash>0?R()<sk:R()<sk*.12)j=1}}
else{j=hit[t][0]||held[t][0];z=hit[t][1]||held[t][1]}
if(fe){j=last==t&&R()<.15;z=0}
if(j&&ok&&c.gr&&c.dash<=0){c.vy=fe?-170:-250;c.gr=0;if(!fe)SFX.jump()}
if(z&&live&&ok&&zcd[t]<=0){zcd[t]=ZC;c.dash=.32;SFX.zoom();if(!rc){c.face=sg(o.x-c.x);c.vx=c.face*160}}
if(c.dash>0||c.rock>0){const p=scr(c);pt_(p[0]+rnd(-6,6),p[1]+rnd(-6,8),0,0,.25,c.rock>0?'#ff7a2a':KIT[t][2],3)}
if(rc){let v=live&&ok?95+cl((o.x-c.x)*.3,0,50):0;if(c.mud>0)v*=.45;if(c.tiny>0)v*=.8;if(v&&c.rock>0)v=250;if(v&&c.dash>0)v=290;
c.vx+=(v-c.vx)*Math.min(1,dt*(c.stun>0&&!c.gr?1:8));
if(live)for(const q of O){const dx=Math.abs(q.x-c.x);if(q.hit||dx>16*s)continue;
if(q.k==3){if(Math.abs(c.y-14*s-q.y)<16*s+4){q.hit=1;pow(c,o)}}
else if(q.k==4){if(c.gr&&c.rock<.4){c.rock=.9;SFX.zoom();say('WHEEE!',c.x-camx,G-50,'#ffe14a')}}
else if(q.k==1){if(c.gr&&c.big<=0&&c.rock<=0){if(c.mud<=0)SFX.bounce();c.mud=.2;if(R()<.3)pt_(c.x-camx,G-2,rnd(-30,30),rnd(-70,-20),.4,'#7a4a24',2,300)}}
else if(c.y>G-10&&c.cd<=0&&dx<11*s){
if(q.k==2){c.vy=-340;c.gr=0;c.cd=.4;q.b=tm+.3;SFX.jump();say('BOING!',c.x-camx,G-50,'#7dff7a')}
else if(c.dash>0||c.rock>0||c.big>0){q.hit=1;SFX.kick();burst(q.x-camx,G-6,12,WD,170)}
else if(c.stun<=0){c.cd=.6;c.stun=.7;c.iv=1.2;c.vy=-170;c.gr=0;c.vx=70;SFX.bonk();say('OOPS!',c.x-camx,G-50,'#fff')}}}
c.x+=c.vx*dt;c.ph+=Math.abs(c.vx)*dt*.17;
if(!c.gr){c.vy+=640*dt;c.y+=c.vy*dt;if(c.y>=G){c.y=G;c.vy=0;c.gr=1;c.sq=1;dust(c.x-camx,G,4)}}
if(phz=='live'&&c.x>=LEN)win2(t)}
else if(c.out==1){c.vy+=500*dt;c.wx+=c.vx*dt;c.wy+=c.vy*dt;c.spin+=dt*9;if(c.wy>186){c.out=2;SFX.splash();burst(c.wx,184,28,['#fff','#8fd0ff','#2fa4ff'],230,400,1);shake=7;if(phz=='live')win2(1-t)}}
else if(!c.out){
if(c.gr){if(!live)c.vx*=1-4*dt;else{const d=o.out?-c.x:o.x-c.x,dir=Math.abs(c.x)>IW-22?-sg(c.x):Math.abs(d)>6?sg(d):0;
if(ok&&c.dash<=0){c.vx+=(dir*60-c.vx)*3*dt;if(dir)c.face=dir}else if(c.dash<=0)c.vx*=1-(c.frz>0?.2:1.2)*dt;
c.vx+=Math.sin(IA)*240*dt}}
else{c.vy+=640*dt;c.y+=c.vy*dt;if(c.y>=0){if(Math.abs(c.x)>IW+4)fall(c);else{c.y=0;c.vy=0;c.gr=1;c.sq=1;
if(live&&c.cd<=0&&c.stun<=0){const d=o.x-c.x;shake=Math.max(shake,2*s);SFX.bounce();if(o.gr&&!o.out&&Math.abs(d)<70){o.vy=-110;o.gr=0;o.cd=.6;o.vx+=sg(d)*(70-Math.abs(d))*s}}}}}
c.x+=c.vx*dt;c.ph+=Math.abs(c.vx)*dt*.2;
if(c.gr&&!c.out&&Math.abs(c.x)>IW+4)fall(c)}}
const a=A[0],b=A[1],sa=sz(a),sb=sz(b),dx=b.x-a.x,dd=Math.abs(dx),d=sg(dx);
if(live&&!a.out&&!b.out&&dd<(rc?8:13)*(sa+sb)){const hi=a.y<b.y?a:b,lo=hi==a?b:a,gap=lo.y-hi.y;
if(gap>12*sz(lo)){if(hi.vy>0&&hi.stun<=0&&lo.iv<=0&&gap<(rc?30:44)*sz(lo)){const p=scr(lo);lo.stun=1;lo.iv=1.8;lo.sq=3;lo.vx*=.3;lo.dash=0;hi.vy=-230;hi.vx+=rc?40:sg(hi.x-lo.x)*40;shake=5;SFX.bonk();say('SQUISH!',p[0],p[1]-24,'#ffe14a');burst(p[0],p[1],10,['#fff','#ffe14a'],150)}}
else if(rc){const pa=(a.dash>0)+(a.rock>0)*2+(a.big>0)*2,pb=(b.dash>0)+(b.rock>0)*2+(b.big>0)*2;if(pa>pb&&b.iv<=0)bonk(b,-50);else if(pb>pa&&a.iv<=0)bonk(a,-50)}
else{const ma=sa*sa,mb=sb*sb,ov=13*(sa+sb)-dd,rel=(a.vx-b.vx)*d;a.x-=d*ov*mb/(ma+mb);b.x+=d*ov*ma/(ma+mb);
if(rel>0){const k=1.5*(a.vx-b.vx)/(ma+mb);a.vx-=k*mb;b.vx+=k*ma;if(rel>50)SFX.bounce();
for(const[p,q,e]of[[a,b,d],[b,a,-d]])if(p.dash>0&&q.iv<=0){const w=scr(q);q.vx+=e*30*sz(p);q.stun=.5;q.iv=1.2;q.vy=-90;q.gr=0;q.cd=.6;p.dash=0;shake=6;freeze=.06;SFX.mega();say('BOOM!',w[0],w[1]-26,'#ff7a2a');burst(w[0],w[1],14,['#fff','#ffe14a','#ff7a2a'],200)}}}}
if(rc){camx+=(cl(Math.max(a.x,b.x)-W*.6,0,LEN-W+80)-camx)*Math.min(1,dt*5);for(const c of A)c.x=Math.max(c.x,camx+12);const dc=camx-oc;for(const p of P)p.x-=dc;for(const f of FT)f.x-=dc}
else{IX=W/2+Math.sin(tm*.6)*34;IY=162+Math.sin(tm*2)*1.5;if(live){IW=Math.max(50,IW-3*dt);itm-=dt;if(itm<0&&!box){box={x:rnd(16-IW,IW-16),y:-170};itm=rnd(3,6)}}
let w=0;for(const c of A)if(!c.out)w+=c.x*sz(c)**2;IA+=(cl(w/IW*.18,-.22,.22)+Math.sin(tm*1.4)*.04-IA)*2*dt;
if(box){box.y=Math.min(-9,box.y+140*dt);if(Math.abs(box.x)>IW-4)box=null;else if(live)for(let t=0;t<2&&box;t++){const c=A[t];if(!c.out&&Math.abs(c.x-box.x)<13*sz(c)+7&&box.y>c.y-44*sz(c)){box=null;pow(c,A[1-t])}}}
if(live){ptn-=dt;if(ptn<0&&!pen){const e=R()<.5?1:-1;pen={x:-e*(IW+8),d:e};ptn=rnd(5,8);SFX.tick()}}
if(pen){pen.x+=pen.d*95*dt;if(pen.x*pen.d>IW+8)pen=null;else if(live)for(const c of A)if(!c.out&&c.gr&&c.iv<=0&&Math.abs(c.x-pen.x)<12*sz(c)+6){const p=scr(c);c.vx+=pen.d*110/sz(c);c.vy=-150;c.gr=0;c.iv=1;c.cd=.6;shake=4;SFX.bonk();say('WHEE!',p[0],p[1]-26,'#fff')}}}
for(let i=FT.length-1;i>=0;i--){const f=FT[i];f.y-=22*dt;if((f.l-=dt)<=0)FT.splice(i,1)}}
function ice(c,x,y,w,h){if(c.frz>0){cx.globalAlpha=.55;cx.fillStyle='#bfeaff';cx.fillRect(x-w,y-h,w*2,h+1);cx.globalAlpha=1;cx.fillStyle='#fff';cx.fillRect(x-w,y-h,w*2,2);cx.fillRect(x-w,y-h,2,h)}}
function bear(c){const t=c.team,run=c.gr&&Math.abs(c.vx)>8?2:0,up=fest()&&last==t,b=Math.sin(tm*8+t)*.8;
cx.save();if(!c.out)cx.translate(rd(c.x),rd(c.y));cx.scale(sz(c)*c.face,sz(c)*(c.stun>0?.6:1-.3*cl(c.sq,0,1)));
for(const[lx,q]of[[-10,0],[-4,3.14],[7,3.14],[13,0]])dS(PAW[t],lx+Math.sin(c.ph+q)*run,-4-Math.max(0,Math.cos(c.ph+q))*run);
dS(BEAR[t],3,-14);dS(BODY[t],-2,-28+b);dS(SP[c.k].h[up||c.stun>0||c.bl<.12?1:0],0,-39+b);dS(SP[c.k].hd,6,up?-46+Math.sin(tm*20)*2:-27+b);
if(c.stun>0)for(let i=0;i<3;i++){cx.fillStyle=i&1?'#fff':'#ffe14a';cx.fillRect(Math.cos(tm*9+i*2.1)*11,-60+Math.sin(tm*9+i*2.1)*3,3,3)}
ice(c,2,0,22,50);cx.restore()}
function d2(){const A=[ch[2],ch[3]];
if(game==1){
for(let i=0;i<8;i++){const w=(camx*.5/64|0)+i,x=i*64-rd(camx*.5%64),h=18+w*7%14;cx.fillStyle='#6b3a1a';cx.fillRect(x-1,160,3,8);tri(cx,x,162-h,h,8,w&1?'#2f9a5a':'#27864e');tri(cx,x-1,162-h,h>>1,3,'#7fe07a')}
for(let i=0;i<17;i++){cx.fillStyle=(i+(camx/24|0))&1?'#2fa84f':'#3cbf5a';cx.fillRect(i*24-rd(camx%24),168,24,48)}
cx.fillStyle='#9dff8a';cx.fillRect(0,167,W,2);cx.fillStyle='#e0b070';cx.fillRect(0,G-2,W,13);cx.fillStyle='#c08a50';cx.fillRect(0,G+10,W,2);for(let i=0;i<9;i++)cx.fillRect(i*48-rd(camx%48),G+4,10,2);
const f=rd(LEN-camx);if(f<W+40){for(let j=0;j<7;j++)for(let i=0;i<2;i++){cx.fillStyle=(i+j)&1?INK:'#fff';cx.fillRect(f+i*4,G-2+j*2,4,2)}cx.fillStyle=INK;cx.fillRect(f+3,G-56,2,54);T('FINISH',f+4,G-76+Math.sin(tm*6)*2,12,'#fff','#ffe14a')}
for(const q of O){const x=q.x-camx;if(q.hit||x<-20||x>W+20)continue;
if(q.k==0)dS(LOG,x,G-5);else if(q.k==1){el(cx,rd(x),G+3,17,3.5,'#5a3418');el(cx,rd(x)-2,G+2,12,2,'#7a4a24')}else if(q.k==2)dS(SPR,x,G-(tm<q.b?4:8));else if(q.k==4)for(let i=0;i<3;i++){cx.fillStyle=((tm*9|0)+3-i)%3?'#ff7a2a':'#fff6b0';for(let r=0;r<7;r++)cx.fillRect(rd(x)-13+i*9+3-Math.abs(r-3),G+1+r,4,1)}else dS(BOX,x,q.y+Math.sin(tm*5+q.x)*2)}
for(const c of A){const s=sz(c),x=rd(c.x-camx);cx.save();cx.translate(x,G);cx.scale(s,s);cx.translate(-rd(c.x),-G);chG(c);cx.restore();ice(c,x,G+(c.y-G)*s,15*s,36*s)}
if(gs!='menu'){cx.fillStyle=INK;cx.fillRect(111,9,162,6);cx.fillStyle='#3a2a66';cx.fillRect(112,10,160,4);for(const c of A){const px=rd(112+cl(c.x/LEN,0,1)*156);cx.fillStyle=INK;cx.fillRect(px-1,c.team?12:3,6,8);cx.fillStyle=KIT[c.team][1];cx.fillRect(px,c.team?13:4,4,6)}}}
else{WAT.forEach((c,j)=>{cx.fillStyle=c;cx.fillRect(0,166+j*10,W,10)});
for(let i=0;i<W;i+=2){const y=165+rd(Math.sin(i*.09+tm*2.2)*1.4+Math.sin(i*.031-tm*1.3));cx.fillStyle=WAT[0];cx.fillRect(i,y,2,167-y);cx.fillStyle='#dff4ff';cx.fillRect(i,y,2,1)}
cx.globalAlpha=.45;el(cx,rd(IX),rd(IY)+16,IW+4,5,'#0f3f7a');cx.globalAlpha=1;cx.fillStyle='#8fd0ff';for(let i=0;i<16;i++)cx.fillRect((i*61+tm*(6+i%3*5))%(W+20)-20,170+i*37%44,12,1);
cx.save();cx.translate(rd(IX),rd(IY));cx.rotate(IA);cx.fillStyle='#6fb8e8';cx.fillRect(4-IW,10,IW*2-8,6);cx.fillStyle='#bfeaff';cx.fillRect(-IW,0,IW*2,11);cx.fillStyle='#fff';cx.fillRect(-IW,0,IW*2,3);
cx.fillStyle='#8fd0ff';for(let i=-5;i<6;i++)if(Math.abs(i*22)<IW-8)cx.fillRect(i*22,6,7,1);
if(box)dS(BOX,box.x,box.y);if(pen){cx.save();cx.translate(rd(pen.x),0);cx.scale(pen.d,1);dS(PEN,0,-6);cx.restore()}for(const c of A)if(!c.out)bear(c);cx.restore();
for(const c of A)if(c.out==1){cx.save();cx.translate(c.wx,c.wy);cx.rotate(c.spin);bear(c);cx.restore()}}
for(const f of FT)T(f.s,f.x,f.y,14,'#fff',f.c)}

function update(dt){
const menu=gs=='menu';
if(menu){if(hit[0][0]){pick=(pick+1)%7;start(0);SFX.tick();clr();return}if(hit[1][0]){sel^=1;SFX.tick()}if(hit[0][1]||hit[1][1]){start(sel+1);clr();return}}
if(phz=='ready'){ptm-=dt;ball.y=46+Math.sin(tm*6)*3;if(ptm<=0){phz='live';gotx=.7;SFX.go()}}
else if(phz=='goal'){ptm-=dt;if(ptm<=0){if(menu&&pick>4){game=(game+1)%5;sc=[0,0];P.length=0;wipe=1;kickoff(1)}else if(sc[last]>=wn()){if(menu){sc=[0,0];kickoff(1)}else{phz='win';ptm=0;SFX.win();if(cup){const m=cup==2&&rno==4?3:1;cw[last]++;ct[0]+=sc[0]*m;ct[1]+=sc[1]*m;cend=cup==1?cw[last]>2:rno>3}}}else kickoff(1)}}
else if(phz=='win'||phz=='cup'){ptm+=dt;if(R()<.4)pt_(rnd(0,W),-4,rnd(-20,20),rnd(30,80),3,CONF[R()*5|0],2,30);if(ptm>2.5&&(hit[0][0]||hit[0][1]||hit[1][0]||hit[1][1]||cup&&phz=='win'&&ptm>8)){if(cup&&phz=='win'){P.length=0;if(cend){phz='cup';ptm=0;last=cup==1?(cw[0]>cw[1]?0:1):ct[0]>ct[1]?0:ct[1]>ct[0]?1:last;flash=.6;SFX.win()}else{rno++;game=rno;sc=[0,0];wipe=1;zcd[0]=zcd[1]=0;kickoff(2);SFX.goal()}}else start(0);clr();return}}
const live=phz=='live',fe=fest();
if(game>2)g3(dt,live,fe);else if(game)g2(dt,live,fe);else{
for(let t=0;t<2;t++){
zcd[t]-=dt;
let j=0,z=0;const mine=ch.filter(c=>c.team==t&&c.stun<=0);
if(mode==0||(mode==1&&t==1)){ait[t]-=dt;if(ait[t]<=0&&live){ait[t]=rnd(.25,.6);const sk=mode?cl(.36+(sc[0]-sc[1])*.12,.15,.85):.6;let d=999;for(const c of mine)d=Math.min(d,Math.hypot(ball.x-c.x,ball.y-c.y+14));if(d<85&&R()<sk*.4)z=1;else if(d<60&&ball.y<G-36&&R()<sk)j=1}}
else{j=hit[t][0]||held[t][0];z=hit[t][1]||held[t][1]}
if(fe){j=j||(last==t&&R()<.15);z=0}
if(j){let did=0;for(const c of mine)if(c.gr&&c.dash<=0){c.vy=fe?-rnd(150,230):-240;c.gr=0;did=1;dust(c.x,G,4)}if(did&&!fe)SFX.jump()}
if(z&&live&&zcd[t]<=0&&mine.length){zcd[t]=sc[t]<sc[1-t]-1?ZC*.65:ZC;SFX.zoom();for(const c of mine){const dx=ball.x-c.x,dy=ball.y-(c.y-14),m=Math.hypot(dx,dy)||1,v=dy/m*320;c.dash=.3;c.vx=dx/m*320;c.vy=c.gr?Math.min(v,-30):v;c.gr=0;c.face=sg(dx)}}}
for(const c of ch){
const d=DIR[c.team];c.cd-=dt;c.kick-=dt;c.sq-=dt*6;c.bl-=dt;if(c.bl<0)c.bl=rnd(1.5,4);
if(c.stun>0){c.stun-=dt;if(!c.gr)c.spin+=dt*16*sg(c.vx);else c.vx*=1-4*dt;if(c.stun<=0)c.spin=0}
else if(c.dash>0){c.dash-=dt;pt_(c.x+rnd(-4,4),c.y-14+rnd(-6,6),0,0,.25,KIT[c.team][2],3);if(c.dash<=0)c.vx*=.3}
else{let tg=home(c);if(live){const own=c.team?ball.x>W*.56:ball.x<W*.44;tg=c.role?(own?ball.x-d*9:tg+(ball.x-W/2)*.2):ball.x-d*9}
const sp=(c.role?80:100)*(sc[c.team]<sc[1-c.team]-1?1.18:1),dx=tg-c.x,want=Math.abs(dx)>3?sg(dx)*sp:0;c.vx+=(want-c.vx)*Math.min(1,dt*(c.gr?12:4));
if(Math.abs(c.vx)>10)c.face=sg(c.vx);else if(live)c.face=sg(ball.x-c.x)}
if(!c.gr){c.vy+=640*dt*(c.dash>0?.15:1);c.y+=c.vy*dt;if(c.y>=G){c.y=G;if(c.stun>0&&c.vy>150){c.vy*=-.45;dust(c.x,G,5)}else{c.vy=0;c.gr=1;c.sq=1;dust(c.x,G,4)}}}
c.x=cl(c.x+c.vx*dt,GD+12,W-GD-12);c.ph+=Math.abs(c.vx)*dt*.17;
if(live&&c.cd<=0&&c.stun<=0){const hx=c.x,hy=c.y-15,dx=ball.x-hx,dy=ball.y-hy,m=Math.hypot(dx,dy);
if(m<18){c.cd=.22;
if(ball.fire>0&&ball.own!=c.team&&c.dash<=0){c.stun=1;c.vx=sg(ball.vx)*150;c.vy=-210;c.gr=0;c.cd=.6;ball.vx*=.8;SFX.bonk();burst(hx,hy,10,['#fff','#ffe14a'],160);shake=4}
else{const n=m||1;ball.x=hx+dx/n*18;ball.y=Math.min(hy+dy/n*18,G-7);c.kick=.18;
if(c.dash>0){ball.vx=d*440;ball.vy=-rnd(30,110);ball.fire=1;ball.own=c.team;freeze=.08;shake=6;SFX.mega();burst(ball.x,ball.y,18,['#fff','#ffe14a','#ff7a2a'],240);c.dash=Math.min(c.dash,.06)}
else{ball.fire=0;if(c.gr){ball.vx=d*rnd(130,190);ball.vy=-rnd(150,220)}else{ball.vx=d*rnd(200,260);ball.vy=-rnd(60,150)}SFX.kick();burst(ball.x,ball.y,5,['#fff','#ffe14a'],110)}}}}}
if(live){const b=ball;b.vy+=380*dt;b.vx*=1-.2*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.rot+=b.vx*dt*.14;
if(b.y>G-7){b.y=G-7;if(b.vy>50){b.vy*=-.72;b.sq=1;SFX.bounce();dust(b.x,G,3)}else b.vy=0;b.vx*=1-1.2*dt}
if(b.y<8){b.y=8;b.vy=Math.abs(b.vy)*.7}
for(let s=0;s<2;s++){const lx=s?W-b.x:b.x;
if(b.y>=MT){if(lx<GD+14)b.vx+=(s?1:-1)*120*dt;if(lx<GD-2){goal(1-s);break}}
else{const wl=wallX(b.y);if(lx-7<wl){b.x=s?W-wl-7:wl+7;b.vx=(s?-1:1)*(Math.abs(b.vx)*.8+25);b.fire=Math.min(b.fire,.15);SFX.bounce()}}}
if(b.fire>0){b.fire-=dt;pt_(b.x+rnd(-3,3),b.y+rnd(-3,3),-b.vx*.1,rnd(-30,10),.35,R()<.5?'#ffe14a':'#ff7a2a',3)}}
}
for(let i=P.length-1;i>=0;i--){const p=P[i];p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if((p.l-=dt)<=0)P.splice(i,1)}
for(let s=0;s<2;s++){jaw[s]=Math.max(0,jaw[s]-dt);pop[s]=Math.max(0,pop[s]-dt)}
ball.sq-=dt*5;wipe=Math.max(0,wipe-dt*1.8);shake=Math.max(0,shake-dt*18);flash=Math.max(0,flash-dt*2);gotx-=dt;clr()}

function dS(s,x,y){cx.drawImage(s,rd(x-s.width/2),rd(y-s.height/2))}
function drawCh(c){
const s=SP[c.k],p=c.ph,run=c.gr&&Math.abs(c.vx)>12,fe=fest(),cheer=fe&&last==c.team,sad=fe&&last!=c.team,sq=Math.max(0,c.sq)*3+(sad?2:0),bob=run?Math.abs(Math.sin(p))*2:c.gr?Math.sin(tm*5+c.ph)*.8:0,st=c.gr?0:cl(-c.vy/80,-2,3),ln=c.dash>0?3:run?2:0,sw=run?Math.sin(p)*4:0,ft=FOOT[c.team];
const ga=cx.globalAlpha,q=c.stun>0?0:c.gr?cl(c.sq,0,1)*.2:-cl(Math.abs(c.vy)/1500,0,.13),k=1-cl((G-c.y)/100,0,.55);cx.globalAlpha=.3*ga;cx.drawImage(SHD,rd(c.x-10*k),G-2,rd(20*k),6);cx.globalAlpha=ga;
cx.save();cx.translate(rd(c.x),rd(c.y));
if(c.stun>0){cx.translate(0,c.gr?-6:-14);cx.rotate(c.gr?-c.face*1.57:c.spin);cx.translate(0,14)}
else if(c.dash>0){cx.translate(0,-14);cx.rotate(c.face*.6);cx.translate(0,14)}
cx.scale(c.face*(1+q),1-q);
if(c.k=='cat')for(let i=0;i<3;i++)dS(s.tl,-7-i*2.5,-7-i*2.5+Math.sin(tm*8+i)*1.5-bob);
else dS(s.tl,c.k=='fox'?-11:-7,(c.k=='fox'?-9+Math.sin(tm*8)*1.5:-7)-bob+sq);
dS(s.hd,-6+sw,cheer?-25-bob:-10-bob+sq);
if(!c.gr){dS(ft,-4,-2+st);dS(ft,c.kick>0?8:4,c.kick>0?-7:-2+st*.4)}
else if(c.kick>0){dS(ft,-3,-2);dS(ft,8,-7)}
else if(run){dS(ft,Math.sin(p)*5,-2-Math.max(0,Math.cos(p))*3);dS(ft,-Math.sin(p)*5,-2-Math.max(0,-Math.cos(p))*3)}
else{dS(ft,-4,-2);dS(ft,4,-2)}
dS(BODY[c.team],ln*.5,-10-bob+sq);
cx.save();cx.translate(1+ln,rd(-14-bob*1.4+sq*1.5-st*.6));cx.rotate(cheer?Math.sin(tm*11+c.ph)*.16:sad?.2:run?Math.sin(p)*.05:0);dS(s.h[cheer||c.stun>0||c.bl<.12?1:0],0,-8);cx.restore();
dS(s.hd,6-sw,cheer?-26+Math.sin(tm*20+c.ph)*2-bob:c.dash>0?-13:-10-bob+sq);
cx.restore();
if(c.stun>0)for(let i=0;i<3;i++){cx.fillStyle=i&1?'#fff':'#ffe14a';cx.fillRect(rd(c.x+Math.cos(tm*9+i*2.1)*9),rd(c.y-32+Math.sin(tm*9+i*2.1)*3),2,2)}}

function mouth(s,fr){
cx.save();if(s){cx.translate(W,0);cx.scale(-1,1)}
if(!fr){el(cx,0,(MT+G)/2+2,GD+8,(G-MT)/2+4,'#2a0620');el(cx,8,G+1,22,6,'#e0457a');el(cx,6,G-1,13,3,'#ff7aa5')}
else{const a=jaw[s],j=a>.65?(.9-a)/.25:a>.45?1:a/.45,y=MT-85+rd(j*(G-MT-10)+Math.sin(tm*2+s)*1.5),bx=s?W-ball.x:ball.x;
cx.drawImage(MUN[s],-1,y);
for(const e of EYES){if(a>0){cx.fillStyle=INK;cx.fillRect(e[0]-3,y+e[1]+1,8,2)}else{const an=Math.atan2(ball.y-(y+e[1]),bx-e[0]),px=rd(e[0]+1+Math.cos(an)*2.5),py=rd(y+e[1]+1+Math.sin(an)*3);cx.fillStyle=INK;cx.fillRect(px-1,py-1,3,3);cx.fillStyle='#fff';cx.fillRect(px-1,py-1,1,1)}}
cx.drawImage(LIP[s],-1,G-4)}
cx.restore()}

const WAT=['#3a93e0','#2c80d0','#2277c8','#1b66b4','#15549c'],tal=t=>cup==1?cw[t]:ct[t]+(phz=='win'||phz=='cup'?0:sc[t]*(rno==4?3:1)),
TRO=part(22,22,x=>{x.fillStyle=BC[0];for(const e of[1,17]){x.fillRect(e,5,4,1);x.fillRect(e,10,4,1);x.fillRect(e<9?1:20,5,1,6)}sh(x,11,3,7,10,BC);x.clearRect(0,0,22,3);x.fillStyle=BC[2];x.fillRect(4,3,14,1);x.fillRect(7,5,2,5);x.fillStyle=BC[0];x.fillRect(9,13,4,6);x.fillStyle=BC[1];x.fillRect(5,19,12,3);x.fillStyle=BC[2];x.fillRect(5,19,12,1)});
function card(x,y,w,h,on,c0,c1){cx.globalAlpha=.35;cx.fillStyle='#000';cx.fillRect(x+2,y+3,w,h);cx.globalAlpha=1;cx.fillStyle=on?(tm*6&1?'#fff':'#ffe14a'):INK;cx.fillRect(x+1,y,w-2,h);cx.fillRect(x,y+1,w,h-2);cx.fillStyle=c0;cx.fillRect(x+2,y+2,w-4,h-4);cx.fillStyle=c1;cx.fillRect(x+2,y+2,w-4,2)}
function TS(s,x,y,size,c1,c2,k){const o=tx(s,size,c1,c2),w=o.width*k,h=o.height*k;cx.drawImage(o,rd(x-w/2),rd(y+(o.height-h)/2),rd(w),rd(h))}
function chG(c){if(c.dash>0||c.rock>0){const ox=c.x,oy=c.y;for(let k=3;k;k--){cx.globalAlpha=.36/k;c.x=ox-c.vx*.028*k;c.y=Math.min(G,oy-c.vy*.028*k);drawCh(c)}c.x=ox;c.y=oy;cx.globalAlpha=1}drawCh(c)}
function hud(){card(172,6,40,12,0,'#3a2a66','#7b45d6');T('PAUSE',192,4,9,'#fff','#b48cff');card(172,22,40,12,0,'#3a2a66','#7b45d6');T('MENU',192,20,9,'#fff','#b48cff');if(cup){T(''+tal(0),166,20,9,'#fff',KIT[0][2],2);T(''+tal(1),218,20,9,'#fff',KIT[1][2],0)}
const fe=fest();
for(let t=0;t<2;t++){const d=DIR[t],ox=t?W-16:16;
cx.save();cx.translate(ox,15);cx.scale(d,1);dS(SP[t?'fox':'cat'].h[fe&&last==t?1:0],0,-1);cx.restore();
for(let i=0;i<wn();i++){const on=i<sc[t];dS(on?PIP1:PIP0,ox+d*(22+i*12),10-(on&&i==sc[t]-1?Math.abs(Math.sin(pop[t]*16))*pop[t]*10:0))}
const zx=t?W-92:34,f=cl(1-zcd[t]/ZC,0,1),fw=rd(58*f);cx.fillStyle=INK;cx.fillRect(zx-1,19,60,7);cx.fillStyle='#3a2a66';cx.fillRect(zx,20,58,5);cx.fillStyle=f>=1?(tm*8&1?'#fff':'#ffe14a'):KIT[t][1];cx.fillRect(t?zx+58-fw:zx,20,fw,5)}
T(mode==1?'A OR CLICK: JUMP   S OR RIGHT CLICK: ZOOM':'A: JUMP   S: ZOOM',4,H-15,10,'#fff','#ffb0d4',0);
if(mode==2)T('K: JUMP  L: ZOOM  +MOUSE',W-4,H-15,10,'#fff','#a6e4ff',2);
if(phz=='ready'){T('READY?',W/2,62+Math.sin(tm*8)*2,26,'#fff','#ffe14a');if(cup)T('GAME '+(rno+1)+' OF 5: '+GN[game]+(cup==2&&rno==4?'   TRIPLE POINTS!':''),W/2,96,11,'#fff','#ffe14a')}
else if(phz=='live'&&gotx>0)TS('GO!',W/2,54,38,'#fff','#7dff7a',1+cl(gotx-.5,0,.2)*4);
else if(phz=='goal'){TS(GT[game],W/2,50-Math.abs(Math.sin(tm*9))*8,40,'#fff',KIT[last][1],1+cl(ptm-2.05,0,.25)*4);if(!game)T('YUM!',last?52:W-52,G-84-Math.abs(Math.sin(tm*12))*4,16,'#fff','#ffe14a')}
else if(phz=='win'||phz=='cup'){const f=phz=='cup',n=last?'BLUE':'PINK';TS(n+(f?' WINS THE CUP!':cup?' WINS '+GN[game]+'!':' TEAM WINS!'),W/2,(f?36:52)+Math.sin(tm*6)*4,f?22:cup?20:30,'#fff',KIT[last][1],1+cl(.3-ptm,0,.3)*3);
if(f)cx.drawImage(TRO,W/2-24,72-rd(Math.abs(Math.sin(tm*5))*6),48,48);
if(cup&&!f){T(cup==1?'GAMES WON':'TOTAL POINTS',W/2,82,10,'#fff','#ffe14a');T(''+tal(0),W/2-28,92,24,'#fff',KIT[0][1]);T(''+tal(1),W/2+28,92,24,'#fff',KIT[1][1])}
if(ptm>2.5&&(tm*3&1))T(f||!cup?'PRESS ANY BUTTON':cend?'PRESS FOR THE CHAMPION!':'NEXT: '+GN[rno+1]+(cup==2&&rno==3?'   TRIPLE POINTS!':''),W/2,cup?126:96,12,'#fff','#ffe14a')}}

function menuDraw(){
const s='MUNCH PARTY',cs=['#ff4f9a','#ffe14a','#2fa4ff'],L=[...s].map((c,i)=>c==' '?null:tx(c,26,'#fff',cs[i%3]));
let x=(W-L.reduce((a,o)=>a+(o?o.width-3:12),0))/2;
L.forEach((o,i)=>{if(o){cx.drawImage(o,rd(x),rd(-3+Math.sin(tm*4+i*.7)*2));x+=o.width-3}else x+=12});
card(4,5,40,12,0,'#3a2a66','#54408a');T('HUB',24,3,9,'#fff','#b48cff');
for(let i=0;i<5;i++){const px=3+i*76,on=pick==i,y=on?30+rd(Math.sin(tm*6)):31,n=GN[i].split(' ');card(px,y,74,30,on,on?'#7b45d6':'#3a2a66',on?'#b48cff':'#54408a');T(n[0],px+37,y+1,11,'#fff',on?'#ffe14a':'#b48cff');T(n[1],px+37,y+14,11,'#fff',on?'#ffe14a':'#b48cff')}
for(let i=0;i<2;i++){const px=6+i*189,on=pick==i+5,y=on?63+rd(Math.sin(tm*6)):64;card(px,y,183,19,on,on?'#c9781a':'#5a3a1a',on?'#ffd23a':'#8a5a24');T(i?'CUP: MOST POINTS':'CUP: WIN 3 GAMES',px+91,y,12,'#fff',on?'#fff6b0':'#ffd23a')}
for(let i=0;i<2;i++){const px=i?198:46,on=sel==i;card(px,86,140,23,on,KIT[i][0],KIT[i][1]);
T(i?'2 PLAYERS':'1 PLAYER',px+70,88,13,'#fff',KIT[i][2])}
T('A: NEXT GAME    K: 1 OR 2 PLAYERS    S: GO!',W/2,110,10,'#fff','#ffe14a');
T('PINK: A JUMP, S ZOOM     BLUE: K JUMP, L ZOOM',W/2,122,9,'#fff','#a6e4ff');
T(GN[game]+': '+GS[game],W/2,H-14,10,'#fff','#ffb0d4')}

function draw(){
cx.setTransform(1,0,0,1,0,0);cx.imageSmoothingEnabled=false;cx.drawImage(BG,0,0);
if(shake>0){cx.translate(rd(rnd(-1,1)*shake),rd(rnd(-1,1)*shake));cx.drawImage(BG,0,0)}
cx.fillStyle='#fff';for(let i=0;i<24;i++)if(Math.sin(tm*2+i*1.7)>0)cx.fillRect(i*53%W,i*29%56,1,1);
for(let i=0;i<4;i++)cx.drawImage(CLD,rd((i*110+tm*(4+i*2))%(W+50)-50),12+i*17%40);
cx.fillStyle='#2a1450';for(let i=0;i<5;i++){const bx=rd((tm*(9+i)+i*83)%(W+40)-20),by=rd(58+i*9%30+Math.sin(tm*2+i)*3),f=Math.sin(tm*9+i*2)>0?1:0;cx.fillRect(bx-3,by-f,2,1);cx.fillRect(bx-1,by+1-f,1,1);cx.fillRect(bx,by+1,1,1);cx.fillRect(bx+1,by+1-f,1,1);cx.fillRect(bx+2,by-f,2,1)}
for(let i=0,n=game==2?28:12;i<n;i++){const z=game==2&&i&1?2:1;cx.globalAlpha=.5+.5*Math.sin(tm*3+i*1.9);cx.fillStyle=game==2?'#fff':'#fff6b0';cx.fillRect(rd((i*71+Math.sin(tm*.5+i)*14+tm*3)%W),rd(game==2?(tm*(14+i%4*5)+i*47)%170:150+i*23%34+Math.sin(tm*1.1+i*2)*5),z,z)}cx.globalAlpha=1;
if(game==3&&gs=='menu'){for(let i=0;i<8;i++)cx.drawImage(CLD,i*56-30,156+(i&1)*3,63,24);cx.fillStyle='#e88fb0';cx.fillRect(0,170,W,46);cx.translate(W/2,H);cx.scale(.55,.55);cx.translate(-W/2,-H)}
if(game>2)d3();else if(game)d2();else{mouth(0,0);mouth(1,0);
if(!ball.dead){cx.globalAlpha=.3;dS(SHD,ball.x,G+1);cx.globalAlpha=1;if(ball.fire>0&&(tm*30&1))el(cx,ball.x,ball.y,10,10,'#fff');const q=cl(ball.sq,0,1)*.3;cx.save();cx.translate(rd(ball.x),rd(ball.y)+8);cx.scale(1+q,1-q);dS(BALL[((ball.rot%8+8)%8)|0],0,-8);cx.restore()}
for(const c of ch)chG(c);
mouth(0,1);mouth(1,1)}
for(const p of P){cx.fillStyle=p.c;const x=rd(p.x),y=rd(p.y),z=p.l<p.m*.3?1:p.s;if(p.s==9){const r=4+(1-p.l/p.m)*22;for(let a=0;a<6.28;a+=.3)cx.fillRect(rd(x+Math.cos(a)*r),rd(y+Math.sin(a)*r*.6),p.l>p.m*.5?2:1,1)}else if(p.g&&p.g<50)cx.fillRect(x,y,1+rd(Math.abs(Math.sin(tm*9+p.vx))*2),2);else if(z>2){cx.fillRect(x-1,y+1,5,1);cx.fillRect(x+1,y-1,1,5);cx.fillStyle='#fff';cx.fillRect(x+1,y+1,1,1)}else cx.fillRect(x,y,z,z)}
cx.setTransform(1,0,0,1,0,0);
if(wipe>0){const r=(1-wipe)**2*235+1;cx.fillStyle=INK;cx.beginPath();cx.rect(0,0,W,H);cx.moveTo(W/2+r,H/2);cx.arc(W/2,H/2,r,0,6.2832);cx.fill('evenodd')}
if(gs=='menu')menuDraw();else hud();
if(flash>0){cx.globalAlpha=Math.min(1,flash);cx.fillStyle='#fff';cx.fillRect(0,0,W,H);cx.globalAlpha=1}}

const PT=new Int8Array(48),NB={x:W/2,y:60,v:26},pnt=(a,b,m)=>{for(let i=Math.max(0,a);i<=Math.min(47,b);i++)PT[i]=m},
BLN=KIT.map(p=>part(14,18,x=>{tri(x,7,13,4,2.5,p[0]);sh(x,7,7,6.5,7,p)})),
PEN=part(18,11,x=>{sh(x,8,6,8,4.5,[INK,'#3a3a6a','#8a8ac0']);el(x,8,8.5,6,2,'#fff');x.fillStyle='#ffa52a';x.fillRect(15,6,3,2);x.fillStyle='#fff';x.fillRect(12,3,2,2)}),
DCL=part(42,16,x=>{x.drawImage(CLD,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=.65;x.fillStyle='#2a2460';x.fillRect(0,0,42,16)});
SFX.pop=()=>{noise(.1,.3);tone(1200,.09,'square',.09,150)};
SFX.splat=()=>{noise(.12,.1);tone(220,.14,'sine',.14,70)};
SFX.zap=()=>{noise(.2,.12);tone(1400,.25,'sawtooth',.07,90)};
SFX.flap=()=>tone(380,.07,'triangle',.07,560);
function g3(dt,live,fe){
const A=[ch[2],ch[3]],sky=game==3,top=gs=='menu'?150:112;
for(let t=0;t<2;t++){const c=A[t],o=A[1-t],s=sz(c),ok=c.stun<=0&&c.frz<=0&&!c.out,d=o.x-c.x,me=t+1;
zcd[t]-=dt;for(const k of['dash','stun','big','tiny','rock','frz','iv','mud','cd','bl','kick'])c[k]-=dt;c.sq-=dt*6;if(c.bl<0)c.bl=rnd(1.5,4);
let j=0,z=0;
if(mode==0||(mode==1&&t)){ait[t]-=dt;if(ait[t]<=0&&live){ait[t]=rnd(.2,.5);const sk=mode?cl(.4+(sc[0]-sc[1])*.15,.2,.8):.6;
if(sky){c.aj=(c.y>o.y-34+rnd(-60,60)*(1-sk)||c.y>160)&&!(Math.abs(c.x-NB.x)<44&&c.y<NB.y+84);z=Math.abs(d)<90&&c.y<o.y+24&&R()<sk}
else{j=Math.abs(d)<44?R()<sk:R()<.2;z=Math.abs(d)<90?R()<sk*.6:R()<sk*.3}}
if(sky&&c.aj)j=1}
else{j=hit[t][0]||held[t][0];z=hit[t][1]||held[t][1]}
if(fe){j=last==t&&(sky?c.y>top+30:R()<.15);z=0}
if(c.dash>0||c.rock>0)pt_(c.x+rnd(-6,6),c.y-15+rnd(-6,8),0,0,.25,c.rock>0?'#ff7a2a':KIT[t][2],3);
if(sky){
if(c.out){c.vy+=500*dt;c.y+=c.vy*dt;c.spin+=dt*10;if(c.out==1&&c.y>196){c.out=2;burst(c.x,180,24,['#fff','#ffd9e8','#e88fb0'],200,100,1);SFX.splash();shake=6;if(phz=='live')win2(1-t)}}
else if(!live&&!fe){c.vx=c.vy=0;c.y+=((top>120?164:136)-c.y)*Math.min(1,dt*4)}
else{
if(j&&ok&&c.cd<=0&&c.dash<=0&&c.y>top){c.vy=-(c.bal>1?125:108)/Math.sqrt(s);c.cd=.2;c.sq=.5;if(!fe)SFX.flap()}
if(z&&live&&ok&&zcd[t]<=0){zcd[t]=ZC;c.dash=.3;SFX.zoom();const dy=o.y-50*sz(o)-c.y+12*s,m=Math.hypot(d,dy)||1;c.vx=d/m*300;c.vy=dy/m*300;c.face=sg(d)}
if(c.dash<=0){const w=ok&&live&&Math.abs(d)>12?sg(d)*55:0;c.vx+=(w-c.vx)*2.5*dt;if(w)c.face=sg(d);c.vy=Math.min(c.vy+(c.bal>1?250:330)*(c.frz>0?1.6:1)*dt,150);if(c.y<top)c.vy=Math.max(c.vy,60)}
else if(c.dash<=dt){c.vx*=.3;c.vy*=.3}
c.x+=c.vx*dt;c.y+=c.vy*dt;
if(c.x<14||c.x>W-14){c.x=cl(c.x,14,W-14);c.vx*=-.6}
if(c.y>174){c.y=174;c.vy=-170;c.sq=1;SFX.bounce();burst(c.x,178,6,['#fff','#ffd9e8'],90,60)}
if(live&&c.mud<=0&&Math.abs(c.x-NB.x)<24&&Math.abs(c.y-45*s-NB.y)<16){c.stun=.9;c.mud=2.5;c.vy=90;c.dash=0;flash=.2;shake=4;SFX.zap();say('ZAP!',c.x,c.y-56,'#ffe14a');burst(c.x,c.y-30,10,['#fff','#ffe14a'],160)}}}
else{
if(j&&ok&&c.gr&&c.dash<=0){c.vy=fe?-170:-250;c.gr=0;if(!fe)SFX.jump()}
if(z&&live&&ok&&zcd[t]<=0){zcd[t]=ZC;c.dash=.32;SFX.zoom();if(Math.abs(d)<110)c.face=sg(d)}
const ti=c.x>>3;
if(live&&ok&&c.gr&&c.dash<=0){let l=99,r=99;for(let i=1;i<48;i++){if(l>98&&ti-i>0&&PT[ti-i]!=me)l=i;if(r>98&&ti+i<47&&PT[ti+i]!=me)r=i}
const f=c.face<0?l:r,g=c.face<0?r:l;if(f>12&&g<f)c.face=-c.face}
let v=live&&ok?85:0;if(c.tiny>0)v*=.8;if(v&&c.rock>0)v=210;if(v&&c.dash>0)v=290;
c.vx+=(v*c.face-c.vx)*Math.min(1,dt*(c.stun>0&&!c.gr?1:10));
c.x+=c.vx*dt;c.ph+=Math.abs(c.vx)*dt*.17;
if(c.x<12||c.x>W-12){c.x=cl(c.x,12,W-12);c.vx=0;if(ok)c.face=c.x<W/2?1:-1}
const tj=c.x>>3,wd=c.big>0?1:0;
if(!c.gr){c.vy+=640*dt;c.y+=c.vy*dt;if(c.y>=G){c.y=G;c.vy=0;c.gr=1;c.sq=1;if(live&&c.stun<=0){const n=c.big>0?9:c.tiny>0?3:6;pnt(tj-n,tj+n,me);burst(c.x,G,12,[KIT[t][1],KIT[t][2]],190,400,.8);SFX.splat();shake=Math.max(shake,2)}else dust(c.x,G,4)}}
else if(live&&ok)pnt(Math.min(ti,tj)-wd,Math.max(ti,tj)+wd,me)}}
const a=A[0],b=A[1],sa=sz(a),sb=sz(b),dx=b.x-a.x,dd=Math.abs(dx),e=sg(dx);
if(live&&!a.out&&!b.out){
if(sky){let h=0;
for(const[p,q]of[[a,b],[b,a]])if(!h&&q.iv<=0&&dd<9*(sa+sb)+2&&Math.abs(p.y-12*sz(p)-q.y+50*sz(q))<8*(sa+sb)+2){h=1;q.bal--;q.iv=1.5;q.vy=90;q.dash=0;p.vy=-150;p.dash=0;shake=6;freeze=.07;SFX.pop();say('POP!',q.x,q.y-64,KIT[p.team][2]);burst(q.x,q.y-50,16,[KIT[q.team][1],KIT[q.team][2],'#fff'],220);if(!q.bal){q.out=1;q.stun=9;q.vy=-90;say('UH OH!',q.x,q.y-30,'#fff')}}
if(!h&&dd<18&&Math.abs(a.y-b.y)<24){a.vx=-e*90;b.vx=e*90;a.x-=e*2;b.x+=e*2;if(a.kick<=0){SFX.bounce();a.kick=b.kick=.2}}}
else if(dd<8*(sa+sb)){const hi=a.y<b.y?a:b,lo=hi==a?b:a,gap=lo.y-hi.y;
if(gap>12*sz(lo)){if(hi.vy>0&&hi.stun<=0&&lo.iv<=0&&gap<30*sz(lo)){lo.stun=1;lo.iv=1.8;lo.sq=3;lo.vx=0;lo.dash=0;hi.vy=-230;shake=5;SFX.bonk();say('SQUISH!',lo.x,lo.y-44,'#ffe14a');burst(lo.x,lo.y-15,10,['#fff','#ffe14a'],150)}}
else{const pa=(a.dash>0)+(a.rock>0)*2+(a.big>0)*2,pb=(b.dash>0)+(b.rock>0)*2+(b.big>0)*2;if(pa>pb&&b.iv<=0)bonk(b,e*90);else if(pb>pa&&a.iv<=0)bonk(a,-e*90)}}}
NB.x+=NB.v*dt;if(NB.x<30||NB.x>W-30)NB.v=sg(W/2-NB.x)*Math.abs(NB.v);NB.y=sky?58+Math.sin(tm*.8)*14:112;
if(live){itm-=dt;if(itm<0&&!box){box={x:rnd(40,W-40),y:30};itm=rnd(4,7)}
if(!sky){rs-=dt;if(rs<0){rs=.2;const i=cl(NB.x+rnd(-18,18)>>3,0,47);PT[i]=0;pt_(i*8+4,120,0,160,.4,'#a6e4ff',2,200)}
const q=rt;rt-=dt;if(rt<5&&rt>0&&(q|0)!=(rt|0))SFX.tick();
if(rt<=0){let n=0;for(const v of PT)n+=v==1?1:v==2?-1:0;if(n){burst(W/2,60,30,CONF,220,300,1.4);win2(n>0?0:1)}}}}
if(box){box.y=Math.min(G-8,box.y+(sky?32:90)*dt);if(sky&&box.y>170)box=null;else if(live)for(let t=0;t<2&&box;t++){const c=A[t];if(!c.out&&Math.abs(c.x-box.x)<13*sz(c)+7&&Math.abs(c.y-16*sz(c)-box.y)<18*sz(c)+7){box=null;pow(c,A[1-t])}}}
for(let i=FT.length-1;i>=0;i--){const f=FT[i];f.y-=22*dt;if((f.l-=dt)<=0)FT.splice(i,1)}}
function d3(){const A=[ch[2],ch[3]],sky=game==3;
if(!sky)for(let i=0;i<48;i++){const v=PT[i];if(v){const p=KIT[v-1];cx.fillStyle=p[1];cx.fillRect(i*8,G-1,8,H);cx.fillStyle=p[2];cx.fillRect(i*8,G-1,8,2);cx.fillStyle=p[0];cx.fillRect(i*8,G+10+i*5%7,8,H)}}
if(box)dS(BOX,box.x,box.y+Math.sin(tm*5)*2);
for(const c of A)if(c.out!=2){const s=sz(c),x=rd(c.x),y=sky?rd(c.y):G;cx.save();cx.translate(x,y);cx.scale(s,s);
if(sky)for(let i=0;i<c.bal;i++){const bx=c.bal>1?i*12-6:0,by=-52+Math.sin(tm*3+i*2+c.team)*1.5;cx.fillStyle='#fff';for(let k=0;k<5;k++)cx.fillRect(rd(bx*(1-k/4)),rd(by+8+k*2),1,2);dS(BLN[c.team],bx,by)}
cx.translate(-x,-y);chG(c);cx.restore();ice(c,x,sky?y:G+(c.y-G)*s,15*s,36*s)}
const nx=rd(NB.x),ny=rd(NB.y);dS(DCL,nx,ny);cx.fillStyle='#fff';cx.fillRect(nx-7,ny-1,3,3);cx.fillRect(nx+3,ny-1,3,3);cx.fillStyle=INK;cx.fillRect(nx-6,ny,2,2);cx.fillRect(nx+4,ny,2,2);
if(sky){if(tm*6&1){cx.fillStyle='#ffe14a';cx.fillRect(nx-1,ny+9,3,4);cx.fillRect(nx-3,ny+12,3,4);cx.fillRect(nx-1,ny+15,2,3)}
cx.fillStyle='#e88fb0';cx.fillRect(-160,166,704,50);for(let i=-3;i<11;i++)cx.drawImage(CLD,rd(i*56-30+Math.sin(tm+i)*4),162+(i&1)*4,63,24);cx.fillStyle='#ffd9e8';cx.fillRect(-160,181,704,35)}
else if(gs!='menu'){let n=0,m=0;for(const v of PT){n+=v==1;m+=v==2}
cx.fillStyle=INK;cx.fillRect(95,39,194,8);cx.fillStyle='#3a2a66';cx.fillRect(96,40,192,6);cx.fillStyle=KIT[0][1];cx.fillRect(96,40,n*4,6);cx.fillStyle=KIT[1][1];cx.fillRect(288-m*4,40,m*4,6);cx.fillStyle='#fff';cx.fillRect(191,38,2,10);
if(phz=='live'&&gotx<=0)T(''+Math.ceil(Math.max(0,rt)),W/2,47,rt<5?20:14,'#fff',rt<5?'#ff4f9a':'#ffe14a')}
for(const f of FT)T(f.s,f.x,f.y,14,'#fff',f.c)}

let lt=0;
function loop(t){const dt=Math.min(.033,(t-lt)/1000||0);lt=t;
if(paused){if(paused==1){draw();paused=2}requestAnimationFrame(loop);return}
tm+=dt;music(dt);if(freeze>0)freeze-=dt;else update(dt);draw();requestAnimationFrame(loop)}
pick=cl(location.hash.slice(1)|0,0,6);start(0);
const pair=v=>Array.isArray(v)?[cl(Math.floor(+v[0])||0,0,99),cl(Math.floor(+v[1])||0,0,99)]:[0,0];
function checkpoint(){
  if(gs=='menu'||phz=='cup')return null;
  if(phz=='win'){
    if(!cup)return null;
    if(cend)return null;
    return{pick,mode,rno:rno+1,game:rno+1,cw:cw.slice(),ct:ct.slice(),sc:[0,0]};
  }
  return{pick,mode,rno,game,cw:cw.slice(),ct:ct.slice(),sc:sc.slice()};
}
Dash.init({
  id:'munch',name:'Munch Party',fresh:true,
  pause:()=>{for(const h of held)h[0]=h[1]=0;paused=1},
  resume:()=>{paused=0;au()},
  playing:()=>gs!='menu'&&!paused,
  save:checkpoint,
  load:d=>{
    const m=d.mode==2?2:1,p=cl(Math.floor(+d.pick)||0,0,6),r=cl(Math.floor(+d.rno)||0,0,4);
    pick=p;start(m);
    if(cup){rno=r;game=r}
    cw=pair(d.cw);ct=pair(d.ct);sc=pair(d.sc).map(v=>Math.min(v,wn()-1));
    cend=0;kickoff(2);
    return 'hold';
  }
});
requestAnimationFrame(loop);
})();
