/* ---- zona de entrenamiento del Bestial (zu_): prensa, extension, peso muerto y la CLASE DE ZUMBA ----
 El sitio y las maquinas: 24-gimnasios.js (gz_zona, G.zo). El ritmo de tres teclas: 50-ritmo.js. Los pasos y los aplausos: 69-baile.js (ba_baila, ba_aplaude, ba_aplauso).
 La clase: una instructora en la tarima (en espejo) y seis personas en dos filas. Solo se calculan tres posturas; las demas se copian. */
const ZU={Z:GZ.L[0].zo,L:[],t:0,dt:.016,w:0,b:60/114,i:0,k:null,g:null,cu:null,paso:0,vz:6,ap:0,ec:-1,gen:0};
/* pierna: tobillo a (dz,dy) de la cadera -> [muslo, rodilla], con la cadera girada cx */
function zu_pierna(cx,dz,dy){const L=Math.min(.812,Math.hypot(dz,dy)),a=Math.acos(cl((.41*.41+L*L-.407*.407)/(.82*L),-1,1)),r=Math.PI-Math.acos(cl((.41*.41+.407*.407-L*L)/(2*.41*.407),-1,1));return[Math.atan2(-dz,-dy)-a-cx,r]}
Object.assign(GIE,{
 /* k: 0 piernas estiradas, 1 rodillas al pecho */
 prensa(m,k,q){const c=-.72,z0=-.36,y0=.58,d=.79-.36*k,[a,r]=zu_pierna(c,.8*d,.6*d+.035),H=gi_fija(m,{c:[c,0,0],p:[0,y0,z0],t:[.05,0,0],h:[.4,0,0],md:[a,.08],mi:[a,.08],rd:r,ri:r});H[11].rotation.x=H[12].rotation.x=-2.21-c-a-r;m.manos([-.36,.62,-.28],[.36,.62,-.28]);if(q&&q.barra)q.barra.position.set(0,y0+.6*(d+.1),z0+.8*(d+.1))},
 /* k: 0 rodillas dobladas, 1 piernas al frente */
 extension(m,k,q){const c=-.1,z0=-.12,y0=.69,a1=-1.5,r=1.52-1.4*k,H=gi_fija(m,{c:[c,0,0],p:[0,y0,z0],t:[-.02,0,0],h:[.06,0,0],md:[a1-c,.05],mi:[a1-c,.05],rd:r,ri:r});H[11].rotation.x=H[12].rotation.x=-.25*k;m.manos([-.31,.66,.02],[.31,.66,.02]);if(q&&q.barra){const f=a1+r;q.barra.position.set(0,y0-.035-.41*Math.cos(a1)-.34*Math.cos(f)+.07*Math.sin(-f),z0-.41*Math.sin(a1)-.34*Math.sin(f)+.07*Math.cos(f))}},
 /* k: 0 agachado con la barra cerca del piso, 1 de pie */
 pesomuerto(m,k,q){const u=1-k,H=gi_fija(m,{c:[.04+.92*u,0,0],p:[0,.93,-.27*u],t:[.02+.16*u,0,0],h:[-.05-.55*u,0,0],md:[-.06-1.72*u,.08],mi:[-.06-1.72*u,.08],rd:.05+1.15*u,ri:.05+1.15*u,plano:1});gi_ras(H);const y=.8-.52*u;m.manos([-.3,y+.05,.15+.04*u],[.3,y+.05,.15+.04*u]);const a=gi_pto(H,5,[0,-.29,.02]);if(q&&q.barra)q.barra.position.set(0,Math.max(.215,a[1]),a[2])}});
Object.assign(GI_J,{prensa:['Prensa de pierna',1.3,8,[0,.85,.1],.08,.03,[-.15,2.7,1.45,56]],extension:['Extensión de pierna',1.25,10,[0,.8,.15],.065,.02,[.35,2.5,1.35,54]],pesomuerto:['Peso muerto',1.4,8,[0,1.05,.1],.085,.04,[.75,3.2,1.5,64]],zumba:['Zumba',.52,40,[0,1,0],.012,.075]});
/* ---- la clase. [a, b, persona] en el marco del salon; la primera es la profe ---- */
const ZU_G=[[1.3,-17.75,{mujer:true,piel:2,camisa:'#ff3d6e',pantalon:'#1d1d20',prenda:'top pantalon zapatos',licra:1,peinado:'cola',cuerpo:'normal',azar:71}],
 [.65,-15.6,{mujer:true,piel:1,camisa:'#1f9bd1',pantalon:'#22262b',prenda:'esqueleto pantalon zapatos',licra:1,peinado:'mono',cuerpo:'gordito',azar:72}],[1.95,-15.6,{mujer:false,piel:3,camisa:'#8bd12f',pantalon:'#22262b',prenda:'esqueleto bermuda zapatos',cuerpo:'normal',peinado:'corto',azar:73}],[2.75,-14.05,{mujer:true,piel:0,camisa:'#ffcf1f',pantalon:'#4a2f73',prenda:'top pantalon zapatos',licra:1,peinado:'trenzas',cuerpo:'normal',azar:74}],
 [-.7,-15.6,{mujer:false,piel:1,camisa:'#e8452e',pantalon:'#2f4a6d',prenda:'camiseta bermuda zapatos',cuerpo:'gordito',peinado:'rapado',azar:75}],[3.3,-15.6,{mujer:true,piel:2,camisa:'#e24fa0',pantalon:'#22262b',prenda:'camiseta pantalon zapatos',licra:1,peinado:'rizado',cuerpo:'normal',azar:76}],[-.15,-14.05,{mujer:false,piel:2,camisa:'#22262b',pantalon:'#c9281f',prenda:'esqueleto bermuda zapatos',cuerpo:'flaco',peinado:'corto',gorra:'#c9281f',azar:77}]].slice(0,BAJO?4:7);
/* pasos: clave en BA_PA, como lo anuncia la profe y las teclas [facil, con mas] */
const ZU_P=[['lado','¡Lado a lado!',['A.D.A.D.','A.D.ADA.']],['palmas','¡Palmas arriba!',['S...X...','A.D.S.X.']],['rodillas','¡Sube la rodilla!',['A.S.D.S.','A.SAD.S.']],['brazos','¡Brazos al cielo!',['A.D.X...','A.D.X.S.']],['apertura','¡Abre y cierra!',['X...S...','X.S.X.S.']],['vuelta','¡Media vuelta y sabor!',['A.D.S...','ADA.S.X.']]].filter(p=>BA_PA[p[0]]);
const ZU_V=['¡Eso, mi gente, con ganas!','¡Mueve esa cintura!','¡No me pares, no me pares!','¡Arriba esos ánimos!','¡Sonríe, que esto es zumba!'];
try{interior('zona bestial',()=>ZU.Z.caja,{h:ZU.Z.h,alto:4.5})}catch(e){}
const zu_loc=(x,z)=>{const G=ZU.Z.G,X=x-G.x,Z=z-G.z,s=G.caja.s,c=G.caja.c;return[X*c-Z*s,X*s+Z*c]};
/* se ve la clase? adentro, en el pasillo, o cerca de la puerta de atras */
function zu_ve(){const G=ZU.Z.G;if(Math.abs(J.x-G.x)>32||Math.abs(J.z-G.z)>32)return 0;const[a,b]=zu_loc(J.x,J.z);return b>-19.5&&b<-9.6&&a>-7.6&&a<5?2:a>-7.6&&a<-4.6&&b<16||a>-4.6&&a<4.6&&b<2&&b>-10?1:0}
function zu_nace(){const Q=ZU.Z.F(),i=ZU.L.length,[a,b,o]=ZU_G[i],m=gePersona(o),p=Q.w(a,b);S.add(m);const e={m,x:p[0],z:p[1],y:ZU.Z.y+(i?0:.316),a:ZU.Z.G.r+(i?Math.PI:0),cu:i<3?ba_cu():null,i};m.position.set(e.x,e.y,e.z);ZU.L.push(e);if(i){const c=Q.ch(a,b,.34,.34);c.y0=ZU.Z.y;c.alto=1.7}}
const zu_en=()=>GIM.on&&GIM.M&&GIM.M.k==='zumba'&&RIT.on;
function zu_copia(m,o){for(let i=0;i<13;i++)m.huesos[i].rotation.copy(o.huesos[i].rotation);m.huesos[0].position.copy(o.huesos[0].position)}
function zu_clase(dt){const v=zu_ve(),L=ZU.L;ZU.v=v;if(v&&L.length<ZU_G.length&&(ZU.gen-=dt)<=0){ZU.gen=.08;zu_nace()}for(const e of L)e.m.visible=!!v;const en=zu_en(),Z=ZU.Z;
 if(Z.asp&&v)for(const m of Z.asp){m.quieta=false;m.rotateZ(dt*15)}
 if(!en){ZU.t+=dt;ZU.b=60/114;ZU.w=ZU.t/ZU.b;ZU.paso=Math.floor(Math.max(0,ZU.w)/16)%ZU_P.length;ZU.fi=0}
 if(!v||L.length<2)return;const t=en?RIT.t:ZU.t,k=ZU_P[ZU.paso][0],fin_=en&&GIM.fin;
 if(fin_&&!ZU.fi){ZU.fi=1;const a=GIM.n/Math.max(1,GIM.tot);ba_aplauso(a>.85?5:a>.5?4:3);globo('zu',a>.5?'¡Qué sabor! ¡Un aplauso para ti!':'¡Buena esa! Mañana te sale mejor','m',L[0].m,2.05)}
 let R0=[0,0],R1=[0,0];for(const e of L){const m=e.m;m.quieta=false;let r;
  if(fin_){const q=angd(Math.atan2(J.x-e.x,J.z-e.z),m.rotation.y);m.rotation.y+=e.i?cl(q,-1,1)*Math.min(1,dt*6):0;m.position.y=e.y+ba_aplaude(m,reloj,4,e.i);continue}
  if(e.cu){ba_cambia(e.cu,k,t);r=ba_baila(m,e.cu,t,ZU.w+(e.i===2?.06:0),dt,ZU.b,e.i?1:-1)||[0,0];if(e.i===1)R0=r;if(e.i===2)R1=r}else{const o=e.i%2?1:2;zu_copia(m,L[o].m);r=o===1?R0:R1}
  m.rotation.y=e.a+(r[0]||0);m.position.y=e.y+(r[1]||0)}
 if(!en&&v===2&&!GIM.on&&(ZU.vz-=dt)<0){ZU.vz=8+Math.random()*4;globo('zu',Math.random()<.4?ZU_P[ZU.paso][1]:ZU_V[Math.random()*ZU_V.length|0],'m',L[0].m,2.05)}}
/* ---- musica original de la clase: tambora, palmas, bajo que camina, metales cortos y flauta ---- */
const ZU_ME=[[[0,12],[3,15],[6,19],[8,17],[11,15],[14,12]],[[0,15],[4,17],[6,19],[10,22],[12,19]],[[0,24],[3,22],[6,19],[8,17],[10,19],[14,15]],[[0,17],[2,15],[4,14],[8,12],[12,10]]];
function zu_mus(c,q,t,ra,b){const v=c%4,me=v===0,ac=me?[0,3,7]:[0,4,7],l=c%8===7;if(q%4===0)rt_bo(t,.72);if(q===4||q===12)rt_cl(t,.26);if([3,6,11,14].includes(q))rt_ru(t,.07,.17,1150,2.2);if(q%2===0)rt_ru(t,.03,q%4===2?.11:.05,7800,.8,'highpass');
 for(const[a,n]of[[0,0],[3,0],[6,7],[8,12],[11,7],[14,ac[1]]])if(a===q)rt_to('triangle',ra*rt_st(n),t,.2,.42,{fl:850});
 if((c%2?[2,5,10,13]:[2,6,7,10]).includes(q))for(const n of ac)rt_to('sawtooth',ra*2*rt_st(n),t,.11,.034,{fl:2500,a:.008});
 if(c>1)for(const[a,n]of ZU_ME[v])if(a===q)rt_to('triangle',110*2*rt_st(n),t,.2,.11,{a:.02,fl:3800});
 if(l&&q>7)rt_ru(t,.05,.05+.018*(q-7),1700,1);if(l&&q===14)rt_hey(t,.08);if(c%8===0&&q===0&&c)rt_ru(t,.5,.09,6000,.5,'highpass')}
RT_ES.zumba={ra:[110,87.31,130.81,98],ac:[0,4,7],f:zu_mus};
function zu_suena(){if(!A||!ZU.L.length&&!ZU.g)return;const vo=mudo||pausa||RIT.on?0:ZU.v===2?.34:ZU.v===1&&!gz_en(ZU.Z.G)?.13:0;if(!ZU.g){if(!vo||!rt_mesa())return;ZU.g=A.createGain();ZU.g.gain.value=0;ZU.g.connect(A.destination)}ZU.g.gain.setTargetAtTime(vo,A.currentTime,vo?.25:.08);
 if(!vo||A.state!=='running'){ZU.k=null;return}const d=A.currentTime-ZU.t,p=ZU.b/4;if(ZU.k===null||Math.abs(d-ZU.k)>.1){ZU.k=d;ZU.i=Math.ceil(ZU.t/p)}else ZU.k+=(d-ZU.k)*.05;const g=RTM.g;RTM.g=ZU.g;try{for(let n=0;n<8&&ZU.i*p<ZU.t+.2;n++,ZU.i++){const c=ZU.i>>4;zu_mus(c,ZU.i&15,Math.max(A.currentTime,ZU.i*p+ZU.k),RT_ES.zumba.ra[c%4],ZU.b)}}finally{RTM.g=g}}
{const p=paso;paso=function(dt){ZU.dt=dt;p(dt);if(!jug)return;zu_clase(dt);zu_suena()}}
/* en la musica de pesas del salon no se mezclan: 50-gimnasio.js solo suena dentro del salon */
/* si la camara habia aclarado al personaje por estar pegada, al entrenar vuelve entero */
{const f=gi_empieza;gi_empieza=function(M){f(M);if(GIM.on)try{cm_aclara(1)}catch(e){}}}
/* ---- unirse: 24 compases, seis pasos de a cuatro ---- */
{const a=gi_accion;gi_accion=()=>{const x=a();return x==='Entrenar'&&gi_mq&&gi_mq.k==='zumba'?'Unirse a la zumba':x}}
{const f=rt_entra;rt_entra=function(M){if(M.k!=='zumba')return f(M);const U=RTU,niv=rt_niv(),bpm=[106,114,122][niv],b=60/bpm,gu=[],n=ZU_P.length,cm=4;RIT.pide=null;RIT.D=null;for(const i of GIU.p.querySelectorAll('i'))i.remove();for(let i=0;i<n*cm;i++)gu.push(ZU_P[i/cm|0][2][niv===2?1:niv===1&&i%cm>1?1:0]);
  const P=RTN.nueva({k:'zumba',bpm,niv,guion:gu,cuenta:'nota',t0:1.2+4*b,mu:Math.min(1,gi_mu()+.3*(G.aguante||0)),dedo:!CTRL.pc});P.t1=P.base+P.comp*4*P.b;rt_prende(P,'zumba');RIT.tr=[{t0:P.t0,t1:P.t1,b:P.b,e:'zumba',i:0}];GIM.tot=P.notas.length;GIM.n=0;GIM.L=P.notas.map(n=>({t:n.t,z:false,r:0}));U.kk='';U.e.hidden=false;U.e.classList.remove('listo');U.c.hidden=true;U.G.classList.remove('v');$('esc').classList.add('ritmo');rt_ata();rt_marca();
  Object.assign(ZU,{cu:ba_cu(),paso:0,an:0,cm,b:P.b,fi:0});rt_grito(ZU_P[0][1],'Sigue a la profe',1.2+3*b)}
 const mu=rt_mueve;rt_mueve=function(Z,k,n,ok,t,b){if(k==='zumba')return ba_nota(ZU.cu,n,ok,t,b);mu(Z,k,n,ok,t,b)};
 const po=rt_posa;rt_posa=function(m,M,Z,t,dt,pr){if(M.k!=='zumba')return po(m,M,Z,t,dt,pr);const P=RIT.P;ZU.w=(t-P.t0)/P.b;const L=ZU.cm*4,i=cl(Math.floor(ZU.w/L),0,ZU_P.length-1);ZU.paso=i;
  /* la profe avisa un compas antes */if(ZU.w>(ZU.an+1)*L-4&&ZU.an+1<ZU_P.length){ZU.an++;const s=ZU_P[ZU.an][1];rt_grito(s,'Ahora viene',2.2*P.b);if(ZU.L[0])globo('zu',s,'m',ZU.L[0].m,2.05)}
  if(GIM.fin){m.quieto(t);if(GIM.n>GIM.tot*.4)m.manos([-.3,1.75,.1],[.3,1.75,.1],ss((t-RIT.tf)*2)*ss((RIT.tf+3-t)*1.5),-.1);return[M.x,M.y,M.z,M.r+Math.PI*ss((t-RIT.tf)*1.6)]}
  ba_cambia(ZU.cu,ZU_P[i][0],t);const r=ba_baila(m,ZU.cu,t,ZU.w,dt,P.b,1)||[0,0];return[M.x,M.y+(r[1]||0),M.z,M.r+(r[0]||0)]};
 const ca_=gi_camara;gi_camara=function(D){if(!zu_en())return ca_(D);const Q=ZU.Z.F(),t=RIT.t,f=GIM.fin,s=.75*Math.sin(t*.22),p=f?Q.w(3.1,-17):Q.w(1.3+s,-11.15),q=f?Q.w(.7,-13.6):Q.w(1.3-.15*s,-16);cam.position.set(p[0],ZU.Z.y+(f?1.95:2.05),p[1]);cam.lookAt(q[0],ZU.Z.y+(f?.9:1.05),q[1]);flecha.material.opacity=0;const fo=f?64:60;if(cam.fov!==fo){cam.fov=fo;cam.updateProjectionMatrix()}};
 const co=gi_cobra;gi_cobra=function(){const z=zu_en(),a=co();if(z){G.aguante=cl((G.aguante||0)+.07*Math.min(1,a),0,1);if(a>.3)hizo('zumba');guarda()}return a};
 const fi=rt_final;rt_final=function(){fi();if(!zu_en())return;const P=RIT.P,a=P.n/Math.max(1,GIM.tot);rt_tarjeta(a>.85?'¡Qué sabor!':a>.5?'¡Buena clase!':'¡Suave, ya le coges el paso!',`${P.n} pasos al compás. Menos barriga y más aguante`,rt_nums(P))}}
{const f=mi_lista;mi_lista=function(){const L=f(),m=ZU.Z.maq.find(q=>q.k==='zumba');L.push({k:'zumba',ic:'gimnasio',t:'Clase de zumba',d:'Zona de entrenamiento, atrás del Bestial',ya:!!(G.cu&&G.cu.zumba),p:[m.x,m.z,'Zumba en el Bestial']});return L}}
window.zumba={ZU,ZU_G,zu_en,zu_ve};
