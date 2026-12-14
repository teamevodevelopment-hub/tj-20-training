const cache='tj-shell-3',files=['./','./style.css','./iron.svg','./key.js','./moves.js','./app.js','./manifest.webmanifest','./icon.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('tj-shell-')&&k!==cache).map(k=>caches.delete(k))))])))
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request)))})
self.addEventListener('push',e=>e.waitUntil((async()=>{
let {body,kind,day}=e.data.json(),c=await caches.open('tj-coach'),res=await c.match('./status'),s=res?await res.json():{}
if(s.day===day&&kind==='follow'&&s.checked)body='Checked in. Go at your pace and remember to log your session.'
await self.registration.showNotification('TJ 2.0',{body,tag:kind})
})()))
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{for(let c of await self.clients.matchAll({type:'window'})){c.postMessage('today');return c.focus()}return self.clients.openWindow(self.registration.scope)})())})
