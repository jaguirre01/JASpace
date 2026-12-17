/* Deja la aplicación disponible sin internet. Los datos nunca pasan por aquí.
   Sube el número de versión al publicar cambios. */
const CACHE='album-v3';
const ARCHIVOS=['./','css/estilos.css','js/sitio.js','js/ilustraciones.js','js/modelo.js','js/ejemplos.js','js/nube.js','js/app.js','fuentes/yeseva-one.woff2','fuentes/albert-sans.woff2','iconos/icono.svg','iconos/icono-192.png','manifest.webmanifest'];
/* En la dirección de solo descarga, retira cualquier copia que haya quedado en el navegador. */
if(location.hostname==='jaguirre01.github.io'){
 self.addEventListener('install',()=>self.skipWaiting());
 self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const n of await caches.keys())if(n.startsWith('album-'))await caches.delete(n);
  await self.clients.claim();const abiertas=await self.clients.matchAll({type:'window'});
  await self.registration.unregister();for(const c of abiertas)await c.navigate(c.url).catch(()=>{})})()));
}else{
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('album-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)));
});
}
