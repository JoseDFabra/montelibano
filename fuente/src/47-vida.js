/* ---- vida por sitios: gente que hace algo en su puesto, gente trotando y semaforos. Se crean solo cerca del jugador ---- */
const VIDA=/*VIDA*/{"gente":[],"rutas":[],"sem":[]}/*FINVIDA*/;
/* gente: [x,z,giro,que,{opciones de persona}]  que: conversa, atiende, baila, estira, flexiones, sentadillas, sienta, vende */
/* rutas: {p:[[x,z],...],n:cuantos,v:velocidad,cierra:bool,bici:bool} */
const DEP=['#e8452e','#1f9bd1','#8bd12f','#ffcf1f','#e24fa0','#22262b'],GEV=[];
VIDA.gente.forEach(([x,z,a,q,o={}],i)=>GEV.push({x,z,a,q,o,i}));
VIDA.rutas.forEach((r,k)=>{const L=[0];r.p.forEach((p,i)=>i&&L.push(L[i-1]+Math.hypot(p[0]-r.p[i-1][0],p[1]-r.p[i-1][1])));r.L=L;r.T=L[L.length-1];for(let i=0;i<(r.n||3);i++)GEV.push({r,s:r.T*(i+.3)/(r.n||3),l:i%2?-1:1,v:(r.v||2.9)*(.85+.3*((i*7+k)%5)/4),x:r.p[0][0],z:r.p[0][1],i:i+k*5,q:'trota'})});
const enRuta=(r,s)=>{let i=1;while(i<r.L.length-1&&r.L[i]<s)i++;const a=r.p[i-1],b=r.p[i],l=r.L[i]-r.L[i-1]||1,t=(s-r.L[i-1])/l,ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,ux,uz]};
const avanzaRuta=(g,dt)=>{g.s+=g.v*g.l*dt;if(g.r.cierra)g.s=(g.s+g.r.T)%g.r.T;else if(g.s>g.r.T){g.s=g.r.T;g.l=-1}else if(g.s<0){g.s=0;g.l=1}const q=enRuta(g.r,g.s);g.x=q[0]-q[3]*g.l*.45;g.z=q[1]+q[2]*g.l*.45;g.a=Math.atan2(q[2]*g.l,q[3]*g.l)};
function vendedores(){if(typeof MERCADO==='undefined')return;let i=900;for(const L of[MERCADO.viejo,MERCADO.cosechero])for(const q of L||[]){const v=Array.isArray(q)?q:q.p||[q.x,q.z,q.r||0];if(!isFinite(v[0]))continue;GEV.push({x:v[0],z:v[1],a:v[2]||0,q:i%3?'vende':'conversa',o:{mujer:i%2===0,pantalon:'#3d4450'},i:i++})}}
let tGev=0;
/* ropa de cada quien, y cuerpos listos por adelantado mientras se ve el menu. En plena marcha, si un cuerpo no esta listo se usa el de alguien parecido: nunca se hace uno nuevo con el juego andando si hay con que reemplazarlo */
const gvDep=g=>g.q==='trota'||g.q==='estira'||g.q==='flexiones'||g.q==='sentadillas',gvMu=g=>g.o&&g.o.mujer!==undefined?g.o.mujer:g.i%2===1;
const gvO=g=>{const mu=gvMu(g);return Object.assign(gvDep(g)?{mujer:mu,piel:g.i%4,camisa:DEP[g.i%6],pantalon:DEP[(g.i+5)%6===g.i%6?0:5],prenda:'bermuda',gorra:g.i%3===0?DEP[(g.i+2)%6]:'',azar:g.i*31}:{mujer:mu,piel:(g.i*3)%4,camisa:DEP[(g.i*5)%6],pantalon:'#2f4a6d',azar:g.i*17},g.o||{})};
const GVL=[[],[],[],[]],gvT=g=>(gvMu(g)?1:0)+(gvDep(g)?2:0);let gv_i=0,gv_L=null;
function prepVida(ms){if(!gv_L)gv_L=GEV.slice().sort((a,b)=>Math.hypot(a.x,a.z)-Math.hypot(b.x,b.z));const t0=performance.now();while(gv_i<gv_L.length&&performance.now()-t0<ms){const g=gv_L[gv_i++];g.op=gvO(g);ge_prep(g.op);GVL[gvT(g)].push(g.op)}return gv_i<gv_L.length}
function gvOpc(g){if(g.op)return g.op;const o=gvO(g);if(!ge_listo(o)){const L=GVL[gvT(g)];if(L.length)return g.op=L[g.i%L.length]}GVL[gvT(g)].push(o);return g.op=o}
/* nace uno por turno, y no en un cuadro que ya este construyendo mucho */
/* gente de mision: nace aunque el cupo del celular este lleno y nadie le quita el puesto */
const gv_si=g=>!!g.rk||/^sf_/.test(g.q);
function naceVida(){let ya=0;for(const g of GEV){if(g.r&&!g.p)avanzaRuta(g,.4);const d=Math.hypot(g.x-J.x,g.z-J.z),mx=BAJO?75:120;if(!g.p&&d<mx&&!ya&&!no_duerme(g)&&(gv_si(g)||GE.length<(BAJO?26:60)+(g.noc?BAJO?5:12:0))/* los rivales nacen aunque el cupo este lleno */){ya=1;const mu=gvMu(g);
   const m=gePersona(gvOpc(g));S.add(m);m.position.set(g.x,piso(g.x,g.z),g.z);m.rotation.y=g.a;g.p={m,mu,fijo:1,x:g.x,z:g.z,a:g.a||0,ox:0,oz:0,f:g.i,ko:0,g};GE.push(g.p)}
  else if(g.p&&(d>mx+45||no_duerme(g)&&no_sale(g.p,d))){S.remove(g.p.m);const i=GE.indexOf(g.p);if(i>=0)GE.splice(i,1);g.p=null}}}
/* lo que hace cada uno, por cuadro */
function hace(p,dt){const g=p.g,m=p.m,t=reloj+g.i*1.7,q=g.q;
 if(g.r){const d=Math.hypot(p.x-J.x,p.z-J.z);if(d>1.1||J.pie===false)avanzaRuta(g,dt);p.x=g.x;p.z=g.z;p.a+=angd(g.a,p.a)*Math.min(1,dt*6);p.f+=g.v*dt*2.4;m.position.set(p.x,piso(p.x,p.z),p.z);m.rotation.y=p.a;m.anda(p.f,g.v);return}
 m.rotation.y=p.a;
 if(q==='flexiones'){const k=.5+.5*Math.sin(t*2.6);m.postura({c:[1.38+.06*k,0,0],p:[0,.3+.2*k,0],t:[.02,0,0],h:[-.45,0,0],bd:[-1.45-.15*(1-k),.25+.35*(1-k)],bi:[-1.45-.15*(1-k),.25+.35*(1-k)],cd:.1+1.25*(1-k),ci:.1+1.25*(1-k),md:[.02,.05],mi:[.02,.05],rd:.04,ri:.04});return}
 if(q==='sentadillas'){const k=.5-.5*Math.cos(t*2.2);m.postura({c:[.45*k,0,0],p:[0,.93-.36*k,-.14*k],t:[.15*k,0,0],h:[-.3*k,0,0],bd:[-.3-1.25*k,.1],bi:[-.3-1.25*k,.1],cd:.1,ci:.1,md:[-1.55*k,.12],mi:[-1.55*k,.12],rd:1.75*k,ri:1.75*k,plano:1});return}
 m.quieto(t);
 if(q==='estira'){const k=.5+.5*Math.sin(t*.9),l=Math.sin(t*.45)>0?1:-1;m.manos([-.12,1.72+.06*k,.02],[.12,1.72+.06*k,.02],1,-.1);m.huesos[1].rotation.z+=.38*k*l}
 else if(q==='baila'){const b=t*5.4,s=Math.sin(b);m.huesos[0].rotation.y+=.22*s;m.huesos[0].position.x+=.045*s;m.huesos[1].rotation.y-=.3*s;m.huesos[1].rotation.z+=.07*Math.sin(b*2);m.manos([-.24-.05*s,1.18+.12*Math.max(0,s),.26],[.24-.05*s,1.18+.12*Math.max(0,-s),.26],1,.05*Math.sin(b*2));m.cuerpo.rotation.y=.35*Math.sin(t*.7)}
 else if(q==='atiende'||q==='vende'){const k=.5+.5*Math.sin(t*1.7);m.manos([-.13-.08*k,1.02+.05*k,.3],[.15,1.02+.05*(1-k),.28+.05*k],1,.18)}
 else if(q==='conversa'){const k=ss(Math.sin(t*.6)*3);if(k>0)m.manos([-.26-.05*Math.sin(t*4),1.12+.06*Math.sin(t*5),.24],null,k,0);m.cabeza.rotation.y+=.18*Math.sin(t*.8)}}
/* ---- semaforos ---- */
const SEMS=[];let semM=null;
const fase=g=>{const t=reloj%18;const u=g?(t+9)%18:t;return u<7?'v':u<8.4?'a':'r'};
function creaSemaforos(){vendedores();if(!VIDA.sem.length)return;const ma=c=>new T.MeshBasicMaterial({color:c});semM=[0,1].map(()=>({r:ma('#3a0f0f'),a:ma('#3a300f'),v:ma('#0f3a1c')}));const L=new T.CircleGeometry(.1,10);
 for(const q of VIDA.sem){const n=nodoDe(q.x,q.z);if(Math.hypot(n.x-q.x,n.z-q.z)>22)continue;n.sem=q;const ns=q.calles||[n.v[0].s.n,(n.v.find(e=>e.s.n!==n.v[0].s.n)||n.v[0]).s.n],G=new T.Group();
  for(const e of n.v){const gr=e.s.n===ns[0]?0:1,ux=(e.n.x-n.x)/e.L,uz=(e.n.z-n.z)/e.L,cr=Math.max(...n.v.filter(k=>Math.abs((k.n.x-n.x)/k.L*uz-(k.n.z-n.z)/k.L*ux)>.4).map(k=>k.w),6)/2;
   /* quien viene por e hacia n lo ve de frente, en su derecha, pasando la linea de pare */
   const d=cr+1.1,o=e.w/2+.7,x=n.x+ux*d+uz*o,z=n.z+uz*d-(ux)*o,h=Math.atan2(ux,uz),y=piso(x,z);
   const m=malla([[cyl(.07,.09,4.6,8),'#3c4347',0,2.3,0],[box(1.5,.09,.09),'#3c4347',-.7,4.45,0],[box(.34,.98,.24),'#1b1e20',-1.35,4.1,0],[box(.34,.98,.24),'#1b1e20',0,2.95,.14],[box(.4,1.04,.03),'#e2b11f',-1.35,4.1,-.02],[cyl(.16,.2,.3,8),'#8b8f8c',0,.12,0]]);m.position.set(x,y,z);m.rotation.y=h;G.add(m);
   for(const[bx,by,bz]of[[-1.35,4.1,.13],[0,2.95,.27]])['r','a','v'].forEach((k,i)=>{const l=new T.Mesh(L,semM[gr][k]);l.position.set(bx,by+.3-i*.3,bz);m.add(l)});choca(x,z,.2,.2)}
  S.add(G);SEMS.push({x:n.x,z:n.z,G})}
 }
const colSem={r:['#ff2a1f','#3a0f0f'],a:['#ffb01f','#3a300f'],v:['#25e06a','#0f3a1c']};
/* cuanto le falta a un vehiculo del trafico para la linea de pare en rojo; null = siga */
function altoSem(c){const n=c.e.n;if(!n.sem)return false;const q=n.sem.calles||[n.v[0].s.n],g=c.e.s.n===q[0]?0:1;if(fase(g)==='v')return false;const f=c.e.L-c.t-7.5;return f>-1.5&&f<c.s*c.s/9+1.5}
let semU='';
function pasoVida(dt){if((tGev-=dt)<=0){tGev=.2;naceVida();for(const s of SEMS)s.G.visible=Math.hypot(s.x-J.x,s.z-J.z)<Math.min(FAR,170)}
 if(semM){const f=fase(0)+fase(1);if(f!==semU){semU=f;[0,1].forEach(g=>{for(const k of['r','a','v'])semM[g][k].color.set(colSem[k][f[g]===k?0:1])})}}}
