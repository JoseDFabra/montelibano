/* ---- acera noroccidental de la Carrera 4: Construcciones, Agrario/Paris, D1, Los Coches, Machetico, Bogota, Ermita, casa verde; y Tu Optica. Prefijo h4_ ----
 marcos locales: a = metros hacia el noreste (derecha mirando la fachada), b = hacia la calle, b=0 en la pared */
const h4_EJE={p:[-40.9,-23,.7401,-.6725],n:[5,-64.7,.7265,-.6871],o:[-40.9,-23,.7164,-.6977]};/* origen y direccion de cada tramo */
const h4_M=(k,t,b)=>{const[x,z,u,v]=h4_EJE[k];return[x+u*t-v*(b-5.2),z+v*t+u*(b-5.2)]};
const h4_lote=(k,a,c,d)=>[h4_M(k,a,.05),h4_M(k,c,.05),h4_M(k,c,-d),h4_M(k,a,-d)];
RESERVA.push(h4_lote('p',5.2,63,14.5),h4_lote('n',0,35,24),h4_lote('o',-15.2,-5.2,11));
const h4_F=(k,t,b=0)=>{const[x,z]=h4_M(k,t,b),e=h4_EJE[k];return pu_F(x,z,Math.atan2(-e[3],e[2]),alt(x,z)+HAND)};
const h4_sub=(F,a,b,r)=>{const[x,z]=F.w(a,b);return pu_F(x,z,F.r+r,F.y0)};
let h4_T=PANE;/* acabado por defecto: PANE pañete viejo, LISO recien pintado */
const h4_b=(F,c,a,y,b,w,h,d,ti=h4_T)=>F.p(UNO,c,a,y+h/2,b,w,h,d,0,0,ti);
/* cara frontal, piso (mira arriba) y cielo raso (mira abajo) */
const h4_c=(F,c,a0,a1,y0,y1,z,ti=h4_T,o)=>F.q(c,[a0,y0,z],[a1,y0,z],[a1,y1,z],[a0,y1,z],ti,o);
const h4_piso=(F,c,a0,a1,b0,b1,y,ti=CONC)=>F.q(c,[a0,y,b1],[a1,y,b1],[a1,y,b0],[a0,y,b0],ti);
const h4_cielo=(F,c,a0,a1,b0,b1,y,ti=h4_T)=>F.q(c,[a0,y,b0],[a1,y,b0],[a1,y,b1],[a0,y,b1],ti,[.5,.5,.8,.8]);
/* barra delgada entre dos puntos */
function h4_barra(F,c,A,B,g,ti=LISO){const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],l=Math.hypot(...d)||1,x=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];for(let i=0;i<3;i++)d[i]/=l;let s=Math.abs(d[1])>.95?[1,0,0]:x(d,[0,1,0]);const m=Math.hypot(...s);s=s.map(v=>v/m);const u=x(s,d),P=(p,i,j)=>[0,1,2].map(k=>p[k]+(s[k]*i+u[k]*j)*g/2),K=[[1,-1],[1,1],[-1,1],[-1,-1]];
 for(let i=0;i<4;i++){const p=K[i],q=K[(i+1)%4];F.q(c,P(A,...p),P(B,...p),P(B,...q),P(A,...q),ti)}}
/* ovalo plano que mira al frente (3 cuadros) */
const h4_ov=(F,c,a,y,z,ra,rb=ra)=>{const p=i=>[a+Math.cos(i*Math.PI/4+.39)*ra,y+Math.sin(i*Math.PI/4+.39)*rb,z];F.q(c,p(0),p(1),p(2),p(3),LISO);F.q(c,p(0),p(3),p(4),p(7),LISO);F.q(c,p(7),p(4),p(5),p(6),LISO)};
const h4_roseton=(F,a,y,z,r)=>{h4_ov(F,'#f3f1ea',a,y,z,r);h4_ov(F,'#8f978f',a,y,z+.02,r*.8);for(let i=0;i<8;i++)h4_ov(F,'#f3f1ea',a+Math.cos(i*.785)*r*.55,y+Math.sin(i*.785)*r*.55,z+.035,r*.19);h4_ov(F,'#f3f1ea',a,y,z+.035,r*.24)};
/* pared con huecos de verdad. hueco: [a0,a1,y0,y1,fondo,clase,color]  clase: v vidrio, e estanteria, c cortina, m madera, r reja, n negro */
function h4_muro(F,c,a0,a1,y0,y1,z,H,ti=h4_T,cj=c){const X=[...new Set([a0,a1,...H.flatMap(h=>[h[0],h[1]])])].sort((a,b)=>a-b),Y=[...new Set([y0,y1,...H.flatMap(h=>[h[2],h[3]])])].sort((a,b)=>a-b);
 for(let i=0;i<X.length-1;i++){let s=null;for(let j=0;j<Y.length;j++){const u=(X[i]+X[i+1])/2,v=(Y[j]+Y[j+1])/2,lib=j<Y.length-1&&!H.some(h=>u>h[0]&&u<h[1]&&v>h[2]&&v<h[3]);if(lib){if(s===null)s=Y[j]}else if(s!==null){h4_c(F,c,X[i],X[i+1],s,Y[j],z,ti);s=null}}}
 for(const[p,q,r,s,d,k,col]of H){const w=z-d,o=[1,.8,.45,.8];F.q(cj,[p,r,z],[p,r,w],[p,s,w],[p,s,z],ti,o);F.q(cj,[q,r,w],[q,r,z],[q,s,z],[q,s,w],ti,[.8,1,.8,.45]);h4_cielo(F,cj,p,q,w,z,s,ti);h4_piso(F,r>.3?cj:'#cfcabc',p,q,w,z,r+.01,r>.3?ti:TABL);const oc=[.85,.85,.5,.5];
  if(k==='v'){h4_c(F,col||'#5d7780',p,q,r,s,w,VIDR,oc);const n=Math.max(1,Math.round((q-p)/.95));for(let i=0;i<=n;i++)h4_b(F,'#d9dcda',p+(q-p)*i/n,r,w+.03,.06,s-r,.06,LISO);for(const y of[r+.03,s-.03])h4_b(F,'#d9dcda',(p+q)/2,y-.03,w+.03,q-p,.06,.06,LISO)}
  else if(k==='e'){h4_c(F,'#d8ccb8',p,q,r,s,w,ESTA,oc);if(!BAJO){h4_b(F,'#e6e4dc',p+(q-p)*.38,r,z-d*.45,(q-p)*.6,.95,.45);h4_b(F,'#3a4448',p+(q-p)*.38,r+.95,z-d*.45,(q-p)*.6,.04,.5,LISO)}h4_b(F,'#a8352b',(p+q)/2,s-.22,z-.12,q-p,.22,.2,CORT)}
  else if(k==='c')h4_c(F,col||'#a9b0b2',p,q,r,s,w,CORT,oc);
  else if(k==='m'){h4_c(F,col||'#4a2f20',p,q,r,s,w,MADE,oc);for(const f of[.3,.72])h4_b(F,col||'#4a2f20',(p+q)/2,r+(s-r)*f-.32,w+.02,(q-p)*.7,.62,.05,MADE)}
  else{h4_c(F,col||'#1d1f20',p,q,r,s,w,k==='g'?VIDR:LISO,oc)}
  if(k==='r'||k==='g'){const n=Math.round((q-p)/(BAJO?.3:.17)),cr=k==='g'?'#3c3029':'#c9cdcb';if(k==='r'){for(let i=0;i<=n;i++)F.p(pu_CARA,cr,p+(q-p)*i/n,(r+s)/2,z-.04,.03,s-r);for(let y=r+.17;y<s;y+=BAJO?.4:.2)F.p(pu_CARA,cr,(p+q)/2,y,z-.035,q-p,.03)}else for(let i=0;i<=4;i++)h4_b(F,cr,p+(q-p)*i/4,r,w+.03,.07,s-r,.05,LISO)}}}
const h4_n=(f,v)=>typeof f==='function'?f(v):f;
/* franja vertical abombada: f(v) saliente, y0/y1 numero o funcion, v de -1 a 1 */
function h4_curva(F,c,a0,a1,z,f,y0,y1,ti=h4_T,n=BAJO?6:10,atras){for(let i=0;i<n;i++){const v=-1+2*i/n,w=v+2/n,A=a0+(a1-a0)*i/n,B=a0+(a1-a0)*(i+1)/n,p=[A,h4_n(y0,v),z+h4_n(f,v)],q=[B,h4_n(y0,w),z+h4_n(f,w)],r=[B,h4_n(y1,w),q[2]],s=[A,h4_n(y1,v),p[2]];F.q(c,p,q,r,s,ti);if(atras){const k=e=>[e[0],e[1],e[2]-atras];F.q(c,k(q),k(p),k(s),k(r),ti);F.q(c,s,r,k(r),k(s),CONC)}}}
function h4_losa(F,c,a0,a1,z,f,y,arriba,ti=h4_T,n=BAJO?6:10){for(let i=0;i<n;i++){const v=-1+2*i/n,w=v+2/n,A=a0+(a1-a0)*i/n,B=a0+(a1-a0)*(i+1)/n,p=[A,y,z+f(v)],q=[B,y,z+f(w)],r=[B,y,z],s=[A,y,z];arriba?F.q(c,p,q,r,s,ti):F.q(c,s,r,q,p,ti,[.5,.5,.85,.85])}}
/* pared con arco ojival, centrada en a=0 del marco */
function h4_oj(F,c,w,y0,y1,z,k,yb,ys,fondo,tf=VIDR,rib='#b4452f',hondo=.35){const n=BAJO?6:10,V=[...Array(n+1)].map((_,i)=>-Math.cos(Math.PI*i/n)),y=v=>ys+k*Math.sqrt(Math.max(0,4-(1+Math.abs(v))**2)),g=.2;
 h4_c(F,c,-w/2,-k,y0,y1,z);h4_c(F,c,k,w/2,y0,y1,z);if(yb>y0)h4_c(F,c,-k,k,y0,yb,z);F.q(c,[-k,yb,z],[-k,yb,z-hondo],[-k,ys,z-hondo],[-k,ys,z],h4_T);F.q(c,[k,yb,z-hondo],[k,yb,z],[k,ys,z],[k,ys,z-hondo],h4_T);h4_piso(F,c,-k,k,z-hondo,z,yb+.01);
 for(let i=0;i<n;i++){const p=V[i],q=V[i+1],P=p*k,Q=q*k,yp=y(p),yq=y(q);F.q(c,[P,yp,z],[Q,yq,z],[Q,y1,z],[P,y1,z],h4_T);F.q(c,[P,yp,z-hondo],[Q,yq,z-hondo],[Q,yq,z],[P,yp,z],h4_T,[.5,.5,.8,.8]);if(fondo)F.q(fondo,[P,yb,z-hondo],[Q,yb,z-hondo],[Q,yq,z-hondo],[P,yp,z-hondo],tf);
  if(rib){const e=1+g/k,o=v=>[v*k*e,ys+(y(v)-ys)*e,z+.05];F.q(rib,[P,yp,z+.05],[Q,yq,z+.05],o(q),o(p),h4_T)}}}
const h4_aire=(F,a,y,z)=>{h4_b(F,'#e6e6e0',a,y,z+.17,.82,.56,.32,LISO);h4_ov(F,'#4a4f50',a-.12,y+.28,z+.335,.22);h4_ov(F,'#c9ccc8',a-.12,y+.28,z+.345,.07);for(const e of[-.3,.3])h4_b(F,'#8d8f8c',a+e,y-.05,z+.17,.04,.05,.4,LISO)};
const h4_tanque=(F,a,y,b,c='#2b2f33')=>{F.p(TUBO,c,a,y+.6,b,1.3,1.2,1.3);F.p(CONO,c,a,y+1.32,b,1.36,.26,1.36)};
/* cajon: costados, espalda y tapa con antepecho */
function h4_caja(F,c,a0,a1,h,d,o={}){const y=-.3,lx=o.lx||c;F.q(lx,[a0,y,-d],[a0,y,0],[a0,h,0],[a0,h,-d],o.tl||h4_T);F.q(lx,[a1,y,0],[a1,y,-d],[a1,h,-d],[a1,h,0],o.tl||h4_T);F.q(lx,[a1,y,-d],[a0,y,-d],[a0,h,-d],[a1,h,-d],o.tl||h4_T);if(!o.sin)h4_piso(F,'#a9a6a0',a0,a1,-d,0,h-.35)
 ;if(!o.sin){F.q(lx,[a0,h-.4,0],[a0,h-.4,-d],[a0,h,-d],[a0,h,0],h4_T);F.q(lx,[a1,h-.4,-d],[a1,h-.4,0],[a1,h,0],[a1,h,-d],h4_T);h4_c(F,lx,a0,a1,h-.4,h,-d)}}
const h4_tejas=(F,a0,a1,b0,b1,y,c1,c2,m=.36,ti=TABL)=>{const n=Math.round((a1-a0)/m),k=Math.max(1,Math.round((b1-b0)/m));for(let i=0;i<n;i++)for(let j=0;j<k;j++)h4_piso(F,(i+j)%2?c1:c2,a0+(a1-a0)*i/n,a0+(a1-a0)*(i+1)/n,b0+(b1-b0)*j/k,b0+(b1-b0)*(j+1)/k,y,ti)};
/* tableta roja con lineas claras */
const h4_tabl=(F,a0,a1,b0,b1,y=.03,m=.62)=>{h4_piso(F,'#a5503c',a0,a1,b0,b1,y,TABL);const n=Math.round((a1-a0)/m),k=Math.round((b1-b0)/m);if(BAJO)return;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;h4_piso(F,'#cbbba6',a-.045,a+.045,b0,b1,y+.012,LISO)}for(let j=0;j<=k;j++){const b=b0+(b1-b0)*j/k;h4_piso(F,'#cbbba6',a0,a1,b-.045,b+.045,y+.014,LISO)}};
const h4_reja=(F,c,a0,a1,b,y0,y1,p=.14)=>{const n=Math.round((a1-a0)/(BAJO?p*2:p));for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;h4_barra(F,c,[a,y0,b],[a,y1,b],.028)}for(const y of[y0+.12,y1-.15])h4_barra(F,c,[a0,y,b],[a1,y,b],.045)};

/* 1. edificio naranja de la esquina con la 17 */
function h4_construcciones(){const F=h4_F('p',5.2),W=12.2,D=13,N='#e2924a',N2='#d9853c',L='#a9573c',G=h4_sub(F,0,0,-Math.PI/2);/* G: fachada de la Calle 17; su a va de -D (fondo) a 0 (esquina) */
 F.ch(W/2,-D/2,W,D);h4_caja(F,N,0,W,3.7,D,{sin:1});
 h4_muro(F,N,0,W,-.3,3.7,0,[[.9,3.1,0,2.45,1.1,'e'],[4.1,6.3,0,2.5,1.1,'e'],[6.7,9.3,0,2.5,1.1,'e'],[10.5,11.4,0,2.2,.12,'m','#6b4a32'],[3.3,3.9,2.75,3.05,.1,'n'],[7,7.7,2.75,3.05,.1,'n']]);
 h4_muro(G,N,-D,0,-.3,3.7,.005,[[-11.6,-10.4,0,2.25,.12,'m','#6b4a32'],[-9.4,-6.6,.5,2.6,.15,'v','#3f7f6c'],[-5.6,-4.8,.9,2.3,.1,'n'],[-4.2,-3.4,.9,2.3,.1,'n'],[-2.6,-.6,0,2.5,.2,'c','#b9773f']]);
 /* pisos altos: ladrillo adentro, balcones volados por los dos frentes */
 const on=v=>1.15+.18*Math.cos(v*9.42);
 for(const[y,h]of[[3.7,2.75],[6.45,2.75]]){h4_muro(F,L,.6,W,y,y+h,-.35,[1.3,4.4,7.5].map(a=>[a+.2,a+2.3,y+.75,y+2.2,.14,'g','#33434b']).concat([[10.3,11.3,y+.05,y+2.15,.14,'m','#5a3a24']]),LADR);h4_muro(G,L,-D,-.6,y,y+h,-.35,[-12,-8.4,-4.8].map(a=>[a+.3,a+2.6,y+.75,y+2.2,.14,'g','#33434b']),LADR);F.q(L,[W,y,-.35],[W,y,-D],[W,y+h,-D],[W,y+h,-.35],LADR);F.q(L,[W,y,-D],[.35,y,-D],[.35,y+h,-D],[W,y+h,-D],LADR);
  for(const[X,p,q]of[[F,0,W],[G,-D,0]]){h4_curva(X,N2,p,q,0,on,y,y+.42,PANE,BAJO?8:18);h4_losa(X,'#c9b79c',p,q,0,on,y,0,PANE,BAJO?8:18);h4_losa(X,'#b4614a',p,q,-.4,v=>on(v)+.4,y+.42,1,TABL,BAJO?8:18)}
  /* remate de la esquina entre los dos balcones */
  const o=.97;for(const[yy,up]of[[y,0],[y+.42,1]])up?F.q('#b4614a',[-o,yy,o],[0,yy,o],[0,yy,0],[-o,yy,0],TABL):F.q('#c9b79c',[-o,yy,0],[0,yy,0],[0,yy,o],[-o,yy,o],PANE);h4_c(F,N2,-o,0,y,y+.42,o);F.q(N2,[-o,y,0],[-o,y,o],[-o,y+.42,o],[-o,y+.42,0],PANE);
  /* baranda clara de tubo al parque, antepecho gris con rosetones a la 17 */
  const n=BAJO?26:62,pt=(i,yy)=>{const v=-1+2*i/n;return[W*i/n,yy,on(v)-.08]};for(let i=0;i<=n;i++)h4_barra(F,'#cfc9c2',pt(i,y+.42),pt(i,y+1.38),.035);for(let i=0;i<n;i+=2)for(const yy of[y+.6,y+1.2])h4_barra(F,'#cfc9c2',pt(i,yy),pt(i+2,yy),.045);for(let i=5;i<n;i+=10){const[a,,b]=pt(i,0);h4_ov(F,'#cfc9c2',a,y+.9,b+.03,.17)}
  h4_curva(G,'#8d8f90',-D,0,0,v=>on(v)-.03,y+.42,v=>y+1.2+.14*Math.cos(v*9.42),PANE,BAJO?8:18,.12);for(let i=0;i<7;i++)h4_ov(G,'#b9bab6',-12+i*1.8,y+.8,on(-1+2*(1+i*1.8)/D)+.03,.17);h4_c(F,'#8d8f90',-o,0,y+.42,y+1.2,o-.03);F.q('#8d8f90',[-o+.03,y+.42,0],[-o+.03,y+.42,o],[-o+.03,y+1.2,o],[-o+.03,y+1.2,0],PANE)}
 /* cubierta con alero oscuro */
 const y=9.2,k=1.35;F.q('#7d8788',[-k,y+.15,k],[W+.1,y+.15,k],[W+.1,y+1.5,-D*.55],[-k,y+1.5,-D*.55],ZINC);F.q('#8a5a42',[W+.1,y+.4,-D-.2],[-k,y+.4,-D-.2],[-k,y+1.5,-D*.55],[W+.1,y+1.5,-D*.55],ZINC);h4_cielo(F,'#4a4038',-k,W,-D,k,y,MADE);h4_c(F,'#3a3330',-k,W+.1,y,y+.16,k,LISO);F.q('#3a3330',[-k,y,-D],[-k,y,k],[-k,y+.16,k],[-k,y+.16,-D],LISO);for(const[e,s]of[[W+.05,1],[-k+.05,-1]]){const A=[e,y,k],B=[e,y,-D],M=[e,y+1.45,-D*.55];s>0?F.t(L,A,B,M,LADR):F.t(L,B,A,M,LADR)}
 for(const a of[.4,6,W-.3])for(const yy of[4.1,6.85])h4_b(F,'#c8804a',a,yy,.75,.26,2.4,.26);
 for(const[X,a]of[[F,3],[G,-9]]){X.l('CONSTRUCCIONES',4.6,.5,'#e2924a','#4a4a55',a,3.42,.035);X.l('MONTELÍBANO',3.8,.5,'#e2924a','#4a4a55',a+4.6,3.42,.035)};F.l('MONTELÍBANO',1.35,.42,'#f4f3ec','#26282a',9.9,3.0,.04);
 for(const[a,yy,w,h,c]of[[.6,2.75,.5,.5,'#eceae2'],[1.6,2.7,1.2,.26,'#dfe5e2'],[5.2,2.75,1.6,.3,'#eceae2'],[6.4,1.7,.45,.5,'#e9c93a'],[9.95,2.35,1.3,.62,'#f1f0ea'],[10.2,1.5,.4,.45,'#a9c43a'],[.45,1.7,.34,.45,'#e58a9a']]){F.p(pu_CARA,c,a,yy,.03,w,h,1,0,0,LISO);if(w>.4)F.p(pu_CARA,'#5a5f63',a,yy,.036,w*.7,h*.22,1,0,0,LISO)}
 /* mercancia: carretillas, varillas, bultos de cemento, mallas */
 for(let i=0;i<3;i++){const a=9.75+i*.22,b=.42;F.p(prisma,'#9c6a45',a,.75+i*.18,b,.75,.5,.6,.3+i*.3,.9,LISO);h4_barra(F,'#5a5f63',[a-.2,.1,b+.3],[a-.25,1.5,b-.1],.035);h4_barra(F,'#5a5f63',[a+.2,.1,b+.3],[a+.25,1.5,b-.1],.035)}
 for(let i=0;i<6;i++)h4_b(F,i%2?'#b9b2a4':'#a9a498',3.55,.02+i*.13,.3,.6,.12,.4,CONC);for(let i=0;i<5;i++)h4_barra(F,'#6d5a4c',[11.75+i*.05,.02,.35-i*.04],[11.8+i*.04,2.6,.06],.03);h4_b(F,'#2c4f8f',6.5,0,.25,.3,1.1,.3,LISO);
 h4_tanque(F,8,y+1.15,-5,'#2b2f33')}

/* 2. dos pisos con balcones curvos: Banco Agrario y Droguerias Paris */
function h4_agrario(){const F=h4_F('p',17.4),W=13.8,D=12,V='#77887a',V2='#a3aaa3',B='#eeede6',Y='#e8c81e',ar=e=>v=>e*(1-v*v)*.92+e*.08;F.ch(W/2,-D/2,W,D);h4_caja(F,'#d8d6cc',0,W,6.9,D);
 h4_muro(F,B,0,7.05,-.3,3.55,0,[[.35,1.3,0,2.25,.12,'m','#2f2522'],[1.55,3.9,.05,2.1,.35,'r','#5d676c'],[5.5,6.7,0,2.2,.18,'v','#3f9a3a']]);h4_muro(F,Y,7.05,12.7,-.3,3.55,0,[[7.2,8.3,0,2.3,1.3,'e'],[8.65,9.45,.95,2.35,.12,'g','#2a2d2f'],[10,12.3,0,2.35,1.5,'e']]);h4_muro(F,B,12.7,W,-.3,3.55,0,[[12.8,13.65,0,2.25,.12,'m','#1f1d1c']]);
 h4_c(F,'#1d1f20',3.95,5.5,0,.36,.012,PANE);h4_c(F,'#1d1f20',6.72,7.05,0,.36,.012,PANE);for(const[a,c]of[[5.42,'#d5d13a'],[6.78,'#3f9a4a']])h4_b(F,c,a,0,.03,.13,2.3,.08,LISO);h4_b(F,'#23272a',6.1,2.2,.03,1.5,.2,.08,LISO);
 for(const[a,c]of[[4.75,'#8a7a5a'],[5.1,'#a9aba6']])h4_b(F,c,a,1.75,.03,.26,.36,.06,LISO);h4_b(F,V2,5.35,2.42,.42,3.5,.4,.84);h4_b(F,'#f1efe8',5.35,2.82,.44,3.6,.07,.92);h4_aire(F,6.45,2.92,.05);h4_roseton(F,.75,2.95,.02,.36);
 h4_b(F,'#2b2e31',3.75,2.82,.12,4.7,.64,.18,LISO);F.l('Banco Agrario de Colombia',4.3,.56,'#2b2e31','#f2f3ee',3.75,3.14,.225);h4_b(F,'#c0392b',10.35,2.46,.42,6.6,.86,.2,LISO);F.l('Droguerías PARÍS',6.4,.74,'#f2d024','#c4271f',10.35,2.89,.53);
 for(const a of[8.45,9.85])h4_barra(F,'#8d8f8c',[a,3.5,.1],[a,3.3,.42],.04);
 /* segundo piso */
 const yv=4.6,yt=6.25;h4_muro(F,'#e6e3d9',0,W,3.55,yt+.1,0,[[.45,1.35,4.7,6.15,.12,'g','#4a3f38'],[1.75,4,4.15,6.2,1.1,'n','#5a5048'],[4.5,6.85,yv,6.2,.1,'g','#6b5444'],[7.2,9.5,yv,6.2,.1,'g','#6b5444'],[9.85,12.1,4.15,6.2,1.1,'n','#6d5a48'],[12.45,13.4,4.7,6.15,.12,'g','#4a3f38']]);
 for(const[a,c]of[[4.35,.3],[7.02,.3],[9.68,.3],[1.55,.24],[12.27,.24]])h4_b(F,'#efede5',a,4.1,.1,c,2.15,.22);
 const cur=(a0,a1,e,c,yb,ya,ys,ye,yp,bal)=>{const f=ar(e),tr='#eceae2',on=v=>ye+(yp-ye)*(1-Math.pow(Math.abs(v),1.35)),fr=v=>f(v)+.05;h4_curva(F,c,a0,a1,0,f,yb,ya);h4_losa(F,'#cfcabd',a0,a1,0,f,yb,0);h4_curva(F,tr,a0,a1,0,fr,yb,yb+.09);h4_curva(F,tr,a0,a1,0,fr,ya-.09,ya);h4_losa(F,'#cfcabd',a0,a1,0,fr,ya,1,TABL);
  h4_curva(F,c,a0,a1,0,f,ys,on,PANE,BAJO?8:14,.15);h4_losa(F,'#ddd6c6',a0,a1,0,f,ys,0);h4_curva(F,tr,a0,a1,0,fr,ys,ys+.12);h4_curva(F,tr,a0,a1,0,fr,v=>on(v)-.11,v=>on(v)+.04,PANE,BAJO?8:14,.24);h4_roseton(F,(a0+a1)/2,ye+(yp-ye)*.38,f(0)+.03,bal?.42:.33);
  for(const s of[a0,a1])for(const[p,q]of[[yb,ya],[ys,ye]]){const z=f(1);if(z>.02)s===a0?F.q(c,[s,p,-.1],[s,p,z],[s,q,z],[s,q,-.1],PANE):F.q(c,[s,p,z],[s,p,-.1],[s,q,-.1],[s,q,z],PANE)}
  if(bal){const n=BAJO?8:16,P=(i,y)=>{const v=-1+2*i/n;return[a0+(a1-a0)*i/n,y,f(v)-.02]},y0=ya+.03,y1=ya+.78;for(let i=0;i<n;i++){h4_barra(F,tr,P(i,y0),P(i+1,y1),.07);h4_barra(F,tr,P(i,y1),P(i+1,y0),.07);const[a,,b]=P(i+.5,0);h4_ov(F,tr,a,(y0+y1)/2,b+.05,.1);h4_ov(F,tr,P(i,0)[0],y0+.2,P(i,0)[2]+.05,.06);h4_ov(F,tr,P(i,0)[0],y1-.2,P(i,0)[2]+.05,.06)}h4_curva(F,tr,a0,a1,0,fr,y1,y1+.12,PANE,BAJO?6:10,.2);h4_curva(F,tr,a0,a1,0,fr,y0-.03,y0+.05)}};
 cur(.5,4.3,1.3,V,3.6,4.22,6.3,7.05,8.05,1);cur(9.72,13.35,1.3,V,3.6,4.22,6.3,7.05,8.15,1);cur(4.35,7,.55,V2,3.62,yv,6.3,6.95,7.6);cur(7.04,9.68,.55,V2,3.62,yv,6.3,6.95,7.6);
 for(const[a,w]of[[.25,.5],[13.57,.46]])h4_b(F,V2,a,6.3,.06,w,.95,.3);
 h4_barra(F,'#c9ccca',[1.3,7.4,1.25],[1.7,7.25,1.75],.07);h4_barra(F,'#c9ccca',[11.5,7.3,1.25],[11.8,7.15,1.7],.07);if(!BAJO)for(let i=0;i<9;i++)F.pa(1.9+i*.26,5.05,.75+r2()*.3,.45+r2()*.4,'#4f7a3a');for(let i=0;i<5;i++)h4_ov(F,'#e9dfb8',11+Math.cos(i*1.26)*.2,5.8,-.3,.07);
 F.p(TUBO,'#5f8fb8',7.75,3.62,.75,.75,.05,.75,0,.9);h4_barra(F,'#8d8f8c',[7.75,3.32,.4],[7.75,3.6,.7],.04);
 h4_tejas(F,-.1,W+.1,0,1.02,.03,'#a9473a','#e4ded2',BAJO?.7:.34);h4_b(F,'#e8d52a',11.1,.12,1.15,.55,1.15,.05,LISO);F.l('PARÍS',.48,.3,'#c4271f','#fff',11.1,1.05,1.185);h4_b(F,'#26282a',11.1,.02,1.15,.6,.08,.36,LISO);F.ch(11.1,1.15,.55,.2);
 h4_b(F,'#e9e9e4',7.55,.02,-.5,.28,.5,.28,LISO);h4_tanque(F,3,6.55,-7,'#3f6fae');pu_antena(F,9,6.55,-5)}

/* 3. D1: blanco con marco rojo */
function h4_d1(){h4_T=LISO;const F=h4_F('p',31.25),W=12.9,D=13,B='#f3f2ed',R='#cf2230';F.ch(W/2,-D/2,W,D);h4_caja(F,B,0,W,4.7,D);
 h4_muro(F,B,0,W,-.3,4.7,0,[[1.7,4.1,.05,2.5,.3,'v'],[4.6,6.9,.25,2.5,.2,'v'],[7.6,11.4,.05,2.5,.3,'v']]);
 h4_b(F,R,.5,-.2,.09,1,4.95,.22);h4_b(F,R,W-.55,-.2,.09,1.1,4.95,.22);h4_b(F,R,W/2,3.7,.11,W,1.05,.26);h4_b(F,'#dcdad2',W/2,4.75,.05,W+.08,.09,.42,CONC);h4_b(F,'#d8d6ce',W/2,3.55,.06,W-2.1,.1,.18,CONC);for(const a of[1.3,4.35,7.25,11.65])h4_b(F,'#e9e8e2',a,0,.05,.24,3.55,.14);
 h4_b(F,'#f4f4f0',7.7,3.55,.3,1.9,1.5,.24,LISO);F.l('D1',1.6,1.2,'#f4f4f0','#cf2230',7.7,4.3,.43);
 for(const[a,c]of[[2.1,'#3f9a4a'],[3.7,'#cf2230'],[10.9,'#cf2230']])h4_ov(F,c,a,1.45,-.2,.24);for(const a of[2.9,9.5]){h4_b(F,'#b9bcba',a-.12,.9,-.2,.03,.5,.06,LISO);h4_b(F,'#b9bcba',a+.12,.9,-.2,.03,.5,.06,LISO)}
 /* carritos de mercado */
 const n=BAJO?3:7;for(let i=0;i<n;i++){const a=4.75+i*.3,b=.42,g='#8f9698',r='#cf2230';for(const s of[-.24,.24]){h4_barra(F,g,[a,.5,b+s],[a+.8,.62,b+s],.02);h4_barra(F,g,[a-.05,.95,b+s],[a+.85,.9,b+s],.02);h4_barra(F,g,[a,.12,b+s],[a+.05,.95,b+s],.02);h4_barra(F,g,[a,.15,b+s],[a+.75,.15,b+s],.02);h4_barra(F,g,[a+.8,.62,b+s],[a+.85,.9,b+s],.02)}h4_barra(F,r,[a-.08,.98,b-.27],[a-.08,.98,b+.27],.04);h4_barra(F,g,[a+.85,.9,b-.24],[a+.85,.9,b+.24],.02);if(i===n-1)for(let k=1;k<6;k++)h4_barra(F,g,[a+.8,.62,b-.24+k*.08],[a+.85,.9,b-.24+k*.08],.012)}
 F.ch(4.75+n*.17,.42,n*.3+.8,.5);for(const[a,b]of[[3,-4],[9,-7]]){h4_b(F,'#c9ccc9',a,4.4,b,1.5,.8,1,LISO);h4_ov(F,'#5a5f60',a,4.8,b+.51,.3)}
 /* medianera de ladrillo de atras */
 h4_b(F,'#a9573c',W/2,-.2,-D-.15,W,5.6,.24,LADR);h4_b(F,'#d9d7cf',1.2,.9,.24,.4,.5,.1,LISO);h4_T=PANE}

/* 4. pasaje verde: Hotel Restaurante Los Coches. Se entra a pie o en moto; sigue en 24-loscoches.js */
function h4_coches(){const F=h4_F('p',44.15),W=3.15,V='#4f9a3f',Y='#e3a92a',P=Math.PI;/* foto: Street View jul-2026, de frente */
 h4_piso(F,'#8f8d88',0,W,-14.6,.02,.012,TABL);
 /* izquierda verde, derecha azul: zocalo verde o azul, franja amarilla, pilares amarillos y HOTEL parado en rojo */
 const I=h4_sub(F,.12,-7.3,P/2),D=h4_sub(F,W-.06,-7.3,-P/2);for(const[S,c,z]of[[I,V,'#2c62a8'],[D,'#2f73c4','#3f9a4a']]){h4_c(S,c,-7.3,7.3,-.1,3.1,0);h4_c(S,z,-7.3,7.3,.3,.95,.012);h4_c(S,Y,-7.3,7.3,-.05,.3,.014);h4_c(S,'#c2402c',-7.3,7.3,.95,1.05,.014);for(let i=0;i<5;i++)h4_b(S,Y,-7.1+i*3.55,0,.03,.26,3.12,.08);const u=S===I?5.6:-5.6;h4_b(S,'#c2283c',u,1.35,.05,.5,1.55,.08,LISO);['H','O','T','E','L'].forEach((t,i)=>S.l(t,.34,.27,'#c2283c','#f6efe0',u,2.7-i*.285,.1))}
 for(const a of[.1,W-.04]){h4_b(F,Y,a,0,-.12,.2,3.3,.22);h4_b(F,'#d8d3c6',a,3.1,-7.3,.2,.1,14.5,CONC)}F.ch(.06,-7.3,.12,14.6);
 /* puertas de hierro vinotinto, abiertas contra las paredes, con su rueda */
 for(const[a,e]of[[.3,1],[W-.22,-1]]){const G=h4_sub(F,a,-1.25,e*P/2),R='#8a1f2c';h4_reja(G,R,-.8,.8,0,.08,2.45,.12);for(const y of[.1,1.0,2.4])h4_b(G,R,0,y,0,1.66,.07,.05,LISO);if(!BAJO){const n=14,p=i=>[Math.cos(i*P*2/n)*.42,1.62+Math.sin(i*P*2/n)*.42,.02];for(let i=0;i<n;i++)h4_barra(G,R,p(i),p(i+1),.05);for(let i=0;i<4;i++)h4_barra(G,R,p(i),p(i+7),.035)}}
 /* aviso: lamina acanalada con letras grandes */
 const z=.1;for(const a of[.12,W-.1])h4_barra(F,'#6d6f70',[a,3.2,z-.08],[a,5.75,z-.08],.06);h4_b(F,'#a9a7b4',W/2+.02,3.3,z,W+.1,2.36,.06,LISO);for(let i=0;i<(BAJO?8:16);i++)h4_b(F,'#8f8d9c',.06+i*W/(BAJO?7.5:15.5),3.32,z+.035,.03,2.3,.012,LISO);
 F.l('HOTEL',1.75,.62,'#a9a7b4','#f0b41e',W/2+.12,5.22,z+.06);F.l('RESTAURANTE',3.05,.62,'#a9a7b4','#2456b8',W/2+.02,4.53,z+.06);F.l('LOS COCHES',2.95,.64,'#a9a7b4','#a8352b',W/2+.02,3.78,z+.06);
 const c=LUGAR.loscoches,q=F.w(W/2,.5);c[0]=q[0];c[1]=q[1]}

/* 5. Super Machetico */
function h4_machetico(){const F=h4_F('p',47.3),W=10.2,D=12,B='#d9cdb8',B2='#cdc0aa',Z='#7a5444';F.ch(W/2,-D/2,W,D);h4_caja(F,B2,0,W,3.3,D,{sin:1});
 h4_muro(F,B,0,W,-.3,3.5,0,[[.3,1.5,0,2.3,.14,'c','#6b5a50'],[1.8,5.05,0,2.55,2,'e'],[5.95,8.55,0,2.55,2,'e'],[8.85,9.85,0,2.3,.14,'c','#6b5a50']]);for(const[a,w]of[[.15,.3],[1.65,.3],[5.5,.9],[8.7,.3],[W-.17,.34]])h4_b(F,Z,a,0,.01,w,.5,.05);
 /* segundo piso volado, cuatro cuerpos */
 const z=.62,y0=3.45,H=7;F.q(B,[0,y0,-D],[0,y0,z],[0,H-.15,z],[0,H-.15,-D],PANE);F.q(B,[W,y0,z],[W,y0,-D],[W,H-.15,-D],[W,H-.15,z],PANE);F.q(B2,[W,-.3,-D],[0,-.3,-D],[0,H-.15,-D],[W,H-.15,-D],PANE);h4_piso(F,'#a9a6a0',0,W,-D,z,H-.4);h4_cielo(F,B2,0,W,0,z,y0);h4_c(F,B,0,W,y0,H-.2,z);h4_b(F,'#c2b6a2',W/2,y0-.02,z/2+.03,W+.1,.14,z+.1,CONC);
 for(const[a0,a1,p,q]of[[-.12,2.5,.25,2.2],[W-2.5,W+.12,W-2.2,W-.25]]){const zz=z+.2;h4_muro(F,B,a0,a1,y0+.1,H,zz,[[p,q,4.25,6.05,.12,'g','#6d5a50']]);const L=a0<0;F.q(B,[a0,y0+.1,z-2],[a0,y0+.1,zz],[a0,H,zz],[a0,H,z-2],PANE);F.q(B,[a1,y0+.1,zz],[a1,y0+.1,z-2],[a1,H,z-2],[a1,H,zz],PANE);
  const X=L?a0-.01:a1+.01,s=L?-1:1,r=(u,v,k,c,t,o=0)=>s<0?F.q(c,[X-o,k,u],[X-o,k,v],[X-o,6.05,v],[X-o,6.05,u],t):F.q(c,[X+o,k,v],[X+o,k,u],[X+o,6.05,u],[X+o,6.05,v],t);r(zz-1.6,zz-.12,4.25,'#6d5a50',VIDR);
  h4_b(F,B,(a0+a1)/2,6.15,zz+.02,a1-a0+.1,.9,.3);h4_b(F,'#b9ad99',(a0+a1)/2,7.03,z-.8,a1-a0+.2,.1,2.3,CONC);h4_b(F,'#b9ad99',(p+q)/2,4.13,zz+.05,q-p+.2,.1,.2,CONC)}
 for(const[a0,a1,cr]of[[2.6,5.03,'#a01f38'],[5.17,7.6,'#a89a86']]){const f=v=>.26*Math.pow(1-Math.pow(Math.abs(v),6),.5);h4_curva(F,B,a0,a1,z,f,y0+.1,H-.03,PANE,BAJO?8:16);h4_losa(F,'#c2b6a2',a0,a1,z,f,H-.03,1,CONC,BAJO?8:16);h4_losa(F,B2,a0,a1,z,f,y0+.1,0,PANE,BAJO?8:16);h4_curva(F,'#b9ad99',a0,a1,z,v=>f(v)+.03,H-.11,H,CONC,BAJO?8:16);const m=(a0+a1)/2-.1,zz=z+.275;h4_c(F,cr,m-.55,m+.55,4.4,6.1,zz,PANE,[.8,.8,.55,.55]);for(const e of[-.55,0,.55])h4_b(F,'#3c3029',m+e,4.4,zz+.02,e?.07:.13,1.7,.07,LISO);for(const y of[4.36,6.08])h4_b(F,'#b9ad99',m,y,zz+.03,1.3,.08,.16,CONC);h4_aire(F,m+(a0<4?.1:.15),3.72,zz)}
 for(const a of[2.55,5.1,7.65])h4_c(F,'#5f564c',a-.035,a+.035,y0+.1,H-.2,z+.015,LISO);
 h4_tanque(F,1.6,H+.1,-1.2);pu_antena(F,7,H-.4,-4);
 /* toldo de zinc verde con faldas */
 const t0=-.05,t1=W-.35,zo=1.4,yt=3.2,yb=2.5,G1='#6f8a62',n=BAJO?4:9;for(let i=0;i<n;i++){const u=a=>t0+.55+(t1-t0-1.1)*a/n,v=a=>t0+(t1-t0)*a/n;F.q(i%3?G1:'#8b9a7c',[v(i),yb,zo],[v(i+1),yb,zo],[u(i+1),yt,.02],[u(i),yt,.02],ZINC);F.q('#5c6a52',[u(i),yt-.04,.02],[u(i+1),yt-.04,.02],[v(i+1),yb-.04,zo],[v(i),yb-.04,zo],ZINC)}
 F.t(G1,[t0,yb,0],[t0,yb,zo],[t0+.55,yt,.02],ZINC);F.t(G1,[t1,yb,zo],[t1,yb,0],[t1-.55,yt,.02],ZINC);h4_b(F,'#e4e2d6',(t0+t1)/2,yb-.1,zo,t1-t0,.09,.03,LISO);for(const a of[t0+.05,5,t1-.05])h4_barra(F,'#7d8280',[a,yb-.06,zo-.05],[a,2.2,.03],.04);
 h4_b(F,'#4f9fc4',4.35,2.42,zo+.07,4.9,.92,.08,LISO);F.l('SUPER MACHETICO',4.7,.8,'#6fbcdc','#c8321f',4.35,2.88,zo+.12);
 /* mercancia: vitrina, estufa, freidora, mesa, caneca */
 h4_tabl(F,0,W,0,1.02,.03,.4);h4_b(F,'#e2a92a',4.35,.05,.62,.8,.78,.6,LISO);for(let i=0;i<6;i++)h4_ov(F,'#3a2a1c',4.1+(i%3)*.25,.28+(i/3|0)*.3,.93,.07);h4_b(F,'#9fb6bd',4.35,.83,.62,.76,.52,.55,VIDR);h4_b(F,'#d5d8d6',4.35,1.35,.62,.84,.05,.64,LISO);F.ch(4.35,.62,.8,.6);
 for(const[a,b,w,h,d,c]of[[2.6,-.5,1.4,.9,.6,'#b9bcba'],[2.6,-.75,1.4,1.75,.1,'#8d9290'],[6.35,-.4,.45,1.15,.45,'#c4c8c6'],[7.15,-.35,.8,.95,.5,'#aeb3b2'],[8.15,-.3,.05,.72,.05,'#7fae2f'],[7.75,-.3,.05,.72,.05,'#7fae2f']])h4_b(F,c,a,.02,b,w,h,d,LISO);h4_b(F,'#8fc23a',7.95,.74,-.35,.75,.05,.7,LISO);for(let i=0;i<3;i++)h4_barra(F,'#b83a2a',[6.95+i*.18,.97,-.3],[6.95+i*.18,1.35,-.35],.05);
 h4_b(F,'#2563a8',9.05,.03,.35,.5,.72,.42,LISO);h4_b(F,'#1d4f8a',9.05,.75,.35,.54,.08,.46,LISO);F.p(TUBO,'#2f7a4a',8.35,.22,.4,.32,.36,.32);F.ch(9.05,.35,.5,.42);h4_ov(F,'#c98f5a',2.4,1.45,-.38,.28,.1)}

/* 6. Banco de Bogota, retirado, con explanada de tableta */
function h4_bogota(){h4_T=LISO;const F=h4_F('p',57.55,-3.2),W=8.7,D=11,B='#f1f1ed';F.ch(W/2,-D/2,W,D);h4_caja(F,B,0,W,6.6,D);
 h4_muro(F,B,0,W,-.3,6.6,0,[[.35,3.5,.05,2.45,.22,'v'],[4,7.6,.05,2.45,.22,'v'],[.3,8.1,4.05,5.55,.16,'n','#9fb8b4']]);for(let i=0;i<=5;i++)h4_b(F,'#c9d2cf',.3+i*1.56,4.05,-.12,.035,1.5,.05,LISO);h4_c(F,'#b9cfca',.35,8.05,4.1,5.5,-.13,VIDR,[1,1,.75,.75]);
 h4_b(F,'#dcdcd6',W/2,6.55,.06,W+.1,.14,.36,CONC);h4_b(F,'#dcdcd6',W/2,3.75,.05,W,.08,.14,CONC);h4_b(F,'#1c3f94',5,2.55,.28,6.6,.98,.5,LISO);F.l('Banco de Bogotá',6.2,.84,'#1c3f94','#fff',5,3.04,.54);h4_b(F,'#f4f4f0',7.2,1.05,-.12,.5,.42,.1,LISO);for(const a of[1.95,5.8])for(const e of[-.09,.09])h4_b(F,'#c9ccca',a+e,.75,-.14,.03,.75,.05,LISO);for(let i=0;i<5;i++)h4_b(F,'#c9c9c3',8.15,.45+i*.1,.015,.5,.05,.03,LISO);
 F.q(B,[0,-.2,3.2],[0,-.2,0],[0,3.3,0],[0,3.3,3.2],LISO);h4_tabl(F,0,W,.02,4.6,.03,.62);
 /* biciclero */
 const a0=4.7,b=3.55;for(const y of[.06,.62])h4_barra(F,'#2f3133',[a0,y,b+(y>.3?.12:0)],[a0+3.6,y,b+(y>.3?.12:0)],.04);h4_barra(F,'#2f3133',[a0,.06,b+.45],[a0+3.6,.06,b+.45],.04);const n=BAJO?9:20;for(let i=0;i<n;i++){const a=a0+.1+i*3.4/n;h4_barra(F,'#2f3133',[a,.06,b],[a+.12,.62,b+.12],.025);h4_barra(F,'#2f3133',[a+.12,.62,b+.12],[a+.2,.06,b+.45],.025)}F.ch(a0+1.8,b+.22,3.6,.45);
 h4_b(F,'#c9ccc9',2,6.25,-5,1.5,.8,1,LISO);h4_barra(F,'#4a4d4f',[6.5,6.3,-1],[6.5,7.3,-1],.08);h4_barra(F,'#4a4d4f',[6.5,7.3,-1],[6.1,7.3,-1],.08);const q=F.w(W/2,.6);LUGAR.bogota=[q[0],q[1]];h4_T=PANE}

/* 7. Ermita de la Santa Cruz */
function h4_ermita(){h4_T=LISO;const F=h4_F('n',4.35),B='#f4f1ea',R='#b4452f',Z=-3.4,W=13.4;
 const fr=(G,p,q,y,z)=>{h4_b(G,B,(p+q)/2,y-.08,z-.02,q-p+.1,.09,.2);h4_b(G,B,(p+q)/2,y+.4,z,q-p+.14,.1,.26);h4_c(G,R,p,q,y,y+.42,z+.02);const n=Math.round((q-p)/.46);for(let i=0;i<n;i++)h4_ov(G,B,p+(q-p)*(i+.5)/n,y+.2,z+.035,.17,.13)},ray=(G,a,y0,y1,z)=>h4_b(G,R,a,y0,z,.13,y1-y0,.05);
 /* patio: piso, murete, reja */
 h4_piso(F,'#b9ab98',0,W,-6.6,.02,.02,TABL);h4_b(F,'#b39a72',5.2,0,-.2,10.4,.42,.26,LADR);h4_b(F,'#d8d3c6',5.2,.42,-.2,10.4,.07,.32,CONC);h4_reja(F,'#25282a',0,10.4,-.2,.45,2.15,.16);for(const a of[0,2.6,5.2,7.8,10.4])h4_b(F,'#25282a',a,.4,-.2,.09,1.95,.09,LISO);if(!BAJO)for(let i=0;i<=32;i++)F.p(CONO,'#25282a',i*.325,2.22,-.2,.07,.16,.07);F.ch(5.2,-.2,10.4,.3);F.ch(W-.2,-.2,.4,.3);
 h4_reja(F,'#25282a',10.4,W,-.32,.1,2.1,.16);F.ch(11.9,-.32,3,.15);
 /* arco de paso entre el banco y la torre */
 {const G=h4_sub(F,1.3,Z-1,0);h4_oj(G,B,2.6,-.1,3.9,0,.72,0,1.9,'#1f1d1c',LISO);fr(G,-1.3,1.3,3.75,.02);h4_reja(G,'#25282a',-.7,.7,-.1,0,2.6,.13);F.ch(1.3,Z-1.2,2.6,.4);F.q('#a14a31',[-.1,4.15,Z-.8],[2.7,4.15,Z-.8],[2.7,5.6,Z-5],[-.1,5.6,Z-5],TEJA)}
 /* torre de 3.7 m */
 const T0=h4_sub(F,4.5,Z-1.85,0),w=3.7;F.ch(4.5,Z-1.85,w+.2,w+.2);
 for(let k=0;k<4;k++){const G=h4_sub(T0,0,0,k*Math.PI/2),z=w/2;h4_c(G,'#b39a72',-w/2-.08,w/2+.08,-.1,.95,z+.08,LADR);h4_b(G,B,0,.95,z+.02,w+.24,.1,.3);
  k===0?h4_oj(G,B,w,1,4.8,z,.55,1.15,2.9,'#3d5f70'):h4_c(G,B,-w/2,w/2,1,4.8,z);fr(G,-w/2,w/2,4.8,z);h4_c(G,B,-w/2,w/2,5.2,7.1,z);h4_b(G,B,0,7.05,z,w+.16,.12,.24);
  h4_oj(G,B,w,7.1,10.35,z,.6,7.75,8.55,null,VIDR,null,.4);h4_oj(h4_sub(T0,0,0,k*Math.PI/2+Math.PI),'#d9d4c6',w-.8,7.1,10.35,-z+.4,.6,7.75,8.55,null,VIDR,null,.001);
  for(const e of[-1.6,-1.2,1.2,1.6]){if(Math.abs(e)>1.5||k===0){ray(G,e,1.15,4.6,z+.03);ray(G,e,5.45,6.9,z+.03)}if(Math.abs(e)>1.5)ray(G,e,7.4,9.9,z+.03)}
  /* cornisa de dentellones */
  h4_b(G,B,0,10.3,z+.05,w+.3,.14,.34);h4_c(G,R,-w/2-.1,w/2+.1,10.44,10.9,z+.1);for(let i=0;i<=11;i++)h4_b(G,B,-w/2-.05+i*(w+.1)/11,10.44,z+.12,.1,.46,.08);h4_b(G,B,0,10.9,z+.05,w+.4,.14,.4);
  const S=h4_sub(T0,0,0,k*Math.PI/2),e=w/2-.1;h4_b(S,B,e,11,e,.5,.62,.5);for(const[g,o]of[[0,.255],[0,-.255]])h4_c(S,R,e-.15,e+.15,11.1,11.5,e+o+.005);h4_b(S,B,e,11.62,e,.62,.08,.62);S.p(new T.ConeGeometry(.46,.5,4),B,e,11.95,e,1,1,1,Math.PI/4,0,LISO);
  /* aguja calada */
  const nv=6,yb=11,yt=15.4,r0=1.35,P=(j,i)=>{const t=j/nv,r=r0*(1-t)+.13*t;return[i*r,yb+(yt-yb)*(1-Math.pow(1-t,1.12)),r]};
  for(let j=0;j<nv;j++){h4_barra(S,B,P(j,1),P(j+1,1),.17,LISO);h4_barra(S,B,P(j,-1),P(j+1,1),.075,LISO);h4_barra(S,B,P(j,1),P(j+1,-1),.075,LISO);h4_barra(S,B,P(j+1,-1),P(j+1,1),.1,LISO);const m=P(j,0),q=P(j+1,0);h4_barra(S,B,m,q,.07,LISO);if(!BAJO&&j<4){const M=P(j+.5,0);h4_ov(S,R,M[0],M[1],M[2]+.05,.1)}
   const c=P(j+.55,1);S.p(BOL12,R,c[0]+.12,c[1],c[2]+.12,.19,.1,.19,.78);const f=P(j+.9,0);if(j<5)S.p(BOL12,R,0,f[1],f[2]+.1,.16,.09,.14)}}
 h4_piso(T0,'#a9a6a0',-w/2,w/2,-w/2,w/2,11,CONC);h4_piso(T0,'#8d8a80',-w/2+.3,w/2-.3,-w/2+.3,w/2-.3,7.2,CONC);T0.p(CONO,'#a07a32',0,8.9,0,.75,.75,.75);h4_barra(T0,'#4a4038',[-1.5,9.4,0],[1.5,9.4,0],.1,MADE);T0.p(BOL12,R,0,15.5,0,.2,.2,.2);h4_barra(T0,'#3a3d3f',[0,15.5,0],[0,16.7,0],.07);h4_barra(T0,'#3a3d3f',[-.32,16.25,0],[.32,16.25,0],.07);
 /* nave y su fachada: a 6.35..12.9 */
 const n0=6.35,n1=12.9,m=(n0+n1)/2,zn=Z-.9,D=17,hw=(n1-n0)/2,G=h4_sub(F,m,zn,0);F.ch(m,zn-D/2,n1-n0,D);
 for(const[p,q,o]of[[-hw,-1.25,-1],[1.25,hw,1]]){const c=(p+q)/2,S=h4_sub(G,c,0,0);h4_oj(S,B,q-p,-.1,4.8,0,.48,1.1,2.7,'#3d5f70')}h4_oj(G,B,2.5,-.1,4.8,0,.8,.02,2.2,'#5a3520',MADE);
 h4_c(G,'#b39a72',-hw,-1.1,-.05,.8,.03,LADR);h4_c(G,'#b39a72',1.1,hw,-.05,.8,.03,LADR);fr(G,-hw,hw,4.8,0);
 h4_curva(G,B,-hw,hw,0,0,5.2,v=>6.35+2.3*Math.pow(1-Math.abs(v),1.7)+(Math.abs(v)<.22?.35:0),LISO,18,.3);h4_curva(G,R,-hw,hw,0,.04,v=>6.2+2.3*Math.pow(1-Math.abs(v),1.7)+(Math.abs(v)<.22?.35:0),v=>6.35+2.3*Math.pow(1-Math.abs(v),1.7)+(Math.abs(v)<.22?.35:0),LISO,18);
 for(const e of[-hw+.12,-1.25,1.25,hw-.12]){h4_b(G,B,e,-.1,.08,.3,5,.2);ray(G,e,1,4.6,.2);h4_b(G,B,e,Math.abs(e)>2?5.3:5.3,.06,.26,Math.abs(e)>2?1.8:2.2,.26);G.p(new T.ConeGeometry(.24,.4,4),R,e,Math.abs(e)>2?7.3:7.7,.06,1,1,1,Math.PI/4,0,LISO)}
 {const S=h4_sub(G,0,-.02,0);h4_oj(S,B,1.45,8.6,10.35,0,.36,8.8,9.25,null,VIDR,R,.28);const Q=h4_sub(G,0,-.3,Math.PI);h4_oj(Q,B,1.45,8.6,10.35,0,.36,8.8,9.25,null,VIDR,null,.001);for(const e of[-1,1])e>0?S.q(B,[.725,8.6,0],[.725,8.6,-.28],[.725,10.35,-.28],[.725,10.35,0],LISO):S.q(B,[-.725,8.6,-.28],[-.725,8.6,0],[-.725,10.35,0],[-.725,10.35,-.28],LISO);h4_b(S,R,0,10.35,-.14,1.6,.12,.4);h4_barra(S,'#f4f1ea',[0,10.4,-.14],[0,11.3,-.14],.1);h4_barra(S,'#f4f1ea',[-.27,11,-.14],[.27,11,-.14],.1)}
 h4_roseton(G,0,6.55,.05,.42);
 F.q(B,[n0,-.3,zn-D],[n0,-.3,zn],[n0,5.6,zn],[n0,5.6,zn-D],LISO);F.q(B,[n1,-.3,zn],[n1,-.3,zn-D],[n1,5.6,zn-D],[n1,5.6,zn],LISO);h4_c(h4_sub(F,m,zn-D,Math.PI),B,-hw,hw,-.3,5.6,0);h4_sub(F,m,zn-D,Math.PI).t(B,[-hw,5.6,0],[hw,5.6,0],[0,7.9,0],LISO);
 const o=.45;F.q('#a8522f',[n1+o,5.35,zn-.2],[n1+o,5.35,zn-D-.3],[m,8,zn-D-.3],[m,8,zn-.2],TEJA);F.q('#a8522f',[n0-o,5.35,zn-D-.3],[n0-o,5.35,zn-.2],[m,8,zn-.2],[m,8,zn-D-.3],TEJA);
 for(let i=0;i<4;i++)for(const e of[-1,1]){const S=h4_sub(F,e<0?n0:n1,zn-2.6-i*3.9,e*Math.PI/2);h4_oj(S,B,1.6,1.2,5,.04,.42,1.7,3,'#3d5f70',VIDR,R,.03);h4_b(S,B,1.9,-.2,.12,.35,5,.3)}
 for(const[a,b]of[[8,-1.6],[11.4,-1.5],[2,-1.8]])if(!BAJO){pu_matera(F,a,b,1.5);F.ma(a+.7,.35,b-.2,.42,'#4f7038',5)}
 const q=F.w(9.6,.8);LUGAR.ermita=[q[0],q[1]];h4_T=PANE}

/* 8. casa de madera y techo de zinc verde */
function h4_casaverde(){const F=h4_F('n',18.1),M='#7a4230',V='#4f8a52',V2='#457c4a',W=15.8;h4_tabl(F,0,W,-5.4,.6,.03,.7);
 F.ch(4,-9.7,8,8.6);F.ch(12,-7.4,7.6,13.2);
 h4_muro(F,M,0,8.2,-.2,3.1,-5.4,[[1,1.9,0,2.2,.1,'m','#4a2f20'],[3.9,5.7,0,2.3,.15,'m','#5a3a24']],MADE);for(const a of[4.25,5.35])h4_c(F,'#2a2d2f',a-.25,a+.25,1.4,1.95,-5.47,VIDR);h4_b(F,'#a5402f',4.1,0,-5.36,8.2,.22,.08);
 F.q(M,[0,-.2,-14],[0,-.2,-5.4],[0,3.1,-5.4],[0,3.1,-14],MADE);h4_c(h4_sub(F,W/2,-14,Math.PI),M,-W/2,W/2,-.2,3.1,0,MADE);
 h4_muro(F,M,8.2,W,-.2,3.1,-.9,[[9.6,10.9,1,2.1,.1,'g','#2a2d2f'],[13,14.3,1,2.1,.1,'g','#2a2d2f']],MADE);F.q(M,[8.2,-.2,-5.4],[8.2,-.2,-.9],[8.2,3.1,-.9],[8.2,3.1,-5.4],MADE);F.q(M,[W,-.2,-.9],[W,-.2,-14],[W,3.1,-14],[W,3.1,-.9],MADE);h4_b(F,'#a5402f',12,0,-.87,7.7,.22,.08);
 for(let i=1;i<9;i++)h4_c(F,'#5f3224',8.2,W,i*.34,i*.34+.03,-.885,LISO);
 /* techo izquierdo: agua hacia la calle con hastial bajo */
 const e=2.85;F.q(V,[-.5,e,-3.4],[8.4,e,-3.4],[8.4,4,-6.6],[-.5,4,-6.6],ZINC);F.q('#3f5f42',[-.5,e-.05,-3.4],[-.5,3.95,-6.6],[8.4,3.95,-6.6],[8.4,e-.05,-3.4],MADE);h4_c(F,V,-.3,8.4,4,4.7,-6.6,PANE);for(const a of[2,5.4]){h4_c(F,'#2a3a2c',a-.8,a+.8,4.15,4.5,-6.58,LISO);for(let i=0;i<4;i++)h4_b(F,V2,a,4.18+i*.09,-6.56,1.6,.03,.05,LISO)}F.q(V2,[-.6,4.65,-6.2],[8.4,4.65,-6.2],[8.4,6,-10],[-.6,6,-10],ZINC);F.q(V,[8.4,e,-14.6],[-.6,e,-14.6],[-.6,6,-10],[8.4,6,-10],ZINC);F.q(M,[-.05,3,-14],[-.05,3,-6.6],[-.05,4.7,-6.6],[-.05,5.9,-10],MADE);
 for(const a of[.1,3,7.6])h4_b(F,'#5a3a24',a,0,-3.7,.16,2.9,.16,MADE);F.ch(3,-3.7,.2,.2);F.ch(.1,-3.7,.2,.2);h4_b(F,'#4a2f20',4,2.72,-3.5,8.6,.16,.1,MADE);
 /* techo derecho a cuatro aguas */
 {const a0=7.6,a1=W+.6,b1=-.2,b0=-14.7,c=(a0+a1)/2,y=2.85,h=5.7,p=-4.6,q=-10.4;F.t(V,[a0,y,b1],[a1,y,b1],[c,h,p],ZINC);F.q(V2,[a1,y,b1],[a1,y,b0],[c,h,q],[c,h,p],ZINC);F.t(V,[a1,y,b0],[a0,y,b0],[c,h,q],ZINC);F.q(V2,[a0,y,b0],[a0,y,b1],[c,h,p],[c,h,q],ZINC);h4_cielo(F,'#4a4038',a0,a1,b0,b1,y-.02,MADE);h4_b(F,'#3f7044',(a0+a1)/2,y-.1,b1,a1-a0,.16,.06,LISO);h4_barra(F,'#5f9a62',[c,h,p],[c,h,q],.22,ZINC);for(const[u,v,k]of[[a0,b1,p],[a1,b1,p],[a0,b0,q],[a1,b0,q]])h4_barra(F,'#5f9a62',[u,y+.03,v],[c,h,k],.14,ZINC)}
 /* setos */
 h4_b(F,'#9fae9c',1.6,0,-1.2,2.8,.3,.9,CONC);F.ch(1.6,-1.2,2.8,.9);h4_b(F,'#9fae9c',12,0,-.45,7,.25,.5,CONC);F.ch(12,-.45,7,.5);const n=BAJO?3:7;for(let i=0;i<n;i++){F.ma(.5+i*2.3/n,.62,-1.2+(i%2)*.2,.55,i%3?'#55783a':'#6d8a40',5);F.ma(8.9+i*6.4/n,.5,-.48,.42,i%2?'#55783a':'#7a5a4a',5)}}

/* 9. Tu Optica: esquina de la 17 con la 4, un piso, chaflan de vidrio */
function h4_optica(){h4_T=LISO;const F=h4_F('o',-5.2),L=10,D=10.5,B='#eceae2',ch=2.1,G=h4_sub(F,0,0,Math.PI/2);/* G: Calle 17, a de 0 (esquina) a D hacia adentro */
 F.ch(-L/2-ch/2,-D/2,L-ch,D);F.ch(-ch/2,-D/2-ch/2,ch,D-ch);{const C0=h4_sub(F,-ch/2,-ch/2,Math.PI/4);C0.ch(0,-.75,ch*1.41,1.5)}
 h4_muro(F,B,-L,-ch,-.3,3,0,[[-9.6,-7.9,0,2.3,.12,'c','#3f7a4a'],[-7.4,-6.2,0,2.35,.25,'v','#c9b8b0'],[-5.4,-3.2,.35,2.35,.15,'v','#7f9fb0'],[-9,-8.2,2.5,2.8,.1,'n'],[-6.8,-6,2.5,2.8,.1,'n'],[-4.6,-3.8,2.5,2.8,.1,'n']]);
 h4_muro(G,B,ch,D,-.3,3,0,[[2.5,3.7,.05,2.35,.2,'v'],[6,6.9,0,2.2,.12,'m','#5a3a30'],[7.4,8.3,0,2.2,.12,'m','#5a3a30'],[9,9.9,0,2.2,.12,'m','#4a3a34']]);
 F.q(B,[-L,-.3,-D],[-L,-.3,0],[-L,3.4,0],[-L,3.4,-D],LISO);h4_c(h4_sub(F,-L/2,-D,Math.PI),'#a9573c',-L/2,L/2,-.3,3.4,0,LADR);
 const C=h4_sub(F,-ch/2,-ch/2,Math.PI/4),k=ch*.7071;h4_muro(C,B,-k,k,-.3,3,0,[[-1.2,1.2,0,2.4,.2,'v','#3a4a50']]);h4_piso(F,'#b4614a',-ch,0,-ch,0,.02,TABL);
 /* tablero blanco del aviso */
 h4_b(F,'#f6f6f2',-2.9,2.8,.86,4.2,1,.12,LISO);h4_b(C,'#f6f6f2',0,2.8,1.74,1.75,1,.12,LISO);h4_b(G,'#f6f6f2',2.3,2.8,.86,3,1,.12,LISO);const g=['#f6f6f2','#2f7a3f'];F.l('Tu Óptica',2.5,.72,...g,-3.6,3.3,.93);C.l('Tu Óptica',1.6,.5,...g,0,3.3,1.81);G.l('Tu Óptica',1.6,.6,...g,1.75,3.3,.93);
 for(const[X,a,s]of[[F,-1.6,.36],[G,3.15,.25]])for(const e of[-1,1]){h4_ov(X,'#2b2f6a',a+e*s*1.12,3.3,.935,s,s*.72);h4_ov(X,'#dfe6ee',a+e*s*1.12,3.3,.945,s*.74,s*.5)}
 /* techo de zinc a cuatro aguas bajas, con laminas viejas */
 const y=3.2,o=.75,x0=-L-.1,x1=o,b1=o,b0=-D-.2,h=4.6,p=[-5.6,h,-5.2],q=[-4.6,h,-5.2],n=BAJO?3:7,mz=(A,B,U,V,cs)=>{for(let i=0;i<n;i++){const t=(P,Q,s)=>P.map((v,j)=>v+(Q[j]-v)*s);F.q(cs[i%cs.length],t(A,B,i/n),t(A,B,(i+1)/n),t(U,V,(i+1)/n),t(U,V,i/n),ZINC)}},E1=[x1-1.2,y,b1],E2=[x1,y,b1-1.2],zc=['#9b8f83','#8d9698','#b0aca2'];
 mz([x0,y,b1],E1,p,q,zc);F.t('#8d9698',E1,E2,q,ZINC);mz(E2,[x1,y,b0],q,q,zc);F.t('#8a5a42',[x1,y,b0],[x0,y,b0],q,ZINC);F.t('#8a5a42',[x0,y,b0],p,q,ZINC);F.t('#9b8f83',[x0,y,b0],[x0,y,b1],p,ZINC);
 h4_cielo(F,'#8a7a66',x0,-.4,-.3,b1,y-.04,MADE);h4_cielo(F,'#8a7a66',-1.4,x1,b0,-.5,y-.04,MADE);h4_barra(F,'#6e6862',[x0,y-.05,b1],E1.map((v,i)=>i===1?y-.05:v),.12);h4_barra(F,'#6e6862',E1.map((v,i)=>i===1?y-.05:v),E2.map((v,i)=>i===1?y-.05:v),.12);h4_barra(F,'#6e6862',E2.map((v,i)=>i===1?y-.05:v),[x1,y-.05,b0],.12);
 h4_b(F,'#a9573c',-8.5,3.2,-7,2.6,1.9,3,LADR);F.q('#8a5a42',[-10,5,-5.2],[-7,5,-5.2],[-7,5.6,-8.8],[-10,5.6,-8.8],ZINC);
 /* anden de ladrillo, bolardos amarillos, aviso de piso, maniqui */
 h4_tabl(F,-L,.2,.02,1.5,.03,.5);for(const[a,b]of[[-1.2,1.45],[.35,.95],[1.35,-1]]){F.p(TUBO,'#d8a81e',a,.42,b,.13,.85,.13);F.p(TUBO,'#26282a',a,.6,b,.135,.1,.135);F.ch(a,b,.16,.16)}
 h4_b(F,'#26282a',-2.5,.05,.7,.62,1.1,.06,LISO);h4_c(F,'#f1f0ea',-2.76,-2.24,.15,1.1,.735,LISO);h4_ov(F,'#8a8f92',-2.5,.65,.745,.18,.28);F.ch(-2.5,.7,.62,.12);h4_c(G,'#f4f5f2',2.7,3.5,.6,2,-.18,LISO);h4_ov(G,'#5a6a78',3.1,1.3,-.17,.3,.45);
 for(let i=0;i<2;i++){const a=-7.1+i*.55;h4_ov(F,'#c23a5a',a,1.25,-.2,.16,.36);h4_ov(F,'#d8b090',a,1.78,-.2,.09,.12)}h4_b(F,'#e9c93a',-4.6,1.75,-.13,1,.26,.02,LISO);h4_T=PANE}

function h4_andenes(){const an=(F,a0,a1,b0,b1)=>{const c='#b4aea1',y=.012;h4_piso(F,c,a0,a1,b0,b1,y,CONC);h4_c(F,'#a8a194',a0,a1,-.3,y,b1,CONC);F.q('#a8a194',[a0,-.3,b0],[a0,-.3,b1],[a0,y,b1],[a0,y,b0],CONC);F.q('#a8a194',[a1,-.3,b1],[a1,-.3,b0],[a1,y,b0],[a1,y,b1],CONC)};
 an(h4_F('p',5.2),-ANDEN,4,0,ANDEN);an(h4_F('p',5.2),-ANDEN,0,-6,0);an(h4_F('p',57.5),-4,4.7,0,ANDEN);an(h4_F('n',0),0,12,0,ANDEN);an(h4_F('o',-5.2),-5,ANDEN,0,ANDEN);an(h4_F('o',-5.2),0,ANDEN,-6,0)}
function ladoCra4(){h4_andenes();const a=pu_det,b=pu_dr;pu_det=pu_dr=!BAJO;h4_construcciones();h4_agrario();h4_d1();h4_coches();h4_machetico();h4_bogota();h4_ermita();h4_casaverde();h4_optica();{const q=h4_M('p',21,.5);LUGAR.agrario=[q[0],q[1]]}pu_det=a;pu_dr=b}
