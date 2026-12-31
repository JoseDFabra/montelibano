/* ---- base: utilidades compartidas ---- */
const $=id=>document.getElementById(id),T=window.THREE;
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},pick=a=>a[rnd()*a.length|0];
/* hypot del navegador es lento y deja basura: esta cuenta lo mismo */
Math.hypot=function(a,b,c,d){return d!==undefined?Math.sqrt(a*a+b*b+c*c+d*d):c!==undefined?Math.sqrt(a*a+b*b+c*c):b!==undefined?Math.sqrt(a*a+b*b):a===undefined?0:Math.abs(a)};
const cl=(v,a,b)=>v>b?(b>a?b:a):v>a?v:v!==v?v:a,ss=t=>{t=cl(t,0,1);return t*t*(3-2*t)};
const angd=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const S=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.3,1600);
T.ShaderChunk.fog_vertex=T.ShaderChunk.fog_vertex.replace('- mvPosition.z','length(mvPosition.xyz)');/* niebla por distancia real, no por profundidad */
/* tuberia de luz: los colores hex se tratan como sRGB, se ilumina en lineal y sale con curva filmica. Vale para TODO material con luz (tambien gente y vehiculos); MeshBasic no cambia */
for(const k of['lambert','phong','toon','standard','physical']){const l=T.ShaderLib[k];if(!l)continue;l.fragmentShader=l.fragmentShader.replace('vec3 totalEmissiveRadiance = emissive;','vec3 totalEmissiveRadiance = emissive*emissive;').replace('#include <alphatest_fragment>','#include <alphatest_fragment>\n diffuseColor.rgb*=diffuseColor.rgb;')
 .replace('#include <encodings_fragment>','vec3 tq=gl_FragColor.rgb*.80;tq=(tq*(2.51*tq+.03))/(tq*(2.43*tq+.59)+.14);tq=sqrt(clamp(tq,0.,1.));tq=mix(tq*vec3(.95,.985,1.05),tq*vec3(1.025,1.,.955),dot(tq,vec3(.3,.55,.15)));gl_FragColor.rgb=mix(vec3(dot(tq,vec3(.3,.55,.15))),tq,.88);')}
const mat=new T.MeshLambertMaterial({vertexColors:true});
const O=new T.Object3D(),C=new T.Color();
const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,n=8)=>new T.CylinderGeometry(a,b,h,n);
const prisma=(()=>{const a=[-.5,0,.5],b=[.5,0,.5],c=[.5,0,-.5],d=[-.5,0,-.5],e=[-.5,1,0],f=[.5,1,0],g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([a,b,f,a,f,e,c,d,e,c,e,f,d,a,e,b,c,f].flat(),3));g.computeVertexNormals();return g})();
/* une piezas moviles [geometria,color,x,y,z,rx,ry,rz] en UNA malla (personas, vehiculos, botes) */
function une(ps){const P=[],Q=[],K=[];for(const[g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0]of ps){const q=g.index?g.toNonIndexed():g.clone();O.position.set(x,y,z);O.rotation.set(rx,ry,rz);O.scale.set(1,1,1);O.updateMatrix();if(!q.attributes.normal)q.computeVertexNormals();q.applyMatrix4(O.matrix);C.set(c);const p=q.attributes.position,n=q.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));Q.push(n.getX(i),n.getY(i),n.getZ(i));K.push(C.r,C.g,C.b)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Q,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));return g}
const malla=ps=>new T.Mesh(une(ps),mat);
/* ---- mundo fijo: todo lo que no se mueve va con pon() dentro de una tarea (ver 'trozos'); se funde en dos mallas por trozo: matM (solidos con textura) y matH (hojas y avisos con recorte) ----
 tipos de superficie (ultimo parametro de pon/tri/quad, o por color en TIPO): */
const LISO=0,LADR=1,PANE=2,ZINC=3,TEJA=4,CONC=5,ASFA=6,TIER=7,PAST=8,TABL=9,MADE=10,CORT=11,PAJA=12,CORTEZA=13,ESCA=14,VIDR=15,ESTA=16,ROPA=17,RAYA=30;
const TIPO={},tipos=(t,...l)=>l.flat().forEach(c=>TIPO[c]=t);
const TR0={};
/* destino de lo que se dibuja: DG = lo grueso (se ve hasta la niebla), DM = piezas medianas (a media distancia), DF = lo fino (solo de cerca). null = no se escribe. NV: 1 obliga a fino, 2 a mediano, -1 a grueso, 0 segun tamano. PLAN: solo se registran choques, sombras y sitios */
let DG=null,DM=null,DF=null,NV=0,PLAN=true,BB=null;
const bb_=(x,z,r=0)=>{if(x-r<BB[0])BB[0]=x-r;if(z-r<BB[1])BB[1]=z-r;if(x+r>BB[2])BB[2]=x+r;if(z+r>BB[3])BB[3]=z+r};
const chico=(a,b)=>a<b?(b<.5||a<.13&&b<3.4):(a<.5||b<.13&&a<3.4);/* medidas de una pieza: a que capa va */
const medio=(a,b)=>a<b?b<1.3||a<.4&&b<13:a<1.3||b<.4&&a<13;
/* azar propio para adornos: no mueve la secuencia de rnd() que ubica casas y arboles */
let sd2=1234567;const r2=()=>{sd2=(sd2*16807)%2147483647;return sd2/2147483647},pic2=a=>a[r2()*a.length|0];
const buf=()=>({n:0,i:0,cap:256,ci:384,P:new Float32Array(768),N:new Int8Array(1024),C:new Uint8Array(1024),A:new Uint8Array(1024),I:new Uint32Array(384)});
const crece=(b,v,i)=>{if(b.n+v>b.cap){while(b.n+v>b.cap)b.cap*=2;for(const[k,q]of[['P',3],['N',4],['C',4],['A',4]]){const a=new b[k].constructor(b.cap*q);a.set(b[k]);b[k]=a}}if(b.i+i>b.ci){while(b.i+i>b.ci)b.ci*=2;const a=new Uint32Array(b.ci);a.set(b.I);b.I=a}};
const _g={},_co=new Map();
const plana=g=>{let r=g._pl;if(!r){let q=g;if(!q.attributes.normal){q=g.index?g.toNonIndexed():g.clone();q.computeVertexNormals()}const n=q.attributes.position.count,t=q.type||'';r=g._pl=[q.attributes.position.array,q.attributes.normal.array,q.index?q.index.array:Uint32Array.from({length:n},(_,i)=>i),/Cylinder|Cone|Icosa|Sphere/.test(t)||!!g.suave];const A=r[0],m=[1e9,1e9,1e9],M=[-1e9,-1e9,-1e9];for(let i=0;i<A.length;i++){const k=i%3;if(A[i]<m[k])m[k]=A[i];if(A[i]>M[k])M[k]=A[i]}r.push(M[0]-m[0],M[1]-m[1],M[2]-m[2])}return r};
const colr=c=>{let r=_co.get(c);if(!r){C.set(c);r=[C.r*255|0,C.g*255|0,C.b*255|0,TIPO[c]||0];_co.set(c,r)}return r};
/* contexto de sombreado: SUE = altura del piso de la pieza (oscurece y mancha la base), ALE = altura del alero (oscurece debajo), ANG = giro de la tableta, AOV = oclusion fija 0..1 */
let SUE=null,ALE=null,ANG=0,AOV=1;
/* NOL: 255 mientras se dibuja un bombillo (lisos): de noche brilla solo. no_an = tercer dato del vertice: giro (tableta), pasto, bombillo, o que vidrio se prende de noche (por casa y por ventana) */
let NOL=0,no_va=0;const no_h2=(a,b)=>{const s=Math.sin(a*12.9898+b*78.233)*43758.5453;return s-Math.floor(s)},no_an=(ty,x,z)=>ty===PAST?ANG||205:ty===VIDR?1+254*(.45*no_h2(Math.floor(x/9),Math.floor(z/9))+.55*no_h2(Math.round(x*2),Math.round(z*2)))|0:ty===LISO?NOL:ANG;
const ox_=y=>SUE===null?255:cl((y-SUE+1)*18.2,0,255),oy_=y=>ALE===null?255:cl((ALE-y+1)*18.2,0,255);

/* pon(geo,color,x,y,z,giroY,sx,sy,sz,giroX,tipo): agrega una pieza fija. Reusa geometrias (UNO, prisma...) con escala */
function pon(g,c,x,y,z,r=0,sx=1,sy=1,sz=1,rx=0,tipo){if(BB)bb_(x,z);if(!DG&&!DM&&!DF)return;const G_=g._pl||plana(g),P=G_[0];let D=NV?NV>1?DM:NV>0?DF:DG:DF;if(!NV){const a=Math.abs(G_[4]*sx),b=Math.abs(G_[5]*sy),d=Math.abs(G_[6]*sz),M=Math.max(a,b,d),m=Math.min(a,b,d);const e=a+b+d-M-m;if(!chico(e,M))D=(P.length>30?M<2.2||e<.3&&M<14&&!(b>5&&!rx):medio(e,M))?DM:DG}if(!D)return;const N=G_[1],I=G_[2],sua=G_[3],t=D.s,n=P.length/3;crece(t,n,I.length);/* giro Y y luego X, escala: la matriz a mano */const cr=Math.cos(r),sr=Math.sin(r),ca=rx?Math.cos(rx):1,sa=rx?Math.sin(rx):0,e0=cr*sx,e2=-sr*sx,e4=sr*sa*sy,e5=ca*sy,e6=cr*sa*sy,e8=sr*ca*sz,e9=-sa*sz,e10=cr*ca*sz,no=sx&&sy&&sz,ix=no?1/sx:0,iy=no?1/sy:0,iz=no?1/sz:0,k=colr(c),R=k[0],G=k[1],B=k[2],aov=AOV*255;let ty=tipo===undefined?k[3]:tipo;if(sua&&ty!==CORTEZA&&ty!==ESCA)ty=LISO;
 let p=t.n*3,q=t.n*4;const b0=t.n,tI=t.I,tP=t.P,tN=t.N,tC=t.C,tA=t.A,an=no_an(ty,x,z);let ii=t.i;for(let i=0;i<I.length;i++)tI[ii++]=b0+I[i];t.i=ii;
 for(let i=0;i<P.length;i+=3){const a=P[i],b=P[i+1],d=P[i+2],Y=e5*b+e9*d+y;tP[p++]=e0*a+e4*b+e8*d+x;tP[p++]=Y;tP[p++]=e2*a+e6*b+e10*d+z;const u=N[i]*ix,v=N[i+1]*iy,w=N[i+2]*iz,X=cr*u+sr*sa*v+sr*ca*w,Q=ca*v-sa*w,Z=-sr*u+cr*sa*v+cr*ca*w,l=127/(Math.sqrt(X*X+Q*Q+Z*Z)||1);tN[q]=X*l;tN[q+1]=Q*l;tN[q+2]=Z*l;tC[q]=R;tC[q+1]=G;tC[q+2]=B;tC[q+3]=ty;tA[q]=ox_(Y);tA[q+1]=oy_(Y);tA[q+2]=an;tA[q+3]=aov;q+=4}t.n+=n}
function vert_(t,p,X,Y,Z,k,ty,w){const i=t.n*3,q=t.n*4;t.P[i]=p[0];t.P[i+1]=p[1];t.P[i+2]=p[2];t.N[q]=X;t.N[q+1]=Y;t.N[q+2]=Z;t.C[q]=k[0];t.C[q+1]=k[1];t.C[q+2]=k[2];t.C[q+3]=ty;t.A[q]=ox_(p[1]);t.A[q+1]=oy_(p[1]);t.A[q+2]=no_va;t.A[q+3]=w*255;t.n++}
const nor_=(a,b,d)=>{const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2],X=uy*vz-uz*vy,Y=uz*vx-ux*vz,Z=ux*vy-uy*vx,l=127/(Math.hypot(X,Y,Z)||1);return[X*l,Y*l,Z*l]};
/* tri(color,a,b,c,tipo): triangulo fijo suelto, puntos [x,y,z] en el mundo, antihorario visto desde afuera */
const lar_=(a,b)=>{const x=a[0]-b[0],y=a[1]-b[1],z=a[2]-b[2];return Math.sqrt(x*x+y*y+z*z)};
/* a que capa va un cuadro o un triangulo segun sus lados; sirve igual con puntos locales (el giro no cambia medidas) */
const capQ=(la,lb)=>NV?NV>1?DM:NV>0?DF:DG:(la-=1e-6,lb-=1e-6,chico(la,lb)?DF:medio(la,lb)?DM:DG),capQ4=(a,b,d,e)=>NV?NV>1?DM:NV>0?DF:DG:capQ(Math.max(lar_(a,b),lar_(d,e)),Math.max(lar_(b,d),lar_(e,a))),capT=(a,b,d)=>NV?NV>1?DM:NV>0?DF:DG:Math.max(lar_(a,b),lar_(b,d),lar_(a,d))<.5?DF:DG;
function tri(c,a,b,d,tipo){if(BB){bb_(a[0],a[2]);bb_(d[0],d[2])}if(!DG&&!DM&&!DF)return;const D=capT(a,b,d);if(!D)return;const t=D.s,k=colr(c),ty=tipo===undefined?k[3]:tipo,[X,Y,Z]=nor_(a,b,d);crece(t,3,3);no_va=no_an(ty,(a[0]+d[0])/2,(a[2]+d[2])/2);const n=t.n;t.I[t.i++]=n;t.I[t.i++]=n+1;t.I[t.i++]=n+2;for(const p of[a,b,d])vert_(t,p,X,Y,Z,k,ty,AOV)}
/* quad: 4 puntos; oc = oclusion por esquina opcional [4]; nn = normales por esquina opcionales (superficies curvas) */
function quad(c,a,b,d,e,tipo,oc,nn){if(BB){bb_(a[0],a[2]);bb_(d[0],d[2])}if(!DG&&!DM&&!DF)return;const D=capQ4(a,b,d,e);if(D)quad_(D,c,a,b,d,e,tipo,oc,nn)}
function quad_(D,c,a,b,d,e,tipo,oc,nn){const t=D.s,k=colr(c),ty=tipo===undefined?k[3]:tipo;let N=nor_(a,b,d);if(N[0]*N[0]+N[1]*N[1]+N[2]*N[2]<1)N=nor_(a,d,e);crece(t,4,6);no_va=no_an(ty,(a[0]+d[0])/2,(a[2]+d[2])/2);const n=t.n,I=t.I;let i=t.i;I[i++]=n;I[i++]=n+1;I[i++]=n+2;I[i++]=n;I[i++]=n+2;I[i++]=n+3;t.i=i;for(let j=0;j<4;j++){const M=nn?nn[j]:N;vert_(t,j<1?a:j<2?b:j<3?d:e,M[0],M[1],M[2],k,ty,oc?oc[j]:AOV)}}
/* tarjeta recortada (hojas, avisos): centro, medio ancho U, medio alto V, normal N, cuadro del atlas [u0,v0,u1,v1] en 0..255 */
const HOJ={hoja:[1,129,127,255],palma:[129,129,191,255],espiga:[193,129,255,255],pasto:[193,129,255,255]};
function carta(cu,c,x,y,z,ux,uy,uz,vx,vy,vz,nx,ny,nz,os=1){if(BB)bb_(x,z);if(!DG&&!DM&&!DF)return;const D=NV?NV>1?DM:NV>0?DF:DG:ux*ux+uy*uy+uz*uz<.14&&vx*vx+vy*vy+vz*vz<.14?DF:DG;if(!D)return;const t=D.f,k=colr(c);crece(t,4,6);const n=t.n,I=t.I;let i=t.i;I[i++]=n;I[i++]=n+1;I[i++]=n+2;I[i++]=n;I[i++]=n+2;I[i++]=n+3;t.i=i;const l=127/(Math.hypot(nx,ny,nz)||1);
 for(let j=0;j<4;j++){const a=j===1||j===2?1:-1,b=j>1?1:-1,p=t.n*3,q=t.n*4,o=b<0?os:1;t.P[p]=x+ux*a+vx*b;t.P[p+1]=y+uy*a+vy*b;t.P[p+2]=z+uz*a+vz*b;t.N[q]=nx*l;t.N[q+1]=ny*l;t.N[q+2]=nz*l;t.C[q]=k[0]*o;t.C[q+1]=k[1]*o;t.C[q+2]=k[2]*o;t.A[q]=a>0?cu[2]:cu[0];t.A[q+1]=b>0?cu[3]:cu[1];t.n++}}
const UNO=box(1,1,1),TUBO=new T.CylinderGeometry(.5,.5,1,9),TRONCO=new T.CylinderGeometry(.42,.5,1,7,1,true),BOLA=new T.IcosahedronGeometry(1,1),CONO=new T.ConeGeometry(.5,1,8);
/* bolita suave de 12 vertices */
const BOL12=(()=>{const f=(1+Math.sqrt(5))/2,v=[-1,f,0,1,f,0,-1,-f,0,1,-f,0,0,-1,f,0,1,f,0,-1,-f,0,1,-f,f,0,-1,f,0,1,-f,0,-1,-f,0,1].map(q=>q/Math.hypot(1,f)),g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(v,3));g.setIndex([0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1]);g.suave=true;return g})();
/* ---- texturas de codigo ---- */
const RUIDO=(()=>{/* 4 ruidos que se repiten, 256x256 */const n=256,D=new Uint8Array(n*n*4);for(let c=0;c<4;c++){const S0=new Float32Array(n*n);let am=1,lo=9,hi=-9;for(let o=0,L=[4,6,5,8][c];o<5&&L<200;o++,L*=2,am*=.52){const G=new Float32Array(L*L);for(let i=0;i<L*L;i++)G[i]=r2();const T1=new Float32Array(n),T2=new Uint8Array(n),T3=new Uint8Array(n);for(let x=0;x<n;x++){const u=x*L/n,i=Math.floor(u),f=u-i;T1[x]=f*f*(3-2*f);T2[x]=i%L;T3[x]=(i+1)%L}
  for(let y=0;y<n;y++){const a=T2[y]*L,b=T3[y]*L,v=T1[y],w=y*n;for(let x=0;x<n;x++){const p=T2[x],q=T3[x],u=T1[x];S0[w+x]+=am*((G[a+p]*(1-u)+G[a+q]*u)*(1-v)+(G[b+p]*(1-u)+G[b+q]*u)*v)}}}
  for(const v of S0){if(v<lo)lo=v;if(v>hi)hi=v}for(let i=0;i<n*n;i++)D[i*4+c]=(S0[i]-lo)/(hi-lo)*255}
 return D})();
const texR=(()=>{const t=new T.DataTexture(RUIDO,256,256,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
/* 18 superficies que se repiten. rgb = multiplicador (128 = color tal cual), a = cuanto manda el color propio de la textura (oxido, mezcla, desconchado) */
function texSuperficies(n){const NC=18,D=new Uint8Array(n*n*4*NC),K=256/n,R=RUIDO,N=(c,x,y)=>R[((y&255)<<8|(x&255))*4+c]/255,H=(a,b)=>{const s=Math.sin(a*12.9898+b*78.233)*43758.5453;return s-Math.floor(s)},hz=new Float32Array(65536);for(let i=0;i<65536;i++)hz[i]=r2();const W=(x,y)=>hz[(y&255)<<8|(x&255)];let r,g,b,a;const S1=(q,w=1,e=0)=>{r=q*(1+e);g=q;b=q*(1-e);a=0},MX=(R1,G1,B1,k)=>{r+=(R1-r)*k;g+=(G1-g)*k;b+=(B1-b)*k;a=Math.max(a,k)};
 const F=[(x,y)=>S1(.47+N(0,x,y)*.05+W(x,y)*.02),
 (x,y)=>{const f=y>>4,X=x+(f&1)*16,c=(X>>5)&7,bx=X&31,by=y&15,m=N(1,x*2,y*2);if(bx<2||by<2){S1(.4);MX(.60-m*.16,.55-m*.16,.48-m*.15,.9)}else{const t=H(c,f);S1(.40+t*.17+(W(x,y)-.5)*.07+(m-.5)*.14-(by<4?.05:0)+(by>13?.04:0),1,(H(f,c+9)-.5)*.12);if(t>.93)MX(.30,.2,.17,.5)}},
 (x,y)=>{const m=N(0,x,y),q=N(1,x,y),k=N(2,x,y);S1(.45+m*.09+(W(x,y)-.5)*.025);if(Math.abs(q-.5)<.006&&m>.45)S1(.38);const d=k*.75+N(3,x*2,y*2)*.25;if(d>.765){MX(.60+W(x,y)*.05,.555,.48,Math.min(.85,(d-.765)*40));if(d<.775){r*=.75;g*=.75;b*=.75}}},
 (x,y)=>{const c=Math.cos((x&15)/16*6.2832),m=N(1,x,y>>2),q=N(3,x*3,y);S1(.46+c*.15+(m-.5)*.1);const ox=m*.6+q*.4+((y&127)<14?.13*(1-(y&127)/14):0)+(x%128<3?.1:0);if(ox>.6)MX((.47+q*.12)*(1+c*.25),(.26+q*.08)*(1+c*.25),(.15+q*.04)*(1+c*.25),Math.min(.72,(ox-.6)*4.5));if((y&127)<2)S1(.27);if((y&63)===9&&(x&31)===0)S1(.25)},
 (x,y)=>{const c=x>>5,u=(x&31)/32-.5,f=y>>6,v=(y&63)/64,p=Math.sqrt(Math.max(0,1-4*u*u*.92)),h=H(c,f);S1((.2+p*.36)*(.62+Math.min(1,v*2.6)*.42)*(.84+h*.3)+(W(x,y)-.5)*.04,1,(h-.5)*.12);if(v<.05)S1(.13);const m=N(2,x*2,y*2);if(m>.62)MX(.25,.24,.19,Math.min(.55,(m-.62)*4))},
 (x,y)=>{const m=N(0,x,y),q=N(3,x*2,y*2);S1(.43+m*.1+q*.05+(W(x,y)-.5)*.05);if(W(x+7,y*3)>.985)S1(.36);if((x&127)<1||(y&127)<1)S1(.38);if(Math.abs(N(1,x,y)-.47)<.005&&m>.5)S1(.3)},
 (x,y)=>{const w=W(x,y),m=N(0,x,y),q=N(2,x*2,y*2);S1(.42+m*.12+(w-.5)*.13+(q-.5)*.05);const g1=Math.abs(N(1,x,y)-.5),g2=Math.abs(N(3,x*2,y*2)-.5);if(g1<.005&&m>.42)S1(.33);else if(g2<.009&&m>.68)S1(.35);if(m<.2)S1(.385+(w-.5)*.09)},
 (x,y)=>{const w=W(x,y),m=N(0,x,y),q=N(3,x*2,y*2);S1(.40+m*.13+q*.07+(w-.5)*.06,1,(m-.5)*.06);if(W(x>>1,(y>>1)+90)>.972)S1(.60+w*.08)},
 (x,y)=>{const m=N(1,x*2,y*2),k=W(x,(y>>2)+N(0,x,y)*30|0),q=N(0,x,y);S1(.30+k*.22+m*.16);r*=.85+q*.35;b*=.8},
 (x,y)=>{const c=x>>6,f=y>>6,u=x&63,v=y&63,h=H(c+3,f);S1(.43+h*.09+N(0,x,y)*.06+(W(x,y)-.5)*.04);if(u<2||v<2)S1(.29);else if(u<4||v<4)S1(.53);if(((u&15)===8||(v&15)===8)&&h<.5)S1(.42);if(h>.90&&N(3,x*2,y*2)>.6)MX(.44,.40,.34,.6)},
 (x,y)=>{const c=x>>5,u=x&31,m=N(1,x*4+c*37,(y>>3)+c*70);S1(.36+m*.24+H(c,1)*.07+(W(x,y)-.5)*.03);if(u<2)S1(.17);else if(u<4)S1(.5)},
 (x,y)=>{const v=y&15,m=N(0,x,y);S1(.34+Math.sin(v/15*3.1416)*.19+(m-.5)*.09);if(v<1)S1(.2);if(m*.6+N(3,x,y>>1)*.4>.70)MX(.40,.29,.21,.28)},
 (x,y)=>{const q=W(x,(y>>4)+((x*7)&3)),v=(y&63)/64;S1((.28+q*.3)*(.65+v*.45)+N(0,x,y)*.06)},
 (x,y)=>{const m=N(1,x*3,y>>1),q=N(3,x*4,y);S1(.30+m*.26+q*.1+(W(x,y)-.5)*.05);if((y&31)<2&&m>.5)S1(.27)},
 (x,y)=>{const f=y>>4,X=x+(f&1)*8,u=(X&15)/15-.5,v=(y&15)/15,d=Math.hypot(u,(v-.1)*.62);S1(.42+Math.min(.17,d*.3)+(d>.46?-.13:0)+(W(x,y)-.5)*.03)},
 (x,y)=>{S1(.44+N(0,x,y)*.12)},
 (x,y)=>{const f=y>>6,v=(y&63)/64;if(v<.07){S1(.3);MX(.36,.29,.21,1);return}if(v<.10){S1(.1);MX(.10,.08,.06,1);return}const X=(x+f*83)&255,B=X/43|0,gr=H(B,f),an=[7,9,11,14][gr*4|0],i=(X-B*43)/an|0,u=((X-B*43)%an)/an-.5,al=.42+H(B,f+20)*.42,h=H(B,f+7)*9|0,P=[[.52,.2,.16],[.62,.5,.24],[.22,.34,.46],[.70,.66,.57],[.28,.42,.28],[.58,.36,.2],[.44,.36,.3],[.30,.22,.17],[.62,.60,.55]][(h+(H(B*7+i,f)>.8?3:0))%9],bo=H(B,f+31)>.55,q=(v-.10)/al;S1(.2);
  const an2=bo?(q>.66?.13:q>.55?.25:.36):.43;if(q<1&&Math.abs(u)<an2&&(X-B*43)<40){const s=(.5+.4*Math.cos(u*3.2))*(1.02-v*.35),e=q>.22&&q<.5?1.3:q>.92?.7:1;MX(P[0]*s*e,P[1]*s*e,P[2]*s*e,1)}else MX(.13-v*.05,.105-v*.04,.08-v*.03,1)},
 (x,y)=>{const f=y>>7,v=(y&127)/127,i=x/21|0,u=(x%21)/21-.5,h=H(i,f+3),P=[[.62,.25,.22],[.24,.33,.48],[.76,.73,.66],[.66,.52,.3],[.32,.44,.37],[.6,.42,.5],[.15,.16,.2]][H(i,f)*7|0],an=v>.72?.46*(1-(v-.72)*2.2):v>.6?.46:.34;S1(.2);if(v>.22+h*.18&&v<.93&&Math.abs(u)<an){const s=.62+.3*Math.cos(u*4+h*3)+N(3,x*3,y)*.15;MX(P[0]*s,P[1]*s,P[2]*s,1)}else if(v>.955)MX(.5,.5,.5,1);else MX(.13,.1,.08,1)}];
 for(let c=0;c<NC;c++){const f=F[c];let o=c*n*n*4;for(let y=0;y<n;y++)for(let x=0;x<n;x++){f(x*K|0,y*K|0);D[o++]=cl(r*255,0,255);D[o++]=cl(g*255,0,255);D[o++]=cl(b*255,0,255);D[o++]=cl(a*255,0,255)}}
 const t=new T.DataTexture2DArray(D,n,n,NC);t.format=T.RGBAFormat;t.type=T.UnsignedByteType;t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=n>200?4:1;t.needsUpdate=true;return t}
/* avisos del comercio: van todos en el mismo atlas de las hojas (una sola malla por cuadra) */
const AVISOS=[['Tienda La Esquina','#d8342b','#fff'],['Panadería','#f3c43a','#5a2a1a'],['Ferretería','#2061a8','#fff'],['Peluquería','#e6a0b4','#3a1d3a'],['Variedades','#7a2f8a','#ffe14a'],['Papelería','#f7f3e6','#1d3f7a'],['Taller de motos','#23282b','#ffc928'],['Billares','#1f6b46','#fff'],['Jugos naturales','#e8712a','#fff8e0'],['Fritos y peto','#ffc928','#a8251d'],['Celulares','#1c2f55','#6fd0e8'],['Miscelánea','#f2efe0','#a8251d'],['Carnicería','#a8251d','#fff'],['Repuestos','#f7f3e6','#23282b'],['Calzado','#5a3a24','#ffe9b8'],['Restaurante','#1f8a5b','#fff'],['Giros','#ffd21f','#1b3f94'],['Licorera','#1d1a2a','#e8b84a'],['Minutos','#e8553a','#fff'],['Ropa y moda','#f5e3e6','#9c2f5a'],['Óptica','#dfeef2','#1d4a5a'],['Heladería','#8fd0d8','#b0304a'],['Lavadero de motos','#2b7f9a','#fff'],['Montallantas','#e9e4d4','#1d1d1d'],['Granero El Paisa','#e9d7a8','#7a2f25'],['Agropecuaria','#2f6b34','#ffe14a'],['Se vende hielo','','#1b4a8a'],['Se arreglan ventiladores','','#a8251d'],['Hay suero y queso','','#1f5b3a'],['Se cosen pantalones','','#5a2a6a'],['Bollo limpio','','#7a3a1a'],['Prohibido botar basura','','#a8251d']];
const avisoUV=i=>{const c=i%4,f=i>>2;return[c*64+.5,128-(f+1)*16+.5,c*64+63.5,128-f*16-.5]};
function texHojas(n){const k=document.createElement('canvas');k.width=k.height=n;const g=k.getContext('2d'),E=n/1024;g.scale(E,E);const gr=(v,a=1)=>`rgba(${v*255|0},${v*262>255?255:v*262|0},${v*225|0},${a})`;
 const hoja=(x,y,an,l,w,v)=>{g.save();g.translate(x,y);g.rotate(an);g.fillStyle=gr(v);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.45,-w,l,0);g.quadraticCurveTo(l*.45,w,0,0);g.fill();g.strokeStyle=gr(v*1.25,.5);g.lineWidth=1.3;g.beginPath();g.moveTo(0,0);g.lineTo(l*.9,0);g.stroke();g.restore()};
 /* ramo de hojas (0..512) */
 g.save();g.beginPath();g.rect(0,0,512,512);g.clip();for(let i=0;i<14;i++){const a=i*2.4,q=60+i*9;g.strokeStyle=gr(.22);g.lineWidth=4;g.beginPath();g.moveTo(256,256);g.lineTo(256+Math.cos(a)*q,256+Math.sin(a)*q);g.stroke()}
 for(let i=0;i<620;i++){const t=i/620,a=r2()*6.283,q=(176+38*Math.sin(a*5+1)+24*Math.sin(a*11))*Math.sqrt(r2()),l=30+r2()*26;hoja(256+Math.cos(a)*q,256+Math.sin(a)*q,r2()*6.28,l,8+r2()*7,.24+t*.2+r2()*.2)}g.restore();
 /* penca de palma: nace abajo (512..768) */
 g.save();g.beginPath();g.rect(512,0,256,512);g.clip();for(let i=0;i<46;i++){const t=i/46,y=505-t*470,l=(30+Math.sin(Math.min(1,t*1.25+.12)*3.0)*96);for(const s of[-1,1])hoja(640,y,-Math.PI/2+s*(1.18-t*.62)+(r2()-.5)*.12,l*(.85+r2()*.25),6.5,.36+r2()*.24)}g.strokeStyle=gr(.5);g.lineWidth=6;g.beginPath();g.moveTo(640,512);g.lineTo(640,60);g.stroke();g.restore();
 /* mechon de pasto (768..1024) */
 g.save();g.beginPath();g.rect(768,0,256,512);g.clip();for(let i=0;i<58;i++){const x=838+r2()*116,dx=(x-896)*(.8+r2()*1.1)+(r2()-.5)*50,h=170+r2()*310,v=.3+r2()*.32,w=5+r2()*6;g.fillStyle=gr(v);g.beginPath();g.moveTo(x-w,514);g.quadraticCurveTo(x-w*.5+dx*.2,512-h*.6,cl(x+dx,774,1018),512-h);g.quadraticCurveTo(x+w+dx*.2,512-h*.55,x+w,514);g.fill()}g.restore();
 /* avisos */
 AVISOS.forEach(([t,f,c],i)=>{const x=(i%4)*256,y=512+(i>>2)*64;if(f){g.fillStyle=f;g.fillRect(x,y,256,64);g.fillStyle='#0000001c';g.fillRect(x,y+56,256,8);g.fillStyle='#ffffff1c';g.fillRect(x,y,256,4)}g.fillStyle=c;let s=44;const fu=f?['900 #px "Arial Black",Arial,sans-serif','italic 900 #px Georgia,serif','700 #px "Trebuchet MS",Arial,sans-serif'][i%3]:'700 #px "Comic Sans MS","Chalkboard SE",cursive,Arial';do g.font=fu.replace('#',s--);while(g.measureText(t).width>232&&s>9);g.textAlign='center';g.textBaseline='middle';g.fillText(t,x+128,y+34);if(f)for(let j=0;j<16;j++){g.fillStyle=`rgba(70,50,30,${r2()*.16})`;g.beginPath();g.ellipse(x+r2()*256,y+64-r2()*r2()*60,4+r2()*20,2+r2()*6,0,0,6.3);g.fill()}});
 const im=g.getImageData(0,0,n,n).data,D=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const s=((n-1-y)*n+x)*4,d=(y*n+x)*4,a=im[s+3],q=y>=n/2;if(a<8){D[d]=q?88:150;D[d+1]=q?95:145;D[d+2]=q?74:130;D[d+3]=0}else{D[d]=im[s];D[d+1]=im[s+1];D[d+2]=im[s+2];D[d+3]=a}}
 const t=new T.DataTexture(D,n,n,T.RGBAFormat);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=2;t.needsUpdate=true;return t}
const UM={tx:{value:null},ru:{value:texR},lm:{value:null},lr:{value:new T.Vector4()},rs:{value:0},t:{value:0},ci:{value:new T.Color('#a9c6d8')},fi:{value:new T.Vector4(0,-99,0,0)}/* quien roza las matas: x,y,z y fuerza (46-fisica.js) */};
const matM=new T.MeshLambertMaterial({vertexColors:true}),matH=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,alphaTest:.5});let matHp=null;
matM.onBeforeCompile=(s,R)=>{const g2=R.capabilities.isWebGL2;Object.assign(s.uniforms,{tx:UM.tx,ru:UM.ru,lm:UM.lm,lr:UM.lr,rs:UM.rs,ci:UM.ci});
 s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
 attribute vec4 aux;varying vec2 vU;varying vec4 vA;varying vec3 vW;varying vec3 vN;
 float esc(float t){return t<.5?3.:t<1.5?1.6:t<2.5?4.:t<3.5?1.6:t<4.5?1.6:t<5.5?3.:t<6.5?5.5:t<7.5?4.:t<8.5?2.6:t<9.5?1.6:t<10.5?1.3:t<11.5?1.6:t<12.5?1.6:t<13.5?1.2:t<14.5?1.3:t<15.5?2.:t<16.5?2.5:t<17.5?2.6:5.5;}`)
 .replace('#include <begin_vertex>',`#include <begin_vertex>
 vW=position;vA=aux;vN=normal;float ty=floor(color.a*255.+.5);vec3 n0=normalize(normal);
 if(abs(n0.y)>.985||(ty>5.5&&ty<8.5)||ty>29.){float a=ty>8.5&&ty<9.5?aux.z*3.14159265:0.;vU=vec2(position.x*cos(a)-position.z*sin(a),position.x*sin(a)+position.z*cos(a));}
 else if(ty<.5||(ty>12.5&&ty<14.5))vU=vec2(position.x+position.z,position.y);
 else vU=vec2(position.x*n0.z-position.z*n0.x,position.y)/sqrt(1.-n0.y*n0.y);
 vU/=esc(ty);`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 ${g2?'precision highp sampler2DArray;uniform sampler2DArray tx;':''}uniform sampler2D ru,lm;uniform vec4 lr;uniform float rs;uniform vec3 ci;varying vec2 vU;varying vec4 vA;varying vec3 vW;varying vec3 vN;`)
 .replace('#include <color_fragment>',`float ty=floor(vColor.a*255.+.5),SB=1.;vec3 al=vColor.rgb;bool sue=(ty>5.5&&ty<9.5&&vN.y>.5)||ty>29.;
 vec4 m=texture2D(ru,vec2(vW.x+vW.y*.6,vW.z-vW.y*.5)*.019);
 ${g2?`vec4 s=texture(tx,vec3(vU,ty>29.?6.:ty));
 if(ty>29.){float w=smoothstep(.30,.5,s.g+(m.g-.5)*.35);al=mix(vec3(.50,.485,.46),al,w*.85);s.a=0.;s.rgb=mix(s.rgb,vec3(.5),.4);}
 if(ty>1.5&&ty<2.5)s.a*=step(.47,m.a);
 if(ty>7.5&&ty<8.5){vec4 q=${BAJO?'vec4(vec3(.36+m.a*.12),0.)':'texture(tx,vec3(vU*.65,7.))'};float k=smoothstep(.34,.62,vA.z+(s.g-.42)*.8+(m.r-.5)*.7);vec3 ti=vec3(.66,.53,.375)*2.*q.rgb;al=mix(ti,al*2.*s.rgb,k);}
 else al=mix(al*2.*s.rgb,s.rgb,s.a);`:''}
 al*=.86+m.r*.28;float hh=vA.x*14.-1.,dd=vA.y*14.-1.;float ao=vA.w;
 if(sue){vec4 l=texture2D(lm,(vW.xz-lr.xy)*lr.zw);vec4 q=${BAJO?'m.gbar':'texture2D(ru,vW.xz*.11)'};float cer=rs>1.?smoothstep(rs-9.,rs,distance(vW.xz,cameraPosition.xz)):1.;
  SB=1.-max(l.r,l.b*smoothstep(.38,.56,q.r*.6+q.a*.4))*cer;ao*=1.-l.g*.42;ao*=1.-l.b*.12;
  if(ty<7.5&&vN.y>.9){float mb=m.b*.8+q.g*.2;float ch=smoothstep(.80,.815,mb);if(ch>0.){vec3 v=normalize(cameraPosition-vW);float f=pow(1.-max(v.y,0.),3.);al=mix(al,mix(al*.45,ci*.82,.08+f*.38),ch*.85);}else al*=1.-.3*smoothstep(.72,.80,mb);}}
 else{if(abs(vN.y)<.4&&ty<5.5){vec4 q=${BAJO?'m.gbra':'texture2D(ru,vec2(vU.x*1.3,vW.y*.02+.3))'};float hu=smoothstep(1.1,.05,hh+(m.g-.5)*1.7+(q.g-.5)*.5);al=mix(al,al*vec3(.60,.565,.47),hu*.75);al*=1.-.26*smoothstep(1.7,.0,dd)*smoothstep(.5,.8,q.r);al*=1.-.05*smoothstep(.55,.8,q.b);}
  ao*=mix(.62,1.,smoothstep(-.1,.75,hh))*mix(.5,1.,smoothstep(.0,.85,dd));}
 if(ty>14.5&&ty<15.5){vec3 v=normalize(vW-cameraPosition),r=reflect(v,normalize(vN));float f=.10+.5*pow(1.-abs(dot(v,normalize(vN))),3.);float k=texture2D(ru,vec2(r.x+r.z,r.y*1.6)*.35).r;al=mix(al*(.55+.5*s.g),mix(vec3(.25,.27,.24),ci,smoothstep(.35,.6,k+r.y*.5)),f+.10*step(.5,k));}
 diffuseColor.rgb*=al*ao;
 if(nP.x>0.){if(ty>14.5&&ty<15.5&&abs(vN.y)<.5){float k=vA.z;nV=1.;if(k>nP.y){float o=fract(k*37.);nE=mix(vec3(1.,.33,.05),vec3(1.,.54,.16),o)*(o>.9?vec3(.4,.8,2.4):vec3(1.))*(.35+.45*m.g)*(1.5-vA.w)*(.82+.18*sin(vU.x*70.))*(.75+.5*fract(k*91.))*nP.z;}}else if(ty<.5&&vA.z>.5)nE=vec3(1.,.86,.62)*3.*nP.z;}`)
 .replace('getShadowMask()','min(getShadowMask(),SB)')};
matH.onBeforeCompile=s=>{Object.assign(s.uniforms,{t:UM.t,fi:UM.fi});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float t;uniform vec4 fi;varying float vH;').replace('#include <begin_vertex>','#include <begin_vertex>\nvH=step(.5,uv.y);{float q=t*1.25+position.x*.23+position.z*.31;transformed.xz+=vH*vec2(sin(q),cos(q*1.31))*(.022+.03*fract(position.y*3.7));vec3 e=position-fi.xyz;float m=fi.w*(1.-smoothstep(.35,1.6,length(e)));transformed.xz+=e.xz/(length(e.xz)+.2)*m*.42;transformed.y-=m*.16;}');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vH;').replace('#include <color_fragment>','diffuseColor.rgb*=vColor.rgb*mix(1.,2.05,vH);nE=diffuseColor.rgb*diffuseColor.rgb*(.55-.55*vH);\n#ifdef USE_FOG\ndiffuseColor.a*=1.+min(fogDepth,160.)*.013*vH;\n#endif').replace(/\( gl_FrontFacing \)/g,'( true )')};
/* ---- colisiones: cajas giradas. w a lo largo de X local, d a lo largo de Z local, giro r ---- */
const CEL={};
/* CEM: los mismos cuadros de CEL con llave numerica, para buscar sin crear textos en cada cuadro */
const CEM=new Map(),ce_0=[],ce_k=(i,j)=>(i+2048)*4096+j+2048;
const choca=(x,z,w,d,r=0)=>{if(BB)bb_(x,z,Math.min(w,d)/2);if(!PLAN)return{x,z};const b={x,z,w:w/2,d:d/2,s:Math.sin(r),c:Math.cos(r)},R=Math.hypot(w,d)/2+3;for(let i=Math.floor((x-R)/24);i<=Math.floor((x+R)/24);i++)for(let j=Math.floor((z-R)/24);j<=Math.floor((z+R)/24);j++){const k=ce_k(i,j);let L=CEM.get(k);if(!L)CEM.set(k,L=CEL[i+'_'+j]=CEL[i+'_'+j]||[]);L.push(b)}return b};
const SOLT=[];/* troncos sembrados [x,z,ancho,...]: se vuelven solidos al final (46-solidos.js) para no mover el azar que ubica casas */
const cerca=(x,z)=>CEM.get(ce_k(Math.floor(x/24),Math.floor(z/24)))||ce_0;
const dentro=(b,x,z,m=0)=>{const dx=x-b.x,dz=z-b.z;return Math.abs(dx*b.c-dz*b.s)<b.w+m&&Math.abs(dx*b.s+dz*b.c)<b.d+m};
