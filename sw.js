const C='bill-v2';
const A=['index.html','manifest.json','assets/brand/logomark.webp','assets/brand/logomark-lg.webp','assets/brand/wordmark.svg','assets/icons/icon-192.png','assets/icons/icon-512.png','assets/icons/icon-192-maskable.png','assets/icons/icon-512-maskable.png','assets/icons/apple-touch-icon.png','vendor/xlsx.full.min.js','vendor/jspdf.umd.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(n=>{
      if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put('index.html',cp))}
      return n;
    }).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(n=>{
    if(n.ok||n.type==='opaque'){const cp=n.clone();caches.open(C).then(c=>c.put(r,cp))}
    return n;
  })));
});
