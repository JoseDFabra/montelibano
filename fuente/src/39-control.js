/* ---- controles: computador (mouse y teclado) o celular (toques), detectado y cambiado EN VIVO ---- */
let gira=false; /* pantalla vertical de celular: el juego se dibuja girado 90 grados */
const ES_PC=matchMedia('(hover:hover) and (pointer:fine)').matches;
const CTRL=(()=>{
 const F={},K={},J={x:0,y:0},B={gas:0,fre:0};let pie=true,pc=ES_PC,lock=false,noLock=false,arr=null,adrede=0,suelto=0,accion='Usar',ult='',vivo=false,una=false,tT=0;
 const IC={Subir:'moto','Cartón':'carton',Jugo:'vaso',Hablar:'info',Aceptar:'bien',Usar:'mano',Bajar:'bajar',Golpear:'puno',Correr:'correr',Acelera:'gas',Frenar:'freno',Retroceder:'atras',Saltar:'gas',Pito:'pito'};
 /* las ayudas de teclado se esconden solas a los 12 s; vuelven al cambiar de modo o al salir de la pausa */
 const muestra=()=>{const t=$('teclas');if(!t)return;t.classList.remove('fuera');clearTimeout(tT);tT=setTimeout(()=>t.classList.add('fuera'),12000)};
 const c={zoom:1,/* cerca, normal o lejos: 95-pausa.js. Dentro de un local no cuenta */x:0,y:0,gas:0,freno:0,correr:0,mirarX:0,mirarY:0,get activo(){return vivo},set activo(v){if(v&&!vivo)muestra();vivo=v},get pc(){return pc},rev:false,rn:0,/* detenido o en reversa: el freno pasa a Retroceder (lo pone maneja) */get lock(){return lock},
  on(e,f){(F[e]=F[e]||[]).push(f)},lee(){const x=c.mirarX,y=c.mirarY;c.mirarX=c.mirarY=0;return[x,y]},
  suelta(){suelto=performance.now();if(document.pointerLockElement){adrede=1;document.exitPointerLock()}limpia()},captura(){pideLock()}};
 const emite=(e,...a)=>{if(c.activo||e==='pausa')(F[e]||[]).forEach(f=>f(...a))};
 const junta=()=>{const k=(...a)=>a.some(q=>K[q]&&!(c.solo&&q.startsWith('Arrow')))?1:0,/* c.solo: manejando, las flechas son para mirar (85-mirar.js) */iz=k('KeyA','ArrowLeft'),de=k('KeyD','ArrowRight'),ar=k('KeyW','ArrowUp'),ab=k('KeyS','ArrowDown');
  c.x=cl(de-iz+J.x,-1,1);c.y=cl(ab-ar+J.y,-1,1);c.gas=ar||(!pie&&B.gas)?1:0;c.freno=ab||(!pie&&(k('Space')||B.fre))?1:0;c.correr=k('ShiftLeft','ShiftRight')||(pie&&B.fre)?1:0};
 c.junta=junta;c.K=K;c.solo=false;
 function limpia(){for(const k in K)K[k]=0;J.x=J.y=B.gas=B.fre=0;junta();const p=$('joy');if(p)p.firstElementChild.style.transform='';for(const i of['gas','fre','baj','pit'])$(i)&&$(i).classList.remove('on')}
 function modo(q){if(q!==pc){pc=q;limpia();pinta()}}
 function pinta(){const q=$('esc');q.classList.toggle('pc',pc);q.classList.toggle('tac',!pc);document.querySelectorAll('.tactil').forEach(e=>e.hidden=pc);const t=$('teclas');if(t)t.hidden=!pc;ult='';c.ayudas(pie,accion)}
 c.ayudas=(p,a='Usar')=>{const fr=p?'Correr':c.rev?'Retroceder':'Frenar',s=[p,a,pc,lock,fr,c.moto].join();if(s===ult)return;ult=s;if(!p&&c.rev&&c.rn<3){c.rn++;muestra()}if(p!==pie){pie=p;B.gas=B.fre=0;junta();muestra()}accion=a;
  const pon1=(i,t)=>{const e=$(i);if(!e)return;const q=e.lastElementChild;if(q.textContent!==t){q.textContent=t;e.querySelector('use').setAttribute('href','#i-'+(IC[t]||'mano'))}};pon1('gas',p?'Golpear':'Acelera');pon1('fre',fr);pon1('baj',p?a:'Bajar');pon1('pit',p?'Saltar':'Pito');
  const ya=p&&a!=='Usar';$('baj').classList.toggle('ya',ya);$('baj').classList.toggle('nada',p&&!ya);const x=$('ctx');x.hidden=!(pc&&ya);x.lastElementChild.textContent=a;
  for(const t of[$('teclas')])if(t&&pc){t.textContent='';for(const[k,v]of p?[['W A S D','Caminar'],['Shift','Correr'],['Espacio','Saltar'],['Clic','Golpear'],['E',a],['M','Mapa'],['C','Cámara'],['V','Vista limpia'],['Esc','Pausa']]:[['W','Acelera'],['S',fr],['A D','Girar'],['← →','Mirar'],['↓',c.moto?'Picarla':'Atrás'],['E','Bajar'],['H','Pito'],['C','Cámara']]){const e=document.createElement('span'),b=document.createElement('kbd');b.textContent=k;e.append(b,v);t.append(e)}}};
 const lienzo=()=>$('c');
 function pideLock(){const e=lienzo();if(noLock||lock||!pc||!e.requestPointerLock)return;try{const r=e.requestPointerLock();if(r&&r.catch)r.catch(niega)}catch(_){niega()}}
 /* un rechazo pasajero (sin gesto, o justo despues de Esc) no apaga la captura para siempre */
 const niega=()=>{const u=navigator.userActivation;if(!una&&(!u||u.isActive))noLock=true};
 c.inicia=()=>{
  addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;modo(true);if(!c.activo){if(e.code==='Escape'||e.code==='KeyP')emite('pausa');return}const k=e.code;if(k.startsWith('Arrow')||k==='Space')e.preventDefault();if(K[k])return;K[k]=1;junta();
   if(k==='Space'&&pie)emite('saltar');else if(k==='KeyE'||k==='Enter')emite('usar');else if(k==='KeyH')emite('pito');else if(k==='KeyF')emite('golpear');else if(k==='Escape'||k==='KeyP'){suelto=performance.now();c.suelta();emite('pausa')}});
  addEventListener('keyup',e=>{K[e.code]=0;junta()});addEventListener('blur',limpia);addEventListener('contextmenu',e=>e.preventDefault());
  addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')modo(true);else if(e.pointerType==='touch')modo(false)},true);
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&(Math.abs(e.movementX)+Math.abs(e.movementY)>3))modo(true)},true);
  document.addEventListener('pointerlockchange',()=>{const antes=lock;lock=document.pointerLockElement===lienzo();if(lock)una=true;ult='';c.ayudas(pie,accion);const ad=adrede;if(!lock)adrede=0;/* si lo solto el juego no es una pausa, aunque el equipo se demore */if(antes&&!lock&&!ad&&c.activo&&performance.now()-suelto>300&&document.hasFocus()&&!document.hidden){limpia();emite('pausa')}});
  document.addEventListener('pointerlockerror',niega);
  document.addEventListener('mousemove',e=>{if(lock&&c.activo){c.mirarX+=cl(e.movementX,-120,120)*.0026;c.mirarY+=cl(e.movementY,-120,120)*.0022}});
  /* camara: dedo, o mouse sin captura */
  let sueltaJoy=null;const L=lienzo(),loc=e=>gira?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];
  L.addEventListener('pointerdown',e=>{if(!c.activo)return;if(e.pointerType==='mouse'){if(e.button)return;if(lock){emite('golpear');return}pideLock()}/* manda el ultimo dedo: si el juego se perdio cuando se levanto el anterior (pantalla completa, un cuadro encima, un aviso del celular), no se queda esperandolo */const[x,y]=loc(e);arr={id:e.pointerId,x,y,m:0,raton:e.pointerType==='mouse'};try{L.setPointerCapture(e.pointerId)}catch(_){}});
  L.addEventListener('pointermove',e=>{if(!arr||e.pointerId!==arr.id||lock)return;const[x,y]=loc(e),dx=x-arr.x,dy=y-arr.y;arr.x=x;arr.y=y;arr.m+=Math.abs(dx)+Math.abs(dy);if(c.activo){c.mirarX+=dx*.0065;c.mirarY+=dy*.005}});
  const fin=e=>{if(!arr||e.pointerId!==arr.id)return;const q=arr;arr=null;if(q.raton&&noLock&&q.m<6&&e.type==='pointerup')emite('golpear')};L.addEventListener('pointerup',fin);L.addEventListener('pointercancel',fin);
  /* sin ningun dedo en la pantalla no puede quedar nada agarrado */
  const nada=e=>{if(e.touches&&e.touches.length)return;if(arr&&!arr.raton)arr=null;if(sueltaJoy)sueltaJoy()};for(const k of['touchend','touchcancel'])addEventListener(k,nada,{capture:true,passive:true});
  for(const k of['fullscreenchange','webkitfullscreenchange','orientationchange','visibilitychange'])document.addEventListener(k,()=>{if(arr&&!arr.raton)arr=null;if(sueltaJoy)sueltaJoy()});
  /* a pie, deslizar empezando encima de un boton de la derecha tambien gira la camara */
  for(const i of['gas','fre','baj','pit']){const q=$(i);let d=null;q.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){const[x,y]=loc(e);d={id:e.pointerId,x,y,m:0}}});q.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const[x,y]=loc(e),dx=x-d.x,dy=y-d.y;d.x=x;d.y=y;d.m+=Math.abs(dx)+Math.abs(dy);if(d.m>16&&pie&&c.activo){c.mirarX+=dx*.0065;c.mirarY+=dy*.005}})}
  /* joystick */
  const j=$('joy'),pal=j.firstElementChild;let id=null;const mv=e=>{const r=j.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/46,y=(e.clientY-r.top-r.height/2)/46;if(gira)[x,y]=[y,-x];const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}if(l<.14)x=y=0;J.x=x;J.y=y;pal.style.transform=`translate(${x*40}px,${y*40}px)`;junta()};
  j.addEventListener('pointerdown',e=>{e.preventDefault();id=e.pointerId;try{j.setPointerCapture(id)}catch(_){}mv(e)});j.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});const f2=e=>{if(e.pointerId!==id)return;id=null;J.x=J.y=0;pal.style.transform='';junta()};sueltaJoy=()=>{if(id!==null)f2({pointerId:id})};j.addEventListener('pointerup',f2);j.addEventListener('pointercancel',f2);
  for(const i of['gas','fre','baj','pit']){const q=$(i),off=()=>{q.classList.remove('on');if(i==='gas'||i==='fre'){B[i]=0;junta()}};q.addEventListener('pointerdown',e=>{e.preventDefault();try{q.setPointerCapture(e.pointerId)}catch(_){}q.classList.add('on');if(i==='baj')emite('usar');else if(i==='pit')emite(pie?'saltar':'pito');else if(i==='gas'&&pie)emite('golpear');else{B[i]=1;junta()}});q.addEventListener('pointerup',off);q.addEventListener('pointercancel',off)}
  pinta()};
 return c})();
CTRL.on('saltar',()=>salta());
const ayudas=(pie,accion)=>CTRL.ayudas(pie,accion);
/* gira #esc si hace falta y devuelve [ancho,alto] utiles. Llamar en resize */
function giraPantalla(){let w=innerWidth,h=innerHeight;const e=$('esc');gira=h>w&&(w<700||matchMedia('(pointer:coarse)').matches);e.classList.toggle('gira',gira);if(gira){[w,h]=[h,w];e.style.cssText=`width:${w}px;height:${h}px;transform:translateX(${h}px) rotate(90deg)`}else e.style.cssText='';return[w,h]}
