(function(g){
const S={lastX:-400,lastH:60,nextPow:2200,first:true,pk:0,eid:1};
const packs=[[6,0,6,2,4,7],[7,1,7,9,0,2],[9,8,6,0,2,8],[3,4,1,3,2,4]];
function reset(){S.lastX=-400;S.lastH=60;S.nextPow=2200;S.first=true;S.pk=0;S.eid=1}
function mk(x,y,t){return{id:S.eid++,x,y,t,st:0,ph:Math.random()*9,rot:0,vx:0,vy:0,vr:0,d:0,cool:0,sq:0,crown:0,cakeT:0,bump:0}}
function gen(targetX){
const plats=[],foes=[],gms=[],pws=[];
while(S.lastX<targetX){
let gap=0,h=S.lastH,kind='s',f0=S.first;
if(!f0){
const b=Math.random()+Math.min(.11,S.lastX/380000);
kind=b<.42?'s':b<.78?'m':'b';
gap=kind==='s'?120+Math.random()*100:kind==='m'?290+Math.random()*110:500+Math.random()*140;
h=Math.max(0,Math.min(180,S.lastH+(Math.random()-.5)*175));
if(kind==='b'){
foes.push(mk(S.lastX+gap*.5,-(Math.min(S.lastH,h)+58),5));
for(let i=1;i<10;i++){const f=i/10;gms.push({x:S.lastX+gap*f,y:-(S.lastH+(h-S.lastH)*f)-96-Math.sin(Math.PI*f)*110,k:1})}
}else if(kind==='m'){
for(let i=1;i<6;i++){const f=i/6;gms.push({x:S.lastX+gap*f,y:-(S.lastH+(h-S.lastH)*f)-74-Math.sin(Math.PI*f)*70,k:0})}
}
}
const w=f0?2090:720+Math.random()*(kind==='b'?290:640);
const x=S.lastX+gap;
plats.push({x,w,h});
if(f0){
for(let i=0;i<6;i++)gms.push({x:115+i*56,y:-h-66,k:0});
foes.push(mk(640,-h,0),mk(1030,-h,packs[stage][0]),mk(1390,-h,1));
}else{
const n=Math.max(1,Math.round((w-240)/(S.lastX>18000?315:385)));
for(let i=0;i<n;i++){
const ex=x+180+(w-380)*(i+.36+.28*Math.random())/n;
const types=packs[(stage+Math.floor(ex/9000))%4];
foes.push(mk(ex,-h,types[Math.random()*types.length|0]));
}
}
if(!f0&&Math.random()<.95){
const gx=x+100+Math.random()*Math.max(1,w-380),k=Math.random()*3|0;
for(let i=0;i<5;i++)gms.push({x:gx+i*54,y:-h-126-Math.sin(i*Math.PI/4)*85,k});
}
if(x+w*.5>S.nextPow){
pws.push({x:x+w*.5,y:-h-120,k:S.pk++%4});
S.nextPow=x+w+4850+Math.random()*1300;
}
S.lastX=x+w;S.lastH=h;S.first=false;
}
return{plats,foes,gms,pws};
}
g.PDWorld={gen,reset};
})(typeof self!=='undefined'?self:this);
