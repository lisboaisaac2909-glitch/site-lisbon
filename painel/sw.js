// Service worker da LISBON: abre mesmo com internet fraca e recebe notificações.
const CACHE='lisbon-v2';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(r,r.mode==='navigate'?{cache:'no-store'}:undefined).then(res=>{if(res.ok&&(r.mode==='navigate'||/\.(png|webp|woff2|jpg)$/.test(u.pathname))){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match(self.registration.scope))))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'LISBON',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'LISBON',{body:d.body||'',icon:'/img/icon-192.png',badge:'/img/icon-192.png',data:{url:d.url||self.registration.scope},tag:d.tag||undefined}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if(c.url.startsWith(self.registration.scope)){try{c.postMessage({tipo:'abrir',url:url})}catch(_){}return c.focus().then(function(w){return(w||c).navigate?Promise.resolve((w||c).navigate(url)).catch(function(){}):null})}}return self.clients.openWindow(url)}))});
