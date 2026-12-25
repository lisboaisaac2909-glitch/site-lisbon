// Service worker da LISBON: abre na hora (mesmo com internet fraca) e recebe notificações.
const CACHE='lisbon-v3';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
function guarda(r,res){if(res&&res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res}
// a página fica guardada sem ?v= / ?r=, assim não junta uma cópia nova a cada versão
function chave(u){return new Request(u.origin+u.pathname)}
const SEM_NET=()=>new Response('Sem internet. Tente de novo.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  // bibliotecas com versão no nome: guarda no celular e não baixa de novo
  if(/^\/js\/.+\.js$/.test(u.pathname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>guarda(r,res))));return}
  if(r.mode==='navigate'){
    const k=chave(u),nova=u.searchParams.has('v')||u.searchParams.has('r');
    const rede=fetch(r,{cache:'no-cache'}).then(res=>guarda(k,res));
    // versão nova pedida (?v=): busca na internet primeiro
    if(nova){e.respondWith(rede.catch(()=>caches.match(k).then(m=>m||caches.match(self.registration.scope)).then(m=>m||SEM_NET())));return}
    // normal: abre a cópia guardada na hora e atualiza por trás (o app confere a versão sozinho e recarrega se precisar)
    e.respondWith(caches.match(k).then(m=>m||caches.match(r)).then(m=>m||caches.match(self.registration.scope)).then(m=>m||rede.catch(SEM_NET)));
    e.waitUntil(rede.catch(()=>{}));return}
  // imagens e fontes: mostra a guardada na hora e atualiza por trás
  if(/\.(png|webp|woff2|jpg|svg|ico)$/.test(u.pathname)){const net=fetch(r).then(res=>guarda(r,res));e.respondWith(caches.match(r).then(m=>m||net));e.waitUntil(net.catch(()=>{}));return}
  e.respondWith(fetch(r).catch(()=>caches.match(r)))});

// guarda o aviso no celular para aparecer na tela Avisos do app (mudança no trabalho, faltas, urgente)
function guardaAviso(d){return new Promise(ok=>{try{const rq=indexedDB.open('lisbon-avisos',1);
  rq.onupgradeneeded=()=>rq.result.createObjectStore('av',{keyPath:'id',autoIncrement:true});
  rq.onerror=()=>ok();
  rq.onsuccess=()=>{try{const db=rq.result,tx=db.transaction('av','readwrite'),st=tx.objectStore('av');
    st.add({t:new Date().toISOString(),tit:d.title||'LISBON',txt:d.body||'',url:d.url||'',tag:d.tag||''});
    const g=st.getAllKeys();g.onsuccess=()=>{const ks=g.result||[];ks.slice(0,Math.max(0,ks.length-40)).forEach(x=>st.delete(x))};
    tx.oncomplete=()=>ok();tx.onerror=()=>ok()}catch(x){ok()}}}catch(x){ok()}})}
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'LISBON',body:e.data?e.data.text():''}}
  e.waitUntil(Promise.all([
    // renotify: um aviso novo com a mesma etiqueta (ex.: aprovado e depois pago) toca de novo em vez de trocar em silêncio
    self.registration.showNotification(d.title||'LISBON',{body:d.body||'',icon:'/img/icon-192.png',badge:'/img/icon-192.png',data:{url:d.url||self.registration.scope},tag:d.tag||undefined,renotify:!!d.tag}),
    guardaAviso(d).then(()=>self.clients.matchAll({type:'window',includeUncontrolled:true})).then(l=>l.forEach(c=>{try{c.postMessage({tipo:'novo'})}catch(_){}}))
  ]))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if(c.url.startsWith(self.registration.scope)){try{c.postMessage({tipo:'abrir',url:url})}catch(_){}return c.focus().then(function(w){return(w||c).navigate?Promise.resolve((w||c).navigate(url)).catch(function(){}):null})}}return self.clients.openWindow(url)}))});
