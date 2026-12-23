/* El Rincón · Prueba de pantallas
   Abre las pantallas principales en un móvil muy pequeño con letra enorme (320), uno pequeño (360), uno grande (430) y una tablet (768)
   y avisa si algo obliga a mover la pantalla a los lados, si algún botón sale de la pantalla,
   si las 4 fichas del inicio no caben sin bajar o si la web da algún fallo.
   Uso: servir la web (python3 -m http.server 8765) y luego: node pruebas/pantallas.js */
const {chromium}=require('playwright');
const U='http://localhost:8765/index.html';
const PANTALLAS=['bienvenida','inicio','mas','jugar','brisca','domino','refranes','parejas','palabra','cuentas','llamar','engano','telefono','aprender','noticias','radio','tiempo','recuerdos','libro','noticia','avisos','avisos-editar','alarma','lupa','planta','familia','nombre','gustos','personas','letra','epoca','engano-juego','sopa'];
const CFG={nombre:'Carmen',gustos:['llamar','jugar','aprender','engano'],personas:[{n:'Manuel',t:'600 112 233'},{n:'Lucía',t:'611 222 333'}],fs:26,tema:'f',movil:'android'};
(async()=>{
  const b=await chromium.launch();let fallos=0;
  /* Los cuatro a la vez, para tardar menos. El de 320 lleva la letra «Muy grande» y nombres largos: el caso más difícil */
  await Promise.all([[320,568,30],[360,740],[430,932],[768,1024]].map(async([w,h,fs])=>{
    const C=Object.assign({},CFG,fs?{fs}:{});C.personas=CFG.personas.concat([{n:'Concepción',t:'622 333 444'}]);
    const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:w<700,serviceWorkers:'block'});
    const p=await ctx.newPage();const errores=[];let nr=0;p.on('pageerror',e=>errores.push(e.message));
    await p.route(/open-meteo|radio-browser|cdn\./,r=>r.abort());
    await p.goto(U);
    await p.evaluate(c=>{localStorage.clear();localStorage.setItem('rincon.cfg',JSON.stringify(c));localStorage.setItem('rincon.estrellas','40');localStorage.setItem('rincon.aprender',JSON.stringify({movil:'android',test:true,hechas:{volumen:'hecha'}}));localStorage.setItem('rincon.avisos',JSON.stringify([{id:'a1',tipo:'pastilla',t:'Pastilla de la tensión',hora:'21:00'}]))},C);
    for(const s of PANTALLAS){
      if(s==='bienvenida')await p.evaluate(()=>localStorage.removeItem('rincon.cfg'));
      /* ?r distinto cada vez: así recarga de verdad y no se queda en la bienvenida */
      await p.goto(U+'?r='+(++nr)+'#'+(s==='alarma'?'avisos-editar':s));await p.waitForTimeout(350);
      if(s==='alarma'){await p.click('[data-alarma]');await p.waitForTimeout(350)}
      const va=await p.evaluate(()=>location.hash.slice(1)),esperada={noticia:'noticias'}[s]||s;
      if(va!==esperada){fallos++;console.log('✗',w+'px','#'+s+': no se ha abierto, ha ido a #'+va)}
      const r=await p.evaluate(()=>{const out=[];const vw=innerWidth;
        if(document.documentElement.scrollWidth>vw)out.push('hay que mover la pantalla a los lados');
        document.querySelectorAll('#app a,#app button').forEach(e=>{if(e.closest('.s-movil'))return;const q=e.getBoundingClientRect();if(q.width&&(q.right>vw+1||q.left<-1))out.push('sale de la pantalla: '+(e.innerText||'').slice(0,30))});
        /* Texto que se sale de su botón (se corta o pisa al de al lado) */
        document.querySelectorAll('#app a,#app button').forEach(e=>{if(e.closest('.s-movil,.nodo'))return;const q=e.getBoundingClientRect();if(!q.width)return;
          const t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while((n=t.nextNode())){if(!n.nodeValue.trim()||n.parentElement.closest('.sr'))continue;const g=document.createRange();g.selectNodeContents(n);const z=g.getBoundingClientRect();if(z.width&&(z.right>q.right+1||z.left<q.left-1||z.bottom>q.bottom+2))out.push('texto cortado: '+n.nodeValue.trim().slice(0,30))}});
        if(location.hash==='#inicio'&&vw>=360){const g=[...document.querySelectorAll('#app .grandes > *')].pop();if(g&&g.getBoundingClientRect().bottom>innerHeight)out.push('las 4 fichas no caben sin bajar')}
        return out});
      r.forEach(x=>{fallos++;console.log('✗',w+'px','#'+s+':',x)});
      if(s==='bienvenida')await p.evaluate(c=>localStorage.setItem('rincon.cfg',JSON.stringify(c)),C);
    }
    errores.forEach(e=>{fallos++;console.log('✗',w+'px fallo de la web:',e)});
    await ctx.close();
  }));
  await b.close();
  console.log(fallos?fallos+' cosas que mirar':'Todo bien en 320 (letra muy grande), 360, 430 y 768 px');
  process.exit(fallos?1:0);
})();
