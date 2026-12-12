const PREFIX='pd-',CACHE=PREFIX+'v6';
const ASSETS=['./','index.html','manifest.webmanifest','js/world.js','menu.css','js/kingdom.js','js/dash.js','js/game.js','js/sim-worker.js','fonts/fredoka-700.woff2','images/icon-192.png','images/icon-512.png','images/apple-touch-icon.png'];
const fresh=r=>fetch(r,{cache:'no-cache'}).then(res=>{
  if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}
  return res;
});
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(ASSETS.map(a=>c.add(a).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
  const wait=new Promise((_,no)=>setTimeout(no,4000));
  e.respondWith(
    Promise.race([fresh(r),wait]).catch(()=>
      caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}))
        .then(m=>m||(r.mode==='navigate'?caches.open(CACHE).then(c=>c.match('index.html')):null))
        .then(m=>m||fresh(r))
    )
  );
});
