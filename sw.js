/* El Rincón — funcionar sin internet.
   Siempre intenta traer lo más nuevo de internet; si no hay conexión, usa la copia guardada. */
var CACHE='rincon-v1';
var BASICO=['./','index.html','css/rincon.css','css/papel.css','js/rincon.js','js/engano.js','js/juegos.js','js/practica.js','js/dia.js','js/familia.js','js/alegria.js','js/iconos.js','datos/sorpresas.js','datos/fotos.js','datos/ia.js',
  'datos/camino.js','datos/juegos.js','datos/vida.js','manifest.webmanifest','img/icono/192.png','img/icono/64.png','img/icono/apple.png','img/temas/a.jpg','img/temas/b.jpg','img/temas/c.jpg','img/temas/d.jpg','img/temas/e.jpg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(BASICO)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(
    fetch(e.request).then(function(r){
      if(r&&r.ok){var copia=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,copia)})}
      return r;
    }).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match('index.html')})})
  );
});
