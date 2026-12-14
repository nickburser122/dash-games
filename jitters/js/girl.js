function girlUpper(g,c,ph,pose,xr,lean,crawl){
  const air=pose==='air',t=g.t,S=[-1,-38],caf=g.caf;
  const arm=(ax,ay,w)=>{noodle(S[0],S[1],(S[0]+ax)/2+Math.sin(ph*1.3+w)*13,(S[1]+ay)/2+Math.cos(ph*1.1+w)*13,ax,ay,6.5,c.hood);blob(ax,ay,6.5,6.5,c.skin,2.5);};
  let bx,by,fx,fy;
  if(pose==='run'){const a=-2.3+Math.sin(ph*.55)*1.25;bx=S[0]+Math.cos(a)*44;by=S[1]+Math.sin(a)*44;fx=30+Math.sin(ph)*5;fy=-56+Math.cos(ph*2)*7;}
  else if(air){const a=-1.9+Math.sin(ph*.9)*.7;bx=S[0]+Math.cos(a)*46;by=S[1]+Math.sin(a)*46;fx=22+Math.sin(ph)*7;fy=-84;}
  else{bx=-32;by=-34+Math.sin(ph)*4;fx=28;fy=-46;}
  if(!crawl)arm(bx,by,0);
  rr(-17,-48,34,54,15,c.hood);
  ctx.lineWidth=2.5;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(-9,-8);ctx.quadraticCurveTo(0,-20,9,-8);ctx.stroke();
  blob(1,-26,6,4.5,'#7a4a2b',2,.5);
  if(g.ab==='hammer'){ctx.lineWidth=3;for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(-17,-36+k*12);ctx.lineTo(17,-36+k*12);ctx.stroke();}}
  if(xr){ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,-44);ctx.lineTo(0,0);for(let k=0;k<3;k++){ctx.moveTo(-12,-34+k*10);ctx.lineTo(12,-34+k*10);}ctx.stroke();}

  ctx.save();ctx.translate(5,-66+Math.sin(ph*2+1)*3);ctx.rotate(-lean*.75+Math.sin(ph)*.1);
  const bb=Math.sin(ph*2)*4;
  blob(-9,-3,27,26,c.hair);
  if(g.ab==='zap'){for(let k=0;k<9;k++){const a=-2.9+k*.36,l=30+((k*7)%3)*9+Math.sin(t*40+k)*4;poly([Math.cos(a-.14)*22-4,Math.sin(a-.14)*22-4,Math.cos(a)*(22+l)-4,Math.sin(a)*(22+l)-4,Math.cos(a+.14)*22-4,Math.sin(a+.14)*22-4],c.hair,3);}}
  else if(g.ab==='torch'){for(let k=0;k<3;k++){const f=Math.sin(t*22+k*2)*5;blob(-18+k*14,-30-f,9,17+f,'#ff5a1f',0);blob(-18+k*14,-26-f*.5,5,10,'#ffd84a',0);}}
  else{blob(-23,-20-bb,13,12,c.hair);blob(1,-33+bb*.6,12,11,c.hair);ctx.strokeStyle='#ffd84a';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-34,-34-bb);ctx.lineTo(-14,-10-bb);ctx.stroke();}
  blob(2,0,25,23,c.skin);
  poly([-21,-8,-12,-21,6,-25,23,-15,18,-8,11,-16,4,-8,-4,-17,-11,-6],c.hair,3);
  if(xr){blob(4,0,17,17,'#fff',0);blob(-2,-2,4,5,INK,0);blob(11,-2,4,5,INK,0);ctx.restore();if(!crawl)arm(fx,fy,2);return;}
  blob(-6,11,6,4,'rgba(255,80,120,.4)',0);
  const big=air||g.falling?1.15:1,j=caf*2.4,px=Math.sin(t*83)*j,py=Math.cos(t*67)*j,pr=2+(1-caf)*3.2;
  const E=[[7,-2,10*big,12*big],[24,-3,9*big,11*big]];
  for(const e of E){
    blob(e[0],e[1],e[2],e[3],'#fff',3);
    if(g.hurt>0){ctx.lineWidth=3.5;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(e[0]-5,e[1]-5);ctx.lineTo(e[0]+5,e[1]+5);ctx.moveTo(e[0]+5,e[1]-5);ctx.lineTo(e[0]-5,e[1]+5);ctx.stroke();}
    else{blob(e[0]+2+px,e[1]+py,pr,pr,INK,0);if(g.ab!=='torch'){ctx.strokeStyle='rgba(230,60,80,.7)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(e[0]-e[2]+1,e[1]);ctx.lineTo(e[0]-e[2]*.4,e[1]-2);ctx.moveTo(e[0]+e[2]-1,e[1]+3);ctx.lineTo(e[0]+e[2]*.5,e[1]+1);ctx.stroke();}}
    const lid=g.sleep?1:caf<.25?.5:0;
    if(lid){ctx.beginPath();ctx.ellipse(e[0],e[1],e[2],e[3],0,lid===1?0:Math.PI,TAU);ctx.fillStyle=c.skin;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=INK;ctx.stroke();}
    ctx.strokeStyle='#a868a8';ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(e[0],e[1]+e[3]-3,e[2]*.7,.3,Math.PI-.3);ctx.stroke();
  }
  ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-3,-17+Math.sin(ph)*2);ctx.lineTo(12,-21);ctx.moveTo(19,-20);ctx.lineTo(32,-15-Math.cos(ph)*2);ctx.stroke();
  if(g.sleep){ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(10,14);ctx.lineTo(22,13);ctx.stroke();blob(22,17,3,4,'#9fe8ff',1.5);}
  else if(g.falling||(air&&g.vh<-500))blob(17,14,7,9,'#6b1535',3);
  else if(caf<.25){ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(6,16);ctx.quadraticCurveTo(12,10,18,15);ctx.quadraticCurveTo(22,18,27,13);ctx.stroke();}
  else{
    ctx.beginPath();ctx.moveTo(1,8);ctx.quadraticCurveTo(16,13,31,6);ctx.quadraticCurveTo(25,27,5,19);ctx.closePath();ctx.fillStyle='#6b1535';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=INK;ctx.stroke();
    rr(8,10,17,5,2,'#fff',1.5);
    noodle(13,18,2,27+Math.sin(ph*2)*4,-12,20+Math.cos(ph*2)*7,5,'#ff7aa2');
  }
  ctx.restore();
  if(!crawl){
    arm(fx,fy,2);
    ctx.save();ctx.translate(fx,fy-4);ctx.rotate(.25+Math.sin(ph)*.25);
    poly([-8,-16,8,-16,6,3,-6,3],'#fff',2.5);poly([-7.5,-10,7.5,-10,6.5,-2,-6.5,-2],'#9a6240',1.5);rr(-10,-21,20,6,2,'#3a2a2a',2.5);
    ctx.restore();
  }
}

function drawGirl(g){
  const t=g.t,ph=t*26,ab=g.ab,xr=g.xray>0&&Math.sin(t*70)>0,air=!g.ground;
  const pose=g.sleep?'sleep':g.slide?'slide':air?'air':'run',still=pose==='slide'||pose==='sleep';
  const D='#140d18',c=xr?{skin:D,hood:D,hair:D,shoe:D,sh:D}:ab==='frost'?{skin:'#c9ecff',hood:'#6fb8e6',hair:'#f2fdff',shoe:'#3b6ea5',sh:'#2a4f8a'}:ab==='gum'?{skin:'#ffd0a8',hood:'#ff7ac8',hair:'#ff3f86',shoe:'#19c9b5',sh:'#b0408a'}:ab==='torch'?{skin:'#5a4440',hood:'#2c2327',hair:'#191317',shoe:'#3a2b2b',sh:'#221a1e'}:{skin:'#ffd0a8',hood:'#ffc21a',hair:'#ff3f86',shoe:'#19c9b5',sh:'#5b3df5'};
  ctx.save();ctx.scale(g.sx,g.sy);
  if(g.flip){ctx.translate(0,-50);ctx.rotate(g.flip);ctx.translate(0,50);}
  const hx=pose==='slide'?-14:pose==='sleep'?6:0,hy=still?-15:-50,R=air?22:30,RY=air?16:22;
  const lean=pose==='slide'?-1.1:pose==='sleep'?1.45:air?clamp(-g.vh/2600,-.4,.5):.36+Math.sin(ph*2)*.05;
  const leg=(a,al,k)=>{
    let fx,fy,ro;
    if(still){fx=pose==='sleep'?-34-k*8:40-k*8;fy=-7-k*12;ro=pose==='sleep'?2.6:-.4;}
    else{fx=Math.cos(a)*R+4;fy=-25+Math.sin(a)*RY;ro=Math.sin(a)*.6+.15;}
    ctx.globalAlpha=al;noodle(hx,hy,(hx+fx)/2+(still?0:14),(hy+fy)/2+(still?-8:4),fx,fy,7,c.skin);
    ctx.save();ctx.translate(fx,fy);ctx.rotate(ro);blob(6,0,15,8.5,c.shoe,3);ctx.fillStyle='#fff';ctx.fillRect(-4,3,20,3);ctx.restore();ctx.globalAlpha=1;
  };
  if(!still){
    ctx.globalAlpha=.3;ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.lineCap='round';
    for(let k=0;k<3;k++){ctx.beginPath();ctx.ellipse(4,-25,R-k*7,RY-k*5,0,ph+k*2,ph+k*2+1.6);ctx.stroke();}
    ctx.globalAlpha=1;
    for(let k=1;k<3;k++){leg(ph-k*.75,.2,0);leg(ph+Math.PI-k*.75,.2,1);}
  }
  leg(ph+Math.PI,1,1);leg(ph,1,0);
  blob(hx,hy+2,16,11,c.sh,3);
  if(ab==='slice'&&!g.sleep){
    blob(hx,hy-8,15,5.5,'#ff9db0',3);blob(hx,hy-8,4,2,'#fff',0);
    const ux=-68+Math.sin(ph*.5)*6,uy=-24-Math.abs(Math.sin(ph))*5;
    noodle(ux+12,uy-4,ux+26,uy+4,ux+22+Math.sin(ph)*14,-3,6.5,c.hood);
    noodle(ux+4,uy-4,ux-8,uy+6,ux-Math.sin(ph)*14,-3,6.5,c.hood);
    ctx.save();ctx.translate(ux,uy);ctx.scale(.8,.8);ctx.rotate(1.05);girlUpper(g,c,ph,pose,xr,1.05,true);ctx.restore();
  }else{
    ctx.save();ctx.translate(hx,hy);ctx.rotate(lean);girlUpper(g,c,ph,pose,xr,lean,false);ctx.restore();
  }
  ctx.restore();
}
