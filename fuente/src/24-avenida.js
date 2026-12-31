/* ---- Avenida de los Estudiantes a mano: postes solares de colores, separador real, El Bloque y el canal ----
 posteLuzAvenida(x,z,giro,i): poste moderno de columna translucida. animaPostes(t): llamar en cada cuadro (mueve el color de todos con un solo uniforme).
 separadorAvenida(s,pt,f0,f1): reemplaza a su_separador (sin los postes grises ni las palmas al azar). Los postes van en los mismos puntos i%11===5, cada 33 m, donde ya estaba el choque. */
/* ===== postes ===== */
const AV_LUZ={L:[],k:new Set(),m:null,n:0,u:{t:{value:0}}};
/* geometria que brilla: tubo translucido + nucleo + lentes led. uv.x = tipo (0 tubo, 1 nucleo, 2 led), uv.y = altura 0..1 */
function av_geoLuz(){const P=[],U=[],I=[],caja=(x,y,z,w,h,d,k)=>{const b=P.length/3,a=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];for(const q of a){P.push(x+q[0]*w/2,y+q[1]*h/2,z+q[2]*d/2);U.push(k,.5)}for(const f of[[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]])I.push(b+f[0],b+f[1],b+f[2],b+f[0],b+f[2],b+f[3])};
 const tubo=(r0,r1,y0,y1,n,k,m=1)=>{const b=P.length/3;for(let j=0;j<=m;j++)for(let i=0;i<n;i++){const a=i/n*6.2832,v=j/m,r=r0+(r1-r0)*v;P.push(Math.cos(a)*r,y0+(y1-y0)*v,Math.sin(a)*r);U.push(k,v)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const q=(i+1)%n,a=b+j*n+i,c=b+j*n+q;I.push(a,a+n,c,c,a+n,c+n)}};
 tubo(.07,.06,.62,5.1,5,1);tubo(.2,.155,.6,5.12,BAJO?6:10,0,1);for(const e of[-1,1])caja(e*2.05,7.13,0,.62,.03,.2,2);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return g}
function av_mallaLuz(){const n=AV_LUZ.L.length,m=new T.InstancedMesh(av_geoLuz(),AV_LUZ.mat||(AV_LUZ.mat=av_matLuz()),n),f=new Float32Array(n);AV_LUZ.L.forEach((q,i)=>{O.position.set(q[0],q[1],q[2]);O.rotation.set(0,q[3],0);O.scale.set(1,1,1);O.updateMatrix();m.setMatrixAt(i,O.matrix);f[i]=q[4]});m.geometry.setAttribute('fase',new T.InstancedBufferAttribute(f,1));m.frustumCulled=false;m.castShadow=m.receiveShadow=false;m.matrixAutoUpdate=false;m.name='postesAvenida';m.renderOrder=8;return m}
function av_matLuz(){const M=new T.MeshBasicMaterial({color:0xffffff,transparent:true});M.onBeforeCompile=s=>{s.uniforms.tL=AV_LUZ.u.t;
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float fase;varying float vF;varying vec2 vL;').replace('#include <begin_vertex>','#include <begin_vertex>\nvF=fase;vL=vec2(position.y>5.5?2.:(length(position.xz)<.1?1.:0.),clamp((position.y-.6)/4.5,0.,1.));');
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 uniform float tL;varying float vF;varying vec2 vL;
 vec3 tono(float k){k=mod(k,5.);vec3 a=vec3(1.,.10,.12),b=vec3(1.,.80,.08),c=vec3(.08,.95,.35),d=vec3(.10,.42,1.),e=vec3(.72,.16,1.);float f=smoothstep(.55,1.,fract(k));return k<1.?mix(a,b,f):k<2.?mix(b,c,f):k<3.?mix(c,d,f):k<4.?mix(d,e,f):mix(e,a,f);}`)
 .replace('#include <color_fragment>',`vec3 kL=tono(vF+tL*.16);float ond=.5+.5*sin(vL.y*7.-tL*1.7+vF*2.);
 if(vL.x>1.5){diffuseColor.rgb=vec3(1.,.985,.93);}
 else if(vL.x>.5){diffuseColor.rgb=mix(kL,vec3(1.),.55+.25*ond);}
 else{diffuseColor.rgb=mix(kL,vec3(1.),.10+.22*ond)*(.86+.24*ond);diffuseColor.a=.80;}`)};return M}
function av_solido(x,z,g){const y=alt(x,z)+.2,F=pu_F(x,z,g,y),A='#d9dcda',B='#aab0b0',N='#23282c',p=(c,a,h,b,w,l,d,r=0,rx=0)=>F.p(UNO,c,a,h,b,w,l,d,r,rx,LISO);
 F.p(UNO,'#b9b4a8',0,.08,0,.72,.34,.72,0,0,CONC);p(B,0,.3,0,.46,.16,.46);F.p(TUBO,A,0,.5,0,.44,.3,.44,0,0,LISO);for(const e of[-1,1])for(const d of[-1,1])p('#6f7577',e*.17,.4,d*.17,.05,.07,.05);
 /* aros y remate: el tubo translucido va entre ellos */for(const[h,r]of[[2.1,.4],[3.6,.37],[5.12,.36]])F.p(TUBO,A,0,h,0,r,.07,r,0,0,LISO);F.p(TUBO,A,0,6.35,0,.17,2.5,.17,0,0,LISO);
 /* brazos y luminarias, uno para cada calzada */for(const e of[-1,1]){const G=cr_sub(F,0,0,0);G.p(UNO,A,e*.55,6.98,0,1.12,.08,.08,0,0,LISO);G.p(UNO,A,e*1.45,7.16,0,.8,.07,.07,0,0,LISO);p(A,e*1.03,7.07,0,.1,.24,.08);p('#e6e8e6',e*2.05,7.2,0,.86,.11,.3);p(B,e*1.78,7.27,0,.24,.06,.24)}
 /* caja de bateria y doble panel solar inclinado al sur */p('#eceeec',0,7.42,0,.36,.44,.3);p(B,0,7.86,0,.09,.5,.09);const q=cr_sub(F,0,0,-g);q.p(UNO,B,0,8.1,0,1.9,.06,.08,0,0,LISO);for(const e of[-1,1]){q.p(UNO,'#d3d6d6',e*.62,8.16,0,1.16,.05,1.06,0,.26,LISO);q.p(UNO,'#16264a',e*.62,8.19,.006,1.08,.05,.98,0,.26,VIDR);if(!BAJO)for(const k of[-.27,0,.27])q.p(UNO,'#5b6f94',e*.62+k,8.217,.012,.018,.03,.98,0,.26,LISO)}}
function posteLuzAvenida(x,z,giro=0,i=0){av_solido(x,z,giro);const k=Math.round(x*4)+'_'+Math.round(z*4);if(!AV_LUZ.k.has(k)){AV_LUZ.k.add(k);AV_LUZ.L.push([x,alt(x,z)+.2,z,giro,(i*2)%5+(i%3)*.12])}}
function animaPostes(t){AV_LUZ.u.t.value=t;if(AV_LUZ.L.length!==AV_LUZ.n){if(AV_LUZ.m){S.remove(AV_LUZ.m);AV_LUZ.m.geometry.dispose()}AV_LUZ.n=AV_LUZ.L.length;S.add(AV_LUZ.m=av_mallaLuz())}}
const AV_POSTES=[];for(const s of SEG)if(s.n===su_AV)for(let i=5;i<Math.ceil(s.L/3);i+=11){const q=su_sep(s,i);if(q.ok)AV_POSTES.push([q.x,q.z,Math.atan2(s.ux,s.uz),AV_POSTES.length])}
for(const q of AV_POSTES)OBRAS2.push([q[0],q[1],3.4,()=>posteLuzAvenida(...q)]);
/* ===== separador: bordillo pintado de blanco, pasto y tierra, bolas de mirto y croto, arboles de tronco encalado, palmas ===== */
const AV_VE=['#4f7a34','#5d8a3c','#41682c'],AV_OS=['#446339','#547340','#3a5631'];
/* que hay sembrado segun el sitio (visto en las fotos): n = tramo norte, t = metros desde [751,41] */
function av_siembra(s,t){if(CALLES[s.ci][2][0][0]===925)return s.i===0?'flores':s.i<3?'palmitas':'ralo';let T0=0;for(const q of SEG){if(q===s)break;if(q.ci===s.ci)T0+=q.L}t+=T0;return t<130?'bolas':t<235?'encalados':t<480?'mixto':t<620?'palmitas':t<760?'mixto':t<835?'cocos':t<1010?'hilera':'mixto'}
function av_encalado(x,y,z,k,V){pon(TRONCO,'#efece2',x,y+.62*k,z,k*7,.34*k,1.3*k,.34*k,0,CONC);pon(TRONCO,'#7d6a52',x,y+1.75*k,z,k*7,.26*k,1.3*k,.26*k,.08,CORTEZA);for(const[a,b,d,R]of[[0,0,0,1.25],[.7,.35,-.5,.95],[-.65,.1,.55,.95]])su_lobo(x+a*k,y+(2.75+b)*k,z+d*k,R*k,.85*R*k,V,BAJO?3:6,x,y+2.2*k,z)}
function separadorAvenida(s,pt,f0,f1){const N=Math.ceil(s.L/3),R=Math.atan2(s.ux,s.uz);
 for(let i=Math.round(N*f0);i<Math.round(N*f1);i++){const c=su_sep(s,i);if(!c.ok)continue;const t0=s.L*i/N,L=s.L/N,m=pt(t0+L/2,0),y=m[1]-.045-s.ci*.0009,x=m[0],z=m[2],h=su_h(i*3+1,s.i+77),h2=su_h(i+9,s.i*5+3),k=av_siembra(s,t0),tie=h2<.3;
  for(const e of[-1,1])pon(UNO,h2>.86?'#cfcabd':'#efece3',x-s.uz*e*.82,y+.1,z+s.ux*e*.82,R,.17,.28,L,0,CONC);pon(UNO,tie?'#9a7a56':'#7f9446',x,y+.09,z,R,1.5,.24,L,0,tie?TIER:PAST);
  for(const e of[-1,1]){const q=su_sep(s,i+e);if(!q.ok)pon(UNO,'#efece3',x+s.ux*e*(L/2-.08),y+.1,z+s.uz*e*(L/2-.08),R,1.7,.28,.17,0,CONC)}
  if(!BAJO&&!tie)for(let j=0;j<2;j++)su_pasto(x+r2()-.5,y+.2,z+(r2()-.5)*L,.2+r2()*.25);
  if(i%11===5)continue;if(c.coco){su_coco(c.x,c.z,k==='palmitas'||k==='flores'?2.6+c.v:4+c.v*2);continue}
  const mata=(a,r,V)=>su_mata(x+s.ux*a,y+.2+r*.75,z+s.uz*a,r,V,BAJO?4:8),flor=()=>pick(['#7a4a28','#8a4428','#93382a','#66752e']);
  if(k==='flores'){if(h<.3)av_encalado(x,y,z,.95+h,AV_VE);else mata(0,.5+h*.3,h<.7?AV_VE[i%3]:flor())}
  else if(k==='palmitas'){if(i%5===2)su_coco(x,z,2.2+h*1.4);else if(h<.75){mata(-.6,.42+h*.2,i%2?flor():AV_VE[1]);if(h<.5)mata(.7,.4,AV_VE[2])}}
  else if(k==='ralo'){if(h<.22)av_encalado(x,y,z,.7,AV_VE);else if(h<.36)su_coco(x,z,1.6+h)}
  else if(k==='bolas'){if(h<.62){pon(TUBO,'#6a563f',x,y+.35,z,0,.07,.4,.07,0,CORTEZA);mata(0,.55+h*.25,AV_OS[i%3])}else if(h>.9)av_encalado(x,y,z,1.05,AV_VE)}
  else if(k==='encalados'){if(h<.5)av_encalado(x,y,z,1.05+h*.8,h<.25?AV_VE:AV_OS);else if(h<.75)mata(0,.5,AV_OS[1])}
  else if(k==='cocos'){if(i%3===1)su_coco(x,z,3.6+h*1.8);else if(h<.35)mata(0,.4,AV_VE[1])}
  else if(k==='hilera'){for(const a of[-.8,.8])mata(a,.46+h*.16,AV_OS[(i+(a>0))%3]);if(h>.93)av_encalado(x,y,z,1.2,AV_VE)}
  else if(h<.45)mata(0,.48+h*.3,AV_OS[i%3]);else if(h<.6)av_encalado(x,y,z,.95+h*.5,AV_VE);else if(h>.88)mata(.4,.45,flor())}}
su_separador=separadorAvenida;
/* ===== EL BLOQUE: plazoleta de comidas en contenedores, esquina de la Cra 13 (7.98534,-75.41294). Fotos de su ficha (2019-2023) y Street View jul 2019 =====
 marco: a hacia la derecha de quien mira desde la Cra 13 (o sea, hacia la esquina), b negativo hacia adentro. Se entra caminando por la gravilla o por el portico. */
const EB=(()=>{const s=SEG.find(q=>q.n===su_AV&&q.a[0]===953),k=37,D=s.w/2+ANDEN+.05,nx=-s.uz,nz=s.ux;return{x:s.a[0]+s.ux*k+nx*D,z:s.a[1]+s.uz*k+nz*D,r:Math.atan2(-nx,-nz)}})(),EB_Y=()=>alt(EB.x,EB.z)+.2;
const eb_F=()=>pu_F(EB.x,EB.z,EB.r,EB_Y()),eb_w=(a,b)=>{const s=Math.sin(EB.r),c=Math.cos(EB.r);return[EB.x+a*c+b*s,EB.z-a*s+b*c]};
RESERVA.push([eb_w(-25.3,.02),eb_w(25,.02),eb_w(25,-21.6),eb_w(-25.3,-21.6)]);LUGAR.bloque=eb_w(9,-6);
const EB_MA='#6b3a24',EB_NA='#a8542f',EB_VE=['#4f7a34','#5d8a3c','#41682c'];
const eb_c=(F,c,a,y,b,sx,sy,sz,ti=LISO,g=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,g,rx,ti);
/* piso por tramos */
function eb_piso(F,a0,a1,b0,b1,c,ti,y=.02,an=0){const n=Math.ceil((a1-a0)/6),m=Math.ceil((b1-b0)/6);if(ti===TABL)ANG=((((F.r+an)%Math.PI)+Math.PI)%Math.PI)/Math.PI*255;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const u=a0+(a1-a0)*i/n,v=a0+(a1-a0)*(i+1)/n,p=b0+(b1-b0)*j/m,q=b0+(b1-b0)*(j+1)/m;F.q(c,[u,y,q],[v,y,q],[v,y,p],[u,y,p],ti)}ANG=0}
function eb_cables(F,A,B,n,ban){const K=['#f0c22f','#e8e6de','#5fae4a','#e0752a','#3f8fc4'];let P=null;for(let i=0;i<=n;i++){const t=i/n,q=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t-4*t*(1-t)*.55,A[2]+(B[2]-A[2])*t];if(P){const dx=q[0]-P[0],dy=q[1]-P[1],dz=q[2]-P[2],l=Math.hypot(dx,dy,dz),g=Math.atan2(dx,dz);F.p(UNO,'#2b2a28',(q[0]+P[0])/2,(q[1]+P[1])/2,(q[2]+P[2])/2,.022,.022,l,g,-Math.asin(dy/l),LISO);F.p(BOL12,'#fff2bd',q[0],q[1]-.09,q[2],.06,.08,.06,0,0,LISO);
   if(ban){const x=(P[0]+q[0])/2,y=(P[1]+q[1])/2-.02,z=(P[2]+q[2])/2,u=dx/l*.13,w=dz/l*.13,c=K[i%5];F.t(c,[x-u,y,z-w],[x+u,y,z+w],[x,y-.3,z],LISO);F.t(c,[x+u,y,z+w],[x-u,y,z-w],[x,y-.3,z],LISO)}}P=q}}
/* contenedor de 6 x 2,45 con ventanal de servicio. a = centro, b = cara del frente */
function eb_cont(F,a,b,o,g=0){const G=cr_sub(F,a,b,g),W=o.w||5.95,D=2.45,H=2.65,c=o.c,c2=o.c2||c,x0=o.x0===undefined?-1.9:o.x0,x1=o.x1===undefined?1.7:o.x1,y0=1.08,y1=2.2,Y=.16;
 for(const e of[-1,1])for(const d of[-.3,-D+.3])eb_c(G,'#9a958a',e*(W/2-.4),.08,d,.7,.2,.5,CONC);
 const pa=(A,B,p,q,z)=>G.q(c,[A,Y+p,z],[B,Y+p,z],[B,Y+q,z],[A,Y+q,z],ZINC);pa(-W/2,W/2,0,y0,0);pa(-W/2,W/2,y1,H,0);pa(-W/2,x0,y0,y1,0);pa(x1,W/2,y0,y1,0);
 G.q(c2,[W/2,Y,0],[W/2,Y,-D],[W/2,Y+H,-D],[W/2,Y+H,0],ZINC);G.q(c2,[-W/2,Y,-D],[-W/2,Y,0],[-W/2,Y+H,0],[-W/2,Y+H,-D],ZINC);G.q(c,[W/2,Y,-D],[-W/2,Y,-D],[-W/2,Y+H,-D],[W/2,Y+H,-D],ZINC);G.q('#b9bcb8',[-W/2,Y+H,0],[W/2,Y+H,0],[W/2,Y+H,-D],[-W/2,Y+H,-D],ZINC);
 /* bastidor */const m=cr_osc(c2,.22);for(const e of[-1,1]){for(const d of[.01,-D-.01])eb_c(G,m,e*(W/2-.07),Y+H/2,d,.16,H,.12);for(const h of[.07,H-.07])eb_c(G,m,e*W/2,Y+h,-D/2,.07,.15,D)}for(const d of[.02,-D-.02])for(const h of[.07,H-.07])eb_c(G,m,0,Y+h,d,W,.15,.08);
 if(o.dos)for(const k of[-W/2+.5,-W/2+.95,W/2-.5,W/2-.95])eb_c(G,o.dos,k,Y+H/2,.03,.05,H-.3,.03);
 /* adentro: fondo claro, repisas con botellas, bombillos */const f=o.f||'#e9e4d6';G.q(f,[x0-.4,Y+y0-.9,-1.9],[x1+.4,Y+y0-.9,-1.9],[x1+.4,Y+y1+.2,-1.9],[x0-.4,Y+y1+.2,-1.9],LISO);G.q(cr_osc(f,.2),[x0,Y+y1,-1.9],[x1,Y+y1,-1.9],[x1,Y+y1,-.02],[x0,Y+y1,-.02],LISO);for(const[X,s]of[[x0,1],[x1,-1]])s<0?G.q(cr_osc(f,.12),[X,Y+.2,-1.9],[X,Y+.2,-.02],[X,Y+y1,-.02],[X,Y+y1,-1.9],LISO):G.q(cr_osc(f,.12),[X,Y+.2,-.02],[X,Y+.2,-1.9],[X,Y+y1,-1.9],[X,Y+y1,-.02],LISO);
 const BO=['#3f7a3a','#8a4a24','#c9a23a','#e4e0d2','#7a2a30','#2f5f8a'];for(const h of[1.42,1.78]){eb_c(G,'#6a4526',(x0+x1)/2,Y+h,-1.8,x1-x0-.3,.04,.2,MADE);for(let i=0,n=BAJO?6:11;i<n;i++)eb_c(G,pic2(BO),x0+.3+i*(x1-x0-.6)/(n-1),Y+h+.13,-1.8,.075,.2+r2()*.07,.075)}
 for(let i=0;i<3;i++){const X=x0+(i+.5)*(x1-x0)/3;eb_c(G,'#2b2a28',X,Y+y1-.1,-.8,.015,.24,.015);G.p(BOL12,'#fff2bd',X,Y+y1-.27,-.8,.075,.09,.075,0,0,LISO)}
 /* barra */eb_c(G,o.barra||'#7a5230',(x0+x1)/2,Y+y0+.02,.1,x1-x0+.3,.06,.44,MADE);eb_c(G,'#c9ccca',x0+.5,Y+y0+.17,-.2,.34,.26,.3);eb_c(G,'#23282b',x1-.5,Y+y0+.16,-.15,.32,.24,.05);
 if(o.tabla){for(let i=0;i<7;i++)eb_c(G,i&1?'#4a3324':'#56402e',(x0+x1)/2,Y+.1+i*.14,.05,x1-x0+.5,.125,.06,MADE)}
 /* tapa levantada con bombillos en el filo */const t=o.tapa||c,L=1.25,an=.2;for(const[k,s]of[[0,1],[-.035,-1]]){const A=[x0-.05,Y+y1+.03+k,.02],B=[x1+.05,Y+y1+.03+k,.02],C_=[x1+.05,Y+y1+.03+k+Math.sin(an)*L,L],E=[x0-.05,Y+y1+.03+k+Math.sin(an)*L,L];s>0?G.q(t,E,C_,B,A,ZINC):G.q(cr_cla(t,.35),A,B,C_,E,ZINC)}for(const X of[x0+.05,x1-.05]){const y=Y+y1+.25;G.p(UNO,'#8d9296',X,(Y+1.6+y)/2,L/2-.02,.03,1.25,.03,0,.95,LISO)}for(let i=0;i<7;i++)G.p(BOL12,'#fff2bd',x0+.1+i*(x1-x0-.2)/6,Y+y1+Math.sin(an)*L-.08,L-.02,.055,.07,.055,0,0,LISO);
 if(o.t)o.t.forEach(([t,w,h,f,l,A,y,z=.06])=>G.l(t,w,h,f,l,A,y,z));
 /* estibas de madera al frente */for(const e of[-1,1]){for(let i=0;i<5;i++)eb_c(G,i&1?'#a59a88':'#b5aa96',e*.95-.1,.15,.62+i*.2,1.7,.03,.17,MADE);for(const d of[-.7,0,.7])eb_c(G,'#8a7f6e',e*.95-.1+d,.08,1.02,.1,.1,.98,MADE)}
 G.ch(0,-D/2,W,D);SOMBRAS.push([...F.w(a,b-1.2),2.2])}
function eb_mesa(F,a,b,g,tipo){const G=cr_sub(F,a,b,g);
 if(tipo==='carrete'){G.p(TUBO,'#8a5a36',0,.72,0,1.25,.07,1.25,0,0,MADE);G.p(TUBO,'#6f4528',0,.38,0,.5,.62,.5,0,0,MADE);G.p(TUBO,'#7d5030',0,.06,0,.95,.07,.95,0,0,MADE);for(let i=0;i<3;i++){const u=i*2.094+.4;pu_silla(G,Math.sin(u)*.95,Math.cos(u)*.95,u+Math.PI,'#23211f',.02)}F.ch(a,b,1,1);return}
 if(tipo==='palo'){for(let i=0;i<5;i++)eb_c(G,i&1?'#8a5c34':'#7a4f2c',0,.74,-.36+i*.18,1.3,.04,.165,MADE);for(const e of[-1,1]){eb_c(G,'#6a4326',e*.5,.37,0,.07,.8,.07,MADE,0,.55);eb_c(G,'#6a4326',e*.5,.37,0,.07,.8,.07,MADE,0,-.55)}for(const e of[-1,1])for(const d of[-.32,.32]){const z=e*.75;eb_c(G,'#a8713c',d,.45,z,.42,.04,.4,MADE);for(let k=0;k<3;k++)eb_c(G,'#a8713c',d,.62+k*.13,z+e*.2,.42,.07,.03,MADE);for(const q of[-1,1])eb_c(G,'#8a5a2f',d+q*.19,.48,z+e*.12,.035,.96,.035,MADE,0,-e*.14)}F.ch(a,b,1.2,.9);return}
 /* mesa de cuadros y silla negra tejida */eb_c(G,'#2b2a28',0,.37,0,.09,.72,.09);eb_c(G,'#2b2a28',0,.03,0,.55,.04,.55);eb_c(G,'#efece4',0,.75,0,.86,.045,.86);if(!BAJO)for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)&1)eb_c(G,'#23211f',-.32+i*.213,.776,-.32+j*.213,.2,.006,.2);for(const[u,v,q]of[[0,.78,Math.PI],[0,-.78,0],[.78,0,-Math.PI/2],[-.78,0,Math.PI/2]])if(r2()<.86)pu_silla(G,u,v,q,'#2b2623',.02);F.ch(a,b,.9,.9)}
function eb_mata(F,a,b,k,c){F.p(TUBO,c||'#a8502f',a,.24*k,b,.5*k,.5*k,.5*k,0,0,LADR);const q=F.w(a,b);for(let i=0;i<(BAJO?4:7);i++)su_penca(q[0],F.y0+.5*k,q[1],i*.9+r2()*.4,.95*k,.3*k,1-(i%3)*.3,.9+r2()*.5,pic2(['#4f7a34','#5d8a3c','#6a9a44']))}
/* suelo de gravilla, senderos y parqueadero */
function eb_suelo(){const F=eb_F();
 F.p(UNO,'#a39c8e',0,-.21,-10.8,50.2,.44,21.5,0,0,CONC);eb_piso(F,-25,25,-21.5,-.05,'#8f8571',TIER,.02);
 /* parqueadero: gravilla gris oscuro hacia la esquina */eb_piso(F,13,24.9,-12.6,-.1,'#77736a',ASFA,.03);
 /* gravilla clara regada */if(!BAJO)for(let i=0;i<170;i++){const a=-24+r2()*37,b=-21+r2()*20;if(a>-15.6&&a<6.6&&b>-14.4&&b<-2.8)continue;eb_c(F,pic2(['#b5a98f','#a3967c','#c4b99f','#8f836b']),a,.045,b,.14+r2()*.2,.03,.12+r2()*.16,LISO,r2()*3)}
 /* sendero de losas frente a los contenedores */for(let i=0;i<27;i++)eb_c(F,i&1?'#aaa598':'#b5b0a2',-16.6+i*.98,.05,-14.95,.62,.05,1.15,CONC);for(let i=0;i<8;i++)eb_c(F,'#aaa598',9.6,.05,-13.4+i*1.65,1.15,.05,.62,CONC);
 /* anden de losas de concreto al frente */for(let i=0;i<20;i++)eb_c(F,i&1?'#bdb8ab':'#b1ac9f',-23.8+i*2.5,.03,-.5,2.42,.05,.9,CONC);
 const y=EB_Y()+.03,c=eb_w(0,-10.8);PISOS.push({x:c[0],z:c[1],w:25,d:10.7,s:Math.sin(EB.r),c:Math.cos(EB.r),y})}
/* terraza cubierta: piso de adoquin de colores, columnas vinotinto, techo plano blanco por debajo */
function eb_terraza(){const F=eb_F(),a0=-15.4,a1=6.4,b0=-14.1,b1=-3,H=3.35;
 eb_piso(F,a0,a1,b0,b1,'#777b73',TABL,.055,.785);for(let i=0;i<(BAJO?40:110);i++){const a=a0+.4+r2()*(a1-a0-.8),b=b0+.4+r2()*(b1-b0-.8);F.p(UNO,pic2(['#d0a94a','#a8504a','#6f7a80','#c9b06a']),a,.058,b,.42,.012,.2,r2()<.5?.785:-.785,0,CONC)}for(const b of[b0,b1])eb_c(F,'#9a5a3c',(a0+a1)/2,.06,b,a1-a0,.1,.14,LADR);
 for(const a of[-15,-9.8,-4.6,.6,5.9])for(const b of[-13.7,-3.4]){eb_c(F,EB_MA,a,H/2,b,.3,H,.3,MADE);eb_c(F,'#4a2618',a,.18,b,.38,.36,.38,CONC);F.ch(a,b,.34,.34)}
 /* techo */eb_c(F,'#5a3020',(a0+a1)/2,H+.16,b1+.5,a1-a0+1.4,.34,.12,MADE);eb_c(F,'#5a3020',(a0+a1)/2,H+.16,b0-.5,a1-a0+1.4,.34,.12,MADE);for(const a of[a0-.6,a1+.6])eb_c(F,'#5a3020',a,H+.16,(b0+b1)/2,.12,.34,b1-b0+1,MADE);
 F.q('#efece4',[a0-.6,H,b0-.5],[a1+.6,H,b0-.5],[a1+.6,H,b1+.5],[a0-.6,H,b1+.5],LISO,[.8,.8,.95,.95]);F.q('#8d9296',[a0-.6,H+.34,b1+.5],[a1+.6,H+.34,b1+.5],[a1+.6,H+.34,b0-.5],[a0-.6,H+.34,b0-.5],ZINC);
 for(let i=0;i<5;i++)for(const b of[-6,-11])F.p(TUBO,'#fffbe6',-13+i*4.4,H-.02,b,.34,.04,.34,0,0,LISO);
 /* ventiladores y televisor */for(const a of[-10.8,-1]){eb_c(F,'#3a3532',a,H-.3,-8.5,.05,.6,.05);for(let i=0;i<4;i++)eb_c(F,'#5a3a26',a+Math.sin(i*1.571)*.5,H-.58,-8.5+Math.cos(i*1.571)*.5,.16,.02,.8,MADE,i*1.571)}{const G=cr_sub(F,-15,-8.6,Math.PI/2);eb_c(G,'#17191b',0,2.35,.22,1.5,.86,.08);G.q('#4f9ac4',[-.68,1.97,.265],[.68,1.97,.265],[.68,2.73,.265],[-.68,2.73,.265],VIDR)}
 /* enredadera en el filo de atras */for(let i=0;i<(BAJO?6:12);i++){const q=F.w(a0+.6+i*1.9,b1+.45);su_lobo(q[0],F.y0+H+.12,q[1],.5+r2()*.25,.3,i%3?EB_VE:['#8a9a3f','#a5ae4a','#75853a'],BAJO?2:4)}
 SOMBRAS.push([...F.w(-10,-8.5),6],[...F.w(-4,-8.5),6],[...F.w(2,-8.5),6]);
 for(const a of[-13,-9.4,-5.8,-2.2,1.4,4.2])for(const b of[-5.4,-8.7,-11.9])if(!(a>3&&b<-11))eb_mesa(F,a+(r2()-.5)*.3,b+(r2()-.5)*.3,r2()*.25,'cuadros');
 for(const[a,b]of[[-7.2,-13.1],[3.3,-13.1],[-12.4,-3.6]])eb_mata(F,a,b,1)}
/* portico naranja con el nombre, mirando a la esquina */
function eb_portico(){const F=eb_F(),G=cr_sub(F,8.1,-8.4,Math.PI/2);for(const e of[-1,1]){eb_c(G,EB_NA,e*3.4,1.75,0,.34,3.5,.34,MADE);F.ch(8.1,-8.4-e*3.4,.4,.4);if(!BAJO)for(let i=0;i<9;i++)G.p(BOL12,'#fff2bd',e*3.4+(i&1?.19:-.19),.3+i*.36,.19,.045,.055,.045,0,0,LISO)}
 eb_c(G,EB_NA,0,3.85,0,7.2,.95,.18,TABL);eb_c(G,'#7a3a20',0,4.36,0,7.4,.09,.26);eb_c(G,'#7a3a20',0,3.35,0,7.4,.09,.26);G.l('EL BLOQUE',4.6,.74,EB_NA,'#2b1a12',0,3.86,.11);G.l('EL BLOQUE',4.6,.74,EB_NA,'#2b1a12',0,3.86,-.11,Math.PI);
 for(let i=0;i<9;i++)G.p(BOL12,'#fff2bd',-3.2+i*.8,3.24,.14,.055,.07,.055,0,0,LISO);
 /* barra de cajas a la entrada */for(let i=0;i<5;i++)eb_c(F,i&1?'#c9a06a':'#b58a56',9.2,.12+i*.21,-3.4,1.5,.17,.5,MADE);eb_c(F,'#a87c48',9.2,1.12,-3.4,1.7,.05,.66,MADE);F.ch(9.2,-3.4,1.5,.5);
 for(const[a,b]of[[7.6,-3.9],[7.6,-12.9]])eb_mata(F,a,b,1.25)}
/* los contenedores: fila al fondo y Trattoria de costado */
function eb_filaA(){const F=eb_F(),b=-16.35;
 eb_cont(F,7.9,b,{c:'#7a4a7f',c2:'#3fae9a',f:'#f6e6c4',barra:'#e4e0d2',x0:-2.2,x1:1.9});for(let i=0;i<4;i++)F.ma(5.2+i*.1,1+i*.5,b+.12,.24,EB_VE[i%3],3);
 eb_cont(F,1.7,b,{c:'#5f3a28',tabla:1,x0:-1.35,x1:2,t:[['La Latica',3.3,.72,'#a8672c','#23160d',.2,3.28,.06],['¡NEW! · MALTEADAS',1.05,.34,'#22262a','#efece4',-2.15,2.08,.07],['SODAS',1.05,.3,'#22262a','#efece4',-2.15,1.75,.07],['Bienvenidos',1.05,.3,'#22262a','#efece4',-2.15,1.45,.07]]});eb_c(F,'#c9842f',-.45,1.76,b+.02,1.24,1.2,.05,MADE);eb_c(F,'#22262a',-.45,1.76,b+.045,1.1,1.06,.02);eb_mata(F,-1.6,b+.9,.9,'#a8602f')}
function eb_filaB(){const F=eb_F(),b=-16.35;
 eb_cont(F,-4.5,b,{c:'#efeee6',f:'#dfeee6',barra:'#f3f2ec',x0:-1.6,x1:1.4,t:[['VITA',1.1,.46,'#efeee6','#c22f2a',-.1,.72,.06]]});for(const e of[-1.95,1.8])for(let i=0;i<4;i++)F.ma(-4.5+e,2.35-i*.33,b+.22,.32-i*.03,EB_VE[i%3],BAJO?3:5);F.p(TUBO,'#5fae4a',-4.5-.1,1.15,b+.05,.26,.03,.26,0,Math.PI/2,LISO);
 eb_cont(F,-10.7,b,{c:'#efcf1f',c2:'#1f2c6a',f:'#f6e27a',barra:'#5a3a24',tapa:'#efcf1f',x0:-1.7,x1:1.7,t:[['Central Burger',3.6,.62,'#1f2c6a','#efe24a',0,3.2,.05]]});for(let i=0;i<5;i++)eb_c(F,'#5a3a24',-8.35,.45+i*.2,b+.06,.9,.13,.05,MADE)}
function eb_tratt(){const F=eb_F(),G=cr_sub(F,-21.4,-9.2,Math.PI/2);/* cara larga hacia la plaza */eb_cont(F,-21.4,-9.2,{w:8.6,c:'#a81c22',f:'#e8c9a0',barra:'#3a2a20',tabla:0,x0:.9,x1:3.6,t:[['TRATTORIA',3.6,.56,'#a81c22','#f6efe6',-1.9,.92,.07]]},Math.PI/2);for(let i=0;i<9;i++)G.p(BOL12,'#ffd9c9',-3.9+i*.5,1.62,.09,.04,.04,.04,0,0,LISO);eb_c(G,'#f6d9c9',-1.9,1.68,.05,4.1,.03,.03);
 for(const[a,b,g]of[[-17.6,-6.4,.2],[-17.6,-9.4,-.1],[-17.7,-12.3,.1]])eb_mesa(F,a,b,g,'cuadros');
 /* sala de carnes: pared verde con aviso de neon */const K=cr_sub(F,-20.5,-3.2,0);eb_c(K,'#8d8a84',0,1.35,-.3,7,2.7,.18,PANE);F.ch(-20.5,-3.5,7,.24);for(let i=0;i<(BAJO?8:18);i++)K.ma(-3.1+i%9*.77,1.3+(i>8?.7:0)+r2()*.2,-.12,.42,EB_VE[i%3],3);K.l('Hablamos el lenguaje',2.9,.3,'#3a1420','#ff5a7a',0,1.95,.24);K.l('de la buena carne',2.9,.3,'#3a1420','#ff5a7a',0,1.63,.24);K.l('Hablamos el lenguaje de la buena carne',5.4,.4,'#3a1420','#ff5a7a',0,2.2,-.41,Math.PI)}
/* gravilla de adelante: mesas de palo, carretes, sombrillas, luces y banderines */
function eb_patio(){const F=eb_F();for(const[a,b,g]of[[10.9,-5.6,.3],[11.4,-9.3,-.2],[11.2,-12.6,.15]])eb_mesa(F,a,b,g,'palo');for(const[a,b,g]of[[12.7,-2.4,0],[13.6,-15.4,.5],[17.3,-15.8,.2]])eb_mesa(F,a,b,g,'carrete');
 /* sombrillas crema */for(const[a,b]of[[11.4,-9.3],[13.6,-15.4]]){F.p(TUBO,'#c9b48a',a,1.35,b,.06,2.7,.06,0,0,MADE);for(let i=0;i<8;i++){const u=i*.7854,v=u+.7854,P=q=>[a+Math.sin(q)*1.5,2.25,b+Math.cos(q)*1.5];F.t(i&1?'#efe6cc':'#e4d9ba',[a,2.8,b],P(u),P(v),LISO);F.t('#cfc4a4',[a,2.78,b],P(v),P(u),LISO)}}
 /* postes blancos de las guirnaldas */const P1=[13.2,4.6,-1.2],P2=[21.5,4.6,-13.6],P3=[-24,4.2,-1.2];for(const p of[P1,P2,P3]){F.p(TUBO,'#c9d3d6',p[0],2.3,p[2],.12,4.6,.12,0,0,LISO);F.ch(p[0],p[2],.2,.2)}
 const n=BAJO?8:14;eb_cables(F,P1,[8.1,4.3,-5],n,1);eb_cables(F,P1,[8.1,4.3,-8.4],n,1);eb_cables(F,P1,[8.1,4.3,-11.8],n,1);eb_cables(F,P2,[8.1,4.3,-11.8],n+3,1);eb_cables(F,P2,P1,n+2,0);eb_cables(F,[10.7,2.9,-16.2],[-13.6,2.9,-16.2],BAJO?12:26,1);eb_cables(F,P3,[-15.9,3.6,-2.6],n,0);
 /* arbol copudo y su jardin, borde de la acera */const t=F.w(18.6,-17.4);su_arbol(t[0],t[1],1.05,EB_VE,1);choca(t[0],t[1],.8,.8);for(let i=0;i<9;i++){const u=i*.7;F.ma(18.6+Math.sin(u)*1.7,.35,-17.4+Math.cos(u)*1.4,.45,i%3?EB_VE[i%3]:'#c9402f',4)}
 for(let i=0;i<8;i++){const a=-22.5+i*2.6;eb_c(F,'#a9a294',a,.18,-1.7,2.4,.34,.55,CONC);F.ma(a-.6,.62,-1.7,.42,EB_VE[i%3],BAJO?3:5);F.ma(a+.6,.58,-1.7,.38,i%2?'#b5532f':EB_VE[1],BAJO?3:5)}F.ch(-13.4,-1.7,20.8,.6);
 /* bolardos naranja de la entrada del parqueadero */for(const a of[14.6,24.2]){F.p(TUBO,'#e0642a',a,.45,-1,.12,.9,.12,0,0,LISO);F.ch(a,-1,.2,.2)}
 eb_c(F,'#c9c6bb',4.4,.18,-21.3,41,.4,.2,CONC);eb_c(F,'#b9b2a0',0,1.2,-21.45,50,2.3,.16,LADR);F.ch(0,-21.45,50,.2)}
for(const[a,b,r,f]of[[0,-10.8,27,eb_suelo],[-4.5,-8.5,14,eb_terraza],[8.4,-8,6,eb_portico],[4.8,-17,8,eb_filaA],[-7.6,-17,8,eb_filaB],[-20.5,-8.5,8,eb_tratt],[4,-9,26,eb_patio]])OBRAS2.push([...eb_w(a,b),r,f]);
/* ===== canal de aguas lluvias con baranda amarilla (a los dos lados de la avenida) ===== */
function av_canal(o){const s=cr_sitio(o),F=pu_F(s.x,s.z,s.r),W=o.w,D=26,y=(a,b)=>{const q=F.w(a,b);return alt(...q)-F.y0};for(let i=0;i<6;i++){const b=-.4-i*D/6,c=b-D/6,q=(a0,a1,h0,h1,k,ti)=>F.q(k,[a0,y(a0,b)+h0,b],[a1,y(a1,b)+h1,b],[a1,y(a1,c)+h1,c],[a0,y(a0,c)+h0,c],ti);q(-W/2+.2,-W/2+1.6,.3,.09,'#b5b0a2',CONC);q(-W/2+1.6,W/2-1.6,.09,.09,'#4a5a44',VIDR);q(W/2-1.6,W/2-.2,.09,.3,'#b5b0a2',CONC);if(!BAJO)for(const e of[-1,1])F.pa(e*(W/2-.1),y(0,b)+.2,b-1,.6,'#5d7a35')}
 const c='#e0b428';for(const h of[.55,1])eb_c(F,c,0,h,-.12,W,.07,.07);for(let i=0;i<=5;i++)eb_c(F,c,-W/2+.05+i*(W-.1)/5,.5,-.12,.08,1.04,.08);F.ch(0,-.12,W,.16);for(const e of[-1,1]){const q=F.w(e*(W/2+.6),-9);su_lobo(q[0],alt(...q)+1,q[1],1.3,1.1,AV_VE,BAJO?3:6)}}
for(const o of CASAS)if(o.n&&o.n.startsWith('canal de aguas lluvias')){const s=cr_sitio(o);OBRAS2.push([s.x,s.z,14,()=>av_canal(o)])}
/* paradero de bus del tramo norte */
for(const o of CASAS)if(o.n&&o.n.startsWith('lote de césped con el paradero')){const s=cr_sitio(o);OBRAS2.push([s.x,s.z,3,()=>{const F=pu_F(s.x,s.z,s.r);F.p(TUBO,'#c9cccc',0,1.2,-.7,.07,2.4,.07,0,0,LISO);eb_c(F,'#1f6fc0',0,2.3,-.68,.72,.86,.04);eb_c(F,'#f1f1ee',0,2.42,-.655,.52,.4,.01);eb_c(F,'#23282b',0,2.42,-.65,.4,.17,.01);F.l('PARADERO',.66,.16,'#1f6fc0','#ffffff',0,2.0,-.655);F.ch(0,-.7,.16,.16)}])}
/* las tres primeras del costado este caen dentro de la franja verde que aparta 24-entrada.js: se construyen aqui de todas formas */
for(let i=CASAS.length-1;i>=0;i--){const o=CASAS[i];if(o.c===su_AV+'#2'&&o.l===-1&&o.t<50){CASAS.splice(i,1);const s=cr_sitio(o);OBRAS2.push([s.x,s.z,o.w/2+8,()=>{casaReal(o);cr_choques(o)}])}}
