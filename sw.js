const NAME="wlog-shell",FILES=["./","manifest.webmanifest","icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
/* Only this app's own files are cached here. GitHub requests pass straight through. */
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(NAME).then(c=>c.put(e.request,k)))}return r})
    .catch(()=>caches.open(NAME).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||caches.match("./"))));
});
