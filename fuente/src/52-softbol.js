/* ---- partido de sóftbol y turno al bate (sf_). El estadio esta en 24-softbol.js. Quien juega sale de casas/vida-softbol.json (q: 'sf_...') ----
 En el plato: Batear. Cinco lanzamientos; se toca cuando el aro se cierra sobre la bola. */
const SF={on:0,t:0,n:0,h:0,r:0,sw:-9,bola:null,aro:null,bate:null,ct:0,cn:0,G:{}};
const SF_BR=[-.9,.05],sf_yp=(p,h)=>[p[0],piso(p[0],p[1])+h,p[1]];
const sf_bateM=()=>une([[cyl(.019,.036,.8,8),'#c9a06a',0,.4,0],[cyl(.021,.021,.2,8),'#23262a',0,.1,0],[cyl(.03,.03,.03,8),'#23262a',0,0,0]]);
/* a quien le llega la bola en cada jugada del partido, y cuanto sube */
const SF_JU=[['sf_corto',.5],['sf_central',11],['sf_recibe',0],['sf_segunda',.5],['sf_derecho',9],['sf_tercera',1.2],['sf_recibe',0],['sf_izquierdo',12],['sf_primera',.6]];
const sf_quien=q=>{let g=SF.G[q];if(!g)g=SF.G[q]=GEV.find(g=>g.q===q);return g};
const sf_v=(a,b,k,h=0)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k+4*h*k*(1-k),a[2]+(b[2]-a[2])*k];
const SF_SA=1.3;/* cuando suelta la bola la pitcher */
/* donde va la bola en el momento t de una jugada. dest=[x,y,z], alto, hit */
function sf_vuela(t,ta,dest,alto,hit){const pi=sf_yp(sf_p(SF_AM,SF_PT-.4),.75),pl=sf_yp(sf_m(0,.25),.95),re=sf_yp(sf_m(0,-1.7),.75);
 if(t<SF_SA)return sf_yp(sf_p(SF_AM,SF_PT),1);if(t<ta)return sf_v(pi,pl,(t-SF_SA)/(ta-SF_SA),.35);
 if(!hit)return t<ta+.1?sf_v(pl,re,(t-ta)/.1):t<ta+1.2?re:t<ta+2.1?sf_v(re,sf_yp(sf_p(SF_AM,SF_PT),1.1),(t-ta-1.2)/.9,1.4):sf_yp(sf_p(SF_AM,SF_PT),1);
 const L=Math.hypot(dest[0]-pl[0],dest[2]-pl[2]),tv=.55+L/27+alto*.04,u=t-ta;if(u<tv)return sf_v(pl,dest,u/tv,alto);if(u<tv+.8)return dest;const w=.4+L/24,k=(u-tv-.8)/w;return k<1?sf_v(dest,sf_yp(sf_p(SF_AM,SF_PT),1.1),k,1+L*.05):sf_yp(sf_p(SF_AM,SF_PT),1)}
function sf_crea(){if(SF.bola)return;SF.bola=new T.Mesh(new T.SphereGeometry(.075,8,6),new T.MeshBasicMaterial({color:'#e2f03c'}));SF.aro=new T.Mesh(new T.RingGeometry(.3,.35,28),new T.MeshBasicMaterial({color:'#ffc928',transparent:true,opacity:.9,side:T.DoubleSide,depthTest:false}));SF.aro.visible=false;S.add(SF.bola,SF.aro)}
/* posturas: brazos y bate. k: 0 en guardia, 1 swing completo */
const sf_Y=new T.Vector3(0,1,0),sf_D_=new T.Vector3();
function sf_pinta(m,k){if(!m.bate){m.bate=new T.Mesh(sf_bate.g||(sf_bate.g=sf_bateM()),mat);m.bate.castShadow=true;m.cuerpo.add(m.bate)}const b=m.bate;b.visible=true;const e=ss(k),t=-.15+e*3,x=-.12+.22*e,y=1.28-.18*Math.sin(Math.min(1,k)*PI),z=.3;b.position.set(x,y,z);sf_D_.set(-Math.cos(t),.9*(1-Math.min(1,k*3))+.12,Math.sin(t)).normalize();b.quaternion.setFromUnitVectors(sf_Y,sf_D_);m.cuerpo.rotation.y=.35-.9*e;m.manos([x-.03,y+.1,z],[x+.03,y+.02,z],1,.05)}
const sf_bate={};
{const f=hace;hace=function(p,dt){const g=p.g,q=g&&g.q;if(!q||q.slice(0,3)!=='sf_')return f(p,dt);const m=p.m,t=SF.on?SF.t:SF.ct,ta=SF.ta||2.1;m.rotation.y=p.a;
 if(q==='sf_batea'){m.visible=!SF.on;if(SF.on)return;m.quieto(reloj*.8+3);return sf_pinta(m,cl((t-ta+.14)/.34,0,1)*(t>ta+1.6?0:1))}
 if(q==='sf_recibe'){m.postura({c:[.35,0,0],p:[0,.5,-.1],t:[.1,0,0],h:[-.25,0,0],bd:[-1.2,.12],bi:[-1.2,.12],cd:.3,ci:.3,md:[-1.6,.35],mi:[-1.6,.35],rd:1.9,ri:1.9,plano:1});return}
 m.quieto(reloj+g.i);
 if(q==='sf_lanza'){const u=t-(SF_SA-.7);if(u>0&&u<.75){const a=u/.75*6.2832;m.manos([-.24,1.3-.42*Math.cos(a),.42*Math.sin(a)],[.16,1.1,.25],1,.12)}else m.manos([-.05,1.12,.26],[.05,1.12,.26],1,.05);return}
 if(q==='sf_juez'){m.huesos[1].rotation.x+=.3;m.manos([-.2,.85,.3],[.2,.85,.3],1,.1);return}
 /* en el campo: listas, y la que recibe levanta el guante */
 const b=SF.bola&&SF.bola.position,d=b?Math.hypot(b.x-p.x,b.z-p.z):99;if(b&&d<9&&t>ta){m.manos([-.1,1.25+cl(b.y-p.m.position.y-1.2,-.7,.6),.34],[.12,1.25+cl(b.y-p.m.position.y-1.2,-.7,.6),.36],1,.1)}else{m.huesos[1].rotation.x+=.22;m.manos([-.2,.82,.32],[.2,.82,.32],1,.12)}}}
/* el partido corre solo mientras se mira de cerca */
function sf_juego(dt){const d=Math.hypot(J.x-SF_H[0]-20,J.z-SF_H[1]-12);if(d>110){if(SF.bola)SF.bola.visible=false;return}sf_crea();SF.bola.visible=true;SF.ta=2.1;SF.ct+=dt;if(SF.ct>7.6){SF.ct=0;SF.cn++}
 const[q,h]=SF_JU[SF.cn%SF_JU.length],g=sf_quien(q),P=g?sf_yp([g.x,g.z],1.2):sf_yp(sf_p(SF_AM,40),.3),v=sf_vuela(SF.ct,SF.ta,P,h,q!=='sf_recibe');SF.bola.position.set(...v);if(d<45&&SF.ct>=SF.ta&&SF.ct-dt<SF.ta&&q!=='sf_recibe')bip(900,.04,'square')}
/* ---- turno al bate ---- */
const sf_puede=()=>{if(SF.on||!J.pie||J.cae||SA.aire||ESC||GIM.on)return false;const p=sf_m(0,0);return Math.hypot(J.x-p[0],J.z-p[1])<2.3};
function sf_empieza(){sf_crea();const p=sf_m(...SF_BR);Object.assign(SF,{on:1,t:0,n:0,h:0,sw:-9,r:null,ta:SF_SA+.85,px:J.x,pz:J.z,fov:cam.fov,sal:0,fin:0});J.x=p[0];J.z=p[1];J.y=piso(...p);J.a=Math.atan2(sf_m(1,0)[0]-sf_m(0,0)[0],sf_m(1,0)[1]-sf_m(0,0)[1]);J.v=0;SA.ok=0;audio();bip(620);msg('Toca cuando el aro se cierre en la bola');for(const g of GEV)if(g.q==='sf_batea'&&g.p)g.p.m.visible=false}
function sf_swing(){if(!SF.on||SF.fin||SF.sw>0||SF.t<SF_SA)return;SF.sw=SF.t;const e=Math.abs(SF.t-SF.ta);bip(150,.08,'triangle');if(e<.24){const m=e<.075,l=(SF.t-SF.ta)*4.2+(SF.n%3-1)*.12,a=cl(SF_AM+l,SF_A0+.08,SF_A1-.08),R=m?sf_R(a)+9:e<.15?48:17,p=sf_p(a,R);SF.r={d:sf_yp(p,m?.3:.2),h:m?17:e<.15?8:.5,k:m?3:e<.15?2:1}}}
function sf_paso(dt){const a=SF.t;SF.t+=dt;trafico(dt);gente(dt);pasoVida(dt);golpeT=0;J.v=0;const p=sf_m(...SF_BR);J.x=p[0];J.z=p[1];gi_anima(dt);if(J.cae||ESC||!J.pie)return sf_sale();
 if(Math.abs(CTRL.y)>.8&&SF.t>.5)SF.sal+=dt;else SF.sal=0;if(SF.sal>.35)return sf_sale();
 const t=SF.t,r=SF.r;if(a<SF.ta&&t>=SF.ta&&r){bip(r.k===3?1150:900,.07,'square')}SF.bola.visible=true;SF.bola.position.set(...sf_vuela(t,SF.ta,r?r.d:[0,0,0],r?r.h:0,!!r));
 const z=sf_yp(sf_m(0,.25),.95),k=cl((SF.ta-t)/(SF.ta-SF_SA),0,1);SF.aro.visible=t>SF_SA-.2&&t<SF.ta+.12&&SF.sw<0;SF.aro.position.set(...z);SF.aro.scale.setScalar(.45+k*2.6);SF.aro.lookAt(cam.position);
 if(!SF.dic&&t>SF.ta+.25){SF.dic=1;if(r){SF.h++;const v=[0,'¡Rodada por el cuadro!','¡Batazo al jardín!','¡JONRÓN! Esa cayó en el colegio'][r.k];aviso(v,'bien');if(r.k===3){bip(880);setTimeout(()=>bip(1180),110)}}else aviso(SF.sw>0?(SF.sw<SF.ta?'Muy rápido':'Tarde'):'Strike: ni la viste pasar','info')}
 if(t>SF.ta+(r?r.k===3?3.4:2.4:1.7)){SF.n++;if(SF.n>=5)return sf_fin();Object.assign(SF,{t:0,sw:-9,r:null,dic:0,ta:SF_SA+[.85,.7,.98,.64,.78][SF.n%5]})}}
function sf_fin(){const g=SF.h*1000;if(g){G.plata+=g;guarda()}aviso(`Conectaste ${SF.h} de 5${g?'. Ganaste '+cop(g):''}`,SF.h>2?'bien':'info');sf_sale()}
function sf_sale(){if(!SF.on)return;SF.on=0;SF.dic=0;SF.aro.visible=false;SF.ct=SF.cn=0;if(yo.bate)yo.bate.visible=false;yo.cuerpo.rotation.y=0;cam.fov=SF.fov;cam.updateProjectionMatrix();J.x=SF.px;J.z=SF.pz;J.v=0;SA.ok=0;ca=J.a;for(const g of GEV)if(g.q==='sf_batea'&&g.p)g.p.m.visible=true}
{const f=gi_accion;gi_accion=()=>SF.on?'¡Batea!':sf_puede()?'Batear':f();
 const u=usar;usar=function(){if(!jug||pausa)return;if(SF.on)return sf_swing();if(!cercaM()&&cartonDe()<0&&sf_puede())return sf_empieza();u()};
 const s=salta;salta=function(){SF.on?sf_swing():s()};const g=pega;pega=function(){SF.on?sf_swing():g()};
 const p=paso;paso=function(dt){if(SF.on)return sf_paso(dt);p(dt);if(!ESC)sf_juego(dt)};
 const m=matrices;matrices=function(){if(SF.on){sf_pinta(yo,SF.sw>0?cl((SF.t-SF.sw)/.3,0,1):0);const c=sf_m(1.5,-5.2),o=sf_p(SF_AM,SF_PT),y=piso(...sf_m(0,0));cam.position.set(c[0],y+2.35,c[1]);const b=SF.bola.position,se=SF.r&&SF.t>SF.ta+.12;if(se)cam.lookAt(b.x,Math.max(y+.6,b.y*.7+y*.3),b.z);else cam.lookAt(o[0],y+.9,o[1]);if(cam.fov!==46){cam.fov=46;cam.updateProjectionMatrix()}flecha.visible=haz.visible=false}m()}}
$('esc').addEventListener('pointerdown',e=>{if(!SF.on||pausa||e.target.closest('#bts')||e.target.closest('#joy')||e.target.closest('button'))return;e.stopPropagation();e.preventDefault();sf_swing()},true);
addEventListener('keydown',e=>{if(!SF.on||pausa||e.code!=='Escape')return;e.stopImmediatePropagation();e.preventDefault();sf_sale()},true);
window.softbol={SF,sf_empieza,sf_swing,sf_sale,sf_m,sf_p,SF_H,SF_AM,SF_PT};
