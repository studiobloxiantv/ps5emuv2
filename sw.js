const C="ps5-v3",SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url),img=u.hostname.endsWith("rbxcdn.com"),same=u.origin===location.origin;
  if(!img&&!same)return;
  e.respondWith(caches.match(e.request).then(h=>{
    const n=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==="opaque")){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>h);
    return h||n;
  }));
});
