/* El Rincón — funcionamiento de la app */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st={get(k,d){try{const v=localStorage.getItem('rincon.'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('rincon.'+k,JSON.stringify(v))}catch(e){}}};
const canSpeak='speechSynthesis' in window;
const speak=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='es-ES';u.rate=.9;speechSynthesis.speak(u)}catch(e){}};
const dkey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const now=new Date();const todayK=dkey(now);
const longDate=now.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long',year:'numeric'});

/* ---------- navegación ---------- */
const route=()=>{
  let h=location.hash.slice(1)||'inicio';
  if(h.startsWith('fiar')){location.replace('index.html#engano');return}
  const view=h.startsWith('fiar')?'fiar':h;
  const el=$('v-'+view)?view:'inicio';
  document.querySelectorAll('[data-view]').forEach(s=>s.hidden=s.id!=='v-'+el);
  if(el==='fiar'){const tel=h==='fiar-tel';$('pMsg').hidden=tel;$('pTel').hidden=!tel;document.querySelectorAll('.tabs a').forEach(a=>a.setAttribute('aria-current',a.dataset.tab===(tel?'fiar-tel':'fiar')?'page':'false'))}
  try{speechSynthesis.cancel()}catch(e){}
  window.scrollTo(0,0);
};
window.addEventListener('hashchange',route);

/* ---------- inicio ---------- */
const hr=now.getHours();
$('greet').textContent=hr<13?'Buenos días':hr<21?'Buenas tardes':'Buenas noches';
$('today').textContent=longDate.charAt(0).toUpperCase()+longDate.slice(1);
const setFs=v=>{document.documentElement.style.setProperty('--fs',v+'px');document.querySelectorAll('.fsb button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fs==v));st.set('fs',v)};
document.querySelector('.fsb').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setFs(b.dataset.fs)});
setFs(st.get('fs',20));

/* persona de confianza + botón nieto */
const waLink=txt=>{const p=(st.get('tPhone','')||'').replace(/\D/g,'');const num=p?(p.length===9?'34'+p:p):'';return 'https://wa.me/'+num+'?text='+encodeURIComponent(txt)};
const nietoDefault='Hola, ¿me ayudas con una duda? Me ha llegado algo y no sé si es de fiar.';
const refreshNieto=(txt)=>{$('nieto').href=waLink(txt||nietoDefault);const n=st.get('tName','');$('nieto').textContent=n?'Pregúntale a '+n:'Pregúntale a tu nieto'};
$('tName').value=st.get('tName','');$('tPhone').value=st.get('tPhone','');
$('trustF').addEventListener('submit',e=>{e.preventDefault();st.set('tName',$('tName').value.trim());st.set('tPhone',$('tPhone').value.trim());$('tMsg').textContent='Guardado. El botón verde de abajo ya llama a esa persona por WhatsApp.';refreshNieto()});
refreshNieto();

/* ---------- comprobador de mensajes ---------- */
const ORG=/(banco|bbva|santander|caixa|sabadell|ibercaja|unicaja|kutxa|correos|hacienda|agencia tributaria|dgt|tr[aá]fico|seguridad social|amazon|netflix|endesa|iberdrola|naturgy|movistar|vodafone|orange)/i;
const RULES=[
 [/(urgente|inmediat|hoy mismo|24 ?h|48 ?h|bloquead|suspendid|caduca|[uú]ltimo aviso|ahora mismo|de lo contrario)/i,1,'Te mete prisa o te asusta.'],
 [/(contrase[nñ]a|clave|\bpin\b|c[oó]digo|cvv|n[uú]mero de (la )?tarjeta|datos bancarios|verifica(r)? (tu|su) (cuenta|identidad)|confirma(r)? (tus|sus) datos)/i,2,'Te pide claves, códigos o datos de la tarjeta.'],
 [/(bizum|transferencia|paga(r)?\b|pago de|abona|tasa|tarjeta regalo|bitcoin|cripto|\d+[,.]?\d*\s?(€|euros))/i,1,'Te pide pagar o mover dinero.'],
 [/(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|es|net|info|top|xyz|link|site|online)\b)/i,1,'Trae un enlace para pulsar.'],
 [/(bit\.ly|tinyurl|is\.gd|t\.co\/|cutt\.ly|\.top\b|\.xyz\b|\.link\b)/i,1,'El enlace está acortado o es raro: esconde a dónde te lleva.'],
 [/(premio|has ganado|ha ganado|herencia|sorteo|reembolso|devoluci[oó]n|regalo)/i,1,'Promete un premio, un regalo o una devolución.'],
 [/(no se lo digas|no lo comentes|confidencial|no cuelgues)/i,2,'Te pide que no se lo cuentes a nadie.'],
 [/(mam[aá]|pap[aá]|abuel[oa]).{0,80}(n[uú]mero nuevo|m[oó]vil nuevo|se me ha (roto|ca[ií]do))/i,2,'Dice ser un familiar con un número nuevo.']
];
const analyze=(text,from)=>{
  const why=[];let sc=0;
  RULES.forEach(([re,p,msg])=>{if(re.test(text)){sc+=p;why.push(msg)}});
  if(from){
    const free=/@(gmail|hotmail|outlook|yahoo|icloud|live)\./i.test(from);
    if(free&&ORG.test(text)){sc+=2;why.push('Dice ser una empresa o un organismo, pero escribe desde un correo personal.')}
    const m=text.match(ORG);
    if(m&&!free&&/@/.test(from)){const dom=from.split('@')[1]||'';const brand=m[1].toLowerCase().replace(/\s/g,'');if(dom.includes(brand.slice(0,5))&&/-|\d/.test(dom.split('.')[0])){sc+=2;why.push('La dirección imita el nombre de la empresa, pero con guiones o números añadidos.')}}
  }
  return {sc,why};
};
const verdict=(lvl,title,why,todo,share)=>{
  const cls={r:'r',a:'a',v:'v'}[lvl];
  return '<div class="sema '+cls+'" role="status"><span class="dot" aria-hidden="true"></span><div><b class="t">'+esc(title)+'</b>'+(why.length?'<span>Lo que hemos visto:</span><ul>'+why.map(w=>'<li>'+esc(w)+'</li>').join('')+'</ul>':'')+'<p style="margin:6px 0"><b>Qué hacer:</b> '+esc(todo)+'</p><div class="row">'+(canSpeak?'<button class="speak" data-say="'+esc(title+'. '+why.join(' ')+' Qué hacer: '+todo)+'">Escuchar</button>':'')+'<a class="btn speak" href="'+esc(waLink(share))+'" target="_blank" rel="noopener">Enviárselo a mi persona de confianza</a></div><p class="note" style="margin:8px 0 0">Esto es una orientación, no una garantía. Ante la duda, pregunta antes de hacer nada.</p></div></div>';
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say)});
$('bCheck').onclick=()=>{
  const t=$('mText').value.trim(),f=$('mFrom').value.trim();
  if(!t){$('mRes').innerHTML='<p class="ko">Pega primero el mensaje.</p>';return}
  const {sc,why}=analyze(t,f);
  const share='¿Esto es de fiar? Me ha llegado este mensaje'+(f?' de '+f:'')+':\n\n'+t.slice(0,600);
  $('mRes').innerHTML=sc>=3?verdict('r','Casi seguro que es una estafa',why,'No pulses ningún enlace, no respondas y no des ningún dato. Bórralo.',share)
    :sc>=1?verdict('a','Cuidado: tiene señales raras',why,'No pulses nada. Llama tú al número oficial de la empresa o pregunta a alguien de confianza.',share)
    :verdict('v','No vemos las señales típicas',why,'Parece normal, pero si te pide dinero o datos más adelante, desconfía.',share);
  $('mRes').scrollIntoView({behavior:'smooth',block:'start'});
};
$('bEx').onclick=()=>{$('mFrom').value='avisos@correos-envio24.com';$('mText').value='CORREOS: Su paquete está retenido por falta de pago de tasas (1,99 €). Abone hoy mismo o será devuelto: https://correos-entrega.top/pago';$('bCheck').click()};

/* ---------- comprobador de teléfonos ---------- */
const asked=new Set();
$('tAsk').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;asked.has(k)?asked.delete(k):asked.add(k);b.setAttribute('aria-pressed',asked.has(k))});
$('bTel').onclick=()=>{
  const raw=$('tNum').value.trim();let d=raw.replace(/[^\d+]/g,'');
  if(d.replace(/\D/g,'').length<6){$('telRes').innerHTML='<p class="ko">Escribe el número completo.</p>';return}
  let intl=null;if(d.startsWith('+')||d.startsWith('00')){const n=d.replace(/^(\+|00)/,'');if(n.startsWith('34'))d=n.slice(2);else intl=n}
  const why=[];let sc=0;
  if(intl){sc+=1;why.push('Es un número del extranjero. Si dicen ser tu banco o una empresa española, desconfía.')}
  else if(/^(80[3-7]|90[57])/.test(d)){sc+=2;why.push('Es un número de tarificación especial: devolver la llamada te puede costar mucho dinero.')}
  if(asked.has('datos')){sc+=3;why.push('Te pedía claves o un código: nadie de verdad te lo pide por teléfono.')}
  if(asked.has('dinero')){sc+=2;why.push('Te pedía dinero o un Bizum.')}
  if(asked.has('banco')){sc+=1;why.push('Decía ser del banco: cuelga y llama tú al número de tu tarjeta.')}
  if(asked.has('familia')){sc+=2;why.push('Decía ser un familiar: llama al número de siempre de esa persona.')}
  if(asked.has('venta')){why.push('Quería venderte algo: puedes colgar sin dar explicaciones.')}
  const reps=st.get('reports',{})[d.replace(/\D/g,'')]||0;
  if(reps){sc+=2;why.push(reps+' aviso'+(reps>1?'s':'')+' de vecinos sobre este número.')}
  const share='¿Esto es de fiar? Me ha llamado el '+raw+(asked.size?' y me pedía: '+[...asked].join(', '):'');
  $('telRes').innerHTML=(sc>=3?verdict('r','Muy sospechoso',why,'No devuelvas la llamada y no des ningún dato. Si ya diste algo, llama a tu banco ahora.',share)
    :sc>=1?verdict('a','Ten cuidado',why,'No des datos. Si dicen ser una empresa, cuelga y llama tú al número oficial.',share)
    :verdict('v','No vemos nada raro en este número',why,'Aun así, si te piden dinero o datos, cuelga.',share))
    +'<div class="box" style="margin-top:12px"><b>¿Te ha intentado engañar este número?</b><p style="margin:6px 0">Avisa para que la app pueda alertar a otras personas.</p><button id="bRep">Avisar de este número</button><p class="note" id="repMsg">En el prototipo el aviso se guarda solo en este dispositivo; en la versión real lo verían todos los usuarios.</p></div>';
  $('bRep').onclick=()=>{const r=st.get('reports',{});const k=d.replace(/\D/g,'');r[k]=(r[k]||0)+1;st.set('reports',r);$('repMsg').textContent='Gracias. Has ayudado a otras personas.';$('bRep').disabled=true};
  $('telRes').scrollIntoView({behavior:'smooth',block:'start'});
};

/* ---------- lecciones ---------- */
const LESSONS=RINCON.lecciones;
const done=st.get('lessons',[]);
const renderLessons=()=>{$('lList').innerHTML=LESSONS.map((l,i)=>'<button data-l="'+i+'"><span>'+esc(l.t)+'</span>'+(done.includes(i)?'<i>Hecha ✓</i>':'')+'</button>').join('')};
renderLessons();
$('lList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.l,l=LESSONS[i];
  $('lBody').innerHTML='<div class="lesson" tabindex="-1" id="lCard"><h3>'+esc(l.t)+'</h3><p>'+esc(l.x)+'</p>'+(canSpeak?'<button class="speak" data-say="'+esc(l.t+'. '+l.x)+'">Escuchar</button>':'')+'<div class="q"><b>Pregunta:</b> '+esc(l.q)+'<div class="opts">'+l.o.map((o,j)=>'<button data-o="'+j+'">'+esc(o)+'</button>').join('')+'</div><p id="lFb" aria-live="polite"></p></div></div>';
  const card=$('lCard');card.scrollIntoView({behavior:'smooth',block:'start'});
  card.querySelector('.opts').onclick=ev=>{const ob=ev.target.closest('button');if(!ob)return;const ok=+ob.dataset.o===l.c;$('lFb').innerHTML=ok?'<span class="ok">¡Muy bien! Lección completada.</span>':'<span class="ko">Casi. Vuelve a leerlo con calma y prueba otra vez.</span>';if(ok&&!done.includes(i)){done.push(i);st.set('lessons',done);renderLessons()}};
});

/* ---------- periódico y reto ---------- */
$('pDate').textContent=longDate;
const RETOS=RINCON.retos;
const dayN=Math.floor(new Date(now.getFullYear(),now.getMonth(),now.getDate())/864e5);
const reto=RETOS[dayN%RETOS.length];
const MEDALS=[[3,'3 días'],[7,'Una semana'],[30,'Un mes']];
const streakNow=()=>{const s=st.get('streak',{n:0,last:''});const y=new Date(now);y.setDate(y.getDate()-1);return (s.last===todayK||s.last===dkey(y))?s.n:0};
const renderReto=()=>{
  const s=st.get('streak',{n:0,last:''});const n=streakNow();$('stN').textContent=n;
  const answered=s.last===todayK;
  $('reto').innerHTML='<h3>El reto de hoy</h3><p style="margin:6px 0">'+esc(reto.q)+'</p><div class="opts">'+reto.o.map((o,j)=>'<button data-r="'+j+'"'+(answered?' disabled':'')+'>'+esc(o)+'</button>').join('')+'</div><p id="rFb" aria-live="polite">'+(answered?'<span class="ok">Reto de hoy hecho. Vuelve mañana para seguir tu racha.</span>':'')+'</p><b>Racha: '+n+' '+(n===1?'día':'días')+' seguidos</b><div class="medals">'+MEDALS.map(([m,l])=>'<span class="medal'+(n>=m?' got':'')+'">'+(n>=m?'🏅':'○')+' '+esc(l)+'</span>').join('')+'</div>';
  if(!answered)$('reto').querySelector('.opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;const ok=+b.dataset.r===reto.c;
    if(ok){const prev=streakNow();st.set('streak',{n:prev+1,last:todayK});renderReto();$('rFb').innerHTML='<span class="ok">¡Correcto! '+esc(reto.e)+'</span>'}
    else $('rFb').innerHTML='<span class="ko">Prueba otra vez.</span> '+esc(reto.e)};
};
renderReto();
const NEWS=RINCON.noticias;
$('news').innerHTML=NEWS.map(n=>'<article><h3>'+esc(n[0])+'</h3><p style="margin:6px 0">'+esc(n[1])+'</p><div class="row">'+(canSpeak?'<button class="speak" data-say="'+esc(n[0]+'. '+n[1])+'">Escuchar</button>':'')+'<span class="src">Fuente: ejemplo</span></div></article>').join('');
$('sWeek').onclick=()=>speak(document.querySelector('.week p').textContent);
if(!canSpeak)$('sWeek').hidden=true;

/* ---------- red social ---------- */
const COLORS=['#c8102e','#1f5fa8','#9a6a00','#5b3fa0','#1d7a45','#b3471b'];
const SEED=RINCON.publicaciones;
const PRIV=/(por privado|escr[ií]beme|mi whatsapp|telegram|dame tu (n[uú]mero|tel[eé]fono))/i;
const ASK=/(necesito|ay[uú]da(me)? con|env[ií]a(me)?|m[aá]nda(me)?|pr[eé]sta(me)?|invierte|inversi[oó]n|haz(me)? un)/i;
const CASH=/(dinero|pago|bizum|transferencia|euros|€|tarjeta|cripto)/i;
const MONEY={test:t=>PRIV.test(t)||(ASK.test(t)&&CASH.test(t))};
const renderFeed=()=>{
  const mine=st.get('posts',[]),likes=st.get('likes',[]),rep=st.get('reported',[]);
  const all=[...mine,...SEED];
  $('feed').innerHTML=all.map((p,i)=>{
    if(rep.includes(p.id))return '<div class="post note">Has avisado de esta publicación. Gracias: la revisaremos.</div>';
    const risky=MONEY.test(p.t),liked=likes.includes(p.id);
    return '<article class="post"><div class="who"><span class="av" style="background:'+COLORS[(p.n.charCodeAt(0)+i)%COLORS.length]+'">'+esc(p.n[0])+'</span><span><b>'+esc(p.n)+'</b><small>'+esc(p.a)+' · '+esc(p.ago)+'</small></span></div>'+(risky?'<div class="warn"><b>Ojo:</b> este mensaje habla de dinero o de hablar en privado. Aquí nadie debe pedirte dinero. Si te lo piden, es una estafa.</div>':'')+'<p>'+esc(p.t)+'</p><div class="pa"><button data-like="'+p.id+'" aria-pressed="'+liked+'">'+(liked?'♥':'♡')+' Me gusta · '+(p.l+(liked?1:0))+'</button>'+(canSpeak?'<button data-say="'+esc(p.n+' dice: '+p.t)+'">Escuchar</button>':'')+(p.mine?'':'<button data-rep="'+p.id+'">Avisar</button>')+'</div></article>'}).join('');
};
$('feed').addEventListener('click',e=>{
  const l=e.target.closest('[data-like]'),r=e.target.closest('[data-rep]');
  if(l){const likes=st.get('likes',[]);const id=l.dataset.like;const i=likes.indexOf(id);i<0?likes.push(id):likes.splice(i,1);st.set('likes',likes);renderFeed()}
  if(r){const rep=st.get('reported',[]);rep.push(r.dataset.rep);st.set('reported',rep);renderFeed()}
});
$('postF').addEventListener('submit',e=>{e.preventDefault();const t=$('postT').value.trim();if(!t)return;const mine=st.get('posts',[]);mine.unshift({id:'m'+Date.now(),n:'Yo',a:'Mi publicación',t,l:0,ago:'Ahora',mine:true});st.set('posts',mine.slice(0,30));$('postT').value='';renderFeed()});
renderFeed();

/* ---------- recuerdos ---------- */
const MEMQ=RINCON.preguntasRecuerdos;
let mq=dayN%MEMQ.length;
const showQ=()=>{$('memQ').textContent=MEMQ[mq]};showQ();
$('memOther').onclick=()=>{mq=(mq+1)%MEMQ.length;showQ()};
const renderMem=()=>{const m=st.get('mem',[]);$('memList').innerHTML=m.length?'<h3 style="margin-top:20px">Tus recuerdos</h3>'+m.map(r=>'<div class="mem"><small>'+esc(r.d)+' · '+esc(r.q)+'</small><p style="margin:6px 0">'+esc(r.t)+'</p><a class="btn speak" target="_blank" rel="noopener" href="'+esc(waLink('Un recuerdo para ti: '+r.q+'\n\n'+r.t))+'">Enviar a mi familia</a></div>').join(''):'<p class="note" style="margin-top:14px">Aún no has guardado ningún recuerdo.</p>'};
$('memF').addEventListener('submit',e=>{e.preventDefault();const t=$('memT').value.trim();if(!t)return;const m=st.get('mem',[]);m.unshift({t,q:MEMQ[mq],d:now.toLocaleDateString('es-ES')});st.set('mem',m);$('memT').value='';renderMem()});
renderMem();

/* ---------- guías del móvil ---------- */
const GUIDES=RINCON.guias;
$('gList').innerHTML=GUIDES.map((g,i)=>'<button data-g="'+i+'">'+esc(g.t)+'</button>').join('');
$('gList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const g=GUIDES[+b.dataset.g];
  $('gBody').innerHTML='<div class="lesson" id="gCard"><h3>'+esc(g.t)+'</h3><ol class="gsteps">'+g.s.map(s=>'<li><span>'+esc(s)+'</span></li>').join('')+'</ol><div class="row">'+(canSpeak?'<button class="speak" data-say="'+esc(g.t+'. '+g.s.map((s,i)=>'Paso '+(i+1)+': '+s).join(' '))+'">Escuchar</button>':'')+'<a class="btn speak" target="_blank" rel="noopener" href="'+esc(waLink('¿Me ayudas? Estoy intentando: '+g.t))+'">Pedir ayuda a mi persona de confianza</a></div></div>';
  $('gCard').scrollIntoView({behavior:'smooth',block:'start'})});

route();
}
