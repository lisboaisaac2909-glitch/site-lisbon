// Service worker da LISBON: abre mesmo com internet fraca e recebe notificações.
const CACHE='lisbon-v3';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
function guarda(r,res){if(res&&res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  // bibliotecas com versão no nome: guarda no celular e não baixa de novo
  if(/^\/js\/.+\.js$/.test(u.pathname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>guarda(r,res))));return}
  if(r.mode==='navigate'){
    const rede=fetch(r,{cache:'no-store'}).then(res=>guarda(r,res));
    e.respondWith(caches.match(r).then(m=>m||caches.match(self.registration.scope)).then(m=>{
      if(!m)return rede.catch(()=>new Response('Sem internet. Tente de novo.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}}));
      // internet lenta: espera até 1,2 s pela versão nova; depois abre a guardada (a nova continua baixando para a próxima vez)
      return Promise.race([rede.catch(()=>m),new Promise(ok=>setTimeout(()=>ok(m),1200))]);
    }));
    e.waitUntil(rede.catch(()=>{}));return}
  e.respondWith(fetch(r).then(res=>{if(/\.(png|webp|woff2|jpg)$/.test(u.pathname))guarda(r,res);return res}).catch(()=>caches.match(r)))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'LISBON',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'LISBON',{body:d.body||'',icon:'/img/diretoria-192.png',badge:'/img/icon-192.png',data:{url:d.url||self.registration.scope},tag:d.tag||undefined}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if(c.url.startsWith(self.registration.scope)){try{c.postMessage({tipo:'abrir',url:url})}catch(_){}return c.focus().then(function(w){return(w||c).navigate?Promise.resolve((w||c).navigate(url)).catch(function(){}):null})}}return self.clients.openWindow(url)}))});
