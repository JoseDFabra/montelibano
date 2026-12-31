/* ---- Jugui Frutty (24-sb16.js): se pide jugo en la barra y se toma con vaso y pitillo ---- */
const JG={t:0,m:null,k:null,vez:0};
/* id, nombre, precio, color, lo que dice */
const JG_S=[['corozo','Jugo de corozo',3000,'#8a1f3a','¡Corozo helado! Me volvió el alma al cuerpo'],['mango','Jugo de mango',3500,'#f0a020','Este mango lo bajaron hoy mismo del palo'],['maracuya','Jugo de maracuyá',3500,'#e8c228','¡Ay, qué ácido tan sabroso!'],['guayaba','Jugo de guayaba',3000,'#ef8a86','Guayaba con leche: esto es otra vida'],['mora','Jugo de mora',4000,'#5a2050','Me dejó los dientes morados, pero feliz'],['nispero','Jugo de níspero',4500,'#b98a5c','¡Níspero! Como el de mi abuela']];
const JG_P=(()=>{if(!C6_JU)return null;const p=C6_JU.p(C6_BAR[0],C6_BAR[1]+.35);return{x:p[0],z:p[1],a:C6_JU.s.r+Math.PI}})();
if(JG_P){const g=(a,b,r,q,i,o)=>{const p=C6_JU.p(a,b);GEV.unshift({x:p[0],z:p[1],a:C6_JU.s.r+r,q,i,o})};g(C6_BAR[0]+.4,C6_BAR[1]-1.7,0,'atiende',3130,{mujer:true,piel:1,camisa:'#3f9a4a',pantalon:'#23262a',peinado:'cola'});if(!BAJO)g(-1.9,-2.3,.4,'conversa',3131,{mujer:false,piel:2,camisa:'#f0c52e',pantalon:'#2f4a6d'})}
const jg_cerca=()=>JG_P&&!RO.on&&JG.t<=0&&J.pie&&!J.cae&&!SA.aire&&!ESC&&Math.hypot(J.x-JG_P.x,J.z-JG_P.z)<2.2;
function jg_pide(){abreTienda({titulo:'Jugui Frutty',sitio:JG_P,verbo:'Pedir jugo',nota:'',exito:null,secciones:[{n:'Jugos',foco:'cuerpo',items:JG_S.map(q=>({id:q[0],n:q[1],d:'Te refresca y recupera un corazón',precio:q[2],cols:[q[3]]}))}],tiene:()=>false,puesto:()=>false,prueba(){},pone(s,id){JG.k=JG_S.find(q=>q[0]===id);cierraTienda();jg_toma()}})}
function jg_toma(){const k=JG.k;if(!JG.m){JG.m=new T.Group();JG.v=new T.Mesh(new T.CylinderGeometry(.052,.04,.17,12,1,true),new T.MeshLambertMaterial({color:'#ffffff',transparent:true,opacity:.35,side:T.DoubleSide}));JG.j=new T.Mesh(new T.CylinderGeometry(.049,.039,.15,12),new T.MeshLambertMaterial({color:'#fff'}));JG.j.geometry.translate(0,.075,0);JG.j.position.y=-.08;const p=new T.Mesh(new T.CylinderGeometry(.007,.007,.27,6),new T.MeshLambertMaterial({color:'#d8342b'}));p.position.set(.015,.08,-.012);p.rotation.x=-.16;JG.m.add(JG.j,JG.v,p)}
 if(JG.m.parent!==yo.cuerpo)yo.cuerpo.add(JG.m);JG.j.material.color.set(k[3]);JG.m.visible=true;JG.t=5;calor=0;tCal=0;if(vidas<4){vidas++;tCura=0;pintaVidas()}else gi_suma(.008,0);guarda();aviso(k[1]+' por '+cop(k[2]),'bien')}
/* la vendedora siempre sale: si el cupo de gente esta lleno, le cede el puesto quien este mas lejos */
const jg_v=GEV.find(g=>g.i===3130);let jg_n=0;
function jg_turno(dt){if((jg_n-=dt)>0||!jg_v)return;jg_n=1;if(jg_v.p||Math.hypot(J.x-jg_v.x,J.z-jg_v.z)>40||GE.length<(BAJO?26:60))return;let m=null,e=22;for(const p of GE){if(!p.g||gv_si(p.g)||p.g===jg_v||p.g.p!==p)continue;const d=Math.hypot(p.x-J.x,p.z-J.z);if(d>e){e=d;m=p}}if(m){S.remove(m.m);GE.splice(GE.indexOf(m),1);m.g.p=null}}
function jg_paso(dt){jg_turno(dt);if(JG.t<=0)return;const a=JG.t;JG.t-=dt;for(const s of[4,2.9,1.8])if(a>s&&JG.t<=s)bip(240,.05,'sine');if(a>.6&&JG.t<=.6)globo('jg',JG.k[4],'yo',yo,2.05);if(JG.t<=0||J.cae||!J.pie||ESC){JG.t=0;JG.m.visible=false}}
/* va del pecho a la boca tres veces, y el jugo baja */
function jg_mano(){const t=5-JG.t,k=ss(cl(t*2.5,0,1))*ss(cl(JG.t*2.5,0,1)),s=ss(cl(Math.sin(t*2.6-1)*2.2,0,1)),x=-.1+.07*s,y=1.2+.2*s,z=.3-.09*s;JG.m.position.set(x,y,z);JG.m.rotation.set(-.12*s,0,0);JG.j.scale.y=Math.max(.04,1-t/4.4);yo.manos([x-.03,y-.03,z],null,k,-.05*s)}
{const f=gi_accion;gi_accion=()=>jg_cerca()&&!SF.on&&!GIM.on?'Pedir jugo':f();
 const u=usar;usar=function(){if(jug&&!pausa&&!cercaM()&&cartonDe()<0&&!GIM.on&&!SF.on&&jg_cerca())return jg_pide();u()};
 const p=paso;paso=function(dt){p(dt);jg_paso(dt)};const m=matrices;matrices=function(){if(JG.t>0&&JG.m)jg_mano();m()}}
window.jugui={JG,JG_P,jg_pide,jg_toma,jg_cerca};
