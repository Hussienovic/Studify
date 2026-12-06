const VERSION='v13-2026-12-07';
const CACHE='studify-static-'+VERSION;
const ASSETS=['./','./index.html','./styles.css','./data.js','./storage.js','./app.js','./manifest.webmanifest','./assets/favicon.svg','./assets/icon-192.png','./assets/icon-512.png'];
const CODE=/\.(?:html|js|css|webmanifest)$/;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.all(ASSETS.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>r.ok&&c.put(u,r))))));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('studify-static-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return; const url=new URL(req.url); if(url.origin!==location.origin)return;
  const isCode=req.mode==='navigate'||CODE.test(url.pathname)||url.pathname.endsWith('/');
  const store=r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp));}return r;};
  if(isCode){e.respondWith(fetch(req,{cache:'no-cache'}).then(store).catch(()=>caches.match(req).then(m=>m||caches.match('./index.html'))));}
  else{e.respondWith(caches.match(req).then(m=>m||fetch(req).then(store)));}
});
