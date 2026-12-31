/* ---- el queso de la tienda de la esquina del Parque San Isidro (qs_): venta y el encargo de la vecina. El local: lau_tienda en 24-laureles.js ----
 Marco lau_TF: mostrador en b -5.85..-5.15, tabla en a 1.6 y balanza en a 2.5. Precios de libra y porción: los pidio el dueño; bollo y plátano son inventados.
 QS_D: todo lo que se dice, para grabar voces: t = tendero, v = vecina */
const QS_D={t:{hola:['Ese queso llegó hoy, y no está ni tan salao','Pruébelo sin compromiso… pero con plata'],cual:['¿Cuál era: duro, blandito o picado?'],listo:['Libra completa, y no le cobro el olor','Ahí va. Que no se lo gane el perro'],falta:['Con eso le alcanza pa’ olerlo']},
 v:{pide:{duro:'Tráeme una libra del duro, del que se ralla solo.',blandito:'Tráeme una libra del blandito, que ese ni se mastica.',picado:'Tráeme una libra del picado, el de huequitos, pa’ la arepa.'},da:'Toma la plata. ¡Y no te lo comas por el camino!',si:'¡Ese era! Ahora sí hay desayuno',no:'¡Ja! Ese no era, mijo. Pero con hambre todo es queso'}};
const QS_T=['duro','blandito','picado'],QS={an:-1,fn:null,G:null,k:0,v:null,n:0};
const QS_V=[['Queso costeño, una libra',9000,()=>{ti_fuerza(40);qs_fe(6)}],['Porción de queso',2000,()=>{ti_fuerza(12);qs_fe(3)}],['Bollo con queso',4000,()=>{ti_fuerza(30);gi_suma(.03,0);qs_fe(5)}],['Plátano con queso',5000,()=>{ti_fuerza(35);gi_suma(.03,0);qs_fe(5)}]];
const qs_fe=n=>{if(typeof feliz==='function')feliz(n,'comer')},qs_di=L=>L[QS.n++%L.length],qs_ten=()=>GE.find(p=>p.g&&p.g.qs&&p.m.visible);
const qs_habla=t=>{const p=qs_ten();if(p)globo('qst',t,'h',p.m,2.05)},qs_en=()=>!!(act&&act.m.qs);
/* quien atiende */
{const q=lau_TF().w(1.6,-6.15),g={x:q[0],z:q[1],a:lau_TF().r,q:'queso',qs:1,i:4100,o:{mujer:false,piel:2,camisa:'#f3efe6',pantalon:'#3d4450',gorra:'#2f62b8',azar:77}};g.op=gvO(g);GEV.unshift(g);QS.g=g}
/* con el cupo de gente lleno, el mas lejano le deja el puesto al tendero */
function qs_turno(){const g=QS.g;if(g.p||Math.hypot(g.x-J.x,g.z-J.z)>45||GE.length<(BAJO?26:60))return;let m=null,e=20;for(const p of GE){if(!p.g||gv_si(p.g)||p.g.p!==p||p.g.nb)continue;const d=Math.hypot(p.x-J.x,p.z-J.z);if(d>e){e=d;m=p}}if(m){S.remove(m.m);GE.splice(GE.indexOf(m),1);m.g.p=null}}
/* bloque, cuchillo, tajada, papel y aguja: se arman la primera vez que uno pide */
function qs_cosas(){if(QS.G)return QS.G;const F=lau_TF(),g=new T.Group(),m=(G,c)=>new T.Mesh(G,new T.MeshLambertMaterial({color:c})),q={g};g.position.set(F.x,F.y0,F.z);g.rotation.y=F.r;
 q.bl=m(box(.34,.17,.24),'#f6efd2');q.bl.position.set(1.66,1.125,-5.5);q.ta=m(box(.1,.17,.24),'#fbf6e2');q.pa=m(box(.24,.13,.2),'#c9a878');const k=q.cu=new T.Group(),h=m(box(.012,.06,.26),'#cfd6d9'),w=m(box(.025,.035,.12),'#3a2a1e');h.position.z=.1;w.position.z=-.09;k.add(h,w);q.ag=m(box(.012,.1,.01),'#c8242a');q.ag.geometry.translate(0,.045,0);q.ag.position.set(2.5,1.2,-5.32);g.add(q.bl,q.ta,q.pa,k,q.ag);q.ta.visible=q.pa.visible=k.visible=false;S.add(g);return QS.G=q}
/* corta (0-1,5 s), pesa (1,5-2,7) y envuelve (2,7-3,6) */
function qs_corta(fn){if(QS.an>=0)return;qs_cosas();QS.an=0;QS.tk=0;QS.fn=fn}
function qs_anima(dt){const q=QS.G;if(!q)return;q.g.visible=Math.hypot(J.x-lau_TF().x,J.z-lau_TF().z)<45;if(QS.an<0)return;const t=QS.an+=dt,co=t<1.5,k=co?Math.abs(Math.sin(t*6.3)):1;q.cu.visible=co;q.cu.position.set(1.47,1.08+k*.17,-5.52);
 q.ta.visible=t>.5&&t<2.7;q.bl.scale.x=t>.5&&t<3.6?.8:1;q.bl.position.x=t>.5&&t<3.6?1.69:1.66;const u=ss((t-1.5)/.35);q.ta.position.set(1.44+1.06*u,1.125+.09*u+.18*Math.sin(u*PI),-5.5);q.ag.rotation.z=t>1.85&&t<2.7?-.9*(1-Math.exp(-(t-1.85)*4)*Math.cos((t-1.85)*14)):0;
 q.pa.visible=t>=2.7;const v=ss((t-2.9)/.6);q.pa.position.set(2.5-v,1.24-.14*v,-5.5+.2*v);const n=t<1.5?t/.5|0:t<2.7?3:4;if(n!==QS.tk){QS.tk=n;bip(n<3?210:n===3?640:460,.06)}
 if(t>3.6){QS.an=-1;q.pa.visible=q.ta.visible=q.cu.visible=false;q.bl.scale.x=1;q.bl.position.x=1.66;const f=QS.fn;QS.fn=null;if(f)f()}}
{const f=hace;hace=function(p,dt){if(p.g.q!=='queso')return f(p,dt);const m=p.m,t=QS.an;m.rotation.y=p.a;m.quieto(reloj);if(t<0)return m.manos([-.13,1.04,.34],[.15,1.04,.34],1,.15);const k=Math.abs(Math.sin(t*6.3));t<1.5?m.manos([-.12,1.18+k*.15,.42],[.12,1.14,.42],1,.25):m.manos([.2,1.22,.42],[.42,1.2,.42],1,.2)}}
/* ---- pedir ---- */
function qs_pide(){if(QS.an>=0)return;const p=[J.x,J.z],b={n:'El tendero',p,r:3,no:'Ahora no'};
 if(qs_en()&&!act.i){const k=QS_T[QS.k%3];return ofrece({...b,t:'Queso '+k,l:QS_D.t.cual[0],ya:'Tú sabes cuál te encargaron',si:'Este',otro(){QS.k++;qs_pide()},ok(){qs_corta(()=>{qs_habla(qs_di(QS_D.t.listo));if(qs_en()){act.i=1;act.lleva=k;act.cp={x:J.x,z:J.z,a:J.a};ruta=null;aviso('Llevas una libra de queso '+k,'bien')}})}})}
 const v=QS_V[QS.k%QS_V.length];ofrece({...b,t:v[0],l:QS_D.t.hola[QS.k%2],pay:-v[1],si:'Comprar',otro(){QS.k++;qs_pide()},ok(){if(G.plata<v[1]){qs_habla(QS_D.t.falta[0]);aviso(v[0]+' vale '+cop(v[1])+'. No te alcanza','mal');bip(180);return}G.plata-=v[1];guarda();qs_corta(()=>{v[2]();guarda();qs_habla(qs_di(QS_D.t.listo));bip(990);aviso(v[0]+' por '+cop(v[1]),'bien')})}})}
{const f=ti_usa;ti_usa=function(p){return p.qs?qs_pide():f(p)}}
/* ---- la vecina ---- */
const QS_P=(()=>{let c=null;return()=>c||(c=mi_sitio(931,588))})();
function qs_empieza(k){act={m:{id:'queso',n:'El queso de la vecina',q:'La vecina',qs:1,pay:5000,fin:'¡Llegó el queso!',meta:()=>act.i?QS_P().slice(0,2):lau_TF().w(1.6,-4.5)},i:0,t:0,g:0,f:[],quiere:k,cp:{x:J.x,z:J.z,a:J.a}};destino=null;ruta=null;QS.k=Math.random()*3|0;mira();prox();bip(700);if(QS.v)globo('qsv',QS_D.v.da,'m',QS.v,2)}
function qs_vecina(){if(qs_en()){if(!act.i){globo('qsv',QS_D.v.pide[act.quiere],'m',QS.v,2);return}const si=act.lleva===act.quiere;if(!si){act.m.pay=2500;act.m.fin='Ese no era, pero pagó la mitad'}globo('qsv',si?QS_D.v.si:QS_D.v.no,'m',QS.v,2);fin(true);qs_fe(si?6:3);return}
 const k=QS_T[Math.random()*3|0];ofrece({t:'El queso de la vecina',n:'La vecina',l:QS_D.v.pide[k]+' Es en la tienda de la esquina.',pay:5000,ya:'Acuérdate de cuál es. ¿Le haces el favor?',p:QS_P().slice(0,2),r:5,ok:()=>qs_empieza(k)})}
const qs_cerca=()=>QS.v&&QS.v.visible&&J.pie&&!J.cae&&!ESC&&!MI.of&&(!act||qs_en())&&Math.hypot(QS_P()[0]-J.x,QS_P()[1]-J.z)<2.4;
{const f=paso;paso=function(dt){f(dt);if(!jug)return;qs_anima(dt);if((QS.tn=(QS.tn||0)-dt)<0){QS.tn=.4;qs_turno();if(!QS.G&&Math.hypot(J.x-lau_TF().x,J.z-lau_TF().z)<30)qs_cosas()}const P=QS_P(),d=Math.hypot(P[0]-J.x,P[1]-J.z);if(d>95){if(QS.v)QS.v.visible=false;return}if(!QS.v){QS.v=gePersona({mujer:true,edad:'mayor',piel:1,camisa:'#7a5fa8',falda:'#3a4660',azar:53});S.add(QS.v)}const m=QS.v;m.visible=true;m.position.set(P[0],piso(P[0],P[1]),P[1]);m.rotation.y+=angd(d<8?Math.atan2(J.x-P[0],J.z-P[1]):P[2],m.rotation.y)*Math.min(1,dt*5);m.quieto(reloj+2);if(d>4&&d<16&&!act&&!ESC)m.saluda((reloj%2.4)/2.4)};
 const a=gi_accion;gi_accion=()=>{const x=a();return x?x:qs_cerca()?(qs_en()&&act.i?'Entregar':'Hablar'):''};
 const u=usar;usar=function(){if(jug&&!pausa&&!cercaM()&&!a()&&qs_cerca())return qs_vecina();u()};
 const l=mi_letra;mi_letra=function(M){if(!qs_en())return l(M);const x=$('dej');txt('o1',act.i?'Llévale el queso a la vecina':'Pide el queso en la tienda de la esquina');txt('o2',M?'a '+metros(faltan(Math.hypot(M[0]-J.x,M[1]-J.z))):'');txt('reloj','');if(x.hidden)x.hidden=false};
 const o=mi_otra;mi_otra=function(q){if(!q.m.qs)return o(q);act=q;ruta=null;mira()}}
if(typeof MP_SEC!=='undefined'){const f=MP_SEC[0];MP_SEC[0]=()=>{const s=f();s.L.push({k:'m_queso',ic:'tienda',n:'El queso de la vecina',d:'Compra una libra del queso que ella pide y llévasela',pay:'+'+cop(5000),min:'2 minutos',ya:!!G.h.queso,vez:mp_veces(G.h.queso),b:'Ir ya',p:[QS_P()[0],QS_P()[1],'La vecina'],s:()=>{const P=QS_P();return mp_frente({x:P[0],z:P[1],a:P[2]})}});return s}}
window.queso={QS,QS_D,QS_V,qs_pide,qs_vecina,qs_empieza,QS_P};
