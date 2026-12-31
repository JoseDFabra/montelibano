/* ---- pasaje peatonal de la Calle 17, catedral de la Santa Cruz y parque (encargado L) ---- */
const PEATONAL=[[[7.1,27.3],[58.6,70.9]]];
/* marco del pasaje: a = metros a lo largo (Cra 5 -> Cra 6), b = metros hacia la catedral */
const pz_O=[7.1,27.3],pz_U=(()=>{const[a,b]=PEATONAL[0],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]})(),pz_R=Math.atan2(-pz_U[1],pz_U[0]);
const pz_W=(u,v)=>[pz_O[0]+pz_U[0]*u-pz_U[1]*v,pz_O[1]+pz_U[1]*u+pz_U[0]*v];
RESERVA.push([[6.5,-5.2],[62.1,-5.2],[62.1,5],[61.2,14.2],[47,14.2],[32,44],[12.2,44],[8.7,20.5],[6.5,3]].map(q=>pz_W(...q)),[[20.4,-15.4],[61.3,-15.4],[61.3,-5.2],[20.4,-5.2]].map(q=>pz_W(...q)));
const pz_AD=typeof ADOQ!=='undefined'?ADOQ:TABL,pz_GR=['#88837a','#7d7870','#8f8a80','#837d74','#777269'],pz_CR='#e6cbb3',pz_BL='#f4f1ea',pz_NE='#25282a',pz_AM='#e8b21f';
const pz_ang=(x,z)=>((Math.atan2(-z,x)+Math.PI)%Math.PI)/Math.PI*255;
/* cara con normal deseada n (en el marco F): se ordena sola */
function pz_q(F,c,a,b,d,e,n,ti,oc){let k=nor_(a,b,d);if(Math.abs(k[0])+Math.abs(k[1])+Math.abs(k[2])<2)k=nor_(a,d,e);k[0]*n[0]+k[1]*n[1]+k[2]*n[2]>=0?F.q(c,a,b,d,e,ti,oc):F.q(c,e,d,b,a,ti,oc&&[oc[3],oc[2],oc[1],oc[0]])}
/* poligono plano hacia arriba, puntos del mundo [x,z] */
function pz_pol(c,Q,h,ti){let x=0,z=0;for(const q of Q){x+=q[0]/Q.length;z+=q[1]/Q.length}const p=q=>[q[0],alt(q[0],q[1])+h,q[1]];for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length],s=(a[0]-x)*(b[1]-z)-(a[1]-z)*(b[0]-x)>0;tri(c,p([x,z]),p(s?b:a),p(s?a:b),ti)}}
const pz_piso4=(c,a,b,d,e,h,ti)=>{const p=q=>[q[0],alt(q[0],q[1])+h,q[1]];su_piso(c,p(a),p(b),p(d),p(e),ti)};
/* anillo dibujado en el piso */
function pz_aro(c,x,z,r,g,h,n=12){for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(t,q)=>[x+Math.sin(t)*q,z+Math.cos(t)*q];pz_piso4(c,p(a,r-g),p(b,r-g),p(b,r),p(a,r),h,LISO)}}
/* arbol tupido: mango (grande) o ficus del pasaje */
function pz_arbol(x,z,R,h,cs,y0=.17,man=true){const y=alt(x,z)+y0,n=man?7:5,k=BAJO?5:8,g=man?.62:.34,f=r2()*6;pon(TRONCO,'#54463a',x,y+h*.42,z,f,g,h*.95,g,.05,CORTEZA);pon(CONO,'#54463a',x,y+.1,z,f,g*2,.7,g*2,0,CORTEZA);
 for(let i=0;i<4;i++){const a=f+i*1.57;pon(pu_PALO,'#54463a',x+Math.sin(a)*R*.2,y+h*1.05,z+Math.cos(a)*R*.2,a,g*.5,h*.75,g*.5,.75,CORTEZA)}
 const cy=y+h+R*.45,L=(a,q,yy,e)=>su_lobo(x+Math.sin(a)*q,y+yy,z+Math.cos(a)*q,e,e*.78,pic2(cs),k,x,cy,z);
 for(let i=0;i<n;i++)L(f+i*6.283/n,R*.6,h+R*(.12+r2()*.12),R*.5);for(let i=0;i<3;i++)L(f+.7+i*2.09,R*.34,h+R*.55,R*.5);L(0,0,h+R*.86,R*.46);
 if(man&&!BAJO)for(let i=0;i<3;i++){const a=r2()*6.28,q=R*(.6+r2()*.35);pon(BOL12,pic2(['#d9a02c','#8aa03a','#c9672c']),x+Math.sin(a)*q,y+h-R*.2+r2()*.6,z+Math.cos(a)*q,a,.07,.1,.07)}
 su_copas.push([x,z,R*1.05,h+R*.5]);SOMBRAS.push([x,z,R*1.05])}
const pz_MANGO=['#355a2a','#3f662e','#2f5224','#4a7033'],pz_FICUS=['#567c34','#648a3c','#4b7030'];
/* matica con flores, y = altura de la tierra */
function pz_flor(x,y,z,s,cs,n=2){const p=su_pal(pic2(['#446630','#50743a','#3d5e2c'])),a=r2()*3.1,t=(c,b,h,w,l,d)=>{const u=Math.cos(b)*w,v=Math.sin(b)*w,q=Math.cos(b+1.57)*d,e=Math.sin(b+1.57)*d;carta(HOJ.hoja,c,x+q,y+h,z+e,u,0,v,-q*.5,l,-e*.5,q,.9,e,.6)};
 for(let i=0;i<2;i++)t(p[1+i],a+i*1.6,.3*s,.62*s,.48*s,.16*s);for(let i=0;i<2;i++)t(pic2(cs),a+.5+i*2.3,(.52+r2()*.1)*s,.34*s,.27*s,.24*s)}
const pz_ROJ=['#d2331f','#e04a2a','#c4281e'],pz_AMA=['#f0c21c','#f7d23a','#e8b010'];
/* reja negra de A a B en el marco F */
function pz_reja(F,A,B,y,h=.95,paso=.3){const L=Math.hypot(B[0]-A[0],B[1]-A[1]),r=Math.atan2(-(B[1]-A[1]),B[0]-A[0]),mx=(A[0]+B[0])/2,mz=(A[1]+B[1])/2,n=Math.round(L/(BAJO?.5:paso));for(const e of[.18,.86])F.p(UNO,pz_NE,mx,y+h*e,mz,L,.035,.03,r,0,LISO);for(let i=0;i<=n;i++){const t=i/n,x=A[0]+(B[0]-A[0])*t,z=A[1]+(B[1]-A[1])*t;for(const g of[0,Math.PI])F.p(pu_CARA,pz_NE,x,y+h/2,z,.028,h*(i%6?1:1.12),1,r+g,0,LISO)}}
function pz_muro(F,A,B,h,g,c,ti=CONC,y=0){const L=Math.hypot(B[0]-A[0],B[1]-A[1]);F.p(UNO,c,(A[0]+B[0])/2,y+h/2,(A[1]+B[1])/2,L+g*.9,h,g,Math.atan2(-(B[1]-A[1]),B[0]-A[0]),0,ti)}
const pz_choca=(F,A,B,g)=>{const p=F.w(...A),q=F.w(...B);choca((p[0]+q[0])/2,(p[1]+q[1])/2,Math.hypot(p[0]-q[0],p[1]-q[1])+.1,g,Math.atan2(-(q[1]-p[1]),q[0]-p[0]))};
/* celosia de circulos: bloques con aro y cruz. pt(x,y,e) da el punto; n = normal */
function pz_celosia(F,pt,n,x0,x1,y0,y1){const c=pz_LA,N=Math.max(1,Math.round((x1-x0)/.84)),M=Math.max(1,Math.round((y1-y0)/.8)),a=(x1-x0)/N,b=(y1-y0)/M,k=BAJO?6:8,Q=(p,q,r,s,e)=>pz_q(F,c,pt(p[0],p[1],e),pt(q[0],q[1],e),pt(r[0],r[1],e),pt(s[0],s[1],e),n,LISO);
 pz_q(F,'#4a3a32',pt(x0,y0,-.12),pt(x1,y0,-.12),pt(x1,y1,-.12),pt(x0,y1,-.12),n,LISO);
 for(let i=0;i<=N;i++){const x=x0+i*a;Q([x-.035,y0],[x+.035,y0],[x+.035,y1],[x-.035,y1],.05)}for(let j=0;j<=M;j++){const y=y0+j*b;Q([x0,y-.035],[x1,y-.035],[x1,y+.035],[x0,y+.035],.05)}
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){const x=x0+(i+.5)*a,y=y0+(j+.5)*b,p=(t,r)=>[x+Math.sin(t)*r*a,y+Math.cos(t)*r*b];for(let q=0;q<k;q++){const t=q/k*6.2832,u=(q+1)/k*6.2832;Q(p(t,.35),p(u,.35),p(u,.48),p(t,.48),.03)}Q([x-.04,y-b*.4],[x+.04,y-b*.4],[x+.04,y+b*.4],[x-.04,y+b*.4],.02);Q([x-a*.4,y-.04],[x+a*.4,y-.04],[x+a*.4,y+.04],[x-a*.4,y+.04],.02)}}
/* ---- catedral, en el marco G del pasaje ---- */
const pz_LA='#c4683f';/* celosias y borde del techo de la catedral: naranja ladrillo (fotos de su ficha, jul-2021; en 2013 era crema) */
function pz_catedral(G){const Q=[[10,20.5],[17,12.5],[31,6.7],[46,5.3]],K=[[12.6,42],[18.7,42.6],[24.9,43.2],[31,43.6]],hv=5,hp=7.3,vb=5,rb=6.7,Y=.32,md=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],G3=(q,y)=>[q[0],y,q[1]];
 /* aleros */
 const VO=[[9,18.7],[16.2,10.9],[30.5,5],[46.9,3.9]],KO=[[11.6,42.4],K[1],K[2],[32,44]],UP=[0,1,0],DN=[0,-1,0];
 const tramo=(P,R2)=>{const L=Math.hypot(R2[0]-P[0],R2[1]-P[1]),d=[(R2[0]-P[0])/L,(R2[1]-P[1])/L];let n=[-d[1],d[0]];if((P[0]-24)*n[0]+(P[1]-28)*n[1]<0)n=[-n[0],-n[1]];return{L,d,n:[n[0],0,n[1]],an:Math.atan2(-d[1],d[0]),pt:(x,y,e=0)=>[P[0]+d[0]*x+n[0]*e,y,P[1]+d[1]*x+n[1]*e]}};
 const caja=(t,c,x,y,w,h,g,e=0,ti=LISO)=>{const p=t.pt(x,y,e);G.p(UNO,c,p[0],p[1],p[2],w,h,g,t.an,0,ti)};
 for(let i=0;i<3;i++){const t=tramo(Q[i],Q[i+1]),L=t.L,top=x=>hv+(hp-hv)*(1-Math.abs(2*x/L-1))-.1,wo=i===0?6.2:i===1?6.6:7.4,a=(L-wo)/2,b=a+wo,m=md(Q[i],Q[i+1]),MO=md(VO[i],VO[i+1]),kb=md(K[i],K[i+1]),pu=i!==1;
  const cara=(c,x0,x1,y0,ya,yb,ti=LISO)=>{pz_q(G,c,t.pt(x0,y0),t.pt(x1,y0),t.pt(x1,yb),t.pt(x0,ya),t.n,ti);pz_q(G,'#d9d3c8',t.pt(x0,y0,-.25),t.pt(x1,y0,-.25),t.pt(x1,yb,-.25),t.pt(x0,ya,-.25),t.n.map(q=>-q),ti)};
  cara(pz_BL,0,a,-.1,top(0),top(a));cara(pz_BL,b,L,-.1,top(b),top(L));const yc=Math.min(top(a),top(b))-.12;cara(pz_LA,a,L/2,yc,top(a),top(L/2));cara(pz_LA,L/2,b,yc,top(L/2),top(b));
  caja(t,pz_LA,L/2,3.42,wo+.3,.3,pu?.4:1.1,pu?0:.35);pz_celosia(G,t.pt,t.n,a+.2,b-.2,3.58,yc);
  for(const x of[a,b])caja(t,pz_LA,x,(top(x)-.1)/2,.5,top(x),.55,.02);for(const x of[.25,L-.25])caja(t,pz_LA,x,hv/2,.55,hv,.5,.02);
  if(pu){/* puerta ancha abierta: hojas plegadas adentro y grada */
   for(const[x,s]of[[a+.35,1],[b-.35,-1]])for(let k=0;k<3;k++)caja(t,'#2b2320',x+s*k*.16,1.8,.06,2.95,1,-.75,MADE);for(let k=0;k<2;k++)caja(t,'#c9c4b8',L/2,.08+k*.13,wo+.5-k*.2,.17+k*.02,1-k*.42,.45-k*.18,CONC)}
  else cara(pz_BL,a,b,-.1,3.4,3.4);
  /* faja del techo, cielo raso y lamina */
  for(const[A,B,a2,b2]of[[VO[i],MO,Q[i],m],[MO,VO[i+1],m,Q[i+1]]]){const ya=A===MO?hp:hv,yb=B===MO?hp:hv,no=t.n;pz_q(G,pz_LA,G3(A,ya-.42),G3(B,yb-.42),G3(B,yb+.16),G3(A,ya+.16),no,LISO);pz_q(G,'#d98a63',G3(A,ya-.42),G3(B,yb-.42),G3(b2,yb-.1),G3(a2,ya-.1),DN,LISO,[.7,.7,.55,.55]);
   const u=A===MO?[kb,KO[i+1]]:[KO[i],kb],yu=A===MO?[rb,vb]:[vb,rb];pz_q(G,'#b9b2a8',G3(A,ya+.16),G3(B,yb+.16),G3(u[1],yu[1]+.12),G3(u[0],yu[0]+.12),UP,CONC);
   pz_q(G,'#c2b296',G3(a2,ya-.1),G3(b2,yb-.1),G3(u[1],yu[1]),G3(u[0],yu[0]),DN,ZINC,[1,1,.8,.8])}
  for(const[x0,x1]of pu?[[0,a],[b,L]]:[[0,L]]){const p=t.pt(x0,0),q=t.pt(x1,0);pz_choca(G,[p[0],p[2]],[q[0],q[2]],.6)}}/* las puertas quedan libres: adentro sigue 24-iglesias.js */
 /* costado sobre la Carrera 5 */
 {const t=tramo(Q[0],K[0]),L=t.L,h=hv-.1,ne=t.n.map(q=>-q);const mu=(c,x0,x1,y0,y1)=>pz_q(G,c,t.pt(x0,y0),t.pt(x1,y0),t.pt(x1,y1),t.pt(x0,y1),t.n,LISO);mu(pz_BL,0,L,-.1,2.75);mu(pz_LA,0,L,2.75,2.95);mu(pz_LA,0,L,4.6,h);
  for(const[a,b]of[[.6,6.9],[7.3,13.6],[14,20.9]]){pz_celosia(G,t.pt,t.n,a,b,2.95,4.6)}for(const x of[.3,7.1,13.8,L-.3])caja(t,pz_LA,x,h/2,.45,h,.3,.05);
  pz_q(G,'#d9d3c8',t.pt(0,0,-.2),t.pt(L,0,-.2),t.pt(L,h,-.2),t.pt(0,h,-.2),ne,LISO);for(let i=0;i<5;i++)caja(t,'#c4bcab',3+i*3.8,3,1,1.5,.05,-.24,CORT);
  pz_q(G,pz_LA,G3(VO[0],hv-.42),G3(KO[0],vb-.42),G3(KO[0],vb+.14),G3(VO[0],hv+.16),t.n,LISO);pz_q(G,'#d98a63',G3(VO[0],hv-.42),G3(KO[0],vb-.42),G3(K[0],vb-.1),G3(Q[0],hv-.1),DN,LISO,[.7,.7,.5,.5]);
  const p=t.pt(0,0,.1),q=t.pt(L,0,.1);/* muro bajo, reja y matas */
  const A=[8.95,20.6],B=[11.45,41.6];pz_muro(G,A,B,.34,.2,'#dedacf');pz_reja(G,A,B,.3);pz_choca(G,[A[0]+.6,A[1]],[B[0]+.6,B[1]],1.4);for(let i=0;i<9;i++){const u=.05+i*.11,w=G.w(A[0]+.7+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u);pz_pasto(w)}pz_q(G,'#7c6547',[A[0],.1,A[1]],[B[0],.1,B[1]],[q[0],.1,q[2]],[p[0],.1,p[2]],UP,TIER)}
 /* costado sureste y fondo */
 {const t=tramo(Q[3],K[3]),L=t.L,h=hv-.1;pz_q(G,pz_BL,t.pt(0,-.3),t.pt(L,-.3),t.pt(L,h),t.pt(0,h),t.n,LISO);pz_q(G,'#d9d3c8',t.pt(0,0,-.2),t.pt(L,0,-.2),t.pt(L,h,-.2),t.pt(0,h,-.2),t.n.map(q=>-q),LISO);for(let i=0;i<6;i++){caja(t,'#33454f',4+i*6.3,3.4,2,1.2,.1,.02,VIDR);caja(t,pz_LA,1+i*6.3,h/2,.4,h,.3,.05)}pz_q(G,pz_LA,G3(VO[3],hv-.42),G3(KO[3],vb-.42),G3(KO[3],vb+.14),G3(VO[3],hv+.16),t.n,LISO);const p=t.pt(0,0),q=t.pt(L,0);pz_choca(G,[p[0],p[2]],[q[0],q[2]],.6);
  for(let i=0;i<3;i++){const s=tramo(K[i],K[i+1]),M=s.L/2;for(const[x0,x1,ya,yb]of[[0,M,vb,rb],[M,2*M,rb,vb]]){pz_q(G,pz_BL,s.pt(x0,-.3),s.pt(x1,-.3),s.pt(x1,yb),s.pt(x0,ya),s.n,LISO);pz_q(G,'#cfc4b4',s.pt(x0,0,-.2),s.pt(x1,0,-.2),s.pt(x1,yb,-.2),s.pt(x0,ya,-.2),s.n.map(q=>-q),LISO)}}pz_choca(G,K[0],K[3],.6)}
 /* adentro: piso, bancas, baranda, altar, cerchas */
 AOV=.95;const Z=Y-.02;ANG=pz_ang(...pz_U);for(const[a,b,c,d]of[[Q[0],Q[1],K[1],K[0]],[Q[1],Q[2],K[2],K[1]],[Q[2],Q[3],K[3],K[2]]])pz_q(G,'#b9b2a4',G3(a,Z),G3(b,Z),G3(c,Z),G3(d,Z),UP,TABL);ANG=0;
 const ban=(u,v,w)=>{const c='#7a4a2c',a=u-w/2,b=u+w/2;G.q(c,[a,Y+.44,v+.2],[b,Y+.44,v+.2],[b,Y+.44,v-.22],[a,Y+.44,v-.22],MADE);G.q(c,[a,Y+.36,v+.2],[b,Y+.36,v+.2],[b,Y+.44,v+.2],[a,Y+.44,v+.2],MADE);G.q(c,[a,Y+.44,v-.22],[b,Y+.44,v-.22],[b,Y+.95,v-.28],[a,Y+.95,v-.28],MADE);G.q(c,[b,Y+.2,v-.26],[a,Y+.2,v-.26],[a,Y+.95,v-.3],[b,Y+.95,v-.3],MADE);for(const x of[a,b])for(const g of[-1,1])G.p(pu_CARA,'#2f1c12',x,Y+.45,v-.05,.55,.9,1,g*1.5708,0,MADE)};
 for(let i=0;i<(BAJO?8:15);i++){const v=13+i*(BAJO?2.6:1.4);if(v>21)ban(16.2,v,6);ban(24.3+(v<16?1.5:0),v,v<16?5:7);if(v<26)ban(33.2,v,6.4)}
 for(let i=0;i<6;i++){const v=12+i*5,t0=(v-5.3)/38.3,x1=46-15*t0-.3,x0=v<12.5?19.2:v<20.5?17.7-(v-12.5)*.87:10.3+(v-20.5)*.12,w=x1-x0,c=(x0+x1)/2;for(const y of[4.35,4.95])G.p(UNO,'#77695a',c,y,v,w,.09,.09,0,0,LISO);const n=Math.round(w/3);if(!BAJO)for(let k=0;k<n;k++)G.p(pu_CARA,'#77695a',x0+(k+.5)*w/n,4.65,v,.05,.95,.05,0,0,LISO)}
 pz_reja(G,[13,36.8],[21,37.2],Y,.8,.3);pz_reja(G,[24,37.3],[32.5,37.6],Y,.8,.3);G.p(UNO,'#b9b2a4',22.5,Y+.2,40.4,12,.4,4,0,0,CONC);G.p(UNO,'#efeae0',22.5,Y+.9,40.2,2.8,1,.9,0,0,CONC);/* cruz, vitral y marmol del fondo: 24-iglesias.js */AOV=1;
 /* Cristo de brazos abiertos y cruz sobre el techo */
 {const m=md(VO[1],VO[2]),x=m[0]+.3,z=m[1]+1.3,b=hp+.1,k='#c9c7c0',a=Math.atan2(-(Q[2][1]-Q[1][1]),Q[2][0]-Q[1][0])+Math.PI,s=Math.sin(a),c=Math.cos(a),e=(g,u,y,w,sx,sy,sz,rx=0,rr=0)=>G.p(g,k,x+u*c+w*s,b+y,z-u*s+w*c,sx,sy,sz,a+rr,rx,CONC);
  e(UNO,0,.2,0,.8,.45,.8);e(TRONCO,0,1.15,0,.62,1.6,.5);e(pu_ESF,0,1.95,0,.31,.42,.21);e(pu_ESF,0,2.52,.03,.145,.19,.16);e(pu_ESF,0,2.5,-.05,.17,.23,.15);e(TUBO,0,2.32,0,.14,.2,.14);
  for(const i of[-1,1]){e(pu_ESF,i*.32,2.16,0,.16,.13,.14);for(let j=0;j<4;j++)e(BOL12,i*(.45+j*.17),2.2+j*.1,.02,.15,.1-j*.012,.09);e(pu_ESF,i*1.08,2.57,.02,.08,.09,.05);e(pu_ESF,i*.55,2.05,0,.2,.16,.07)}
  const q=[(VO[1][0]+Q[1][0])/2,Q[1][1]+1.6];G.p(UNO,'#8d8c88',q[0],hv+1,q[1],.13,2,.13,a,0,LISO);G.p(UNO,'#8d8c88',q[0],hv+1.45,q[1],1.15,.13,.13,a,0,LISO);G.p(UNO,'#b9b5ab',q[0],hv+.2,q[1],.9,.35,.6,a,0,CONC)}
 /* jardinera con flores rojas y reja, frente al segundo tramo; y otra chica al final */
 for(const J of[[[17.4,4.95],[29.6,4.95],[29.9,6.9],[17.9,11.9]],[[43.6,3.9],[46.6,3.9],[46.6,5.1],[43.6,5.3]]]){pz_q(G,'#6b5138',...J.map(q=>G3(q,.4)),UP,TIER);const m=[(J[0][0]+J[2][0])/2,(J[0][1]+J[2][1])/2];for(const[a,b]of[[J[3],J[0]],[J[0],J[1]],[J[1],J[2]]]){pz_muro(G,a,b,.48,.22,'#d6d2c8');pz_reja(G,a,b,.46,.85);pz_choca(G,a,b,.35)}
  const n=J[1][0]-J[0][0]>5?34:4;for(let i=0;i<(BAJO?n/2:n);i++){const s=r2(),t=.08+r2()*.84,A=[J[0][0]+(J[1][0]-J[0][0])*s,J[0][1]],B=[J[3][0]+(J[2][0]-J[3][0])*s,J[3][1]+(J[2][1]-J[3][1])*s-.7],w=G.w(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t+.25);pz_flor(w[0],G.y0+.4,w[1],.85+r2()*.5,pz_ROJ,5)}}
 LUGAR.catedral=G.w(24,26);for(const[u,v,w,d]of[[22.5,31,21,24],[31.5,14.5,25,11],[14.5,20,9,9]]){const p=G.w(u,v);pu_ocupa(p[0],p[1],G.r,w,d,'catedral').h=5.4}{const p=G.w(26.5,25);pu_ocupa(p[0],p[1],G.r,35,38,'catedral').h=0}}
const pz_pasto=w=>su_pasto(w[0],alt(...w)+.2,w[1],.35+r2()*.35,pic2(['#5f7638','#4f6c32']));
/* maniqui con ropa */
function pz_mani(F,a,b,c,c2,y=.1){const e=(g,k,h,sx,sy,sz)=>F.p(g,k,a,y+h,b,sx,sy,sz,0,0,LISO);e(TUBO,'#9a9a98',.25,.05,.5,.05);e(TUBO,'#9a9a98',.03,.36,.04,.36);e(TRONCO,c2,.78,.36,.62,.24);e(BOL12,c,1.24,.2,.33,.14);e(TUBO,'#e2c4a6',1.58,.1,.16,.1);e(BOL12,'#e2c4a6',1.74,.09,.13,.1);for(const s of[-1,1])F.p(TUBO,'#e2c4a6',a+s*.24,y+1.16,b,.08,.55,.08,0,0,LISO)}
/* local del costado norte. u0 = inicio, w = frente */
function pz_local(u0,w,o){const d=10,p=pz_W(u0+w/2,-5.2-d/2),F=pu_F(p[0],p[1],pz_R),h=o.h||3.6,H=o.p2?h+3:h+.55,z=d/2,W=w-.7;pu_ocupa(p[0],p[1],pz_R,w,d,'local').h=H;F.ch(0,0,w,d);
 F.p(pu_MURO,o.c,0,H/2-.2,0,w-.03,H+.4,d,0,0,PANE);F.p(pu_TAPA,'#bdb6a8',0,H+.06,0,w+.05,.16,d+.1,0,0,CONC);if(o.p2){F.p(UNO,'#e5dfd2',0,h+.05,z+.4,w,.18,1,0,0,CONC);const n=Math.round(w/.4);for(let i=0;i<=n;i++)F.p(pu_CARA,o.r||pz_NE,-w/2+i*w/n,h+.6,z+.86,.03,.9,1,0,0,LISO);F.p(UNO,o.r||pz_NE,0,h+1.08,z+.86,w,.06,.06,0,0,LISO);pu_ventana(F,w*.22,h+1.6,z,1.7,1.2,false);pu_panel(F,'#5a3a24',-w*.22,h+1.2,z+.02,1,2.1,MADE,.6);F.p(UNO,'#e8e6e0',-w*.02,h+2.1,z+.2,.8,.55,.35,0,0,LISO);if(o.te){F.p(prisma,'#8a5a42',0,H+.1,0,w+.6,1.3,d+1.6,0,0,ZINC)}else pu_tanque_(F,w*.25,H+.1,-2)}
 for(const e of[-1,1])F.p(UNO,o.k||o.c,e*(w/2-.18),h/2,z+.1,.36,h,.25,0,0,PANE);F.p(UNO,o.k||o.c,0,h-.45,z+.1,w-.05,.9,.24,0,0,PANE);
 const n=o.v.length,b=W/n;o.v.forEach((t,i)=>{const a=-W/2+b*(i+.5),q=b-.16,y1=h-.95;if(t==='c'){pu_panel(F,o.co||'#a9b0b2',a,y1/2,z+.02,q,y1,CORT,.6);F.p(UNO,'#7d8280',a,y1-.1,z+.1,q,.2,.2,0,0,LISO)}
  else if(t==='v'){pu_panel(F,'#2f4a58',a,y1/2,z+.02,q,y1,VIDR,.6);for(const e of[-.5,0,.5])F.p(UNO,'#dfe2e0',a+e*q,y1/2,z+.05,.06,y1,.06,0,0,LISO);pz_mani(F,a-q*.25,z+.5,pic2(o.t),pic2(o.t))}
  else{pu_panel(F,'#e2d6c6',a,y1/2,z+.02,q,y1,t==='r'?ROPA:ESTA,.4);if(t==='r'){F.p(TUBO,'#c9ccca',a,1.55,z+.75,.04,q*.8,.04,Math.PI/2,Math.PI/2,LISO);for(let k=0;k<7;k++)F.p(pu_MURO,pic2(o.t),a-q*.36+k*q*.12,1.1,z+.75,.05,.8+r2()*.15,.4,(r2()-.5)*.3,0,LISO);for(const e of[-1,1])F.p(pu_PALO,'#c9ccca',a+e*q*.4,.8,z+.75,.04,1.6,.04)}else{F.p(UNO,'#e9ecec',a-.1,.5,z+.4,q*.7,.9,.45,0,0,LISO);F.p(UNO,'#33454f',a-.1,1.05,z+.4,q*.7,.22,.45,0,0,VIDR);for(let k=0;k<5;k++)F.p(pu_PALO,pic2(o.t),a-q*.32+k*q*.12,1.26,z+.4,.08,.18+r2()*.1,.08)}}});
 if(o.m)for(const a of o.m)pz_mani(F,a,z+1.15,pic2(o.t),pic2(o.t));
 if(o.tol){for(let i=0;i<8;i++){const a=-w/2+i*w/8,e=a+w/8;pz_q(F,i%2?'#f4f0e6':o.tol,[a,h-.95,z+.1],[e,h-.95,z+.1],[e,h-1.35,z+1.45],[a,h-1.35,z+1.45],[0,1,0],LISO);pz_q(F,i%2?'#cfcabf':o.tol,[a,h-.97,z+.1],[e,h-.97,z+.1],[e,h-1.37,z+1.45],[a,h-1.37,z+1.45],[0,-1,0],LISO)}}
 F.l(o.n,Math.min(w-.7,o.n.length*.42+1.2),.72,o.f,o.l,0,h-.46,z+.24)}
function pz_farol(x,z,y=.17){const Y=alt(x,z)+y;pon(TUBO,'#c9c4b8',x,Y+.1,z,0,.5,.22,.5,0,CONC);pon(pu_PALO,'#e0a41c',x,Y+1.75,z,0,.11,3.2,.11,0,LISO);pon(TUBO,'#2f6ea6',x,Y+3.35,z,0,.2,.1,.2,0,LISO);NOL=255;pon(cyl_f,'#cfe3ea',x,Y+3.58,z,0,1,1,1,0,LISO);NOL=0;no_foco(x,Y+3.58,z,NCH.CAL,11,1,1);pon(CONO,'#2f6ea6',x,Y+3.93,z,0,.72,.3,.72,0,LISO);pon(TUBO,'#2f6ea6',x,Y+3.78,z,0,.7,.04,.7,0,LISO);choca(x,z,.3,.3)}
const cyl_f=new T.CylinderGeometry(.25,.13,.4,6);
function pz_bolardos(G,u,L,du=0){let a=null;for(const v of L){if(v===null){a=null;continue}const p=[u+du*v,v];G.p(pu_PALO,pz_AM,p[0],.36,p[1],.28,.74,.28,0,0,LISO);G.p(BOL12,pz_AM,p[0],.73,p[1],.14,.13,.14,0,0,LISO);const w=G.w(...p);choca(w[0],w[1],.3,.3,G.r);
  if(a){const N=BAJO?3:5,c=t=>[a[0]+(p[0]-a[0])*t,.6-.62*t*(1-t),a[1]+(p[1]-a[1])*t],l=Math.hypot(p[0]-a[0],p[1]-a[1]);for(let i=0;i<N;i++){const A=c(i/N),B=c((i+1)/N);const h=.045,t=q=>[q[0],q[1]+h,q[2]];G.q('#d0a02a',A,B,t(B),t(A),LISO);G.q('#d0a02a',B,A,t(A),t(B),LISO)}pz_choca(G,a,p,.12)}a=p}}
/* banca curva de concreto: arco con puntas abiertas */
function pz_banca(F,a,b,r,L=2.6){const n=10,s=Math.sin(r),o=Math.cos(r),P=(i,y,e)=>{const t=i/n*2-1,x=t*L/2,z=.35*t*t,w=.24+.16*t*t,X=x,Z=z+e*w;return[a+X*o+Z*s,y,b-X*s+Z*o]},yt=i=>.47+.1*Math.pow(Math.abs(i/n*2-1),2),yb=i=>{const t=Math.abs(i/n*2-1);return t>.93?0:.34*Math.sqrt(1-t*t)};
 for(let i=0;i<n;i++){const c='#dcdad4';pz_q(F,c,P(i,yt(i),-1),P(i+1,yt(i+1),-1),P(i+1,yt(i+1),1),P(i,yt(i),1),[0,1,0],CONC);for(const e of[-1,1])pz_q(F,c,P(i,yb(i),e),P(i+1,yb(i+1),e),P(i+1,yt(i+1),e),P(i,yt(i),e),[e*s,0,e*o],CONC);pz_q(F,'#a8a59e',P(i,yb(i),-1),P(i+1,yb(i+1),-1),P(i+1,yb(i+1),1),P(i,yb(i),1),[0,-1,0],CONC)}for(const i of[0,n])pz_q(F,'#dcdad4',P(i,0,-1),P(i,0,1),P(i,yt(i),1),P(i,yt(i),-1),[(i?1:-1)*o,0,(i?-1:1)*s],CONC);F.ch(a,b,L,.8)}
function pasajeCatedral(){const s0=sd;sd=4711;const m=pz_W(25,8),G=pu_F(pz_O[0],pz_O[1],pz_R,alt(...m)+HAND-.01),W=pz_W,H=HAND+.012,A5=v=>6.45+Math.max(0,v-2.3)*.121,A6=v=>62.25-Math.max(0,v+1.4)*.063;
 /* pisos: adoquin del paso, tableta a los lados */
 ANG=pz_ang(...pz_U);for(let j=0;j<4;j++){const v0=-3.6+j*1.72,v1=v0+1.72;for(let i=0;i<28;i++){const f=t=>6.4+(62.3-6.4)*t/28;pz_piso4(pz_GR[(i*7+j*3+(r2()*3|0))%5],W(f(i),v0),W(f(i+1),v0),W(f(i+1),v1),W(f(i),v1),H,pz_AD)}}
 for(let i=0;i<28;i++){const f=t=>6.4+(62.3-6.4)*t/28;pz_piso4(i%3?'#b7a898':'#ae8f7a',W(f(i),-5.25),W(f(i+1),-5.25),W(f(i+1),-3.6),W(f(i),-3.6),H,TABL);pz_piso4('#cbc5b7',W(f(i),3.28),W(f(i+1),3.28),W(f(i+1),5.4),W(f(i),5.4),H+.002,TABL)}
 for(const v of[-3.6,3.28]){for(let i=0;i<7;i++){const f=t=>6.4+(62.3-6.4)*t/7;pz_piso4('#8f8b82',W(f(i),v-.11),W(f(i+1),v-.11),W(f(i+1),v+.11),W(f(i),v+.11),H+.008,CONC)}}
 /* atrio con dibujo circular */
 pz_pol('#cdc7b9',[[6.4,5.3],[17.6,5.3],[17.9,12.2],[10.3,20.6],[8.7,20.6]].map(q=>W(...q)),H,TABL);pz_pol('#c7c0b1',[[29.4,5.3],[46.4,5.3],[31,7]].map(q=>W(...q)),H,TABL);
 const en=(u,v,g)=>u>A5(v)+g&&(v<4.8||u<17.3-g)&&(v<12||(u-17.3)*8+(v-12.3)*7<-g*10.6);let fila=0;
 for(let v=4.4;v<20;v+=1.78,fila++)for(let u=7.6+(fila%2)*1.03;u<18;u+=2.06)if(en(u,v,.75)){const p=W(u,v);pz_aro('#8c8980',p[0],p[1],.98,.1,H+.012,BAJO?8:10);if(!BAJO)pz_aro('#9a968c',p[0],p[1],.56,.11,H+.012,8)}
 for(let u=18.3;u<61.5;u+=1.12){const p=W(u,4.05);if(u>43&&u<47.3)continue;pz_aro('#8c8980',p[0],p[1],.5,.06,H+.012,8);if(!BAJO)pz_aro('#9a968c',p[0],p[1],.24,.24,H+.012,4)}
 /* anden de la Carrera 5: tableta clara con dibujo */
 for(let v=-5;v<43;v+=2.4){const a=A5(v)-1.72,b=A5(v+2.4)-1.72;pz_piso4('#cdc7b9',W(a+.2,v),W(a+1.76,v),W(b+1.76,v+2.4),W(b+.2,v+2.4),H,TABL);pz_piso4('#d8d3c6',W(a,v),W(a+.2,v),W(b+.2,v+2.4),W(b,v+2.4),H+.002,CONC);if(v>3)for(const k of[.6,1.8]){const p=W(A5(v+k)-.78,v+k);pz_aro('#8c8980',p[0],p[1],.55,.07,H+.012,8);}}
 ANG=0;
 pz_catedral(G);
 /* entradas con bolardos y cadena; paso libre de 1,25 m entre -0,5 y 1,1 */
 pz_bolardos(G,6.75,[-4.7,-3.3,-1.9,-.5,null,1.1,2.4]);pz_bolardos(G,6.46,[2.4,4.1,5.8,7.5,9.2,10.9,12.6,14.3,16,17.7,19.4].map(v=>v),.121);
 pz_bolardos(G,61.9,[-4.7,-3.3,-1.9,-.5,null,1.1,2.5,3.9]);
 pz_banca(G,10.2,-2.1,.12,3);pz_banca(G,27.2,.1,Math.PI,2.4);pz_banca(G,46.5,.1,Math.PI,2.4);
 for(const[u,v]of[[13.6,-1.1],[24.8,-1.1],[36.4,-1.1],[48.6,-1.1],[58.4,-1.1]])pz_farol(...W(u,v));
 /* arboles en jardineras redondas */
 for(const[u,R,h]of[[17.4,2.7,2.7],[22.2,2.4,2.6],[31.4,2.8,2.8],[40.8,2.6,2.7],[52.6,2.8,2.8]]){const p=W(u,-1.7),n=10;for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+1)/n*6.283;pz_muro(G,[u+Math.sin(a)*1.05,-1.7+Math.cos(a)*1.05],[u+Math.sin(b)*1.05,-1.7+Math.cos(b)*1.05],.42,.17,'#d3cfc4')}pz_pol('#6b5138',Array.from({length:8},(_,i)=>[p[0]+Math.sin(i*.785)*1.02,p[1]+Math.cos(i*.785)*1.02]),HAND+.33,TIER);for(let i=0;i<6;i++){const a=i*1.05;pz_flor(p[0]+Math.sin(a)*.66,G.y0+.32,p[1]+Math.cos(a)*.66,.62,pz_ROJ,3)}pz_arbol(p[0],p[1],R,h,pz_FICUS,.17,false);choca(p[0],p[1],2,2,pz_R)}
 for(const u of[35,44.6,56]){const p=G.w(u,-1.9);G.p(TUBO,'#8f959a',u,.5,-1.9,.42,.8,.42,0,0,ZINC);choca(p[0],p[1],.4,.4)}
 /* locales de colores, costado norte */
 const ro=['#d8342b','#f2efe6','#2f5fa8','#e86aa0','#f0c21c','#3a9a6a','#1d1d22','#8e4fb0'];
 [[20.5,6.4,{c:'#7fc03a',k:'#5fa02c',n:'Variedades',f:'#f7e23a',l:'#b02a20',v:['e','r'],t:ro,tol:'#2f8a3d'}],[26.9,6.6,{c:'#d62a86',k:'#b81e70',n:'Moda y ropa',f:'#ffffff',l:'#c01f74',v:['r','r'],t:ro,m:[-1.5,2.7],p2:1,r:'#f4f0e6'}],[33.5,7,{c:'#f3ead8',k:'#1f2126',n:'Tienda Cosméticos H&M',f:'#1f2126',l:'#f6d2dc',v:['v','e','v'],t:ro,h:3.8}],[40.5,6.4,{c:'#2f86c4',k:'#246c9f',n:'Ropa para toda la familia',f:'#ffd21f',l:'#1b3f94',v:['r','c'],t:ro,m:[-.7],tol:'#c9372c'}],[46.9,7,{c:'#ece2cc',k:'#c98a3c',n:'Calzado y bolsos',f:'#7a2f25',l:'#fff1cf',v:['e','e','c'],t:ro,p2:1,te:1,r:'#8a3a28'}],[53.9,7,{c:'#ef8a2c',k:'#c9661c',n:'Papelería y detalles',f:'#f7f3e6',l:'#1d3f7a',v:['e','c'],t:ro,co:'#5f7f78'}]].forEach(q=>pz_local(...q));
 /* casa cural, entre la catedral y la Carrera 6 */
 {const w=13.4,d=8.4,p=W(47.4+w/2,5.3+d/2),F=pu_F(p[0],p[1],pz_R+Math.PI),z=d/2,h=3.6;pu_ocupa(p[0],p[1],F.r,w,d,'cural').h=4;F.ch(0,0,w,d);F.p(pu_MURO,pz_BL,0,h/2-.2,0,w,h+.4,d,0,0,PANE);const dt=pu_det,dr=pu_dr;pu_det=pu_dr=!BAJO;pu_techo(F,w,d,h,1.5,PU_TEJA,.5,.3);pu_hastial(F,w,d,h,1.5,pz_BL,PANE);F.p(pu_CARA,pz_CR,0,.4,z+.02,w,.8,1,0,0,PANE);pu_puerta(F,0,z,'#5a3a24',1.3);for(const a of[-4.6,-2.4,2.4,4.6])pu_ventana(F,a,1.75,z,1.2,1.3);pu_det=dt;pu_dr=dr}
 for(const[u,v,w,d]of[[34.3,-.1,55.4,10],[12.5,11.5,8,13]]){const p=W(u,v);pu_ocupa(p[0],p[1],pz_R,w,d,'pasaje').h=0}
 sd=s0}
/* ---- parque ---- */
const pz_ex=(p,m,o)=>[p[0]+(p[0]-m[0])*o,p[1]+(p[1]-m[1])*o];
let pz_V=null;
/* altura del piso del parque y del pasaje para el jugador; null = no es aqui */
const pz_den=(P,x,z)=>{let s=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])s=!s}return s};
const pz_PAS=[[4.8,-5.2],[62.3,-5.2],[62.1,5.4],[17,12.6],[8,43],[7,20.5]].map(q=>pz_W(...q));
const altoPlaza=(x,z)=>pz_V&&pz_den(pz_V,x,z)||pz_den(pz_PAS,x,z)?alt(x,z)+HAND+.012:null;
function parquePlaza(){const s0=sd;sd=90210;const A=pu_cruce('Calle 17','Carrera 4'),D=pu_cruce('Calle 18','Carrera 5'),E=pu_cruce('Calle 18','Carrera 4'),B=[5.6,27.5],K=[A,B,D,E],me=[3.5,4.75,3.5,3.5],cx=(A[0]+B[0]+D[0]+E[0])/4,cz=(A[1]+B[1]+D[1]+E[1])/4;
 /* contorno a una distancia q del eje de cada via (positiva hacia adentro) */
 const cont=q=>{const L=K.map((p,i)=>{const r=K[(i+1)%4],l=Math.hypot(r[0]-p[0],r[1]-p[1]),ux=(r[0]-p[0])/l,uz=(r[1]-p[1])/l;let nx=-uz,nz=ux;if((cx-p[0])*nx+(cz-p[1])*nz<0){nx=-nx;nz=-nz}return{x:p[0]+nx*q(i),z:p[1]+nz*q(i),ux,uz}});return L.map((b,i)=>{const a=L[(i+3)%4],k=a.ux*b.uz-a.uz*b.ux,t=((b.x-a.x)*b.uz-(b.z-a.z)*b.ux)/k;return[a.x+a.ux*t,a.z+a.uz*t]})};
 const V=cont(i=>me[i]+ANDEN),Bo=cont(i=>me[i]),Ex=cont(i=>-me[i]),mz=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],P=(u,v)=>mz(mz(V[0],V[1],u),mz(V[3],V[2],u),v),y=HAND;pz_V=Bo;
 const e1=[(V[1][0]-V[0][0]),(V[1][1]-V[0][1])];ANG=pz_ang(e1[0],e1[1]);
 /* calles de adoquin alrededor */
 for(let i=0;i<4;i++){const j=(i+1)%4,L=Math.hypot(Bo[i][0]-Bo[j][0],Bo[i][1]-Bo[j][1]),n=Math.round(L/3),m=3;ANG=pz_ang(Bo[j][0]-Bo[i][0],Bo[j][1]-Bo[i][1]);for(let a=0;a<n;a++)for(let b=0;b<m;b++){const f=(s,t)=>mz(mz(Ex[i],Ex[j],s),mz(Bo[i],Bo[j],s),t);pz_piso4(pz_GR[(a*5+b*3+(r2()*3|0))%5],f(a/n,b/m),f((a+1)/n,b/m),f((a+1)/n,(b+1)/m),f(a/n,(b+1)/m),.079,pz_AD)}
  /* bordillo amarillo gastado y anden */
  const N=Math.round(L/2.2),Q=t=>mz(Bo[i],Bo[j],t),R=t=>mz(V[i],V[j],t);for(let a=0;a<N;a++){const c=pic2(['#d9a521','#e3b02a','#cf9c24','#dcae3c']),p=Q(a/N),q=Q((a+1)/N),r=R(a/N),s=R((a+1)/N),k=.13,pi=mz(p,r,k),qi=mz(q,s,k),g=(w,h)=>[w[0],alt(...w)+h,w[1]],ou=[p[0]-r[0],p[1]-r[1]],F0={q:quad};pz_q(F0,c,g(p,-.02),g(q,-.02),g(q,y+.012),g(p,y+.012),[ou[0],0,ou[1]],CONC);pz_piso4(c,p,q,qi,pi,y+.012,CONC);pz_piso4(pz_GR[(a+i*2)%5],pi,qi,s,r,y+.01,pz_AD)}}
 /* piso del parque */
 ANG=pz_ang(e1[0],e1[1]);const N=16;for(let i=0;i<N;i++)for(let j=0;j<N;j++)pz_piso4(pz_GR[(i*7+j*11+(r2()*3|0))%5],P(i/N,j/N),P((i+1)/N,j/N),P((i+1)/N,(j+1)/N),P(i/N,(j+1)/N),y+.008,pz_AD);
 const c0=P(.5,.5);LUGAR.bolivar=c0;LUGAR.plaza=c0;
 const circ=(R,n)=>Array.from({length:n},(_,i)=>[c0[0]+Math.sin(i/n*6.283)*R,c0[1]+Math.cos(i/n*6.283)*R]);pz_pol('#c9bfae',circ(8.4,28),y+.018,TABL);ANG=0;pz_aro('#a85a42',c0[0],c0[1],8.75,.45,y+.026,28);pz_aro('#a85a42',c0[0],c0[1],5.2,.3,y+.026,24);
 /* jardineras de muro blanco ondulado */
 const S0=(s,t)=>P((s-5.2)/57,(t-5.2)/53),JA=[[[13.5,8.4],[26.5,8.4],[28.3,14],[28.3,22],[25.5,21]],[[8.4,12.2],[11.6,16.2],[8.4,19]],[[8.4,27.2],[19,24.8],[22,28],[21.5,30.2],[8.4,30.2]],[[41.8,13.8],[50,12.8],[43.8,19],[41.4,21]],[[48.7,8.3],[55,8.3],[50.6,11]],[[58.4,12.5],[58.4,18],[54.6,16.8]],[[45.6,26.2],[51,26.6],[58.4,27.4],[58.4,30.2],[45.2,30.2]],[[44.6,35.8],[58.6,35.8],[58.6,40.2],[45,39.4]],[[38.6,45.4],[49.5,54],[38.6,54]],[[27.4,43.4],[27.6,48],[20.6,48.6]],[[8.4,36],[21.8,36],[20.2,38.6],[8.4,48.6]]];
 const PT=[[18,-38],[-16,-28],[30,-20],[4,-46],[-3,3],[14,2]],TR=[];
 JA.forEach((J,ji)=>{let Q=J.map(q=>S0(...q));for(let k=0;k<2;k++)Q=Q.flatMap((a,i)=>{const b=Q[(i+1)%Q.length],t=k?.25:.16;return[mz(a,b,t),mz(a,b,1-t)]});
  let m=[0,0];Q.forEach(q=>{m[0]+=q[0]/Q.length;m[1]+=q[1]/Q.length});const n=Q.length;pz_pol('#647c3e',Q,y+.3,PAST);const am=ji%2;
  for(let i=0;i<n;i++){const a=Q[i],b=Q[(i+1)%n],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.05)continue;const r=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;SUE=y;{const F0={q:quad},g=(p,h,o)=>[p[0]+(p[0]-m[0])*o,y+h,p[1]+(p[1]-m[1])*o],o=.03,ou=[x-m[0],0,z-m[1]];pz_q(F0,'#e9e6de',g(a,-.01,o),g(b,-.01,o),g(b,.44,o),g(a,.44,o),ou,PANE);pz_piso4('#f2f0ea',pz_ex(a,m,o),pz_ex(b,m,o),pz_ex(b,m,-.05),pz_ex(a,m,-.05),y+.44,CONC);pz_q(F0,'#d5d1c6',g(a,.28,-.05),g(b,.28,-.05),g(b,.44,-.05),g(a,.44,-.05),[-ou[0],0,-ou[2]],CONC)}SUE=null;const d=Math.hypot(m[0]-x,m[1]-z),q=(m[0]-x)/d,w=(m[1]-z)/d;choca(x+q*.15,z+w*.15,L+.1,.6,r);
   const nf=Math.max(1,Math.round(L/1.12));for(let k=0;k<nf;k++){const t=(k+.5)/nf,X=a[0]+(b[0]-a[0])*t+q*.7,Z=a[1]+(b[1]-a[1])*t+w*.7;pz_flor(X,y+.3,Z,.95+r2()*.3,(ji+(i*3/n|0))%2?pz_AMA:pz_ROJ,3)}}
  for(let i=0;i<(BAJO?3:10);i++){const q=Q[r2()*n|0],t=r2()*.75;su_pasto(m[0]+(q[0]-m[0])*t,y+.3,m[1]+(q[1]-m[1])*t,.2+r2()*.2,'#7f9048',.24)}TR.push(m)});
 /* mangos */
 for(const[s,t,R]of[[17.5,11.2,3.9],[25,15.6,4.1],[14.6,28,4.3],[44,16.4,3.8],[51,9.4,3],[57,15.8,3.2],[49,28.5,4],[55.6,29,3.7],[49,37.6,4.2],[55.8,38,3.7],[41.4,50.4,4],[25.2,46.6,3.8],[12,39.8,4.4],[17.6,37.4,3.9]]){const p=S0(s,t);pz_arbol(p[0],p[1],R,2.9+R*.12,pz_MANGO,.3);choca(p[0],p[1],.8,.8)}
 /* bancas de concreto en los caminos y curvas en la plazoleta */
 const banca=(a,b,r)=>{const F=pu_F(a,b,r,y);F.p(pu_TAPA,'#c9cdd0',0,.45,0,1.9,.09,.48);F.p(pu_TAPA,'#c9cdd0',0,.82,-.26,1.9,.4,.07,0,-.16);for(const e of[-.7,.7])F.p(pu_MURO,'#9aa0a3',e,.2,0,.13,.42,.46);F.ch(0,0,1.9,.6)};
 for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.atan2(e1[0],e1[1])+.35;for(const k of[0,.85]){const q=a+k;banca(c0[0]+Math.sin(q)*7.9,c0[1]+Math.cos(q)*7.9,q+Math.PI)}}
 for(const[s,t,s2,t2]of[[18,16.3,14,20],[12,31.6,12,33],[17.6,34.7,17,33],[49,31.5,49,33],[54,34.6,54,33],[29.5,18,33,18],[29,45.5,33,45.5],[37.2,49,33,49]]){const p=S0(s,t),q=S0(s2,t2),r=Math.atan2(q[0]-p[0],q[1]-p[1]);banca(p[0],p[1],r)}
 /* Bolivar */
 {const F=pu_F(c0[0],c0[1],Math.atan2(V[1][0]-V[0][0],V[1][1]-V[0][1])+Math.PI/2+Math.PI,y);F.p(UNO,'#d8cfba',0,.2,0,4,.4,4);F.p(UNO,'#e9e2d0',0,.55,0,3,.35,3);F.p(UNO,'#f5f0e2',0,2,0,1.5,2.7,1.5);F.p(UNO,'#d8cfba',0,3.42,0,1.9,.2,1.9);F.p(pu_CARA,'#8a6b3a',0,2,.77,.9,.7);const k='#59604f',k2='#6b7460';
  for(const e of[-.15,.15]){F.p(TUBO,k,e,4,0,.27,1,.3);F.p(pu_ESF,k,e,3.58,.08,.14,.08,.24)}F.p(TUBO,k,0,4.5,0,.62,.3,.42);F.p(pu_ESF,k2,0,4.95,0,.36,.56,.25);F.p(pu_ESF,k2,0,5.28,0,.45,.16,.2);F.p(pu_ESF,k,0,4.6,-.24,.46,.95,.12,0,.1);F.p(TUBO,k2,0,5.52,0,.19,.2,.19);F.p(pu_ESF,k2,0,5.76,.02,.165,.22,.19);F.p(pu_ESF,k,0,5.86,-.03,.18,.17,.19);F.p(TUBO,k2,.45,4.95,.06,.19,.75,.2,0,-.25);F.p(TUBO,k2,-.42,5.1,.3,.18,.72,.19,0,-1.2);F.p(TUBO,'#474d40',.55,4.1,.15,.06,1.3,.06,0,.25);choca(c0[0],c0[1],4,4,F.r)}
 pz_bocachico(V,y);
 const r1=Math.atan2(-e1[1],e1[0]);
 /* quiosco azul con mesas y sombrilla */
 {const p=S0(22.6,53.2),F=pu_F(p[0],p[1],r1,y),z='#2468a8';F.p(pu_MURO,z,0,1.25,0,2.6,2.5,2.2,0,0,LISO);F.p(UNO,'#e9ecec',0,2.6,.15,3.1,.16,3,0,.05,ZINC);for(const o of[0,Math.PI]){F.p(pu_CARA,'#1a2c3a',Math.sin(o)*.1,1.6,Math.cos(o)*1.12,1.9,1,1,o,0,ESTA);F.p(UNO,'#f2f0ea',0,1.06,Math.cos(o)*1.25,2.1,.07,.4,0,0,LISO);F.p(pu_CARA,'#f2c832',0,.55,Math.cos(o)*1.12,2,.5,1,o,0,LISO)}F.l('Jugos y tintos',2.4,.34,'#2468a8','#ffffff',0,2.3,1.13);F.ch(0,0,2.7,2.7);
  const mesa=(a,b,c)=>{F.p(TUBO,'#eceae4',a,.72,b,.95,.05,.95,0,0,LISO);F.p(pu_PALO,'#b9bcba',a,.36,b,.08,.72,.08);for(let i=0;i<3;i++){const q=i*2.09+.5;pu_silla(F,a+Math.sin(q)*.85,b+Math.cos(q)*.85,q+Math.PI,'#e9e6df',.02)}F.ch(a,b,1.3,1.3);if(c){F.p(pu_PALO,'#d9d9d4',a,1.3,b,.06,2.6,.06);for(let i=0;i<8;i++){const u=i*.7854,v=u+.7854,k=(t,h,g)=>[a+Math.sin(t)*g,h,b+Math.cos(t)*g];const cc=i%2?'#f4f0e6':c;pz_t(F,cc,k(u,2.1,1.35),k(v,2.1,1.35),[a,2.65,b],1);pz_t(F,cc,k(u,2.08,1.35),k(v,2.08,1.35),[a,2.63,b],-1)}}};mesa(-3.3,.2,'#2f8a5b');mesa(3.4,2.2,'#e0b020');}
 /* poste con panel solar, canecas, senales, postes de luz */
 {const p=S0(8,56),F=pu_F(p[0],p[1],r1,y);F.p(UNO,'#c9c4b8',0,.1,0,.7,.2,.7,0,0,CONC);F.p(TUBO,'#9aa1a6',0,3.1,0,.2,6,.2,0,0,LISO);F.p(UNO,'#d9dad4',-.28,3.9,0,.45,.95,.4,0,0,LISO);F.p(UNO,'#17233f',0,6.35,0,1.7,.07,1.2,0,.42,VIDR);F.p(UNO,'#c9cbc6',0,6.31,0,1.78,.05,1.28,0,.42,LISO);F.p(UNO,'#e9ecec',.35,3.3,0,.16,.3,.14,0,0,LISO);F.ch(0,0,.45,.45);no_foco(p[0],alt(...p)+5.8,p[1],NCH.LED,15,1,2)}
 for(const[s,t]of[[11.4,54.4],[30.8,7.2],[59.8,33],[7.2,33],[40,55.6],[46,24]]){const p=S0(s,t);pon(TUBO,'#9ba1a3',p[0],y+.72,p[1],0,.46,.8,.46,0,ZINC);pon(TUBO,'#6d7375',p[0],y+1.13,p[1],0,.5,.05,.5,0,LISO);const F=pu_F(p[0],p[1],r1,y);for(const e of[-1,1])F.p(UNO,'#8d9396',e*.29,.6,0,.05,1.2,.05,0,0,LISO);F.ch(0,0,.55,.45)}
 for(const[s,t,q,c]of[[30,55.9,0,'#1f5fa8'],[60.3,52,1.57,'#d8342b'],[6.7,24,-1.57,'#f0c21c']]){const p=S0(s,t),F=pu_F(p[0],p[1],r1+q,y);F.p(pu_PALO,'#d5d7d3',0,1.2,0,.06,2.4,.06);F.p(UNO,'#f2f2ee',0,2.2,.04,.5,.62,.03,0,0,LISO);F.p(UNO,c,0,2.24,.06,.42,.42,.02,c==='#f0c21c'?0:0,0,LISO);F.ch(0,0,.2,.2)}
 for(const[s,t]of[[14,6.6],[52,6.6],[60,24],[28.5,33],[37.6,40]])if(Math.hypot(...S0(s,t).map((q,i)=>q-c0[i]))>9.3){const p=S0(s,t);pon(pu_PALO,'#8a4a3a',p[0],y+2.6,p[1],0,.13,5.2,.13,0,LISO);pon(UNO,'#e9e3cc',p[0],y+5.15,p[1],r1,.9,.14,.28,0,LISO);choca(p[0],p[1],.25,.25)}
 pu_ocupa(c0[0],c0[1],r1,54,54,'plaza').h=0;sd=s0;return V}
const pz_t=(F,c,a,b,d,s)=>nor_(a,b,d)[1]*s>=0?F.t(c,a,b,d,LISO):F.t(c,a,d,b,LISO);
/* bocachico: el mismo pez plateado sobre pedestal de bloques */
function pz_bocachico(V,y){const[fx,fz]=LUGAR.bocachico;{const r=Math.atan2(-(V[1][1]-V[0][1]),V[1][0]-V[0][0]),F=pu_F(fx,fz,r,y+.2);
  for(let j=0;j<9;j++)for(let i=0;i<5;i++)F.p(UNO,['#8b9093','#7b8083','#979c9e','#84898b'][(i*3+j*5+(i*j)%3)%4],-.88+i*.44,.13+j*.265,0,.41,.245,1.06);F.p(UNO,'#666b6e',0,1.2,0,2.1,2.35,.98);
  for(const e of[-.7,.7])F.p(pu_PALO,'#5e6568',e,2.6,0,.12,.6,.12);
  const Y=3.45,pr=[[-2.35,.2,.09],[-2,.27,.13],[-1.5,.4,.2],[-.9,.56,.29],[-.2,.68,.36],[.5,.7,.39],[1.1,.64,.38],[1.6,.53,.34],[2,.4,.27],[2.3,.25,.18],[2.48,.1,.08]],n=18,pt=(k,i)=>{const[a,h,w]=pr[k],q=i/n*6.2832;return[a,Y+Math.cos(q)*h+(a>1.6?-.04*(a-1.6):0),Math.sin(q)*w]};
  for(let k=0;k<pr.length-1;k++)for(let i=0;i<n;i++){const u=Math.cos((i+.5)/n*6.2832),c=k===7?'#c08a80':k>7?(u>.3?'#a9b6bc':'#d8e0e3'):u>.75?'#7f8d94':u>.2?'#a7b3b9':u>-.4?'#c3cdd1':'#e2e8ea';const nn=(a,j)=>{const p=pr[a],q=j/n*6.2832,b=Math.min(9,a+1),c0=Math.max(0,a-1),s=(pr[b][1]-pr[c0][1])/(pr[b][0]-pr[c0][0]),x=-s,y=Math.cos(q)/p[1]*.4,z=Math.sin(q)/p[2]*.4,l=127/Math.hypot(x,y,z),X=x*l,Z=z*l,S0=Math.sin(F.r),C0=Math.cos(F.r);return[X*C0+Z*S0,y*l,-X*S0+Z*C0]};quad(c,F.m(pt(k,i)),F.m(pt(k,i+1)),F.m(pt(k+1,i+1)),F.m(pt(k+1,i)),k<8?ESCA:LISO,null,[nn(k,i),nn(k,i+1),nn(k+1,i+1),nn(k+1,i)])}
  const al=(c,A,B,D)=>{for(const e of[1,-1]){const o=q=>[q[0],q[1],e*.02];e>0?F.t(c,o(A),o(B),o(D)):F.t(c,o(A),o(D),o(B))}};
  al('#93a0a6',[-2.3,Y+.2],[-2.3,Y-.02],[-3.35,Y+.85]);al('#93a0a6',[-2.3,Y+.02],[-2.3,Y-.2],[-3.35,Y-.85]);al('#93a0a6',[-2.2,Y+.2],[-2.2,Y-.2],[-2.75,Y]);al('#8a979d',[-.55,Y+.55],[.55,Y+.62],[-.35,Y+1.2]);al('#93a0a6',[-1.3,Y-.4],[-.8,Y-.52],[-1.45,Y-.95]);al('#93a0a6',[.2,Y-.6],[.7,Y-.6],[.05,Y-1.05]);al('#8a979d',[-1.7,Y+.33],[-1.4,Y+.4],[-1.75,Y+.6]);
  for(const e of[-1,1]){F.p(pu_ESF,'#f4f1e2',2.02,Y+.1,e*.24,.09,.09,.05);F.p(pu_ESF,'#14181a',2.03,Y+.1,e*.27,.05,.05,.04);F.p(UNO,'#a9b4b9',.95,Y-.2,e*.4,.6,.2,.05,0,.1)}
 for(let i=0;i<10;i++){const q=i*.63+.2,[a,b]=F.w(Math.sin(q)*2.3,Math.cos(q)*1.7);pz_flor(a,y+.1,b,1,i%2?pz_AMA:pz_ROJ)}choca(fx,fz,2.6,1.6,r)}}
