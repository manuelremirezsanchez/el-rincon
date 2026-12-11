/* El Rincón — versión 2: pantalla de inicio y primera configuración.
   Cada pantalla es una función que devuelve su contenido. La dirección (#inicio, #llamar…)
   dice qué pantalla se ve. Lo que elige cada persona se guarda solo en su móvil (localStorage). */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var app=$('app');
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var st={
  get:function(k,d){try{var v=localStorage.getItem('rincon.'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},
  set:function(k,v){try{localStorage.setItem('rincon.'+k,JSON.stringify(v))}catch(e){}}
};
var copia=function(o){return JSON.parse(JSON.stringify(o))};

/* ---------- Lo que ofrece El Rincón ----------
   Las que todavía no están rehechas abren la versión anterior (antes.html). */
var SECCIONES={
  jugar:    {ico:'🎲',t:'Jugar',            sub:'Refranes y más juegos', href:'#jugar'},
  llamar:   {ico:'📞',t:'Llamar',           sub:'A su familia',          href:'#llamar'},
  engano:   {ico:'🔍',t:'Comprobar un mensaje',sub:'¿Es un engaño? Mírelo aquí', href:'#engano'},
  aprender: {ico:'📱',t:'Aprender el móvil',sub:'Paso a paso',           href:'antes.html#movil'},
  noticias: {ico:'📰',t:'Noticias',         sub:'El periódico de hoy',   href:'antes.html#periodico'},
  recuerdos:{ico:'📷',t:'Recuerdos',        sub:'Cuente su vida',        href:'antes.html#recuerdos'}
};
var ORDEN=['jugar','llamar','engano','aprender','noticias','recuerdos'];
var MAX_INICIO=4, MAX_PERSONAS=6;
var LETRAS=[{px:22,t:'Normal'},{px:26,t:'Grande'},{px:30,t:'Muy grande'}];

/* ---------- Configuración guardada ---------- */
var porDefecto=function(){return {nombre:'',gustos:['jugar','llamar','engano','aprender'],personas:[],fs:26}};
var cfg=st.get('cfg',null);
/* Si ya tenía una persona de confianza de la versión anterior, la aprovechamos */
var migrar=function(c){
  if(c.personas.length)return c;
  var n=st.get('tName',''),t=st.get('tPhone','');
  if(t)c.personas.push({n:n||'Mi persona de confianza',t:t});
  return c;
};
var guardar=function(c){
  cfg=c;st.set('cfg',c);st.set('fs',c.fs);
  /* La versión anterior usa la primera persona para su botón verde */
  if(c.personas[0]){st.set('tName',c.personas[0].n);st.set('tPhone',c.personas[0].t)}
};
var ponerLetra=function(px){document.documentElement.style.setProperty('--fs',px+'px')};
ponerLetra((cfg&&cfg.fs)||st.get('fs',26));

/* Borrador mientras se hace la configuración (por si se recarga la página a mitad) */
var borrador=function(){return st.get('borrador',null)||migrar(cfg?copia(cfg):porDefecto())};
var guardarBorrador=function(b){st.set('borrador',b)};

/* ---------- Voz ---------- */
var hayVoz='speechSynthesis' in window;
var callar=function(){try{speechSynthesis.cancel()}catch(e){}};
var decir=function(texto){
  try{
    callar();
    var limpio=texto.replace(/[←-⇿☀-➿️]|[\uD83C-\uDBFF][\uDC00-\uDFFF]/g,' ').replace(/\s+/g,' ').trim();
    var u=new SpeechSynthesisUtterance(limpio);u.lang='es-ES';u.rate=.9;speechSynthesis.speak(u);
  }catch(e){}
};
if(!hayVoz)$('escuchar').hidden=true;
$('escuchar').onclick=function(){
  /* Lee lo que hay en la pantalla: el título, los textos y lo que dice cada botón */
  var partes=[];
  app.querySelectorAll('h1,h2,p,li,label,a.grande,a.llamada,button:not(.familia)').forEach(function(el){
    if(el.closest('[hidden]'))return;
    var t=(el.getAttribute('aria-label')||el.innerText||'').trim();
    if(t)partes.push(t.replace(/\n+/g,'. '));
  });
  decir(partes.join('. '));
};

/* ---------- Ayudas ---------- */
var saludoHora=function(){var h=new Date().getHours();return h<13?'Buenos días':h<21?'Buenas tardes':'Buenas noches'};
var hoy=function(){var s=new Date().toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'});return s.charAt(0).toUpperCase()+s.slice(1)};
var soloNumeros=function(t){return String(t||'').replace(/\D/g,'')};
var telefonoValido=function(t){var d=soloNumeros(t);return d.length>=9&&d.length<=15};
var enlaceLlamada=function(t){var d=soloNumeros(t);if(d.length===9)d='+34'+d;else if(d.indexOf('00')===0)d='+'+d.slice(2);else if(String(t).trim().charAt(0)==='+')d='+'+d;return 'tel:'+d};
var bonito=function(t){var d=soloNumeros(t);return d.length===9?d.replace(/(\d{3})(\d{3})(\d{3})/,'$1 $2 $3'):String(t)};
var botonSeccion=function(id){
  var s=SECCIONES[id];var titulo=s.t;
  if(id==='llamar'&&cfg&&cfg.personas.length===1)titulo='Llamar a '+cfg.personas[0].n;
  return '<a class="grande c-'+id+'" href="'+s.href+'"><span class="ico" aria-hidden="true">'+s.ico+'</span><span>'+esc(titulo)+'<small>'+esc(s.sub)+'</small></span></a>';
};

/* ---------- Pantallas ---------- */
var P={};

/* Primera vez */
P.bienvenida=function(){
  return {sinVolver:true,html:
    '<h1>¡Bienvenido a El Rincón!</h1>'+
    '<p>¿Está con alguien que le ayude?</p>'+
    '<div class="eleccion">'+
      '<a class="btn" href="#acompanado"><span class="ico" aria-hidden="true">👥</span>Sí, estoy acompañado</a>'+
      '<a class="btn" href="#solo"><span class="ico" aria-hidden="true">🙋</span>No, estoy solo</a>'+
    '</div>'};
};
P.acompanado=function(){st.set('borrador',null);guardarBorrador(borrador());location.replace('#nombre');return null};
P.solo=function(){st.set('borrador',null);var b=borrador();b.solo=true;guardarBorrador(b);location.replace('#letra');return null};
P.apuntar=function(){st.set('borrador',null);var b=borrador();b.soloPersonas=true;guardarBorrador(b);location.replace('#personas');return null};
P.familia=function(){st.set('borrador',null);guardarBorrador(borrador());location.replace('#nombre');return null};

/* Paso 1: nombre */
P.nombre=function(){
  var b=borrador();
  return {volver:cfg?'#inicio':'#bienvenida',html:
    '<p class="paso">Paso 1 de 4</p>'+
    '<h1>¿Cómo se llama?</h1>'+
    '<form id="f"><label for="n">Su nombre</label><input id="n" autocomplete="given-name" autocapitalize="words" value="'+esc(b.nombre)+'" placeholder="Por ejemplo: Antonio">'+
    '<div class="pila"><button class="pri ancho" type="submit">Seguir →</button></div></form>',
    luego:function(){
      $('f').onsubmit=function(e){e.preventDefault();b.nombre=$('n').value.trim().slice(0,30);guardarBorrador(b);location.hash='#gustos'};
    }};
};

/* Paso 2: qué le gusta (lo que sale en la pantalla de inicio) */
P.gustos=function(){
  var b=borrador();
  var pinta=function(){
    $('lista').innerHTML=ORDEN.map(function(id){var s=SECCIONES[id],on=b.gustos.indexOf(id)>=0;
      return '<button type="button" class="btn gusto" data-id="'+id+'" aria-pressed="'+on+'"><span class="ico" aria-hidden="true">'+s.ico+'</span>'+esc(s.t)+'<span class="tic" aria-hidden="true">'+(on?'✓':'')+'</span></button>'}).join('');
  };
  return {volver:'#nombre',html:
    '<p class="paso">Paso 2 de 4</p>'+
    '<h1>¿Qué le gusta?</h1>'+
    '<p>Toque hasta '+MAX_INICIO+'. Saldrán en grande al entrar.</p>'+
    '<div class="gustos" id="lista"></div>'+
    '<div id="msg" aria-live="polite"></div>'+
    '<div class="pila"><button class="pri ancho" id="seguir" type="button">Seguir →</button></div>',
    luego:function(){
      pinta();
      $('lista').onclick=function(e){
        var el=e.target.closest('[data-id]');if(!el)return;var id=el.dataset.id,i=b.gustos.indexOf(id);
        $('msg').innerHTML='';
        if(i>=0)b.gustos.splice(i,1);
        else if(b.gustos.length>=MAX_INICIO){$('msg').innerHTML='<p class="aviso">Ya hay '+MAX_INICIO+'. Quite uno para poner otro.</p>';return}
        else b.gustos.push(id);
        guardarBorrador(b);pinta();
      };
      $('seguir').onclick=function(){
        if(!b.gustos.length){$('msg').innerHTML='<p class="aviso">Toque al menos uno.</p>';return}
        location.hash='#personas';
      };
    }};
};

/* Paso 3: personas a las que llamar */
P.personas=function(){
  var b=borrador();
  if(!b.personas.length)b.personas.push({n:'',t:''});
  var pinta=function(){
    $('lista').innerHTML=b.personas.map(function(p,i){
      return '<div class="persona">'+
        '<label for="n'+i+'">Nombre</label><input id="n'+i+'" data-i="'+i+'" data-k="n" value="'+esc(p.n)+'" placeholder="Por ejemplo: mi hija Lucía" autocapitalize="words" autocomplete="off">'+
        '<label for="t'+i+'">Teléfono</label><input id="t'+i+'" data-i="'+i+'" data-k="t" value="'+esc(p.t)+'" inputmode="tel" type="tel" placeholder="600 000 000" autocomplete="off">'+
        (b.personas.length>1?'<button type="button" class="btn quitar" data-quitar="'+i+'">✕ Quitar a esta persona</button>':'')+
      '</div>'}).join('');
    $('mas').hidden=b.personas.length>=MAX_PERSONAS;
  };
  var terminar=function(){
    if(b.soloPersonas){delete b.soloPersonas;guardar(b);st.set('borrador',null);location.hash='#llamar'}
    else{guardarBorrador(b);location.hash='#letra'}
  };
  return {volver:b.soloPersonas?'#llamar':'#gustos',html:
    (b.soloPersonas?'':'<p class="paso">Paso 3 de 4</p>')+
    '<h1>¿A quién quiere llamar?</h1>'+
    '<p>Familia o amigos de confianza.</p>'+
    '<div id="lista"></div>'+
    '<div class="pila"><button type="button" class="btn ancho" id="mas">＋ Añadir otra persona</button></div>'+
    '<div id="msg" aria-live="polite"></div>'+
    '<div class="pila"><button class="pri ancho" id="seguir" type="button">Seguir →</button>'+
    '<button type="button" class="btn ancho" id="saltar">Ahora no</button></div>',
    luego:function(){
      pinta();
      $('lista').oninput=function(e){var el=e.target;if(el.dataset.i==null)return;b.personas[+el.dataset.i][el.dataset.k]=el.value;guardarBorrador(b)};
      $('lista').onclick=function(e){var q=e.target.closest('[data-quitar]');if(!q)return;b.personas.splice(+q.dataset.quitar,1);guardarBorrador(b);pinta()};
      $('mas').onclick=function(){b.personas.push({n:'',t:''});guardarBorrador(b);pinta();$('n'+(b.personas.length-1)).focus()};
      $('seguir').onclick=function(){
        var malos=[];
        b.personas=b.personas.map(function(p){return {n:p.n.trim().slice(0,30),t:p.t.trim()}}).filter(function(p){return p.n||p.t});
        b.personas.forEach(function(p){if(!p.n||!telefonoValido(p.t))malos.push(p.n||p.t)});
        if(malos.length){
          if(!b.personas.length)b.personas.push({n:'',t:''});
          pinta();
          $('msg').innerHTML='<p class="aviso">Falta el nombre o el teléfono no está completo: '+esc(malos.join(', '))+'.</p>';return;
        }
        terminar();
      };
      $('saltar').onclick=function(){b.personas=b.personas.filter(function(p){return p.n.trim()&&telefonoValido(p.t)});terminar()};
    }};
};

/* Paso 4 (o único paso si está solo): tamaño de letra */
P.letra=function(){
  var b=borrador();
  var pinta=function(){
    $('lista').innerHTML=LETRAS.map(function(l){
      return '<button type="button" class="btn letra" data-px="'+l.px+'" aria-pressed="'+(b.fs===l.px)+'" style="font-size:'+l.px+'px">'+esc(l.t)+'</button>'}).join('');
  };
  return {volver:b.solo?'#bienvenida':'#personas',html:
    (b.solo?'':'<p class="paso">Paso 4 de 4</p>')+
    '<h1>¿Lee bien esta letra?</h1>'+
    '<p>Toque el tamaño que vea mejor.</p>'+
    '<div class="letras" id="lista"></div>'+
    '<div class="pila"><button class="pri ancho" id="listo" type="button">Así está bien ✓</button></div>',
    luego:function(){
      pinta();
      $('lista').onclick=function(e){var el=e.target.closest('[data-px]');if(!el)return;b.fs=+el.dataset.px;ponerLetra(b.fs);guardarBorrador(b);pinta()};
      $('listo').onclick=function(){delete b.solo;guardar(b);st.set('borrador',null);location.hash='#inicio'};
    }};
};

/* Pantalla de inicio */
P.inicio=function(){
  if(!cfg){location.replace('#bienvenida');return null}
  var nombre=cfg.nombre?', '+esc(cfg.nombre):'';
  var quedan=ORDEN.filter(function(id){return cfg.gustos.indexOf(id)<0});
  return {sinVolver:true,html:
    '<div class="saludo"><h1>'+saludoHora()+nombre+'</h1><p>'+esc(hoy())+'</p></div>'+
    '<nav class="grandes" aria-label="Lo que puede hacer">'+cfg.gustos.map(botonSeccion).join('')+'</nav>'+
    (quedan.length?'<a class="btn mas" href="#mas">＋ Más cosas</a>':'')+
    '<a class="btn familia" href="#familia">⚙️ Para la familia: cambiar</a>'};
};

/* Más cosas: lo que no está en la pantalla de inicio */
P.mas=function(){
  if(!cfg){location.replace('#bienvenida');return null}
  var quedan=ORDEN.filter(function(id){return cfg.gustos.indexOf(id)<0});
  return {volver:'#inicio',html:
    '<h1>Más cosas</h1>'+
    '<nav class="grandes" style="margin-top:18px">'+quedan.map(botonSeccion).join('')+'</nav>'};
};

/* Llamar */
P.llamar=function(){
  if(!cfg){location.replace('#bienvenida');return null}
  if(!cfg.personas.length){
    return {volver:'#inicio',html:
      '<h1>Llamar</h1>'+
      '<p>Todavía no hay nadie apuntado.</p>'+
      '<p>Pida a un familiar que le ayude a apuntar a su gente.</p>'+
      '<div class="pila"><a class="btn pri ancho" href="#apuntar">Apuntar a alguien</a></div>'};
  }
  return {volver:'#inicio',html:
    '<h1>¿A quién llama?</h1>'+
    '<div class="llamadas">'+cfg.personas.map(function(p){
      return '<a class="llamada" href="'+esc(enlaceLlamada(p.t))+'" aria-label="Llamar a '+esc(p.n)+'"><span class="inicial" aria-hidden="true">'+esc(p.n.charAt(0).toUpperCase())+'</span><span>'+esc(p.n)+'<small>📞 '+esc(bonito(p.t))+'</small></span></a>'}).join('')+
    '</div>'};
};

/* ¿Es un engaño? Un solo paso: pegar el mensaje y mirar */
var RESULTADO={
  rojo:    {luz:'🔴',t:'¡Cuidado! Parece un engaño',   x:'No conteste, no pulse nada y no dé ningún dato.'},
  amarillo:{luz:'🟡',t:'Tenga cuidado',                x:'Tiene cosas raras. No pulse nada y pregunte antes.'},
  verde:   {luz:'🟢',t:'No vemos señales de engaño',   x:'Pero si le pide dinero o datos, pregunte antes.'}
};
var ultimo={texto:'',remitente:''};
P.engano=function(){
  var puedePegar=!!(navigator.clipboard&&navigator.clipboard.readText);
  return {volver:'#inicio',html:
    '<h1>Comprobar un mensaje</h1>'+
    '<p>Pegue aquí el mensaje que le ha llegado y le diremos si parece un engaño.</p>'+
    (puedePegar?'<div class="pila"><button type="button" class="btn ancho" id="pegar">📋 Pegar el mensaje</button></div>':'')+
    '<label for="m" class="oculto">El mensaje</label>'+
    '<textarea id="m" placeholder="Mantenga el dedo aquí y toque «Pegar»">'+esc(ultimo.texto)+'</textarea>'+
    '<div id="msg" aria-live="polite"></div>'+
    '<label for="r">¿Quién se lo manda? <span class="suave">(si lo sabe)</span></label>'+
    '<input id="r" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Correo o teléfono" value="'+esc(ultimo.remitente)+'">'+
    '<div class="pila"><button type="button" class="pri ancho grande-btn" id="mirar">🔍 Mirar</button></div>'+
    '<p class="suave">El mensaje no se envía a ningún sitio.</p>',
    luego:function(){
      if(puedePegar)$('pegar').onclick=function(){
        navigator.clipboard.readText().then(function(t){
          if(t&&t.trim()){$('m').value=t;$('msg').innerHTML=''}
          else $('msg').innerHTML='<p class="aviso">No hay nada copiado. Copie antes el mensaje.</p>';
        }).catch(function(){$('msg').innerHTML='<p class="aviso">Mantenga el dedo en el cuadro blanco y toque «Pegar».</p>'});
      };
      $('mirar').onclick=function(){
        ultimo={texto:$('m').value.trim(),remitente:$('r').value.trim()};
        if(!ultimo.texto&&!ultimo.remitente){$('msg').innerHTML='<p class="aviso">Primero pegue el mensaje.</p>';return}
        location.hash='#resultado';
      };
    }};
};
P.resultado=function(){
  if(!ultimo.texto&&!ultimo.remitente){location.replace('#engano');return null}
  var pinta=function(enInternet){
    var personas=(cfg&&cfg.personas)||[];
    var a=RinconEngano.analizar(ultimo.texto,ultimo.remitente,{dominio:enInternet,personas:personas});
    var r=RESULTADO[a.color];
    var p1=personas[0];
    var llamar=personas.length===1?'<a class="llamada" href="'+esc(enlaceLlamada(p1.t))+'"><span class="inicial" aria-hidden="true">📞</span><span>Llamar a '+esc(p1.n)+'</span></a>'
      :personas.length>1?'<a class="llamada" href="#llamar"><span class="inicial" aria-hidden="true">📞</span><span>Llamar a mi gente</span></a>'
      :'<p class="lee"><b>Pregunte a alguien de confianza antes de hacer nada.</b></p>';
    var wa=p1?'<a class="btn ancho" target="_blank" rel="noopener" href="'+esc('https://wa.me/'+soloNumeros(p1.t).replace(/^(\d{9})$/,'34$1')+'?text='+encodeURIComponent('¿Esto es un engaño? Me ha llegado este mensaje'+(ultimo.remitente?' de '+ultimo.remitente:'')+':\n\n'+ultimo.texto.slice(0,700)))+'">📲 Mandárselo a '+esc(p1.n)+' por WhatsApp</a>':'';
    app.innerHTML=
      '<div class="semaforo '+a.color+'" role="status"><div class="luz" aria-hidden="true">'+r.luz+'</div><h1>'+r.t+'</h1>'+(a.tipo?'<p class="tipo">Parece '+esc(a.tipo)+'.</p>':'')+'<p>'+esc(a.consejo||r.x)+'</p></div>'+
      '<div class="pila">'+llamar+wa+'</div>'+
      '<details class="porque"><summary>¿Por qué?</summary>'+
        (a.motivos.length?'<ul>'+a.motivos.map(function(m){return '<li>'+esc(m)+'</li>'}).join('')+'</ul>':'<p>No hemos encontrado las señales típicas de un engaño.</p>')+
        (a.datos.length?'<p><b>Además:</b></p><ul>'+a.datos.map(function(m){return '<li>'+esc(m)+'</li>'}).join('')+'</ul>':'')+
      '</details>'+
      '<p class="suave">Esto le orienta, pero no es seguro al cien por cien. Ante la duda, pregunte.</p>'+
      '<div class="pila"><a class="btn ancho" href="#engano" id="otro">🔄 Mirar otro mensaje</a></div>';
    $('otro').onclick=function(){ultimo={texto:'',remitente:''}};
    return a;
  };
  return {volver:'#engano',html:'',luego:function(){
    var a=pinta();
    /* Si hay una dirección de correo, miramos en internet si existe (solo se envía lo que va detrás de la @) */
    if(a.dominio)RinconEngano.comprobarDominio(a.dominio).then(function(res){
      if((res==='no-existe'||res==='sin-correo')&&location.hash==='#resultado')pinta(res);
    });
  }};
};

/* Jugar (los juegos llegan en el bloque 3) */
P.jugar=function(){
  return {volver:'#inicio',html:
    '<div class="pronto"><div class="ico" aria-hidden="true">🎲</div>'+
    '<h1>Los juegos llegan muy pronto</h1>'+
    '<p>Refranes, parejas y sopa de letras.</p></div>'+
    '<div class="pila"><a class="btn pri ancho" href="#inicio">Volver al inicio</a></div>'};
};

/* ---------- Navegación ---------- */
var mostrar=function(){
  callar();
  var id=location.hash.slice(1)||'inicio';
  if(!P[id])id='inicio';
  var v=P[id]();
  if(!v)return; /* la pantalla ha mandado a otra */
  app.innerHTML=v.html;
  var volver=$('volver');
  volver.classList.toggle('si',!v.sinVolver);
  volver.href=v.volver||'#inicio';
  if(v.luego)v.luego();
  window.scrollTo(0,0);
};
window.addEventListener('hashchange',mostrar);
mostrar();
})();
