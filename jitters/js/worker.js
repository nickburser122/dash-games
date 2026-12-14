importScripts('core.js','scenes.js','world.js');
const cam={x:0,y:0};
if(self.fonts&&self.FontFace){
  const font=new FontFace('Bangers','url(../fonts/bangers.woff2)');
  font.load().then(face=>self.fonts.add(face)).catch(()=>{});
}
self.onmessage=({data:d})=>{
  if(cv.width!==d.width)cv.width=d.width;
  if(cv.height!==d.height)cv.height=d.height;
  W=d.w;H=d.h;SC=d.scale;cam.x=d.x;
  ctx.setTransform(SC,0,0,SC,0,0);
  ctx.save();
  scenery(d.time,d.zone,d.f,d.by);
  ctx.restore();
  const image=cv.transferToImageBitmap();
  self.postMessage({image,zone:d.zone,x:d.x,time:d.time},[image]);
};
