function bean(x,y,r,a){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  blob(0,0,r*.71,r,'#a95438',4);blob(-r*.31,-r*.44,r*.16,r*.27,'#e59158',0,.42);
  ctx.beginPath();ctx.moveTo(0,-r);ctx.bezierCurveTo(r*.51,-r*.2,-r*.51,r*.2,0,r);ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.stroke();ctx.restore();
}
function bgBrew(T,by){
  sky([[0,'#622c60'],[.42,'#ff9969'],[.78,'#ffda91'],[1,'#fff4ce']]);
  const y=H*.71+by*.4;
  blob(W*.7,y-205,127,127,'#ffefa4',0);
  tiles(.08,440,i=>{
    const b=y-125-hash(i)*124;
    blob(185,y,230,y-b,'#a34e52',0);blob(185,b+41,142,48,'#ffcd98',0);
    for(let j=0;j<5;j++)rr(74+46*j,b+30,40,50+hash(i*7+j)*56,20,'#ffcd98',0);
    for(let j=0;j<3;j++)bean(107+j*74,b-10+Math.sin(T+j)*9,23,j-.85);
  });
  tiles(.19,1000,i=>{
    ctx.translate(515,y-145+Math.sin(T+i)*12);
    for(let j=-1;j<=1;j++){
      const x=j*67+Math.sin(T*2+j)*13;
      noodle(x,-103,x+54,-175,x,-218,14,'#ffe9bc');
    }
    blob(124,-16,76,72,'#ffb789',5);blob(128,-16,46,42,'#ac5553',4);
    rr(-155,-104,310,230,94,'#fff1d5',6);blob(0,120,204,26,'#fda786',5);
    blob(0,-92,158,46,'#fff1d5',6);blob(0,-89,142,33,'#8c432e',4);
    for(let j=0;j<3;j++)blob(0,-89,102-j*28,23-j*6,null,3);
    eyes(0,1,21,38,0);noodle(-25,40,0,67,25,40,5,'#ff6576');
    for(let j of [-1,1])blob(74*j,23,18,9,'#ff9b8d',0);
  });
  tiles(.33,340,i=>{
    const b=y+15*Math.sin(T+i);blob(160,b+130,232,176,'#602d42',4);
    for(let j=0;j<6;j++)bean(30+j*55,b-23+Math.cos(T*2+j)*9,33,Math.sin(i+j));
  });
}
function bgPier(T,by){
  sky([[0,'#7748b9'],[.42,'#ff88a1'],[.75,'#ffce87'],[1,'#fff3be']]);
  const y=H*.71+by*.5;
  blob(W*.75,y-100,100,100,'#fff0a7',0);
  tiles(.05,380,i=>{
    const h=80+hash(i)*165+by*.3;
    rr(50,h,210,27,14,'#ffcabd',0);rr(86,h-24,105,40,21,'#ffcabd',0);
  });
  ctx.fillStyle='#46b8c5';ctx.fillRect(0,y,W,H);
  tiles(.12,300,i=>{for(let j=0;j<9;j++)rr(hash(i+j)*220+12*Math.sin(T+j),y+hash(i*9+j)*175,48,5,2,'#a8f4e6',0);});
  tiles(.15,1120,i=>{
    ctx.translate(350,y-208);
    poly([-108,223,-6,-10,6,-10,108,223,76,223,0,32,-76,223],'#6f387e',4);
    blob(0,0,174,174,null,9);blob(0,0,165,165,null,3);
    for(let k=0;k<12;k++){
      const a=T*.19+k*TAU/12,x=Math.cos(a)*174,b=Math.sin(a)*174;
      noodle(0,0,x*.5,b*.5,x,b,3,'#ffba7e');
      rr(x-19,b,38,40,12,'#fff3cd',3);rr(x-24,b+18,48,27,10,['#ff5177','#5cdccb','#ffc544'][k%3],3);
      blob(x,b,6,6,'#fff89f',2);
    }
    blob(0,0,36,36,'#ef4b66',4);star(0,0,26,'#ffe171');
  });
  tiles(.29,730,i=>{
    const b=H*.81+by;
    rr(394,b-210,262,350,6,'#a53264',4);
    for(let j=0;j<7;j++){
      const x=371+j*44;
      poly([525,b-338,x,b-207,x+44,b-207],j%2?'#ff5467':'#fff4ce',3);
      blob(x+22,b-207,22,16,j%2?'#ff5467':'#fff4ce',3);
    }
    rr(522,b-385,6,52,3,'#ffd166',2);poly([528,b-384,590,b-367+Math.sin(T*5)*6,528,b-350],'#4ce6ce',3);
    rr(420,b-170,210,75,14,'#572659',4);txt('SUGAR RUSH',525,b-118,36,'#fff58c','center');
    for(let j=0;j<7;j++)blob(440+j*28,b-161,4,4,Math.sin(T*7+j)>0?'#fff':'#ff6d74',0);
  });
  tiles(.37,480,i=>{
    const b=47+by*.5;
    noodle(0,b,240,b+110,480,b,2,'#86496e');
    for(let j=0;j<8;j++){const u=(j+.5)/8,x=u*480,h=b+220*u*(1-u);poly([x-17,h,x+17,h,x+5*Math.sin(T*4+j),h+42],['#ffe852','#ef486f','#49e4da'][j%3],3);}
  });
}
function bgReef(T,by){
  sky([[0,'#69efe1'],[.32,'#239bc4'],[.8,'#174686'],[1,'#301e64']]);
  tiles(.07,390,i=>{
    const x=Math.sin(T+i)*44;
    poly([105,0,168,0,x-58,H,x-262,H],'rgba(190,255,247,.13)',0);
    for(let k=0;k<4;k++){
      const y=H*.68+by*.4+hash(i+k)*120;
      blob(k*110,y+180,105,300,'#1a5d90',0);
    }
  });
  tiles(.16,800,i=>{
    const b=H*.32+by*.6+Math.sin(T+i)*20;
    for(let k=0;k<6;k++){
      const x=42+k*55+Math.cos(T)*32,y=b+Math.sin(k*2+T)*33;
      poly([x+12,y,x+36,y-12,x+36,y+12],'#ff9d80',2);blob(x,y,21,12,'#ffcf79',2);blob(x-10,y-2,3,4,INK,0);
    }
    ctx.translate(584,b+42*Math.sin(T*.8));
    rr(-25,-85,20,56,8,'#ff9e49',4);rr(-46,-90,37,18,6,'#ffcf67',4);
    poly([90,-10,138,-44,138,44,90,10],'#ff805a',4);rr(-118,-50,232,100,50,'#ffc64f',5);
    rr(-82,26,165,9,5,'#f07a50',0);
    for(let j=-1;j<=1;j++){blob(j*60,-6,23,23,'#ffe9a2',3);blob(j*60,-6,17,17,'#2071a4',3);blob(j*60-6,-12,6,4,'#bcffff',0,-.6);}
  });
  tiles(.32,550,i=>{
    const y=H*.84+by;
    for(let k=0;k<6;k++){
      const x=30+k*37,h=105+hash(i+k)*118;
      noodle(x,y+120,x-56,y-96,x+Math.sin(T+k)*23,y-h,24,k%2?'#28ac98':'#57d7ad');
    }
    for(let k=-1;k<=1;k++){
      const x=390+k*50,b=y-110+Math.abs(k)*45;
      noodle(390,y+60,x,b+80,x,b,24,'#f4708e');noodle(x,b+53,x+35,b+49,x+34,b+18,14,'#f4708e');
    }
    blob(330,y+52,190,80,'#553b8f',4);star(264,y-8,30,'#ffaf70');
    for(let k=0;k<8;k++){
      const u=(T*.12+hash(k+i*8))%1,x=216+hash(k)*320+Math.sin(u*10+i)*18,b=H*(1-u),r=4+hash(k+7)*12;
      blob(x,b,r,r,'rgba(188,255,255,.19)',0);blob(x-r*.35,b-r*.4,r*.26,r*.2,'#caffff',0);
    }
  });
}
function drawLocalLow(z,w){
  if(z===4){
    for(const s of [-1,1])blob(s*19,-9,9,9,'#663465',3);
    rr(-36,-45,72,32,12,'#fd5269',4);rr(-28,-65,56,28,12,'#ffe166',4);eyes(-3,-50,8,10);rr(-12,-31,24,7,3,INK,0);
  }else{
    for(const s of [-1,1]){noodle(s*16,-26,s*41,-2,s*36,-50+s*w*8,6,'#ff6559');blob(s*36,-54+s*w*8,12,14,'#ff6559',3);blob(s*19,-7,14,6,'#f94652',3);}
    blob(0,-32,30,27,'#ff7763',4);eyes(-2,-52,9,12);rr(-11,-26,22,8,4,INK,0);
  }
}
function drawLocalHigh(z,w){
  ctx.save();ctx.translate(0,-240);ctx.rotate(w*.04);
  rr(-65,0,130,172,16,z===4?'#963978':'#117899',5);
  rr(-55,10,110,152,10,z===4?'#f96480':'#55dfcc',3);
  txt(z===4?'RIDE':'DIVE',0,57,42,'#fff494','center');eyes(0,94,13,18);
  poly([-28,119,28,119,0,147],'#fff',4);ctx.restore();
}
function drawPop(T,w){
  for(const s of [-1,1])blob(s*17,-7+s*w*3,15,7,'#662e64',3);
  for(let j=0;j<5;j++)blob((j-2)*14,-68-(j%2)*10+w*4,13,14,'#fff1ab',3);
  poly([-36,-64,36,-64,26,-10,-26,-10],'#fff5dc',4);
  for(let k=-1;k<=1;k++)poly([k*23-6,-62,k*23+6,-62,k*17+5,-12,k*17-5,-12],'#ff445b',0);
  eyes(-3,-50,10,12);blob(0,-26,10,8,INK,0);blob(1,-23,6,3,'#ff90bd',0);
  for(let k=0;k<3;k++){const u=(T*1.6+k/3)%1;ctx.globalAlpha=1-u;blob((k-1)*(16+u*22),-80-44*Math.sin(u*3),7,6,'#fff39d',2);}ctx.globalAlpha=1;
}
function drawJelly(T,w){
  for(let k=-2;k<=2;k++)noodle(k*12,-40,k*12+Math.sin(T*9+k)*14,-24,k*13+w*7,-7,7,'#fb80d4');
  blob(0,-58+w*4,35,32,'#b584ff',4);rr(-38,-48+w*4,76,16,8,'#ff90dc',3);
  blob(-15,-79+w*4,9,4,'#f7dcff',0,-.4);eyes(-3,-61+w*4,9,11);
  for(const s of [-1,1])star(s*42,-71+w*s*14,7,'#fff668');
}
