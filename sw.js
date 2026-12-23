/* El Rincón — funcionar sin internet.
   Siempre intenta traer lo más nuevo de internet; si no hay conexión, usa la copia guardada. */
var CACHE='rincon-v1';
var BASICO=['./','index.html','css/rincon.css','css/papel.css','css/letras.css','fuentes/atkinson-normal-400.woff2','fuentes/atkinson-normal-700.woff2','fuentes/fraunces-normal-700_900.woff2','fuentes/fraunces-italic-600_700.woff2','js/rincon.js','js/engano.js','js/juegos.js','js/practica.js','js/dia.js','js/familia.js','js/alegria.js','js/iconos.js','datos/sorpresas.js','datos/fotos.js','datos/ia.js',
  'datos/camino.js','datos/juegos.js','datos/vida.js','manifest.webmanifest','img/icono/192.png','img/icono/64.png','img/icono/apple.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(BASICO)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE&&k!=='rincon-compartido'}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  /* Lo que le mandan con «Compartir» (texto o foto de un mensaje): se guarda la foto un momento y se abre la comprobación */
  if(e.request.method==='POST'&&/\/compartir$/.test(u.pathname)){
    e.respondWith(e.request.formData().then(function(fd){
      var t=['title','text','url'].map(function(k){return fd.get(k)||''}).filter(Boolean).join('\n').trim(),f=fd.get('foto');
      var dest='./index.html?'+(t?'text='+encodeURIComponent(t.slice(0,4000)):'');
      if(f&&f.size)return caches.open('rincon-compartido').then(function(c){return c.put('foto-compartida',new Response(f))}).then(function(){return Response.redirect(dest+'&foto=1',303)});
      return Response.redirect(dest,303);
    }).catch(function(){return Response.redirect('./index.html#engano',303)}));
    return;
  }
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(
    fetch(e.request).then(function(r){
      if(r&&r.ok){var copia=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,copia)})}
      return r;
    }).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match('index.html')})})
  );
});
