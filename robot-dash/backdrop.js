(()=>{
'use strict';
const {floor,sin,sqrt,min,max,pow,round}=Math;
const hash=n=>{const x=sin(n*127.1+311.7)*43758.5453;return x-floor(x)};
const hx=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16));
function mix(a,b,k){const A=hx(a),B=hx(b);return '#'+A.map((q,i)=>round(q+(B[i]-q)*k).toString(16).padStart(2,'0')).join('')}
function disk(c,x,y,r,color){c.fillStyle=color;for(let j=-r;j<=r;j++){const w=sqrt(r*r-j*j+r)|0;c.fillRect(x-w,y+j,w*2+1,1)}}
function box(c,x,y,w,h,b,l,d){c.fillStyle=b;c.fillRect(x,y,w,h);c.fillStyle=d;c.fillRect(x,y,max(2,w>>2),h);c.fillStyle=l;c.fillRect(x,y,w,1);c.fillRect(x+w-1,y,1,h)}
function cloud(c,x,y,w,body,lit,dark){const m=4+(w/10|0);
 for(let q=0;q<2;q++)for(let i=0;i<m;i++){const r=2+sin((i+.5)/m*3.1416)*(3+hash(x+i*3.7)*w*.09)|0;disk(c,x+(i+.5)*w/m|0,y-r+2-(q?0:1),r,q?body:dark)}
 c.fillStyle=body;c.fillRect(x+1,y+1,w-2,3);c.fillStyle=lit;c.fillRect(x+3,y+3,w-6,1);c.fillRect(x+7,y+4,w-14,1)}
function ridge(c,w,gy,amp,seed,col,lit){const f=x=>amp*(.6+.4*(sin(x*.031+seed)*.5+sin(x*.083+seed*2.1)*.3+sin(x*.19+seed*3.3)*.2))|0;
 for(let x=0;x<w;x++){const h=f(x);c.fillStyle=col;c.fillRect(x,gy-h,1,h);if(h>f(x+1)||h>f(x+2)){c.fillStyle=lit;c.fillRect(x,gy-h,1,2)}}}
function sky(canvas,w,h,gy,p){
 const c=canvas.getContext('2d'),C=p.C,n=C.length-1;
 for(let y=0;y<h;y++){const f=pow(min(1,y/gy),1.5)*n,b=min(n,floor(f)),k=f-b;c.fillStyle=C[b];c.fillRect(0,y,w,1);
  if(b<n&&k>.33){c.fillStyle=C[b+1];const s=k>.66?2:4;for(let x=(y&1)*(s>>1);x<w;x+=s)c.fillRect(x,y,1,1)}}
 for(let i=0;i<70;i++){const x=hash(i)*w|0,y=hash(i+50)*gy*.5|0;c.fillStyle=i%3?C[6]:'#fff';c.fillRect(x,y,1,1);if(i%9==0){c.fillRect(x-1,y,3,1);c.fillRect(x,y-1,1,3)}}
 const x=w*.7|0,y=gy-46;
 [[80,.06],[62,.09],[47,.14],[37,.25]].forEach(q=>{c.globalAlpha=q[1];disk(c,x,y,q[0],p.g)});
 c.globalAlpha=1;disk(c,x,y,30,p.s);c.globalAlpha=.4;disk(c,x-4,y-5,20,'#fff');c.globalAlpha=1;
 for(let i=0;i<6;i++){c.fillStyle=C[8];c.fillRect(x-31,y+6+i*5,63,1+(i>>1))}
 for(let i=0;i<10;i++){const k=hash(i*5.3),b=min(n-3,1+(k*6|0));cloud(c,hash(i*7.7)*(w+60)-40|0,gy*(.14+k*.56)|0,28+hash(i*3.1)*70|0,C[b+1],C[min(n,b+3)],C[b])}
 c.globalAlpha=.85;ridge(c,w,gy,gy*.3,1.7,C[4],C[6]);c.globalAlpha=1;ridge(c,w,gy,gy*.19,4.2,C[3],C[5]);
 c.globalAlpha=.5;c.fillStyle=C[2];for(let i=0;i<7;i++){const a=8+hash(i*2.7)*16|0,b=hash(i*9.1+2)*w|0,d=gy*(.25+hash(i*4.3)*.4)|0;
  c.fillRect(b,gy-d,a,d);c.fillRect(b+(a>>1),gy-d-12,1,12);c.fillRect(b-3,gy-d+6,a+6,2);c.fillRect(b-2,gy-(d*.6|0),a+4,2)}
 c.globalAlpha=.3;c.fillStyle=C[9];c.fillRect(0,gy-9,w,9);c.globalAlpha=.14;c.fillRect(0,gy-24,w,15);c.globalAlpha=1;
 return canvas;
}
const FN=24,FW=46,FH=96,MN=16,MW=90,MH=120;
function strips(make,p){const {F,M,N,s,g}=p,Fl=mix(F,s,.45),Fd=mix(F,M,.55),Ml=mix(M,g,.5),Md=mix(M,N,.6),Mw=mix(M,F,.55);
 const far=make(FN*FW,FH),a=far.getContext('2d'),G=FH;
 for(let i=0;i<FN;i++){const r=hash(i),x=i*FW,hh=20+hash(i+.5)*38|0,y=G-hh;
  if(r<.35){box(a,x,y,30,hh,F,Fl,Fd);box(a,x+4,y-5,10,5,F,Fl,Fd);a.fillStyle=Fl;for(let j=4;j<hh-10;j+=7)for(let q=0;q<3;q++)if(hash(i*7+j+q*3)>.5)a.fillRect(x+9+q*6,y+j,3,2)}
  else if(r<.6){box(a,x+10,y-26,5,hh+26,F,Fl,Fd);a.fillStyle=Fl;a.fillRect(x+9,y-27,7,2);a.fillStyle=Fd;a.fillRect(x+10,y-18,5,2);a.fillRect(x+10,y-8,5,2)}
  else if(r<.8){for(let j=0;j<hh;j+=3){const w=34-j/2.5|0,bx=x+(j/5|0);a.fillStyle=F;a.fillRect(bx,G-j-3,w,3);a.fillStyle=Fl;a.fillRect(bx+w-1,G-j-3,1,3);a.fillRect(bx+w-3,G-j-3,3,1);a.fillStyle=Fd;a.fillRect(bx,G-j-3,3,3)}}
  else{disk(a,x+18,G-8,16,F);a.globalAlpha=.55;disk(a,x+22,G-13,9,Fl);a.globalAlpha=1;a.fillStyle=Fd;a.fillRect(x+3,G-10,31,1)}
  a.fillStyle=F;a.fillRect(x,G-8,FW,8)}
 const mid=make(MN*MW,MH),b=mid.getContext('2d'),H=MH;
 for(let i=0;i<MN;i++){const r=hash(i*3.1+7),x=i*MW,hh=34+hash(i*1.7)*44|0,y=H-hh;
  if(r<.45){box(b,x,y,64,hh,M,Ml,Md);
   for(let j=0;j<4;j++){const sx=x+j*16;b.fillStyle=M;b.fillRect(sx,y-6,3,6);b.fillRect(sx+3,y-4,5,4);b.fillRect(sx+8,y-2,4,2);b.fillStyle=Ml;b.fillRect(sx,y-6,3,1);b.fillRect(sx+3,y-4,5,1);b.fillRect(sx+8,y-2,4,1)}
   for(let wy=0;wy*9<hh-18;wy++)for(let wx=0;wx<8;wx++)if(hash(i*9+wx*3.3+wy*7.7)>.55){const X=x+4+wx*7,Y=y+6+wy*9;b.fillStyle=hash(i+wx*5+wy*3)>.9?'#7a4a2a':wx%3?'#ffb04a':'#ffe08a';b.fillRect(X,Y,4,5);b.fillStyle='#fff3c4';b.fillRect(X,Y,4,1)}
   b.fillStyle=Mw;b.fillRect(x,H-22,64,2);b.fillStyle=Md;b.fillRect(x,H-20,64,1)}
  else if(r<.72){box(b,x+30,y-30,4,hh+30,M,Ml,Md);b.fillStyle=Mw;for(let j=0;j<hh+20;j+=8)b.fillRect(x+26,H-j-4,12,1);
   box(b,x+10,H-26,52,26,M,Ml,Md);disk(b,x+22,H-26,9,M);b.globalAlpha=.6;disk(b,x+25,H-29,4,Ml);b.globalAlpha=1}
  else{box(b,x+8,y-20,4,hh+20,M,Ml,Md);box(b,x+60,y-20,4,hh+20,M,Ml,Md);box(b,x,y-25,80,5,M,Ml,Md);b.fillStyle=Mw;for(let j=4;j<80;j+=8)b.fillRect(x+j,y-23,1,3)}
  b.fillStyle=M;b.fillRect(x,H-12,MW,12);b.fillStyle=Md;b.fillRect(x,H-4,MW,4)}
 return [far,mid]}
function shade(canvas,w,h){const c=canvas.getContext('2d'),q=c.createRadialGradient(w/2,h*.55,h*.32,w/2,h*.55,max(w,h)*.75);
 q.addColorStop(0,'rgba(5,5,20,0)');q.addColorStop(1,'rgba(5,5,20,.5)');c.fillStyle=q;c.fillRect(0,0,w,h);return canvas}
if(typeof document!='undefined'){window.RoboBackdrop={sky,shade,strips,FN,FW,FH,MN,MW,MH};return}
self.onmessage=({data:{id,w,h,gy,palettes,order}})=>{
 try{const make=(a,b)=>new OffscreenCanvas(a,b);
  for(const sector of order){const p=palettes[sector],layer=sky(make(w,h),w,h,gy,p).transferToImageBitmap(),[f,m]=strips(make,p),far=f.transferToImageBitmap(),mid=m.transferToImageBitmap();
   self.postMessage({id,sector,layer,far,mid},[layer,far,mid])}}
 catch(e){self.postMessage({id,failed:true})}
};
})();
