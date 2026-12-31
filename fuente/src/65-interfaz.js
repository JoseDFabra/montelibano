/* ---- interfaz: globos de dialogo, avisos, golpe, plata animada, calor, velocidad ----
 globo(id,texto,quien,x,y,z)  y = altura de la cabeza en el mundo. Repetir id+texto solo lo mueve.
   Tambien globo(id,texto,quien,objeto3D[,alto=1.95]): sigue solo al personaje.
   quien: 'h','m' (gente), 'yo' (amarillo), 'pol' (verde) o un nombre que se muestra encima.
 mueveGlobos(dt)  una vez por cuadro. Si nadie lo llama, la interfaz lo hace sola.
 aviso(texto,'bien'|'mal'|'info')   sacude(f)  f de 0 a 1, o el golpe en m/s */
const UI=(()=>{
 const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,V=new T.Vector3(),GL=new Map(),DUR=2.6;let ext=-1e9;
 const nodo=(c,t)=>{const e=document.createElement('div');e.className=c;if(t)e.textContent=t;return e},ico=n=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS('http://www.w3.org/2000/svg','use');s.setAttribute('class','ic');s.setAttribute('aria-hidden','true');u.setAttribute('href','#i-'+n);s.append(u);return s};
 const quita=id=>{const g=GL.get(id);if(g){g.e.remove();GL.delete(id)}};
 function globo(id,t,q,x,y,z){t=String(t||'').trim();if(!t)return quita(id);if(t.length>70)t=t.slice(0,68).trimEnd()+'…';
  const o=x&&x.isObject3D?x:null,alto=o?(y||1.95):0;let g=GL.get(id);
  if(!g||g.t!==t){quita(id);while(GL.size>=4)quita(GL.keys().next().value);
   const e=nodo('globo'+(q==='yo'?' yo':q==='pol'?' pol':''));if(q&&!['h','m','yo','pol'].includes(q)){const b=document.createElement('b');b.textContent=q;e.append(b)}e.append(t);$('globos').append(e);g={e,t,v:0,w:e.offsetWidth,h:e.offsetHeight};GL.set(id,g)}
  g.o=o;g.alto=alto;if(!o){g.x=x;g.y=y;g.z=z}}
 function mueve(dt){if(!GL.size)return;const W=$('esc').clientWidth,H=$('esc').clientHeight,L=[];
  for(const[id,g]of GL){g.v+=dt;if(g.v>DUR||g.o&&!g.o.parent){quita(id);continue}
   if(g.o){g.o.getWorldPosition(V);V.y+=g.alto}else V.set(g.x,g.y,g.z);
   const d=V.distanceTo(cam.position);V.project(cam);if(V.z>1||V.z<-1||Math.abs(V.x)>1.08||Math.abs(V.y)>1.25||d>55||g.o&&!g.o.visible){g.e.style.opacity=0;continue}
   const s=cl(1.12-d/60,.72,1),w=g.w*s/2,px=(V.x+1)/2*W,X=cl(px,w+8,W-w-8),Y=cl((1-V.y)/2*H-12*s,g.h*s+(H>600?8:112),H-8);L.push({g,d,s,w,h:g.h*s,X,Y,c:cl((px-X)/s,-g.w/2+20,g.w/2-20)})}
  L.sort((a,b)=>a.d-b.d);/* el mas cercano manda; los otros suben para no taparse */
  L.forEach((a,i)=>{for(let k=0;k<i;k++){const b=L[k];if(Math.abs(a.X-b.X)<a.w+b.w+4&&a.Y>b.Y-b.h-10&&a.Y-a.h<b.Y+10)a.Y=b.Y-b.h-11}
   const v=a.g.v,sale=cl((DUR-v)/.25,0,1),en=quieto?1:v<.16?.6+v/.16*.48:v<.26?1.08-(v-.16)*.8:1,e=a.g.e;e.style.opacity=a.Y-a.h<(H>600?-6:62)?0:Math.min(sale,cl(v/.08,0,1));e.style.transform=`translate(${a.X}px,${a.Y}px) scale(${a.s*en}) translate(-50%,-100%)`;e.style.transformOrigin='0 0';e.style.zIndex=9-i;e.style.setProperty('--cola',a.c+'px')})}
 function aviso(t,tipo='info'){const c=$('avisos');for(const e of c.children)if(e.lastChild.textContent===t)e.remove();while(c.children.length>($('esc').clientHeight<440?0:1))c.firstChild.remove();const e=nodo(tipo);e.append(ico(tipo==='bien'?'bien':tipo==='mal'?'mal':'info'),nodo2(t));c.append(e);setTimeout(()=>e.remove(),2300)}
 const nodo2=t=>{const s=document.createElement('span');s.textContent=t;return s};
 let tS=-1e9;function sacude(f=.5){const k=cl(f>1?f/20:f,0,1),n=performance.now();if(!k||n-tS<220)return;tS=n;try{navigator.vibrate&&navigator.vibrate(k>.6?[60,40,90]:25+k*70|0)}catch(_){}
  const e=$('rojo');if(e.animate)e.animate([{opacity:quieto?.25:.3+k*.45},{opacity:0}],{duration:quieto?350:300+k*300,easing:'ease-out'})}
 /* plata: el juego escribe #plata; aqui se cuenta hasta el nuevo valor y se muestra cuanto fue */
 let pV=null,pA=0,pT=0;const pl=$('plata'),pv=$('platav');
 const plata=()=>{const n=+pl.textContent.replace(/\D/g,'')||0;if(pV===null||n===pV){pV=n;pA=n;pv.textContent=cop(n);return}const d=n-pV;pV=n;pv.classList.remove('gana','pierde');void pv.offsetWidth;pv.classList.add(d>0?'gana':'pierde');clearTimeout(pT);pT=setTimeout(()=>pv.classList.remove('gana','pierde'),700);const s=nodo('suma'+(d<0?' menos':''),(d>0?'+':'−')+cop(Math.abs(d)));$('caja').append(s);setTimeout(()=>s.remove(),1500)};
 new MutationObserver(()=>{if(jug)plata()}).observe(pl,{childList:true,characterData:true,subtree:true});
 let n=0,u=performance.now(),ec='';const arco=$('velw').querySelector('.v'),et=$('calt');
 function ciclo(t){requestAnimationFrame(ciclo);const dt=cl((t-u)/1000,0,.05);u=t;if(performance.now()-ext>250&&!pausa)mueve(dt);if(!jug)return;
  if(pA!==pV&&pV!==null){const d=pV-pA;pA=quieto||Math.abs(d)<60?pV:Math.round(pA+d*Math.min(1,dt*7));pv.textContent=cop(pA)}
  if(n++%4)return;$('velw').hidden=J.pie;if(!J.pie)arco.style.strokeDashoffset=100-cl(Math.abs(J.v)/26,0,1)*100;
  const c=calor<.35?'Fresco':calor<.7?'Hace calor':calor<1?'Te asas':'Toma jugo';if(c!==ec){ec=c;et.textContent=c;$('calor').classList.toggle('arde',calor>=.7)}
  $('reloj').classList.toggle('poco',!!act&&!!act.m.tope&&act.t>act.m.tope)}
 requestAnimationFrame(ciclo);
 /* pausa: foco adentro, marcador inerte */
 new MutationObserver(()=>{const a=!$('ajp').hidden;$('hud').inert=a;if(a){$('teclas2').hidden=!CTRL.pc;$('vol').focus({preventScroll:true})}}).observe($('ajp'),{attributes:true,attributeFilter:['hidden']});
 /* volumen de voces: se lee en $('volv').value (0 a 1) */
 const vv=$('volv'),pi=()=>{vv.style.setProperty('--n',vv.value);$('volvt').textContent=Math.round(vv.value*100)+'%'};{const q=LS('mtlvv');if(q!==null&&q!==undefined&&q!==''&&isFinite(q))vv.value=q}pi();vv.addEventListener('input',()=>{pi();LS('mtlvv',vv.value)});
 /* girado, el control nativo no sigue el dedo: se arrastra a mano */
 let vd=null;const va=e=>{const r=vv.getBoundingClientRect(),q=Math.round(cl((e.clientY-r.top-16)/(r.height-32),0,1)*20)/20;if(q!==+vv.value){vv.value=q;vv.dispatchEvent(new Event('input'))}};
 vv.addEventListener('touchstart',e=>{if(gira)e.preventDefault()},{passive:false});vv.addEventListener('pointerdown',e=>{if(!gira)return;e.preventDefault();vd=e.pointerId;try{vv.setPointerCapture(vd)}catch(_){}va(e)});vv.addEventListener('pointermove',e=>{if(gira&&e.pointerId===vd)va(e)});for(const k of['pointerup','pointercancel'])vv.addEventListener(k,()=>{vd=null});
 /* si se eligio personaje mientras cargaba, el sonido puede quedar dormido hasta el siguiente toque */
 addEventListener('pointerdown',()=>{try{if(A&&A.state==='suspended'&&!document.hidden)A.resume()}catch(_){}},true);
 if(G.m||G.plata)$('sgi').textContent=`${mi_hechas()} de ${MIS.length} favores, llevas `+cop(G.plata);
 return{globo,mueve:dt=>{ext=performance.now();mueve(dt)},aviso,sacude}})();
function globo(id,texto,quien,x,y,z){UI.globo(id,texto,quien,x,y,z)}
function mueveGlobos(dt){UI.mueve(dt)}
function aviso(texto,tipo){UI.aviso(texto,tipo)}
function sacude(f){UI.sacude(f)}
