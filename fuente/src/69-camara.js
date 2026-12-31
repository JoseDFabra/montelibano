/* ---- camara de seguimiento dentro de los locales (cm_) ----
 INTERIORES: cada local declara donde queda. interior(n,f,o): f() da la caja {x,z,w,d,s,c} (mitades, como PISOS) o un punto [x,z] con o.R (redondo);
  o.h = alto del techo sobre el piso (solo se usa mientras carga la geometria), o.alto = hasta que altura cuenta (locales de varios pisos),
  o.ab=1 = abierto por los lados: "adentro" es estar bajo su cubierta.
 Los muros, techos y muebles altos salen solos de lo que cada obra dibuja (sella y las mallas de su trozo): si el local cambia, la camara se entera.
 70-inicio.js llama cm_camara(dt) antes de su camara normal; devuelve false si no hay local cerca. */
const INTERIORES=[],interior=(n,f,o={})=>{INTERIORES.push(Object.assign({n,f,h:3,alto:4.5,ab:0,T:new Set(),G:null,v:-1},o))};
const cm_caja=(F,a0,a1,b0,b1)=>{const q=F.w((a0+a1)/2,(b0+b1)/2);return{x:q[0],z:q[1],w:(a1-a0)/2,d:(b1-b0)/2,s:Math.sin(F.r),c:Math.cos(F.r)}};
for(const G of GZ.L)interior('gym '+G.n,()=>G.caja,{h:G.n==='legion'?3.5:4,alto:G.n==='legion'?9:G.n==='olimpo'?7.4/* la terraza es al aire libre */:4.5});
for(const G of BQ)interior('barberia '+G.n,()=>G.caja,{h:G.h});
interior('hospital',()=>HOSP&&{x:HOSP.x,z:HOSP.z,w:HOSP.w/2,d:HOSP.d/2,s:Math.sin(HOSP.r),c:Math.cos(HOSP.r)},{h:3.3});
interior('policia',()=>EST.w&&{x:EST.x,z:EST.z,w:EST.w/2,d:EST.d/2,s:Math.sin(EST.r),c:Math.cos(EST.r)},{h:3});
interior('olimpica',()=>OL.caja,{h:5.1,alto:7});interior('juanwhite',()=>JW_T.caja,{h:3.1});interior('llamaroja',()=>LL&&LL.caja,{h:3.4});
if(RB)interior('rebaja',()=>RB.caja,{h:3.5});interior('casino',()=>CS_CAJA,{h:CS_H});
interior('lacentral',()=>cm_caja(ca_F(),-5.9,10.5,-14.7,CA_Z),{h:2.8});interior('lacentral terraza',()=>ca_F().w(3,-3.6),{R:10,ab:1,h:2.75});
interior('nebular',()=>cm_caja(nb_F(),-NB_W/2,NB_W/2,-NB_D,0),{h:NB_H});interior('latinos',()=>cm_caja(lt_F(),-LT_W/2,LT_W/2,-LT_D,0),{h:LT_H});
interior('tropico',()=>cm_caja(tp_G(),-5.1,5.1,-11.8,.25),{h:2.7,alto:11});interior('terminal',()=>cm_caja(pn_TE(),-15,15,-11,0),{h:3.4});
interior('gallera',()=>[GL_LUG.x,GL_LUG.z],{R:16,ab:1,h:3.6});interior('loscoches',()=>lo_w(2,-70),{R:14,ab:1,h:3});
for(const[n,f,R]of[['cacique',()=>zr_F(19.6,-1).w(2.6,-7),12],['catedral',()=>pz_W(25,8),30],['misionero',()=>ig_M().w(0,0),30],['rosario',()=>RS_C,15],
 ['hotelplaza',()=>hp_w(20.5,-22.5),16],['monare',()=>mo_w(-1.5,-18),24],['cosechero',()=>ec_w(-1,-14),20],['mercadoviejo',()=>mv_P(38,13),22],['bloque',()=>eb_w(-4.5,-8.5),18],['cafetin',()=>c5_F_(),8],
 ['salvajada',()=>zr_F(34.6,-1).w(3,-6),12],['rancho',()=>zr_F(52.4,-1).w(0,-8),14],['burbujas',()=>zr_F(84.9,-1).w(0,-5),12],['cervecero',()=>zr_F(104.4,-1).w(0,-5),11],['mama',()=>zr_F(59,1).w(2.5,-6),12],['carreta',()=>zr_F(78,1).w(-2.4,-4),10],['fritos',()=>zr_F(94,1).w(-.5,-3),9],['guepaje',()=>zr_F(105.6,1).w(-4,-5),11],
 ['jugui',()=>[JG_P.x,JG_P.z],9],['chaparral',()=>sb_P(214,-14),14],['samac',()=>sm_P(-2,-20),22],['villamatoso',()=>pk_CF().w(-1,.2),20],['kiosco ancizar',()=>[-511.5,622.4],10],['capilla cementerio',()=>[521.6,-151.6],10],['cementerio',()=>[CE.x-20*Math.sin(CE.r),CE.z-20*Math.cos(CE.r)],24],['consulta externa',()=>[924.3,-140.8],11]])interior(n,f,{R,ab:1});
function c5_F_(){const F=LUGAR.cafetin;return F&&isFinite(F[0])?[F[0],F[1]]:[27.4,16]}
/* cualquier otro sitio del mapa al que se entra */for(const s of SITIOS)if(s.entrar&&s.adentro)try{const p=s.adentro();if(isFinite(p[0])&&!INTERIORES.some(z=>{let f=null;try{f=z.f()}catch(e){return false}return f&&(Array.isArray(f)?Math.hypot(f[0]-p[0],f[1]-p[1])<z.R:dentro(f,p[0],p[1],1))}))interior(s.id,s.adentro,{R:12,ab:1})}catch(e){}
/* ---- lo que tapa: triangulos grandes que caen en un local. 10 numeros: tres puntos y 1 si es techo visto desde abajo ---- */
let cm_ver=0;
function cm_sitio(z){if(z.q)return z.q;let f=null;try{f=z.f()}catch(e){}if(Array.isArray(f))f=isFinite(f[0])?{x:f[0],z:f[1],w:z.R,d:z.R,s:0,c:1}:null;if(!f||!isFinite(f.x))return null;const e=z.R||0,w=f.w+(e?0:3.2),d=f.d+(e?0:3.2),X=e?e+3.5:Math.abs(f.c)*w+Math.abs(f.s)*d,Z=e?e+3.5:Math.abs(f.s)*w+Math.abs(f.c)*d;return z.q={x:f.x,z:f.z,w:f.w,d:f.d,s:f.s,c:f.c,X,Z,y:piso(f.x,f.z)}}
function cm_criba(P,I,N,q,dos,M,i0=0){const S_=[],e=M&&M.elements,v=k=>{const x=P[k*3],y=P[k*3+1],z=P[k*3+2];return e?[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]]:[x,y,z]};
 for(let i=i0;i<N;i+=3){const a=v(I?I[i]:i),b=v(I?I[i+1]:i+1),c=v(I?I[i+2]:i+2);if(Math.max(a[1],b[1],c[1])<q.y+.4||Math.min(a[0],b[0],c[0])>q.x+q.X||Math.max(a[0],b[0],c[0])<q.x-q.X||Math.min(a[2],b[2],c[2])>q.z+q.Z||Math.max(a[2],b[2],c[2])<q.z-q.Z)continue;
  const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=c[0]-a[0],wy=c[1]-a[1],wz=c[2]-a[2],nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx,A2=Math.sqrt(nx*nx+ny*ny+nz*nz);if(A2<.15)continue;
  const l=Math.sqrt(Math.max(ux*ux+uy*uy+uz*uz,wx*wx+wy*wy+wz*wz,(wx-ux)**2+(wy-uy)**2+(wz-uz)**2)),an=A2/l;if(an<.22)continue;const k=ny/A2;S_.push(...a,...b,...c,an>.5&&(dos?Math.abs(k)>.35:k<-.35)?1:0)}
 return S_.length?new Float32Array(S_):null}
{const f=sella;sella=function(Z,gu,fina){let L=null;const b=Z.s;if(b.n){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;const P=b.P;for(let i=0,n=b.n*3;i<n;i+=3){const x=P[i],z=P[i+2];if(x<x0)x0=x;if(x>x1)x1=x;if(z<z0)z0=z;if(z>z1)z1=z}
  for(const z of INTERIORES){const q=cm_sitio(z);if(!q||x0>q.x+q.X||x1<q.x-q.X||z0>q.z+q.Z||z1<q.z-q.Z)continue;const A=cm_criba(P,b.I,b.i,q);if(A){z.T.add(A);(L=L||[]).push([z,A]);cm_ver++}}}const c=f(Z,gu,fina);if(L)c.cm=L;return c};
 const g=borra;borra=function(c){if(c.cm){for(const[z,A]of c.cm)z.T.delete(A);c.cm=null;cm_ver++}g(c)}}
const cm_mov=o=>LC.puertas&&LC.puertas.some(p=>p.m===o)||LC.aspas&&LC.aspas.includes(o);
/* fuentes de un local: lo de los trozos y las mallas sueltas de sus obras */
function cm_fuentes(z){const q=z.q,L=[...z.T];for(const t of TZA){if(t.suelo||!t.G||!t.G.X.length||t.x0>q.x+q.X||t.x1<q.x-q.X||t.z0>q.z+q.Z||t.z1<q.z-q.Z)continue;for(const m of t.G.X)L.push(m)}return L}
function*cm_arma(z){const q=z.q,L=cm_fuentes(z),G={x:q.x-q.X,z:q.z-q.Z,n:Math.ceil(q.X*2)+1,m:Math.ceil(q.Z*2)+1},K=G.K=new Array(G.n*G.m),n2=G.n*2,m2=G.m*2,H=G.H=new Array(n2*m2),T_=[];let he=0;
 for(let s of L){if(s.isObject3D){const R_=[];s.updateMatrixWorld(true);s.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||o.userData.cmNo||cm_mov(o)||o.parent&&cm_mov(o.parent))return;const g=o.geometry,p=g.attributes.position;if(!p||!p.array||p.isInterleavedBufferAttribute)return;R_.push([p.array,g.index&&g.index.array,g.index?g.index.count:p.count,(Array.isArray(o.material)?o.material[0]:o.material).side===T.DoubleSide,o.matrixWorld])});for(const[p,I,n,dos,M]of R_)for(let i=0;i<n;i+=2400){const A=cm_criba(p,I,Math.min(n,i+2400),q,dos,M,i);if(A)T_.push(A);yield}}else T_.push(s)}
 let N=0;for(const A of T_)N+=A.length;const P=G.P=new Float32Array(N);{let k=0;for(const A of T_){P.set(A,k);k+=A.length}}G.mk=new Uint32Array(N/10);G.nq=0;
 const pasa=(k,u,W,D,to,fn)=>{const X=[P[k]-G.x,P[k+3]-G.x,P[k+6]-G.x],Z=[P[k+2]-G.z,P[k+5]-G.z,P[k+8]-G.z],i0=Math.max(0,Math.floor((Math.min(...X)-to+u/2)/u)),i1=Math.min(W-1,Math.floor((Math.max(...X)+to-u/2)/u+1)),j0=Math.max(0,Math.floor((Math.min(...Z)-to+u/2)/u)),j1=Math.min(D-1,Math.floor((Math.max(...Z)+to-u/2)/u+1)),E=[];let ar=(X[1]-X[0])*(Z[2]-Z[0])-(Z[1]-Z[0])*(X[2]-X[0]);const fl=Math.abs(ar)<.02;for(let e=0;e<3;e++){const f=(e+1)%3,dx=X[f]-X[e],dz=Z[f]-Z[e],l=Math.hypot(dx,dz);if(l>.05)E.push([-dz/l*(ar<0?-1:1),dx/l*(ar<0?-1:1),X[e],Z[e]])}
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const x=(i+.5)*u,z=(j+.5)*u;let ok=true;for(const e of E){const d=(x-e[2])*e[0]+(z-e[3])*e[1];if(d<-to||fl&&d>to){ok=false;break}}if(ok)fn(i*D+j,x,z)}};
 for(let k=0;k<N;k+=10){pasa(k,1,G.n,G.m,.72,c=>{(K[c]||(K[c]=[])).push(k);he++});
  if(P[k+9]){const x0=P[k],y0=P[k+1],z0=P[k+2],ux=P[k+3]-x0,uy=P[k+4]-y0,uz=P[k+5]-z0,wx=P[k+6]-x0,wy=P[k+7]-y0,wz=P[k+8]-z0,D=ux*wz-uz*wx,a=Math.min(y0,P[k+4],P[k+7]),b=Math.max(y0,P[k+4],P[k+7]);
   pasa(k,.5,n2,m2,.3,(c,x,z)=>{x+=G.x-x0;z+=G.z-z0;const u=(x*wz-z*wx)/D,w=(ux*z-uz*x)/D,y=cl(y0+uy*u+wy*w,a,b),L=H[c]||(H[c]=[]);if(!L.some(h=>Math.abs(h-y)<.04))L.push(y);he++})}
  if(he>700){he=0;yield}}
 z.G=G;z.v=G.v=cm_ver}
/* techo sobre un punto, visto por alguien parado a la altura y (1e3 = cielo) */
function cm_techo1(G,i,j,y){if(i<0||j<0||i>=G.n*2||j>=G.m*2)return 1e3;const L=G.H[i*G.m*2+j];let m=1e3;if(L)for(let k=0;k<L.length;k++){const h=L[k];if(h>y+1.95&&h<m)m=h}return m}
const cm_techo=(G,x,z,y)=>cm_techo1(G,Math.floor((x-G.x)*2),Math.floor((z-G.z)*2),y);
/* el mismo, el mas bajo de lo que rodea y suavizado: es el que obedece la camara */
function cm_bajo(G,x,z,y){const u=(x-G.x)*2-.5,v=(z-G.z)*2-.5,i=Math.floor(u),j=Math.floor(v),p=u-i,q=v-j;let r=0;for(let a=0;a<2;a++)for(let b=0;b<2;b++){let m=y+9;for(let c=-1;c<2;c++)for(let d=-1;d<2;d++){const h=cm_techo1(G,i+a+c,j+b+d,y);if(h<m)m=h}r+=m*(a?p:1-p)*(b?q:1-q)}return r}
/* distancia hasta lo primero que tapa; las dos caras cuentan */
function cm_rayo(G,ox,oy,oz,dx,dy,dz,max){const P=G.P,K=G.K,M=G.mk,q=++G.nq,m=G.m;let e=max,X=ox-G.x,Z=oz-G.z,i=Math.floor(X),j=Math.floor(Z);const si=dx>0?1:-1,sj=dz>0?1:-1,di=Math.abs(1/(dx||1e-9)),dj=Math.abs(1/(dz||1e-9));let ti=(dx>0?i+1-X:X-i)*di,tj=(dz>0?j+1-Z:Z-j)*dj,t0=0;
 while(t0<=e){if(i<0||j<0||i>=G.n||j>=m)break;const L=K[i*m+j];if(L)for(let n=0;n<L.length;n++){const k=L[n];if(M[k/10]===q)continue;M[k/10]=q;const ax=P[k],ay=P[k+1],az=P[k+2],ux=P[k+3]-ax,uy=P[k+4]-ay,uz=P[k+5]-az,wx=P[k+6]-ax,wy=P[k+7]-ay,wz=P[k+8]-az,px=dy*wz-dz*wy,py=dz*wx-dx*wz,pz=dx*wy-dy*wx,D=ux*px+uy*py+uz*pz;if(D<1e-8&&D>-1e-8)continue;const f=1/D,sx=ox-ax,sy=oy-ay,sz=oz-az,u=(sx*px+sy*py+sz*pz)*f;if(u<0||u>1)continue;const qx=sy*uz-sz*uy,qy=sz*ux-sx*uz,qz=sx*uy-sy*ux,v=(dx*qx+dy*qy+dz*qz)*f;if(v<0||u+v>1)continue;const w=(wx*qx+wy*qy+wz*qz)*f;if(w>.01&&w<e)e=w}
  if(ti<tj){t0=ti;ti+=di;i+=si}else{t0=tj;tj+=dj;j+=sj}}return e}
const CM_0={P:[],K:[],mk:[],nq:0,n:0,m:0,x:0,z:0};
/* ---- estado y eleccion del local ---- */
const CM={z:null,z2:null,G:null,on:0,w:0,r:0,rz:null,d:4.4,h:99,la:0,ob:null,n:0,t:0,f:0,op:1,po:0,ba:0,ca:0,px:0,pz:0,ms:0};
const cm_en=(z,x,zz,y)=>{const q=z.q;return!!q&&y>q.y-1.5&&y<q.y+z.alto&&(z.R?Math.hypot(x-q.x,zz-q.z)<z.R:dentro(q,x,zz,CM.w>0?-.12:-.4))};
function cm_elige(){if(CM.n++%6&&CM.z)return;let b=null,e=7,b2=null,e2=9;for(const z of INTERIORES){const q=cm_sitio(z);if(!q)continue;const dx=J.x-q.x,dz=J.z-q.z;if(Math.abs(dx)>q.X+8||Math.abs(dz)>q.Z+8)continue;let d;if(z.R)d=Math.hypot(dx,dz)-z.R+.01;else{const u=Math.abs(dx*q.c-dz*q.s)-q.w,v=Math.abs(dx*q.s+dz*q.c)-q.d;d=u<0&&v<0?-50:Math.hypot(Math.max(0,u),Math.max(0,v))}if(d<e){if(b){e2=e;b2=b}e=d;b=z}else if(d<e2){e2=d;b2=z}}CM.z=b;CM.z2=b2}
function cm_pide(dt){const z=CM.z;if(CM.ob){const t=performance.now();while(performance.now()-t<1.2)if(CM.ob.next().done){CM.ob=null;break}return}CM.t-=dt;if(z&&z.G&&CM.z2&&!CM.z2.G){const u=CM.z2;CM.ob=(function*(){yield*cm_arma(u);u.G.nf=cm_fuentes(u).length})();return}if(z&&(!z.G||z.v!==cm_ver&&CM.t<=0)){CM.t=.5;const n=cm_fuentes(z).length;if(z.G&&z.G.nf===n){z.v=cm_ver;return}CM.ob=(function*(){yield*cm_arma(z);z.G.nf=n})()}
 /* los que quedaron lejos sueltan su cuadricula */if(!(CM.n%240))for(const q of INTERIORES)if(q!==z&&q.G&&q!==CM.z2&&Math.hypot(q.q.x-J.x,q.q.z-J.z)>90)q.G=null}
/* ---- el personaje se aclara antes de tapar la pantalla ---- */
const CM_MT=new Map();
function cm_aclara(o){if(Math.abs(o-CM.op)<.01&&(o<1||CM.op===1)&&CM.yo===yo)return;if(CM.yo&&CM.yo!==yo)CM.yo.traverse(m=>{if(m._cm){m.material=m._cm;m._cm=null}});CM.yo=yo;CM.op=o;yo.traverse(m=>{if(!m.isMesh)return;if(o>=1){if(m._cm){m.material=m._cm;m._cm=null}return}if(Array.isArray(m.material))return;const b=m._cm||m.material;let c=CM_MT.get(b);if(!c){c=b.clone();c.onBeforeCompile=b.onBeforeCompile;c.customProgramCacheKey=b.customProgramCacheKey;c.transparent=true;c._o=b.opacity;CM_MT.set(b,c)}c.opacity=c._o*o;m._cm=b;m.material=c})}
function cm_lente(f,n){if(Math.abs(cam.fov-f)>.03||cam.near!==n){cam.fov=f;cam.near=n;cam.updateProjectionMatrix()}}
function cm_suelta(){if(CM.on){CM.on=0;CM.w=0;CM.h=99;CM.la=0;cm_aclara(1);cm_lente(cam.aspect<1?72:62,.3)}}
function cm_camara(dt){cm_elige();cm_pide(dt);const z=CM.z;if(!J.pie||!z&&CM.w<=0){cm_suelta();return false}
 if(z&&z.G)CM.G=z.G;else if(!z)CM.G=null;const G=z&&(z.G||CM.G),y0=J.y,en=z&&(z.ab?!!G&&cm_en(z,J.x,J.z,y0)&&cm_techo(G,J.x,J.z,y0)<y0+11:cm_en(z,J.x,J.z,y0));
 if(!CM.on){CM.on=1;CM.d=4.4;CM.h=y0+9;CM.w=0}
 if(Math.hypot(J.x-CM.x,J.z-CM.zz)>4){CM.w=en?1:0;CM.d=en?1.5:4.4;CM.h=y0+9;CM.ya=2}CM.x=J.x;CM.zz=J.z;/* aparecio en otro sitio */
 CM.w=cl(CM.w+(en?dt:-dt)/.4,0,1);{/* r: cuanto lleva dentro de ESTE local cerrado */const c=en&&!z.ab?z:null;if(c!==CM.rz){CM.rz=c;CM.r=CM.ya?1:0}else if(c)CM.r=Math.min(1,CM.r+dt/.4)}const w=ss(CM.w),q=z&&z.q,chico=q&&!z.ab?cl((8-2*Math.min(q.w,q.d))/4,0,1):0;
 const[mx,my]=CTRL.lee();ca-=mx;cp=cl(cp+my,-.12-.3*w,.9-.15*w);if(mx)giroT=2;if(!CTRL.pc&&Math.abs(CTRL.x)>.15&&giroT<1)ca-=CTRL.x*dt*1.3;giroT-=dt;
 const sa=Math.sin(ca),co=Math.cos(ca),L=4.4*(CTRL.zoom+(1-CTRL.zoom)*w)-w*(.9+.5*chico),lc=J.lc=(J.lc||0)+(cl((alt(J.x+sa*4,J.z+co*4)-alt(J.x-sa*4,J.z-co*4))/8,-.14,.14)*.8*(1-w)-(J.lc||0))*Math.min(1,dt*3);
 const py=y0+1.62;let x=J.x-sa*L,zz=J.z-co*L,y=y0+1.65+Math.sin(cp)*L-lc*L;
 /* techo: baja con suavidad, y nunca pasa del de encima */
 let H=y0+9;if(G)H=Math.min(cm_bajo(G,x,zz,y0),cm_bajo(G,J.x-sa*CM.d*.6,J.z-co*CM.d*.6,y0));else if(en)H=y0+z.h;CM.h=CM.ya?H:CM.h+(H-CM.h)*(1-Math.exp(-dt*(H<CM.h?11:4)));y=Math.min(y,Math.max(y0+1.2,CM.h-.3));
 y=Math.max(y,y0+.4,w>.5?-99:alt(x,zz)+.6);
 /* un dintel o un aviso encima: se agacha en vez de acercarse de golpe */
 const vxz=q=>cl((J[q]-CM[q==='x'?'px':'pz'])/(dt||1),-8,8)*.3;if(G&&y>py+.25){const X=x-J.x,Z=zz-J.z,r=(Y,ax,az)=>{const l=Math.hypot(X,Y,Z);return cm_rayo(G,J.x+ax,py,J.z+az,X/l,Y/l,Z/l,l)/l},ax=CM.ya?0:vxz('x'),az=CM.ya?0:vxz('z'),h=Math.min(r(y-py,0,0),r(y-py,ax,az));let v=0;if(h<.93)v=Math.min(r(.1,0,0),r(.1,ax,az))>h+.14?1:0;CM.ba=CM.ya?v:CM.ba+(v-CM.ba)*(1-Math.exp(-dt*(v?11:3)));y-=(y-py-.1)*CM.ba}
 let dx=x-J.x,dy=y-py,dz=zz-J.z,D=Math.hypot(dx,dy,dz);dx/=D;dy/=D;dz/=D;let f=D;const rx=-co,rz=sa;/* derecha de la pantalla */
 if(G){let e=D+.3;for(let i=0;i<4;i++){const o=i===1?.2:i===2?-.2:0;e=Math.min(e,cm_rayo(G,J.x+rx*o,py+(i===3?.2:0),J.z+rz*o,dx,dy,dz,e))}f=Math.min(f,Math.max(Math.min(.12,e*.5),e-.3))}
 if(!G||w<.5){const h=Math.hypot(dx,dz);for(let s=.6;s<f;s+=.22){const X=J.x+dx*s,Z=J.z+dz*s,B=cerca(X,Z);let k=0;for(;k<B.length;k++){const b=B[k];if((b.w>.45||b.d>.45)&&dentro(b,X,Z,.25)&&(!altoDe(b)||sa_tope(b)>py+dy*s)&&!(b.y0>y0+2.6)&&!(G&&b.y0!==undefined))break}if(k<B.length){f=Math.max(.5,s-.22);break}}}
 /* adentro no se sale por la puerta; al cruzar, el limite se cierra en 0,4 s */
 if(z&&!z.ab&&en){const u=(J.x-q.x)*q.c-(J.z-q.z)*q.s,v=(J.x-q.x)*q.s+(J.z-q.z)*q.c,a=dx*q.c-dz*q.s,b=dx*q.s+dz*q.c,m=(1-ss(CM.r))*4.2-.22;if(Math.abs(a)>1e-4)f=Math.min(f,Math.max(.12,(q.w+m-u*Math.sign(a))/Math.abs(a)));if(Math.abs(b)>1e-4)f=Math.min(f,Math.max(.12,(q.d+m-v*Math.sign(b))/Math.abs(b)))}
 /* mira un poco adelante de donde va el giro y el paso (hasta 0,3 s): se acerca antes de llegar al estorbo, y no de golpe */
 let g=f;if(G&&dt>0){const vg=cl((ca-CM.ca)/dt,-9,9),vx=cl((J.x-CM.px)/dt,-8,8),vz=cl((J.z-CM.pz)/dt,-8,8),mv=Math.abs(vg)+Math.abs(vx)+Math.abs(vz);if(mv>.2&&!CM.ya)for(const t of[.1,.2,.32]){const a=ca+vg*t,h=Math.hypot(dx,dz);g=Math.min(g,Math.max(.3,cm_rayo(G,J.x+vx*t,py,J.z+vz*t,-Math.sin(a)*h,dy,-Math.cos(a)*h,g+.3)-.3))}}CM.ca=ca;CM.px=J.x;CM.pz=J.z;
 CM.d=CM.ya?f:Math.min(CM.d+(g-CM.d)*(1-Math.exp(-dt*(g<CM.d?16:3.2))),f+.12);const d=CM.d;
 /* sin espacio: hombro cercano, por el lado que este libre */
 const k=G?ss((1.5-d)/.9):0;let la=0;if(k>0){const a=cm_rayo(G,J.x,py,J.z,rx,0,rz,.7),b=cm_rayo(G,J.x,py,J.z,-rx,0,-rz,.7);la=(a>=b-.05?Math.min(.42,a-.24):-Math.min(.42,b-.24))*k}if(!k&&en&&!(CM.n%3)){/* un poste delgado justo en medio: se corre de lado */CM.po=0;const B=cerca(J.x-sa,J.z-co);for(let i=0;i<B.length;i++){const b=B[i],r=Math.max(b.w,b.d);if(r>.26||b.y0>y0+1.5||altoDe(b)&&sa_tope(b)<y0+1.7)continue;const u=(b.x-J.x)*-sa+(b.z-J.z)*-co,v=(b.x-J.x)*rx+(b.z-J.z)*rz;if(u>.4&&u<d&&Math.abs(v)<.32+r){CM.po=(v>0?-1:1)*(.85+r-Math.abs(v)*.5)*Math.min(1,d/u*.8);break}}}
 if(!k&&en&&CM.po&&cm_rayo(G||CM_0,J.x,py,J.z,rx*Math.sign(CM.po),0,rz*Math.sign(CM.po),Math.abs(CM.po)+.4)>Math.abs(CM.po)+.35)la=CM.po;CM.la+=(la-CM.la)*(CM.ya?1:1-Math.exp(-dt*9));if(CM.ya)CM.ya--;
 x=J.x+dx*d+rx*CM.la;zz=J.z+dz*d+rz*CM.la;y=py+dy*d+.1*k;if(G){const t=Math.min(cm_techo(G,x,zz,y0),z.ab?1e3:cm_techo(G,J.x,J.z,y0)),l0=y;if(t<900)y=Math.min(y,t-.25);if(l0-y>.02||Math.abs(CM.la)>.03){/* corrida de lado o mas baja: que tampoco quede nada en medio */const a=x-J.x,b=y-py,c=zz-J.z,l=Math.hypot(a,b,c)||1,e=cm_rayo(G,J.x,py,J.z,a/l,b/l,c/l,l+.15)-.15;if(e<l){const m=Math.max(.02,e)/l;x=J.x+a*m;y=py+b*m;zz=J.z+c*m}}}
 cam.position.set(x,y+(temb>0?Math.sin(reloj*70)*temb*.3*Math.min(1,d/3):0),zz);cam.lookAt(J.x+sa*3+rx*CM.la*.7,y0+1.6-Math.sin(cp)*1.2+lc*3,J.z+co*3+rz*CM.la*.7);
 CM.f=(5+5*chico)*w;cm_lente((cam.aspect<1?72:62)+CM.f,w>.02||G?.1:.3);cm_aclara(cl((Math.hypot(x-J.x,zz-J.z,(y-py)*.6)-.32)/.55,0,1));return true}
