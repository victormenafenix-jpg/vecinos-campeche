// Ayudante para instalar la app y recibir avisos del comité. No guarda datos de vecinos.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={titulo:'Vecinos en Red',cuerpo:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.titulo||'Vecinos en Red',{body:d.cuerpo||'',icon:'icono-192.png',badge:'icono-192.png',data:{url:d.url||'/'},vibrate:[200,100,200],tag:d.url||'aviso',renotify:true}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data&&e.notification.data.url||'/',self.location.origin).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.location.origin)&&'focus' in c){c.navigate(u);return c.focus()}}return self.clients.openWindow(u)}))});
