let ps=[];
function step(dt,add){
if(add)for(let i=0;i<add.length;i++){if(ps.length<460)ps.push(add[i])}
let w=0;
for(let i=0;i<ps.length;i++){
const p=ps[i];
p.x+=p.vx*dt;p.y+=p.vy*dt;
if(p.k==='c'||p.k==='s'||p.k==='cf')p.vy+=920*dt;
else if(p.k==='b'){p.vy-=60*dt;p.x+=Math.sin(p.l*12+p.s)*28*dt}
p.l-=dt;
if(p.l>0)ps[w++]=p;
}
ps.length=w;
}
self.onmessage=function(e){
const d=e.data;
if(!d)return;
if(d.type==='reset'){ps=[];return}
if(d.type==='tick'){step(d.dt||0,d.addPs);self.postMessage({type:'state',ps});}
};
