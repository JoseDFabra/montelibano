/* ---- red de calles: nodos y tramos para trafico, policia, gente y ruta ---- */
const ND=[],ED=[],CRZ=[];/* CRZ: cruces [tramo i, tramo j, metros en i, metros en j] para la ruta (41-ruta.js) */
/* TSEG: las mismas calles, en el mismo orden, para lo que rueda. Los trazos que se devuelven sobre si mismos (dobleces de menos de 15 m) quedan de largo cero: el dibujo no cambia, pero ningun carro da esa vuelta contra las casas. NO_RUEDA: no pasan carros */
const ND_FINO=[[242,328.5]/* las dos Carrera 8 no se topan de frente: dos cruces, no uno */,[2301,-655,34]/* glorieta */],NO_RUEDA=[[1582.3,-461.6]/* Paimana: es el puente de a pie */],TSEG=SEG.map(s=>({...s}));
{const pon_=(s,a,b)=>{s.a=a;s.b=b;s.L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(s.L>.01){s.ux=(b[0]-a[0])/s.L;s.uz=(b[1]-a[1])/s.L}else s.L=0};
 for(let i=1;i<TSEG.length;i++){const p=TSEG[i-1],s=TSEG[i],q=TSEG[i+1];if(p.ci!==s.ci||s.L>15||!s.L||!p.L||p.ux*s.ux+p.uz*s.uz>-.5)continue;if(q&&q.ci===s.ci){const m=[(s.a[0]+s.b[0])/2,(s.a[1]+s.b[1])/2];pon_(p,p.a,m);pon_(s,m,m);pon_(q,m,q.b)}else pon_(s,s.a,s.a)}
 for(const s of TSEG)if(NO_RUEDA.some(p=>Math.hypot((s.a[0]+s.b[0])/2-p[0],(s.a[1]+s.b[1])/2-p[1])<1))s.L=0}
{const cortes=TSEG.map(s=>[0,s.L]);
 TSEG.forEach((s,i)=>TSEG.forEach((q,j)=>{if(j<=i||!s.L||!q.L||s.ci===q.ci&&Math.abs(s.i-q.i)<2)return;
  const dx=q.a[0]-s.a[0],dz=q.a[1]-s.a[1],lej=s.L+q.L+40;if(dx>lej||dx<-lej||dz>lej||dz<-lej)return;const k=s.ux*q.uz-s.uz*q.ux;
  if(Math.abs(k)>.12){const t=(dx*q.uz-dz*q.ux)/k,u=(dx*s.uz-dz*s.ux)/k,m=q.w/2+5,n=s.w/2+5;if(t>-m&&t<s.L+m&&u>-n&&u<q.L+n){cortes[i].push(cl(t,0,s.L));cortes[j].push(cl(u,0,q.L));CRZ.push([i,j,t,u])}}}));
 const CN=new Map(),nodo=(x,z)=>{let b=null,e=ND_FINO.some(q=>Math.hypot(q[0]-x,q[1]-z)<(q[2]||9))?3:8;const X=Math.floor(x/8),Z=Math.floor(z/8);for(let i=X-1;i<=X+1;i++)for(let j=Z-1;j<=Z+1;j++)for(const n of CN.get(i*1e4+j)||[]){const d=Math.hypot(n.x-x,n.z-z);if(d<e){e=d;b=n}}if(b)return b;const n={x,z,v:[],k:ND.length},k=X*1e4+Z;ND.push(n);CN.has(k)?CN.get(k).push(n):CN.set(k,[n]);return n};
 TSEG.forEach((s,i)=>{if(!s.L)return;const c=cortes[i].sort((a,b)=>a-b);let p=null;for(const t of c){const n=nodo(s.a[0]+s.ux*t,s.a[1]+s.uz*t);(n.pt||(n.pt=[])).push([s.a[0]+s.ux*t,s.a[1]+s.uz*t,s]);if(p&&p!==n&&!p.v.some(q=>q.n===n)){const L=Math.hypot(n.x-p.x,n.z-p.z),A={a:p,n,L,w:s.w,s},B={a:n,n:p,L,w:s.w,s};A.r=B;B.r=A;p.v.push(A);n.v.push(B);ED.push(A)}p=n}});
 /* un nudo junta varios cortes a menos de 8 m: se pone donde de verdad se cruzan los ejes (minimos cuadrados), para que ningun tramo se corra de su calle */
 for(const n of ND){const e=.004;let A=0,B=0,D=0,X=0,Z=0,mx=0,mz=0;for(const[x,z,s]of n.pt){mx+=x/n.pt.length;mz+=z/n.pt.length;const u=-s.uz,v=s.ux,k=u*s.a[0]+v*s.a[1];A+=u*u;B+=u*v;D+=v*v;X+=u*k;Z+=v*k}A+=e;D+=e;X+=e*mx;Z+=e*mz;const q=A*D-B*B;let x=(X*D-Z*B)/q,z=(A*Z-B*X)/q;const d=Math.hypot(x-mx,z-mz);if(d>9){x=mx+(x-mx)*9/d;z=mz+(z-mz)*9/d}n.x=x;n.z=z;n.pt=null;}
 for(const e of ED){e.L=e.r.L=Math.hypot(e.n.x-e.a.x,e.n.z-e.a.z)||.01}
 /* quedarse con la red conectada a la plaza */
 let o=ND[0],e=1e9;for(const n of ND){const d=Math.hypot(n.x,n.z);if(d<e){e=d;o=n}}const v=new Set([o]),c=[o];while(c.length)for(const q of c.pop().v)if(!v.has(q.n)){v.add(q.n);c.push(q.n)}ND.forEach(n=>n.ok=v.has(n))}
/* estorba a los carros? un poste junto a una curva queda dentro de lo que barre el tramo recto de la red */
const enRueda=(x,z,m=.25)=>ED.some(e=>{if(Math.abs(x-e.a.x)>e.L+9||Math.abs(z-e.a.z)>e.L+9)return false;const u=(e.n.x-e.a.x)/e.L,v=(e.n.z-e.a.z)/e.L,t=(x-e.a.x)*u+(z-e.a.z)*v;return t>-1&&t<e.L+1&&Math.abs((z-e.a.z)*u-(x-e.a.x)*v)<e.w/2+m});
const nodoDe=(x,z)=>{let b=null,e=1e9;for(const n of ND){if(!n.ok)continue;const d=Math.hypot(n.x-x,n.z-z);if(d<e){e=d;b=n}}return b};
const enCalle=(x,z)=>{let m=null,e=1e9;for(const s of SEG){const t=cl((x-s.a[0])*s.ux+(z-s.a[1])*s.uz,0,s.L),X=s.a[0]+s.ux*t,Z=s.a[1]+s.uz*t,d=Math.hypot(x-X,z-Z);if(d<e){e=d;m=[X,Z,s]}}return m};
/* distancias desde un destino a todos los nodos */
function dist(x,z){const o=nodoDe(x,z),D=new Map([[o,0]]),H=monton();H.mete(0,o);while(H.n){const d=H.k(),n=H.saca();if(d>D.get(n))continue;for(const q of n.v){const e=d+q.L;if(!(D.get(q.n)<=e)){D.set(q.n,e);H.mete(e,q.n)}}}return D}
/* monticulo binario: siempre entrega primero lo mas cercano */
function monton(){const K=[],V=[];return{get n(){return K.length},k:()=>K[0],mete(k,v){let i=K.length;while(i){const p=i-1>>1;if(K[p]<=k)break;K[i]=K[p];V[i]=V[p];i=p}K[i]=k;V[i]=v},saca(){const v=V[0],k=K.pop(),w=V.pop(),n=K.length;if(n){let i=0;for(;;){let c=2*i+1;if(c>=n)break;if(c+1<n&&K[c+1]<K[c])c++;if(K[c]>=k)break;K[i]=K[c];V[i]=V[c];i=c}K[i]=k;V[i]=w}return v}}}
const carril=w=>w>15?5.2:w*.24;
/* PISOS por cuadros de 32 m, en el mismo orden: el primero que contiene el punto manda */
const PIM=new Map();let pi_n=0;
function pisoAlto(x,z){const n=PISOS.length;if(n!==pi_n){if(n<pi_n){PIM.clear();pi_n=0}for(;pi_n<n;pi_n++){const b=PISOS[pi_n],R=Math.min(45,Math.hypot(b.w,b.d)+.1);for(let i=Math.floor((b.x-R)/32);i<=Math.floor((b.x+R)/32);i++)for(let j=Math.floor((b.z-R)/32);j<=Math.floor((b.z+R)/32);j++){const k=ce_k(i,j),L=PIM.get(k);L?L.push(b):PIM.set(k,[b])}}}
 const L=PIM.get(ce_k(Math.floor(x/32),Math.floor(z/32)));if(L)for(let i=0;i<L.length;i++){const b=L[i];if(Math.abs(b.x-x)<45&&Math.abs(b.z-z)<45&&dentro(b,x,z,0))return b.m?b.y+b.m*((x-b.x)*b.s+(z-b.z)*b.c):b.y/* m: rampa a lo largo del fondo */}return null}
const piso=(x,z)=>{const h=pisoAlto(x,z);if(h!==null)return h;const k=x>-60&&x<80&&z>-80&&z<90?altoPlaza(x,z):null;if(k!==null&&k!==undefined)return k;const c=calleCerca(x,z);return alt(x,z)+(c&&c.d>0&&c.d<ANDEN?HAND:.05)};
/* NIV: niveles superpuestos (segundos pisos y escaleras): como PISOS pero con otro piso debajo; m = pendiente a lo largo del fondo. Se pisa el mas alto que no pase de los pies + 0,6 m. NIV.r = lo pisado es rampa */
function nivel(x,z,y,g){NIV.r=0;for(let i=0;i<NIV.length;i++){const b=NIV[i],u=x-b.x,v=z-b.z;if(u>17||u<-17||v>17||v<-17||!dentro(b,x,z))continue;const h=b.m?b.y+b.m*(u*b.s+v*b.c):b.y;if(h>g&&h<=y+.6){g=h;NIV.r=b.m?1:0}}return g}
const pisoPie=(x,z,y)=>nivel(x,z,y,piso(x,z));
/* ---- estado ---- */
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}};
let G={plata:30000,m:0};try{G=Object.assign(G,JSON.parse(LS('mtl3')||'{}'))}catch(e){}
/* partidas viejas (historia en fila, G.m = cuantas) pasan a G.h (favores hechos); G.propia = moto comprada, G.cu = cuaderno, G.si = sitios, G.mk = marcas del mirador */
const mi_sana=g=>{if(!g.h){const m=+g.m||0;g.h={};['cartones','moto','cobro','maqueta','bocachico','mangos','pico','carrera','vuelta'].forEach((k,i)=>{if(i<m)g.h[k]=1});if(m>=9)g.propia=1}for(const k of['cu','si','mk'])g[k]=g[k]||{};g.v=6;return g};mi_sana(G);
const guarda=()=>LS('mtl3',JSON.stringify(G)),cop=n=>'$'+n.toLocaleString('es-CO');
const J={x:-16,z:-9,a:2.4,v:0,pie:true,veh:null,cae:null,lean:0,paso:0,y:0,yv:0,pit:0};
let act=null,sig=null,jug=false,pausa=false,listo=true,tMsg=0,tSub=0,ulV=-99,reloj=0,mudo=false;
let ca=2.4,cp=.22,giroT=0,calor=0,tCal=0,nCal=0,golpeT=0,bus=0,lejosT=0,cercaT=0,temb=0,tGol=0,tPito=0;
const motoOk=()=>true;/* siempre hay moto: prestada o propia */
/*VOCES*/
/* ---- frases ---- */
const F={calor:['¡Oh, qué calor!','¡Erda, qué calor tan bravo!','¡Ajá, y este sol qué!','Me voy a derretir, mi hermano'].map(t=>['yo',t]),
 moto:['yo','¿Mamaqué? … ¿Moto?'],pasa:['m','Ajá, mi amor, llévame al puerto, que se me va la chalupa'],lento:[['m','¡Erda, mi llave, más despacio!'],['m','¡Ay, Dios mío, este nos va a matar!']],gracias:['m','Gracias, mi amor. Dios te lo pague'],
 hola:[['h','¡Ajá, y entonces!'],['m','¿Qué más, pues?'],['h','¡Eche, qué más, mi vale!'],['m','¿Pa dónde vas con este sol?']],ojo:[['h','¡Ey, mira por dónde vas!'],['m','¡Oye, respeta el andén!']],golpe:[['h','¡Eche, qué te pasa!'],['m','¡Policía, policía!']],
 jugo:['yo','¡Ahora sí, qué frescura!'],carton:['yo','Listo, esta ya no quema'],ayer:['h','Juan, mi vale, no tengo plata hoy. Ven mañana'],ayerM:['h','Juana, mi vale, no tengo plata hoy. Ven mañana'],paga1:['m','Toma, mi amor, tu cuota del día'],paga2:['h','Ahí está completo. Cuéntalo, cuéntalo'],noesta:['m','Dice que te diga que no está'],alto:['h','¡Quieto ahí!']};
const esq=(x,z)=>{const n=nodoDe(x,z);return[n.x,n.z]},cll=(x,z)=>{const q=enCalle(x,z);return[q[0],q[1]]};
const PM=[[-22,2],[-9,13],[13,16],[24,1],[15,-24],[2,-37]].map(([x,z])=>{const q=enCalle(x,z),d=Math.hypot(q[0],q[1])||1,o=q[2].w/2-.75;return[q[0]-q[0]/d*o,q[1]-q[1]/d*o,Math.atan2(-q[0],-q[1])]});
const COLE=()=>LUGAR.colegio?cll(...LUGAR.colegio):cll(480,460);
/* favores: uno decide si los hace, en el orden que quiera, y se repiten. Sin limite de tiempo; tope = meta en segundos que da propina (rap), nunca hace perder. La gente que los da esta en 54-misiones.js */
const MIS=[
 {id:'cartones',n:'Cartones pa las motos',q:'Don Rafa',v:['h','El sol pone esas sillas como una plancha. Ponle un cartón a cada moto y te ganas algo'],en:cll(-26,2),pay:6000,jun:PM.slice(0,4),car:1,o:'Ponle cartón a las motos',fin:'¡Quedaron fresquitas!'},
 {id:'moto',n:'¿Mamaqué? ¿Moto?',q:'Don Rafa',v:['h','Te presto mi moto. Hazte unas carreras y me la cuidas'],en:cll(-26,2),pay:8000,ps:[{o:'Recoge a Doña Carmen frente a la catedral',p:cll(12,33),di:'moto',cli:'m'},{o:'Llévala al puerto, por la Carrera 4',p:cll(180,-238),c:'persona',al:'pasa',di:'gracias'}],fin:'¡Ya eres mototaxista!'},
 {id:'cobro',n:'El cobradiario',cob:1,q:'El del cobro',v:['h','Hoy cobras tú. Son tres clientes, y no te dejes echar cuento'],en:cll(-26,2),pay:12000,ps:[{o:'Primer cliente, en el mercado viejo',p:cll(-234,60),di:'paga1',cli:'m'},{o:'Segundo cliente, en la Calle 13',p:cll(-360,215),di:'ayer',cli:'h'},{o:'Último cliente, por la Vía a Montelíbano',p:cll(20,300),di:'paga2',cli:'h'}],fin:'¡Buen cobro!'},
 {id:'maqueta',n:'La maqueta',q:'Doña Carmen',v:['m','Al pelao se le quedó la maqueta y la entrega es ya. Llévala al colegio sin dañarla'],en:cll(22,-20),pay:10000,gol:3,rom:'Se dañó la maqueta',ps:[{o:'Recoge la maqueta en su casa, al lado del parque',p:cll(-376,483)},{o:'Llévala al colegio de la Avenida de los Estudiantes',p:COLE(),c:'caja'}],fin:'¡Sacó cinco!'},
 {id:'bocachico',n:'Bocachico fresco',q:'La vendedora',v:['m','Llegó bocachico del San Jorge. Reparte tres pedidos mientras está frío'],en:cll(80,-105),pay:12000,ps:[{o:'Recoge el bocachico en el puerto',p:cll(180,-238)},{o:'Primer pedido, frente a la alcaldía',p:cll(-36,112),c:'caja'},{o:'Segundo pedido, en el mercado viejo',p:cll(-234,60),c:'caja'},{o:'Último pedido, en la Calle 17 junto al río',p:cll(-250,-138),c:'caja'}],fin:'¡Todo entregado!'},
 {id:'mangos',n:'Mangos del parque',q:'Doña Carmen',v:['m','Se cayeron los mangos del parque. Recógeme cuatro antes de que se los lleven'],en:cll(22,-20),pay:6000,jun:[[-375,511],[-355,529],[-380,535],[-360,517]],o:'Recoge los mangos a pie',fin:'¡Qué mangos tan buenos!'},
 {id:'pico',n:'El picó no se toca',q:'El DJ',v:['h','Hay verbena en la loma. Ese picó tiene que llegar entero: tres golpes y se daña'],en:cll(-90,20),pay:15000,gol:3,rom:'Se dañó el picó',ps:[{o:'Carga el picó en el mercado viejo',p:cll(-234,60)},{o:'Llévalo a la verbena, en la Cancha Teresa Sierra',p:cll(300,255),c:'pico'}],fin:'¡Se prendió la verbena!'},
 {id:'carrera',n:'Carrera en la avenida',q:'Los del taller',v:['h','Ida y vuelta por la avenida en dos minutos. A que no eres capaz'],en:cll(560,350),tope:120,pay:10000,ps:[[400,590],[330,705],[400,590],[555,360]].map((p,i)=>({o:`Punto ${i+1} de 4`,p:cll(...p)})),fin:'¡Ida y vuelta!'},
 {id:'vuelta',n:'La vuelta al centro',q:'El mototaxista',v:['h','Si le das la vuelta al centro en minuto y medio, te completo pa tu moto'],en:cll(-26,2),tope:90,pay:10000,ps:[[84,-140],[180,-60],[200,75],[60,72],[-88,23]].map((p,i)=>({o:`Punto ${i+1} de 5`,p:esq(...p)})),fin:'¡Vuelta completa!'}];
const LUG=[['a la plaza',[10,30]],['a la catedral',[12,33]],['al puerto',[180,-238]],['al mercado viejo',[-234,60]],['a la Central de Abastos',[150,265]],['a la Cancha Teresa Sierra',[300,255]],['a la alcaldía',[-36,112]],['a la Avenida de los Estudiantes',[600,290]],['a la Carrera 1A',[-540,60]],['al colegio',COLE()]].map(([n,p])=>[n,cll(...p)]);
/* sig = sugerencia suave (el primer favor sin hacer); nunca obliga a nada */
const prox=()=>{sig=MIS.find(m=>!G.h[m.id])||MIS[0];ruta=null};
const msg=t=>{$('msg').textContent=t;$('msg').classList.add('v');tMsg=2.8};
const azar=(k,c=7)=>{if(reloj-ulV>c)habla(F[k][Math.random()*F[k].length|0])};
/* a donde hay que ir ahora; null en paseo libre */
const metaFinal=()=>{if(!act||act.m.mira)return null;if(act.m.meta)return act.m.meta();const mv=J.veh||VM;if(J.pie&&act.m.ps&&mv)return[mv.x,mv.z];if(act.m.jun){let b=null,e=1e9;act.m.jun.forEach((p,i)=>{const d=Math.hypot(p[0]-J.x,p[1]-J.z);if(act.f[i]&&d<e){e=d;b=p}});return b||(act.m.car?cf_meta():null)}return act.m.ps[act.i].p};
/* ---- objetos del jugador y de mision ---- */
let moto,yo,yoM,cargas,clis,haz,flecha,mangos,cartones,PO,TR=[],GE=[],JU=[];
function creaCosas(){const m=G.s==='m',tipo=m?{mujer:true,piel:1,camisa:'#ffc928',pantalon:'#2f4a6d'}:{piel:1,camisa:'#fff6df',pantalon:'#2f4a6d',sombrero:true},fuera=o=>o&&o.parent&&o.parent.remove(o);
 if(yo){S.remove(yo);fuera(yoM);for(const k in cargas)fuera(cargas[k])}
 yo=gePersona(tipo);S.add(yo);moto=geMoto(G.propia?G.motoC||'#1c4fa0':'#d8342b',{tipo:G.propia&&VH.T[G.motoT]?G.motoT:'trabajo'});yoM=gePersona(tipo);yoM.sentado(true);
 cargas={persona:gePersona({mujer:true,piel:2,camisa:'#c94f8a',falda:'#6a3b7a'}),caja:geCaja(),pico:gePico()};cargas.persona.sentado('atras');const A=moto.asiento;cargas.persona.position.set(A[0],A[1],A[2]-.42);cargas.caja.position.set(0,.88,-.72);cargas.pico.position.set(0,.86,-.78);for(const k in cargas)cargas[k].visible=false;
 {const v=VM;daMoto(...(v?[v.x,v.z,v.a]:mi_orilla(...INICIO)))}
 if(!J.pie&&J.veh)J.veh.m.add(yoM);ponCargas(J.veh)}
function ponCargas(v){for(const k in cargas){const c=cargas[k];if(v&&v.tp==='moto'){v.m.add(c);if(k!=='persona')c.position.y=(v.m.D?v.m.D.cj:.88)-(k==='pico'?.02:0)}else if(c.parent)c.parent.remove(c)}}
function daMoto(x,z,a){const era=!J.veh||J.veh===VM;if(VM){S.remove(VM.m);VEHS.splice(VEHS.indexOf(VM),1)}S.add(moto);VM=suelto(moto,'moto',x,z,a);if(era)J.veh=VM;ponCargas(J.veh)}
function creaMundo(){
 creaCosas();
 clis={h:gePersona({piel:2,camisa:'#6aa7d8',pantalon:'#5b4a3a',sombrero:true}),m:gePersona({mujer:true,piel:0,camisa:'#ef9fb0',falda:'#8b3f6b'})};for(const k in clis){clis[k].visible=false;S.add(clis[k])}
 haz=new T.Mesh(new T.RingGeometry(1.5,1.85,28).rotateX(-PI/2).translate(0,.12,0),new T.MeshBasicMaterial({color:0xffc928,transparent:true,opacity:.6,depthWrite:false,side:T.DoubleSide}));haz.pico=new T.Mesh(new T.ConeGeometry(.3,.55,4).rotateX(PI),new T.MeshBasicMaterial({color:0xffc928,fog:false}));haz.add(haz.pico);S.add(haz);
 {const g=new T.Shape();[[0,.34],[.3,-.12],[.18,-.2],[0,.08],[-.18,-.2],[-.3,-.12]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));flecha=new T.Mesh(new T.ShapeGeometry(g).rotateX(-PI/2).rotateY(PI),new T.MeshBasicMaterial({color:0xffc928,transparent:true,opacity:.6,depthWrite:false,side:T.DoubleSide}))}S.add(flecha);
 mangos=[0,1,2,3,4,5].map(()=>{const m=geMango();m.visible=false;S.add(m);return m});
 const cm=['#2b8a7c','#ffc928','#1d2a3a','#d8342b','#6aa7d8','#e9ecee'];
 cartones=PM.map(([x,z,a],i)=>{const m=geMoto(cm[i],{tipo:['trabajo','semi','auto'][i%3]});m.position.set(x,piso(x,z),z);m.rotation.y=a+.25;S.add(m);const c=geCarton();c.position.set(0,(m.silla||.848)-.008,-.3);m.add(c);c.moto=m;c.visible=false;return c});
 creaFavores();
 for(const[x,z]of[[-20,-14],[30,-18],[40,70],[-60,110],[170,-225],[-220,55],[140,255],[590,300]]){const q=enCalle(x,z),l=(x-q[0])*-q[2].uz+(z-q[1])*q[2].ux>0?1:-1,o=q[2].w/2+.85,X=q[0]-q[2].uz*l*o,Z=q[1]+q[2].ux*l*o,c=geCarrito(),a=Math.atan2(q[0]-X,q[1]-Z);c.position.set(X,piso(X,Z),Z);c.rotation.y=a;S.add(c);choca(X,Z,1.5,1,a);JU.push([X,Z]);LEJOS.push({m:c,x:X,z:Z})}
 const nt=BAJO?22:42;for(let i=0;i<nt;i++)TR.push(creaTR({},i));parqueadas();creaSemaforos();
 const ng=BAJO?14:32,cam=['#d8342b','#ffc928','#4fb0a5','#ef9fb0','#fff8ea','#6aa7d8','#9ccb6b','#f2b26b'];
 for(let i=0;i<ng;i++){const mu=i%2===1,m=gePersona(i%6===4?{mujer:mu,piel:i%4,uniforme:'estudiante',morral:true}:{mujer:mu,piel:(i*7)%4,camisa:cam[i%8],[mu&&i%4===1?'falda':'pantalon']:['#2f4a6d','#5b4a3a','#6a3b7a'][i%3],sombrero:!mu&&i%4===0,gorra:!mu&&i%4===2?'#1c4fa0':''});S.add(m);GE.push({m,mu,e:null,t:0,v:1+rnd()*.5,l:i%2?1:-1,ox:0,oz:0,f:rnd()*6,ko:0,x:0,z:0,a:0})}
 for(const[x,z,a]of EST.agentes||[]){const m=gePersona({piel:2,uniforme:'policia'});m.position.set(x,piso(x,z),z);m.rotation.y=a;S.add(m);GE.push({m,fijo:1,pol:1,x,z,a,ox:0,oz:0,f:0,ko:0})}
 for(const[u,v,a,mu,c]of[[14,1.4,.6,1,'#ef9fb0'],[15.2,2.2,-2.4,0,'#6aa7d8'],[27,-3.2,1,0,'#ffc928'],[36,1.8,2.4,1,'#9ccb6b'],[37.1,1.1,-.8,1,'#d8342b'],[56,-3,1.2,0,'#fff8ea']]){if(BAJO&&u>30)continue;const[x,z]=pz_W(u,v),m=gePersona({mujer:!!mu,piel:(u|0)%4,camisa:c,[mu?'falda':'pantalon']:'#5b4a3a',sombrero:!mu&&u>50});m.position.set(x,piso(x,z),z);S.add(m);GE.push({m,mu:!!mu,fijo:1,x,z,a,ox:0,oz:0,f:0,ko:0})}
 if(HOSP)for(const[x,z,a,q]of HOSP.agentes){const m=gePersona({mujer:q!=='doctor',piel:q==='doctor'?1:3,camisa:q==='doctor'?'#f7f9fa':'#7fc4c9',pantalon:q==='doctor'?'#2f4a6d':'#7fc4c9'});m.position.set(x,piso(x,z),z);m.rotation.y=a;S.add(m);GE.push({m,mu:q!=='doctor',fijo:1,x,z,a,ox:0,oz:0,f:0,ko:0})}
 PO=[0,1].map(creaPO)}
/* una moto de la policia con su agente y las dos luces */
function creaPO(){const m=geMoto('#2f8a4a',{policia:true}),p=gePersona({piel:2,uniforme:'policia'});p.sentado(true);p.position.set(...m.asiento);m.add(p);const l=[-1,1].map(s=>{const q=new T.Mesh(box(.16,.16,.16),new T.MeshBasicMaterial({color:0xff2222}));q.position.set(s*.2,1.12,-.9);m.add(q);return q});m.visible=false;S.add(m);return{m,l,x:0,z:0,a:0,n:null}}
const cont=()=>{};
/* ---- misiones ---- */
function inicia(m){MI.rein=null;act={m,i:0,t:0,g:0,f:(m.jun||[]).map(()=>true),cp:{x:J.x,z:J.z,a:J.a}};if(m.car){cartones.forEach((c,i)=>c.visible=i>=m.jun.length);for(const v of VEHS)if(v.pm!==undefined&&v.pm<m.jun.length&&!(v===J.veh&&!J.pie)){[v.x,v.z,v.a]=PM[v.pm];v.a+=.25;v.tum=v.tumT=0;v.m.tumba(0);v.sucio=1}}if(m.mira){mi_luces(0);MI.mir={L:mi_escoge(),w:0};const t=mi_tanque();if(t&&t.mirador&&!t.enMirador)t.mirador(true)}if(m.ps)mi_arrima();if(!m.lib&&!m.mira)msg(m.n);bip(660);ruta=null;mira()}
function mira(){const pt=act&&act.m.ps&&act.m.ps[act.i];for(const k in clis){const o=clis[k];o.visible=!!(pt&&pt.cli===k);if(o.visible){const q=enCalle(...pt.p),s=q[2],d=s.w/2+.8,A=[q[0]-s.uz*d,q[1]+s.ux*d],B=[q[0]+s.uz*d,q[1]-s.ux*d],P=cerca(...A).some(b=>dentro(b,...A,.4))?B:A;o.position.set(P[0],piso(...P),P[1]);o.rotation.y=Math.atan2(pt.p[0]-P[0],pt.p[1]-P[1])}}
 for(const k in cargas)cargas[k].visible=!!(pt&&pt.c===k);mangos.forEach((m,i)=>{const p=act&&act.m.jun&&!act.m.car&&act.f[i]&&act.m.jun[i];m.visible=!!p;if(p)m.position.set(p[0],piso(...p)+.7,p[1])})}
function fin(ok,t){if(!ok)return falla(t);const a=act,m=a.m,q=m.rap||m.tope,ex=q&&a.t<=q?(m.lib?1000+(Math.random()*4|0)*500:5000):0;act=null;G.plata+=m.pay+ex;if(m.lib)hizo('taxi');else{G.h[m.id]=(G.h[m.id]||0)+1;G.m=MIS.filter(q=>G.h[q.id]).length}guarda();msg((m.fin||'¡Listo el favor!')+' +'+cop(m.pay));if(ex)aviso((m.lib?'Propina: ':'¡Dentro del tiempo! ')+cop(ex),'bien');bip(880);setTimeout(()=>bip(1180),130);if(m.lib&&MI.pas){const s=enCalle(J.x,J.z)[2],o=1.7;MI.tx={st:'fin',t:0,x:J.x+Math.cos(J.a)*-o,z:J.z+Math.sin(J.a)*o}}prox();mira()}
/* ---- acciones ---- */
const vista=()=>{yo.visible=J.pie;yoM.visible=!J.pie&&!!J.veh&&J.veh.tp!=='carro';ayudas(J.pie)};
const jugo=()=>JU.find(([x,z])=>Math.hypot(x-J.x,z-J.z)<2.7);
const cartonDe=()=>act&&act.m.car&&J.pie?PM.findIndex(([x,z],i)=>act.f[i]&&Math.hypot(x-J.x,z-J.z)<2.3):-1;
function usar(){if(!jug||pausa||J.cae)return;if(ESC)return saltaEscena();const i=cartonDe();if(i>=0){act.f[i]=false;cartones[i].visible=true;bip(700+i*60);if(i===0)habla(F.carton);cf_puso(i);return}
 if(J.pie&&!cercaM()&&jugo()){G.plata=Math.max(0,G.plata-2000);calor=0;tCal=0;guarda();habla(F.jugo);bip(990);return}if(!J.pie||cercaM())baja()}
const enEst=()=>dentro({x:EST.x,z:EST.z,w:EST.w/2,d:EST.d/2,s:Math.sin(EST.r),c:Math.cos(EST.r)},J.x,J.z);
/* te vieron en algo: las estrellas y las motos las pone 93-buscado.js. alerta(k): 0 robo, 1 golpe o atropello, 2 fue a un policia o a un carro de servicio */
function alerta(){bsc_sube()}
function calma(t){bus=0;PO.forEach(p=>p.m.visible=false);if(t)msg(t)}
function arresto(){calma();habla(F.alto);if(act)falla('');const m=Math.min(G.plata,5000);G.plata-=m;guarda();const q=cll(...EST.puerta);if(VM){const e=enCalle(...q)[2];VM.x=q[0];VM.z=q[1];VM.a=Math.atan2(e.ux,e.uz);VM.tum=VM.tumT=0;VM.m.tumba(0);VM.sucio=1}if(!J.pie&&J.veh!==VM)Object.assign(J.veh,{x:J.x,z:J.z,a:J.a,sucio:1});J.veh=VM;ponCargas(VM);J.cae=null;J.pie=true;J.x=EST.celda[0];J.z=EST.celda[1];J.a=ca=Math.atan2(EST.puerta[0]-J.x,EST.puerta[1]-J.z);J.v=0;calor=0;ruta=null;vista();msg('Te llevaron a la estación. Multa: '+cop(m));bip(150,.5,'square')}
function pega(){if(!jug||pausa||ESC||!J.pie||J.cae||golpeT>0)return;golpeT=.45;bip(130,.1,'square');for(const p of GE){if(!p.m.visible)continue;const q=p.m.position,dx=q.x-J.x,dz=q.z-J.z,d=Math.hypot(dx,dz);if(p.ko>0||d>2.1||Math.abs(q.y-J.y)>2.4||dx*Math.sin(J.a)+dz*Math.cos(J.a)<d*.2)continue;p.ko=4.8;p.vx=dx/(d||1)*2.4;p.vz=dz/(d||1)*2.4;p.alto=.25;p.ka=Math.atan2(dx,dz);bip(70,.2,'square');p.calla=0;dice(p,'g');alerta(p.pol?2:1);if(enEst())setTimeout(()=>{if(bus)arresto()},900);return}}
function golpe(f){if(J.pie||f<6||tGol>0)return;tGol=1;temb=.35;bip(90,.25,'square');if(act&&act.m.gol&&act.i>0){act.g++;if(act.g>=act.m.gol)fin(false,act.m.rom);else msg('¡Cuidado! Golpe '+act.g+' de '+act.m.gol)}}
/* ---- simulacion ---- */
const poner=(m,x,z,a,y)=>{const s=Math.sin(a),c=Math.cos(a);m.rotation.order='YXZ';m.position.set(x,y===undefined?alt(x,z)+.05:y,z);m.rotation.set(-Math.atan2(alt(x+s,z+c)-alt(x-s,z-c),2),a,m.rotation.z)};
/* gentio: cuanta gente y cuantas motos segun la zona. gt_zona(x,z) 0..1 sale de cuantas calles hay alrededor (El Pindo y las vias, casi nada; centro y avenida, lleno); gt_calle(e,g) reparte: las vias principales llevan mas */
const GT={k:new Map()};function gt_zona(x,z){const q=Math.round(x/80)+','+Math.round(z/80);let v=GT.k.get(q);if(v===undefined){const X=Math.round(x/80)*80,Z=Math.round(z/80)*80;let m=0,av=0;for(const s of SEG){const mx=(s.a[0]+s.b[0])/2,mz=(s.a[1]+s.b[1])/2,d=Math.hypot(mx-X,mz-Z);if(d<230){const l=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1]);m+=l*(1-d/300);if(/^(Avenida|(Carrera [45]|Calle 1[567])(#|$))/.test(s.n))av+=l*(1-d/300)}}v=cl(m/2300+av/2600-.12,.12,1);if(X<-700)v=Math.min(v,.16);GT.k.set(q,v)}return v}
const gt_calle=(e,g)=>{const n=e.s?e.s.n:'';return/^Avenida/.test(n)?1:/^((Carrera [45]|Calle 1[567])(#|$)|V.a a Montel)/.test(n)?g?.95:.55:/^(V.a|Glorieta|Hacienda|Ciudadela)/.test(n)?g?.12:.22:g?.4:.12};
const tramoCerca=(r0,r1,g)=>{for(let k=0;k<110;k++){const e=ED[Math.random()*ED.length|0];if(!e.n.ok||Math.random()>gt_calle(e,g))continue;const t=Math.random()*e.L,x=e.a.x+(e.n.x-e.a.x)*t/e.L,z=e.a.z+(e.n.z-e.a.z)*t/e.L,d=Math.hypot(x-J.x,z-J.z);if(d<r0||d>r1)continue;const dx=x-cam.position.x,dz=z-cam.position.z;if(!arr&&d<Math.min(210,FAR*.85)&&!tf_oculto(x,z))continue;if(d<110&&(dx*Math.sin(ca)+dz*Math.cos(ca))>0)continue;return[Math.random()<.5?e:e.r,t]}return null};
let arr=true;
const tramoDe=(x,z)=>{let m=null,e=1e9;for(const q of ED){if(!q.n.ok)continue;const ux=(q.n.x-q.a.x)/q.L,uz=(q.n.z-q.a.z)/q.L,t=cl((x-q.a.x)*ux+(z-q.a.z)*uz,0,q.L),d=Math.hypot(x-q.a.x-ux*t,z-q.a.z-uz*t);if(d<e){e=d;m=[q,t,(x-q.a.x)*uz-(z-q.a.z)*ux<0?1:-1]}}return m};
/* lejos o a espaldas se calcula menos seguido, con el tiempo acumulado: cerca todo sigue en cada cuadro. ritmo = segundos entre calculos */
const deFrente=(x,z)=>{const e=cam.matrixWorld.elements;return(x-cam.position.x)*-e[8]+(z-cam.position.z)*-e[10]>-6},ritmo=(d,x,z)=>d<22?0:!deFrente(x,z)?.12:d<45?(BAJO?.03:.012):d<85?.045:.09;
/* el trafico vive en 44-trafico.js */
const ge_P={x:0,z:0};
function gente(real_){for(let i_=GE.length-1;i_>=0;i_--){const p=GE[i_];if(!p)continue;let dt=real_;p.m.quieta=false;if(p.ko>0){const t=4.8-(p.ko-=dt),q=p.m.position,P={x:q.x+(p.vx||0)*dt,z:q.z+(p.vz||0)*dt},k=Math.exp(-dt*(t<.7?.6:5));const ny=p.g?p.g.ny:undefined;empuja(P,.3,ny);p.vx*=k;p.vz*=k;q.set(P.x,ny===undefined?piso(P.x,P.z):ny,P.z);p.m.rotation.y=p.ka;
   if(t<.95)p.m.vuela(t/.95,p.alto||.4);else if(p.ko>1.1)p.m.vuela(1,p.alto||.4);else p.m.levanta(cl(1-p.ko/1.1,0,1));
   if(p.ko<=0){p.m.cae(0);p.x=q.x;p.z=q.z;p.ox=p.oz=0;p.a=p.ka;p.prisa=p.tmp?9:5;if(!p.fijo){[p.e,p.t,p.l]=tramoDe(q.x,q.z);p.n=3}}continue}
  if(p.fijo){const d=Math.hypot(p.x-J.x,p.z-J.z),ya=p.m.visible;p.m.visible=d<80;if(!p.m.visible)continue;p.ac=(p.ac||0)+dt;if(ya&&p.ac<ritmo(d,p.x,p.z)){p.m.quieta=true;continue}dt=Math.min(.2,p.ac);p.ac=0;if(p.g&&p.g.r||p.y0===undefined||p.yx!==p.x||p.yz!==p.z){p.y0=p.g&&p.g.ny!==undefined?p.g.ny:piso(p.x,p.z);p.yx=p.x;p.yz=p.z}p.m.position.set(p.x,p.y0,p.z);p.m.rotation.y=p.a;p.g?hace(p,dt):p.m.quieto(reloj+p.x);continue}
  if(!p.e||Math.hypot(p.x-J.x,p.z-J.z)>120){if(p.tmp){S.remove(p.m);GE.splice(GE.indexOf(p),1);continue}const q=!p.tmp&&i_>=Math.ceil((BAJO?14:32)*gt_zona(J.x,J.z))?null:tramoCerca(arr?6:30,arr?90:110,1);if(!q){p.m.visible=false;continue}[p.e,p.t]=q;p.n=0;p.ac=1;p.m.visible=true}
  p.ac=(p.ac||0)+dt;{const r=ritmo(Math.hypot(p.x-J.x,p.z-J.z),p.x,p.z);if(p.n>3&&p.ac<r){p.m.quieta=true;continue}}if(p.n>3)dt=Math.min(.2,p.ac);p.ac=0;
  const v=p.v*((p.prisa=Math.max(0,(p.prisa||0)-dt))>0?2.6:1);p.t+=v*dt;if(p.t>=p.e.L){p.t-=p.e.L;const l=p.e.n.v.filter(q=>q!==p.e.r);p.e=l.length?l[Math.random()*l.length|0]:p.e.r}
  const e=p.e,ux=(e.n.x-e.a.x)/e.L,uz=(e.n.z-e.a.z)/e.L,o=(e.w/2+ANDEN*.55)*p.l,X=e.a.x+ux*p.t-uz*o,Z=e.a.z+uz*p.t+ux*o;const k=p.n++?Math.min(1,dt*2.2):1;p.x+=(X-p.x)*k;p.z+=(Z-p.z)*k;
  const dx=p.x+p.ox-J.x,dz=p.z+p.oz-J.z,d=Math.hypot(dx,dz);if(d>14||p.at===undefined)p.at=Math.random()<.7;const mov=!J.pie&&Math.abs(J.v)>2,r=tPito>0&&!J.pie?5:mov?(p.at?2.3:0):J.pie?.56:.9;if(d<r){p.ox+=dx/(d||1)*(r-d)*Math.min(1,dt*9);p.oz+=dz/(d||1)*(r-d)*Math.min(1,dt*9)}else{p.ox*=1-dt*.8;p.oz*=1-dt*.8}
  if(jug&&d<2.9&&reloj-(gente.u||-99)>(J.pie?9:6)&&(J.pie||Math.abs(J.v)>7)&&dice(p,J.pie?'s':'m'))gente.u=reloj;
  if(!J.pie||d<40){/* postes, arboles y materas del anden: los rodea */const P=ge_P;P.x=p.x+p.ox;P.z=p.z+p.oz;const X=P.x,Z=P.z;if(d<40&&empuja(P,.24)&&Math.abs(P.x-X)+Math.abs(P.z-Z)<.8){p.ox+=P.x-X;p.oz+=P.z-Z}}const x=p.x+p.ox,z=p.z+p.oz;p.f+=v*dt*2.6;p.m.position.set(x,piso(x,z),z);if(p.n>2)p.a+=angd(Math.atan2(ux,uz),p.a)*Math.min(1,dt*6);else p.a=Math.atan2(ux,uz);p.m.rotation.y=p.a;if(d<70)p.m.anda(p.f,v)}}
function policia(dt){if(!bus)return;bus-=dt;let dm=1e9,dc=1e9;const vp=BSC.vel;if(enEst()&&J.pie&&bus<BSC.dur-2)return arresto();policia.t=(policia.t||0)-dt;if(policia.t<=0||!policia.D){policia.t=.8;policia.D=dist(J.x,J.z)}
 for(const p of PO){const d=Math.hypot(J.x-p.x,J.z-p.z);dm=Math.min(dm,d);if(p.ko>0){bsc_tumbado(p,dt);continue}dc=Math.min(dc,d);let tx=p.n.x,tz=p.n.z;const c=calleCerca((J.x+p.x)/2,(J.z+p.z)/2),rec=d<16||d<40&&c&&c.d<1;if(rec){tx=J.x;tz=J.z;p.n=nodoDe(p.x,p.z)}else if(Math.hypot(tx-p.x,tz-p.z)<2.5){let b=1e9;for(const q of p.n.v){const e=(policia.D.has(q.n)?policia.D.get(q.n):1e8)+q.L;if(e<b){b=e;tx=q.n.x;tz=q.n.z;p.q=q.n}}p.n=p.q||p.n}
  const a=Math.atan2(tx-p.x,tz-p.z),v=rec&&d<5?Math.max(4,Math.min(vp,Math.abs(J.v))):vp;p.a+=angd(a,p.a)*Math.min(1,dt*8);if(d>1.7){p.x+=Math.sin(a)*v*dt;p.z+=Math.cos(a)*v*dt}poner(p.m,p.x,p.z,p.a);const f=reloj*6&1;p.l[0].material.color.set(f?0xff2222:0x2255ff);p.l[1].material.color.set(f?0x2255ff:0xff2222)}
 if((bus*2|0)!==((bus+dt)*2|0))bip((bus*2|0)&1?620:820,.3,'sine');cercaT=dc<2.6&&Math.abs(J.v)<7?cercaT+dt:0;if(cercaT>.7)return arresto();lejosT=dm>95?lejosT+dt:0;if(lejosT>BSC.esp||bus<=0)calma('Los perdiste')}
function clima(dt){if((clima.t=(clima.t||0)-dt)<=0){clima.t=.3;clima.s=enEst()||SOMBRAS.some(q=>Math.abs(q[0]-J.x)<q[2]&&Math.hypot(q[0]-J.x,q[1]-J.z)<q[2])}const s=clima.s;calor=cl(calor+(s?-dt/9:dt/(J.pie?55:85)),0,1);if(calor>=1){if((tCal-=dt)<=0){tCal=80;habla(F.calor[nCal++%F.calor.length])}}else tCal=0}
function avanza(ya){act.cp={x:J.x,z:J.z,a:J.a};const q=act.m.ps[act.i],n=act.m.ps[act.i+1];act.i++;bip(700);ruta=null;if(q.di&&!ya)habla(F[q.di==='ayer'&&G.s==='m'?'ayerM':q.di]);if(n&&n.al)setTimeout(()=>{if(act)habla(F[n.al],'Doña Carmen')},1900);if(act.i>=act.m.ps.length)fin(true);else mira()}
function paso(dt){if(ESC)return pasoEscena(dt);golpeT-=dt;tGol-=dt;tPito-=dt;temb=Math.max(0,temb-dt);policia(dt);clima(dt);if(act&&act.m.ps&&act.m.ps[act.i].c==='persona'&&J.v>22)azar('lento',9);
 const st=cl(CTRL.x,-1,1);
 if(J.cae){pasoCaida(dt);J.v=0}else if(!J.pie){maneja(dt,st);if(!J.pie)suspension(dt)}
 else gi_pie(dt,st);/* a pie: aceleracion, frenado y giro con peso (50-gimnasio.js) */
 if(J.pie)pisaSuelo(dt);
 cura(dt);vidaCalle(dt);pasoVida(dt);
 trafico(dt);gente(dt);arr=false;
 sigueRuta(dt);if(act)pasoMision(dt)}
function pasoMision(dt){act.t+=dt;const m=act.m;if(m.jun){if(!m.car)m.jun.forEach((p,i)=>{if(J.pie&&act.f[i]&&Math.hypot(p[0]-J.x,p[1]-J.z)<1.7){act.f[i]=false;bip(760+i*60);mira()}});if(!m.car&&!act.f.some(Boolean))fin(true);return}
 if(!m.ps||J.pie)return;const q=m.ps[act.i];if(Math.hypot(q.p[0]-J.x,q.p[1]-J.z)<(m.tope?8:5)){if(m.cob){if(Math.abs(J.v)<5)cobro(q,()=>avanza(1));else J.v*=1-dt*4}else avanza()}}
