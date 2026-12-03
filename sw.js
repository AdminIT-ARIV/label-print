// Ariv Label Print v3 — app shell cached on the phone; login pages never cached.
const C='ariv-label-print-v3-1';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>
  fetch(u,{redirect:'manual'}).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/.auth'))return;
  const isNav=e.request.mode==='navigate';
  e.respondWith(caches.open(C).then(async c=>{
    const key=isNav?'./index.html':e.request;
    const hit=await c.match(key,{ignoreSearch:true});
    const net=fetch(e.request,{redirect:isNav?'manual':'follow'}).then(r=>{if(r.ok&&r.type==='basic')c.put(key,r.clone());return r}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    return (await net)||new Response('Offline — open once online first.',{status:503});
  }));
});
