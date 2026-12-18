const PREFIX='sd-',CACHE=PREFIX+'v5';
const ASSETS=['./','index.html','manifest.webmanifest','css/style.css','css/menu.css','fonts/bungee-latin.woff2','js/dash.js','js/rig.js','js/kids.js','js/moves.js','js/play.js','js/game.js','js/worker.js','images/icon-192.png','images/icon-512.png','images/apple-touch-icon.png'];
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
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin||!ASSETS.some(a=>new URL(a,self.registration.scope).href===u.href))return;
  e.respondWith(
    caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(m=>{
      const net=fresh(r).catch(()=>null);
      if(m)return m;
      return net.then(res=>res||c.match('index.html'));
    }))
  );
});
