/* ---- calistenia al aire libre (pc_): los ejercicios de los parques, record personal y el reto "¿Cuantas haces?".
 Usa el juego de 50-gimnasio.js (GIM, un solo boton al compas). Los equipos estan en 24-parques.js: BARRAS_PARQUE.
 En el parque no hay un numero fijo: se sigue hasta fallar (tres fallos; en el pasamanos dos seguidos y uno se suelta).
 G.rc = {ejercicio: record}. Muscle up: se abre con musculo de PC_MU para arriba. ---- */
const PC_MU=.5,PC={reto:null,ri:0,t:9,hecho:0,f:-1,cae:0,g:null};
const PC_N={dominadas:['Barras','dominadas'],fondos:['Fondos','fondos'],pasamanos:['Pasamanos','agarres en el pasamanos'],abdominales:['Abdominales','abdominales'],flexiones:['Flexiones','flexiones'],muscleup:['Muscle up','muscle ups'],anillas:['Anillas','subidas en las anillas'],australiana:['Barra baja','remos en la barra baja'],cajon:['Saltar','saltos al cajón']};
for(const[x,z,r,k,h,e={}]of BARRAS_PARQUE)GZ.maq.push(Object.defineProperties({k,alto:h,x,z,r,afuera:1,n:e.n,l:e.l,si:e.si,npc:e.npc},{y:{get(){return this._y===undefined?this._y=e.y===undefined?piso(x,z):e.y:this._y}},barra:{get(){return this.y+h}}}));
/* [nombre, compas, repeticiones de una serie, a donde mira la camara, musculo, grasa, [angulo, distancia, alto, lente]] */
Object.assign(GI_J,{pasamanos:['Pasamanos',.85,12,[0,1.35,0],.08,.035,[.55,3.3,1.7,56]],abdominales:['Abdominales',1.3,12,[0,.75,0],.05,.05,[.45,2.6,1.35,54]],flexiones:['Flexiones',1.2,12,[0,.4,-.2],.065,.035,[.3,2.8,1.1,54]],muscleup:['Muscle up',1.9,5,[0,2.1,0],.1,.035,[.7,3.7,2,60]],australiana:['Remo en barra baja',1.25,10,[0,.8,.3],.065,.025,[.35,2.8,1.3,54]]});
GI_ALZA.muscleup=2.6;GI_J.fondos[3]=[0,1.42,0];GI_J.fondos[6]=[.75,3.2,1.75,54];
/* ---- agarre de verdad: el tubo queda en el hueco de la palma (PC_P, en el antebrazo), con los dedos cerrados y la palma girada segun el tubo ---- */
const PC_P=[.034,-.325,.01],pc_e=m=>1/m.cuerpo.scale.x,pc_v=new T.Vector3(),pc_qa=new T.Quaternion(),pc_qb=new T.Quaternion();
/* punto pegado al hueso b, en el marco del cuerpo */
function pc_pto(H,b,p){pc_v.set(...p);for(;b>=0;b=GE_PADRE[b])pc_v.applyQuaternion(H[b].quaternion).add(H[b].position);return[pc_v.x,pc_v.y,pc_v.z]}
/* d, i: donde esta el tubo para cada mano. eje: hacia donde corre el tubo, 'x' (a lo ancho) o 'z' (paralelas) */
function pc_manos(m,d,i,eje='x'){const e=pc_e(m),H=m.huesos;[d,i].forEach((t,s)=>{if(!t)return;const g=s?-1:1,X=t.map(v=>v*e),l=[PC_P[0]*g,PC_P[1],PC_P[2]],o=pc_pto(H,3+s,[0,0,0]),L=Math.hypot(X[0]-o[0],X[1]-o[1],X[2]-o[2])||1,w=X.map((v,k)=>v-(v-o[k])/L*.08);
 for(let n=0;n<6;n++){s?m.manos(null,w):m.manos(w,null);pc_qa.identity();for(let b=5+s;b>=0;b=GE_PADRE[b])pc_qa.premultiply(H[b].quaternion);
  const D=pc_v.set(0,-1,0).applyQuaternion(pc_qa),N=eje==='x'?[0,-D.z,D.y]:[g,0,0];pc_qb.copy(pc_qa).invert();pc_v.set(...N).applyQuaternion(pc_qb);H[5+s].rotation.y=Math.atan2(-pc_v.z*g,pc_v.x*g);
  const q=pc_pto(H,5+s,l);for(let k=0;k<3;k++)w[k]+=X[k]-q[k]}})}
/* cierra los dedos sobre un tubo: enrolla lo que queda abajo de los nudillos */
function pc_puno(g,W){const P=g.attributes.position,A=P.array,si=g.attributes.skinIndex.array,sw=g.attributes.skinWeight.array,Y=.79,R=.03;for(let i=0;i<P.count;i++){const y=A[i*3+1];if(y>Y||y<.66||Math.abs(A[i*3])<.1)continue;let w=0;for(let j=0;j<4;j++){const b=si[i*4+j];if(b===5||b===6)w+=sw[i*4+j]/255}if(w<.5)continue;const s=A[i*3]<0?-1:1,c=s*yo_ax(g),r=R+(A[i*3]-c)*s,t=(Y-y)/R*.95;A[i*3]=c-s*(R-r*Math.cos(t));A[i*3+1]=Y-r*Math.sin(t)}P.needsUpdate=true}
const yo_ax=g=>g.pcx||yo.aspecto.ax;
{const f=gi_cuerpo;gi_cuerpo=function(a,b){f(a,b);if(PC.puno)pc_puno(GB.geo)}}
const PC_TUBO={dominadas:1,fondos:1,anillas:1,muscleup:1,flexiones:1,australiana:1,pasamanos:1},pc_cierra=v=>{if(!!PC.puno===!!v)return;PC.puno=v;gi_cuerpo(GB.g,GB.m)};
Object.assign(GIE,{
 dominadas(m,k,q,h=2.05){const y=h-1.845+.44*k;gi_fija(m,{c:[.05+.1*k,0,0],p:[0,.93,-.05-.1*k],t:[-.08-.1*k,0,0],h:[-.3*k,0,0],md:[-.12-.25*k,.05],mi:[-.02-.15*k,.05],rd:.8,ri:.95});pc_manos(m,[-.3,h-y,0],[.3,h-y,0]);return y},
 fondos(m,k,q,h=1.25){const y=h-.82-.24*k;gi_fija(m,{c:[.06+.16*k,0,0],t:[.05+.08*k,0,0],h:[-.1-.25*k,0,0],p:[0,.93,-.25*k],md:[.02-.1*k,.04],mi:[.1-.1*k,.04],rd:1.3,ri:1.5});pc_manos(m,[-.3,h-y,.05],[.3,h-y,.05],'z');return y},
 anillas(m,k,q,h=2.2){const y=h-1.845+1.02*k,v=Math.sin(cl(k,0,1)*PI);gi_fija(m,{c:[.04+.34*v,0,0],t:[.05+.2*v,0,0],h:[-.2*(1-k)-.2*v,0,0],p:[0,.93,-.14*v],md:[-.1-.55*v-.25*k,.04],mi:[-.1-.55*v-.25*k,.04],rd:.5+.7*v,ri:.55+.7*v});pc_manos(m,[-.28,h-y,0],[.28,h-y,0]);return y},
 /* de colgado a quedar arriba de la barra: jala, pasa el pecho por encima y empuja */
 muscleup(m,k,q,h=2.6){const v=Math.sin(cl(k,0,1)*PI),y=h-1.845+1.02*k;gi_fija(m,{c:[.04+.42*v+.1*k,0,0],t:[-.05+.42*v,0,0],h:[-.3*(1-k)-.35*v,0,0],p:[0,.93,-.02-.3*v-.19*k],md:[-.1-.75*v,.05],mi:[-.05-.7*v,.05],rd:.25+.6*v,ri:.35+.6*v});pc_manos(m,[-.3,h-y,0],[.3,h-y,0]);return y},
 /* acostado en el banco inclinado, corvas en el rodillo */
 abdominales(m,k){const c=-1.72+.98*k,a=-1.93,H=gi_fija(m,{c:[c,0,0],t:[.05+.62*k,0,0],h:[.12+.25*k,0,0],p:[0,.93,0],md:[a-c,.06],mi:[a-c,.06],rd:1.62,ri:1.62});H[0].position.set(0,.63*pc_e(m),.07);m.manos(pc_pto(H,2,[-.125,.06,.0]),pc_pto(H,2,[.125,.06,.0]))},
 /* tabla recta sobre las puntas de los pies, manos en los agarres bajitos */
 flexiones(m,k){const e=pc_e(m),ys=.69-.31*k,f=Math.asin((ys-.17)/1.25),c=PI/2-f,H=gi_fija(m,{c:[c,0,0],t:[.02,0,0],h:[-.42,0,0],p:[0,.93,0],md:[.0,.03],mi:[.0,.03],rd:.03,ri:.03});H[0].position.set(0,(.17+.85*Math.sin(f)),-1.05+.85*Math.cos(f));H[11].rotation.x=H[12].rotation.x=.12;pc_manos(m,[-.28,.15,.08],[.28,.15,.08],'z')},
 /* cuerpo recto bajo la barra, talones en el piso */
 australiana(m,k,q,lado,t,u,h=1){const ys=.5+.35*k,f=Math.asin((ys-.09)/1.25),c=f-PI/2,H=gi_fija(m,{c:[c,0,0],t:[-.03,0,0],h:[.2,0,0],p:[0,.93,0],md:[0,.05],mi:[0,.05],rd:.02,ri:.02});H[0].position.set(0,.09+.85*Math.sin(f),.98-.85*Math.cos(f));H[11].rotation.x=H[12].rotation.x=.25;pc_manos(m,[-.3,h,0],[.3,h,0])},
 /* colgado y pasando una mano por vez. El paso n lleva la mano n&1 al travesano que sigue; en la punta se da la vuelta */
 pasamanos(m){const M=GIM.M,N=M.n||9,C=2*N,h=M.alto,R=GIM.rep,n=GIM.n,pos=i=>{i=Math.max(0,i)%C;return i<N?i:C-1-i},u=R&&R.k===1?ss(cl((GIM.t-R.t)/(GIM.dp||.5),0,1)):1,t=GIM.t;
  const g0=Math.floor(Math.max(0,n-1)/N),g1=Math.floor(n/N),ya=(g0+(g1-g0)*u)*PI,q=n&1,quieta=pos(n-1),va=pos(n-2)+(pos(n)-pos(n-2))*u,z=(n?(quieta+va)/2:0)*.4,cy=Math.cos(ya),sy=Math.sin(ya),mal=R&&R.k<1?Math.max(0,1-(t-R.t)/1.1):0,ba=PC.ba!==undefined?PC.ba:.1*Math.sin(t*3.3)+(mal?mal*.35*Math.sin((t-R.t)*9):0),ro=(q?1:-1)*.1*(1-Math.abs(2*u-1)*.6)*(n?1:0);
  let y=h-1.8-.03*Math.sin(u*PI);const c=PC.cae?cl((t-PC.cae)/.34,0,1):0;y*=1-c*c;
  J.x=M.x+Math.sin(M.r)*z;J.z=M.z+Math.cos(M.r)*z;J.a=M.r+ya;J.y=M.y+y;PC.z=z;
  if(c>=1){m.quieto(t);return}
  gi_fija(m,{c:[.06+ba,0,ro*.5],p:[0,.93,-.04],t:[-.06-ba*.4,-(q?1:-1)*.16*Math.sin(u*PI),-ro*.3],h:[-.18,0,0],md:[-.3-ba*1.2-.25*(q?u:1-u),.05],mi:[-.3-ba*1.2-.25*(q?1-u:u),.05],rd:.75,ri:.75});
  const P=[0,1].map(s=>{const w=!n?0:(s===q?va:quieta)*.4-z,X=s?.19:-.19,Y=h-y-(s===q&&n?.17*Math.sin(u*PI):0);return[X,Y,w*cy]});c>0?m.manos([-.3,1.75-.5*c,.15],[.3,1.75-.5*c,.15]):PC.una?(pc_manos(m,q?null:P[0],q?P[1]:null)):pc_manos(m,P[0],P[1])}});
/* ---- la serie: compas largo que se aprieta de a poco ---- */
const pc_rec=k=>(G.rc&&G.rc[k])||0,pc_q=()=>GIM.on&&GIM.M&&GIM.M.afuera;
const pc_cuenta=()=>{const r=pc_rec(GIM.M.k),o=PC.reto;GIU.r.textContent=o?`${GIM.n} · gana con ${o.n+1}`:r?`${GIM.n} · récord ${r}`:''+GIM.n};
{const f=gi_empieza;gi_empieza=function(M){if(GIM.on)return;if(M.k==='muscleup'&&gi_mu()<PC_MU){aviso(`Muscle up: te falta músculo (${Math.round(gi_mu()*100)} de ${PC_MU*100})`,'mal');if(PC.reto)PC.reto=null;return}
  pc_cierra(PC_TUBO[M.k]);if(!M.afuera)return f(M);PC.hecho=PC.cae=0;PC.f=-1;f(M);if(!GIM.on)return;if(M.l)GIM.l=M.l;GIM.dc=3.6;const D=GI_J[M.k];let l=GIM.L[GIM.L.length-1],t=l.t;while(GIM.L.length<60){const e=document.createElement('i');e.style.transform='translateX(-60px)';GIU.p.append(e);t+=D[1]*Math.max(.8,1-.01*(GIM.L.length-D[2]+1));GIM.L.push({t,e,r:0,z:false})}
  GIU.a.textContent=(M.k==='pasamanos'?'Un agarre por punto. Dos fallos seguidos y te sueltas':'Sigue hasta donde aguantes: al tercer fallo, se acabó')+(CTRL.pc?'. Esc para salir':'');pc_cuenta()}}
{const f=gi_toca;gi_toca=function(){const n=GIM.n;f();if(pc_q()&&GIM.n!==n)pc_cuenta()}}
{const f=gi_paso;gi_paso=function(dt){f(dt);if(!pc_q()||GIM.fin)return;const q=GIM.L.filter(q=>q.r),m=q.filter(q=>q.r<0).length,n=q.length,pa=GIM.M.k==='pasamanos';if(pa?n>1&&q[n-1].r<0&&q[n-2].r<0:m>2){if(pa){PC.cae=GIM.t;setTimeout(()=>bip(130,.14,'square'),330)}
   GIM.L=GIM.L.filter(q=>{if(!q.r)q.e.remove();return q.r});gi_premia();if(pa){gi_letra('¡Te soltaste!');GIM.tg=1.5}}}}
{const f=gi_camara;gi_camara=function(D){const K=pc_q()&&GIM.M.k;if(K==='dominadas'){D=D.slice();D[3]=[0,1.65+GIM.M.barra-GIM.M.y-2.05,0];D[6]=[.95,3.5,1.7,58]}else if(K==='cajon'){D=D.slice();D[6]=[.35,3.2,1.6,58]}if(K!=='pasamanos')return f(D);const M=GIM.M,x=M.x,z=M.z,k=PC.zc=GIM.t<.1?0:(PC.zc||0)+((PC.z||0)-(PC.zc||0))*.08;M.x=x+Math.sin(M.r)*k;M.z=z+Math.cos(M.r)*k;f(D);M.x=x;M.z=z}}
/* cobra una sola vez: musculo, record y apuesta */
{const f=gi_cobra;gi_cobra=function(){if(!pc_q())return f();if(PC.hecho)return 0;PC.hecho=1;const k=GIM.M.k,n=GIM.n,R=G.rc||(G.rc={}),o=PC.reto;PC.nr=n>(R[k]||0);if(PC.nr)R[k]=n;PC.reto=null;PC.res='';if(o){const g=n>o.n;if(o.ap)G.plata=Math.max(0,G.plata+(g?o.ap:-o.ap));PC.res=g?`¡Ganaste el reto!${o.ap?' +'+cop(o.ap):''}`:`Te ganó: hizo ${o.n}${o.ap?'. −'+cop(o.ap):''}`;PC.g&&(PC.g.di=g?1:2)}
  GIM.n=Math.min(n,GIM.tot*1.5);const a=f();GIM.n=n;return a}
 const p=gi_premia;gi_premia=function(){p();if(!pc_q())return;GIM.fin=GIM.t+2.4;const k=GIM.M.k;GIU.a.textContent=[GIM.n+' '+PC_N[k][1],PC.nr&&GIM.n?'¡récord personal!':'tu récord es '+pc_rec(k)].join(' · ')+(PC.res?' · '+PC.res:'');if(PC.res)aviso(PC.res,PC.res[0]==='¡'?'bien':'mal')}
 const s=gi_sale;gi_sale=function(){const a=pc_q(),h=GIM.fin,on=GIM.on;s();if(on)pc_cierra(0);if(a){if(!h&&PC.res)aviso(PC.res,PC.res[0]==='¡'?'bien':'mal');PC.cae=0;PC.z=PC.zc=0}}}
/* ---- la gente del parque: va de primera en GEV para que nazca antes que la de lejos ---- */
const PC_VO=['¿Cuántas haces?','¡Una más, que la barra no muerde!','¡Aquí el gimnasio es gratis, mi llave!','¡Eso, eso, sin balancearse!'];
{const F=pk_IF(),y=F.y0+.012;let i=2600;const g=(a,b,r,e,o)=>{if(BAJO&&e.mira)return;const w=F.w(a,b);GEV.unshift(Object.assign({x:w[0],z:w[1],a:F.r+r,q:'pc',ny:y,i:i++},e,{o:Object.assign({prenda:o.mujer?'esqueleto pantalon zapatos':'esqueleto bermuda zapatos',azar:i*7},o)}))};
 for(const m of GZ.maq)if(m.si&&m.npc){const k=m.k;GEV.unshift({x:m.x,z:m.z,a:m.r,q:'pc',k,alto:m.alto,ny:y,i:i++,o:k==='dominadas'?{piel:3,camisa:'#f0bd2a',pantalon:'#22262b',prenda:'esqueleto bermuda zapatos'}:k==='abdominales'?{mujer:true,piel:1,camisa:'#e24fa0',pantalon:'#22262b',prenda:'esqueleto pantalon zapatos'}:{piel:2,camisa:'#1f9bd1',pantalon:'#2f4a6d',prenda:'esqueleto bermuda zapatos'}})}
 g(6.5,2.2,1.3,{reto:1,rk:'flaco'},{piel:2,camisa:'#d8342b',pantalon:'#22262b',gorra:'#22262b'});g(1.4,4.1,Math.PI,{mira:1},{mujer:true,piel:0,camisa:'#8bd12f',pantalon:'#2f4a6d',prenda:'camiseta pantalon zapatos'})}
{const f=hace;hace=function(p,dt){const g=p.g,m=p.m;if(g.q!=='pc')return f(p,dt);const t=reloj+g.i*1.7;if(!p.calla)p.calla=1e9;
  if(g.k){const u=t%17,ac=u<12.5,c=ac?.5-.5*Math.cos(u*2*PI/2.5):0;m.rotation.y=p.a;if(!p.pu){p.pu=1;const q=m.cuerpo.children.find(o=>o.isSkinnedMesh);if(PC_TUBO[g.k]&&q){q.geometry=q.geometry.clone();q.geometry.pcx=m.aspecto.ax;pc_puno(q.geometry)}}if(g.k==='dominadas'&&!ac){m.quieto(t);return}const y=GIE[g.k](m,c,null,g.alto);if(y)m.position.y+=y;return}
  const d=Math.hypot(J.x-p.x,J.z-p.z),ce=g.reto&&d<6&&!GIM.on;p.a+=angd(ce?Math.atan2(J.x-p.x,J.z-p.z):GIM.on&&GIM.M.si?Math.atan2(J.x-p.x,J.z-p.z):g.a,p.a)*Math.min(1,dt*4);m.rotation.y=p.a;m.quieto(t);
  if(g.reto){PC.g=p;const s=GIM.on&&GIM.M.si;if(s){const b=Math.abs(Math.sin(t*5));m.manos([-.05-.09*b,1.2,.3],[.05+.09*b,1.2,.3])}
   if((PC.t-=dt)<0&&d<9&&jug&&!MI.of){PC.t=s?4.5:13;globo('pc',s?PC_VO[1+(t|0)%3]:PC_VO[(PC.v=(PC.v||0)+1)%2?0:2],'h',m,2.05)}
   if(p.di&&!GIM.on){globo('pc',p.di===1?'¡Erda! Respeto, mi llave':'¡La próxima será! Aquí te espero','h',m,2.05);p.di=0;PC.t=9}}
  else{const k=ss(Math.sin(t*.8)*4-1.5);if(k>0)m.manos([-.05,1.2,.3],[.05,1.2,.3],k)}}}
/* ---- reto y rotulos del boton ---- */
const pc_cerca=()=>{const p=PC.g;return!!(p&&p.m.visible&&!(p.ko>0)&&J.pie&&!J.cae&&!SA.aire&&!ESC&&!GIM.on&&!MI.of&&!act&&Math.hypot(p.x-J.x,p.z-J.z)<2&&!gi_maquina())};
const PC_RE=['dominadas','pasamanos','flexiones','fondos','abdominales'];
function pc_reta(){const k=PC_RE[PC.ri++%PC_RE.length],r=pc_rec(k),n=Math.max(4,Math.round(Math.max(5+gi_mu()*8,r*.8)+Math.random()*3)),ap=G.plata>=2000?2000:0,p=PC.g;ofrece({t:'¿Cuántas haces?',n:'El Flaco Barras',l:`Yo hago ${n} ${PC_N[k][1]}. ${ap?'Van '+cop(ap)+' a que no me pasas':'Andas sin plata: va por honor'}.`,ya:r?'Tu récord: '+r:'',si:ap?'Apostar':'Dale',p:[p.x,p.z],r:5,ok(){PC.reto={k,n,ap};gi_empieza(GZ.maq.find(m=>m.si&&!m.npc&&m.k===k));if(!GIM.on)PC.reto=null}})}
{const a=gi_accion;gi_accion=()=>{const x=a();if(x==='Entrenar'&&gi_mq&&gi_mq.afuera&&PC_N[gi_mq.k])return PC_N[gi_mq.k][0];return x||(pc_cerca()?'Retar':'')};
 const u=usar;usar=function(){if(jug&&!pausa&&cartonDe()<0&&!cercaM()&&pc_cerca())return pc_reta();u()};
 const p=gi_panel;gi_panel=function(){p();const L=G.rc&&Object.keys(G.rc).filter(k=>G.rc[k]&&PC_N[k]);if(L&&L.length)GIU.c.querySelector('p').textContent='Récords: '+L.map(k=>PC_N[k][0].toLowerCase()+' '+G.rc[k]).join(', ')}}
window.parque={PC,get toca(){return gi_toca},get empieza(){return gi_empieza},get sale(){return gi_sale},get accion(){return gi_accion()},BARRAS_PARQUE,pc_reta,pc_cerca,pc_rec};
