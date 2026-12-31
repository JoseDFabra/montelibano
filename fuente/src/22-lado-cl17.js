/* ---- Calle 17, acera suroccidental entre Carrera 4 y Carrera 5 (frente al parque) ----
 s = metros desde el eje de la Carrera 4 a lo largo de la calle; d = metros hacia adentro desde la fachada */
const k17_A=[-40.9,-23],k17_u=[.68836,.72537],k17_n=[-.72537,.68836],k17_r=Math.atan2(.72537,-.68836);
const k17_P=(s,d)=>[k17_A[0]+k17_u[0]*s+k17_n[0]*(d+5.2),k17_A[1]+k17_u[1]*s+k17_n[1]*(d+5.2)];
const k17_E=d=>63.9+.2336*d;/* fachada sobre la Carrera 5: se abre hacia el sur */
RESERVA.push([k17_P(5.2,0),k17_P(35.6,0),k17_P(35.6,15.2),k17_P(5.2,15.2)],[k17_P(35.6,0),k17_P(k17_E(0),0),k17_P(k17_E(30.2),30.2),k17_P(35.6,30.2)]);
/* huellas [s0,s1,d0,d1,alto]: sombra horneada del suelo, minimapa y que no nazca monte adentro */
for(const[a,b,c,d,h,n]of[[5.2,16.6,0,15,9.8,'hotel y casino'],[16.6,24.6,0,12,10.2,'edificio blanco'],[24.6,35,-.4,12,8.5,'bancolombia'],[35,50.6,-1.2,10.6,3.5,'locales'],[35.8,67.5,10.8,30,5.8,'ara'],[58.2,64.8,-.8,10.4,3.6,'economia']]){const q=k17_P((a+b)/2,(c+d)/2);pu_ocupa(q[0],q[1],k17_r,b-a,d-c,n).h=h}
function ladoCl17(){
 LUGAR.bancolombia=k17_P(29.8,6);LUGAR.ara=k17_P(54.4,9.6);LUGAR.economia=k17_P(61,5);
 const semilla=sd,det0=pu_det;pu_det=!BAJO;ALE=null;
 const M=(s,d=0,g=0)=>{const q=k17_P(s,d);return pu_F(q[0],q[1],k17_r+g)};
 /* sub-marco parado en un punto (a,b) del marco F, girado g */
 const sub=(F,a,b,g)=>{const q=F.w(a,b);return pu_F(q[0],q[1],F.r+g,F.y0)};
 const V=VIDR,LI=LISO,OSC='#1d2529',ALU='#c9cdd0';
 tipos(LISO,ALU);
 /* pared vertical de A a B (izquierda a derecha vista desde afuera) */
 const pared=(F,c,A,B,y0,y1,ti=PANE,oc)=>F.q(c,[A[0],y0,A[1]],[B[0],y0,B[1]],[B[0],y1,B[1]],[A[0],y1,A[1]],ti,oc);
 const piso_=(F,c,x0,x1,z0,z1,y,ti=CONC)=>F.q(c,[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],ti);
 const cielo=(F,c,x0,x1,z0,z1,y,ti=CONC)=>F.q(c,[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1],ti,[.5,.5,.8,.8]);
 const caja=(F,c,a,y,b,sx,sy,sz,ti=LI,g=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,g,rx,ti);
 const vert=(F,t,al,an,f,col,a,y,b)=>{F.l(t,al,an,f,col,a,y,b).rotation.z=-Math.PI/2};
 /* aviso corrido: el texto al centro y el mismo fondo hasta los bordes */
 const banda=(F,t,l,al,f,col,a,y,b,lt)=>{F.l(t,lt,al,f,col,a,y,b);const q=(l-lt)/2;if(q>.05)for(const e of[-1,1])F.l(' ',q,al,f,col,a+e*(lt+q)/2,y,b)};
 /* aire acondicionado de fachada con su manguera */
 const aire=(F,a,y,z,man=1)=>{caja(F,'#e4e4de',a,y,z+.24,.86,.58,.34);if(BAJO)return;F.p(TUBO,'#4a5054',a-.14,y,z+.42,.46,.02,.46,0,Math.PI/2);for(let i=-2;i<3;i++)F.p(pu_CARA,'#c4c6c0',a-.14,y+i*.09,z+.436,.5,.016,1,0,0,LI);for(const e of[-.3,.3])caja(F,'#8d8f8c',a+e,y-.32,z+.2,.04,.05,.4);if(man){F.p(pu_PALO,'#ece8dc',a+.52,y+.42,z+.07,.05,1.1,.05);F.p(pu_CARA,'#8d8878',a+.1,y-.75,z+.012,.3,.85,1,0,0,LI)}};
 /* ventana con marco de aluminio y cortina recogida */
 const vent=(F,a,y,z,w,h,cor=true)=>{pu_panel(F,PU_VID,a,y,z+.012,w,h,V,.45);if(cor&&!BAJO)for(const e of[-1,1])pu_panel(F,'#8c8375',a+e*w*.3,y,z+.02,w*.3,h*.94,LI,.5);pu_marco(F,a,y,z,w,h,.07,.07,'#dcdcd4',LI);if(pu_det){F.p(pu_CARA,'#dcdcd4',a,y,z+.04,.05,h,1,0,0,LI);caja(F,'#c9c2b4',a,y-h/2-.1,z+.08,w+.3,.07,.18,CONC)}};
 const baranda=(F,x0,x1,z,y,c='#b9bec0',h=1)=>{const w=x1-x0,m=(x0+x1)/2;for(const q of[1,.72,.44])if(q===1||!BAJO)caja(F,c,m,y+h*q,z,w,.045,.045);const n=Math.max(1,Math.round(w/1.1));for(let i=0;i<=n;i++)caja(F,c,x0+i*w/n,y+h/2,z,.05,h,.05)};
 /* cortina metalica enrollable */
 const cortina=(F,a,z,w,h,c='#b9b3a5')=>{pu_panel(F,c,a,h/2,z+.015,w,h,CORT,.55);pu_marco(F,a,h/2,z,w,h,.07,.07,'#a7a496',LI,false);if(pu_det){caja(F,'#8b8f8c',a,.05,z+.05,w,.08,.05);caja(F,'#5c5f5e',a,.28,z+.05,.16,.07,.06)}};
 /* puerta doble de vidrio y aluminio */
 const pvid=(F,a,z,w,h=2.3,n=2)=>{pu_panel(F,'#2f4a58',a,h/2,z+.012,w,h,V,.6);pu_marco(F,a,h/2,z,w,h,.06,.07,ALU,LI,false);for(let i=1;i<n;i++)caja(F,ALU,a-w/2+i*w/n,h/2,z+.04,.07,h,.05);caja(F,ALU,a,.09,z+.04,w,.18,.05);if(pu_det)for(let i=0;i<n;i++)caja(F,'#8f979a',a-w/2+(i+.5)*w/n+(i%2?-.3:.3)*w/n,1.05,z+.09,.035,.42,.05)};
 /* local abierto: cuarto hundido que se ve por dentro */
 const cuarto=(F,x0,x1,h,p,c,suelo='#a9a49a',fondo=c)=>{const z=0;F.q(fondo,[x0,0,-p],[x1,0,-p],[x1,h,-p],[x0,h,-p],PANE,[.55,.55,.4,.4]);F.q(c,[x0,0,z],[x0,0,-p],[x0,h,-p],[x0,h,z],PANE,[.95,.55,.4,.7]);F.q(c,[x1,0,-p],[x1,0,z],[x1,h,z],[x1,h,-p],PANE,[.55,.95,.7,.4]);F.q(suelo,[x0,.03,z],[x1,.03,z],[x1,.03,-p],[x0,.03,-p],TABL,[.95,.95,.5,.5]);F.q('#cfcabc',[x0,h,-p],[x1,h,-p],[x1,h,z],[x0,h,z],CONC,[.35,.35,.6,.6])};
 /* fachada baja con vanos: huecos [x0,x1,alto] sobre z=0 */
 const conVanos=(F,c,w0,w1,H,vs,ti=PANE)=>{let x=w0;for(const[a,b,h]of vs){if(a>x)pared(F,c,[x,0],[a,0],-.3,H,ti);pared(F,c,[a,0],[b,0],h,H,ti);x=b}if(w1>x)pared(F,c,[x,0],[w1,0],-.3,H,ti)};
 const banco=(F,a,b,c='#8a5a3a')=>{F.p(TUBO,c,a,.76,b,.32,.05,.32);for(const[i,j]of[[-1,-1],[1,-1],[-1,1],[1,1]])caja(F,c,a+i*.11,.38,b+j*.11,.035,.76,.035,MADE);if(!BAJO)caja(F,c,a,.3,b,.26,.03,.26,MADE)};
 const mata=(F,a,y,b,k=.3)=>{if(!BAJO)F.ma(a,y,b,k,pic2(['#4a6b36','#5f7f3a','#6b843f']),4)};
 const mancha=(F,a,y,z,w,h,c='#8d8878')=>{if(!BAJO)F.p(pu_CARA,c,a,y,z+.008,w,h,1,0,0,LI)};
 const muro=(s0,s1,d0,d1)=>{const q=k17_P((s0+s1)/2,(d0+d1)/2);choca(q[0],q[1],s1-s0,d1-d0,k17_r)};

 /* ---- anden: tableta roja, bordillo y zanja ---- */
 {const F=M(0,0),X=s=>-s,y=.02;/* z=0 fachada, z=1.7 borde de calzada */
  for(let s=5.2;s<63.9;s+=1.45){const e=Math.min(63.9,s+1.45),i=Math.round((s-5.2)/1.45),rojo=s<35;
   F.q(rojo?(i%4===3?'#a9593f':'#b4614a'):i%3?'#b9b2a4':'#aba598',[X(e),y,1.42],[X(s),y,1.42],[X(s),y,0],[X(e),y,0],rojo?TABL:CONC);
   if(rojo&&!BAJO&&i%2)F.q('#d0a184',[X(e),y+.006,1.0],[X(s),y+.006,1.0],[X(s),y+.006,.62],[X(e),y+.006,.62],TABL)}
  F.q('#c4beb0',[X(63.9),y,1.7],[X(5.2),y,1.7],[X(5.2),y,1.42],[X(63.9),y,1.42],CONC);
  /* zanja pegada al bordillo: solo pintada, a ras de la calle */
  const zz=(a,b)=>{F.q('#3b3833',[X(b),-.1,2.02],[X(a),-.1,2.02],[X(a),-.1,1.71],[X(b),-.1,1.71],CONC);F.q('#8f897c',[X(b),-.095,2.12],[X(a),-.095,2.12],[X(a),-.095,2.02],[X(b),-.095,2.02],CONC)};
  for(let s=5.2;s<30;s+=6.2)zz(s,s+5.9);
  /* esquinas redondeadas: Cra 4 y Cra 5 */
  const esq=(cs,cd,R,t0,t1,c)=>{const n=BAJO?4:9,p=(t,q,h)=>[X(cs+Math.sin(t)*q),h,Math.cos(t)*q-cd];for(let i=0;i<n;i++){const a=t0+(t1-t0)*i/n,b=t0+(t1-t0)*(i+1)/n,A=a,B=b,o=(q,r,s1,s2)=>t1<0||t0<0?[q,r,s1,s2]:[r,q,s2,s1];
    let v=o(p(A,.05,y),p(B,.05,y),p(B,R-.25,y),p(A,R-.25,y));F.q(c,v[3],v[2],v[1],v[0],TABL);v=o(p(A,R-.25,y),p(B,R-.25,y),p(B,R,y),p(A,R,y));F.q('#c4beb0',v[3],v[2],v[1],v[0],CONC);v=o(p(A,R,-.27),p(B,R,-.27),p(B,R,y),p(A,R,y));F.q('#a8a194',v[0],v[1],v[2],v[3],CONC);if(R>1.5&&cs<9&&!BAJO){v=o(p(A,R+.02,-.1),p(B,R+.02,-.1),p(B,R+.34,-.1),p(A,R+.34,-.1));F.q('#3b3833',v[3],v[2],v[1],v[0],CONC)}}};
  esq(5.2,0,1.7,0,-Math.PI/2,'#b4614a');esq(63.9,0,1.7,0,Math.PI/2-.2295,'#b9b2a4');
  /* costado de la Cra 5 */
  {const E=(d,o)=>[X(k17_E(d)+o*.974),y+.004,-d+o*.2275];for(let d=0;d<30;d+=3){const e=Math.min(30.2,d+3);F.q('#b9b2a4',E(e,1.42),E(d,1.42),E(d,0),E(e,0),CONC);F.q('#c4beb0',E(e,1.7),E(d,1.7),E(d,1.42),E(e,1.42),CONC)}}
  /* costado de la Cra 4 */
  F.q('#b4614a',[X(5.2),y,0],[X(3.78),y,0],[X(3.78),y,-15],[X(5.2),y,-15],TABL);F.q('#c4beb0',[X(3.78),y,0],[X(3.5),y,0],[X(3.5),y,-15],[X(3.78),y,-15],CONC)}

 /* ---- 1. Hotel San Francisco Real (tres pisos, foto jul-2026) y casino en el primero, esquina Cra 4. Origen en la esquina de las dos fachadas ---- */
 {const F=M(5.2,0),G=sub(F,0,0,Math.PI/2),w=11.4,d=15,q=1.45,ch=2.2,R=3.1,h0=3.35,hp=3,H=h0+2*hp,B='#f1f2f0',N='#2a3140',CR='#efece4';
  tipos(PANE,B,CR);tipos(TABL,N);
  /* primer piso metido bajo el voladizo */
  ALE=F.y0+h0+.5;const g1=[-q-ch,-q],g2=[-q,-q-ch];pared(F,CR,g1,g2,-.3,h0);pared(F,CR,g2,[-q,-d],-.3,h0);ALE=null;
  const C1=sub(F,-q-ch/2,-q-ch/2,Math.PI/4),Cw=ch*Math.SQRT2;
  piso_(F,'#a9593f',-w,-.12,-q-2.6,-.12,.06,TABL);F.q('#8f4a36',[-w,-.1,-.12],[-.12,-.1,-.12],[-.12,.06,-.12],[-w,.06,-.12],CONC);F.q('#a9593f',[-q-2.6,.06,-q-2.6],[-.12,.06,-q-2.6],[-.12,.06,-d],[-q-2.6,.06,-d],TABL);F.q('#8f4a36',[-.12,-.1,-.12],[-.12,-.1,-d],[-.12,.06,-d],[-.12,.06,-.12],CONC);
  /* giros en el chaflan */
  pu_panel(C1,'#e9e2d2',0,1.25,.012,2.1,2.4,LI,.7);pvid(C1,-.52,.02,1.0,2.35,1);caja(C1,'#2061a8',.95,1.45,.05,.22,.5,.05);if(!BAJO){caja(C1,'#8a6b4a',.45,.5,.12,.8,.9,.18,MADE);pu_panel(C1,'#cfe0ea',.45,1.5,.03,.8,1,V)}
  C1.p(UNO,'#d9dcdb',0,2.98,.1,Cw+.3,.6,.18);
  for(const y of[1.35,.85]){G.p(pu_CARA,'#c8342f',(q+ch+d)/2,y,-q+.012,d-q-ch,.16,1,0,0,LI);C1.p(pu_CARA,'#c8342f',0,y,.02,Cw,.16,1,0,0,LI)}
  /* cortinas metalicas y puerta */
  cs_fachada(sub(F,(-w-q-ch)/2,-q,0));/* 24-casino.js */
  for(const a of[5.3,7.7])cortina(G,a,-q,1.9,2.55);pu_puerta(G,10,-q,'#5a3a24',1);cortina(G,12.8,-q,2.6,2.55,'#a9b0b2');
  for(const[U,l]of[[G,[4.1,6.5,8.9,11.1]]])for(const a of l)caja(U,'#f1ece0',a,h0/2,-q+.09,.36,h0,.26,PANE);
  /* cuerpo alto */
  cielo(F,'#dcd8cc',-w,-R,-q,0,h0);F.q('#dcd8cc',[-q,h0,-d],[0,h0,-d],[0,h0,-R],[-q,h0,-R],CONC,[.6,.8,.8,.6]);
  pared(F,B,[-w,0],[-R,0],h0,H+.75);pared(F,B,[0,-R],[0,-d],h0,H+.75);pared(F,'#dfe0da',[0,-d],[-w,-d],-.3,H+.75);pared(F,'#dfe0da',[-w,-d],[-w,0],-.3,H+.75);pared(F,'#d9d9d2',[-R,0],[0,-R],h0,H);
  /* balcones redondeados de la esquina */
  const n=BAJO?5:12,arc=t=>[-R+R*Math.sin(t*Math.PI/2),-R+R*Math.cos(t*Math.PI/2)],C2=sub(F,-R/2,-R/2,Math.PI/4);
  for(let k=0;k<3;k++){const y=h0+k*hp,y0=k?y-.28:y,te=k===2,y1=te?y+.75:y+(k===0?.62:.5),c=te?B:N;
   for(let i=0;i<n;i++){const a=arc(i/n),b=arc((i+1)/n);F.q(c,[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],te?PANE:TABL);F.t('#d2cec2',[-R,y0,-R],[b[0],y0,b[1]],[a[0],y0,a[1]],CONC);F.t(te?'#b9b2a4':'#c9b79c',[-R,y+.02,-R],[a[0],y+.02,a[1]],[b[0],y+.02,b[1]],te?CONC:TABL);
    if(!te){F.q('#c9c2b4',[b[0]*.985-.03,y1-.5,b[1]*.985-.03],[a[0]*.985-.03,y1-.5,a[1]*.985-.03],[a[0]*.985-.03,y1,a[1]*.985-.03],[b[0]*.985-.03,y1,b[1]*.985-.03],PANE);const m=[(a[0]+b[0])/2-.05,(a[1]+b[1])/2-.05],l=Math.hypot(b[0]-a[0],b[1]-a[1])+.02,an=(i+.5)/n*Math.PI/2;for(const h of BAJO?[.42]:[.2,.42])caja(F,'#b9bec0',m[0],y1+h,m[1],l,.045,.045,LI,an);if(i%2===0)caja(F,'#b9bec0',a[0]-.05,y1+.21,a[1]-.05,.045,.42,.045,LI,an)}}
   }
  /* las puertas de los balcones van a su altura */
  for(let k=0;k<2;k++){const y=h0+k*hp;pu_panel(C2,PU_VID,-.55,y+1.15,.015,2,2.2,V,.55);pu_marco(C2,-.55,y+1.15,0,2,2.2,.07,.07,ALU,LI,false);caja(C2,ALU,-.55,y+1.15,.04,.06,2.2,.05);if(!BAJO){pu_silla(sub(C2,0,0,0),.9,.75,.4,'#8a5a3a',y+.02);mata(C2,-1.3,y+.95,1.35,.34);mata(C2,.2,y+.92,1.6,.28)}}
  /* franjas azul oscuro de piso a techo */
  const fr=(U,a,an,sal=.3)=>caja(U,N,a,(h0+H)/2+.55,sal/2,an,H-h0+1.1,sal,TABL);
  for(const a of[-11.2,-10.78,-10.36,-8.75,-7.9,-3.95,-3.35])fr(F,a,.27);fr(G,R+.2,.4);fr(G,7.4,.8,.34);fr(G,11.1,.5);fr(G,d-.25,.5);
  for(let k=0;k<2;k++){const y=h0+k*hp;
   vent(F,-9.55,y+1.6,0,1.15,1.35);vent(F,-6,y+1.6,0,1.9,1.35);aire(F,-9.5,y+.42,0,k<1);aire(F,-6.3,y+.42,0,k<1);
   vent(G,4.75,y+1.6,0,1,1.35);aire(G,6.2,y+.75,0);pu_panel(G,PU_VID,6.25,y+2.05,.012,.6,.5,V);pu_marco(G,6.25,y+2.05,0,.6,.5,.06,.06,'#dcdcd4',LI);
   /* balcones de baranda metalica con matas */
   for(const[U,a,l]of[[G,9.25,2.7],[G,13,2.8]]){caja(U,'#dcd8cc',a,y-.04,.42,l,.2,.84,CONC);caja(U,N,a,y+.2,.8,l,.42,.08,TABL);baranda(U,a-l/2,a+l/2,.8,y+.06);for(const e of[-1,1])caja(U,'#b9bec0',a+e*l/2,y+1.04,.42,.045,.045,.8);pu_panel(U,PU_VID,a+.35,y+1.15,.012,1.5,2.15,V,.5);pu_marco(U,a+.35,y+1.15,0,1.5,2.15,.07,.07,ALU,LI,false);aire(U,a-l/2+.5,y+2.1,0,0);if((k+a|0)%2===0){mata(U,a-.7,y+.6,.6,.34);mata(U,a+.4,y+.62,.62,.3);mata(U,a+1,y+.55,.6,.26)}}
   mancha(G,5.6,y+.2,0,.14,.9,'#c4c4ba')}
  {const Z=sub(F,-w/2,-d,Math.PI);for(let k=0;k<2;k++)for(const a of[-3.6,.2,3.7]){const y=h0+k*hp+1.9;pu_panel(Z,PU_VID,a,y,.012,.7,.6,V);pu_marco(Z,a,y,0,.7,.6,.06,.06,'#dcdcd4',LI);mancha(Z,a,y-.8,0,.5,.8,'#c4c4ba')}for(const a of[-1.7,2.1])Z.p(pu_PALO,'#c9c4b4',a,H/2,.08,.1,H,.1)}
  caja(F,'#17191d',-6,h0+hp+.42,.13,2.7,.78,.12);F.l('Hotel',1,.26,'#17191d','#ffffff',-6,h0+hp+.62,.2);F.l('SAN FRANCISCO REAL',2.5,.34,'#17191d','#ffffff',-6,h0+hp+.3,.2);
  /* azotea */
  F.q('#b9b2a4',[-w,H+.03,-R],[0,H+.03,-R],[0,H+.03,-d],[-w,H+.03,-d],CONC);F.q('#b9b2a4',[-w,H+.03,0],[-R,H+.03,0],[-R,H+.03,-R],[-w,H+.03,-R],CONC);for(const[A,B1]of[[[-R,-.15],[-w,-.15]],[[-.15,-d],[-.15,-R]],[[-w+.15,0],[-w+.15,-d]],[[-w,-d+.15],[0,-d+.15]]])pared(F,'#d9d9d2',A,B1,H,H+.75);
  caja(F,'#d8d3c6',-(w+R)/2,H+.78,-.08,w-R,.09,.26,CONC);caja(F,'#d8d3c6',-.08,H+.78,-(d+R)/2,.26,.09,d-R,CONC);pu_tanque_(F,-w+2.4,H+.1,-d+2.6);pu_tanque_(F,-w+4.4,H+.1,-d+2.6);F.p(pu_MURO,'#e4e4dc',-3,H+1.2,-d+2.2,3,2.4,2.6,0,0,PANE);F.p(pu_TAPA,'#d8d3c6',-3,H+2.45,-d+2.2,3.3,.14,2.9,0,0,CONC);pu_antena(F,-6,H,-8);
  muro(5.2+q,5.2+q+ch,q+ch,d);{const c=C1.w(0,-.55);choca(c[0],c[1],Cw,1.1,C1.r)}}

 /* ---- 2. edificio blanco de tres pisos (foto jul-2026) ---- */
 {const F=M(20.6),w=8,d=12,h0=3.55,hp=3,H=h0+hp*2,C='#e9ebe9',VE='#f6f7f5',V2='#8d9296';tipos(PANE,C,VE,V2);
  pared(F,C,[-4,0],[4,0],h0-.55,H+.8);pared(F,'#dcdedb',[4,0],[4,-d],-.3,H+.8);pared(F,'#dcdedb',[4,-d],[-4,-d],-.3,H+.8);pared(F,'#dcdedb',[-4,-d],[-4,0],-.3,H+.8);
  conVanos(F,C,-4,4,h0-.5,[[-3.1,-.35,2.6],[.35,3.1,2.6]]);cuarto(F,-3.1,3.1,2.62,3.2,'#d9cdb8','#c9b8a0','#c9bda6');
  /* mercancia adentro y vitrina */
  F.q('#d8ccb8',[-3.1,.05,-2.9],[3.1,.05,-2.9],[3.1,2.5,-2.9],[-3.1,2.5,-2.9],ESTA,[.8,.8,.55,.55]);caja(F,'#c9ccca',-1.9,.5,-1.5,1.9,1,.6,LI);pu_panel(F,PU_VID,-1.72,1.45,-.08,2.7,2,V,.6);caja(F,V2,-1.72,.25,-.05,2.75,.5,.14,PANE);caja(F,ALU,-1.72,2.47,-.06,2.75,.06,.08);
  if(!BAJO)for(let i=0;i<5;i++)caja(F,pic2(['#c98d54','#b98a52','#d8c8a0']),2.5-(i%2)*.1,.2+i*.36,-.9,.6,.35,.5,LI,.1*i);
  for(const a of[-3.55,0,3.55]){caja(F,V2,a,1.5,.07,.34,3,.16,PANE)}caja(F,V2,0,3.1,.12,w,.66,.26,PANE);
  caja(F,'#d8d3c6',0,.03,.2,w-.6,.12,.4,CONC);
  /* columnas verdes que suben hasta la cornisa */
  for(const a of[-3.72,-3.42,-.32,0,.32,3.42,3.72])caja(F,VE,a,(h0+H)/2+.35,.12,.17,H-h0+.7,.26,PANE);
  for(let k=0;k<2;k++){const y=h0+k*hp;caja(F,'#d5d8d6',0,y+.02,.05,w,.14,.14,CONC);for(const e of[-1,1]){vent(F,e*1.85,y+1.75,0,1.5,1.35);aire(F,e*1.85+.35,y+.62,0)}}
  caja(F,VE,0,H+.86,.02,w+.16,.16,.42,CONC);F.q('#b9b2a4',[-4,H,0],[4,H,0],[4,H,-d],[-4,H,-d],CONC);for(const[A,B]of[[[4,-.15],[-4,-.15]],[[-3.85,0],[-3.85,-d]],[[3.85,-d],[3.85,0]],[[-4,-d+.15],[4,-d+.15]]])pared(F,'#cfd2cf',A,B,H,H+.8);
  pu_tanque_(F,2,H,-8);pu_antena(F,-2,H,-6);muro(16.6,24.6,0,d)}

 /* ---- 3. Bancolombia y cajero: primer piso blanco, estructura de ladrillo encima ---- */
 {const F=M(29.8),w=10.4,W=w/2,d=12,h0=3.95,h1=6.9,B='#f6f6f2',L='#b06345',CO='#b9b2a4',zr=-.75;tipos(PANE,B);
  /* entrada compartida al lado derecho */
  const xe=W-2.3;conVanos(F,B,-W,W,h0,[[xe+.1,W-.15,2.75]],LI);/* por ahi sube la escalera de Tropico (24-tropico.js) */
  pared(F,'#e4e2da',[W,0],[W,-d],-.3,h0);pared(F,'#e4e2da',[W,-d],[-W,-d],-.3,h0);pared(F,'#e4e2da',[-W,-d],[-W,0],-.3,h0);
  /* vidrieras: cajeros a la izquierda, banco al centro */
  const mv=(a,l,n,ha=2.45)=>{pu_panel(F,'#2f4a58',a,ha/2+.02,.012,l,ha,V,.65);pu_marco(F,a,ha/2+.02,0,l,ha,.08,.08,'#e9ecec',LI,false);for(let i=1;i<n;i++)caja(F,'#e9ecec',a-l/2+i*l/n,ha/2,.04,.06,ha,.06);caja(F,'#e9ecec',a,.1,.04,l,.2,.06)};
  mv(-4.35,1.15,2);mv(-2.9,1.15,2);mv(-1.55,1.05,1);mv(.95,3.3,4);if(pu_det){for(const a of[-4.35,-2.9,.55,1.35])caja(F,'#8f979a',a+.08,1.05,.1,.035,.45,.05);caja(F,'#b9bcba',2.78,.75,.02,.3,.4,.04);for(const a of[-4.35,-2.9])pu_panel(F,'#dfe8ea',a-.28,1.5,.02,.32,.45,LI)}
  /* banda negra corrida (jul-2026) */
  caja(F,'#1b1d20',0,3.5,.28,w+.1,.85,.56,LI);F.l('Cajeros',1.5,.42,'#1b1d20','#ffffff',-3.95,3.5,.575);F.l('Bancolombia',4.3,.62,'#1b1d20','#ffffff',.3,3.5,.575);for(const a of[-5,-3.62,-2.2,-.85,2.75])caja(F,'#d9cdb4',a,1.45,.07,.34,2.9,.18,PANE);
  if(!BAJO)for(const a of[-3,-.6,1.6])F.p(TUBO,'#fff8e0',a,2.88,.35,.16,.03,.16);
  /* piso de arriba, escalera y colisiones: 24-tropico.js */}

 /* ---- 4-7. locales bajos con techo corrido de zinc oxidado ---- */
 {const dl=10.6,cub=3.55,zc=-4.6,yc=5.05;
  const techo=(F,w,i)=>{const n=Math.max(2,Math.round(w/1.05));for(let j=0;j<n;j++){const a=-w/2+j*w/n,b=a+w/n,c=PU_OXI[(i+j*3)%4],e=j%2*.035,o=(j*5+i*3)%4*.07,p=(yc-cub)/-zc;F.q(c,[a,cub-(1.35+o)*p+e,1.35+o],[b,cub-(1.35+o)*p+e,1.35+o],[b,yc+e,zc],[a,yc+e,zc],ZINC);F.q(c,[b,cub+.1,-dl],[a,cub+.1,-dl],[a,yc,zc],[b,yc,zc],ZINC)}
   const y=cub-1.35*(yc-cub)/-zc;F.q('#5a4a3c',[-w/2,cub-.05,0],[w/2,cub-.05,0],[w/2,y-.05,1.33],[-w/2,y-.05,1.33],MADE,[.45,.45,.85,.85]);caja(F,'#5c4a3a',0,y-.1,1.28,w,.12,.08,MADE);if(!BAJO)for(let a=-w/2+.4;a<w/2;a+=.9)caja(F,'#6a5444',a,(cub+y)/2-.1,.66,.07,.1,1.35,MADE,0,.31);pared(F,'#d9d2c0',[w/2,-dl],[-w/2,-dl],-.3,cub+.1)};
  /* billares: verde claro, vanos anchos, mostrador y bancas de madera */
  {const w=6.6,F=M(38.3),c='#c9dc9c';tipos(PANE,c);conVanos(F,c,-3.3,3.3,cub,[[-2.95,-.95,2.65],[-.55,1.45,2.65],[2,3.05,2.35]]);cuarto(F,-2.95,1.45,2.7,4.2,'#8fa878','#9a9488','#5f7f5a');cuarto(F,2,3.05,2.4,2.2,'#e9ecdf','#b9b2a4','#2f7a52');
   for(const a of[-3.12,-.75,1.72,3.18])caja(F,'#dcebb8',a,cub/2,.05,a===-3.12||a===3.18?.3:.42,cub,.12,PANE);F.p(pu_CARA,'#7f9c5a',0,.3,.02,w,.6,1,0,0,PANE);
   for(const[a,b]of[[-2.95,-.95],[-.55,1.45],[2,3.05]])F.q('#5d5c50',[a,-.02,.03],[b,-.02,.03],[b,.62,.03],[a,.62,.03],LI);/* se tapa con la barra */
   for(const[a,b]of[[-2.95,-1.85],[-.55,1.45]]){caja(F,'#7c5434',(a+b)/2,.52,-.12,b-a,1.04,.12,MADE);caja(F,'#a87848',(a+b)/2,1.07,-.05,b-a,.07,.46,MADE);for(let x=a+.35;x<b-.1;x+=.55)banco(F,x,.42)}
   F.q('#a9a49a',[-1.85,.035,.04],[-.95,.035,.04],[-.95,.035,-.1],[-1.85,.035,-.1],CONC);
   /* mesas de pano verde */
   for(const a of[-1.9,.5]){caja(F,'#5a3420',a,.78,-2.3,1.3,.2,2.3,MADE);caja(F,'#1f7a4a',a,.885,-2.3,1.12,.02,2.1,LI);for(const e of[-.5,.5])caja(F,'#5a3420',a+e,.35,-1.35,.13,.7,.13,MADE);if(!BAJO)for(let i=0;i<5;i++)F.p(BOL12,pic2(['#f4f0e0','#c23a33','#e2b23a']),a-.3+r2()*.6,.92,-3+r2()*1.6,.035,.035,.035);caja(F,'#e9e4c8',a,2.1,-2.3,.3,.1,1.3)}
   if(!BAJO)for(let i=0;i<6;i++)F.p(pu_PALO,'#b98a52',-.55+i*.16,1.45,-4.12,.035,1.5,.035);
   for(const a of[-.75,1.72])vert(F,'BILLARES',1.75,.34,'#dcebb8','#23402a',a,1.75,.125);F.l('BILLARES',3.6,.38,'#1f6b46','#ffffff',-.75,2.89,.12);
   caja(F,'#e4e6de',2.5,.55,.06,1.05,.95,.3,LI);caja(F,'#2f7a52',2.5,1.05,.06,1.1,.06,.42,LI);F.l('Minutos',1.2,.36,'#f2f4ec','#1f6b46',2.52,2.72,.1);
   techo(F,w,0)}
  /* azul y naranja */
  {const w=2.8,F=M(43),c='#2f69b5';tipos(PANE,c);conVanos(F,c,-1.4,1.4,cub,[[-1.05,.05,2.45],[.4,1.15,2.3]]);cuarto(F,-1.05,.05,2.5,2.4,'#6f8fb5','#a9a49a');cuarto(F,.4,1.15,2.35,2.6,'#5a6f8a','#a9a49a');
   F.q('#d8ccb8',[-1.05,.6,-1.2],[.05,.6,-1.2],[.05,2.3,-1.2],[-1.05,2.3,-1.2],ESTA);caja(F,'#e8702a',-.5,.42,.0,1.14,.84,.2,PANE);caja(F,'#c9b8a0',-.5,.87,.04,1.2,.06,.36,MADE);for(const[a,l]of[[-1.23,.34],[.22,.34],[1.28,.24]])caja(F,'#e8702a',a,.45,.03,l,.9,.08,PANE);
   F.l('Comidas rápidas',2.3,.5,'#f4c430','#b0281f',0,2.84,.05);if(!BAJO){caja(F,'#c23a33',-1,.4,.62,.55,.05,.55);for(const[i,j]of[[-1,-1],[1,-1],[-1,1],[1,1]])caja(F,'#c23a33',-1+i*.22,.2,.62+j*.22,.04,.4,.04);pu_silla(F,-.35,.6,-1.2,'#c23a33');pu_puerta(F,.78,-2.55,'#5a6f8a',.7)}techo(F,w,1)}
  /* amarillo con avisos */
  {const w=3,F=M(45.9),c='#f0c22e';tipos(PANE,c);conVanos(F,c,-1.5,1.5,cub,[[-1.2,-.05,2.35],[.25,1.15,2.35]]);cuarto(F,-1.2,-.05,2.4,2.6,'#e4d8a8','#a9a49a');cuarto(F,.25,1.15,2.4,3,'#d9cfa8','#a9a49a');
   F.q('#d8ccb8',[-1.2,.05,-1.5],[-.05,.05,-1.5],[-.05,2.3,-1.5],[-1.2,2.3,-1.5],ESTA);caja(F,'#dfe3e4',-.62,.48,-.02,1.1,.9,.42,LI);pu_panel(F,PU_VID,-.62,.6,.2,1,.5,V);caja(F,'#c9ccca',-.62,.95,-.02,1.16,.05,.48);
   if(!BAJO){for(let i=0;i<4;i++)F.p(TUBO,i%2?'#d8342b':'#fff3c0',1.33,.8+i*.4,.03,.24,.03,.24,0,Math.PI/2);for(let i=0;i<4;i++)pu_panel(F,['#d8342b','#fff','#2061a8','#fff'][i],.1,1+i*.36,.02,.22,.28,LI)}
   for(const a of[-1.38,1.4])caja(F,'#26292c',a,.45,.03,.2,.9,.08,PANE);F.l('Celulares',1.2,.34,'#d0202e','#ffffff',-.62,2.56,.06);F.l('Accesorios',1.05,.34,'#1d2125','#f0c22e',.7,2.56,.06);techo(F,w,2);F.l('Giros a toda entidad',2.9,.62,'#f7e36a','#1d3f94',0,3.24,1.47);
   /* tablero en el anden */
   if(!BAJO)for(const e of[-1,1])F.p(UNO,'#8a5a3a',.95,.48,.72+e*.13,.55,.95,.03,0,-e*.26,MADE);F.p(pu_CARA,'#2f8a5b',.95,.52,.885,.44,.7,1,0,-.26,LI)}
  /* rojo de tecnologia */
  {const w=3.2,F=M(49),c='#d62a30';tipos(PANE,c);conVanos(F,c,-1.6,1.6,cub,[[-1.3,1.05,2.45]]);cuarto(F,-1.3,1.05,2.5,2.8,'#efe9e2','#cfcabc','#f4f0e6');F.q('#d8ccb8',[-1.3,.05,-2.5],[1.05,.05,-2.5],[1.05,2.4,-2.5],[-1.3,2.4,-2.5],ESTA);
   for(const[a,l]of[[-.95,.7],[.75,.6]]){pu_panel(F,PU_VID,a,1.35,.0,l,2.05,V,.7);pu_marco(F,a,1.35,-.02,l,2.05,.05,.06,'#f4f4f0',LI);if(!BAJO)for(const y of[.75,1.25,1.75])for(let i=0;i<3;i++)caja(F,pic2(['#e9ecec','#2061a8','#ffc928','#23282b']),a-l*.3+i*l*.3,y,-.22,.12,.22,.05)}
   F.l('Tecnología',2.9,.46,'#d62a30','#ffffff',0,2.74,.04);vert(F,'SERVICIO',1.5,.28,'#ffffff','#d62a30',1.33,1.45,.03);techo(F,w,3);F.l('Recargas y accesorios',3,.6,'#3f7fc4','#ffffff',0,3.24,1.47);
   if(!BAJO){caja(F,'#23282b',-1.45,.5,.5,.42,1,.36,LI);caja(F,'#d8d4c8',-1.45,1.03,.5,.46,.06,.4,LI)}}
  const S=M(0);pared(S,'#c9d0b0',[-35,0],[-35,-dl],-.3,yc-.3);pared(S,'#c43a34',[-50.6,-dl],[-50.6,0],-.3,cub);muro(35,50.6,0,dl)}

 /* ---- 8. Tiendas Ara: parqueadero abierto sobre la 17 y la fachada al fondo, contra la bodega. Ancho y fondo por ajustar con foto ---- */
 {const F=M(54.4,10.8),PQ=M(54.4),w=7.6,W=3.8,H=6.2,NJ='#ee7420',RO='#d42a2c',BL='#f4f3ee',dh=10.8,df=30,s0=35.8;tipos(LISO,NJ,RO,BL);
  const L=M(0),hh=5.6,yc=7.1,P=(s,d)=>[-s,-d];
  /* bodega */
  const a=P(s0,dh),b=P(k17_E(dh)-.05,dh),c=P(k17_E(df)-.05,df),e=P(s0,df);
  pared(L,'#e4e2da',b,[-58.2,-dh],-.3,hh);pared(L,'#e4e2da',[-50.6,-dh],a,-.3,hh);pared(L,'#e4e2da',e,c,-.3,hh);pared(L,'#e4e2da',a,e,-.3,hh);pared(L,BL,c,b,-.3,hh,LI);
  /* e y a quedan a la derecha del frente visto desde la calle */
  const mz=-(dh+df)/2,m1=[-s0+.3,yc,mz],m2=[-k17_E((dh+df)/2)-.3,yc,mz],Y=hh+.05,n=BAJO?6:16,mez=(A,B,t)=>A.map((v,i)=>v+(B[i]-v)*t);
  const f1=[-k17_E(dh)-.3,Y,-dh+.3],f2=[-s0+.3,Y,-dh+.3],t1=[-k17_E(df)-.3,Y,-df-.3],t2=[-s0+.3,Y,-df-.3];
  for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,k=i%5===2?'#c4cccc':i%2?'#dfe4e4':'#d3dada';L.q(k,mez(f1,f2,u),mez(f1,f2,v),mez(m2,m1,v),mez(m2,m1,u),CORT);L.q(k,mez(t1,t2,v),mez(t1,t2,u),mez(m2,m1,u),mez(m2,m1,v),CORT)}
  L.t('#e4e2da',[-s0,hh,-dh],[-s0,hh,-df],[-s0,yc,mz],PANE);L.t(BL,[c[0],hh,c[1]],[b[0],hh,b[1]],[m2[0]+.3,yc,mz],LI);
  /* paneles solares sobre la pendiente del frente */
  const pen=Math.atan2(yc-Y,-dh+.3-mz);for(let i=0;i<(BAJO?6:9);i++)for(let j=0;j<2;j++){const x=-40.5-i*2.55,z=-dh-2.6-j*3.4,y=Y+(-dh+.3-z)*Math.tan(pen)+.16;caja(L,'#1b2f52',x,y,z,2.35,.06,3.1,V,0,pen);if(!BAJO){caja(L,'#c9ced2',x,y+.036,z,.04,.01,3.1,LI,0,pen);for(const q of[-.8,.8])caja(L,'#c9ced2',x,y+.036+q*-Math.sin(pen),z+q*Math.cos(pen),2.35,.01,.04,LI,0,pen)}}
  if(!BAJO)for(const x of[-44,-52]){caja(L,'#c9ccca',x,yc+.3,mz-3,1.6,1.1,1.2);L.p(TUBO,'#4a5054',x,yc+.87,mz-3,.9,.04,.9)}
  /* cuerpo del frente */
  pared(F,'#e4e2da',[W,0],[W,-.4],hh-.3,H,CONC);pared(F,'#e4e2da',[-W,-.4],[-W,0],hh-.3,H,CONC);pared(F,'#d9d9d2',[W,-.2],[-W,-.2],H-.4,H);
  conVanos(F,BL,-W,W,H,[[-W+.35,W-.35,3]],LI);cuarto(F,-W+.35,W-.35,3.05,4,'#f4f0e6','#dcdcd4','#f4c9a0');
  /* gondolas y cajas vistas por el vidrio */
  F.q('#d8ccb8',[-W+.4,.05,-3.6],[W-.4,.05,-3.6],[W-.4,2.4,-3.6],[-W+.4,2.4,-3.6],ESTA);for(const x of[-1.9,.2]){caja(F,NJ,x,.5,-1.7,1.2,1,.6);caja(F,'#dfe3e4',x,1.02,-1.7,1.3,.05,.7)}
  /* vidriera */
  const vi=(x,l,k)=>{pu_panel(F,'#3d5a68',x,1.42,-.05,l,2.8,V,.75);pu_marco(F,x,1.42,-.06,l,2.8,.05,.08,'#3a3f42',LI,false);for(let i=1;i<k;i++)caja(F,'#3a3f42',x-l/2+i*l/k,1.42,-.03,.05,2.8,.06)};vi(-2.45,1.9,2);vi(2.45,1.9,2);
  caja(F,'#3a3f42',0,2.45,-.02,3,.1,.1);for(const x of[-1.1,1.1]){pu_panel(F,'#3d5a68',x,1.2,-.05,.8,2.4,V,.75);caja(F,'#3a3f42',x*.63,1.2,-.03,.05,2.4,.06)}
  for(const[x,t,k]of[[-2.95,'Precios bajos',NJ],[2.95,'Ahorra',RO]]){pu_panel(F,k,x,1.35,-.02,.8,1.3,LI,.95);if(!BAJO)F.l(t,.76,.3,k,'#ffffff',x,1.55,-.005)}
  /* frente moderno: caja naranja que vuela, filo rojo, paneles blancos */
  caja(F,NJ,0,4.25,.28,w,1.75,.62);caja(F,RO,0,3.3,.3,w,.2,.7);caja(F,'#ffffff',0,5.2,.28,w,.14,.66);caja(F,RO,-W+.35,5.65,.12,.7,.9,.3);banda(F,'Tiendas ara',w-.02,1.74,'#ee7420','#ffffff',0,4.25,.6,5.4);
  if(!BAJO){for(const x of[-2.5,-1.25,0,1.25,2.5])F.p(pu_CARA,'#c9c9c2',x,5.75,.012,.025,.9,1,0,0,LI);for(const x of[-2.6,0,2.6])caja(F,'#fff8e0',x,3.17,.3,.5,.03,.12)}
  caja(F,'#c9cdd0',0,.02,.28,w-.8,.1,.55,CONC);for(const x of[-3.3,-2,2,3.3]){const q=F.w(x,.95);F.p(TUBO,'#f0c22e',x,.42,.95,.13,.84,.13);if(!BAJO)F.p(TUBO,'#23282b',x,.55,.95,.135,.14,.135);choca(q[0],q[1],.16,.16)}
  /* canastillas */
  if(!BAJO)for(let i=0;i<6;i++)caja(F,i%2?RO:NJ,3.35,.14+i*.1,.3,.46,.08,.32);
  /* costado largo sobre la Carrera 5 */
  {const p=(c[0]+b[0])/2,q=(c[1]+b[1])/2,ang=-(Math.PI/2)+Math.atan(.2336),G=sub(L,p,q,ang),l=(df-dh)*1.027;caja(G,NJ,0,4.6,.1,l,1.3,.24);caja(G,RO,0,3.86,.11,l,.18,.28);caja(G,'#ffffff',0,5.32,.1,l,.14,.3);banda(G,'Tiendas ara',l-.02,1.28,'#ee7420','#ffffff',0,4.6,.23,7);
   for(let i=0;i<6;i++){const x=-l/2+l/6*(i+.5);if(i===2||i===3){pvid(G,x,0,2.6,2.7,3)}else if(i===5)cortina(G,x,0,2.7,3,'#a9b0b2');else{pu_panel(G,i%2?'#f6c7a0':'#f4f0e6',x,1.7,.015,2.6,2.2,LI,.9);if(!BAJO)G.l(i%2?'Frutas y verduras':'Ahorra cada día',2.58,.7,NJ,'#ffffff',x,2.45,.03)}caja(G,'#dcdcd4',-l/2+l/6*i+.12,hh/2,.07,.24,hh,.16,PANE)}
   const z1=G.w(0,-2.6);choca(z1[0],z1[1],l,5.2,G.r)}
  ara_lote(PQ);muro(s0,k17_E(dh)-.4,dh,df)}

 /* ---- 9. Drogueria La Economia, esquina Carrera 5 ---- */
 {const L=M(0),B='#f3f4f1',AZ='#2452a5',RJ='#c8242a',h=3.75,d=10.4,ch=1.3,X1=-58.2;tipos(PANE,B);
  const a=[X1,0],b=[-(k17_E(0)-ch),0],c=[-k17_E(ch),-ch],e=[-k17_E(d),-d],f=[X1,-d],an5=-(Math.PI/2)+Math.atan(.2336);
  const caras=[[b,a],[c,b],[e,c]].map(([p,q])=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),g=-Math.atan2(q[1]-p[1],q[0]-p[0]);return[sub(L,(p[0]+q[0])/2,(p[1]+q[1])/2,g),l]});
  pared(L,B,f,e,-.3,h);pared(L,B,a,f,-.3,h);
  const[[F,lf],[C,lc],[G,lg]]=caras;
  /* frente: mostrador abierto a la calle con estantes de remedios */
  const local=(U,l,vs)=>{conVanos(U,B,-l/2,l/2,h,vs);for(const[x0,x1,hh,p=1.6]of vs){cuarto(U,x0,x1,hh+.03,p,'#eef0ee','#dcd9cc','#e9ecea');U.q('#f0ece4',[x0,.05,-p+.1],[x1,.05,-p+.1],[x1,hh,-p+.1],[x0,hh,-p+.1],ESTA)}
   let x=-l/2;for(const v of[...vs,[l/2,l/2,0]]){if(v[0]-x>.05){const m=(x+v[0])/2,w=v[0]-x;U.p(pu_CARA,AZ,m,.42,.012,w,.84,1,0,0,PANE);U.p(pu_CARA,RJ,m,.93,.013,w,.16,1,0,0,LI)}x=v[1]}};
  local(F,lf,[[-lf/2+.35,.1,2.6],[.5,lf/2-.35,2.6]]);local(C,lc,[[-.65,.65,2.5,.5]]);local(G,lg,[[-1.2,1.4,2.6],[2,lg/2-.6,2.6]]);
  const vitr=(U,m,w)=>{caja(U,'#dfe3e4',m,.5,-.3,w,1,.45);pu_panel(U,PU_VID,m,.55,-.065,w*.94,.72,V,.8);caja(U,'#c9ccca',m,1.02,-.3,w+.04,.05,.5);if(!BAJO)for(let i=0;i<w/.35;i++)caja(U,pic2(['#f7f3e6','#58a65c','#2061a8','#d8342b','#8fd0d8']),m-w/2+.2+i*.35,1.14,-.3,.14,.2,.12)};
  vitr(F,-lf/4-.05,lf/2-.55);vitr(G,.1,2.5);vitr(G,(2+lg/2-.6)/2,lg/2-2.7);
  cortina(G,-lg/2+1.7,0,2.1,2.55,'#b9b3a5');pu_ventana(G,-1.9,1.85,0,.7,.9);
  for(const[U,l]of caras){U.p(UNO,'#ffffff',0,3.06,.09,l,.82,.18,0,0,LI);U.p(UNO,AZ,0,2.68,.1,l,.1,.2,0,0,LI);U.p(UNO,RJ,0,3.42,.1,l,.07,.2,0,0,LI)}
  F.l('Droguería La Economía',lf-.02,.62,'#ffffff','#c8242a',0,3.05,.19);G.l('Droguería La Economía',5.6,.62,'#ffffff','#c8242a',lg/2-2.8,3.05,.19);G.l('Inyectología',lg-5.6,.62,'#ffffff','#2452a5',-2.8,3.05,.19);
  /* cruz verde de farmacia */
  {for(const[x,y]of[[.62,.2],[.2,.62]])caja(C,'#2f9a55',0,3.06,.22,x,y,.06)}
  /* techo de zinc oxidado a varias aguas, alero sobre el anden */
  const al=1.15,y0=3.82,O=[[X1,al],[b[0]-.35,al],[c[0]-al*.92,-ch+.45],[e[0]-al,-d],[X1,-d]],top=[[-60.4,5.35,-4.6],[-60.4,5.35,-6.4]];
  const lam=(P,Q,T1,T2,n)=>{for(let i=0;i<n;i++){const m=(A,B,t)=>A.map((v,j)=>v+(B[j]-v)*t),k=PU_OXI[(i*3+n)%4],o=i%2*.03;const p=[m(P,Q,i/n),m(P,Q,(i+1)/n),m(T2,T1,(i+1)/n),m(T2,T1,i/n)].map(v=>[v[0],v[1]+o,v[2]]);L.q(k,...p,ZINC)}};
  const o3=O.map(q=>[q[0],y0-.35,q[1]]),tp=[X1,5.35,-4.6];
  lam(o3[1],o3[0],tp,top[0],5);lam(o3[2],o3[1],top[0],top[0],2);lam(o3[3],o3[2],top[0],top[1],9);L.q(PU_OXI[1],[X1,y0-.35,-d],[e[0]-al,y0-.35,-d],top[1],[X1,5.35,-6.4],ZINC);L.q(PU_OXI[2],top[1],top[0],tp,[X1,5.35,-6.4],ZINC);
  /* cara de abajo y borde del alero */
  const bas=[[a,O[0]],[b,O[1]],[c,O[2]],[e,O[3]]];for(let i=0;i<3;i++){const[p,P1]=bas[i+1],[q,Q1]=bas[i];L.q('#5a4a3c',[p[0],h,p[1]],[q[0],h,q[1]],[Q1[0],y0-.4,Q1[1]],[P1[0],y0-.4,P1[1]],MADE,[.45,.45,.85,.85]);L.q('#5c4a3a',[P1[0],y0-.48,P1[1]],[Q1[0],y0-.48,Q1[1]],[Q1[0],y0-.33,Q1[1]],[P1[0],y0-.33,P1[1]],MADE)}
  L.t('#b9b2a4',[b[0],.02,0],[c[0],.02,c[1]],[-63.9,.02,0],CONC);L.t('#b9b2a4',[b[0],.02,0],[-63.9,.02,0],[c[0],.02,c[1]],CONC);if(!BAJO){pu_silla(F,lf/2-.5,.55,.3,'#e9e6df');pu_matera(C,.95,.28,1.1);pu_antena(L,-61,4.6,-7)}
  muro(58.2,63.9-ch,0,d);{const g=G.w(0,-1.6);choca(g[0],g[1],lg,3.2,G.r)}}

 /* cables de la fachada: bajantes de un local a otro */
 if(!BAJO){const F=M(0);for(const[a,b,y,q]of[[5.6,16.6,6.1,.4],[16.6,24.6,3.98,.18],[24.6,35,4.35,.25]])for(let i=0;i<8;i++){const u=i/8,v=(i+1)/8,Y=t=>y-q*4*t*(1-t),x0=-(a+(b-a)*u),x1=-(a+(b-a)*v);for(const o of[0,.09])F.q('#23211f',[x1,Y(v)+o,.66],[x0,Y(u)+o,.66],[x0,Y(u)+o+.025,.66],[x1,Y(v)+o+.025,.66],LI)}}
 /* sombra para el calor bajo voladizos y aleros */
 for(const[s,d]of[[8,.6],[38,-.7],[45,-.7],[60,-.6]]){const q=k17_P(s,d);SOMBRAS.push([q[0],q[1],1.8])}
 sd=semilla;pu_det=det0}
/* ---- parqueadero del Ara: a = -3,8..3,8 (a la izquierda carros, a la derecha motos), b = 0 (anden) .. -10,8 (tienda) ---- */
const ARA_V=[['c',-2.72,-3.05,0],['c',-2.72,-7.45,Math.PI],['m',2.75,-2.1,-1.25],['m',2.75,-3.3,-1.25],['m',2.75,-5.7,-1.25]];
function ara_lote(F){const c_=(c,a,y,b,sx,sy,sz,ti=LISO,g=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,g,rx,ti),AM='#f0c22e',BL='#eceade',NJ='#ee7420';
 {const q=F.w(0,-5.3);PISOS.push({x:q[0],z:q[1],w:3.8,d:5.5,s:Math.sin(F.r),c:Math.cos(F.r),y:F.y0+.015})}
 c_('#a7a39a',0,-.235,-5.3,7.6,.5,11,CONC);for(const b of[-3.6,-7.2])c_('#8b877e',0,.012,b,7.6,.012,.05);for(const a of[-1.75,1.75])c_('#98948a',a,.012,-5.3,.04,.012,11);
 /* lineas pintadas, flecha y topes */
 const li=(c,a,b,x,z)=>c_(c,a,.022,b,x,.012,z);for(const b of[-.75,-5.25,-9.7])li(BL,-2.75,b,2,.09);li(BL,-1.75,-5.2,.09,9);for(let i=0;i<6;i++)li(AM,2.75,-1.45-i*1.2,2,.07);li(AM,1.75,-4.45,.07,6.1);
 li(BL,0,-2.6,.16,1.5);for(const e of[-1,1])F.p(UNO,BL,e*.2,.022,-3.45,.15,.012,.75,e*.62,0,LISO);
 for(const b of[-5,-9.45]){c_('#d9d6cb',-2.75,.09,b,1.7,.15,.2,CONC);c_(AM,-2.75,.1,b,.4,.155,.205)}
 c_('#d9d6cb',3.68,.09,-4.4,.14,.15,6.2,CONC);
 /* carritos de mercado en su riel, junto a la puerta */
 for(const e of[-.36,.36])c_('#8d9296',3.1+e,.5,-9.35,.04,.04,2);for(const b of[-8.4,-10.3])for(const e of[-.36,.36])c_('#8d9296',3.1+e,.26,b,.04,.5,.04);
 for(let i=0;i<(BAJO?3:5);i++){const b=-10-i*-.27;for(const e of[-.25,.25]){c_('#b4babc',3.1+e,.8,b,.025,.34,.7);c_('#6f7679',3.1+e,.33,b,.03,.5,.03)}c_('#b4babc',3.1,.64,b,.5,.02,.7);c_('#d42a2c',3.1,1.02,b+.38,.54,.05,.05)}
 {const k=F.ch(3.1,-9.35,.8,2);k.alto=1}
 /* aviso de la entrada */
 c_('#3a3f42',3.55,1.7,.15,.1,3.4,.1);c_(NJ,3.1,3,.15,1.2,.62,.12);c_('#ffffff',3.1,2.5,.15,1.2,.4,.12);c_('#d42a2c',3.1,3.34,.15,1.2,.07,.13);for(const g of[0,Math.PI]){const z=g?.08:.22;F.l('ara',1,.5,NJ,'#ffffff',3.1,3.01,z,g);F.l('Parqueadero',1.12,.3,'#ffffff','#d42a2c',3.1,2.5,z,g)}F.ch(3.55,.15,.14,.14);
 for(const a of[-3.6,1.9])F.p(TUBO,AM,a,.42,.1,.12,.84,.12);F.ch(-3.6,.1,.14,.14);
 F.l('SOLO CLIENTES',2.2,.3,'#ffffff','#1d2125',-3.74,2.2,-3,Math.PI/2);if(!BAJO){c_('#3a3f42',-3.6,2.4,-10.4,.08,4.8,.08);c_('#fff8e0',-3.25,4.8,-10.4,.7,.08,.2)}}
/* motos y carros de verdad: se pueden mirar, y correr si estorban */
if(typeof parqueadas==='function'){const f=parqueadas;parqueadas=function(){f();const q0=k17_P(54.4,0),F=pu_F(q0[0],q0[1],k17_r);ARA_V.forEach(([k,a,b,g],i)=>{if(BAJO&&(i===1||i===3))return;const p=F.w(a,b),m=k==='c'?geCarro(i?'camioneta':'sedan',i?'#e9ecee':'#7d1f2a'):geMoto(['#1d2a3a','#d8342b','#2b8a7c'][i%3]);S.add(m);suelto(m,k==='c'?'carro':'moto',p[0],p[1],k17_r+g+Math.PI,{par:1})})}}
