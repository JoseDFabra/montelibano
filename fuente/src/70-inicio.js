/* ---- ajustes, dibujo y arranque ---- */
/* celular modesto: pocos nucleos, poca memoria o un chip grafico de gama baja */
const debil=BAJO||(()=>{try{const g=document.createElement('canvas').getContext('webgl'),e=g&&g.getExtension('WEBGL_debug_renderer_info'),n=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'';const l=g&&g.getExtension('WEBGL_lose_context');if(l)l.loseContext();return/Mali-(4|T|G3|G5[127])|Adreno[^0-9]*(3|4|5|60|61)\d|PowerVR|VideoCore|Tegra/i.test(n)}catch(e){return false}})();let Q=debil?'baja':'media',elegido=false,pr=1,FAR=300;{const q=LS('mtlq');if(q){Q=q;elegido=true}}
function calidad(q,g){if(g){sinSom=false;elegido=q!=='auto';LS('mtlq',q==='auto'?null:q);if(q==='auto')q=debil?'baja':'media'}Q=q;const d=devicePixelRatio||1;prT=Math.min(d,q==='baja'?1.25:q==='media'?1.6:2.2);prP=Math.min(d,q==='baja'?.7:q==='media'?.85:1);pr=q==='baja'?Math.min(d,1):prT;ND_.t=ND_.n=ND_.js=ND_.bien=0;ND_.esp=1.5;ND_.tope=9;ND_.sin=0;FAR=q==='baja'?150:q==='media'?250:340;S.fog.near=FAR*.45;S.fog.far=FAR;
 const a=q!=='baja'&&!(q==='media'&&sinSom),al=q==='alta',sh=sol.shadow,mp=al?1536:1024,rs=al?55:36;if(sh.mapSize.x!==mp||sh.camera.right!==rs){sh.mapSize.set(mp,mp);Object.assign(sh.camera,{left:-rs,right:rs,top:rs,bottom:-rs});sh.camera.updateProjectionMatrix();if(sh.map){sh.map.dispose();sh.map=null}}R.shadowMap.autoUpdate=al;R.shadowMap.needsUpdate=true;if(R.shadowMap.enabled!==a){R.shadowMap.enabled=a;R.shadowMap.type=T.PCFSoftShadowMap;sol.castShadow=a;S.traverse(o=>{if(o.material)o.material.needsUpdate=true})}tam();document.querySelectorAll('[data-q]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.q===(elegido?q:'auto')))}
/* nitidez que se acomoda sola: cada segundo mira cuanto tardan los cuadros. Si falta tiempo baja la resolucion (hasta un piso que aun se lee); si sobra la sube. Solo cuando ya esta en el piso quita las sombras en vivo de la media y, en Automatica, pasa a baja */
let prT=1,prP=.7,sinSom=false;const ND_={t:0,n:0,js:0,esp:3,bien:0,tope:9,u:0,sin:0};
function nitidez(real,js){const N=ND_;if(real>.25){N.t=N.n=N.js=0;N.esp=Math.max(N.esp,.6);return}if(N.esp>0){N.esp-=real;return}N.t+=real;N.n++;N.js+=js;if(N.t<1)return;const ms=N.t/N.n*1000,j=N.js/N.n;N.t=N.n=N.js=0;N.ms=ms;N.jsm=j;
 if(ms>21){N.bien=0;/* si el que demora es el procesador, bajar la nitidez no ayuda */const cpu=j>ms*.72;if(N.u&&ms>N.u*.96)N.sin++;else N.sin=0;N.u=0;
  if(pr>prP+.01&&!cpu&&N.sin<3){N.tope=pr;N.u=ms;pr=Math.max(prP,pr*(ms>34?.75:.87));N.esp=.5;tam()}
  else if(ms>25){if(Q!=='baja'&&!sinSom&&Q==='media'){sinSom=true;const p=pr;calidad(Q);pr=Math.min(p,prT);tam()}else if(!elegido&&Q!=='baja')calidad('baja')}}
 else{N.u=N.sin=0;if(ms<18.2&&j<11&&pr<prT-.01){if(++N.bien>=(pr*1.1>=N.tope?20:4)){N.bien=0;N.tope=9;pr=Math.min(prT,pr*1.1);N.esp=.5;tam()}}else N.bien=0}}
/* matrices: solo lo que se ve y se mueve. m.quieta = este cuadro no cambio */
S.autoUpdate=false;
function mMundo(o,f){if(!o.visible){if(f)o.matrixWorldNeedsUpdate=true;return}if(o.isCamera||o.isLight){o.updateMatrixWorld(f);return}if(o.matrixAutoUpdate)o.updateMatrix();if(o.matrixWorldNeedsUpdate||f){o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix);o.matrixWorldNeedsUpdate=false;f=true}if(o.isSkinnedMesh)o.bindMatrixInverse.copy(o.matrixWorld).invert();const c=o.children;for(let i=0;i<c.length;i++)mMundo(c[i],f)}
function matrices(){const c=S.children;for(let i=0;i<c.length;i++){const o=c[i];if(!o.visible)continue;if(o.quieta&&o._mw)continue;if(!o.matrixAutoUpdate&&!o.matrixWorldNeedsUpdate&&!o.children.length)continue;mMundo(o,false);o._mw=1}}
/* sueltos que no se movieron desde el cuadro pasado */
function quietos(){for(let i=0;i<VEHS.length;i++){const v=VEHS[i],m=v.m;m.quieta=m._vi===true&&!v.sucio&&v!==J.veh&&v!==VM&&v.pm===undefined&&v.tum===v.tumT&&Math.abs(v.vx)+Math.abs(v.vz)+Math.abs(v.va||0)<=.05}}
/* 50-gimnasio.js: mientras entrena, el posa al jugador y maneja la camara */
const enGim=()=>typeof GIM!=='undefined'&&!!GIM.on||typeof TR_!=='undefined'&&!!TR_.on;/* 53-trepar.js posa igual en la escalera */
let mapT=0,velU='',prevJs=0;
function tam(){const[w,h]=giraPantalla();R.setPixelRatio(pr);R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?72:62;cam.updateProjectionMatrix()}
const txt=(id,t)=>{const e=$(id);if(e.textContent!==t)e.textContent=t};
let fr=0,ult=performance.now();
function cuadro(t){requestAnimationFrame(cuadro);const real=(t-ult)/1000,dt=Math.min(.05,real);ult=t;if(dt<=0)return;reloj+=dt;const js0=performance.now();if(!document.hidden&&!MAPA.abierto)nitidez(real,prevJs);
 const act1=jug&&!pausa;if(act1){paso(dt);if(tMsg>0&&(tMsg-=dt)<=0)$('msg').classList.remove('v');if(tSub>0&&(tSub-=dt)<=0)$('sub').classList.remove('v')}else if(!jug){trafico(dt);gente(dt);prepVida(6)}
 {const V=J.veh;if(!J.pie&&V){V.m.visible=true;V.m.rotation.z=J.lean;poner(V.m,J.x,J.z,J.a,J.y);V.m.rotation.x=J.pit;if(V.m.rueda)V.m.rueda(V.w);if(V.m.dir)V.m.dir(-CTRL.x*.35)}quietos();mueveSueltos(act1?dt:0);for(let i=0;i<VEHS.length;i++)VEHS[i].m._vi=VEHS[i].m.visible}
 if(!ESC)yo.visible=J.pie;if(J.pie){yo.position.set(J.x,J.y+(J.cae&&J.cae.cama?.62*cl(1.9-J.cae.t,0,1):0),J.z);yo.rotation.y=J.a;if(J.cae)posaCaida();else if(yo._c)yo.cae(0);yo._c=!!J.cae;if(!J.cae&&!enGim())J.v>.3?yo.anda(J.paso,J.v):yo.quieto(reloj);if(J.cae||enGim());else if(golpeT>0)yo.golpe(1-golpeT/.45);else if(yo._g)yo.golpe(0);yo._g=golpeT>0}
 const M=metaFinal(),h=haciaDonde();/* marca discreta: aro en el piso y una puntica encima; solo con mision */haz.visible=jug&&!ESC&&!!M&&(!act.m.jun||act.vu)&&!(J.pie&&act.m.ps);if(haz.visible){haz.position.set(M[0],piso(...M),M[1]);const d=Math.hypot(M[0]-J.x,M[1]-J.z);haz.pico.position.y=2.9+Math.sin(reloj*3)*.12;haz.pico.rotation.y=reloj*1.5;haz.pico.scale.setScalar(cl(d/28,1,3))}
 if(typeof animaPostes==='function')animaPostes(reloj);if(act1&&typeof pasoAviones==='function')pasoAviones(dt);flecha.visible=jug&&!ESC&&!!(act||destino)&&GUIA&&!!h&&Math.hypot(h[0]-J.x,h[1]-J.z)>9;oido();if(h){const fa=Math.atan2(h[0]-J.x,h[1]-J.z);{const r=J.pie?1.5:2.6,X=J.x+Math.sin(fa)*r,Z=J.z+Math.cos(fa)*r;flecha.position.set(X,Math.max(piso(X,Z),J.y)+.07,Z);flecha.rotation.set(0,fa,0)}}
 for(let i=0;i<mangos.length;i++)if(mangos[i].visible)mangos[i].rotation.y=reloj*2;
 if(!jug){const a=reloj*.05+2.2;cam.position.set(Math.sin(a)*30,9+Math.sin(reloj*.13)*2,Math.cos(a)*30);cam.lookAt(-6,3,2)}
 else if(typeof tr_camara==='function'&&tr_camara(dt));/* escalera, plataforma y mirador (53-trepar.js) */
 else if(ESC||enGim())CTRL.lee();
 else if(cm_camara(dt));/* 69-camara.js: cerca o dentro de un local */
 else{const[mx,my]=CTRL.lee();ca-=mx;cp=cl(cp+my,-.12,.9);if(mx)giroT=J.pie?2:1.4;
  if(J.pie){if(!CTRL.pc&&Math.abs(CTRL.x)>.15&&giroT<1)ca-=CTRL.x*dt*1.3;giroT-=dt}else{if((giroT-=dt)<0){ca+=angd(J.a,ca)*Math.min(1,dt*3.2);cp+=(.22+.2*(J.rk||0)-cp)*Math.min(1,dt*2)}}
  const L=J.pie?4.4:(J.veh.tp==='moto'?6.2:8.3)+Math.abs(J.v)*.06+(J.pie?0:(J.rk||0)*2.2),cz=ca+(typeof PI_==='object'?PI_.mir:0),sa=Math.sin(cz),co=Math.cos(cz);let q=.15;for(;q<1;q+=.05){const x=J.x-sa*L*q,z=J.z-co*L*q;const B=cerca(x,z);let k=0;for(;k<B.length;k++){const b=B[k];if((b.w>.45||b.d>.45)&&dentro(b,x,z,.25)&&(!altoDe(b)||b.alto>2.6&&!b.alta))break}if(k<B.length){q=Math.max(.15,q-.05);break}}
  /* la camara se inclina con la loma */const lc=J.lc=(J.lc||0)+(cl((alt(J.x+sa*4,J.z+co*4)-alt(J.x-sa*4,J.z-co*4))/8,-.14,.14)*.8-(J.lc||0))*Math.min(1,dt*3);const x=J.x-sa*L*q,z=J.z-co*L*q,y=Math.max(J.y+(J.pie?1.65:1.8)+Math.sin(cp)*L*q-lc*L*q+Math.max(0,.5-q)*2.6,alt(x,z)+.6);cam.position.set(x,(typeof gz_cam==='function'?gz_cam(y):y)+(temb>0?Math.sin(reloj*70)*temb*.3:0),z);{/* en reversa sube y mira detras del vehiculo */const u=J.pie?3:3-3.6*(J.rk||0);cam.lookAt(J.x+sa*u,J.y+(J.pie?1.6:1.5)-Math.sin(cp)*1.2+lc*u,J.z+co*u)}}
 const px=jug?J.x:0,pz=jug?J.z:0;if(!(fr%10))verTrozos(cam.position.x,cam.position.z,FAR);mueveSuelo(reloj,cam.position.x,cam.position.z,dt);
 if(typeof gz_techos==='function'&&(!(fr%6)||fr<20))gz_techos();
 if(Q==='media'&&fr&1)R.shadowMap.needsUpdate=true;if(Q!=='baja'&&(Q==='alta'||fr&1)){sol.target.position.set(px,0,pz);sol.target.updateMatrixWorld();const o=sol.userData.off||(sol.userData.off=sol.position.clone().normalize().multiplyScalar(110));sol.position.set(px+o.x,o.y,pz+o.z)}no_sol(px,pz);
 pisaTodo(dt);matrices();if(!MAPA.abierto)R.render(S,cam);fr++;mapT-=dt;
 /* minimapa y letreros: por tiempo, y nunca en un cuadro que ya construyo mucho */
 if(jug&&!MAPA.abierto&&(mapT<=0&&TZM.ms<2||mapT<-.12)){mapT=BAJO?.1:.05;minimapa(M);txt('plata',cop(G.plata));mi_letra(M);
  $('cal').firstElementChild.style.width=calor*100+'%';ayudas(J.pie,MI.of?'Aceptar':cartonDe()>=0?'Cartón':miCerca()?'Hablar':J.pie&&vCerca()?accionV(vCerca()):J.pie&&jugo()?'Jugo':typeof gi_accion==='function'&&gi_accion()||'Usar');
  const c=calleCerca(J.x,J.z);txt('calle',c&&c.d<12?c.s.n.replace(' sur','').replace(' norte',''):'');{const v=J.pie?'':Math.round(Math.abs(J.v)*3.6)+' <small>km/h</small>';if(v!==velU)$('vel').innerHTML=velU=v}}
 if(A&&mg){const v=Math.abs(J.v);mo.frequency.setTargetAtTime(45+v*5.5+((v*1.2)%8)*3,A.currentTime,.05);mg.gain.setTargetAtTime(mudo||pausa||J.pie||!jug?0:.035+v*.0016,A.currentTime,.08)}prevJs=performance.now()-js0}
let GUIA=LS('mtlg')!=='0';
const pausar=v=>{pausa=v;$('ajp').hidden=!v;CTRL.activo=!v;if(v)CTRL.suelta();else if(CTRL.pc)CTRL.captura();ult=performance.now()};
function ubica(){J.pie=true;J.veh=null;J.cae=null;vidas=4;pintaVidas();creaCosas();act=null;mi_tapa();MI.rein=MI.tx=null;mi_limpia();Object.assign(J,{x:INICIO[0],z:INICIO[1],a:INICIO[2],v:0});ca=INICIO[2];{const q=mi_orilla(...INICIO);daMoto(...q)}J.y=piso(J.x,J.z);cartones.forEach(c=>c.visible=true);ruta=destino=null;arr=true;TR.forEach(c=>c.e=null);GE.forEach(p=>{if(!p.fijo)p.e=null});prox();vista();mira()}
const INICIO=[-19.5,1.5,2.05];
const arranca=()=>{audio();$('ini').hidden=true;$('hud').hidden=false;ubica();jug=true;pausa=false;CTRL.activo=true;if(CTRL.pc)CTRL.captura();ult=performance.now();msg('Montelíbano es tuyo');document.activeElement&&document.activeElement.blur()};
const nuevo=q=>{G=mi_sana({plata:30000,m:0,s:q});guarda();arranca()};
const R=new T.WebGLRenderer({canvas:$('c'),antialias:(devicePixelRatio||1)<2,powerPreference:'high-performance'});R.debug.checkShaderErrors=false;/* preguntar si un sombreador compilo bien obliga a esperar al chip grafico */
const T0=performance.now();construyeSuelo();construyePueblo();cierraMundo();if(LUGAR.colegio){const q=COLE();MIS[3].ps[1].p=q;LUG[LUG.length-1][1]=q}creaMundo();S.add(cam);
Object.assign(sol.shadow.camera,{left:-55,right:55,top:55,bottom:-55,near:10,far:260});sol.shadow.mapSize.set(1536,1536);sol.shadow.bias=-.0012;sol.shadow.normalBias=.08;S.add(sol.target);S.traverse(o=>{if(o.isMesh&&!o.material.transparent&&o.material.isMeshLambertMaterial){o.castShadow=!o.userData.suelo;o.receiveShadow=true}});
const T1=performance.now()-T0;
CTRL.inicia();CTRL.on('usar',()=>{mi_usar()||usar()});CTRL.on('golpear',pega);CTRL.on('pito',()=>{if(jug&&!pausa){tPito=1;bip(415,.35,'square');bip(523,.35,'square')}});CTRL.on('pausa',()=>{if(performance.now()-MI.escT<500)return;if(MI.of&&jug&&!pausa)return cierraOferta();if(MAPA.abierto)MAPA.cierra();else if(jug)pausar(!pausa)});
ubica();calidad(Q);addEventListener('resize',tam);
if(G.s&&(G.m||G.plata||G.cu.tanque)){$('qn').hidden=true;$('sg').hidden=false}$('ip').textContent='Llegaste a Montelíbano sin un peso. El pueblo es tuyo: pasea, rebúscate y haz favores solo si quieres.';$('car').hidden=true;
$('jugar').onclick=arranca;$('cero').onclick=()=>{$('sg').hidden=true;$('qn').hidden=false};$('juh').onclick=()=>nuevo('h');$('jum').onclick=()=>nuevo('m');
$('esc').addEventListener('pointerdown',()=>saltaEscena());$('gui').textContent=GUIA?'Sí':'No';$('gui').onclick=()=>{GUIA=!GUIA;LS('mtlg',GUIA?'1':'0');$('gui').textContent=GUIA?'Sí':'No'};$('aj').onclick=()=>pausar(true);$('vol').onclick=()=>pausar(false);$('son').onclick=()=>{mudo=!mudo;$('son').textContent='Sonido: '+(mudo?'no':'sí')};
document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>calidad(b.dataset.q,1));document.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('visibilitychange',()=>{if(A)document.hidden?A.suspend():A.resume()});
window.juego={SEGS:SEG,ED,get ESC(){return ESC},saltaEscena,cobro,J,VEHS,AUD,DIC,TURNO,get VM(){return VM},get vidas(){return vidas},set vidas(v){vidas=v},caer,toma,vCerca,suelto,piso,alt,LIM,meArrollan,atropella,hospital,dice,TR,GE,PO,ND,MIS,F,R,T1,LUGAR,EST,get act(){return act},get sig(){return sig},get G(){return G},set G(v){G=v},get bus(){return bus},get calor(){return calor},set ca(v){ca=v},get ca(){return ca},metaFinal,get paso(){return paso},baja,get usar(){return usar},MI,hablar,acepta,cierraOferta,dejar,falla,hizo,mi_lista,alCoronar,alBajarTanque,pega,inicia,calidad,cam,ubica,vista,pausar,verTrozos,get ruta(){return ruta},RT,MAPA,sigueRuta,haciaDonde,minimapa,destinoEn,get destino(){return destino},get pausa(){return pausa},nitidez,get ND(){return{...ND_,pr,prT,prP,Q,FAR,sinSom,debil}},dist,enCalle,nodoDe,calleCerca,cll,CTRL};
requestAnimationFrame(cuadro);
