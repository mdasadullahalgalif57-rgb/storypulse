const C='sp-v22',A=['./','./index.html','./manifest.json','./logo.png','./logo-192.png','./logo-maskable.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  const store=res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(store).catch(()=>caches.match('./index.html').then(m=>m||caches.match('./'))));
  }else{
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(store)));
  }
});
