const routes=[
  'l d s b s d t l d ss d b t s d ss t d',
  'v d v c vv d s v d c v v d vv c d v s d',
  'g l w g z d g g w l d g s g',
  'r d r i rr d r s d rr i r d r r d rr',
  'a p d a a s d p a d s a a d p s',
  'j g d g s j d g g d j g d s',
  'f m h f m f h m f f h m f h f m h f'
];
const cues=['Jump the forks · slide under pans','Jump the steam · duck the lanterns','Run up walls · tap to dodge the vents','Jump the carts · slide under sale signs','Land on stars to launch across the gaps','Float farther · hold down to dive','Coffee boosts · blue milk cools you down'];
const foes={t:'flambo',b:'bonk',c:'chop',z:'zappy',i:'brr',p:'pop',j:'jelly',l:'lo'};
const hitLimit=30;
function stage(){return Math.floor(P.s/ZLEN)%7;}
function gen(){
  while(cs<P.s+Math.max(3000,W+400)){
    const zone=Math.floor(cs/ZLEN),z=zone%7,start=cs,end=start+ZLEN;
    const beats=routes[z].split(' '),lap=Math.floor(zone/7);
    if(lap){const n=lap%beats.length;beats.push(...beats.splice(0,n));}
    const weight=k=>k==='w'?2.45:k==='a'?1.35:1;
    const unit=(ZLEN-2000)/beats.reduce((a,k)=>a+weight(k),0);
    addSeg('g',1100);
    if(z!==6)addCup(start+680,44,false);
    beats.forEach((k,i)=>{
      const length=unit*weight(k),s=cs+length*.5;
      const high=k==='h'||k==='d';
      if(k==='w'){
        addSeg('g',length*.18);const wall=cs;
        addSeg('w',length*.55);addOb('wl',wall+length*.29,{w:44,h1:44});
        addCup(wall+length*.29,122,false);addSeg('g',length*.27);return;
      }
      if(k==='a'){
        const pad=cs+90;
        addSeg('g',205);addSeg('gap',515);addSeg('g',length-720);
        addOb('pad',pad,{w:130,h1:18});addCup(pad+420,318,false);return;
      }
      if(k==='g'){
        const gap=z===5?410:265;
        addSeg('g',(length-gap)/2);addSeg('gap',gap);addSeg('g',(length-gap)/2);
      }else{
        addSeg('g',length);
        if(high)addOb(k==='h'?'press':'hi',s,{w:122,h0:62,h1:240});
        else if(k==='m'){
          addCup(s,202,false);cups[cups.length-1].milk=true;
          addCup(s,42,false);return;
        }else if(k==='f')addOb('brew',s,{w:112,h1:89});
        else if(k[0]==='s')addOb('spikes',s,{w:k.length*76,h1:50});
        else if(k[0]==='v')addOb('steam',s,{w:k.length*58,h1:104});
        else if(k[0]==='r')addOb('cart',s,{w:k.length*80,h1:72,anchor:s});
        else addOb(foes[k],s,{w:58,h1:k==='l'?76:90});
      }
      if(z!==6&&(i%3===1||k==='g'||i===beats.length-1))addCup(s,high?31:z===5?254:207,i===beats.length-1);
      else if(z===6&&i%4===0)addCup(s,208,false);
    });
    addSeg('g',end-cs);cs=end;
  }
}
function updateTrap(o){
  if(!o.warned&&o.s-P.s<500&&o.s>P.s){
    o.warned=true;
    if(o.k==='steam')noise(.35,.19,4600);
    if(o.k==='press'){tone(185,.24,'triangle',.32,-95);noise(.13,.26,380,.2);}
    if(o.k==='cart'){tone(490,.08,'square',.055);tone(490,.08,'square',.055,0,.12);}
  }
  if(o.k==='cart'){
    o.s=o.anchor+clamp((o.anchor-P.s)*.25,-120,140);
    o.x=trk(o.anchor,0).x+o.s-o.anchor;
  }
  if(o.k==='pad'&&Math.abs(o.s-P.s)<66&&P.ground&&!o.used){
    P.ground=false;P.h=2;P.vh=1330;P.launchEnd=o.s+600;P.jumps=1;P.sqv=8;o.used=true;P.flip=-TAU;
    SFX.boing();puffs(8);say('WHEEEE!','#ffe074',42);
  }
}
function drawTrap(o,T){
  const w=o.w,b=w/2,d=o.s-P.s,near=clamp(1-(d-270)/230,0,1),red='#ff4659',cream='#fff3cc',gold='#ffca3e';
  if(o.k==='spikes'){
    rr(-b-6,-11,w+12,14,5,red,3);
    ctx.translate(0,(1-near)*24);
    for(let x=-b+13;x<b;x+=25){
      poly([x-12,-10,x,-55,x+12,-10],'#c6e8f7',4);
      poly([x-6,-32,x,-54,x+6,-32],red,2);rr(x-4,-26,4,12,2,'#fff',0);
    }
  }else if(o.k==='steam'){
    for(let x=-b+29;x<b;x+=58){
      const h=20+near*86;
      for(let j=0;j<4;j++){const u=(T*3+j/4)%1;blob(x+Math.sin(6*u+T*9)*6,-17-u*h,14+u*7,18,cream,2);}
      rr(x-28,-26,56,27,8,red,4);rr(x-32,-33,64,12,5,gold,3);
      eyes(x,-14,6,9);
    }
    if(d>300)txt('!',0,-90,42,gold,'center');
  }else if(o.k==='cart'){
    for(let x=b-40;x>-b;x-=80){ctx.save();ctx.translate(x,-Math.abs(Math.sin(T*17))*3);ctx.scale(-1,1);drawCartBody(T);ctx.restore();}
  }else if(o.k==='pad'){
    const bounce=o.used?Math.max(0,1+Math.min(0,d)/210):0;
    poly([-55,0,-32,-18,30,-4,0,-22,44,-4],gold,4);
    rr(-66,-20-bounce*30,132,20,10,'#48edcc',4);
    for(let i=-1;i<=1;i++)star(i*43,-15-bounce*30,16,gold);
    if(!o.used)txt('BOUNCE',0,-52,28,cream,'center');
  }else if(o.k==='hi'&&o.z%7===3){
    rr(-9,-560,18,430,7,'#d0ebf2',4);
    ctx.translate(0,-65-90*(1-near));
    rr(-70,-171,140,171,12,red,5);rr(-60,-161,120,151,8,'#ff6a59',3);
    txt('SALE',0,-106,50,gold,'center');eyes(0,-65,14,21);
    rr(-43,-37,86,18,5,cream,3);
    for(let j=-36;j<40;j+=6)rr(j,-35,hash(j)*4+1,14,0,INK,0);
    rr(-51,-27+Math.sin(T*12)*7,102,4,2,'#ff3158',0);
  }else if(o.k==='press'){
    const y=-168+near*102;
    rr(-27,-550,54,500+y,9,'#d58a55',5);rr(-54,y-105,108,90,18,red,5);
    eyes(0,y-65,15,19);rr(-68,y-28,136,30,8,'#f0bd70',5);rr(-54,y-22,108,6,3,cream,0);
    poly([-13,y-42,13,y-42,0,y-29],cream,2);
  }else if(o.k==='brew'){
    blob(0,-7,65,11,'#71313b',4);
    for(let i=-1;i<=1;i++){
      const y=-38-(1-Math.abs(i))*26+5*Math.sin(T*10+i);
      blob(i*32,y,23,29,'#a04d34',4);blob(i*32-7,y-14,10,5,'#ffc581',0,-.4);
      const u=(T*2+i*.3+1)%1;blob(i*43,-50-u*60,6*(1-u),9*(1-u),'#824129',2);
    }
    eyes(0,-52,10,13);
  }else return false;
  return true;
}
function drawCartBody(T){
  for(const x of [-23,23]){blob(x,-9,9,9,INK,2);blob(x+3*Math.sin(T*24),-9+3*Math.cos(T*24),4,4,'#fff',0);}
  rr(-38,-72,28,9,4,'#ff415a',3);poly([-30,-62,39,-62,28,-20,-20,-20],'#b5dfed',4);
  for(let x=-16;x<24;x+=12)rr(x,-55,5,29,2,'#467ca1',0);
  eyes(8,-58,11,14);
}
function drawImpact(p){
  const u=clamp(1-p.hurt/.46,0,1),k=Math.sin(u*Math.PI)*(1-u)*1.65;
  if(p.hurt<=0||p.sleep)return;
  if(p.gag==='spikes'){
    ctx.translate(0,-54*k);ctx.rotate(-.38*k);ctx.scale(1-.26*k,1+.29*k);
    for(let i=-1;i<=1;i++)star(20*i,6+u*18,10*k+1,'#ffdc31');
  }else if(p.gag==='hi'||p.gag==='press'||p.gag==='bonk'){
    ctx.scale(1+.55*k,1-.58*k);
    for(let i=0;i<3;i++){const a=u*8+i*TAU/3;star(Math.cos(a)*42,-153+Math.sin(a)*10,10,'#ffd166');}
  }else if(p.gag==='steam'||p.gag==='brew'){
    ctx.translate(Math.sin(u*47)*8*k,-22*k);ctx.scale(1-.21*k,1+.32*k);
    for(let i=0;i<5;i++)blob((i-2)*22,-u*160+(i%2)*20,12*k,16*k,p.gag==='brew'?'#894527':'#fff5e2',2);
  }else{
    ctx.translate(0,-55-26*k);ctx.rotate(-TAU*(1-Math.pow(1-u,3)));ctx.translate(0,55);
  }
}
