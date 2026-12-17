/* El Rincón · Prueba de pantallas
   Abre las pantallas principales en un móvil pequeño (360), uno grande (430) y una tablet (768)
   y avisa si algo obliga a mover la pantalla a los lados, si algún botón sale de la pantalla,
   si las 4 fichas del inicio no caben sin bajar o si la web da algún fallo.
   Uso: servir la web (python3 -m http.server 8765) y luego: node pruebas/pantallas.js */
const {chromium}=require('playwright');
const U='http://localhost:8765/index.html';
const PANTALLAS=['bienvenida','inicio','mas','jugar','brisca','domino','refranes','parejas','palabra','cuentas','llamar','engano','aprender','noticias','radio','tiempo','recuerdos','avisos','avisos-editar','alarma','lupa','planta','familia'];
const CFG={nombre:'Carmen',gustos:['llamar','jugar','aprender','engano'],personas:[{n:'Manuel',t:'600 112 233'},{n:'Lucía',t:'611 222 333'}],fs:26,tema:'f',movil:'android'};
(async()=>{
  const b=await chromium.launch();let fallos=0;
  for(const [w,h] of [[360,740],[430,932],[768,1024]]){
    const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:w<700,serviceWorkers:'block'});
    const p=await ctx.newPage();const errores=[];p.on('pageerror',e=>errores.push(e.message));
    await p.route(/open-meteo|radio-browser|cdn\./,r=>r.abort());
    await p.goto(U);
    await p.evaluate(c=>{localStorage.clear();localStorage.setItem('rincon.cfg',JSON.stringify(c));localStorage.setItem('rincon.avisos',JSON.stringify([{id:'a1',tipo:'pastilla',t:'Pastilla de la tensión',hora:'21:00'}]))},CFG);
    for(const s of PANTALLAS){
      if(s==='bienvenida')await p.evaluate(()=>localStorage.removeItem('rincon.cfg'));
      await p.goto(U+'?r=1#'+s);await p.waitForTimeout(400);
      const r=await p.evaluate(()=>{const out=[];const vw=innerWidth;
        if(document.documentElement.scrollWidth>vw)out.push('hay que mover la pantalla a los lados');
        document.querySelectorAll('#app a,#app button').forEach(e=>{if(e.closest('.s-movil'))return;const q=e.getBoundingClientRect();if(q.width&&(q.right>vw+1||q.left<-1))out.push('sale de la pantalla: '+(e.innerText||'').slice(0,30))});
        if(location.hash==='#inicio'){const g=[...document.querySelectorAll('#app .grandes > *')].pop();if(g&&g.getBoundingClientRect().bottom>innerHeight)out.push('las 4 fichas no caben sin bajar')}
        return out});
      r.forEach(x=>{fallos++;console.log('✗',w+'px','#'+s+':',x)});
      if(s==='bienvenida')await p.evaluate(c=>localStorage.setItem('rincon.cfg',JSON.stringify(c)),CFG);
    }
    errores.forEach(e=>{fallos++;console.log('✗',w+'px fallo de la web:',e)});
    await ctx.close();
  }
  await b.close();
  console.log(fallos?fallos+' cosas que mirar':'Todo bien en 360, 430 y 768 px');
  process.exit(fallos?1:0);
})();
