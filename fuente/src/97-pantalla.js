/* ---- pantalla completa y sin zoom por accidente (pcm_) ----
   Android y computador: pantalla completa de verdad, y el celular se acuesta solo. En celular entra sola al empezar a jugar, salvo que la persona la haya quitado.
   iPhone no deja: ahi se explica como poner el juego en la pantalla de inicio, que abre sin barras.
   Zoom: dos toques seguidos o dos dedos no agrandan la pagina. ---- */
{const s=document.createElement('style');s.textContent=':where(#esc *){touch-action:manipulation}#esc,#c,#hud,#joy,.ctl,.ctl *{touch-action:none}html{touch-action:none;overscroll-behavior:none;-webkit-text-size-adjust:100%}';document.head.append(s);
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
function pcm_pinta(){const v=pcm_en();for(const b of PCM.B){b.setAttribute('aria-label',v?'Salir de pantalla completa':'Pantalla completa');b.replaceChildren(ap_ico(v?'chica':'grande'))}}
/* el boton va solo en la esquina de arriba; en pantallas bajitas (celular acostado con la barra del navegador) los botones de apoyo quedan en una sola fila abajo, sin que nada se salga */
{const s=document.createElement('style');s.textContent=`.pcmb{display:grid;place-items:center;width:48px;height:48px;padding:0;border-radius:50%;background:var(--crema);color:var(--ink);box-shadow:0 0 0 3px var(--ink);touch-action:manipulation}.pcmb:active{transform:translateY(2px)}.pcmb .api{width:24px;height:24px}
#ini>.pcmb{position:absolute;right:max(14px,var(--sr,0px));top:max(12px,var(--st,0px));z-index:4}#ini:has(>.pcmb)>.rk2b{right:calc(max(14px,var(--sr,0px)) + 62px);top:calc(max(12px,var(--st,0px)) + 9px)}
#ajp .pab h2:has(.pcmb){display:flex;align-items:center;justify-content:space-between}#ajp h2 .pcmb{width:42px;height:42px;margin:-4px 2px -4px 0}
@container (max-height:430px){#ini{padding-top:max(8px,var(--st));padding-bottom:calc(max(8px,var(--sb)) + 58px);gap:4cqw}#ini .ap{position:absolute;left:max(18px,var(--sl));right:calc(max(18px,var(--sr)) + 60px);bottom:max(8px,var(--sb));flex-wrap:nowrap;justify-content:flex-start;margin:0}#ini .ap>*{flex:none;min-height:44px}#ini h1{max-width:min(100%,76cqh)}
#ini>.pcmb{top:auto;bottom:max(7px,var(--sb));width:46px;height:46px}#ini:has(>.pcmb)>.rk2b{right:max(16px,var(--sr,0px));top:max(10px,var(--st,0px))}
#ini .pj svg{max-height:30cqh}#ini .pj span{padding:6px 4px 8px;font-size:18px}#qn{gap:14px 22px}#qn .tn{margin-top:0}#qn .tn>span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
#ajp .pab>.ap{flex-wrap:nowrap}#ajp .pab>.ap>*{flex:none}}
@container (max-height:430px) and (max-width:760px){#ini .ap .fin{display:none}}
@container (max-height:345px){#ini #ip{display:none}#ini h1{max-width:min(100%,88cqh)}#ini .pj svg{max-height:25cqh}#ini .ap .fin{display:none}#qn{row-gap:13px;align-self:start}#qn .tn{margin-top:4px}#izq{align-self:center}#qn p{font-size:18px;line-height:1}#qn .tn button{width:38px;height:38px}#sg .go{min-height:66px}
#ajp section.pab{padding:7px 14px;gap:5px}#ajp section.pab>.ar .go{min-height:44px;font-size:20px;padding-block:4px}#ajp section.pab>.ar{padding:2px 3px 5px}#ajp section.pab>.ap{padding:0}#ajp section.pab>h2{font-size:19px}#ajp h2 .pcmb{width:36px;height:36px}#ajp section.pab>small{display:none}.tac #ajp .pabb{min-height:38px}
.tac #right{grid-template-columns:auto auto;gap:4px 12px}.tac #caja{grid-column:2;grid-row:1/span 2}.tac #cyb{grid-column:1;grid-row:1}.tac #vidas{grid-column:1;grid-row:2}.tac #reloj{grid-column:1/-1}}`;document.head.append(s)}
if(!pcm_app()){const pon=r=>{const b=mp_el('button','pcmb');b.type='button';b.onclick=v=>{v.stopPropagation();pcm_toca()};PCM.B.push(b);r.append(b)};pon($('ini'));const c=$('ajp').querySelector('section');pon(c.querySelector('h2'));pcm_pinta();
 for(const k of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(k,()=>{pcm_pinta();setTimeout(()=>tam(),80);setTimeout(()=>tam(),500)});
 /* al empezar en celular; hace falta que sea con el toque de la persona */
 for(const i of['juh','jum','jugar'])$(i).addEventListener('click',e=>{if(e.isTrusted&&!CTRL.pc&&pcm_hay()&&!pcm_en()&&LS('mtlpc')!=='0')pcm_entra()})}
