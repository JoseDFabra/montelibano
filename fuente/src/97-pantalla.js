/* ---- pantalla completa y sin zoom por accidente (pcm_) ----
   Android y computador: pantalla completa de verdad, y el celular se acuesta solo. En celular entra sola al empezar a jugar, salvo que la persona la haya quitado.
   iPhone no deja: ahi se explica como poner el juego en la pantalla de inicio, que abre sin barras.
   Zoom: dos toques seguidos o dos dedos no agrandan la pagina. ---- */
{const s=document.createElement('style');s.textContent=':where(#esc *){touch-action:manipulation}html{touch-action:none;overscroll-behavior:none;-webkit-text-size-adjust:100%}';document.head.append(s);
 for(const k of['gesturestart','gesturechange','dblclick'])document.addEventListener(k,e=>{if(!tec_campo(e.target))e.preventDefault()},{passive:false});
 document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});
 /* si aun asi quedo agrandada, volver a escribir la etiqueta la devuelve a su tamaño */
 const v=window.visualViewport,m=document.querySelector('meta[name=viewport]');let t=0;if(v&&m)v.addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{if(v.scale>1.02&&!tec_campo(document.activeElement)){const c=m.content;m.content='width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover';setTimeout(()=>{m.content=c},60)}},250)})}
AP_I.grande='<path d="M8.500 3.500h-5v5M15.500 3.500h5v5M8.500 20.500h-5v-5M15.500 20.500h5v-5"/>';AP_I.chica='<path d="M3.500 8.500h5v-5M20.500 8.500h-5v-5M3.500 15.500h5v5M20.500 15.500h-5v5"/>';
const PCM={e:document.documentElement,B:[]};
const pcm_hay=()=>!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),pcm_en=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),pcm_app=()=>navigator.standalone===true||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches&&!pcm_en();
async function pcm_entra(){try{const f=PCM.e.requestFullscreen||PCM.e.webkitRequestFullscreen;await f.call(PCM.e,{navigationUI:'hide'})}catch(e){return false}try{await screen.orientation.lock('landscape')}catch(e){}return true}
function pcm_sale(){try{screen.orientation.unlock()}catch(e){}const f=document.exitFullscreen||document.webkitExitFullscreen;if(f)Promise.resolve(f.call(document)).catch(()=>{})}
function pcm_ayuda(){const u=navigator.userAgent,red=/FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|BytedanceWebview|Line\//i.test(u),ip=/iPhone|iPod/.test(u);
 rk2_carta({t:'Pantalla completa',p:red?['Estás dentro de otra aplicación, y ahí no se puede.',ip?'Toca los tres puntos y escoge Abrir en Safari.':'Toca los tres puntos y escoge Abrir en el navegador.']:ip?['El iPhone no deja poner una página en pantalla completa, pero hay un truco: en Safari toca Compartir y luego Agregar a inicio. Abre el juego desde ese ícono y sale sin barras.','Ahí empieza una partida nueva. Para llevarte la tuya: Pausa, Tu partida, Copiar.']:['Este navegador no la permite. Prueba con Chrome.'],B:[['Entendido',rk2_cierra,'ok']]})}
function pcm_toca(){if(pcm_en()){LS('mtlpc','0');pcm_sale()}else if(pcm_hay()){LS('mtlpc','1');pcm_entra().then(k=>{if(!k)pcm_ayuda()})}else pcm_ayuda()}
function pcm_pinta(){const v=pcm_en();for(const b of PCM.B){const t=v?'Salir de pantalla completa':'Pantalla completa';b.setAttribute('aria-label',t);b.replaceChildren(ap_ico(v?'chica':'grande'),mp_el('span','',v?'Salir':'Pantalla completa'))}}
if(!pcm_app()){for(const f of AP_.filas){const b=mp_el('button','co');b.onclick=v=>{v.stopPropagation();pcm_toca()};PCM.B.push(b);const u=f.querySelector('.fin');u?u.before(b):f.append(b)}pcm_pinta();
 for(const k of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(k,()=>{pcm_pinta();setTimeout(()=>tam(),80);setTimeout(()=>tam(),500)});
 /* al empezar en celular; hace falta que sea con el toque de la persona */
 for(const i of['juh','jum','jugar'])$(i).addEventListener('click',e=>{if(e.isTrusted&&!CTRL.pc&&pcm_hay()&&!pcm_en()&&LS('mtlpc')!=='0')pcm_entra()})}
