/* ---- suelo, calles, andenes, rio, cielo y luz (encargado B) ---- */
const sol=new T.DirectionalLight(0xffd8a2,1.95);sol.position.set(-70,74,46);const su_SOL=sol.position.clone();/* el de dia: con ese se hornean las sombras del piso */
const su_={};
const su_h=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)};
const su_ru=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),u=ss(x-i),v=ss(z-j);return(su_h(i,j)*(1-u)+su_h(i+1,j)*u)*(1-v)+(su_h(i,j+1)*(1-u)+su_h(i+1,j+1)*u)*v};
/* quad horizontal que siempre mira hacia arriba */
function su_piso(c,a,b,d,e,t,o){((b[2]-a[2])*(d[0]-a[0])-(b[0]-a[0])*(d[2]-a[2])>0)?quad(c,a,b,d,e,t,o):quad(c,e,d,b,a,t,o&&[o[3],o[2],o[1],o[0]])}
/* distancia al borde de cualquier otra calle; dif = de otra via, mis = otro tramo de la misma */
function su_otra(x,z,s){let dif=1e9,mis=1e9;const L=csCerca(x,z);for(let i=0;i<L.length;i++){const q=L[i];if(q===s)continue;const dx=x-q.a[0],dz=z-q.a[1],t=cl(dx*q.ux+dz*q.uz,0,q.L),u=dx-q.ux*t,v=dz-q.uz*t,d=Math.sqrt(u*u+v*v)-q.w/2;if(q.ci===s.ci){if(d<mis)mis=d}else if(d<dif)dif=d}return[dif,mis]}
const su_c1=new T.Color(),su_c2=new T.Color();
const su_mzM=new Map(),su_mez=(a,b,t)=>{let A=su_mzM.get(a);if(!A)su_mzM.set(a,A=new Map());let B=A.get(b);if(!B)A.set(b,B=new Map());let r=B.get(t);if(r===undefined){r='#'+su_c1.set(a).lerp(su_c2.set(b),cl(t,0,1)).getHexString();if(B.size>900)B.clear();B.set(t,r)}return r};
const su_TIERRA=new Set(['Calle 14A','Carrera 7A norte','Carrera 1A','Carrera 3 sur','Carrera 12']),su_AV='Avenida de los Estudiantes',su_AV2='Avenida La Candelaria';/* la 2 es la otra doble calzada: separador en 23-casas-atrasbloque.js */
const su_PTO=[146,-237],su_PN=[.545,.838],su_PT=[.838,-.545];/* puerto: punto de la orilla, hacia tierra, a lo largo */
const su_MATA=new T.IcosahedronGeometry(1,0),su_HOJA=new T.ConeGeometry(.5,1,3,1,true),su_PALO=new T.CylinderGeometry(.36,.5,1,5,1,true);
const su_VER=['#4a6b36','#5a7a3a','#3e6033','#668242','#4f6c32'];
tipos(MADE,'#7d5f3f','#866746','#5a3d26','#6a4a30','#3c2a1c');
/* ---- vegetacion organica: tarjetas de hojas con normales redondeadas ---- */
const su_copas=[];/* [x,z,radio,alto] para el mapa de luz */
const _pal={};const su_pal=c=>_pal[c]||(_pal[c]=[su_mez(c,'#1d2a14',.45),su_mez(c,'#24331a',.2),c,su_mez(c,'#c9c46a',.22)]);
/* masa de hojas en (x,y,z) radio R x ry; k tarjetas; centro de la copa para la luz */
function su_lobo(x,y,z,R,ry,c,k,cx=x,cy=y,cz=z){const p=su_pal(c),f=r2()*6,bl=k<7?.3:.46;pon(BOL12,p[1],x,y+ry*.08,z,f,R*bl,ry*bl,R*bl);
 for(let i=0;i<k;i++){const q=1-1.72*(i+.5)/k,s=Math.sqrt(1-q*q),a=f+i*2.4+r2()*.5,dx=Math.cos(a)*s,dz=Math.sin(a)*s,e=R*((k<7?.74:.58)+r2()*.24),X=x+dx*R*.66,Y=y+q*ry*.7,Z=z+dz*R*.66;
  let nx=dx+(r2()-.5)*.9,ny=q*.8+(r2()-.5)*.7,nz=dz+(r2()-.5)*.9,l=Math.hypot(nx,ny,nz);nx/=l;ny/=l;nz/=l;let ux=nz,uy=0,uz=-nx;l=Math.hypot(ux,uz)||1;ux/=l;uz/=l;const vx=ny*uz-nz*uy,vy=nz*ux-nx*uz,vz=nx*uy-ny*ux,g=r2()*6.28,co=Math.cos(g)*e,se=Math.sin(g)*e;
  carta(HOJ.hoja,p[q<-.25?1:q>.35&&r2()<.6?3:2],X,Y,Z,ux*co+vx*se,uy*co+vy*se,uz*co+vz*se,vx*co-ux*se,vy*co-uy*se,vz*co-uz*se,X-cx+dx*R*.4,(Y-cy)+R*.55,Z-cz+dz*R*.4,.9)}}
const su_mata=(x,y,z,r,c,k=BAJO?4:7)=>(PLAN||fi_anota(x,y,z,r),0)||su_lobo(x,y,z,r,r*.8,c||pic2(su_VER),k);
/* mechon de pasto o juncos: dos tarjetas cruzadas */
function su_pasto(x,y,z,h,c,w=h*.62){const p=su_pal(c||pic2(['#7c8a46','#6d7f3c','#8c8f4c','#5f7638']))[2],a=r2()*3;for(let i=0;i<2;i++){const u=Math.cos(a+i*1.6)*w,v=Math.sin(a+i*1.6)*w;carta(HOJ.pasto,p,x,y+h*.5-.03,z,u,0,v,0,h*.5,0,v*.2,1,-u*.2,.55)}}
/* penca de palma: curva hacia afuera en dos tramos */
function su_penca(x,y,z,a,l,w,sub,cae,c){const dx=Math.sin(a),dz=Math.cos(a),ux=dz*w,uz=-dx*w,m=l*.52,x1=x+dx*m,y1=y+sub,z1=z+dz*m,x2=x+dx*l,y2=y1-cae,z2=z+dz*l,q=HOJ.palma;carta([q[0],129,q[2],192],c,(x+x1)/2,(y+y1)/2,(z+z1)/2,ux,0,uz,(x1-x)/2,(y1-y)/2,(z1-z)/2,dx*.4,1,dz*.4,.75);carta([q[0],192,q[2],255],c,(x2+x1)/2,(y2+y1)/2,(z2+z1)/2,ux,0,uz,(x2-x1)/2,(y2-y1)/2,(z2-z1)/2,dx*.7,1,dz*.7)}
/* palma de coco */
const su_cocoS=(x,z,h=8)=>su_copas.push([x,z,2.6,h]),su_platanoS=(x,z,h=3)=>su_copas.push([x,z,1.5,h]),su_arbolS=(x,z,k)=>su_copas.push([x,z,3.1*k,5*k]);/* solo la sombra */
function su_coco(x,z,h=8){const y=alt(x,z),a=r2()*6.28,cu=.08+r2()*.14,n=5;let X=x,Y=y-.2,Z=z;for(let i=0;i<n;i++){const t=cu*(i/n)*2.2,L=h/n,dx=Math.sin(a)*Math.sin(t)*L,dz=Math.cos(a)*Math.sin(t)*L,dy=Math.cos(t)*L;pon(TRONCO,i&1?'#8f8068':'#857560',X+dx/2,Y+dy/2,Z+dz/2,a,.36-i*.03,L*1.04,.36-i*.03,t,CORTEZA);X+=dx;Y+=dy;Z+=dz}
 const m=BAJO?8:13;for(let i=0;i<m;i++){const v=i/m;su_penca(X,Y,Z,i*2.4+r2()*.3,2.7+r2()*.8,.62,1.15-v*1.2,1+v*1.1+r2()*.4,pic2(['#56713a','#647c3c','#4b6634',i>m-3?'#94804a':'#587238']))}
 for(let i=0;i<4;i++)pon(BOL12,'#7d8a3a',X+Math.sin(i*1.7)*.28,Y-.25,Z+Math.cos(i*1.7)*.28,0,.15,.18,.15);su_copas.push([x,z,2.6,h])}
/* mata de platano */
function su_platano(x,z,h=3){const y=alt(x,z);pon(TUBO,'#8a8a4e',x,y+h*.35,z,0,.24,h*.75,.24);for(let i=0;i<7;i++)su_penca(x,y+h*.68,z,i*.9+r2()*.4,1.7+r2()*.6,.42,.95-i*.06,.7+r2()*.5,pic2(['#678640','#5b7838','#75904a']));su_copas.push([x,z,1.5,h])}

/* color del terreno en un punto: [cuanto pasto 0..1, oscurecido]; el color del pasto queda en c */
function su_V(x,z,c){const n=su_ru(x*.045,z*.045),m=su_ru(x*.17+9,z*.17),pr=calleCerca(x,z);let k=cl(n*1.15-.1,.08,.95),o_=1;
  c.set('#66753f').lerp(su_c1.set('#7f8650'),m);if(!pr||pr.d>26){k=Math.max(k,.55+n*.4);c.lerp(su_c1.set('#6d8440'),.5)}
  if(z<40){const o=orilla(x,z);if(o<-20||(o<0&&orillaN(x,z)>-4)){const q=orillaN(x,z);c.set('#6a7a42').lerp(su_c1.set('#566a38'),n);k=.45+n*.5;if(q<9){const t=1-ss((q-3)/6);k*=1-t;o_=1-t*.35}}
   else if(o<13){c.lerp(su_c1.set('#6b823c'),.7);const t=1-ss((o-6.5)/4);k=(.35+m*.6)*(1-t*.8);o_=1-t*(m>.5?.2:.36);const p=Math.hypot(x-su_PTO[0],z-su_PTO[1]);if(p<20)k*=ss((p-9)/11)}}
  return[k,o_]}
/* terreno sin bordes: losas de 180 m que nacen alrededor del jugador */
const su_LO={},su_LA=180;
function su_losas(x,z){const q=FARV+TZP,f=v=>Math.floor(v/su_LA);for(let i=f(x-q);i<=f(x+q);i++)for(let j=f(z-q);j<=f(z+q);j++){const k=i+'_'+j;if(su_LO[k])continue;const X=i*su_LA,Z=j*su_LA;if(Math.hypot(Math.max(X-x,0,x-X-su_LA),Math.max(Z-z,0,z-Z-su_LA))>q)continue;const t=su_LO[k]=su_losa(X,Z,k),c=t.cel=tz_k(Math.floor((X+su_LA/2)/TZW),Math.floor((Z+su_LA/2)/TZW));let L=TZX.get(c);if(!L)TZX.set(c,L=[]);L.push(t)}}
function su_losa(X,Z,k){const A=su_LA;let bor=false;if(Z<0){const o=orilla(X+A/2,Z+A/2),q=orillaN(X+A/2,Z+A/2);bor=Math.min(Math.abs(o),Math.abs(q))<165}if(!bor)bor=EXPL.some(p=>p[0]>X-20&&p[0]<X+A+20&&p[1]>Z-20&&p[1]<Z+A+20);/* explanadas: malla mas fina */const n=bor?(BAJO?26:44):(BAJO?10:18),w=n+3,h_=A/n,V_=new Uint8Array(n*n),R_=new Map(),c=new T.Color();let P=new Float32Array(w*w*3),K=new Uint8Array(w*w*4),U=new Uint8Array(w*w*4),N=new Int8Array(w*w*4);
 return{suelo:1,w2:w*w,k,x0:X,x1:X+A,z0:Z,z1:Z+A,T:[],G:null,F:null,d:1e9,n:w+n,V_,R_,m:n,P,paso(j){if(j>=w){su_dobla(V_,j-w,n,X,Z,h_);return}for(let i=0;i<w;i++){/* la fila de afuera es una falda que tapa rendijas */const a=cl(i-1,0,n),b=cl(j-1,0,n),x=X+a*A/n,z=Z+b*A/n,y=su_bajo(x,z),e=j*w+i,f=i<1||j<1||i>n+1||j>n+1;P[e*3]=x;P[e*3+1]=y-(f?.8:0);P[e*3+2]=z;const[k,o]=su_V(x,z,c);K[e*4]=c.r*255;K[e*4+1]=c.g*255;K[e*4+2]=c.b*255;K[e*4+3]=PAST;U[e*4]=U[e*4+1]=255;U[e*4+2]=k*255;U[e*4+3]=o*255;const h=2,dx=alt(x+h,z)-alt(x-h,z),dz=alt(x,z+h)-alt(x,z-h),l=127/Math.hypot(dx,2*h,dz);N[e*4]=-dx*l;N[e*4+1]=2*h*l;N[e*4+2]=-dz*l}},
  fin(){const F=su_fino(V_,R_,n,w,X,Z,h_,P,K,U,N);if(F){P=F.P;K=F.K;U=F.U;N=F.N;this.P=P;this.w2=P.length/3}const I=new Uint16Array((w-1)*(w-1)*6+(F?F.I.length:0));let q=0;for(let j=0;j<w-1;j++)for(let i=0;i<w-1;i++){if(F&&F.no.has(j*w+i))continue;const a=j*w+i,b=a+w;I[q++]=a;I[q++]=b;I[q++]=a+1;I[q++]=b;I[q++]=b+1;I[q++]=a+1}if(F){I.set(F.I,q);q+=F.I.length}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('color',new T.BufferAttribute(K,4,true));g.setAttribute('aux',new T.BufferAttribute(U,4,true));g.setIndex(new T.BufferAttribute(q<I.length?I.slice(0,q):I,1));esfera(g,P);const m=new T.Mesh(g,matM);m.receiveShadow=true;m.matrixAutoUpdate=false;m.userData.suelo=true;m.name='suelo';return m}}}
/* donde el terreno dobla: cada cuadro de la losa se parte en 2x2 o 4x4 (en celular modesto solo 2x2) si lo dibujado se aparta mas de 4 cm de alt(). Dentro de la calzada el suelo va 6 cm mas abajo, para que nunca salga por encima */
const su_bajo=(x,z)=>{const c=calleCerca(x,z);return alt(x,z)-(c&&c.d<-.6?.06:0)};
function su_error(x,z,h,l){const s=h/l;let m=0;for(let a=0;a<l;a++)for(let b=0;b<l;b++){const X=x+a*s,Z=z+b*s,A=alt(X,Z),B=alt(X+s,Z),C=alt(X,Z+s),D=alt(X+s,Z+s),p=s/2,e=Math.max(Math.abs(alt(X+p,Z+p)-(B+C)/2),Math.abs(alt(X+p,Z)-(A+B)/2),Math.abs(alt(X,Z+p)-(A+C)/2),Math.abs(alt(X+s*.3,Z+s*.3)-(A*.4+(B+C)*.3)),Math.abs(alt(X+s*.7,Z+s*.7)-(D*.4+(B+C)*.3)));if(e>m)m=e;if(m>.04)return m}return m}
function su_dobla(V,j,n,X,Z,h){const z=Z+j*h;for(let i=0;i<n;i++){const x=X+i*h;/* con cuadros chicos el relieve natural no se nota: solo doblan explanadas, plazoletas, barranca y lomita, donde alt() se aparta de loma() */if(h<6){let e=0;for(let a=0;a<9&&!e;a++){const u=x+(a%3)*h/2,v=z+(a/3|0)*h/2;e=Math.abs(alt(u,v)-loma(u,v))>1e-4?1:0}if(!e)continue}
 /* la barranca del rio no se camina: queda gruesa */if(z<40&&orilla(x+h/2,z+h/2)<9)continue;let l=1;while(l<(BAJO?2:4)&&su_error(x,z,h,l)>.04)l*=2;V[j*n+i]=l>1?l:0}}
/* arma los cuadros partidos; hacia un vecino menos partido el borde sigue la recta del vecino, y contra otra losa lleva su falda */
function su_fino(V,R,n,w,X,Z,h,P0,K0,U0,N0){let k=0;for(const l of V)if(l)k+=(l+1)*(l+1)+4*(l+1);if(!k)return null;const m=w*w+k,P=new Float32Array(m*3),K=new Uint8Array(m*4),U=new Uint8Array(m*4),N=new Int8Array(m*4),I=[],no=new Set();P.set(P0);K.set(K0);U.set(U0);N.set(N0);let v=w*w;
 const niv=(i,j)=>i<0||j<0||i>=n||j>=n?99:V[j*n+i]||1;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const l=V[j*n+i];if(!l)continue;const c=(j+1)*w+i+1,q=[c,c+1,c+w,c+w+1],v0=v,x=X+i*h,z=Z+j*h,Y=(a,b)=>su_bajo(x+a*h/l,z+b*h/l),lin=(t,s,f)=>{const o=Math.floor(t/s)*s;return o===t?f(t):f(o)+(f(o+s)-f(o))*(t-o)/s};no.add(c);R.set(j*n+i,v0);
  const pone=(a,b,y)=>{const u=a/l,t=b/l,W=u+t<=1?[1-u-t,u,t,0]:[0,1-t,1-u,u+t-1];P[v*3]=x+a*h/l;P[v*3+1]=y;P[v*3+2]=z+b*h/l;for(const D of[K,U,N])for(let e=0;e<4;e++)D[v*4+e]=W[0]*D[q[0]*4+e]+W[1]*D[q[1]*4+e]+W[2]*D[q[2]*4+e]+W[3]*D[q[3]*4+e];return v++};
  for(let b=0;b<=l;b++)for(let a=0;a<=l;a++){let y;const o=a<1?niv(i-1,j):a===l?niv(i+1,j):99,p=b<1?niv(i,j-1):b===l?niv(i,j+1):99;if(o<l&&b%(l/o))y=lin(b,l/o,t=>Y(a,t));else if(p<l&&a%(l/p))y=lin(a,l/p,t=>Y(t,b));else y=Y(a,b);pone(a,b,y)}
  for(let b=0;b<l;b++)for(let a=0;a<l;a++){const s=v0+b*(l+1)+a,t=s+l+1;I.push(s,t,s+1,t,t+1,s+1)}
  for(const[si,f,g]of[[i<1,t=>t*(l+1),c-1],[i===n-1,t=>t*(l+1)+l,c+1],[j<1,t=>t,c-w],[j===n-1,t=>l*(l+1)+t,c+w]]){if(!si)continue;no.add(g);const b0=v;for(let t=0;t<=l;t++){const s=v0+f(t),a=(s-v0)%(l+1),b=(s-v0)/(l+1)|0;pone(a,b,P[s*3+1]-.8)}for(let t=0;t<l;t++){const a=v0+f(t),b=v0+f(t+1),d=b0+t,e=d+1;g===c-1||g===c+w?I.push(a,d,b,b,d,e):I.push(a,b,d,b,e,d)}}}
 return{P:P.slice(0,v*3),K:K.slice(0,v*4),U:U.slice(0,v*4),N:N.slice(0,v*4),I,no}}
/* altura del suelo dibujado en (x,z); null si esa losa aun no esta */
function su_visto(x,z){const i=Math.floor(x/su_LA),j=Math.floor(z/su_LA),t=su_LO[i+'_'+j];if(!t||!t.G)return null;const n=t.m,h=su_LA/n,P=t.P;let u=(x-i*su_LA)/h,v=(z-j*su_LA)/h;const a=Math.min(n-1,u|0),b=Math.min(n-1,v|0),l=t.V_[b*n+a];u-=a;v-=b;let w=n+3,o=(b+1)*w+a+1;if(l){u*=l;v*=l;const c=Math.min(l-1,u|0),d=Math.min(l-1,v|0);u-=c;v-=d;w=l+1;o=t.R_.get(b*n+a)+d*w+c}const B=P[o*3+4],C=P[(o+w)*3+1];if(u+v<=1){const A=P[o*3+1];return A+(B-A)*u+(C-A)*v}const D=P[(o+w)*3+4];return D+(C-D)*(1-u)+(B-D)*(1-v)}
/* en cuantas partes se corta un pedazo recto de calle o de anden para seguir el terreno a menos de 4 cm */
function su_corta(pt,t0,t1,...L){let n=1;for(const m of[1,2,4]){n=m;let e=0;for(const l of L)for(let i=0;i<m;i++){const a=t0+(t1-t0)*i/m,b=t0+(t1-t0)*(i+1)/m,q=pt((a+b)/2,l);e=Math.max(e,Math.abs(q[1]-(pt(a,l)[1]+pt(b,l)[1])/2))}if(e<=.04)break}return n}
function su_calles(){
 const hechos=new Set(),PASO=48;
 for(const s of SEG)for(let kk=0,KK=Math.max(1,Math.round(s.L/PASO));kk<KK;kk++){const f0=kk/KK,f1=(kk+1)/KK,mt=(f0+f1)/2*s.L,pri=!kk,cap=[s.a,s.b].filter(p=>{const k=p.join()+s.ci;if(!pri||hechos.has(k))return false;hechos.add(k);return true});
  tarea(s.a[0]+s.ux*mt,s.a[1]+s.uz*mt,s.L/KK/2+s.w/2+2,()=>su_tramo(s,f0,f1,cap),semilla(s.a[0]+s.ci,s.a[1]+kk));
  if(s.n===su_AV)for(let i=Math.round(Math.ceil(s.L/3)*f0);i<Math.round(Math.ceil(s.L/3)*f1);i++){const q=su_sep(s,i);if(!q.ok)continue;if(i%11===5)choca(q.x,q.z,.3,.3);if(q.coco)su_cocoS(q.x,q.z,5+q.v*2)}}
 /* cebras junto a la plaza */
 for(const[x,z]of[[-40.9,-23],[5.6,26],[5,-64.7],[53.3,-26]])tarea(x,z,14,()=>{for(const s of CSEG[Math.floor(x/50)+'_'+Math.floor(z/50)]||[]){const dx=x-s.a[0],dz=z-s.a[1],t0=dx*s.ux+dz*s.uz,l=Math.abs(-s.uz*dx+s.ux*dz);if(l>3||t0<-4||t0>s.L+4)continue;for(const sg of[-1,1]){const t=t0+sg*8.2;if(t<1||t>s.L-1)continue;for(let k=-s.w/2+.7;k<s.w/2-.5;k+=1.05){const p=(a,b)=>{const X=s.a[0]+s.ux*a-s.uz*b,Z=s.a[1]+s.uz*a+s.ux*b;return[X,alt(X,Z)+.1,Z]};su_piso('#f0ebdc',p(t-1.3,k),p(t+1.3,k),p(t+1.3,k+.5),p(t-1.3,k+.5),RAYA)}}}})
}
/* un pedazo de calle con sus andenes: f0..f1 = parte del tramo */
function su_tramo(s,f0,f1,cap){const neg=s.n.startsWith('Vía negra'),rur=/^(Vía (a La Apartada|al Katuma|El Pindo)|Hacienda)/.test(s.n),tie=su_TIERRA.has(s.n),av=s.n===su_AV||s.n===su_AV2,nx=-s.uz,nz=s.ux,h=s.w/2,e=.045+s.ci*.0009;
  const pt=(t,l,y=e)=>{const x=s.a[0]+s.ux*t+nx*l,z=s.a[1]+s.uz*t+nz*l;return[x,alt(x,z)+y,z]};
  const base=tie?'#a5835a':neg?'#4a4a4c':'#97938c',ty=tie?TIER:ASFA,N=Math.max(1,Math.ceil(s.L/(BAJO?11:9))),L=av?[-h,-h+.8,0,h-.8,h]:[-h,-h+.8,h-.8,h],oc=[.74,...L.slice(2).map(()=>1),.74];
  for(let i=Math.round(N*f0);i<Math.round(N*f1);i++){const t0=s.L*i/N,t1=s.L*(i+1)/N,M=su_corta(pt,t0,t1,-h,0,h);for(let k=0;k<L.length-1;k++){const bor=k===0||k===L.length-2,q=pt((t0+t1)/2,(L[k]+L[k+1])/2),li=bor&&su_otra(q[0],q[2],s)[0]>.2,a=li?oc[k]:1,b=li?oc[k+1]:1;for(let e=0;e<M;e++){const u=t0+(t1-t0)*e/M,v=t0+(t1-t0)*(e+1)/M;su_piso(base,pt(u,L[k]),pt(v,L[k]),pt(v,L[k+1]),pt(u,L[k+1]),ty,[a,a,b,b])}}}
  /* tapa redonda en cada codo */
  for(const p of cap){const y=(x,z)=>alt(x,z)+e-.004;for(let i=0;i<10;i++){const a=i*Math.PI/5,b=a+Math.PI/5,A=[p[0]+Math.sin(a)*h,0,p[1]+Math.cos(a)*h],B=[p[0]+Math.sin(b)*h,0,p[1]+Math.cos(b)*h];A[1]=y(A[0],A[2]);B[1]=y(B[0],B[2]);tri(base,[p[0],y(p[0],p[1]),p[1]],A,B,ty)}}
  /* rayas gastadas */
  const raya=(l,c,a,g)=>{for(let t=4+Math.max(0,Math.ceil((s.L*f0-4)/g))*g;t<Math.min(s.L-(f1<1?0:4),s.L*f1);t+=g){if(t+a>s.L)break;const q=pt(t+a/2,l);if(su_otra(q[0],q[2],s)[0]<1.5)continue;su_piso(c,pt(t,l-.07,e+.022),pt(t+a,l-.07,e+.022),pt(t+a,l+.07,e+.022),pt(t,l+.07,e+.022),RAYA)}};
  if(s.n==='Carrera 5')raya(0,'#d9b545',2.4,7);if(av){const k=(h+.9)/2;raya(-k,'#efeadb',2.4,7);raya(k,'#efeadb',2.4,7)}if(neg){raya(0,'#e2b93b',3.2,8);raya(-h+.35,'#efeadb',5,5);raya(h-.35,'#efeadb',5,5);return}if(rur){if(s.w>=7&&!tie){raya(0,'#d9b545',3,8);raya(-h+.35,'#efeadb',5,5);raya(h-.35,'#efeadb',5,5)}return}
  su_anden(s,pt,tie,f0,f1);if(av)(s.n===su_AV2?ab_separador:su_separador)(s,pt,f0,f1)}
function su_anden(s,pt,tie,f0,f1){const h=s.w/2,D=2,N=Math.max(1,Math.ceil(s.L/D)),lo=i=>Math.floor((s.L*i/N+s.i*37)/11);
 const i0=Math.round(N*f0),i1=Math.round(N*f1);
 for(const g of[-1,1]){const ok=[];for(let i=Math.max(0,i0-1);i<Math.min(N,i1+1);i++){const t0=s.L*i/N,t1=s.L*(i+1)/N,m=pt((t0+t1)/2,g*(h+ANDEN/2));ok[i]=!(m[2]<40&&orilla(m[0],m[2])<8);if(ok[i])for(const t of[t0,(t0+t1)/2,t1]){const p=pt(t,g*(h+ANDEN*.35)),[a,b]=su_otra(p[0],p[2],s);if(a<ANDEN*.6||b<.3){ok[i]=false;break}}}
  for(let i=i0;i<i1;){if(!ok[i]){i++;continue}let j=i+1;while(j<i1&&ok[j]&&j-i<6&&lo(j)===lo(i))j++;const t0=s.L*i/N,t1=s.L*j/N,q=su_h(lo(i)+s.ci*13,g+5),v=su_h(i,lo(i));
   const c=tie&&q>.36?'#b19a78':q<.2?'#b0654c':q<.34?'#bf9a68':q<.6?'#b9b3a6':'#aea89c',ta=q<.6&&!tie?TABL:CONC;ANG=((Math.atan2(-s.uz,s.ux)+Math.PI)%Math.PI)/Math.PI*255;
   const M=su_corta(pt,t0,t1,g*h,g*(h+ANDEN));for(let e=0;e<M;e++){const T0_=t0,T1_=t1;{const t0=T0_+(T1_-T0_)*e/M,t1=T0_+(T1_-T0_)*(e+1)/M;/* cada parte sigue la loma */if(e)ANG=((Math.atan2(-s.uz,s.ux)+Math.PI)%Math.PI)/Math.PI*255;
   const a=pt(t0,g*h,HAND),b=pt(t1,g*h,HAND),a1=pt(t0,g*(h+.2),HAND),b1=pt(t1,g*(h+.2),HAND),a2=pt(t0,g*(h+ANDEN),HAND),b2=pt(t1,g*(h+ANDEN),HAND),ba=p=>[p[0],p[1]-HAND-.1,p[2]];
   su_piso('#c4beb0',a,b,b1,a1,CONC);su_piso(c,a1,b1,b2,a2,ta);ANG=0;const F='#a8a194';AOV=.72;g<0?quad(F,ba(a),ba(b),b,a):quad(F,ba(b),ba(a),a,b);
   if(!e&&!ok[i-1])g<0?quad(F,ba(a2),ba(a),a,a2):quad(F,ba(a),ba(a2),a2,a);if(e===M-1&&!ok[j])g<0?quad(F,ba(b),ba(b2),b2,b):quad(F,ba(b2),ba(b),b,b2);AOV=1}}if(!BAJO&&r2()<.4){const t=t0+(t1-t0)*r2(),w=pt(t,g*(h+(r2()<.6?ANDEN-.08:-.06)),HAND*.6);su_pasto(w[0],w[1],w[2],.16+r2()*.22)}i=j}}
}
tipos(CONC,'#a8a194','#eceae0','#dcd9cc');
/* tramo i del separador: si va, donde y si lleva palma */
const su_sep=(s,i)=>{const N=Math.ceil(s.L/3),t=s.L*(i+.5)/N,x=s.a[0]+s.ux*t,z=s.a[1]+s.uz*t,v=su_h(i,s.i+40);return{x,z,v,ok:su_otra(x,z,s)[0]>=4.5&&Math.hypot(x+305,z-1545)>12/* fin de la avenida: abierto para devolverse */,coco:v>.75&&!(i%4)&&i%11!==5}};
function su_separador(s,pt,f0,f1){const N=Math.ceil(s.L/3),R=Math.atan2(s.ux,s.uz);
 for(let i=Math.round(N*f0);i<Math.round(N*f1);i++){const t0=s.L*i/N,t1=s.L*(i+1)/N,m=pt((t0+t1)/2,0);if(su_otra(m[0],m[2],s)[0]<4.5)continue;const L=t1-t0,y=m[1]-.045-s.ci*.0009;
  for(const e of[-1,1])pon(UNO,(i&1)?'#eceae0':'#dcd9cc',m[0]-s.uz*e*.82,y+.1,m[2]+s.ux*e*.82,R,.16,.26,L);pon(UNO,i%3?'#7f9446':'#a08758',m[0],y+.09,m[2],R,1.5,.24,L,0,i%3?PAST:TIER);if(!BAJO)for(let k=0;k<2;k++)su_pasto(m[0]+r2()-.5,y+.2,m[2]+(r2()-.5)*L,.25+r2()*.3);
  const v=su_h(i,s.i+40);if(v>.35){const x=m[0]+(v-.6)*.5,z=m[2];su_mata(x,y+.55,z,.5+v*.2,pick(su_VER),BAJO?3:6);if(v>.75){if(!(i%4)&&i%11!==5)su_coco(m[0],m[2],5+v*2)}}
  if(i%11===5){pon(TUBO,'#c9cbc6',m[0],y+4.3,m[2],0,.2,8.6,.2);for(const e of[-1,1]){pon(UNO,'#c9cbc6',m[0]-s.uz*e*1.1,y+8,m[2]+s.ux*e*1.1,R,2.2,.09,.09);pon(UNO,'#ece6d2',m[0]-s.uz*e*2.3,y+8.02,m[2]+s.ux*e*2.3,R,.75,.12,.28)}pon(UNO,'#8d9296',m[0],y+8.75,m[2],0,.4,.4,.3);pon(UNO,'#1f2f55',m[0],y+9.35,m[2],0,1.5,.07,1.15,.5);pon(UNO,'#c9cbc6',m[0],y+9.3,m[2],0,1.58,.05,1.22,.5)}}
}
function su_arbol(x,z,k,c,fino){const y=alt(x,z);pon(TRONCO,'#75614a',x,y+1.9*k,z,k*9,.62*k,4.6*k,.62*k,0,CORTEZA);const n=BAJO?5:fino?9:7,C=y+5.2*k;for(const[a,b,d,R,q]of[[0,0,0,2.7,2],[1.7,.9,-1,2.1,1.6],[-1.8,-.3,1.1,2.1,1.5],...(fino?[[.6,-.6,1.9,1.8,1.3],[-1,1.1,-1.3,1.9,1.4]]:[])])su_lobo(x+a*k,C+b*k,z+d*k,R*k,q*k,c,n,x,C-k,z);su_copas.push([x,z,3.1*k,5*k])}
/* recorrido del rio: u 0..1 a lo largo, v 0 orilla del pueblo .. 1 otra orilla */
/* el rio sigue mas alla del mapa por los dos lados; u sigue midiendo el pedazo del pueblo */
const su_nS=RIO_S.length,su_nN=RIO_N.length;RIO_S.unshift([-1327.7,-1517]);RIO_N.unshift([-1229.8,-1553.8]);RIO_S.push([1590,-1485]);RIO_N.push([1430,-1485]);
function su_rio(){const lar=L=>{const a=[0];for(let i=1;i<L.length;i++)a.push(a[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));return a};const s=lar(RIO_S),n=lar(RIO_N);
 const en=(L,A,u)=>{const d=A[1]+u*(A[A.length-2]-A[1]);let i=1;while(i<A.length-1&&A[i]<d)i++;const t=cl((d-A[i-1])/(A[i]-A[i-1]),0,1);return[L[i-1][0]+(L[i][0]-L[i-1][0])*t,L[i-1][1]+(L[i][1]-L[i-1][1])*t]};
 su_.L=(s[s.length-2]-s[1]+n[n.length-2]-n[1])/2;su_.r=(u,v)=>{const a=en(RIO_S,s,u),b=en(RIO_N,n,u);return[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v]};
 const P=[],U=[],E_=[],I=[],nu=140,nv=8;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=-.75+i/nu*2.55,v=j/nv*1.16-.08,p=su_.r(u,v),w=Math.hypot(su_.r(u,1)[0]-su_.r(u,0)[0],su_.r(u,1)[1]-su_.r(u,0)[1]);P.push(p[0],AGUA,p[1]);U.push((u+1)*su_.L,v*w);E_.push(v);if(i<nu&&j<nv){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('k',new T.Float32BufferAttribute(E_,1));g.setIndex(I);
 su_.agua=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:{value:0},ru:{value:texR},fc:{value:S.fog.color},fn:{value:1},ff:{value:2},sd:{value:sol.position.clone().normalize()},nq:{value:new T.Vector4(1,1,1,0)},nk:{value:new T.Color(.42,.62,.76)},ng:{value:new T.Color(1,.82,.55)}},
 vertexShader:'attribute float k;varying vec2 u;varying vec3 w;varying float f,e;void main(){u=uv;w=position;e=k;vec4 m=modelViewMatrix*vec4(position,1.);f=length(m.xyz);gl_Position=projectionMatrix*m;}',
 fragmentShader:`precision highp float;varying vec2 u;varying vec3 w;varying float f,e;uniform float t,fn,ff;uniform vec3 fc,sd,nk,ng;uniform vec4 nq;uniform sampler2D ru;
 void main(){float d=u.x-t*1.5,far=smoothstep(20.,150.,f);vec4 a=texture2D(ru,vec2(d*.006,u.y*.016)),b=texture2D(ru,vec2(d*.027+a.r*.12,u.y*.085-t*.004)),c=texture2D(ru,vec2(d*.10+b.g*.1,u.y*.30+t*.012)),h=texture2D(ru,vec2(u.x*.31-t*.09,u.y*.52+t*.05));
 vec2 s=(b.rg-.5)*.16+((c.ba-.5)*.20+(h.rb-.5)*.16)*(1.-far*.75);s.y*=1.5;vec3 v=normalize(cameraPosition-w),n=normalize(vec3(s.x,1.,s.y));vec3 r=reflect(-v,n);r.y=abs(r.y);
 float o=smoothstep(-.02,.09,e)*smoothstep(1.02,.93,e);vec3 q=mix(vec3(.52,.385,.235),vec3(.42,.31,.185),a.g*.7+b.b*.4);q=mix(vec3(.50,.385,.25),q,o);q+=vec3(.05,.042,.028)*(b.a-.5)*2.;q*=nq.rgb;
 vec3 sk=mix(fc,nk,smoothstep(.02,.6,r.y));vec2 az=normalize(r.xz+1e-4);float th=.06+.11*texture2D(ru,az*.33+w.xz*.002).r;sk=mix(vec3(.30,.30,.17)*nq.rgb,sk,smoothstep(th-.05,th+.05,r.y));
 float fr=.05+.95*pow(1.-max(dot(v,n),0.),4.);q=mix(q,sk,min(fr*1.35,.62));float g=max(dot(r,sd),0.);q+=ng*(pow(g,90.)*.7+pow(g,12.)*.12);
 float es=smoothstep(.70,.80,c.r)*smoothstep(.45,.7,a.b);q+=vec3(.16,.14,.11)*nq.rgb*es*(1.-far);q+=vec3(.16,.13,.09)*nq.rgb*smoothstep(.5,.8,c.g)*(1.-smoothstep(.0,.035,abs(e-.012)));
 gl_FragColor=vec4(mix(q,fc,smoothstep(fn,ff,f)),1.);}`});
 const m=su_.rioM=new T.Mesh(g,su_.agua);m.frustumCulled=false;S.add(m)}
function su_casco(L,W,c,c2){const P=[],q=[],n=6,Y=[0,.55];for(let i=0;i<=n;i++){const k=i/n*2-1,w=W/2*Math.pow(1-Math.abs(k)**2.4,.7),z=k*L/2,e=Math.abs(k)**3*.35;q.push([[-w,.5+e,z],[-w*.55,-.12+e*.6,z],[w*.55,-.12+e*.6,z],[w,.5+e,z]])}
 const t=(a,b,d)=>P.push(...a,...b,...d);for(let i=0;i<n;i++)for(let j=0;j<3;j++){const a=q[i][j],b=q[i+1][j],d=q[i+1][j+1],e=q[i][j+1];t(a,b,d);t(a,d,e);const s=v=>[v[0]*.86,v[1]+.02,v[2]*.97];t(s(a),s(d),s(b));t(s(a),s(e),s(d))}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();const l=[[g,c]];for(const z of[-L*.25,0,L*.25])l.push([box(W*.86,.06,.28),c2,0,.42,z]);return l}
const su_siembra=(x,z,k,fino)=>{su_arbolS(x,z,k);SOLT.push(x,z,.5*k);tarea(x,z,4*k,()=>su_arbol(x,z,k,pick(su_VER),fino))},su_palma=(x,z,h)=>{su_cocoS(x,z,h);SOLT.push(x,z,.36);tarea(x,z,4,()=>su_coco(x,z,h))};
/* arboles sueltos en el campo: por cuadros de 60 m sobre todo el mapa. No cae en calles, rio ni lotes reservados */
const su_luego=[];/* lo que se registra despues de arrancar, durante el menu */
function su_monte(){for(let X=Math.floor((LIM.x0-420)/60);X<(LIM.x1+420)/60;X++)Math.abs(X)<9?su_monteX(X):su_luego.push(()=>su_monteX(X))}
function su_monteX(X){const A=60,q=BAJO?.45:1;for(let Z=Math.floor((LIM.z0-420)/A);Z<(LIM.z1+420)/A;Z++){const d=su_h(X*3+1,Z*7+2),n=(su_ru(X*.31,Z*.31)*3.4+d-.9)*q;for(let i=0;i<n;i++){const x=(X+su_h(X+i*17,Z+3))*A,z=(Z+su_h(X+5,Z+i*23))*A,p=calleCerca(x,z);if(p&&p.d<34||z<60&&(orilla(x,z)<16&&orillaN(x,z)<5)||RESERVA.some(r=>pu_cercaPol(r,x,z)))continue;su_siembra(x,z,.9+su_h(X-i,Z+11)*.9)}}}
function su_vida(){
 /* vegetacion de las dos orillas */
 const lg=su_.L,lib=(x,z,r)=>{const p=calleCerca(x,z);return!p||p.d>r},pto=(x,z)=>Math.hypot(x-su_PTO[0],z-su_PTO[1]);
 for(let k=0;k<(BAJO?300:800);k++){const u=.2+rnd()*.66,p=su_.r(u,0),q=su_.r(u,1),w=Math.hypot(q[0]-p[0],q[1]-p[1]),dx=(p[0]-q[0])/w,dz=(p[1]-q[1])/w,o=1.8+rnd()*9.5,x=p[0]+dx*o,z=p[1]+dz*o;if(!lib(x,z,2.4)||pto(x,z)<9||orilla(x,z)<1.6)continue;const y=alt(x,z),r=rnd();if(lo_tapa(x,z))continue;/* Los Coches: vista libre al rio */
  tarea(x,z,3,()=>{if(r<.6)for(let j=0;j<(BAJO?2:3);j++)su_pasto(x+r2()*1.6-.8,y,z+r2()*1.6-.8,.9+r2()*1.3);else if(r<.93)su_mata(x,y+.45,z,.8+r2()*.7,pick(su_VER));
  else for(let j=0;j<3;j++)pon(TUBO,'#4a3626',x-dx*1.5+rnd()*2-1,y+.1,z-dz*1.5+rnd()*2-1,Math.atan2(dx,dz)+rnd()-.5,.16,2.2,.16,1.1)})}
 for(let i=0,k=0;i<(BAJO?60:110);i++){const u=.2+rnd()*.66,p=su_.r(u,0),q=su_.r(u,1),w=Math.hypot(q[0]-p[0],q[1]-p[1]),o=5.5+rnd()*3.5,x=p[0]+(p[0]-q[0])/w*o,z=p[1]+(p[1]-q[1])/w*o;if(!lib(x,z,4.2)||pto(x,z)<15)continue;if(++k>46)break;if(lo_tapa(x,z))continue;su_siembra(x,z,1.1+rnd()*.75,1);choca(x,z,.9,.9);if(r2()<.5){const e=x+3.5+r2()*3,o2=z+r2()*4;if(lib(e,o2,4)&&orilla(e,o2)>3&&pto(e,o2)>12)su_palma(e,o2,7+r2()*4)}}
 for(let i=0;i<(BAJO?90:230);i++){const u=.12+rnd()*.76,p=su_.r(u,1),q=su_.r(u,0),w=Math.hypot(q[0]-p[0],q[1]-p[1]),o=4+rnd()*rnd()*70,x=p[0]+(p[0]-q[0])/w*o,z=p[1]+(p[1]-q[1])/w*o;if(orillaN(x,z)<3.5||z<-450)continue;i%5===4?su_palma(x,z,8+r2()*6):su_siembra(x,z,1.2+rnd()*1.3)}
 for(let i=0;i<(BAJO?70:180);i++){const u=.2+rnd()*.62,p=su_.r(u,1),q=su_.r(u,0),w=Math.hypot(q[0]-p[0],q[1]-p[1]),o=1+rnd()*5,x=p[0]+(p[0]-q[0])/w*o,z=p[1]+(p[1]-q[1])/w*o;tarea(x,z,3,()=>{su_lobo(x,alt(x,z)+.5,z,1.3+r2()*1.4,1+r2()*.8,pick(su_VER),4);if(i%3===0)su_pasto(x+2,alt(x+2,z),z,1.6+r2())})}
 /* campo alrededor del pueblo */
 su_monte();
 /* puerto: escalones de tierra con troncos y playoncito */
 const[A,B]=su_PTO,R=Math.atan2(su_PN[0],su_PN[1]);tarea(A,B,14,()=>{for(let i=0;i<8;i++){const o=9.6-i,x=A+su_PN[0]*o,z=B+su_PN[1]*o,y=alt(x,z);pon(UNO,i&1?'#7d5f3f':'#866746',x,y-.32,z,R,5.2,.9,1.05);pon(UNO,'#5a3d26',x-su_PN[0]*.52,y+.05,z-su_PN[1]*.52,R,5.3,.2,.14)}
 for(const e of[-1,1])for(let i=0;i<4;i++){const o=9-i*2.3,x=A+su_PN[0]*o+su_PT[0]*e*2.9,z=B+su_PN[1]*o+su_PT[1]*e*2.9;pon(TUBO,'#6a4a30',x,alt(x,z)+.5,z,0,.13,1.4,.13)}});
 /* botes */
 const MA=['#6b4427','#7c5230','#59381f'],pesc=(c)=>[[box(.34,.62,.22),c,0,1.35,-.9],[box(.14,.75,.16),'#3a3f4a',-.1,.72,-.9],[box(.14,.75,.16),'#3a3f4a',.1,.72,-.9],[new T.SphereGeometry(.15,7,6),'#7a4e33',0,1.83,-.9],[cyl(.34,.36,.04,10),'#e8d7a4',0,1.94,-.9],[cyl(.13,.17,.14,8),'#e8d7a4',0,2.02,-.9],[box(.1,.55,.1),'#7a4e33',.24,1.42,-.72,-.9],[box(.1,.55,.1),'#7a4e33',-.24,1.42,-.72,-.9],[cyl(.025,.025,3.6,5),'#c9a86c',.3,1.35,-.45,.25,0,.1]];
 su_.bot=[];const pone=(m,u,v,vel,gi=0)=>{S.add(m);su_.bot.push({m,u,v,vel,gi,f:rnd()*6})};
 [['#e0683c',.42,.45,2.2],['#e9e4d4',.58,.6,1.6],['#4f8fae',.7,.35,1.9]].forEach(([c,u,v,q],i)=>pone(malla([...su_casco(6.4,1.05,MA[i],'#8d6238'),...pesc(c)]),u,v,q/su_.L));
 const chal=c=>malla([...su_casco(7.2,1.7,c,'#e2d6bb'),[box(.34,.6,.3),'#2a2d31',0,.75,-3.5],[box(.1,.6,.1),'#2a2d31',0,.2,-3.6]]);
 [['#2b7f8a',-4.6],['#d8a62c',4.4]].forEach(([c,l],i)=>{const m=chal(c);m.position.set(A+su_PT[0]*l-su_PN[0]*1.6,AGUA-.05,B+su_PT[1]*l-su_PN[1]*1.6);m.rotation.y=R+(i?.25:-.2);S.add(m);su_.bot.push({m,q:1,f:i})});
 {const m=malla(su_casco(5.6,1,MA[1],'#8d6238'));m.position.set(A+su_PT[0]*9-su_PN[0]*1.2,AGUA-.05,B+su_PT[1]*9-su_PN[1]*1.2);m.rotation.y=R+1.3;S.add(m);su_.bot.push({m,q:1,f:4})}
 pone(chal('#c9432f'),.3,.7,-4.5/su_.L);
 /* taruya */
 const di=new T.CylinderGeometry(1,1,.08,6),L=[0,1,2].map(j=>une([...Array(BAJO?6:13)].flatMap((_,i)=>{const a=rnd()*6,r=rnd()*1.9,x=Math.sin(a)*r,z=Math.cos(a)*r*1.6,k=.3+rnd()*.35;return[[di.clone().scale(k,1,k),pick(['#4f8f35','#66a53e','#3f7a30']),x,.06+rnd()*.1,z],...(i%4?[]:[[new T.ConeGeometry(.1,.45,4),'#9a7fc0',x,.3,z]])]})));
 su_.tar=[];for(let i=0;i<(BAJO?14:34);i++){const m=new T.Mesh(L[i%3],mat),bor=i%3;S.add(m);m.scale.setScalar(.8+rnd()*.9);su_.tar.push({m,u:.15+rnd()*.72,v:bor?.07+rnd()*.09:rnd()*.8+.1,q:bor?.12:1,r:rnd()*6})}
}
function su_postes(){const CB={},lin=(a,b,q)=>{const k=Math.floor(a[0]/240)+'_'+Math.floor(a[2]/240),P=CB[k]||(CB[k]=[]);let p=null;for(let i=0;i<=6;i++){const t=i/6,v=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-q*4*t*(1-t),a[2]+(b[2]-a[2])*t];if(p)P.push(...p,...v);p=v}};
 const NO=[...new Set(SEG.map(s=>s.n))].filter(n=>!su_TIERRA.has(n)&&n!==su_AV&&!n.startsWith('Vía negra')&&(!BAJO||/^(Carrera [45]|Calle 1[4-9]|Vía)/.test(n)));
 for(const nom of NO){let an=null,falta=12;for(const s of SEG){if(s.n!==nom)continue;let t=falta;for(;t<s.L;t+=34){let k=t;const h=s.w/2+.42,pos=k=>[s.a[0]+s.ux*k+s.uz*h,s.a[1]+s.uz*k-s.ux*h];let p=pos(k),i=0;while(i<4&&(su_otra(p[0],p[1],s)[0]<2.6||su_otra(p[0],p[1],s)[1]<.7)){k+=3;i++;p=pos(k)}if(k>s.L||su_otra(p[0],p[1],s)[0]<1||su_otra(p[0],p[1],s)[1]<.7||enRueda(p[0],p[1]))continue;const[x,z]=p,y=alt(x,z)+HAND,r=Math.atan2(-s.uz,s.ux),v=su_h(x|0,z|0);
   tarea(x,z,3,()=>{SUE=y;pon(TRONCO,v>.4?'#b5b0a6':'#6f543c',x,y+4.5,z,0,.24,9,.24,0,CORTEZA);SUE=null;pon(UNO,'#8b8478',x,y+8.6,z,r,.12,.12,1.9);if(v>.72)pon(TUBO,'#9aa09f',x-s.uz*.42,y+7.2,z+s.ux*.42,0,.55,.95,.55);if(v<.6){pon(UNO,'#9aa09f',x-s.uz*1.1,y+7.7,z+s.ux*1.1,r,.07,.07,2.1);NOL=255;pon(UNO,'#e9e3cc',x-s.uz*2.2,y+7.66,z+s.ux*2.2,r,.24,.12,.6);NOL=0}});if(v<.6)no_foco(x-s.uz*2.2,y+7.6,z+s.ux*2.2,v<.24?NCH.SOD:NCH.LED,12.5,1.25,2);choca(x,z,.34,.34);
   const c=[-.85,0,.85].map(o=>[x-s.uz*o,y+8.72,z+s.ux*o]);c.push([x,y+6.5,z]);if(an&&Math.hypot(an[0][0]-x,an[0][2]-z)<75)c.forEach((q,j)=>lin(an[j],q,j===3?1.05:.55+j*.13));an=c}falta=t-s.L}}
 su_.cab=[];const ma=new T.LineBasicMaterial({color:0x2c2a28});for(const k in CB){const g=new T.BufferGeometry(),P=new Float32Array(CB[k]);g.setAttribute('position',new T.BufferAttribute(P,3));esfera(g,P);const m=new T.LineSegments(g,ma);m.matrixAutoUpdate=false;S.add(m);su_.cab.push(m)}}
function su_cielo(){const hor='#d8d6c4';S.fog=new T.Fog(new T.Color(hor),130,460);S.add(new T.HemisphereLight(0xb4d0f2,0xa8845a,.80));S.add(sol,sol.target);
 const G=new T.Group(),g=new T.SphereGeometry(1300,24,14),f=new T.Mesh(g,new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{ru:{value:texR},t:UM.t,sd:{value:sol.position.clone().normalize()},h:{value:new T.Color(hor)},...NCH.ci},vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`precision highp float;varying vec3 p;uniform sampler2D ru;uniform float t;uniform vec3 sd,h,n1,n2,n3,n4,n5,nl;uniform float ns;void main(){vec3 d=normalize(p);float y=max(d.y,0.);vec3 c=mix(n1,n2,smoothstep(.05,.75,y));c=mix(h,c,smoothstep(.0,.20,y));float s=max(dot(d,sd),0.);c+=n3*pow(s,7.)+n4*pow(s,350.);
 vec2 q=d.xz/(y+.16);float a=texture2D(ru,q*.052+t*.00022).r,b=texture2D(ru,q*.17+vec2(.3,a*.12)).g,e=${BAJO?'.5':'texture2D(ru,q*.50+.6).a'};float n=a*.60+b*.28+e*.12,k=smoothstep(.53,.72,n)*smoothstep(.02,.16,y);float n2=texture2D(ru,(q+sd.xz*.55)*.052+t*.00022).r*.6+b*.28+e*.12;float lu=clamp(.5+(n-n2)*3.2,0.,1.);
 vec3 nu=mix(vec3(.72,.74,.78),vec3(1.,.975,.92),lu)+vec3(.12,.07,.0)*pow(s,5.);if(ns>0.){vec2 w=d.xz/(d.y+.35)*34.,i=floor(w),f=fract(w)-.5;float r=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453);vec2 o=vec2(fract(r*91.7),fract(r*37.3))-.5;c+=vec3(.85,.9,1.)*smoothstep(.11,.02,length(f-o*.7))*step(.90,r)*(.25+.75*fract(r*217.))*smoothstep(.04,.3,y)*(1.-k)*ns;
 float l=dot(d,nl);c+=vec3(.20,.24,.34)*pow(max(l,0.),60.)*ns+vec3(.10,.13,.20)*pow(max(l,0.),9.)*ns;float a1=smoothstep(.99925,.99945,l);c=mix(c,vec3(.97,.96,.88)*(.82+.18*texture2D(ru,d.xy*9.).r),a1*ns);k*=1.-a1*.75*ns;}
 c=mix(c,nu*n5,k*.90);gl_FragColor=vec4(c,1.);}`}));f.renderOrder=5;/* despues de lo solido: solo pinta el cielo que se ve */G.add(f);
 /* serranias: dos filos de monte con bruma */
 for(const[D,c0,c1,al,q]of[[1150,'#a9bdb4','#c4cdbf',120,3],[960,'#8ba287','#bcc6ae',62,9]]){const P=[],K=[],I=[],n=120;for(let i=0;i<=n;i++){const a=i/n*6.2832,sur=.45+.55*ss(Math.cos(a)*.5+.6),y=al*sur*(.35+su_ru(i*.21+q,q)*.8+su_ru(i*.8,q+3)*.22);for(const[v,c]of[[-30,c1],[y,c0]]){P.push(Math.sin(a)*D,v,Math.cos(a)*D);C.set(c);K.push(C.r,C.g,C.b)}if(i<n){const b=i*2;I.push(b,b+1,b+2,b+1,b+3,b+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false,depthWrite:false}));m.renderOrder=D<1000?7:6;G.add(m)}
 S.add(G);su_.cielo=S.cielo=G;const b=new T.Mesh(new T.CircleGeometry(1250,28).rotateX(-Math.PI/2),new T.MeshLambertMaterial({color:0x86954c}));b.position.y=-8;b.userData.suelo=true;S.add(b);su_.fondo=b}
/* sombra de casas y arboles horneada en una textura que se repite cada LUZ metros: se repinta por cuadros de 64 m segun camina (sirve sin sombras en vivo) */
const su_LT=64,su_LI={};let su_LS=[],su_LK=null;
function su_luzPrep(){const D=new Uint8Array(LUZ*LUZ*4),t=new T.DataTexture(D,LUZ,LUZ,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;UM.lm.value=t;t.onUpdate=()=>{t.image={width:LUZ,height:LUZ,data:null}};
 for(const b of pu_lista)su_luzMete(b);for(const c of su_copas)su_luzMete(c);su_LS=new Array((LUZ/su_LT)**2).fill('')}
/* anota una casa {x,z,..,h} o una copa [x,z,r,h] en los cuadros que sombrea */
function su_luzMete(q){let x,z,R;if(q.c===undefined){x=q[0];z=q[1];R=q[2]*1.2+q[3]*1.1+1}else{if(q.h===0)return;x=q.x;z=q.z;R=Math.hypot(q.w,q.d)+(q.h===undefined?3.6:q.h)*1.2+3}
 for(let i=Math.floor((x-R)/su_LT);i<=Math.floor((x+R)/su_LT);i++)for(let j=Math.floor((z-R)/su_LT);j<=Math.floor((z+R)/su_LT);j++){const k=i+'_'+j,N=LUZ/su_LT;(su_LI[k]=su_LI[k]||[]).push(q);if(su_LS.length){const c=(((j%N)+N)%N)*N+((i%N)+N)%N;if(su_LS[c]===k){su_LS[c]='';if(su_LK)su_LK.k=''}}}}
function su_luzPinta(i,j,n){const px=n*su_LT;if(!su_LK){su_LK=document.createElement('canvas');su_LK.g=su_LK.getContext('2d',{willReadFrequently:true})}const k=su_LK,g=k.g;if(k.width!==px)k.width=k.height=px;const L=su_SOL,ox=-L.x/L.y,oz=-L.z/L.y,V=new Set();for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(const q of su_LI[(i+a)+'_'+(j+b)]||[])V.add(q);
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,px,px);g.setTransform(1,0,0,1,-i*su_LT,-j*su_LT);
 const cam_=(b,x=0,z=0)=>{g.beginPath();for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const u=i*b.w,v=j*b.d;g.lineTo(b.x+x+u*b.c+v*b.s,b.z+z-u*b.s+v*b.c)}g.closePath()};
 g.globalCompositeOperation='lighten';g.fillStyle='#f00';for(const b of V)if(b.c!==undefined){const h=b.h===undefined?3.6:b.h;for(let y=0;y<=h;y+=1.3){cam_(b,ox*y,oz*y);g.fill()}}
 g.globalCompositeOperation='lighter';for(const b of V)if(b.c!==undefined){cam_(b);g.lineWidth=5;g.strokeStyle='rgba(0,255,0,.28)';g.stroke();g.lineWidth=2.4;g.strokeStyle='rgba(0,255,0,.5)';g.stroke()}
 for(const q of V)if(q.c===undefined){const[x,z,r,h]=q,X=x+ox*h*.85,Z=z+oz*h*.85;for(const[e,a]of[[1.12,.4],[.8,.6]]){g.fillStyle=`rgba(0,0,255,${a})`;g.beginPath();g.arc(X,Z,r*e,0,6.29);g.fill()}g.fillStyle='rgba(0,255,0,.5)';g.beginPath();g.arc(x,z,.7,0,6.29);g.fill()}
 const N=LUZ/su_LT,m=v=>((v%N)+N)%N;R.copyTextureToTexture(new T.Vector2(m(i)*su_LT,m(j)*su_LT),{image:k},UM.lm.value);for(let a=0;a<n;a++)for(let b=0;b<n;b++)su_LS[m(j+b)*N+m(i+a)]=(i+a)+'_'+(j+b)}
function su_luz(x,z,todo){const N=LUZ/su_LT,m=v=>((v%N)+N)%N,ci=Math.round(x/su_LT),cj=Math.round(z/su_LT);if(todo){const s=4,a=Math.floor((ci-N/2)/s)*s,b=Math.floor((cj-N/2)/s)*s;for(let i=a;i<a+N;i+=s)for(let j=b;j<b+N;j+=s)su_luzPinta(i,j,s)}
 const k0=ci+'_'+cj;if(!todo&&su_LK&&su_LK.k===k0)return;let e=1e9,q=null;for(let i=ci-N/2;i<ci+N/2;i++)for(let j=cj-N/2;j<cj+N/2;j++)if(su_LS[m(j)*N+m(i)]!==i+'_'+j){const d=Math.hypot(i-ci+.5,j-cj+.5);if(d<e){e=d;q=[i,j]}}if(q)su_luzPinta(...q,1);else if(su_LK)su_LK.k=k0}
function construyeSuelo(){su_.cu={};for(const[k,f]of Object.entries({su_cielo,su_calles,su_rio,su_vida,su_postes})){const t=performance.now();f();su_.cu[k]=Math.round(performance.now()-t)}}
function mueveSuelo(t,x,z,dt=.016){anda(x,z,dt);for(const m of su_.cab){const c=m.geometry.boundingSphere;m.visible=Math.hypot(c.center.x-x,c.center.z-z)<FARV+c.radius}UM.t.value=t%5000;UM.rs.value=R.shadowMap.enabled?sol.shadow.camera.right*.9:0;su_.cielo.position.set(x,0,z);su_.fondo.position.set(x,-8,z);const cl_=z<FARV+45;/* el rio y sus botes solo si alcanzan a verse */if(su_.cl!==cl_||!(su_.cn=(su_.cn||0)+1&15)){su_.cl=cl_;su_.rioM.visible=cl_;const R2=(FARV+12)*(FARV+12);for(const L of[su_.bot,su_.tar])for(const b of L){const p=b.m.position,a=p.x-x,c=p.z-z;b.m.visible=cl_&&a*a+c*c<R2}}
 if(!cl_)return;const u=su_.agua.uniforms;u.t.value=t%4000;u.fn.value=S.fog.near;u.ff.value=S.fog.far;
 for(const b of su_.bot){if(!b.m.visible&&(su_.cn&15))continue;if(!b.q){b.u+=b.vel*dt;if(b.u>.9)b.u=.12;if(b.u<.12)b.u=.9;const p=su_.r(b.u,b.v),n=su_.r(b.u+.004*Math.sign(b.vel),b.v);b.m.position.x=p[0];b.m.position.z=p[1];const g=Math.atan2(n[0]-p[0],n[1]-p[1]);b.m.rotation.y+=angd(g,b.m.rotation.y)*Math.min(1,dt*2)}b.m.position.y=AGUA+.02+Math.sin(t*1.4+b.f)*.05;b.m.rotation.z=Math.sin(t*1.1+b.f)*.035}
 for(const b of su_.tar){b.u+=dt*1.7*b.q/su_.L;if(b.u>.88)b.u=.14;const p=su_.r(b.u,b.v);b.m.position.set(p[0],AGUA+.01,p[1]);b.m.rotation.y=b.r+t*.01}}
