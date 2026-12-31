/* ---- mundo por trozos: carteles, tareas y construccion alrededor del jugador ---- */
/* mapa de sombra horneada del suelo: r = sombra de casas, g = rincon junto a muros, b = copa de arbol. Cuadro que se repite: cubre LUZ metros alrededor del jugador, 1 pixel = 1 metro (ver su_luz) */
const LUZ=BAJO?512:1024;UM.lr.value.set(0,0,1/LUZ,1/LUZ);
/* ---- busquedas del mapa (11-mapa) sin crear basura: mismas cuentas, indice por numero y no por texto ---- */
const NADA_=[],CSM=new Map(),cs_k=(i,j)=>(i+2048)*4096+j+2048;for(const k in CSEG){const[i,j]=k.split('_');CSM.set(cs_k(+i,+j),CSEG[k])}
const csCerca=(x,z)=>CSM.get(cs_k(Math.floor(x/50),Math.floor(z/50)))||NADA_;
/* la respuesta de calleCerca es un objeto que se turna entre 32: se lee ahi mismo, nadie la guarda */
const cc_R=Array.from({length:32},()=>({d:0,s:null,t:0}));let cc_i=0;
calleCerca=function(x,z,salvo=-1){const L=csCerca(x,z);let m=null,e=1e9,T_=0;for(let i=0;i<L.length;i++){const s=L[i];if(s.ci===salvo)continue;const dx=x-s.a[0],dz=z-s.a[1];let t=dx*s.ux+dz*s.uz;t=t<0?0:t>s.L?s.L:t;const u=dx-s.ux*t,v=dz-s.uz*t,d=Math.sqrt(u*u+v*v)-s.w/2;if(d<e){e=d;m=s;T_=t}}if(!m)return null;const r=cc_R[cc_i=cc_i+1&31];r.d=e;r.s=m;r.t=T_;return r};
{const rio=(L,q)=>function(x,z){let e=1e18,sg=1;for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],ux=b[0]-a[0],uz=b[1]-a[1],X=x-a[0],Z=z-a[1];let t=(X*ux+Z*uz)/(ux*ux+uz*uz);t=t<0?0:t>1?1:t;const dx=X-ux*t,dz=Z-uz*t,d=dx*dx+dz*dz;if(d<e){e=d;sg=ux*Z-uz*X>0?q:-q}}return Math.sqrt(e)*sg};orilla=rio(RIO_S,1);orillaN=rio(RIO_N,-1)}
const LEJOS=[];/* {m,x,z} mallas sueltas que se apagan de lejos */
/* ---- carteles de texto: van en laminas compartidas; los de un mismo trozo salen en una sola malla. giro r: mira hacia (sin r, cos r) ---- */
const LAM=[],lamN=1024,lamH=BAJO?32:64,TZC=[];let lamV=null,lamK=null,TAREA=null;
/* fij: laminas de las obras guardadas, aparte de las que se reciclan */
function lamina(w,key,fij){for(const p of LAM)if(p.fij===fij){const q=p.k.get(key);if(q)return q}
 for(const p of LAM)if(p.fij===fij)for(let i=0;i<p.f.length;i++)if(p.f[i]+w<=lamN){const c={p,x:p.f[i],y:i*lamH,w};p.f[i]+=w;p.k.set(key,c);return c}
 if(!lamV)lamV=new Uint8Array(lamN*lamN*4);const t=new T.DataTexture(lamV,lamN,lamN,T.RGBAFormat);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;LAM.push({t,m:Object.assign(new T.MeshLambertMaterial({map:t}),{defines:{LETR:''}}),f:new Float32Array(lamN/lamH|0),k:new Map(),u:0,fij});return lamina(w,key,fij)}
function escribe(q,fij=false){const{t,w,h,f,c,fu}=q,W=Math.min(512,Math.max(64,Math.round(64*w/h/32)*32)),key=[t,f,c,W,fu].join('|'),K=lamH/64,n=LAM.length;let hay=false;for(const p of LAM)if(p.fij===fij&&p.k.has(key))hay=true;const s=lamina(W*K,key,fij);if(hay)return s;
 if(!lamK){lamK=document.createElement('canvas');lamK.width=512*K;lamK.height=lamH}const k=lamK,g=k.getContext('2d',{willReadFrequently:true});k.width=W*K;g.setTransform(K,0,0,K,0,0);g.fillStyle=f;g.fillRect(0,0,W,64);g.fillStyle=c;const le_=z=>g.font=`${fu||'900'} ${z}px "Arial Black",Arial,sans-serif`;le_(46);let z=Math.max(9,Math.min(46,(46*(W-16)/(g.measureText(t).width||1)|0)+2));do le_(z--);while(g.measureText(t).width>W-16&&z>8);g.textAlign='center';g.textBaseline='middle';g.fillText(t,W/2,35);
 R.copyTextureToTexture(new T.Vector2(s.x,s.y),{image:k},s.p.t);return s}
const _pl=new T.PlaneGeometry(1,1);
let _nada=null;/* cartel de una capa que no se esta haciendo */
function cartel(t,w,h,f,c,x,y,z,r,fuente){if(BB)bb_(x,z);else if(TAREA&&!PLAN&&!TAREA.memo&&!DM)return _nada||(_nada=new T.Mesh(_pl,matM));const m=new T.Mesh(_pl,matM);m.position.set(x,y,z);m.rotation.y=r;m.userData.q={t:String(t),w,h,f,c,fu:fuente};LEJOS.push({m,x,z});if(TAREA)TZC.push(m);else{sueltaCartel(m);S.add(m)}return m}
const uvLam=(s,h)=>{const e=.5/lamN,u0=s.x/lamN+e,u1=(s.x+s.w)/lamN-e,v0=(s.y+lamH)/lamN-e,v1=s.y/lamN+e;return[u0,v0,u1,v0,u1,v1,u0,v1]};
/* cartel con malla propia (los que se prenden y apagan) */
function sueltaCartel(m){const q=m.userData.q,s=escribe(q,true),g=new T.BufferGeometry(),a=q.w/2,b=q.h/2;s.p.u+=1e6;g.setAttribute('position',new T.Float32BufferAttribute([-a,-b,0,a,-b,0,a,b,0,-a,b,0],3));g.setAttribute('normal',new T.Float32BufferAttribute([0,0,1,0,0,1,0,0,1,0,0,1],3));g.setAttribute('uv',new T.Float32BufferAttribute(uvLam(s),2));g.setIndex([0,1,2,0,2,3]);m.geometry=g;m.material=s.p.m;delete m.userData.q}
/* ---- trozos: el mundo se construye a pedazos alrededor de quien juega ----
 tarea(x,z,r,fn): fn dibuja algo pequeno en (x,z) con radio r; corre cada vez que el trozo se acerca (siempre con la misma semilla) y se borra al alejarse.
 obra(fn): corre fn una vez para registrar choques y sombras, mira donde queda y la vuelve tarea; si es grande o tiene mallas propias queda en trozo aparte y se guarda en memoria. */
const TRL=[],TZL=BAJO?318e3:650e3;/* tope de vertices cargados: si se pasa, lo fino y lo mediano se ven un poco menos lejos */
let TZF=BAJO?40:62,TZR=BAJO?75:115,TZE=1;const TZP=BAJO?14:22,TZS=BAJO?8:14;let FARV=300,TZQ=[],TZJ=null,TZU=null,escT=0,prisa=0,MEMO=null,somV=null;
const ZG={s:buf(),f:buf(),c:[],k:0},ZM={s:buf(),f:buf(),c:[],k:0},ZF={s:buf(),f:buf(),c:[],k:0},TZM={max:0,vivo:0,tar:0,ms:0};
const semilla=(x,z)=>1+Math.abs(Math.round(x*7919+z*104729)*31+17)%2147483000;
const nuevoT=(x0,z0,x1,z1,cap=7)=>({cap,x0,z0,x1,z1,T:[],G:null,M:null,F:null,d:1e9});
/* dos cuadriculas: la grande lleva lo grueso (pocas llamadas de dibujo), la chica lo mediano y fino */
const TZG=90,TZN=42;
/* indice por cuadros de 240 m para revisar solo lo cercano; TZA = trozos construidos; TZB = los grandes, que se revisan siempre */
const TZX=new Map(),TZA=new Set(),TZB=[],TZW=240,tz_k=(i,j)=>(i+500)*1000+j+500;
const anota=t=>{TRL.push(t);if(t.x1-t.x0>150||t.z1-t.z0>150){TZB.push(t);return t}const k=tz_k(Math.floor((t.x0+t.x1)/2/TZW),Math.floor((t.z0+t.z1)/2/TZW));let L=TZX.get(k);if(!L)TZX.set(k,L=[]);L.push(t);return t};
function meteT(q,x,z,r){for(const[A,cap]of[[TZG,1],[TZN,6]]){const k=cap+':'+Math.floor(x/A)+'_'+Math.floor(z/A);let t=TR0[k];if(!t){t=TR0[k]=nuevoT(x,z,x,z,cap);anota(t)}if(x-r<t.x0)t.x0=x-r;if(x+r>t.x1)t.x1=x+r;if(z-r<t.z0)t.z0=z-r;if(z+r>t.z1)t.z1=z+r;t.T.push(q);if(t.G||t.M||t.F)t.viejo=1}TZM.tar++;return q}
const tarea=(x,z,r,fn,sem)=>TAREA&&!PLAN?null:meteT({fn,sem:sem||semilla(x,z),memo:null},x,z,r);
/* corre una tarea. reg: registra (choques, sombras, sitios). devuelve lo que haya colgado de la escena */
function corre(q,reg){const o=[sd,sd2,PLAN,pu_det,pu_dr,TAREA],n1=SOMBRAS.length,n2=su_copas.length,n3=PISOS.length,n4=LEJOS.length,h=S.children.length;sd=sd2=q.sem;PLAN=reg;TAREA=q;ALE=SUE=null;ANG=NV=0;AOV=1;MEMO=q.memo&&{L:q.memo,i:0};TZC.length=0;pu_det=true;pu_dr=!BAJO;
 try{q.fn()}catch(e){if(!q.mal){q.mal=1;console.error('tarea',e)}}
 [sd,sd2,PLAN,pu_det,pu_dr,TAREA]=o;MEMO=null;ALE=SUE=null;ANG=NV=0;AOV=1;if(!reg){SOMBRAS.length=n1;su_copas.length=n2;PISOS.length=n3}
 const X=S.children.splice(h),L=LEJOS.splice(n4);for(const m of X)m.parent=null;return{X,L}}
const baja_=c=>{if(c&&c.sube){c.sube=0;for(const m of[...c.M,...c.C]){m.visible=false;m.geometry.dispose()}}},vv_=(t,c)=>c?t.guarda&&!c.sube?0:c.nv:0;
const TZO={};
function obra(fn,propio,sem,grupo){const q={fn,memo:[],sem:sem||semilla(TRL.length*3+TZM.tar,fn.length+7)};BB=[1e9,1e9,-1e9,-1e9];const tq=performance.now(),e=corre(q,true),b=BB,ms=performance.now()-tq;BB=null;if(b[0]>b[2])for(const m of e.X)if(m.geometry){/* obra hecha solo de una malla suelta (un techo) */if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere();const q=m.geometry.boundingSphere,s=Math.sin(m.rotation.y),k=Math.cos(m.rotation.y),x=m.position.x+q.center.x*k+q.center.z*s,z=m.position.z-q.center.x*s+q.center.z*k,r=q.radius*.72;b[0]=Math.min(b[0],x-r);b[1]=Math.min(b[1],z-r);b[2]=Math.max(b[2],x+r);b[3]=Math.max(b[3],z+r)}if(b[0]>b[2])return null;const x=(b[0]+b[2])/2,z=(b[1]+b[3])/2,r=Math.max(b[2]-b[0],b[3]-b[1])/2;
 if(grupo){/* lo fino de cada obra va aparte, para cargar solo la que se tiene cerca */const f=nuevoT(b[0]-1,b[1]-1,b[2]+1,b[3]+1,2);f.guarda=1;f.T.push(q);anota(f)}if(grupo&&TZO[grupo]){const t=TZO[grupo];t.T.push(q);t.x0=Math.min(t.x0,b[0]-2);t.z0=Math.min(t.z0,b[1]-2);t.x1=Math.max(t.x1,b[2]+2);t.z1=Math.max(t.z1,b[3]+2);return t}
 if(propio||r>42||ms>6||e.X.length||TZC.some(m=>!e.L.some(v=>v.m===m))){const t=nuevoT(b[0]-2,b[1]-2,b[2]+2,b[3]+2,grupo?5:7);t.guarda=1;t.T.push(q);if(grupo){TRL.push(t);TZB.push(t)}else anota(t);if(grupo)TZO[grupo]=t;return t}return meteT(q,x,z,r+2)}
/* junta en la capa Z lo que la tarea dejo como carteles */
function recoge(e,c){for(const m of TZC){const q=m.userData.q;if(!q)continue;const i=e.L.findIndex(v=>v.m===m);if(i<0){sueltaCartel(m);c.X.push(m);continue}e.L.splice(i,1);if(DM_)DM_.c.push(m)}TZC.length=0;for(const m of e.X)c.X.push(m);for(const l of e.L)c.L.push(l)}
let DG_=null,DM_=null,DF_=null;
const vacia=function(){this.array=null};
function geoT(b,h,gu){const g=new T.BufferGeometry(),n=b.n,A=(a,k,z)=>{const t=new T.BufferAttribute(a,k,z);if(!gu)t.onUploadCallback=vacia;return t},V=a=>{const t=new T.InterleavedBuffer(a,4);if(!gu)t.onUploadCallback=vacia;return t},P=b.P.slice(0,n*3);g.setAttribute('position',A(P,3));g.setAttribute('normal',A(b.N.slice(0,n*4),4,true));if(h){g.setAttribute('color',new T.InterleavedBufferAttribute(V(b.C.slice(0,n*4)),3,0,true));g.setAttribute('uv',new T.InterleavedBufferAttribute(V(b.A.slice(0,n*4)),2,0,true))}else{g.setAttribute('color',A(b.C.slice(0,n*4),4,true));g.setAttribute('aux',A(b.A.slice(0,n*4),4,true))}
 g.setIndex(A(n<65536?new Uint16Array(b.I.subarray(0,b.i)):b.I.slice(0,b.i),1));esfera(g,P);return g}
function esfera(g,P){let a=1e9,b=1e9,c=1e9,d=-1e9,e=-1e9,f=-1e9;for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2];if(x<a)a=x;if(x>d)d=x;if(y<b)b=y;if(y>e)e=y;if(z<c)c=z;if(z>f)f=z}g.boundingSphere=new T.Sphere(new T.Vector3((a+d)/2,(b+e)/2,(c+f)/2),Math.hypot(d-a,e-b,f-c)/2)}
/* convierte una capa en mallas */
function sella(Z,gu,fina){const nom=Z===ZG?'G':Z===ZM?'M':'F',c={M:[],C:[],X:[],L:[],P:[],nv:0,fina},pon_=(m,som)=>{m.name=nom+(m.material===matH?'h':m.material===matM?'':'c');m.matrixAutoUpdate=false;m.castShadow=som;m.receiveShadow=true;m.visible=false;S.add(m);return m};
 if(Z.s.n)pv_junta(c,Z.s);/* 43-piso.js: triangulos que se pisan */if(Z.s.n)c.M.push(pon_(new T.Mesh(geoT(Z.s,0,gu),matM),true));if(Z.f.n){const m=pon_(new T.Mesh(geoT(Z.f,1,gu),matH),!fina);m.customDepthMaterial=matHp;c.M.push(m)}c.nv=Z.s.n+Z.f.n;
 if(Z.c.length){const G=new Map();for(const m of Z.c){const s=escribe(m.userData.q,!!gu);if(!G.has(s.p))G.set(s.p,[]);G.get(s.p).push([m,s])}for(const[p,L]of G){p.u++;c.P.push(p);const P=new Float32Array(L.length*12),N=new Float32Array(L.length*12),U=new Float32Array(L.length*8),I=[],v=new T.Vector3();L.forEach(([m,s],i)=>{const q=m.userData.q,a=q.w/2,b=q.h/2;m.updateMatrix();[[-a,-b],[a,-b],[a,b],[-a,b]].forEach(([x,y],j)=>{v.set(x,y,0).applyMatrix4(m.matrix).toArray(P,(i*4+j)*3);v.set(0,0,1).applyQuaternion(m.quaternion).toArray(N,(i*4+j)*3)});U.set(uvLam(s),i*8);const k=i*4;I.push(k,k+1,k+2,k,k+2,k+3)});const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(I);esfera(g,P);c.C.push(pon_(new T.Mesh(g,p.m),false));c.nv+=L.length*4}}
 Z.s.n=Z.s.i=Z.f.n=Z.f.i=0;Z.c=[];Z.k=0;return c}
function borra(c){pv_suelta(c);for(const m of[...c.M,...c.C]){S.remove(m);m.geometry.dispose()}for(const m of c.X)S.remove(m);for(const p of c.P)if(--p.u<=0){p.u=0;p.f.fill(0);p.k.clear()}}
const prende=(c,v)=>{if(v)c.sube=1;for(const m of c.M){m.visible=v;if(c.fina)m.castShadow=somF}for(const m of c.C)m.visible=v};let somF=false;/* lo fino da sombra solo en calidad alta */
/* revisa que falta, que sobra y que se ve desde (x,z) */
const _di=new T.Vector3();
let tz_v=0;
function escanea(x,z,vx=0,vz=0){cam.getWorldDirection(_di);const l=Math.hypot(_di.x,_di.z)||1,dx=_di.x/l,dz=_di.z/l,co=Math.cos(Math.min(1.35,Math.atan(Math.tan(cam.fov*Math.PI/360)*cam.aspect)+.2));TZQ=[];su_losas(x,z);let nv=0;for(const t of TZA)if(!t.fue)nv+=t.suelo?t.w2:vv_(t,t.G)+vv_(t,t.M)+vv_(t,t.F);TZM.vivo=nv;TZE=cl(TZE+(nv>TZL?-.02:nv<TZL*.86?.01:0),.42,1);TZF=(BAJO?40:62)*TZE;TZR=(BAJO?75:115)*TZE;
 const q0=FARV+TZP+130,L=[];for(let i=Math.floor((x-q0)/TZW);i<=Math.floor((x+q0)/TZW);i++)for(let j=Math.floor((z-q0)/TZW);j<=Math.floor((z+q0)/TZW);j++){const c=TZX.get(tz_k(i,j));if(c)for(const t of c)L.push(t)}for(const t of TZB)L.push(t);for(const t of TZA)L.push(t);
 tz_v++;for(let i=0;i<L.length;i++){const t=L[i];if(t.v===tz_v)continue;t.v=tz_v;const ax=Math.max(t.x0-x,0,x-t.x1),az=Math.max(t.z0-z,0,z-t.z1),d=t.d=Math.hypot(ax,az),px=x+vx,pz=z+vz,dp=Math.min(d,Math.hypot(Math.max(t.x0-px,0,px-t.x1),Math.max(t.z0-pz,0,pz-t.z1)));
  if(t.G&&d>FARV+TZP+TZS){if(t.suelo){S.remove(t.G);t.G.geometry.dispose();delete su_LO[t.k];TZA.delete(t);const C=TZX.get(t.cel),q=C.indexOf(t);C[q]=C[C.length-1];C.pop();continue}if(t.guarda){if(!t.fue){t.fue=1;for(const c of[t.G,t.M,t.F])if(c){baja_(c);for(const m of c.X)S.remove(m)}}}else{borra(t.G);t.G=null}}
  if(t.viejo){t.viejo=0;for(const k of['G','M','F'])if(t[k]){borra(t[k]);t[k]=null}}if(t.guarda){if(d>TZF+12)baja_(t.F);if(d>TZR+15)baja_(t.M)}if(t.F&&!t.guarda&&d>TZF+12){borra(t.F);t.F=null}if(t.M&&!t.guarda&&d>TZR+15){borra(t.M);t.M=null}
  if(t.suelo){if(t.G)t.G.visible=d<FARV}else{if(t.guarda&&t.fue&&d<FARV+TZP){t.fue=0;for(const c of[t.G,t.M,t.F])if(c)for(const m of c.X)S.add(m)}if(t.G&&!t.fue){prende(t.G,d<FARV);for(const q of t.G.L)q.m.visible=d<130}if(t.M&&!t.fue)prende(t.M,d<TZR);if(t.F&&!t.fue)prende(t.F,d<TZF);if(!t.G&&!t.M&&!t.F)TZA.delete(t)}
  let b=0;if(!t.G&&dp<FARV+TZP)b|=1;if(!t.suelo&&!t.F&&dp<TZF+7)b|=2;if(!t.suelo&&!t.M&&dp<TZR+10)b|=4;if(!t.suelo)b&=t.cap;if(t.guarda&&(t.G||t.F))b=0;if(!b)continue;if(t.guarda)b=t.cap;
  const cx=cl(x+dx*d,t.x0,t.x1)-x,cz=cl(z+dz*d,t.z0,t.z1)-z,m=Math.hypot(cx,cz);let ve=d<12||(cx*dx+cz*dz)/(m||1)>co;for(let k=0;k<4&&!ve;k++){const a=(k&1?t.x1:t.x0)-x,c=(k&2?t.z1:t.z0)-z;ve=(a*dx+c*dz)/(Math.hypot(a,c)||1)>co}
  /* turno por urgencia: cuantos metros faltan para que se note que no esta. Lo que mas estorba es lo grueso al frente; lo de atras espera */
  const fal=b&1?dp-FARV-(d<FARV?60:0):b&4?dp-TZR:dp-TZF+12;
  TZQ.push({t,b,ve,d,p:fal+(ve?d*.02:45+d*.25)-(t.suelo?40:0)})}TZQ.sort((a,b)=>b.p-a.p)}
/* construye hasta gastar ms; con 'ya' sigue mientras lo pendiente lo cumpla */
function trabaja(ms,ya,max=1e9){const t0=performance.now();let he=0;for(;;){if(he>=max)break;if(!TZJ){const q=TZQ[TZQ.length-1];if(!q)break;if(performance.now()-t0>ms&&!(ya&&ya(q)))break;TZQ.pop();TZJ={t:q.t,b:q.b,i:0,X:{X:[],L:[]},q}}
  const J_=TZJ,t=J_.t,n=t.suelo?t.n:t.T.length;DG_=J_.b&1?ZG:null;DM_=J_.b&4?ZM:null;DF_=J_.b&2?ZF:null;let fin=true;
  while(J_.i<n){if(t.suelo)t.paso(J_.i++);else{DG=DG_;DM=DM_;DF=DF_;const e=corre(t.T[J_.i++],false);DG=DM=DF=null;recoge(e,J_.X)}if(performance.now()-t0>ms&&!(ya&&ya(J_.q))&&J_.i<n){fin=false;break}}
  /* los avisos se pintan de a uno, para que una cuadra llena de letreros no trabe el cuadro */
  if(fin&&!t.suelo)for(const Z of[DG_,DM_,DF_])while(fin&&Z&&Z.k<Z.c.length){escribe(Z.c[Z.k++].userData.q,!!t.guarda);if(performance.now()-t0>ms&&!(ya&&ya(J_.q)))fin=false}
  if(!fin)break;TZJ=null;TZA.add(t);he++;
  if(t.suelo){t.G=t.fin();t.G.visible=t.d<FARV;S.add(t.G);continue}
  if(J_.b&1){t.G=sella(ZG,t.guarda);t.G.X=J_.X.X;t.G.L=J_.X.L;for(const m of J_.X.X){m.traverse(o=>{if(o.isMesh&&o.material.isMeshLambertMaterial){o.castShadow=true;o.receiveShadow=true}});S.add(m)}prende(t.G,t.d<FARV)}if(J_.b&4){t.M=sella(ZM,t.guarda);prende(t.M,t.d<TZR)}if(J_.b&2){t.F=sella(ZF,t.guarda,1);prende(t.F,t.d<TZF)}}
 const m=performance.now()-t0;TZM.ms=m;return m}
/* un paso por cuadro; si uno aparece de repente en otro sitio (hospital, estacion) construye de una lo que tiene al frente */
function anda(x,z,dt){const s=TZU&&Math.hypot(x-TZU.x,z-TZU.z);if(!TZU||s>45){TZU={x,z,vx:0,vz:0};salto(x,z,!dt&&!jugando());return}if(dt>0){const k=Math.min(1,dt*3);TZU.vx+=((x-TZU.x)/dt-TZU.vx)*k;TZU.vz+=((z-TZU.z)/dt-TZU.vz)*k}TZU.x=x;TZU.z=z;if(++escT>5){escT=0;escanea(x,z,TZU.vx*1.3,TZU.vz*1.3)}
 const tA=performance.now();if(pu_cola)pu_sigue(!jugando()?10:TZB0);su_luz(x,z);const tU=performance.now()-tA;/* lo que ya gasto este cuadro se descuenta *//* en el menu sobra tiempo: deja listas las obras grandes para que no den tirones al llegar */if(!pu_cola&&!TZJ&&!TZQ.length&&!jugando()){const t=TRL.find(t=>t.guarda&&!t.G&&!t.F);if(t)TZQ.push({t,b:t.cap,d:1e9,p:0,ve:false})}
 const jg=jugando(),u=TZQ.length?TZQ[TZQ.length-1]:null,g=u&&u.ve&&u.b&1&&u.d<FARV*.9;prisa=Math.max(0,prisa-dt);const ms=(jg?tU:0)+trabaja(!jg?14:Math.max(.4,(g||prisa?TZB1:TZB0)*cl(dt*60,1,2)-tU),ya_,jg?2:1e9);TZM.ms=ms;if(tz_n>60&&ms>TZM.max)TZM.max=ms;tz_n++}
const TZB0=BAJO?1.8:2.5,TZB1=BAJO?2.8:4.5,ya_=q=>q.ve&&q.b&1&&q.d<40;/* ms por cuadro: normal y cuando falta algo al frente */
let tz_n=0;const jugando=()=>{try{return jug}catch(e){return false}};/* jug aun no existe al arrancar */
function salto(x,z,ini){if(!ini&&pu_cola)pu_sigue(1e9);tz_n=0;prisa=1.5;escT=0;escanea(x,z);su_luz(x,z,1);const ya=q=>q.ya||q.b&1&&(q.ve&&!(ini&&q.d>140)||q.d<(ini?25:60))||q.ve&&q.d<30;for(const q of TZQ)q.ya=ya(q);TZQ.sort((a,b)=>a.ya-b.ya||b.p-a.p);if(TZJ)TZJ.q.ya=1;trabaja(0,q=>q.ya)}
function cierraMundo(){const tA=performance.now(),nT=BAJO?128:256;UM.tx.value=texSuperficies(nT);const h=texHojas(BAJO?512:1024);matH.map=h;matHp=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:h,alphaTest:.5,side:T.DoubleSide});TZM.tex=performance.now()-tA|0;su_luzPrep();
 /* arranque: desde la camara del menu */cam.position.set(Math.sin(2.2)*30,9,Math.cos(2.2)*30);cam.lookAt(-6,3,2);cam.updateMatrixWorld();FARV=BAJO?170:300;TZU=null;const t0=performance.now();anda(cam.position.x,cam.position.z,0);TZM.ini=performance.now()-t0|0;
 $('c').addEventListener('webglcontextrestored',()=>{for(const t of TRL)if(!t.suelo&&!t.guarda)for(const k of['G','M','F'])if(t[k]){borra(t[k]);t[k]=null}LAM.forEach(p=>{p.f.fill(0);p.k.clear()});TZU=null})}
/* prende y apaga segun la distancia; far = donde la niebla ya tapa todo */
function verTrozos(x,z,far){let nv=!TZU;if(FARV!==far){FARV=far;nv=true}somF=R.shadowMap.enabled&&R.shadowMap.autoUpdate;if(somV!==R.shadowMap.enabled){somV=R.shadowMap.enabled;for(const p of LAM)p.m.needsUpdate=true}if(!TZU||Math.hypot(x-TZU.x,z-TZU.z)>45)anda(x,z,0);else if(nv)escanea(x,z,TZU.vx*1.3,TZU.vz*1.3);/* lo demas ya lo revisa anda() */for(const q of LEJOS)q.m.visible=Math.hypot(q.x-x,q.z-z)<Math.min(far,130)}
window.TRZ=()=>{let v=0,n=0,vf=0,vs=0,vg=0,vm=0;for(const t of TZA){if(t.suelo){if(t.G)vs+=t.G.geometry.attributes.position.count}else if(!t.fue){vf+=vv_(t,t.F);vm+=vv_(t,t.M);if(t.guarda&&t.G)vg+=t.G.nv}}for(const t of TZA){if(t.suelo){if(t.G){v+=t.G.geometry.attributes.position.count;n++}}else if(!t.fue)for(const c of[t.G,t.M,t.F])if(c&&(!t.guarda||c.sube)){v+=c.nv;n++}}return{cargadosK:v/1000|0,trozos:n,tareas:TZM.tar,cola:pu_cola?pu_cola.length-pu_i:0,pend:TZQ.length,maxMs:+TZM.max.toFixed(1),laminas:LAM.length,esc:+TZE.toFixed(2),finoK:vf/1000|0,medioK:vm/1000|0,sueloK:vs/1000|0,obrasK:vg/1000|0,plan:pu_ms,suelo:su_.cu,ini:TZM.ini,tex:TZM.tex}};
TRZ.anda=anda;TRZ.T=TRL;TRZ.M=TZM;
/* nada se siembra ni se cerca encima de la calzada. fi_fuera: el punto esta a mas de m metros de toda calle. fi_parte: si la cerca A-B cruza una calle, la hace por pedazos (fn) dejando libre el paso y devuelve true */
const fi_fuera=(x,z,m=.4)=>{const c=calleCerca(x,z);return!c||c.d>m};
function fi_parte(A,B,fn){const L=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.max(1,Math.ceil(L)),P=k=>[A[0]+(B[0]-A[0])*k/n,A[1]+(B[1]-A[1])*k/n];let hay=0;const ok=[];for(let i=0;i<=n;i++){const p=P(i);ok.push(fi_fuera(p[0],p[1],.35));if(!ok[i])hay=1}if(!hay)return false;for(let i=0;i<=n;){if(!ok[i]){i++;continue}let j=i;while(j<n&&ok[j+1])j++;if(j-i>=1)fn(P(i),P(j));i=j+1}return true}
