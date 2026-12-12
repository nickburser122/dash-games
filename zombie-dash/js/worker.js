importScripts('game.js');
let game=null,queue=[];
const host={
  sfx:(n,a,b)=>{queue.push([n,a,b])},
  state:(s,k,p)=>self.postMessage({t:'state',s,k,p}),
  warm:()=>self.postMessage({t:'warm'}),
  prog:o=>self.postMessage({t:'prog',o}),
  flush:()=>{if(queue.length){self.postMessage({t:'sfx',q:queue});queue=[]}}
};
function addFont(buf){
  try{
    const f=new FontFace('Fredoka',buf,{weight:'700'});
    f.load().then(()=>self.fonts.add(f)).catch(()=>{});
  }catch(e){}
}
self.onmessage=e=>{
  const m=e.data;
  if(m.t==='init'){
    try{
      game=self.ZombieDash.createGame(m.canvas,host);
      game.resize(m.w,m.h,m.dpr);
      game.setRunning(!m.hidden);
      game.still();
      self.postMessage({t:'ready'});
    }catch(err){
      game=null;
      self.postMessage({t:'fail'});
    }
  }
  else if(m.t==='font')addFont(m.buf);
  else if(!game)return;
  else if(m.t==='world')game.world(m.b);
  else if(m.t==='press')game.press();
  else if(m.t==='resize')game.resize(m.w,m.h,m.dpr);
  else if(m.t==='vis')game.setRunning(m.v);
  else if(m.t==='load'){game.restore(m.d);game.still()}
};
