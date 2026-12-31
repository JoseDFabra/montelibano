/* ---- hablar cara a cara (cf_) y la primera persona del juego: Don Rafa y los cartones ----
 cara_habla({persona,n,lineas,op:[{t,ok}]})  camara a la altura de los ojos, la persona de medio cuerpo y botones grandes. El pueblo sigue andando.
  persona: un gePersona o {m:gePersona,x,z,y,a} (los de MI.g sirven tal cual). n: nombre. pay: cifra que sale al lado del nombre. mu:1 = voz de mujer.
  lineas: textos o {t, q:'pregunta en negrita', sen:[x,z] lo que señala, da:'carton'|'plata' lo que entrega, cb:()=>{} cuando la entrega llega a la mano, voz:'clave de AUD'}. Se pasa de una a otra con un toque; con la ultima salen las respuestas.
  op: hasta 4 {t, ok:()=>{} al cerrar, di:linea que contesta y se cierra sola, sig:()=>{} sigue conversando sin cerrar (puede llamar cara_habla otra vez)}. La ULTIMA es la de Escape. PC: 1 2 3 4 o clic.
  Devuelve false si no se puede ahora. cf_cierra() la cierra desde afuera. Las frases sin voz van en CF_FR. Si AUD trae 'h|texto' o 'm|texto' exacto, suena sola.
  Con ESC.cf andando nada mas ofrece ni golpea. La camara vuelve suave (CF.b). */
const CF_FR=[['h','¡Ey, mi llave! Ven acá un momentico'],['h','Ponles un cartón a esas motos que están al sol. Son $1.500 por moto: $6.000 por las cuatro'],['h','¡Eso es! $6.000 por las cuatro. Toma los cartones y vuelve por tu plata'],['h','Bueno, mi hermano, aquí estoy si te animas'],['h','Otra vez están esas motos al sol. Lo mismo: $1.500 por moto, $6.000 por las cuatro'],['m','Bueno, mi amor, aquí estoy si te animas']].map(([q,t])=>({q,n:q==='h'?'Don Rafa':'Doña Carmen y las demás',t}));/* para el agente de voces: clave en AUD = q+'|'+t */
const CF={pri:0,t:0,f:0,qui:0,b:null,car:null,U:null,post:null},cf_on=()=>!!(ESC&&ESC.cf);
{const s=document.createElement('style');s.textContent=`
#cf{position:absolute;inset:0;z-index:6;touch-action:none;display:flex;align-items:flex-end;justify-content:center;padding:0 max(16px,var(--sr)) max(16px,var(--sb)) max(16px,var(--sl))}#cf[hidden]{display:none}
#cf section{width:min(780px,100%);background:var(--crema);border-radius:14px;box-shadow:0 0 0 3px var(--ink),0 0 0 6px var(--sol);padding:12px 18px 16px;animation:entra .2s}
#cf header{display:flex;justify-content:space-between;align-items:baseline;gap:12px}#cf h3{margin:0;font:400 21px/1.1 var(--letra);color:var(--rojo)}#cf header b{font:400 18px/1 var(--num);white-space:nowrap}
#cf p{margin:5px 0 0;font-size:20px;line-height:1.3;font-weight:500;text-wrap:pretty}#cf p b{font-weight:700}
#cf .r{display:flex;gap:11px;margin-top:12px}#cf .r button{flex:1 1 0;min-height:56px;border-radius:10px;padding:6px 10px;font-size:18px;line-height:1.15;background:#fff;box-shadow:0 0 0 2.5px var(--ink);display:flex;align-items:center;justify-content:center;gap:9px}#cf .r button:first-child{background:var(--sol)}#cf .r button:active{transform:translateY(3px)}#cf .r button:hover{background:#ffe08a}#cf .r button:focus-visible{outline:4px solid var(--rojo);outline-offset:2px;box-shadow:0 0 0 2.5px var(--ink)}
#cf kbd{font-size:13px;padding:0 7px;flex:none}.tac #cf kbd{display:none}
.tac #cf section{width:min(700px,100%);padding:8px 14px 12px}.tac #cf h3{font-size:18px}.tac #cf p{font-size:16.5px;line-height:1.25;margin-top:3px}.tac #cf .r{margin-top:9px}.tac #cf .r button{min-height:52px;font-size:16px}
#cfs{position:absolute;left:0;right:0;top:5%;text-align:center;font:400 clamp(34px,6cqw,60px)/1 var(--num);color:var(--sol);-webkit-text-stroke:.2em var(--ink);paint-order:stroke fill;pointer-events:none;animation:cfs 2s forwards}#cfs:empty{display:none}
@keyframes cfs{0%{transform:translateY(30px) scale(.6);opacity:0}15%{transform:scale(1.12);opacity:1}25%,75%{transform:none;opacity:1}to{transform:translateY(-34px);opacity:0}}
.cf #top>:not(#right),.cf #right>:not(#caja),.cf #caja>#aj{opacity:0!important;pointer-events:none!important}.cf #hud>:not(#top),.cf #aj,.cf #calle,.cf .ctl,.cf #velw,.cf #msg,.cf #avisos,.cf #sub,.cf #globos,.cf #of{visibility:hidden!important;pointer-events:none!important}
@media(prefers-reduced-motion:reduce){#cf section{animation:none}}`;document.head.append(s);
 const e=document.createElement('div');e.id='cf';e.hidden=true;e.setAttribute('role','dialog');e.setAttribute('aria-labelledby','cfn');e.innerHTML='<div id="cfs" aria-hidden="true"></div><section><header><h3 id="cfn"></h3><b></b></header><p aria-live="polite"><span></span> <b></b></p><div class="r"></div></section>';$('esc').append(e);
 CF.U={e,n:e.querySelector('h3'),p:e.querySelector('header b'),t:e.querySelector('p span'),q:e.querySelector('p b'),r:e.querySelector('.r'),s:e.querySelector('#cfs')};
 for(const k of['pointerdown','pointerup','click'])e.addEventListener(k,q=>{q.stopPropagation();if(k==='pointerdown'&&!q.target.closest('button'))cf_toca()});
 addEventListener('keydown',q=>{if(!cf_on()||pausa||q.ctrlKey||q.metaKey||q.altKey)return;const k=q.code,E=ESC;q.stopImmediatePropagation();if(k==='Tab')return;const bt=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#cf .r button');if((k==='Enter'||k==='Space')&&bt&&!q.repeat)return;q.preventDefault();if(q.repeat)return;
  const i=/^(Digit|Numpad)[1-4]$/.test(k)?+k.slice(-1)-1:k==='Escape'?E.op.length-1:-1;if(i>=0&&E.f==='op')cf_escoge(i);else cf_toca()},true);
 document.addEventListener('pointerlockchange',()=>{if(cf_on()&&document.pointerLockElement)document.exitPointerLock()})}
/* ---- parpados y boca: la malla de gente no los mueve, se le ponen encima mientras habla ---- */
function cf_cara(m){if(m._cf||!m.aspecto)return m._cf;const a=m.aspecto,H=m.cabeza,hoja=(A,B,d,c)=>{const P=[],n=A.length;for(const L of[A,B])for(const[x,y]of L){const p=ge_cara(x,y,d);P.push(p[0],p[1]-1.475,p[2]+.004)}const I=[];for(let i=0;i<n-1;i++)I.push(i,n+i,i+1,i+1,n+i,n+i+1);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const q=new T.Mesh(g,new T.MeshLambertMaterial({color:c,side:T.DoubleSide}));q.userData.cmNo=1;q.visible=false;H.add(q);return q};
 const oj=s=>hoja([[.0145,.001],[.024,.0095],[.035,.0098],[.0465,.002]].map(([x,y])=>[x*s,y]),[[.0165,-.006],[.025,-.0105],[.035,-.0108],[.0455,-.005]].map(([x,y])=>[x*s,y]),.0056,ge_mez(a.piel,'#2a140c',.16));
 const N=9,arr=[],aba=[];for(let i=0;i<N;i++){const u=i/(N-1)*2-1,k=Math.sqrt(1-u*u*.98);arr.push([u*.019,-.0715+.0035*k]);aba.push([u*.019,-.0735-.0125*k])}
 return m._cf={o:[oj(1),oj(-1)],b:hoja(arr,aba,.0048,'#3a100e'),y0:0,p:1+Math.random()*2}}
function cf_gesto(m,t,habla){const c=cf_cara(m);if(!c)return;const f=t%c.p;if(f<.13&&t>.3||(t%(c.p*3))<.36&&(t%(c.p*3))>.24)c.o.forEach(o=>o.visible=true);else c.o.forEach(o=>o.visible=false);const k=habla?Math.max(0,Math.sin(t*17)*.6+Math.sin(t*26+1)*.5):0,b=c.b,y=-.0725+1.592-1.475;b.visible=k>.12;b.scale.y=cl(k,.15,1);b.position.y=y*(1-b.scale.y)}
const cf_seca=m=>{if(m._cf)for(const o of[...m._cf.o,m._cf.b])o.visible=false};
/* ---- los cartones: tres laminas que van bajo el brazo ---- */
function cf_cartones(){if(!CF.car){const g=CF.car=new T.Group();for(let i=0;i<4;i++){const c=geCarton();c.position.y=(i-1.5)*.03;c.rotation.y=(i%2?-1:1)*.05;g.add(c)}g.scale.setScalar(.62)}return CF.car}
const cf_cuantos=n=>cf_cartones().children.forEach((c,i)=>c.visible=i<n);
/* bajo el brazo izquierdo de m, con la mano por debajo. w = peso */
function cf_brazo(m,w=1){const g=cf_cartones();if(g.parent!==m.cuerpo)m.cuerpo.add(g);g.position.set(.3,.99,.05);g.rotation.set(0,0,PI/2-.08);m.manos(null,[.335,.84,.1],w,0)}
/* ---- abrir ---- */
/* suena solo si esa frase exacta ya tiene voz */
const cf_voz=(q,t,m)=>{const a=AUD[q+'|'+t];if(a&&!mudo){TURNO.cola.length=0;habTurno(a,{de:m})}};
const cf_li=l=>typeof l==='string'?{t:l}:l;
function cara_habla(o){const p=o.persona,m=p.m||p;let E=ESC;
 if(E&&E.cf&&E.m===m){Object.assign(E,{o,L:o.lineas.map(cf_li),op:o.op,i:0});cf_pinta();return true}
 if(!jug||pausa||ESC||!J.pie||J.cae||RO.on||GIM.on)return false;
 const x=p.x===undefined?m.position.x:p.x,z=p.z===undefined?m.position.z:p.z,y=p.y===undefined?m.position.y:p.y,es=m.scale.x*(m.aspecto?m.aspecto.esc*(m.aspecto.nino?1.05:1):1);
 let dx=J.x-x,dz=J.z-z,d=Math.hypot(dx,dz);if(d<.05){dx=Math.sin(J.a+PI);dz=Math.cos(J.a+PI);d=1}dx/=d;dz/=d;const D=cl(d,1.02,1.28);J.v=0;golpeT=0;
 E=ESC={cf:1,t:0,c:m,m,p,o,L:o.lineas.map(cf_li),op:o.op,i:0,x,z,y,es,dx,dz,D,j0:[J.x,J.z],j1:[x+dx*D,z+dz*D],a:Math.atan2(dx,dz),a0:m.rotation.y,fov:cam.fov,p0:cam.position.clone(),q0:cam.quaternion.clone(),l:1,te:-1,sen:0};
 /* el lado y la distancia con menos estorbos */const est=l=>{let n=0;const W=cf_punto(E,l);for(const k of[.25,.5,.75,1]){const X=E.j1[0]+(W[0]-E.j1[0])*k,Z=E.j1[1]+(W[2]-E.j1[1])*k;if(cerca(X,Z).some(b=>dentro(b,X,Z,.16)))n++;if(MI.g.some(g=>g.m!==m&&Math.hypot(g.x-X,g.z-Z)<.5))n++}return n};const a=est(1),b=est(-1);E.l=b<a?-1:1;E.cor=Math.min(a,b)>0?.62:1;
 if(typeof cm_aclara==='function')cm_aclara(1);TURNO.cola.length=0;if(MI.of)mi_tapa();$('esc').classList.add('cf');CTRL.suelta();CTRL.activo=false;CF.U.e.hidden=false;for(const g of MI.g)g.s.visible=false;cf_pinta();return true}
/* camara: detras del hombro del jugador, del lado l */
function cf_punto(E,l,k=1){const b=.5*k,s=.54;return[E.j1[0]+E.dx*b+E.dz*l*s,((Math.abs(J.y-E.y)<1.6?J.y:piso(...E.j1))+1.52)*.45+(E.y+1.53*E.es)*.55,E.j1[1]+E.dz*b-E.dx*l*s]}
/* ---- el letrero ---- */
function cf_dice(l,botones){const E=ESC,U=CF.U;E.li=l;E.tl=0;E.ha=l.mudo?0:Math.min(6,.5+l.t.length*.055);E.te=l.da?0:-1;E.cbd=0;E.sen=l.sen||null;U.n.textContent=E.o.n||'';U.p.textContent=E.o.pay?'+'+cop(E.o.pay):'';U.t.textContent=l.t+(l.q&&!/[.!?…]$/.test(l.t)?'.':'');U.q.textContent=l.q||'';U.r.textContent='';U.ms=performance.now();
 botones.forEach((o,i)=>{const b=document.createElement('button'),s=document.createElement('span'),k=document.createElement('kbd');b.type='button';k.textContent=i+1;s.textContent=o.t;b.append(k,s);b.onclick=()=>{b.blur();cf_escoge(i)};U.r.append(b)});U.r.hidden=!botones.length;
 const v=AUD[l.voz||((E.o.mu?'m|':'h|')+l.t)]||vz_a(l.t,E.o.mu?'m':'h')||vz_of(l.t,E.o.mu?'m':'h'),w=l.q&&AUD[(E.o.mu?'m|':'h|')+l.q];if(!mudo&&(v||w)){TURNO.cola.length=0;if(v)habTurno(v,{de:E.m});if(w)habTurno(w,{de:E.m})}}
function cf_pinta(){const E=ESC,u=E.i>=E.L.length-1;E.f=u?'op':'li';E.sa=null;cf_dice(E.L[E.i],u?E.op:[{t:'Sigue'}])}
function cf_toca(){const E=ESC;if(!cf_on()||performance.now()-CF.U.ms<300)return;if(E.f==='li'){E.i++;cf_pinta()}else if(E.f==='sa')cf_cierra()}
function cf_escoge(i){const E=ESC,q=E&&E.op[i];if(!cf_on()||performance.now()-CF.U.ms<250)return;if(E.f==='li')return cf_toca();if(E.f!=='op'||!q)return;bip(i===E.op.length-1&&E.op.length>1?330:620,.09);cf_llega();if(q.sig)return q.sig();E.sa=q;if(q.di){E.f='sa';cf_dice(cf_li(q.di),[])}else cf_cierra()}
/* lo entregado cuenta aunque se salte la animacion */
function cf_llega(){const E=ESC,l=E&&E.li;if(!l||!l.da||E.cbd)return;E.cbd=1;if(l.cb)l.cb()}
function cf_cierra(){const E=ESC;if(!cf_on())return;cf_llega();ESC=null;const bi=CUAD&&CUAD.bi;if(bi&&bi.parent)bi.parent.remove(bi);cf_seca(E.m);if(CF.car&&CF.car.parent)CF.car.parent.remove(CF.car);CF.U.e.hidden=true;CF.U.s.textContent='';$('esc').classList.remove('cf');
 J.x=E.j1[0];J.z=E.j1[1];J.y=pisoPie(J.x,J.z,J.y+.2);J.a=ca=Math.atan2(-E.dx,-E.dz);cp=.2;J.v=0;if(E.p.a!==undefined)E.p.a=E.a;CF.b={r:reloj,p:cam.position.clone(),q:cam.quaternion.clone(),f:cam.fov,F:E.fov};cam.fov=E.fov;cam.updateProjectionMatrix();
 CTRL.activo=!pausa;if(CTRL.pc&&!pausa)CTRL.captura();vista();if(E.sa&&E.sa.ok)E.sa.ok()}
/* ---- cada cuadro de la conversacion ---- */
const cf_v=new T.Vector3(),cf_M=new T.Matrix4(),cf_q=new T.Quaternion(),cf_u=new T.Vector3(0,1,0);
function cf_escena(dt){const E=ESC,m=E.m,l=E.li;E.t+=dt;E.tl+=dt;if(E.te>=0)E.te+=dt;trafico(dt);gente(dt);pasoVida(dt);if(CTRL.activo)CTRL.activo=false;
 const k=ss(E.t/.45),t=reloj;J.v=0;J.x=E.j0[0]+(E.j1[0]-E.j0[0])*k;J.z=E.j0[1]+(E.j1[1]-E.j0[1])*k;J.y=pisoPie(J.x,J.z,J.y+.2);J.a+=angd(Math.atan2(-E.dx,-E.dz),J.a)*Math.min(1,dt*9);
 /* la persona */m.visible=true;m.quieta=false;m.position.set(E.x,E.y,E.z);E.a0+=angd(E.a,E.a0)*Math.min(1,dt*7);m.rotation.y=E.a0;m.quieto(t);const habla=E.tl<E.ha,car=E.o.cartones&&!(E.te>=0&&l.da==='carton');if(car)cf_brazo(m);
 const H=m.cabeza;let hy=.09*E.l+.03*Math.sin(t*.9),hx=.02+(habla?.045*Math.sin(t*5.2):0),se=0;
 if(E.sen){se=ss((E.tl-.35)/.4)*(1-ss((E.tl-3.1)/.5));const X=E.sen[0]-E.x,Z=E.sen[1]-E.z,r=angd(Math.atan2(X,Z),E.a);if(se>0){const s=r>0&&!car?1:-1,h=cl(r,-1.9,1.9),P=[s*.2+Math.sin(h)*.44,1.33+.015*Math.sin(t*7),Math.cos(h)*.44+.03];m.manos(s<0?P:null,s>0?P:null,se,0);hy+=(cl(r,-.95,.95)-hy)*se*(Math.sin((E.tl-.7)*2.4)>-.1?.1:1)}}
 if(habla&&se<.5&&E.te<0){const w=(1-se*2)*ss(E.tl/.3)*ss((E.ha-E.tl)/.4),u=Math.sin(t*3.1),v=Math.sin(t*4.7+1);m.manos([-.25-.07*u,1.12+.07*v,.27+.04*u],car?null:[.25+.06*v,1.1+.06*u,.26],w,0)}
 E.yo=0;if(E.te>=0)cf_entrega(E,l,m);H.rotation.y=hy;H.rotation.x=hx;H.rotation.z=.03*Math.sin(t*1.3);cf_gesto(m,E.t,habla);
 /* la camara */const kc=ss(E.t/.7),C=cf_punto(E,E.l,E.cor);C[1]+=.006*Math.sin(t*1.1);const ba=!CTRL.pc,F=ba?45:40;cf_v.set(E.x+E.dz*E.l*.1,E.y+(ba?1.2:1.3)*E.es,E.z-E.dx*E.l*.1);cam.position.set(...C);cf_M.lookAt(cam.position,cf_v,cf_u);cf_q.setFromRotationMatrix(cf_M);
 cam.position.lerpVectors(E.p0,cf_v.set(...C),kc);cam.quaternion.copy(E.q0).slerp(cf_q,kc);cam.fov=E.fov+(F-E.fov)*kc;cam.updateProjectionMatrix();
 if(E.f==='sa'&&E.tl>Math.max(2.6,1.2+l.t.length*.045))cf_cierra()}
/* pasa algo de mano a mano: 0-.6 lo estira, 1.05 cambia de dueño, 1.9 guardado */
function cf_entrega(E,l,m){const t=E.te,a=ss(t/.6),b=ss((t-1.05)/.6),c=1-ss((t-1.15)/.4);if(t>1.05)cf_llega();
 if(l.da==='carton'){const g=cf_cartones();if(t<1.05){if(g.parent!==m.cuerpo)m.cuerpo.add(g);g.position.set(.3*(1-a),.99+.3*a,.05+.42*a);g.rotation.set(0,PI/2*a,(PI/2-.08)*(1-a));m.manos([-.17,1.25,.1+.27*a],[.335-.165*a,.84+.41*a,.1+.27*a],1,.08*a)}else if(c>0)m.manos([-.17,1.25,.37],[.17,1.25,.37],c,0);
  E.yo=()=>{const w=ss((t-.45)/.45);if(t<1.05){yo.manos([-.18,1.23,.42],[.18,1.23,.42],w,.1);return}if(g.parent!==yo.cuerpo)yo.cuerpo.add(g);g.position.set(.3*b,1.29-.3*b,.62-.57*b);g.rotation.set(0,PI/2*(1-b),(PI/2-.08)*b);yo.manos(b<1?[-.18,1.23,.42]:null,[.18+.155*b,1.23-.39*b,.42-.32*b],1,.1*(1-b))}}
 else if(l.da==='plata'){const bi=utileria().bi;bi.visible=t>.12&&t<2.15;if(t<1.05){if(bi.parent!==m.cuerpo)m.cuerpo.add(bi);bi.position.set(-.05,1.34,.26+.27*a);bi.rotation.set(-.15,PI/2,0);m.manos([-.06,1.32,.15+.26*a],null,ss(t/.35),.08)}else if(c>0)m.manos([-.06,1.32,.41],null,c,0);
  E.yo=()=>{const w=ss((t-.45)/.45)*(1-ss((t-2.2)/.4));if(w>0)yo.manos([-.05-.05*b,1.3,.42-.14*b],b>0?[.1,1.24,.27]:null,w,.25*b);if(t>=1.05){if(bi.parent!==yo.cuerpo)yo.cuerpo.add(bi);bi.position.set(-.05+.04*b,1.33,.54-.15*b);bi.rotation.set(-.15-.5*b,PI/2*(1-b)+.3*b,0)}}}}
{const f=pasoEscena;pasoEscena=function(dt){cf_on()?cf_escena(dt):f(dt)};const g=finEscena;finEscena=function(){if(!cf_on())g()};const a=meArrollan;meArrollan=function(c){if(!cf_on())a(c)};
 /* al jugador se le pone la postura despues de que 70-inicio.js lo dibuja */const m=matrices;matrices=function(){
  if(cf_on()){if(ESC.yo)ESC.yo()}
  else{const c=act&&act.m.car&&J.pie&&!J.cae&&!ESC&&!enGim()&&!RO.on&&act.f.filter(Boolean).length;if(c){cf_cuantos(c);cf_brazo(yo)}else if(CF.car&&CF.car.parent===yo.cuerpo)yo.cuerpo.remove(CF.car)}
  const b=CF.b;if(b){const k=ss((reloj-b.r)/.75);if(ESC||RO.on||k>=1){CF.b=null;if(!ESC&&!RO.on){cam.fov=b.F;cam.updateProjectionMatrix()}}else{cam.position.lerpVectors(b.p,cam.position,k);cf_q.copy(cam.quaternion);cam.quaternion.copy(b.q).slerp(cf_q,k);cam.fov=b.f+(b.F-b.f)*k;cam.updateProjectionMatrix()}}
  m()}}
/* ---- la mision de los cartones: cada moto suma, y Don Rafa paga en la mano ---- */
const cf_uno=()=>act.m.pay/act.f.length,cf_van=()=>act.f.filter(x=>!x).length,cf_meta=()=>[MI.g[0].x,MI.g[0].z];
function cf_puso(i){const n=cf_van(),p=PM[i];globo('cfm','+'+cop(cf_uno()),'yo',p[0],piso(...p)+1.75,p[1]);if(n<act.f.length)return;act.vu=1;ruta=null;setTimeout(()=>aviso('Listas las cuatro. Don Rafa te debe '+cop(MIS[0].pay),'bien'),700);bip(990,.2)}
function cf_paga(g){const A_=act;cara_habla({persona:g,n:g.n,lineas:[{t:'Ahí está completo. Cuéntalo, cuéntalo',da:'plata',cb(){if(act!==A_)return;CF.U.s.textContent='+'+cop(A_.m.pay);bip(990);setTimeout(()=>bip(1320),90);fin(true);txt('plata',cop(G.plata))}}],op:[{t:'¡Gracias, Don Rafa!'}]})}
{const f=mi_letra;mi_letra=function(M){f(M);if(act&&act.m.car&&cf_van())txt('o2',`Ganado: ${cop(cf_van()*cf_uno())}. ${M?'A '+metros(faltan(Math.hypot(M[0]-J.x,M[1]-J.z))):''}`)};
 /* si la deja a medias, cobra las motos que ya tapo */const d=dejar;dejar=function(){const p=act&&act.m.car?cf_van()*cf_uno():0;d();if(p&&!act){G.plata+=p;guarda();aviso('Don Rafa te mandó lo de las motos que tapaste: '+cop(p),'bien')}}}
/* ---- hablar con la gente que da favores: todos cara a cara ---- */
const CF_DA={cobro:()=>G.h.moto?'Doña Carmen habló bien de ti. ':'',maqueta:()=>G.h.moto?'Yo me acuerdo: tú me llevaste al puerto. ':'',pico:()=>mi_hechas()>3?'Aquí ya todos te conocen. ':''};
function cf_no(g){g.k=0;g.no=1;G.cf0=1;guarda();const t=g.o.mujer?'Bueno, mi amor, aquí estoy si te animas':g.nino?'Bueno, aquí te espero':'Bueno, mi hermano, aquí estoy si te animas';setTimeout(()=>{if(jug&&!ESC){globo('fav'+g.i,t,g.o.mujer?'m':'h',g.m,g.nino?1.45:2.05);cf_voz(g.o.mujer?'m':'h',t,g.m)}},350)}
{const viejo=hablar;hablar=function(g){const L=mi_favores(g),q=L[g.k%L.length],m=q.m,otro=L.length>1?{t:'¿Qué más hay?',sig(){g.k++;hablar(g)}}:null,no={t:'Ahora no',ok:()=>cf_no(g)},b={persona:g,n:g.n,mu:!!g.o.mujer};CF.pri=0;let o;
 if(q.moto)o={...b,lineas:[{t:`Te vendo la azul, bien cuidada. Vale ${cop(PMOTO)}.`,q:G.plata<PMOTO?'Cuando tengas la plata, vienes.':'¿Cerramos el trato?'}],op:[...(G.plata<PMOTO?[]:[{t:'Trato hecho',ok:mi_compra}]),otro,no]};
 else if(m.id==='cartones'){const u=cop(m.pay/m.jun.length),to=cop(m.pay),ya=G.h.cartones,si={t:'Dale, ¿cuánto hay?',di:{t:`¡Eso es! ${to} por las cuatro. Toma los cartones y vuelve por tu plata`,da:'carton'},ok(){G.cf0=1;g.no=0;inicia(m)}},s=[...m.jun].sort((a,b)=>Math.hypot(a[0]-g.x,a[1]-g.z)-Math.hypot(b[0]-g.x,b[1]-g.z))[0].slice(0,2);
  const eso={t:'¿Y eso pa’ qué es?',sig(){cara_habla({...o,lineas:[{t:m.v[1],q:'Entonces, ¿le haces?',sen:s}],op:[si,...(G.cf0&&otro?[otro]:[]),no]})}};cf_cuantos(4);
  o={...b,pay:m.pay,cartones:1,lineas:[{t:ya?`Otra vez están esas motos al sol. Lo mismo: ${u} por moto, ${to} por las cuatro`:`Ponles un cartón a esas motos que están al sol. Son ${u} por moto: ${to} por las cuatro`,q:'¿Le haces?',sen:s}],op:[si,ya&&otro?otro:eso,no]}}
 else o={...b,pay:m.pay,lineas:[{t:m.v[1],voz:m.v[0]+'|'+m.v[1],q:(CF_DA[m.id]?CF_DA[m.id]():'')+`Te pago ${cop(m.pay)}. `+(G.h[m.id]?'¿Lo repites?':'¿Le haces?')}],op:[{t:'Dale, de una',ok(){g.no=0;inicia(m)}},otro,no]};
 if(!o.cartones&&CF.car&&CF.car.parent===g.m.cuerpo)g.m.cuerpo.remove(CF.car);o.op=o.op.filter(Boolean);if(!cara_habla(o)&&!cf_on())viejo(g)}}
/* ---- el comienzo: Don Rafa llama, se acerca y habla de primero ---- */
function cf_inicio(){const g=MI.g[0];CF.pri=0;g.an=null;g.no=G.cf0?1:0;const P=mi_sitio(...g.p);CF.post=P;Object.assign(g,{x:P[0],z:P[1],a:P[2],a0:P[2],y:piso(P[0],P[1]),v:1});if(G.cf0||G.h.cartones||mi_hechas())return;
 /* aparece a la vista: al frente, a unos 9 m y con el camino libre */const[X,Z,A]=INICIO;let m=null,e=1e9;for(const r of[9,8,10,7,6])for(const d of[.16,-.16,.3,-.3,0,.42,-.42]){const x=X+Math.sin(A+d)*r,z=Z+Math.cos(A+d)*r;let c=Math.abs(r-9)*.5+Math.abs(Math.abs(d)-.3);for(let k=.2;k<=1.01;k+=.08)if(!mi_libre(X+(x-X)*k,Z+(z-Z)*k,.4))c+=6;else if(VEHS.some(v=>Math.hypot(v.x-X-(x-X)*k,v.z-Z-(z-Z)*k)<1))c+=2;if(Math.abs(piso(x,z)-piso(X,Z))>.7)c+=5;if(c<e){e=c;m=[x,z]}}
 Object.assign(g,{x:m[0],z:m[1],y:piso(...m),a:Math.atan2(X-m[0],Z-m[1])});CF.pri=1;CF.t=0;CF.f=0;CF.qui=0;CF.di=0;g.an=cf_camina}
function cf_vuelve(g){CF.pri=0;CF.t=0;g.an=cf_regresa}
const cf_pasea=(g,x,z,v,dt)=>{const a=Math.atan2(x-g.x,z-g.z);g.a+=angd(a,g.a)*Math.min(1,dt*6);const P={x:g.x+Math.sin(a)*v*dt,z:g.z+Math.cos(a)*v*dt};empuja(P,.28);g.x=P.x;g.z=P.z;g.y=piso(g.x,g.z);CF.f+=v*dt*2.6;g.m.anda(CF.f,v)};
function cf_camina(dt,d){const g=MI.g[0],t=CF.t+=dt;if(!CF.pri||act)return cf_vuelve(g);
 if(!CF.di&&t>.7){CF.di=1;globo('fav0','¡Ajá, y entonces!','h',g.m,2.05);cf_voz('h','¡Ajá, y entonces!',g.m)}if(CF.di===1&&t>2.7){CF.di=2;globo('fav0',CF_FR[0].t,'h',g.m,2.05);cf_voz('h',CF_FR[0].t,g.m)}
 if(d>17||t>75){globo('fav0',CF_FR[3].t,'h',g.m,2.05);g.no=1;return cf_vuelve(g)}
 if(t<1.5||d<1.75||!J.pie&&d<3.4){g.a+=angd(Math.atan2(J.x-g.x,J.z-g.z),g.a)*Math.min(1,dt*6);g.m.quieto(reloj)}else cf_pasea(g,J.x,J.z,1.45,dt);
 cf_brazoG(g);if(t<5||t%6<1.8)g.m.saluda((t%1.7)/1.7);
 /* conversa sola cuando el llega y uno se queda quieto; si uno sigue caminando no pasa nada */CF.qui=d<2&&J.pie&&!J.cae&&J.v<.4?CF.qui+dt:0;if(CF.qui>.35&&!ocup_cf())hablar(g)}
const cf_brazoG=g=>{cf_cuantos(4);cf_brazo(g.m)},ocup_cf=()=>ESC||RO.on||GIM.on||SA.aire||MAPA.abierto||pausa;
function cf_regresa(dt){const g=MI.g[0],[x,z,a]=CF.post,d=Math.hypot(x-g.x,z-g.z);CF.t+=dt;if(!(act&&act.m.car)&&!G.h.cartones)cf_brazoG(g);if(d<.25||CF.t>40){Object.assign(g,{x,z,a0:a,y:piso(x,z),an:null});g.m.quieto(reloj);return}if(CF.t<1.2){g.m.quieto(reloj);return}cf_pasea(g,x,z,1.3,dt)}
{const f=paso;paso=function(dt){f(dt);if(ESC||!jug)return;const g=MI.g[0],d=Math.hypot(g.x-J.x,g.z-J.z);if(CF.pri&&act)cf_vuelve(g);if(CF.pri&&d>=39)cf_vuelve(g);
  if(!CF.pri&&!g.an&&CF.post&&Math.hypot(g.x-CF.post[0],g.z-CF.post[1])>.3){CF.t=0;g.an=cf_regresa}
  if(g.an===cf_regresa&&d>39){Object.assign(g,{x:CF.post[0],z:CF.post[1],a0:CF.post[2],y:piso(CF.post[0],CF.post[1]),an:null})}
  if(g.no&&g.s)g.s.scale.setScalar(.36);else if(g.s)g.s.scale.setScalar(.55);
  if(act&&act.vu&&J.pie&&!J.cae&&d<2.5&&!ocup_cf())cf_paga(g)};
 const u=ubica;ubica=function(){CF.b=null;u();cf_inicio()};
 /* mientras el llama, nadie mas ofrece ni conversa */const o=ofrece;ofrece=function(q){if(!CF.pri&&!cf_on())o(q)};const v=vidaCalle;vidaCalle=function(dt){if(!CF.pri)v(dt)};const di=dice;dice=function(p,c,t){return CF.pri&&/^(s|ch|v|c|mt)$/.test(c)?false:di(p,c,t)};
 const mc=miCerca;miCerca=function(){const g=mc();return CF.pri&&g!==MI.g[0]?null:g}}
window.primera={CF,cara_habla,cf_escoge,cf_cierra,cf_inicio,get E(){return ESC}};
