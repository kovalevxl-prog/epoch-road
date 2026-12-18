const prefix='epoch-road:'+self.registration.scope+':'
const key=prefix+'93d5a5d7764742ec'
const page=new URL('./index.html',self.registration.scope).href
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 await cache.addAll(['index.html','manifest.webmanifest','icon.png'].map(x=>new Request(new URL(x,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==key)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
 const cache=await caches.open(key)
 return await cache.match(e.request.mode==='navigate'?page:e.request)||fetch(e.request)
 })())
})
