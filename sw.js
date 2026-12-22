const prefix='epoch-road:'+self.registration.scope+':'
const key=prefix+'99c30382482990d8'
const page=new URL('./index.html',self.registration.scope).href
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 await Promise.all(['index.html','manifest.webmanifest','icon.png','scott-buckley-neon.mp3','liqwyd-luke-bergs-swing.m4a','scott-buckley-decoherence.m4a'].map(async file=>{
  const url=new URL(file,self.registration.scope)
  const res=await fetch(url.href+'?build='+key.slice(-16),{cache:'no-store'})
  if(!res.ok)throw Error(file)
  const sizes={"scott-buckley-neon.mp3": 10366612, "liqwyd-luke-bergs-swing.m4a": 2153611, "scott-buckley-decoherence.m4a": 8657605}
  if(sizes[file]&&(await res.clone().arrayBuffer()).byteLength!==sizes[file])throw Error('Incomplete music')
  if(file==='index.html'&&!(await res.clone().text()).includes('42 / CONTROLLER EDITION · 10 КРУГОВ'))throw Error('Stale HTML')
  await cache.put(url.href,res)
 }))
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
