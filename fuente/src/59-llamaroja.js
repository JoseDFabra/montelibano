/* ---- pedir y comer en Llama Roja (ll_): menu con el panel de tienda (55-ropa.js), sentarse a la mesa o llevar. Local: 24-llamaroja.js ---- */
const LL_D={vende:['¿Pierna o pechuga, mi amor? Que el pollo no espera','¡Siga, siga, que hay mesa y hay ají!','Aquí el que huele, pide. Usted ya lleva rato oliendo'],asa:['¡Uf! Este pollo está más bronceado que yo','Le doy vuelta y vuelta, como chisme de barrio','El secreto es la brasa… y no lo cuento más'],come:['¡Eche, y yo que venía por una gaseosa!','Deja esa presa quieta, que esa ya tiene dueño','Hoy como y mañana troto. Mañana, dije'],falta:['Con eso te alcanza pa’ oler el humo, mi vale','Haz una carrerita y vuelve, que esto no se enfría'],gracias:['¡Buen provecho! Chúpate los dedos, que aquí es ley','¡Salió caliente! Sopla primero'],lleva:['Va bien tapadito, no lo abras en la moto','Ahí va con su ají. ¡Derechito a la casa!']};
const LL_YO=['¡Erda, qué pollo tan sabroso!','Barriga llena, moto contenta','Ajá, ¿y si pido otro?'];
let ll_v=0,ll_t=0;const ll_d=k=>LL_D[k][ll_v++%LL_D[k].length],ll_dice=(rol,k)=>{const p=GE.find(p=>p.g&&p.g.ll===rol&&p.m.visible);if(p)globo('ll'+p.g.i,ll_d(k),p.mu?'m':'h',p.m,2)};
if(LL){LL.gente.forEach((q,i)=>{if(BAJO&&i>5)return;GEV.push({x:q.x,z:q.z,a:q.a,q:'llamaroja',ll:q.rol,ny:LL.y,i:3300+i,o:Object.assign({pantalon:'#2f4a6d',piel:i%4,azar:i*11},q.o)})});if(!SITIOS.some(q=>q.id==='llamaroja'))SITIOS.push({id:'llamaroja',tipo:'comida',n:'Llama Roja',entrar:true,hace:'Pide pollo asado y recupera corazones',adentro:()=>{const q=LL.W(-.4,-2.6);return[q.x,q.z]}})}
const ll_boca=(m,t)=>{const k=ss(Math.sin(t*1.5)*2.5);m.manos([-.04-.09*(1-k),.98+.33*k,.34-.16*k],[.16,.93,.36],1,.12)};
{const f=hace;hace=function(p,dt){const g=p.g;if(!g.ll)return f(p,dt);const m=p.m,t=reloj+g.i*1.7;m.rotation.y=p.a;m.quieto(t);
 if(g.ll==='come'){bb_sienta(m,.52);ll_boca(m,t)}else if(g.ll==='asa'){const u=Math.sin(t*2.2);m.manos([-.16,1.12+.05*u,.38],[.14,1.2-.05*u,.36],1,.14)}else{const k=.5+.5*Math.sin(t*1.7);m.manos([-.13-.08*k,1.12+.04*k,.3],[.15,1.12+.04*(1-k),.3],1,.12)}
 if((p.dt=(p.dt===undefined?4+g.i%7*2:p.dt)-dt)<=0){p.dt=17+(g.i*7)%11;if(jug&&!pausa&&!ESC&&!RO.on&&Math.hypot(p.x-J.x,p.z-J.z)<8)globo('ll'+g.i,ll_d(g.ll),p.mu?'m':'h',m,g.ll==='come'?1.6:2)}}}
function ll_cerca(){if(!LL||LL.come>0||!J.pie||J.cae||SA.aire||ESC||GIM.on||RO.on||Math.abs(J.x-LL.x)>14||Math.abs(J.z-LL.z)>14||Math.abs(J.y-LL.y)>1)return null;return LL.pide.find(q=>Math.hypot(q.x-J.x,q.z-J.z)<1.7)||null}
{const f=gi_accion;gi_accion=()=>ll_cerca()?'Pedir':f();const u=usar;usar=function(){if(LL&&LL.come>0)return;if(jug&&!pausa&&!ESC&&!RO.on&&cartonDe()<0){const q=ll_cerca();if(q)return ll_pide(q)}u()}}
const ll_efecto=q=>{gi_suma(q[3],q[0]==='carne'?.02:0);if(q[4]){vidas=Math.min(4,vidas+q[4]);tCura=0;pintaVidas()}calor=q[0]==='gaseosa'?0:Math.max(0,calor-.2);guarda()};
function ll_pide(p){const it=ll=>LL_MENU.map(q=>({id:q[0],n:q[1],d:ll?'Se guarda en la bolsa y te lo comes cuando te quede un corazón. Cabe uno':q[5],precio:q[2]})).filter(q=>!ll||LL_MENU.find(m=>m[0]===q.id)[4]),no=()=>false;
 abreTienda({titulo:'Llama Roja',sitio:{x:p.x,z:p.z,a:J.a},secciones:[{n:'Comer aquí',foco:'cuerpo',items:it(0)},{n:'Para llevar',foco:'cuerpo',items:it(1)}],verbo:'Pedir',exito:'',nota:'',tiene:no,puesto:no,prueba(){},
  pone(s,id,c,nuevo){if(!nuevo)return;const q=LL_MENU.find(m=>m[0]===id);if(s&&G.bolsa){G.plata+=q[2];aviso('Ya llevas una bolsa de comida','info');return}setTimeout(()=>{cierraTienda();if(s){G.bolsa=id;guarda();aviso(q[1]+' para llevar','bien');ll_dice('vende','lleva')}else ll_sienta(q)},30)},
  falta(){ll_dice('vende','falta')},cierra(){}})}
function ll_sienta(q){LL.come=5.5;LL.q=q;CTRL.activo=false;CTRL.suelta();aviso(q[1]+' por '+cop(q[2]),'bien');ll_dice('vende','gracias');ll_fija();ca=J.a}
function ll_fija(){const s=LL.silla;Object.assign(J,{x:s.x,z:s.z,a:s.a,y:LL.y,v:0})}
function ll_para(){LL.come=0;CTRL.activo=true;if(J.cae)return;const s=LL.sale;Object.assign(J,{x:s.x,z:s.z,v:0});J.y=piso(J.x,J.z);SA.ok=0}
LOOK_FN.push(q=>{if(q._ll)return;q._ll=1;const h=q.quieto;q.quieto=(...a)=>{h(...a);if(LL&&LL.come>0&&q===yo){bb_sienta(q,.52);ll_boca(q,reloj*1.6)}return q}});
{const f=paso;paso=function(dt){if(LL&&LL.come>0)ll_fija();f(dt);if(!LL)return;
 if(LL.come>0){if(J.cae||!J.pie||ESC)ll_para();else{ll_fija();if((LL.come-=dt)<=0){ll_efecto(LL.q);ll_para();bip(880);setTimeout(()=>bip(1180),110);globo('gi',LL_YO[ll_v++%3],'yo',yo,2.05)}}}
 if(G.bolsa&&vidas===1&&!J.cae&&!ESC&&!RO.on&&(ll_t+=dt)>2.5){const q=LL_MENU.find(m=>m[0]===G.bolsa);ll_t=0;delete G.bolsa;if(q){ll_efecto(q);aviso('Te comiste lo que llevabas: '+q[1].toLowerCase(),'bien')}}
 if(Math.abs(J.x-LL.x)<60&&Math.abs(J.z-LL.z)<60){for(const m of LL.asa||[])m.rotation.x+=dt*1.1;for(const m of LL.asp||[])m.rotation.y+=dt*5}}}
window.llamaroja={LL,LL_MENU,ll_cerca,ll_pide,ll_sienta,ll_en};
