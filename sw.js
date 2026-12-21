const cacheName='tsumiki-'+self.registration.scope+'-v1'
const files=['./','./index.html','./icon.svg','./app.webmanifest','./180.png','./192.png','./512.png']
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 if(e.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).href===e.request.url))return
 e.respondWith(caches.open(cacheName).then(async c=>{
 try{const r=await fetch(e.request);if(r.ok){await c.put(e.request,r.clone());return r}
 return await c.match(e.request)||r}catch{return c.match(e.request)}
 }))
}
