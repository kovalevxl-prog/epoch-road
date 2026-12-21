const prefix='epoch-road:'+self.registration.scope+':'
const key=prefix+'00b3ac313c03184d'
const page=new URL('./index.html',self.registration.scope).href
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 await Promise.all(['index.html','manifest.webmanifest','icon.png','scott-buckley-neon.mp3'].map(async file=>{
  const url=new URL(file,self.registration.scope)
  const res=await fetch(url.href+'?build='+key.slice(-16),{cache:'no-store'})
  if(!res.ok)throw Error(file)
  if(file.endsWith('.mp3')&&(await res.clone().arrayBuffer()).byteLength!==10366612)throw Error('Incomplete music')
  if(file==='index.html'&&!(await res.clone().text()).includes('✦ ВЕРСИЯ 23'))throw Error('Stale HTML')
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
