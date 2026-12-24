const CACHE='cd-v3';
const ASSETS=['./','index.html','manifest.webmanifest','css/style.css','js/dash.js','js/util.js','js/audio.js','js/fx.js','js/wanda.js','js/world.js','js/actors.js','js/foes.js','js/sets.js','js/scenery.js','js/hud.js','js/game.js','fonts/baloo-2.woff2','fonts/luckiest-guy-400.woff2','icons/favicon.svg','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
const fresh=r=>fetch(r,{cache:'no-cache'}).then(res=>{
  if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}
  return res;
});
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(ASSETS.map(a=>c.add(a).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('cd-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
  const wait=new Promise((_,no)=>setTimeout(no,4000));
  const fromCache=()=>caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}))
    .then(m=>m||(r.mode==='navigate'?caches.open(CACHE).then(c=>c.match('index.html')):null));
  e.respondWith(
    Promise.race([fresh(r).catch(()=>null),wait]).then(res=>{
      if(res&&res.ok)return res;
      return fromCache();
    }).catch(fromCache)
  );
});
