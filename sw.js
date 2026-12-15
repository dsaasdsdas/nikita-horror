const prefix='nikita-horror-'+self.registration.scope+'-'
const version=prefix+'19'
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const files=await (await fetch('./offline.json',{cache:'no-store'})).json()
  const store=await caches.open(version)
  for(let i=0;i<files.length;i+=6)await store.addAll(files.slice(i,i+6))
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
  event.respondWith((async()=>{
    const store=await caches.open(version)
    const cached=await store.match(req,{ignoreSearch:req.mode==='navigate'})
    if(!cached)return fetch(req)
    const range=req.headers.get('range')
    if(!range)return cached
    const match=/^bytes=(\d+)-(\d*)$/.exec(range)
    if(!match)return fetch(req)
    const blob=await cached.blob()
    const start=Number(match[1]),end=Math.min(Number(match[2]||blob.size-1),blob.size-1)
    if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+blob.size}})
    return new Response(blob.slice(start,end+1),{status:206,headers:{
      'Content-Type':blob.type,'Accept-Ranges':'bytes','Content-Length':String(end-start+1),
      'Content-Range':'bytes '+start+'-'+end+'/'+blob.size
    }})
  })())
})
