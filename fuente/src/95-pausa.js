/* ---- pausa corta, camara cerca/lejos, vista limpia y "Como jugar" (pab_) ----
 La pausa deja a la vista Seguir, Misiones y los botones de apoyo; lo demas va en secciones que se abren de a una.
 Las filas las siguen creando sus archivos: aqui solo se MUEVEN a su seccion por lo que traen adentro (PAB_S). Una fila nueva que nadie reconozca cae en "Más".
 Los controles de la pausa y del panel salen de PAB_C: si cambias una tecla en 39-control.js, 77-vuelo.js u otro, cambiala aqui y en landing/src/pages/como-jugar.astro. */
const PAB_S=[['ctl','Controles','#gui'],['gra','Gráficas y hora','[data-q],#nod'],['son','Sonido y voces','#son,#volv'],['dif','Dificultad','#rtd,#rtme'],['tu','Tu personaje','#lkt,#cuerpo'],['par','Tu partida','.rk2p'],['mas','Más',null]];
const PAB_C=[
 ['A pie',[['Caminar','W A S D o flechas'],['Mirar','Mouse'],['Correr','Shift'],['Saltar','Espacio'],['Golpear','Clic o F'],['Usar, hablar o subirte','E'],['Dejar la misión','X']],
  [['Caminar','Palanca'],['Mirar','Arrastra la pantalla'],['Correr','Mantén Correr'],['Saltar','Saltar'],['Golpear','Golpear'],['Hablar o subirte','El botón que se prende']]],
 ['En moto o carro',[['Acelerar','W'],['Frenar y dar reversa','S'],['Girar','A D'],['Mirar a los lados','← →'],['Picar la moto','↓ a toques'],['Mirar atrás en carro','↓'],['Pito','H'],['Sirena, en turno','C'],['Bajarte','E']],
  [['Girar','Palanca'],['Acelerar','Mantén Acelera'],['Frenar','Mantén Frenar'],['Dar reversa','Parado, Retroceder'],['Pito','Pito'],['Sirena, en turno','Sirena'],['Bajarte','Bajar']]],
 ['Avioneta',[['Volar','Flechas o mouse'],['Potencia','W S'],['Timón','A D'],['Freno en tierra','Espacio'],['Ayuda del instructor','G'],['Invertir arriba y abajo','I'],['Cámara','C'],['Bajarte, ya parado','E']],
  [['Volar','Palanca'],['Potencia','Barra de potencia'],['Freno en tierra','Freno'],['Que te ayude','Ayuda'],['Cambiar la vista','Cámara'],['Bajarte, ya parado','Bajarme']]],
 ['Siempre',[['Mapa','M'],['Misiones','N'],['Cambiar la cámara','C'],['Vista limpia','V'],['Pausa','Esc o P']],
  [['Mapa','Toca el mapita'],['Misiones y ajustes','Pausa'],['Cámara y vista limpia','Pausa, Gráficas']]]];
const PAB_T=[
 ['Gana plata','En Pausa, Misiones están los favores, los trabajos y las carreras con lo que pagan. Te llevan de una.'],
 ['Usa el mapa','Toca un sitio y te traza la ruta por las calles.'],
 ['Si te buscan','Las estrellas suben si golpeas, atropellas o robas. Piérdete lejos de todas las motos: las estrellas parpadean y se van. Si te cogen, pagas hasta $5.000 y se cae la misión.'],
 ['Cuida los corazones','Vuelven solos, uno cada rato, o comiendo. Si se acaban, despiertas en el hospital y pagas hasta $8.000.'],
 ['Baja el calor','Métete a la sombra, o toma jugo o agua fría.'],
 ['Las misiones vuelven','Cada una se repite a las 24 horas. Los trabajos y las carreras no esperan.'],
 ['Tu partida se guarda sola','Queda en este navegador. Para llevarla a otro equipo: Pausa, Tu partida, Copiar.']];
{const s=document.createElement('style');s.textContent=`
#ajp section.pab{width:min(100%,620px);grid-template-columns:1fr 1fr;gap:9px;padding:14px 22px 12px;align-content:start;touch-action:pan-x pan-y;overscroll-behavior:contain}
#ajp section.pab>*{grid-column:1/-1;grid-row:auto}#ajp section.pab>.pabb{grid-column:auto}#ajp section.pab{grid-auto-flow:dense}
#ajp section.pab>.ar{padding:3px 3px 6px}#ajp section.pab>.ap{padding:2px 0 4px}
#ajp .pabb{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:46px;padding:0 14px;border-radius:9px;background:#ecdcb4;font-size:17px;text-align:left;touch-action:pan-x pan-y}
#ajp .pabb::after{content:"";flex:none;width:9px;height:9px;margin:-5px 3px 0 0;border:solid var(--ink);border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .15s}
#ajp .pabb[aria-expanded=true]{background:var(--ink);color:var(--crema)}#ajp .pabb[aria-expanded=true]::after{border-color:var(--sol);transform:translateY(4px) rotate(-135deg)}
#ajp .pabp{display:grid;gap:12px;padding:6px 2px 10px}#ajp .pabp[hidden]{display:none}#ajp .pabp>*{grid-column:1/-1;grid-row:auto!important}
#ajp #gui{justify-self:start;min-width:84px}#ajp .pabp .fila{grid-template-columns:104px minmax(0,1fr)}
.tac #ajp section.pab{padding:10px 18px 8px;gap:7px}.tac #ajp .pabb{min-height:44px;font-size:16px}
@container (max-height:430px){#ajp section.pab h2{font-size:22px}#ajp section.pab>.ar .go{min-height:50px}#ajp section.pab>small{font-size:13px}}
@container (max-height:430px) and (max-width:700px){#ajp section.pab{width:100%}}
.pabl{display:grid;grid-template-columns:repeat(auto-fit,minmax(236px,1fr));gap:12px 26px;align-items:start}
.pabl h3{margin:0 0 2px;font:400 18px/1.2 var(--letra);color:var(--rojo)}.pabl ul{margin:0;padding:0;list-style:none}
.pabl li{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:33px;border-bottom:1.5px solid #1d2a3a2b;font-weight:500;font-size:16px;line-height:1.15}.pabl li:last-child{border:0}
.pabl li b{font-weight:700;text-align:right}.pabl kbd{white-space:nowrap}
.pc .pabt,.tac .pabk{display:none}
.pab2{display:flex;flex-wrap:wrap;gap:10px}.pab2 .sec{min-height:46px;box-shadow:none;background:#ecdcb4}.pab2 kbd{margin-left:9px}.tac .pab2 kbd{display:none}
#pabj{position:absolute;inset:0;z-index:38;display:grid;place-items:center;background:#1d2a3ac8;padding:14px max(16px,var(--sr,0px)) 14px max(16px,var(--sl,0px))}#pabj[hidden]{display:none}
#pabj section{display:grid;grid-template-rows:auto minmax(0,1fr);width:min(100%,1000px);max-height:100%;background:var(--crema);color:var(--ink);border-radius:14px;box-shadow:0 0 0 4px var(--ink),0 0 0 8px var(--sol);overflow:hidden}
#pabj header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px 10px 22px;border-bottom:2px dashed #1d2a3a55}#pabj h2{margin:0;font:400 28px/1 var(--letra);color:var(--rojo)}
#pabj header button{min-height:46px;padding:0 20px;border-radius:9px;background:var(--sol);box-shadow:0 0 0 3px var(--ink)}
#pabj .cu{overflow:auto;padding:14px 22px 20px;touch-action:pan-x pan-y;overscroll-behavior:contain}
#pabj .tr{margin:18px 0 0;padding:14px 0 0;border-top:2px dashed #1d2a3a55;display:grid;grid-template-columns:repeat(auto-fit,minmax(236px,1fr));gap:12px 26px}
#pabj .pabl,#pabj .tr{grid-template-columns:repeat(auto-fit,minmax(205px,1fr))}#pabj dt{font-weight:700}#pabj dd{margin:1px 0 0;line-height:1.35;text-wrap:pretty}#pabj .tr h3{grid-column:1/-1;margin:0;font:400 20px/1.1 var(--letra);color:var(--rojo)}
#pabj :focus-visible,#ajp .pab :focus-visible{outline:4px solid #1f7fd1;outline-offset:2px}
.tac #pabj h2{font-size:22px}.tac #pabj header{padding:7px 12px 7px 18px}.tac #pabj header button{min-height:44px}.tac #pabj .cu{padding:10px 18px 16px}
/* pantalla bajita: de los botones de apoyo solo Apoya y Cómo jugar llevan letra */@container (max-height:430px){#esc :is(#ini,#ajp) .ap{gap:7px 8px}#esc :is(#ini,#ajp) .ap>:not(.si,.fin,.pabc){padding:0 11px;min-width:44px}#esc :is(#ini,#ajp) .ap>:not(.si,.fin,.pabc,.dice) span{display:none}#ini .ap .pabc,#ini .ap .si{padding:0 13px}}
.limpia #hud,.limpia #hud *,.limpia #globos,.limpia #globos *{visibility:hidden!important}
#pabv{position:absolute;left:0;right:0;bottom:max(22px,var(--sb,0px));margin:auto;width:max-content;padding:8px 16px 9px;border-radius:9px;background:#1d2a3ae0;color:#fff;font-weight:700;pointer-events:none;z-index:4;opacity:0;transition:opacity .4s}#pabv.v{opacity:1}`;document.head.append(s)}
function pab_lista(){const g=mp_el('div','pabl');for(const[n,k,t]of PAB_C){const d=mp_el('div');d.append(mp_el('h3','',n));for(const[L,c]of[[k,'pabk'],[t,'pabt']]){const u=mp_el('ul',c);for(const[a,q]of L){const l=mp_el('li');l.append(mp_el('span','',a),mp_el(c==='pabk'?'kbd':'b','',q));u.append(l)}d.append(u)}g.append(d)}return g}
/* ---- secciones de la pausa ---- */
const PAB={P:{},B:{},zo:1,li:false,to:null,tv:0};
function pab_abre(id){for(const[k]of PAB_S){const v=k===id&&PAB.P[k].hidden;PAB.P[k].hidden=!v;PAB.B[k].setAttribute('aria-expanded',v);if(v)PAB.B[k].scrollIntoView({block:'start'})}}
{const c=$('ajp').querySelector('section'),fijo=e=>e.matches('h2,.ar,.ap,small,.pabb,.pabp');c.classList.add('pab');
 for(const[k,n]of PAB_S){const b=PAB.B[k]=mp_el('button','pabb',n),p=PAB.P[k]=mp_el('div','pabp');p.id='pab_'+k;p.hidden=true;p.setAttribute('role','group');p.setAttribute('aria-label',n);b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',p.id);b.onclick=()=>pab_abre(k);c.append(b,p)}
 const reparte=()=>{for(const e of[...c.children])if(!fijo(e)){const s=PAB_S.find(q=>q[2]&&(e.matches(q[2])||e.querySelector(q[2])))||PAB_S[PAB_S.length-1];PAB.P[s[0]].append(e)}PAB.B.mas.hidden=!PAB.P.mas.children.length};
 reparte();new MutationObserver(reparte).observe(c,{childList:true});c.querySelectorAll(':scope>small').forEach(e=>c.append(e));
 /* controles */const l=pab_lista(),x=mp_el('div','pab2'),t=mp_el('button','sec','Trucos y cómo jugar');t.onclick=()=>pab_como(t);x.append(t);PAB.P.ctl.prepend(l);PAB.P.ctl.append(x);
 /* camara y vista limpia */const f=mp_el('div','fila'),g=mp_el('div','gr'),f2=mp_el('div','fila'),y=mp_el('div','pab2'),v=mp_el('button','sec','Esconder todo');g.style.gridTemplateColumns='repeat(3,1fr)';g.setAttribute('role','group');g.setAttribute('aria-label','Cámara');
 ['Cerca','Normal','Lejos'].forEach((n,i)=>{const b=mp_el('button','',n);b.onclick=()=>pab_zoom(i);g.append(b)});PAB.g=g;f.append(mp_el('span','','Cámara'),g);v.append(mp_el('kbd','','V'));v.onclick=()=>{pausar(false);pab_limpia(true)};y.append(v);f2.append(mp_el('span','','Vista limpia'),y);PAB.P.gra.append(f,f2);
 /* al volver a jugar quedan cerradas; si solo se tapo con una tarjeta (91-ranking.js), no */new MutationObserver(()=>{if($('ajp').hidden&&!RKG.c)pab_abre(null);else c.scrollTop=0}).observe($('ajp'),{attributes:true,attributeFilter:['hidden']})}
/* ---- camara: 0 cerca, 1 normal, 2 lejos ---- */
function pab_zoom(i){PAB.zo=i;CTRL.zoom=[.64,1,1.5][i];LS('mtlcam',i===1?null:String(i));[...PAB.g.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i))}
{const q=LS('mtlcam');pab_zoom(q==='0'?0:q==='2'?2:1)}
const pab_libre=()=>jug&&!pausa&&!ESC&&!RO.on&&!RIT.on&&!TRB.on&&!CARR.panel&&!MAPA.abierto&&!enGim()&&!BK.on&&!SF.on&&!OG.on&&$('rk2').hidden&&$('pabj').hidden;
/* ---- vista limpia ---- */
function pab_limpia(v){if(v&&!pab_libre())return;if(v&&MI.of)cierraOferta();PAB.li=v;$('esc').classList.toggle('limpia',v);const e=$('pabv');clearTimeout(PAB.tv);e.classList.toggle('v',v);if(v){e.textContent=CTRL.pc?'V para volver':'Toca para volver';PAB.tv=setTimeout(()=>e.classList.remove('v'),2200)}}
{const e=mp_el('div');e.id='pabv';e.setAttribute('role','status');$('esc').append(e);
 /* si sale algo que hay que contestar, vuelve sola */setInterval(()=>{if(PAB.li&&(MI.of||!pab_libre()))pab_limpia(false)},200);
 /* toque corto la quita; arrastrar sigue moviendo la camara */$('esc').addEventListener('pointerdown',q=>{PAB.to=PAB.li&&q.pointerType!=='mouse'?[q.clientX,q.clientY,performance.now()]:null},true);
 $('esc').addEventListener('pointerup',q=>{const t=PAB.to;PAB.to=null;if(t&&PAB.li&&Math.hypot(q.clientX-t[0],q.clientY-t[1])<12&&performance.now()-t[2]<450)pab_limpia(false)},true);
 addEventListener('keydown',q=>{if(q.repeat||q.ctrlKey||q.metaKey||q.altKey||q.target.closest&&q.target.closest('input,textarea'))return;
  if(q.code==='KeyV'){if(PAB.li||pab_libre())pab_limpia(!PAB.li)}
  /* en turno de patrulla o ambulancia C es la sirena; en la avioneta tiene su propia camara */else if(q.code==='KeyC'&&pab_libre()&&!VU.on&&$('sirb').hidden){pab_zoom((PAB.zo+1)%3);aviso('Cámara: '+['cerca','normal','lejos'][PAB.zo],'info')}})}
/* ---- como jugar ---- */
{const e=mp_el('div');e.id='pabj';e.hidden=true;e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-labelledby','pabh');const s=mp_el('section'),h=mp_el('header'),t=mp_el('h2','','Cómo jugar'),x=mp_el('button','','Cerrar'),c=mp_el('div','cu'),d=mp_el('dl','tr');t.id='pabh';x.onclick=()=>pab_cierra();h.append(t,x);c.tabIndex=0;c.setAttribute('role','region');c.setAttribute('aria-label','Controles y trucos');
 for(const q of document.querySelectorAll('.ap>a'))if(!q.hasAttribute('aria-label'))q.setAttribute('aria-label',q.textContent);
 d.append(mp_el('h3','','Trucos'));for(const[a,b]of PAB_T){const q=mp_el('div');q.append(mp_el('dt','',a),mp_el('dd','',b));d.append(q)}c.append(pab_lista(),d);s.append(h,c);e.append(s);$('esc').append(e);e.addEventListener('click',q=>{q.stopPropagation();if(q.target===e)pab_cierra()});
 addEventListener('keydown',q=>{if(e.hidden)return;q.stopImmediatePropagation();if(q.code==='Escape'){q.preventDefault();pab_cierra()}else if(q.code==='Tab'){q.preventDefault();(document.activeElement===x?c:x).focus()}},true);
 /* en la entrada, junto a los botones de apoyo (92-apoya.js); fuera del sitio propio va solo */let f=$('izq').querySelector('.ap');if(!f){f=mp_el('div','ap');$('izq').append(f)}const b=mp_el('button','pabc','Cómo jugar');b.onclick=q=>{q.stopPropagation();pab_como(b)};f.prepend(b)}
function pab_como(de){PAB.de=de;$('ini').inert=$('ajp').inert=true;$('pabj').hidden=false;$('pabj').querySelector('.cu').scrollTop=0;$('pabj').querySelector('button').focus()}
function pab_cierra(){$('pabj').hidden=true;$('ini').inert=$('ajp').inert=false;if(PAB.de)PAB.de.focus({preventScroll:true})}
window.pausaCorta={PAB,pab_abre,pab_zoom,pab_limpia,pab_como,pab_cierra};
