/* ---- Gallera Canta Níquel (gl_): fachada de tres colores, salon, redondel, gradas y techo redondo. La apuesta y la pelea: 63-gallera.js ----
 SITIO REAL: Google Maps la pone en la Calle 18A con Avenida de los Estudiantes, en diagonal a La Central. Se vio el 30-dic-2026:
 satelite (techo redondo de laminas azules, techo rojizo al frente), Street View feb-2013, sin fecha nueva (laminas amarillas, azules y rojas, anden alto con muro blanco, barandas y arboles encalados; tapia blanca por la Calle 18A)
 y fotos de visitantes de jul-2019 (redondel rojo con borde claro, gradas rojas y blancas, barandas negras, columnas blancas, bombillos colgados, salon de columnas azules, billar y aviso verde de comidas).
 Inventado: el porton abierto en lo azul, el letrero, la taquilla y el reparto del salon.
 Marco local: a = derecha de quien mira la entrada, b = hacia la avenida, angulo f: a=r*sen(f), b=r*cos(f). El centro es el del redondel. */
const GL_R=3,GL_G0=4.3,GL_GP=.95,GL_GH=.42,GL_N=16,GL_RT=GL_G0+3*GL_GP;/* ruedo, primera grada, fondo y alto de cada grada, gajos (0 y 8 son pasillos) */
const GL_FA=15.4,GL_BO=17.95,GL_AT=9,GL_MU=[[10,GL_FA],[10,-6.4],[3,-9.6],[-9.9,-11.4],[-9.9,GL_FA]];/* fachada, borde del anden alto, fondo del salon, tapia */
const GL_LUG=(()=>{const s=cr_sitio({c:'Avenida de los Estudiantes',l:1,t:337,w:20,d:11}),S_=Math.sin(s.r),K=Math.cos(s.r);return{x:s.x-18*S_,z:s.z-18*K,r:s.r}})();
const gl_y=(()=>{let y=-99;const S_=Math.sin(GL_LUG.r),K=Math.cos(GL_LUG.r);for(const[a,b]of[...GL_MU,[-9.9,GL_BO],[10,GL_BO],[0,0]])y=Math.max(y,alt(GL_LUG.x+a*K+b*S_,GL_LUG.z-a*S_+b*K));return y+HAND+.04})();
const gl_F=()=>pu_F(GL_LUG.x,GL_LUG.z,GL_LUG.r,gl_y),gl_pol=(r,f)=>[r*Math.sin(f),r*Math.cos(f)];
const gl_loc=(x,z)=>{const u=x-GL_LUG.x,v=z-GL_LUG.z,s=Math.sin(GL_LUG.r),c=Math.cos(GL_LUG.r);return[u*c-v*s,u*s+v*c]};
/* 1 = salon (bajo techo de madera), 2 = redondel y patio, 0 = afuera */
const gl_dentro=(x,z)=>{const[a,b]=gl_loc(x,z);return Math.abs(a)<10&&b<GL_FA&&b>-11.4?b>GL_AT-.3?1:2:0};
{const F=gl_F();LUGAR.gallera=[...F.w(0,GL_BO-.8),'Gallera Canta Níquel'];RESERVA.push([[10,18],[10,-6.4],[3,-9.6],[-9.8,-11.4],[-9.8,18]].map(q=>F.w(...q)))}
/* alto de la grada en un punto (0 = piso); -1 fuera del redondel */
function gl_grada(x,z){const F=GL_LUG,dx=x-F.x,dz=z-F.z,r=Math.sqrt(dx*dx+dz*dz);if(r>GL_RT)return-1;if(r<GL_G0)return 0;const f=Math.atan2(dx,dz)-F.r,p=Math.PI*2/GL_N,k=((Math.round(f/p)%GL_N)+GL_N)%GL_N;return k===0||k===8?0:1+Math.min(2,(r-GL_G0)/GL_GP|0)}
{const n0=nivel;nivel=function(x,z,y,g){g=n0(x,z,y,g);const dx=x-GL_LUG.x,dz=z-GL_LUG.z;if(dx>8||dx<-8||dz>8||dz<-8)return g;const i=gl_grada(x,z),h=gl_y+i*GL_GH;return i>0&&h>g&&h<=y+.6?h:g}}
/* piso, ruedo y gradas */
function gl_ruedo(){const F=gl_F(),p=Math.PI*2/GL_N,P=(r,f,y)=>{const q=gl_pol(r,f);return[q[0],y,q[1]]},NE='#24272a',RO='#c4302a',CR='#efe8d8',c_=(c,a,y,b,x,h,z,ti=LISO,g=0,rx=0)=>F.p(UNO,c,a,y,b,x,h,z,g,rx,ti);
 const piso=(a,b,w,d,y=0,g=0)=>{const q=F.w(a,b);PISOS.push({x:q[0],z:q[1],w:w/2,d:d/2,s:Math.sin(F.r+g),c:Math.cos(F.r+g),y:gl_y+y})};
 piso(0,GL_BO-.3,3.6,.6,-.15);piso(.05,(GL_BO-6.4)/2,19.9,GL_BO+6.4);
 for(const i of[1,2]){const[A,B]=[GL_MU[i],GL_MU[i+1]],L=Math.hypot(A[0]-B[0],A[1]-B[1]),g=Math.atan2(-(B[1]-A[1]),B[0]-A[0]),d=i>1?2.7:1.7,u=(A[1]-B[1])/L*d,v=(B[0]-A[0])/L*d,s=v>0?1:-1,m=[(A[0]+B[0])/2,(A[1]+B[1])/2];/* corrido hacia adentro */piso(m[0]+u*s,m[1]+v*s,L,d*2,0,g)}
 SOMBRAS.push([F.x,F.z,8.6]);NV=2;
 {const m=GL_MU,o=[0,0,3];for(let i=0;i<m.length;i++){const A=m[i],B=m[(i+1)%m.length];F.t('#aaa498',o,[A[0],0,A[1]],[B[0],0,B[1]],CONC)}}
 for(let k=0;k<32;k++){const f=k*p/2;F.t('#d9c096',[0,.03,0],P(GL_R,f,.03),P(GL_R,f+p/2,.03),TIER)}
 /* circulos de salida pintados, como en la foto */for(const s of[-1,1])for(let i=0;i<12;i++){const u=i*Math.PI/6,v=u+Math.PI/6,R=(r,t)=>[s*1.35+r*Math.sin(t),.045,r*Math.cos(t)*.75];F.q('#b4473a',R(.36,u),R(.36,v),R(.31,v),R(.31,u),LISO)}
 for(let k=0;k<GL_N;k++){const f=k*p,f0=f-p/2,f1=f+p/2,q=gl_pol(GL_R+.07,f),an=2*(GL_R+.13)*Math.tan(p/2);
  /* muro del ruedo: rojo, con borde ancho claro */c_(RO,q[0],.3,q[1],an,.62,.12,PANE,f);{const v=gl_pol(GL_R+.13,f);c_(CR,v[0],.68,v[1],an+.05,.16,.28,PANE,f)}
  {const w=F.w(...q),b=choca(w[0],w[1],an,.14,F.r+f);b.y0=gl_y;b.alto=.8}
  if(k===0||k===8)continue;
  for(let i=0;i<3;i++){const a=GL_G0+i*GL_GP,b=a+GL_GP,h=(i+1)*GL_GH,h0=h-GL_GH;F.q(i===1?RO:CR,P(a,f1,h0),P(a,f0,h0),P(a,f0,h),P(a,f1,h),PANE);F.q(i===1?'#b9b2a4':'#b5342c',P(b,f0,h),P(b,f1,h),P(a,f1,h),P(a,f0,h),CONC)}
  const H=3*GL_GH;F.q(CR,P(GL_RT,f0,0),P(GL_RT,f1,0),P(GL_RT,f1,H+.38),P(GL_RT,f0,H+.38),PANE);F.q(CR,P(GL_RT-.02,f1,H),P(GL_RT-.02,f0,H),P(GL_RT-.02,f0,H+.38),P(GL_RT-.02,f1,H+.38),PANE);
  {const v=gl_pol(GL_RT,f),L=2*GL_RT*Math.tan(p/2);for(const y of[.4,.8])c_(NE,v[0],H+y,v[1],L,.05,.05,LISO,f);const w=F.w(...v),b=choca(w[0],w[1],L,.16,F.r+f);b.y0=gl_y;b.alto=H+.82}}
 /* costados de las gradas en los dos pasillos, con baranda negra */
 for(const f of[p/2,-p/2,Math.PI-p/2,Math.PI+p/2])for(let i=0;i<3;i++){const a=GL_G0+i*GL_GP,b=GL_G0+(i+1)*GL_GP,h=(i+1)*GL_GH;for(const v of[0,1]){const A=P(a,f,0),B=P(b,f,0),D=P(b,f,h),E=P(a,f,h);v?F.q(CR,A,B,D,E,PANE):F.q(CR,B,A,E,D,PANE)}if(i){const m=gl_pol((a+b)/2,f),w=F.w(...m),k=choca(w[0],w[1],.1,GL_GP,F.r+f);k.y0=gl_y;k.alto=h+.1;const t=gl_pol(b-.05,f);F.p(TUBO,NE,t[0],h+.42,t[1],.05,.84,.05);c_(NE,m[0],h+.82,m[1],.05,.05,GL_GP,LISO,f)}}NV=0}
/* techo redondo de laminas azules con cerchas rojas y columnas blancas */
function gl_techo(){const F=gl_F(),n=GL_N,p=Math.PI*2/n,P=(r,f,y)=>{const q=gl_pol(r,f);return[q[0],y,q[1]]},R1=9.1,Y1=3.72,R2=4.6,Y2=5.42,R3=.7,Y3=6.9,A=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],L=Math.hypot(x,y,z),h=Math.hypot(x,z);return[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,L,Math.atan2(x,z),-Math.atan2(y,h)]};
 for(let k=0;k<n;k++){const f0=k*p-p/2,f1=f0+p,c=['#3f78b8','#4a86c4','#3a6fae'][k%3];
  F.q(c,P(R1,f0,Y1),P(R1,f1,Y1),P(R2,f1,Y2),P(R2,f0,Y2),ZINC);F.q('#4a7fbf',P(R2+.25,f0,Y2-.02),P(R2+.25,f1,Y2-.02),P(R3,f1,Y3),P(R3,f0,Y3),ZINC);
  F.q('#8f979a',P(R1,f1,Y1-.05),P(R1,f0,Y1-.05),P(R2,f0,Y2-.08),P(R2,f1,Y2-.08),ZINC);F.q('#8f979a',P(R2,f1,Y2-.08),P(R2,f0,Y2-.08),P(R3,f0,Y3-.1),P(R3,f1,Y3-.1),ZINC);
  /* lomo claro entre laminas, como se ve en el satelite */F.q('#c9d8e6',P(R1,f0-.012,Y1+.03),P(R1,f0+.012,Y1+.03),P(R2,f0+.02,Y2+.03),P(R2,f0-.02,Y2+.03),LISO);
  F.q('#a8322a',P(R1+.01,f0,Y1-.16),P(R1+.01,f1,Y1-.16),P(R1+.01,f1,Y1+.02),P(R1+.01,f0,Y1+.02),LISO);
  {const v=A(P(R1-.1,f0,Y1-.12),P(R3,f0,Y3-.2));F.p(UNO,'#a8322a',v[0],v[1],v[2],.07,.1,v[3],v[4],v[5],LISO);const q=gl_pol(7.55,f0);F.p(TUBO,'#eeeade',q[0],2.1,q[1],.22,4.2,.22,0,0,PANE);const w=F.w(...q);choca(w[0],w[1],.24,.24,F.r)}}
 F.p(new T.ConeGeometry(.5,1,16),'#c9d8e6',0,Y3+.12,0,2,.45,2,0,0,ZINC);NV=2;
 for(const[r,y]of[[7.55,4.2],[R2,Y2-.16]])for(let k=0;k<n;k++){const q=gl_pol(r,k*p);F.p(UNO,'#a8322a',q[0],y,q[1],2*r*Math.tan(p/2),.09,.09,k*p,0,LISO)}NV=0;
 /* bombillos: cuatro colgados sobre el ruedo, hilera en la baranda, salon y porton */{const f=[],E=(s,c,a,y,b)=>f.push([new T.SphereGeometry(s,7,5),c,a,y,b]);for(let k=0;k<4;k++){const[a,b]=gl_pol(1.1,k*Math.PI/2+.4);E(.12,'#fffbe8',a,3.3,b);NV=1;F.p(pu_TRON,'#1d2022',a,4.9,b,.02,3.1,.02);NV=0}
  const N=BAJO?3:5;for(let k=0;k<8;k++){const a=k*Math.PI/4+p/2;for(let i=1;i<=N;i++){const t=i/N,r=.8+t*6.6;E(.05,i%2?'#fff0c4':'#ffc46a',r*Math.sin(a),4.75-.7*t-.4*Math.sin(t*Math.PI),r*Math.cos(a))}}
  for(const[a,b]of[[0,13.6],[0,10.6],[-6.4,13.9],[6.2,12]])E(.09,'#fff6d8',a,2.66,b);for(let i=0;i<9;i++)E(.05,i%2?'#ffd76a':'#fff0c4',-2+i*.5,2.86-.12*Math.sin(i/8*Math.PI),GL_FA+.2);
  const m=new T.Mesh(une(f),GZ_LU);m.position.set(F.x,F.y0,F.z);m.rotation.y=F.r;S.add(m)}}
/* fachada: laminas amarillas, azules y rojas; anden alto con muro blanco, gradas, barandas y arboles encalados */
const GL_CH=[6.2,16.45];/* carrito de chuzos */
function gl_fachada(){const F=gl_F(),c_=(c,a,y,b,x,h,z,ti=LISO,g=0,rx=0)=>F.p(UNO,c,a,y,b,x,h,z,g,rx,ti),BL='#efece2',Z=GL_FA,YB=-1.3,A='#e8c530',Z_='#2257b8',R='#c42a2c',BA='#f4f2ea';
 /* anden alto */const E_=GL_BO-.6,ta=(a0,a1,b)=>F.q('#c6c1b4',[a0,0,b],[a1,0,b],[a1,0,Z],[a0,0,Z],CONC);ta(-9.9,-1.8,GL_BO);ta(-1.8,1.8,E_);ta(1.8,10,GL_BO);F.q(BL,[-1.8,-.2,E_],[1.8,-.2,E_],[1.8,0,E_],[-1.8,0,E_],PANE);F.q(BL,[-1.8,YB,GL_BO],[-1.8,YB,E_],[-1.8,0,E_],[-1.8,0,GL_BO],PANE);F.q(BL,[1.8,YB,E_],[1.8,YB,GL_BO],[1.8,0,GL_BO],[1.8,0,E_],PANE);for(const s of[[-9.9,-1.8],[1.8,10]])F.q(BL,[s[0],YB,GL_BO+.01],[s[1],YB,GL_BO+.01],[s[1],0,GL_BO+.01],[s[0],0,GL_BO+.01],PANE);F.q(BL,[10,YB,GL_BO],[10,YB,Z],[10,0,Z],[10,0,GL_BO],PANE);F.q(BL,[-9.9,YB,Z],[-9.9,YB,GL_BO],[-9.9,0,GL_BO],[-9.9,0,Z],PANE);
 c_('#b9b3a4',0,-.72,GL_BO-.29,3.6,1.14,.64,CONC);
 for(const[a0,a1]of[[-9.6,-6.2],[-5.6,-2.1],[2.1,5.6],[6.2,9.7]]){const m=(a0+a1)/2,w=a1-a0;for(const x of[a0,a1])F.p(TUBO,'#8a9094',x,.45,GL_BO-.2,.075,.9,.075);for(const y of[.4,.86])c_('#8a9094',m,y,GL_BO-.2,w,.055,.055);const k=F.ch(m,GL_BO-.2,w,.1);k.y0=gl_y;k.alto=.9}
 for(const a of[-8.3,-3.9,3.7,8.7]){const w=F.w(a,16.95);pu_arbol(w[0],w[1],.56,true,['#4f7a34','#5d8a3c','#44702e']);F.ch(a,16.95,.2,.2)}
 /* pared de laminas: afuera el color, adentro blanca. h = [a0,a1,y0,y1] hueco */
 const mu=(a0,a1,H,c,h)=>{const t=(x0,x1,y0,y1)=>{if(x1-x0<.01||y1-y0<.01)return;F.q(c,[x0,y0,Z],[x1,y0,Z],[x1,y1,Z],[x0,y1,Z],ZINC);if(y0<3)F.q('#e9e5da',[x1,y0,Z-.16],[x0,y0,Z-.16],[x0,Math.min(y1,3.1),Z-.16],[x1,Math.min(y1,3.1),Z-.16],PANE)};if(h){t(a0,h[0],0,H);t(h[1],a1,0,H);t(h[0],h[1],h[3],H);t(h[0],h[1],0,h[2]);for(const s of[0,1]){const x=h[s];c_('#e9e5da',x+(s?.04:-.04),(h[2]+h[3])/2,Z-.08,.09,h[3]-h[2]+.08,.2)}c_('#e9e5da',(h[0]+h[1])/2,h[3]+.04,Z-.08,h[1]-h[0]+.16,.09,.2);if(h[2])c_('#e9e5da',(h[0]+h[1])/2,h[2]-.04,Z-.06,h[1]-h[0]+.24,.08,.28)}else t(a0,a1,0,H);c_(su_mez(c,'#1a1410',.25),(a0+a1)/2,H,Z-.06,a1-a0,.09,.22)};
 mu(-9.9,-2.5,3.5,A,[-7.4,-4.9,0,2.4]);mu(-2.5,2.5,4.5,Z_,[-1.75,1.75,0,2.75]);mu(2.5,10,3.9,R,[4.7,7.1,1,2.1]);
 for(const[a,h0,h1,c]of[[-2.5,3.5,4.5,Z_],[2.5,3.9,4.5,Z_]])F.q(c,a<0?[a,h0,Z-.5]:[a,h0,Z],a<0?[a,h0,Z]:[a,h0,Z-.5],a<0?[a,h1,Z]:[a,h1,Z-.5],a<0?[a,h1,Z-.5]:[a,h1,Z],ZINC);
 /* reja gris del local amarillo, como en la foto */c_('#6f7476',-6.15,1.2,Z-.1,2.5,2.4,.05,CORT);
 /* ventana de barrotes blancos */F.q('#22282c',[4.7,1,Z-.12],[7.1,1,Z-.12],[7.1,2.1,Z-.12],[4.7,2.1,Z-.12],VIDR);NV=1;for(let i=0;i<=12;i++)c_(BA,4.7+i*.2,1.55,Z+.02,.03,1.1,.03);NV=0;c_(BA,5.9,1.55,Z+.02,2.4,.05,.04);
 /* hojas del porton abiertas contra la pared */for(const s of[-1,1]){c_('#1a4596',s*2.12,1.33,Z+.07,.7,2.62,.06,CORT);c_('#163a7e',s*2.12,1.33,Z+.11,.7,.08,.03)}
 F.l('GALLERA',3.7,.72,Z_,'#ffd76a',0,4.02,Z+.03);F.l('CANTA NÍQUEL',3.9,.5,Z_,'#ffffff',0,3.38,Z+.03);
 c_('#f3e6c4',3.3,1.62,Z+.05,1.35,1.02,.05,TABL);F.l('Solo mayores de 18',1.25,.22,'#f3e6c4','#8c1c2e',3.3,1.92,Z+.09);F.l('Pelea de mentiras',1.25,.19,'#f3e6c4','#1d2a3a',3.3,1.63,Z+.09);F.l('Los gallos salen vivos',1.25,.19,'#f3e6c4','#1d2a3a',3.3,1.35,Z+.09);
 F.l('BILLAR',1.3,.34,A,'#1d2a3a',-3.7,2.72,Z+.03);
 /* techo del frente, rojizo, y cielo raso de tabla */F.q('#a9604f',[-10.1,3.42,Z-.17],[10.2,3.42,Z-.17],[10.2,3.16,GL_AT-.35],[-10.1,3.16,GL_AT-.35],ZINC);NV=2;F.q('#8a5a34',[-9.9,3.06,GL_AT-.35],[10,3.06,GL_AT-.35],[10,3.06,Z-.16],[-9.9,3.06,Z-.16],MADE);NV=0;c_('#1f4c9c',0,3.06,GL_AT-.3,20.2,.24,.14);
 /* costados del salon y tapia blanca de atras, la que da a la Calle 18A */
 for(let i=0;i<4;i++){const P=GL_MU[i],Q=GL_MU[i+1],pa=i%3===0,ti=(a0,b0,a1,b1,H,c,t)=>{const L=Math.hypot(a1-a0,b1-b0),g=Math.atan2(-(b1-b0),a1-a0);c_(c,(a0+a1)/2,(H+YB)/2,(b0+b1)/2,L+.1,H-YB,.16,t,g);const w=F.w((a0+a1)/2,(b0+b1)/2);choca(w[0],w[1],L+.1,.3,F.r+g)};
  if(pa){const a=P[0],b0=Math.min(P[1],Q[1]);ti(a,Z-.05,a,GL_AT-.4,3.5,i?A:R,ZINC);F.q('#e9e5da',i?[a+.09,0,Z-.1]:[a-.09,0,GL_AT-.4],i?[a+.09,0,GL_AT-.4]:[a-.09,0,Z-.1],i?[a+.09,3.1,GL_AT-.4]:[a-.09,3.1,Z-.1],i?[a+.09,3.1,Z-.1]:[a-.09,3.1,GL_AT-.4],PANE);ti(a,GL_AT-.4,a,b0,2.55,BL,PANE)}else ti(...P,...Q,2.55,BL,PANE)}
 F.ch(-5.85,Z-.05,8.2,.3);F.ch(5.9,Z-.05,8.2,.3);
 /* carrito: Chuzos de la Gallera (sale en el mapa, en esta misma cuadra) */{const[a,b]=GL_CH;c_('#c8382c',a,.62,b,1.5,.5,.62,TABL);c_('#9aa3a5',a,.9,b,1.6,.06,.7);c_('#2a1a14',a,.94,b,1.2,.03,.42);for(const s of[-.6,.6]){F.p(TUBO,'#3a3d40',a+s,.2,b,.05,.4,.05);F.p(TUBO,'#c9ced0',a+s*1.2,1.6,b-.28,.04,1.5,.04)}c_('#ffc928',a,2.36,b-.05,1.9,.05,1.1,LISO,0,.08);/* chuzos, brasa y chispas: 64-gallera-chuzos.js */F.l('CHUZOS DE LA GALLERA',1.5,.24,'#c8382c','#ffd76a',a,.62,b+.33);const k=F.ch(a,b,1.6,.7);k.y0=gl_y;k.alto=1}}
/* salon: cantina, billar, casillas de los gallos, taquilla y mesas */
const GL_VE=[-7.5,11.9],GL_VG=Math.PI/2,GL_CA=[9.2,12.1,-Math.PI/2];/* venta y casillas: a, b, giro */
const gl_VF=()=>cr_sub(gl_F(),GL_VE[0],GL_VE[1],GL_VG),gl_CF=()=>cr_sub(gl_F(),...GL_CA);
function gl_patio(){NV=2;const F=gl_F(),c_=(c,a,y,b,x,h,z,ti=LISO,g=0,rx=0)=>F.p(UNO,c,a,y,b,x,h,z,g,rx,ti),M='#8a5a34',AZ='#1f4c9c';
 for(const a of[-6.2,-2.6,2.6,6.2])for(const b of a*a<9?[GL_AT-.2,12.3]:[GL_AT-.2]){c_(AZ,a,1.53,b,.26,3.06,.26,PANE);F.ch(a,b,.28,.28)}
 /* casillas de tabla, como las del salon de verdad */{const K=gl_CF(),k_=(c,a,y,b,x,h,z,ti=LISO,rx=0)=>K.p(UNO,c,a,y,b,x,h,z,0,rx,ti);k_('#b98a52',0,1.0,-.45,5.7,1.1,.06,TABL);k_(M,0,.5,0,5.7,.08,.95,MADE);k_('#a9794a',0,1.58,0,5.8,.06,1.0,MADE);for(let i=0;i<=6;i++)k_('#b98a52',-2.76+i*.92,1.0,0,.05,1.0,.9,TABL);for(const s of[-2.7,0,2.7])for(const z of[-.4,.4])k_(M,s,.25,z,.09,.5,.09,MADE);
  NV=1;for(let i=0,m=BAJO?20:30;i<m;i++)k_('#d8b98a',-2.72+i*5.44/(m-1),1.02,.46,.022,.98,.022);NV=2;k_(M,0,.56,.46,5.7,.07,.06,MADE);K.l('CASILLAS',1.5,.26,'#8a5a34','#ffffff',0,1.8,.4);const k=K.ch(0,0,5.7,1);k.y0=gl_y;k.alto=1.7}
 /* cantina: mira al salon */const G=gl_VF(),g_=(c,a,y,b,x,h,z,ti=LISO,rx=0)=>G.p(UNO,c,a,y,b,x,h,z,0,rx,ti);
 g_('#a9573c',0,.5,0,3.4,1,.5,LADR);g_('#d9d2c2',0,1.03,.03,3.55,.07,.68,CONC);g_('#3fa535',0,2.72,.1,3.5,.42,.1);G.l('COMIDAS RÁPIDAS',3.1,.32,'#3fa535','#ffe14a',0,2.72,.17);
 g_('#1f5fa8',-1,.45,-1.7,.8,.9,.6);g_('#ffffff',-1,.93,-1.7,.84,.07,.64);g_(M,.55,1.5,-2.05,2,.05,.3,MADE);g_(M,.55,1.95,-2.05,2,.05,.3,MADE);g_('#c9d8dc',.75,1.09,0,1.1,.05,.42);g_('#e8c25a',.75,1.49,0,1.16,.04,.48);
 NV=1;for(const s of[-1,1])for(const z of[-1,1])g_('#e8c25a',.75+s*.55,1.28,z*.21,.03,.42,.03);for(let i=0;i<6;i++)G.p(pu_ESF,i%2?'#d98b2b':'#c9742a',.35+i%3*.36,1.15,-.1+(i/3|0)*.2,.11,.05,.075);for(let i=0;i<11;i++)G.p(pu_TRON,i%3?'#8a4a1c':'#2f6b3a',i<5?-1.4+i*.2:-.3+(i-5)*.2,i<5?1.19:1.66,i<5?.05:-2.05,.075,.26,.075);NV=2;
 G.l('Cerveza fría',1.3,.26,'#1f5fa8','#ffffff',-.9,.62,.27);G.l('Fritos y gaseosa: $2.000',1.7,.22,'#ffd21f','#8c1c2e',.75,.62,.27);{const k=G.ch(0,0,3.5,.7);k.y0=gl_y;k.alto=1.06}
 /* billar: aqui solo el choque; la mesa, que se juega, la pone 64-gallera-mesa.js */{const a=-4.5,b=12.3;const k=F.ch(a,b,1.5,2.6);k.y0=gl_y;k.alto=.82}
 /* taquilla: al entrar, a la derecha */{const a=3.6,b=14.35;c_('#c4302a',a-.75,.5,b,.08,1,1.4,PANE);c_('#d9d2c2',a-.75,1.03,b,.36,.06,1.5);c_('#c4302a',a-.75,2.3,b,.08,.5,1.4,PANE);c_('#c4302a',a,1.3,b-.72,1.55,2.55,.08,PANE);F.l('TAQUILLA',1.15,.3,'#c4302a','#ffd76a',a-.8,2.3,b,-Math.PI/2);F.l('Entrada libre',1,.18,'#c4302a','#ffffff',a-.8,.72,b,-Math.PI/2);for(const[u,v,w,d]of[[a-.75,b,.3,1.5],[a,b-.72,1.55,.14]]){const k=F.ch(u,v,w,d);k.y0=gl_y;k.alto=2.5}
  /* afiches propios, en la pared que mira al redondel */const c=(t,u,y,f,k,h=.2,w=1.2)=>F.l(t,w,h,f,k,u,y,b-.78,Math.PI);c('GRAN DOMINGO',a,2.2,'#ffc928','#8c1c2e',.26,1.4);c('de gallos bravos',a,1.97,'#ffc928','#1d2a3a',.2,1.4);c('y corazón blandito',a,1.77,'#ffc928','#1d2a3a',.2,1.4);c('El que pierde',a,1.42,'#1f6b46','#ffffff',.2,1.4);c('invita el sancocho',a,1.22,'#1f6b46','#ffffff',.2,1.4)}
 /* pizarra de peleas y avisos en la pared blanca del frente, por dentro */{const Z=GL_FA-.2,l=(t,w,h,f,k,a,y)=>F.l(t,w,h,f,k,a,y,Z,Math.PI);l('PELEAS DE HOY',1.7,.28,'#1f3a2e','#ffd76a',-3.5,2.3);l('Rojo contra azul',1.7,.24,'#1f3a2e','#ffffff',-3.5,2.04);l('Paga doble',1.7,.24,'#1f3a2e','#ffffff',-3.5,1.8);l('Fíe mañana, hoy no',1.7,.26,'#f3e6c4','#8c1c2e',-8.6,2.1);l('Cuide su sombrero',1.7,.24,'#f3e6c4','#1d2a3a',8.4,2.3)}
 /* mesas y sillas blancas */for(const[a,b]of[[5.4,10.7],[6.6,13.2]]){F.p(TUBO,'#eceae4',a,.72,b,.8,.05,.8);F.p(TUBO,'#d8d4c8',a,.36,b,.08,.72,.08);const k=F.ch(a,b,.7,.7);k.y0=gl_y;k.alto=.75;for(let i=0;i<3;i++){const g=i*2.1+.4,q=gl_pol(.78,g);c_('#f4f2ec',a+q[0],.43,b+q[1],.42,.05,.42,LISO,g);c_('#f4f2ec',a+q[0]*1.27,.68,b+q[1]*1.27,.42,.5,.04,LISO,g);c_('#dedbd2',a+q[0],.2,b+q[1],.3,.4,.3,LISO,g)}}
 /* ventiladores */NV=1;for(const a of[-6.4,5.6]){F.p(pu_TRON,'#e8e6de',a,2.88,12,.04,.36,.04);for(let i=0;i<3;i++)c_('#f4f2ec',a+Math.sin(i*2.094)*.36,2.7,12+Math.cos(i*2.094)*.36,.12,.02,.7,LISO,i*2.094)}NV=0;
 for(const[a,b,R]of[[9,7.6,.6],[-9,7.4,.7],[-8.8,-9.6,.8],[8.9,-5.4,.6]])F.ma(a,0,b,R,'#5c8a3a')}
{const F=gl_F();OBRAS2.push([GL_LUG.x,GL_LUG.z,14,()=>gl_ruedo()],[GL_LUG.x,GL_LUG.z,10,()=>gl_techo()],[...F.w(0,13),13,()=>gl_fachada()],[...F.w(0,12),12,()=>gl_patio()])}
