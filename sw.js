const PREFIX='hub-',CACHE=PREFIX+'v12';
const ASSETS=['arcade.css','stars.svg','skyline.svg','./','index.html','manifest.webmanifest','fonts/fredoka-700.woff2','icons/favicon.svg','icons/icon-192.png','icons/icon-512.png','icons/icon-512-maskable.png','icons/apple-touch-icon.png'];
const OWN=new Set(ASSETS.map(a=>new URL(a,self.registration.scope).pathname));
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
  if(r.method!=='GET'||u.origin!==self.location.origin||!OWN.has(u.pathname))return;
  e.respondWith(
    caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(m=>{
      const net=fresh(r).catch(()=>null);
      if(m)return m;
      return net.then(res=>res&&res.ok?res:c.match('index.html'));
    }))
  );
});
