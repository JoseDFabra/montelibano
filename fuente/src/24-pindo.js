/* ---- camino a El Pindo: parque Ancizar Florez, puente, colegio, cancha La Campina, potreros y aeropuerto. Medido en el satelite de Maps (2026) y en Street View (jul 2026 / feb 2013) ---- */
/* marco: origen, giro. w(a,b): a = hacia la derecha de quien mira de frente, b = hacia el frente */
const PN_B='#f4f3ee',PN_AZ='#27509a',PN_G='#aeb5b7',PN_N='#23272b',PN_AM='#e3b41e',PN_CO='#b9b5aa';
const pn_y=(x,z,h=0)=>alt(x,z)+h,pn_h=(i,j)=>su_h(i*3.1+7,j*1.7+3);
const pn_rio=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
/* cuadro plano pegado al terreno, partido en n x m */
function pn_piso(c,A,B,C2,D,h,ti,n=1,m=1){for(let i=0;i<n;i++)for(let j=0;j<m;j++){const p=(u,v)=>{const q=pn_rio(pn_rio(A,B,u),pn_rio(D,C2,u),v);return[q[0],pn_y(q[0],q[1],h),q[1]]};su_piso(typeof c==='function'?c(i,j):c,p(i/n,j/m),p((i+1)/n,j/m),p((i+1)/n,(j+1)/m),p(i/n,(j+1)/m),ti)}}
/* recorre una linea quebrada cada 'paso' metros, corrida 'o' metros a la derecha del avance */
function pn_linea(P,paso,o,fn){let s=0,k=0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;for(;s<L;s+=paso)fn(a[0]+ux*s-uz*o,a[1]+uz*s+ux*o,Math.atan2(-uz,ux),k++,ux,uz);s-=L}}
const pn_C5=[[-470.4,592.9],[-486,604.5],[-504.3,612.9],[-560,618.5],[-656,626.6],[-699,630.1],[-745,634.6],[-784.7,639.7],[-825.5,651.7],[-869.6,680.5],[-904.6,717],[-957,769.5],[-1025.5,839.4],[-1065,872.5],[-1091.3,889.6]];
const pn_LO=[[-1091.3,889.6],[-1130,869],[-1147,860.5],[-1204,826],[-1239.8,801.6],[-1262,796.5],[-1288.8,795],[-1318,796],[-1337.9,802.5],[-1348,816],[-1350,836],[-1347,867],[-1342,899],[-1336,976.4],[-1331,1045.8],[-1327,1104],[-1326,1152],[-1329,1194],[-1355.5,1261],[-1415,1337]];
/* eje de la pista 18/36 */
const PN_P0=[-1295.5,900],PN_PL=1101,PN_PU=(()=>{const x=96.5,z=1097,l=Math.hypot(x,z);return[x/l,z/l]})(),PN_PW=13;
const pn_pi=(t,l)=>[PN_P0[0]+PN_PU[0]*t-PN_PU[1]*l,PN_P0[1]+PN_PU[1]*t+PN_PU[0]*l];/* t = metros desde la cabecera norte; l positivo = oeste */
LUGAR.pindo=[-1185,950];LUGAR.ancizar=[-355,523];LUGAR.alianza=[-872,684];
/* ---- lo que nadie mas puede ocupar ---- */
RESERVA.push([[-1372,740],[-1130,740],[-1130,2060],[-1372,2060]],[[-495,585],[-560,592],[-700,602],[-700,560],[-800,560],[-960,640],[-1000,740],[-1130,800],[-1200,770],[-1360,770],[-1420,880],[-1420,1130],[-1130,1130],[-1060,930],[-940,860],[-840,850],[-800,690],[-700,664],[-560,652],[-495,647]],[[-376,489],[-336,529],[-357,549.5],[-396,511]]);
/* ---- piezas ---- */
/* poste de cerca con alambre hasta el siguiente */
function pn_alambre(P,o,paso=3.2,c='#6f5b44',al=[.35,.75,1.15],salta){let an=null;pn_linea(P,paso,o,(x,z,r,k)=>{if(salta&&salta(x,z)){an=null;return}const y=pn_y(x,z),h=1.3+pn_h(k,o|0)*.25;pon(pu_TRON,pn_h(k,5)>.75?'#a7a296':c,x,y+h/2,z,pn_h(k,1),.13,h,.13,(pn_h(k,2)-.5)*.12,CORTEZA);if(an){const dx=x-an[0],dz=z-an[2],L=Math.hypot(dx,dz),R=Math.atan2(-dz,dx);for(const q of BAJO?[al[2]]:al)for(const g of[0,Math.PI])pon(pu_CARA,'#8d8a82',(x+an[0])/2,(y+an[1])/2+q,(z+an[2])/2,R+g,L,.018,1,0,LISO)}an=[x,y,z]});}
/* malla ciclonica: poste de tubo, murete, alambre en rombos */
function pn_malla(P,o,op={}){const h=op.h||2.1,mu=op.mu||0,c=op.c||'#8f979a',paso=op.paso||3.2;let an=null;pn_linea(P,paso,o,(x,z,r,k)=>{const y=pn_y(x,z);if(op.salta&&op.salta(x,z)){an=null;return}
 if(op.pc)pon(UNO,op.pc,x,y+h/2,z,r,.2,h,.2,0,PANE);else pon(pu_TRON,c,x,y+h/2,z,r,.07,h,.07,0,LISO);
 if(an){const dx=x-an[0],dz=z-an[2],L=Math.hypot(dx,dz),R=Math.atan2(-dz,dx),mx=(x+an[0])/2,mz=(z+an[2])/2,my=(y+an[1])/2,ux=dx/L,uz=dz/L;if(L>paso*1.6){an=[x,y,z];return}
  if(mu)pon(UNO,op.mc||'#9b9689',mx,my+mu/2-.1,mz,R,L,mu+.2,.16,0,op.mc?PANE:CONC);const n=BAJO?0:Math.round(L/.42),H=h-mu;
  for(const g of[0,Math.PI]){pon(pu_CARA,c,mx,my+h-.04,mz,R+g,L,.04,1,0,LISO)}
  for(let i=-Math.round(H/.42);i<n;i++)for(const s of[0,1]){let u0=i*.42,u1=u0+H,v0=0,v1=H;if(u0<0){v0=-u0;u0=0}if(u1>L){v1=H-(u1-L);u1=L}if(u1<=u0)continue;const q=(u,v)=>{const w=s?L-u:u;return[an[0]+ux*w,my+mu+v,an[2]+uz*w]},e=.011,A=q(u0,v0),B=q(u1,v1),E=[A[0],A[1]+e*2,A[2]],D=[B[0],B[1]+e*2,B[2]];quad(c,A,B,D,E,LISO);quad(c,E,D,B,A,LISO)}
  if(op.pua&&!BAJO)for(let i=0;i<L/.38;i++){const u=(i+.5)*.38,w=[an[0]+ux*u,an[2]+uz*u];for(let j=0;j<6;j++){const a=j*1.047,b=a+1.047,p=t=>[w[0]+ux*Math.cos(t)*.24,my+h+.25+Math.sin(t)*.24,w[1]+uz*Math.cos(t)*.24],A=p(a),B=p(b),up=q=>[q[0],q[1]+.02,q[2]];quad('#6d7376',A,B,up(B),up(A),LISO);quad('#6d7376',up(A),up(B),B,A,LISO)}}}
 an=[x,y,z]})}
/* choques de una cerca, por tramos rectos */
const pn_chocaL=(P,o,g=.25,salta)=>{pn_linea(P,4,o,(x,z,r,k,ux,uz)=>{const X=x+ux*2,Z=z+uz*2;if(!(salta&&salta(X,Z)))choca(X,Z,4.1,g,r)})};
/* arbol de copa alta (roble, eucalipto) para la alameda */
function pn_alto(x,z,k,c,claro){const y=alt(x,z),H=6.4*k,g=pn_h(x|0,z|0)*6;pon(TRONCO,claro?'#c9bda8':'#7a6650',x,y+H*.45,z,g,.42*k,H,.42*k,.05,CORTEZA);for(let i=0;i<3;i++){const a=g+i*2.09;pon(pu_PALO,claro?'#c9bda8':'#7a6650',x+Math.sin(a)*.8*k,y+H*.86,z+Math.cos(a)*.8*k,a,.16*k,2.6*k,.16*k,.6,CORTEZA);su_lobo(x+Math.sin(a)*1.5*k,y+H*1.02+i*.5,z+Math.cos(a)*1.5*k,1.75*k,1.35*k,c,BAJO?4:5,x,y+H*.8,z)}su_lobo(x,y+H*1.25,z,1.8*k,1.5*k,c,BAJO?4:6,x,y+H*.8,z);su_copas.push([x,z,2.6*k,H]);SOMBRAS.push([x,z,2.6*k])}
/* arbol frondoso de orilla: copa ancha que alcanza a tapar la via */
function pn_fronda(x,z,k,c){const y=alt(x,z),g=pn_h(x*1.3|0,z*1.7|0)*6,H=4.6*k;pon(TRONCO,'#6b5a46',x,y+H*.45,z,g,.6*k,H,.6*k,.07,CORTEZA);const n=BAJO?5:8,Y=y+H*1.15;for(let i=0;i<n;i++){const a=g+i*2.4,q=i?2.5*k*Math.sqrt(i/n)+.5:0,h=H*(1.02+(1-i/n)*.42)+Math.sin(i*4+g)*.4;if(i&&i<4)pon(pu_PALO,'#6b5a46',x+Math.sin(a)*q*.5,y+H*.92,z+Math.cos(a)*q*.5,a,.2*k,2.6*k,.2*k,.75,CORTEZA);su_lobo(x+Math.sin(a)*q,y+h,z+Math.cos(a)*q,(2.1-i*.08)*k,1.35*k,i%3?c:su_mez(c,'#8fa552',.3),BAJO?4:6,x,Y-1,z)}su_copas.push([x,z,3.7*k,H]);SOMBRAS.push([x,z,3.6*k])}
/* mata tupida de monte: arbusto alto que tapa la vista */
function pn_monte(x,z,r){const y=alt(x,z),c=pic2(['#4a6b36','#3f5f30','#557a3a','#64853f']);su_lobo(x,y+r*.62,z,r,r*.85,c,BAJO?4:6,x,y,z);su_copas.push([x,z,r*.9,r])}
/* cebu: 0 parado, 1 pastando, 2 echado */
function pn_vaca(x,z,g,c,po=0,k=1){const F=pu_F(x,z,g,alt(x,z)-(po===2?.5*k:0)),o=su_mez(c,'#2a201a',.55),e=(G,cc,h,v,sx,sy,sz,rx=0,u=0,rr=0)=>F.p(G,cc,u*k,h*k,v*k,sx*k,sy*k,sz*k,rr,rx,LISO);
 e(BOL12,c,1.02,-.05,.36,.42,.86);e(BOL12,c,1.06,-.55,.33,.38,.42);e(BOL12,c,1.42,.42,.17,.24,.24);const ca=po===1?[.34,1.28]:[1.42,1.18];e(TUBO,c,po===1?.78:1.24,.88,.24,.72,.3,po===1?2.35:.95);e(BOL12,c,ca[0],ca[1],.13,.15,.26,po===1?.9:.35);e(BOL12,o,ca[0]-(po===1?.12:.07),ca[1]+(po===1?.1:.2),.085,.085,.09);
 for(const u of[-1,1]){e(CONO,'#d9d0bd',ca[0]+.2,ca[1]-.1,.05,.22,.05,-.2,u*.1);e(BOL12,c,ca[0]+.02,ca[1]-.12,.13,.05,.05,0,u*.2);if(po!==2)for(const v of[-.62,.42])e(pu_TRON,c,.36,v,.13,.76,.13,v<0?.06:-.04,u*.2)}
 e(pu_TRON,o,.86,-.97,.04,.72,.04,.12);if(po!==2)choca(x,z,.7,1.7,g)}
const pn_garza=(x,z,g)=>{const y=alt(x,z),s=Math.sin(g),c=Math.cos(g),e=(G,k,h,v,sx,sy,sz,rx=0)=>pon(G,k,x+s*v,y+h,z+c*v,g,sx,sy,sz,rx,LISO);e(BOL12,PN_B,.36,0,.09,.1,.2);e(pu_TRON,PN_B,.52,.17,.035,.3,.035,.4);e(BOL12,PN_B,.68,.24,.04,.045,.07);e(CONO,'#e0a62c',.67,.34,.03,.12,.03,1.57);for(const u of[-.04,.04])pon(pu_TRON,'#3a3a34',x+c*u,y+.14,z-s*u,g,.015,.3,.015,0,LISO)};
/* siembra por zona: puntos fijos segun la semilla de la obra */
const pn_lejos=(x,z,m=1)=>{const c=calleCerca(x,z);return!c||c.d>ANDEN+m};
/* ---- Parque Ancizar Florez ---- */
const pn_PK=[[-375.7,491.2],[-338.3,529],[-357,545.9],[-392,510.3]];
function pn_parque(){const[A,B,C2,D]=pn_PK,h=HAND+.01;pn_piso((i,j)=>(i+j)%3?'#8a7a5c':'#94835f',A,B,C2,D,h-.03,TIER,6,4);
 /* senderos de adoquin y bordes */
 const M=(u,v)=>pn_rio(pn_rio(A,B,u),pn_rio(D,C2,u),v);for(const[u0,v0,u1,v1]of[[0,0,1,.09],[0,.91,1,1],[0,.09,.05,.91],[.95,.09,1,.91],[.66,.09,.72,.91]])pn_piso((i,j)=>['#a5645a','#97594f','#a96f60'][(i*2+j)%3],M(u0,v0),M(u1,v0),M(u1,v1),M(u0,v1),h,typeof ADOQ!=='undefined'?ADOQ:TABL,u1-u0>.5?14:1,v1-v0>.5?8:1);
 /* cancha sintetica con malla */
 /* norte-sur, como en el satelite */
 const G=pu_F(-371.5,515,0,alt(-371.5,515)+HAND+.02),W=(a,b)=>G.w(a,b),w=6.6,d=10.8;pn_piso('#2f6a43',W(-w,-d),W(w,-d),W(w,d),W(-w,d),HAND+.05,LISO,3,5);const ra=(a0,b0,a1,b1)=>pn_piso('#eef0ea',W(a0,b0),W(a1,b0),W(a1,b1),W(a0,b1),HAND+.066,LISO,Math.abs(a1-a0)>4?3:1,Math.abs(b1-b0)>4?5:1),g=.045;
 for(const s of[-1,1]){ra(-w+.3,s*(d-.3)-g,w-.3,s*(d-.3)+g);ra(s*(w-.3)-g,-d+.3,s*(w-.3)+g,d-.3);ra(-2.6,s*(d-3)-g,2.6,s*(d-3)+g);for(const u of[-2.6,2.6])ra(u-g,Math.min(s*(d-3),s*(d-.3)),u+g,Math.max(s*(d-3),s*(d-.3)));
  /* arcos */for(const u of[-1.5,1.5])G.p(pu_PALO,PN_B,u,1.05,s*(d-.35),.09,2.1,.09);G.p(UNO,PN_B,0,2.1,s*(d-.35),3.1,.09,.09,0,0,LISO);for(let i=0;i<7;i++)G.p(pu_CARA,'#dfe3e0',-1.5+i*.5,1.05,s*(d-.02),.02,2.1,1,s<0?0:Math.PI,0,LISO)}ra(-w+.3,-g,w-.3,g);
 {const q=W(0,0);for(let i=0;i<16;i++){const a=i*.3927,b=a+.3927,p=(t,r)=>{const e=W(Math.sin(t)*r,Math.cos(t)*r);return[e[0],pn_y(e[0],e[1],HAND+.066),e[1]]};su_piso('#eef0ea',p(a,1.8),p(b,1.8),p(b,1.9),p(a,1.9),LISO)}}
 const esq=[W(-w,-d),W(w,-d),W(w,d),W(-w,d),W(-w,-d)],puerta=(x,z)=>{const q=W(w,-2);return Math.hypot(x-q[0],z-q[1])<1.7};
 for(let i=0;i<4;i++){const L=[esq[i],esq[i+1]];pn_malla(L,0,{h:3.4,mu:.45,mc:'#e9e9e4',c:'#c4cccc',paso:3,salta:puerta});pn_chocaL(L,0,.2,puerta)}
 for(const[a,b]of[[-w,-d],[w,-d],[w,d],[-w,d]]){G.p(pu_PALO,'#c4cccc',a,3.4,b,.16,6.8,.16);G.p(UNO,'#eceadf',a*.93,6.7,b*.96,.7,.28,.18,Math.atan2(-a,-b),.4,LISO)}
 /* arboles viejos con la base encalada, bancas verdes */
 for(const[u,v,k]of[[.1,.2,1.5],[.06,.72,1.35],[.24,.94,1.2],[.55,.93,1.3],[.8,.25,1.5],[.86,.6,1.6],[.78,.88,1.25],[.93,.12,1.1]]){const p=M(u,v),y=alt(...p)+HAND;su_arbol(p[0],p[1],k,pic2(['#5a7638','#4d6a34','#6b843f']),1);pon(TUBO,'#eceae2',p[0],y+.55,p[1],0,.62*k,1.15,.62*k,0,PANE);choca(p[0],p[1],.7,.7);SOMBRAS.push([p[0],p[1],3.3*k])}
 for(const[u,v,q]of[[.75,.3,0],[.75,.7,0],[.12,.5,1.57],[.88,.42,-1.57],[.9,.8,3.1]]){const p=M(u,v),B2=pu_F(p[0],p[1],.72+q,alt(...p)+HAND);for(let i=0;i<3;i++){B2.p(UNO,'#3f9a55',0,.45,-.18+i*.17,1.7,.04,.13,0,0,LISO);if(i<2)B2.p(UNO,'#3f9a55',0,.68+i*.2,-.28,1.7,.13,.04,0,-.15,LISO)}for(const a of[-.7,.7]){B2.p(UNO,PN_N,a,.24,0,.05,.48,.42,0,0,LISO)}B2.ch(0,0,1.7,.55)}
 for(let i=0;i<(BAJO?12:40);i++){const u=r2(),v=.12+r2()*.76,p=M(u,v),q=p[0]+371.5,e=p[1]-515;if(Math.abs(q)<w+.5&&Math.abs(e)<d+.5)continue;su_pasto(p[0],alt(...p)+HAND,p[1],.18+r2()*.2)}
 {const p=M(.02,.02),T0=pu_F(p[0],p[1],.72+Math.PI,alt(...p)+HAND);for(const a of[-1.3,1.3])T0.p(pu_PALO,'#8d9296',a,1,0,.08,2,.08);T0.l('PARQUE ANCÍZAR FLÓREZ',2.9,.5,'#1f6b46','#ffffff',0,1.8,.04);T0.l('PARQUE ANCÍZAR FLÓREZ',2.9,.5,'#1f6b46','#ffffff',0,1.8,-.04,Math.PI);T0.ch(0,0,2.8,.2)}}
/* ---- salida del pueblo: kioscos a la izquierda, muro largo pintado a la derecha ---- */
function pn_kiosco(){const F=pu_F(-511.5,622.4,3.04,alt(-511.5,622.4)+HAND),w=15,d=6;F.p(UNO,'#b5553f',0,.02,0,w,.16,d,0,0,TABL);PISOS.push({x:F.x,z:F.z,w:w/2,d:d/2,s:Math.sin(F.r),c:Math.cos(F.r),y:F.y0+.1});F.p(UNO,'#c8622e',0,1.45,-d/2,w,2.9,.16,0,0,PANE);F.ch(0,-d/2,w,.25);
 for(let i=0;i<9;i++)F.p(pu_CARA,['#7a2f4a','#e0a02c','#3f6a3a','#d8842c','#5a2a3a'][i%5],-w/2+1+i*1.6,.9+pn_h(i,2)*.7,-d/2+.09,1.3,.6+pn_h(i,3)*.8,1,0,0,LISO);
 for(const e of[-1,0,1]){F.p(UNO,'#a5603f',e*(w/2-.3),1.35,d/2-.3,.32,2.7,.32,0,0,LADR);F.ch(e*(w/2-.3),d/2-.3,.35,.35)}F.q('#3f7fc0',[-w/2-.4,2.75,d/2+.5],[w/2+.4,2.75,d/2+.5],[w/2+.4,3.25,-d/2-.2],[-w/2-.4,3.25,-d/2-.2],ZINC);F.q('#7d8a94',[-w/2-.4,3.2,-d/2-.2],[w/2+.4,3.2,-d/2-.2],[w/2+.4,2.7,d/2+.5],[-w/2-.4,2.7,d/2+.5],ZINC);F.p(UNO,'#e9e6dc',0,2.72,d/2+.48,w+.8,.16,.05,0,0,LISO);
 F.p(UNO,'#5a3a68',3,.85,-.6,4.4,.1,1.1,0,0,LISO);F.p(UNO,'#4a2f55',3,.42,-.6,4,.8,.8,0,0,LISO);F.ch(3,-.6,4.4,1.1);for(const a of[-5,-2.4]){F.p(TUBO,'#eceae4',a,.8,0,1,.05,1,0,0,LISO);F.p(pu_PALO,'#b9bcba',a,.42,0,.08,.8,.08);F.ch(a,0,1.1,1.1);for(let i=0;i<4;i++)pu_silla(F,a+Math.sin(i*1.57)*.85,Math.cos(i*1.57)*.85,i*1.57+Math.PI,'#b3362c',.1)}pu_matera(F,w/2-.8,d/2-.9,1);
 for(const a of[-6,0,5.6]){const p=F.w(a,d/2+1.1);pn_alto(p[0],p[1],.62,'#5a7a3a')}}
const pn_MU=[[-500,611.7],[-560,618.5],[-656,626.6],[-688,629.2]];
function pn_muro(i){const L=pn_MU,o=5.45,Q=i<3?[pn_rio(L[0],L[1],i/3),pn_rio(L[0],L[1],(i+1)/3)]:i<8?[pn_rio(L[1],L[2],(i-3)/5),pn_rio(L[1],L[2],(i-2)/5)]:[L[2],L[3]];
 pn_malla(Q,o,{h:2.5,mu:.95,mc:i<5?PN_B:'#dcd9cf',pc:'#e6e3da',c:'#7f8689',paso:3,pua:i<3});
 pn_linea(Q,3,o-.09,(x,z,r,k,ux,uz)=>{if(i<4||pn_h(k+i*9,4)<.35)return;const y=pn_y(x+ux*1.5,z+uz*1.5),R=r+Math.PI,c=['#2f7f8a','#c9632c','#3f8a4a','#8a3f6a','#2f5fa8','#d9a52c'];for(let j=0;j<5;j++){const u=.4+j*.5+pn_h(k,j)*.2;pon(j%2?pu_CARA:pu_CARA,c[(k*3+j*2+i)%6],x+ux*u,y+.3+pn_h(j,k)*.35,z+uz*u-.0,r+Math.PI,.42+pn_h(k+j,3)*.3,.3+pn_h(k,j+4)*.35,1,0,LISO)}});
 /* monte del lote de atras */
 pn_linea(Q,BAJO?6:3.4,o+3,(x,z,r,k,ux,uz)=>{const b=pn_h(k+i*31,6)*9;pn_monte(x-uz*b,z+ux*b,1.5+pn_h(k,8)*1.4);pn_monte(x-uz*(b*.3+.4),z+ux*(b*.3+.4),1.1+pn_h(k,3)*.6);if(k%4===1)pn_fronda(x-uz*(b*.6+4),z+ux*(b*.6+4),1.05+pn_h(k,9)*.4,pic2(su_VER))})}
/* cortina de matarraton y monte del lado sur */
function pn_cortina(a,b){pn_linea([a,b],BAJO?4:2.3,-6.3,(x,z,r,k,ux,uz)=>{const e=pn_h(k,1);pn_monte(x+uz*(.6+e*1.2),z-ux*(.6+e*1.2),1.4+e*.7);pn_monte(x+uz*3,z-ux*3+.4,2.3+e*.9);if(!(k%4))pn_fronda(x+uz*2.6,z-ux*2.6,1+e*.35,pic2(['#5a7638','#4a6b36','#6b843f']));if(!(k%3))su_pasto(x-uz*1,alt(x,z),z+ux*1,.4+e*.4)})}
/* poste de concreto con lampara */
const pn_poste=(x,z,r)=>{const y=alt(x,z);pon(TRONCO,'#b5b0a6',x,y+4.4,z,0,.26,8.8,.26,0,CONC);pon(UNO,'#8d9296',x+Math.sin(r)*.8,y+7.9,z+Math.cos(r)*.8,r,.06,.06,1.7,-.15,LISO);NOL=255;pon(UNO,'#e9e3cc',x+Math.sin(r)*1.7,y+8,z+Math.cos(r)*1.7,r,.24,.1,.6,0,LISO);NOL=0;no_foco(x+Math.sin(r)*1.7,y+7.95,z+Math.cos(r)*1.7,NCH.LED,16,1,2)};
/* ---- puente sobre la quebrada, camino de la cancha ---- */
const pn_BR=[-734,633.5],pn_BA=Math.atan2(-4.5/46.2,-1);/* mira al sur; a = a lo largo de la via */
function pn_puente(){const x=pn_BR[0],z=pn_BR[1],F=pu_F(x,z,.098,alt(x,z)),L=26;/* F: a hacia el este, b hacia el sur */
 const gy=(a,b)=>{const q=F.w(a,b);return alt(q[0],q[1])-F.y0};
 /* cauce con barranca y agua oscura, a los dos lados de la via */
 for(const s of[-1,1]){const E=4.9;for(let i=0;i<9;i++){const b0=s*(E+i*5),b1=s*(E+(i+1)*5),cu=b=>Math.sin(b*.07+.4)*3.5*Math.min(1,Math.abs(b)/14),c0=cu(b0),c1=cu(b1),p=(a,b,h)=>{const q=F.w(a,b);return[q[0],alt(q[0],q[1])+h,q[1]]};const up=(c,A,B,D,G2,t)=>s>0?su_piso(c,A,B,D,G2,t):su_piso(c,A,B,D,G2,t);
   up('#2f3f36',p(-4.2+c0,b0,.05),p(4.2+c0,b0,.05),p(4.2+c1,b1,.05),p(-4.2+c1,b1,.05),VIDR);
   for(const e of[-1,1]){up('#5f4c36',p(e*4.2+c0,b0,.05),p(e*6.2+c0,b0,.62),p(e*6.2+c1,b1,.62),p(e*4.2+c1,b1,.05),TIER);up('#6a5a3e',p(e*6.2+c0,b0,.62),p(e*9+c0,b0,.02),p(e*9+c1,b1,.02),p(e*6.2+c1,b1,.62),TIER)}
   const q=F.w(c0+7.4*(i%2?1:-1),b0);if(!BAJO||i%2)pn_monte(q[0],q[1],1.3+r2()*.8);const v=F.w(c0+(i%2?-1:1)*(8.4+r2()*2),b0+s*(3.4+r2()*2));pn_fronda(v[0],v[1],1.2+r2()*.45,pic2(['#3f5f30','#4a6b36','#557038']));if(!BAJO){const k=F.w(c0+(r2()-.5)*9,b1);su_pasto(k[0],alt(...k)+.1,k[1],.7+r2()*.5)}}
  F.p(UNO,'#8b8578',0,.12,s*4.86,L,.7,.14,0,0,CONC)}
 /* losa, bordillo, baranda amarilla */
 for(let i=0;i<4;i++){const a=-L/2+(i+.5)*L/4;for(const s of[-1,1]){F.p(UNO,'#8f897c',a,gy(a,s*4.1)+.12,s*4.2,L/4+.02,.36,1.4,0,0,CONC);F.p(UNO,'#a39d90',a,gy(a,s*3.4)+.22,s*3.42,L/4+.02,.44,.28,0,0,CONC)}}
 for(const s of[-1,1]){for(let i=0;i<=8;i++){const a=-L/2+i*L/8,y=gy(a,s*3.42)+.44;F.p(pu_PALO,PN_AM,a,y+.42,s*3.42,.09,.84,.09);if(i<8){F.p(UNO,PN_AM,a+L/16,y+.84,s*3.42,L/8+.04,.08,.08,0,0,LISO);F.p(UNO,'#c99a22',a+L/16,y+.45,s*3.42,L/8+.04,.05,.05,0,0,LISO)}}F.ch(0,s*3.5,L,.3)}
 /* tubo azul del acueducto en su cercha, lado izquierdo bajando */
 {const b=4.5,y=.9,c='#93a294';F.p(TUBO,'#2f6485',0,y,b,.62,L+5,.62,Math.PI/2,Math.PI/2,LISO);const n=11,l=(L+3)/n;for(const e of[-.46,.46])for(const h of[.35,1.55])F.p(UNO,c,0,h,b+e,L+3,.09,.09,0,0,LISO);for(let i=0;i<=n;i++){const a=-(L+3)/2+i*l;for(const e of[-.46,.46]){F.p(UNO,c,a,.95,b+e,.09,1.2,.07,0,0,LISO);if(i<n){const A=[a,i%2?1.55:.35,b+e],B=[a+l,i%2?.35:1.55,b+e],up=q=>[q[0],q[1]+.09,q[2]];F.q(c,A,B,up(B),up(A),LISO);F.q(c,up(A),up(B),B,A,LISO)}}F.p(UNO,c,a,1.55,b,.08,.07,.95,0,0,LISO)}
  for(const e of[-1,1]){F.p(UNO,'#8b8578',e*(L/2+1.6),.35,b,1,1,1.3,0,0,CONC);F.ch(e*(L/2+1.6),b,1,1.3)}}
 const p=F.w(L/2+4,-6.4);pn_poste(p[0],p[1],.098)}
/* tunel de monte antes y despues del puente */
function pn_bosque(a,b,o0=6.4,n=1){const V=['#3f5f30','#4a6b36','#557038','#64803c'];pn_linea([a,b],BAJO?4.4:2.7,0,(x,z,r,k,ux,uz)=>{for(const s of[-1,1]){const e=pn_h(k,s+3),p=q=>[x-uz*s*q,z+ux*s*q];let q=p(o0+.6+e*1.1);if(pn_lejos(q[0],q[1],.5))pn_monte(q[0],q[1],1.2+e*.8);q=p(o0+3.6+e*2);if(pn_lejos(q[0],q[1],1))pn_monte(q[0],q[1],2+e*1.2);
 if((k+(s>0))%2===0){q=p(o0+1.9+e);if(pn_lejos(q[0],q[1],1.4))pn_fronda(q[0],q[1],1.15+e*.4,V[(k+s+4)%4])}if(n>1&&k%3===0){q=p(o0+9+e*4);if(pn_lejos(q[0],q[1],3)){pn_fronda(q[0],q[1],1.45+e*.5,V[k%4]);pn_monte(q[0]+3,q[1]+2,2.2)}}if(!BAJO){q=p(o0-.6+e*.4);if(pn_lejos(q[0],q[1],.05))su_pasto(q[0],alt(...q),q[1],.35+e*.5)}}})}
/* ---- Institucion Educativa Alianza Para El Progreso ---- */
const pn_KM=[-880.8,678.5],PN_KR=.661;
const pn_K=()=>pu_F(pn_KM[0],pn_KM[1],PN_KR,alt(-885,672)+.1);
function pn_colFrente(){const F=pn_K(),gy=a=>{const q=F.w(a,0);return alt(q[0],q[1])-F.y0},RO='#c9566a',BL='#e2e2de',ga=5.6;
 for(let a=-30;a<30;a+=3){const m=a+1.5;if(Math.abs(m-ga)<2.6)continue;const y=gy(m);F.p(UNO,BL,m,y+1.05,0,3,2.5,.14,0,0,CORT);F.p(UNO,RO,m,y+2.36,0,3.05,.16,.2,0,0,LISO);F.p(UNO,RO,a,y+1.1,.02,.22,2.7,.24,0,0,PANE);F.ch(m,0,3,.3)}
 const y=gy(ga);for(const e of[-1,1]){F.p(UNO,RO,ga+e*2.25,y+1.35,.02,.42,3.1,.42,0,0,PANE);F.ch(ga+e*2.25,0,.45,.45)}
 /* porton gris: una hoja abierta */F.p(UNO,PN_G,ga+1.05,y+1.3,0,2.05,2.5,.07,0,0,LISO);F.ch(ga+1.05,0,2.1,.15);for(const q of[.05,1.35,2.52])F.p(UNO,'#8d9598',ga+1.05,y+q+.02,.045,2.05,.06,.03,0,0,LISO);F.p(UNO,PN_G,ga-2,y+1.3,-1,.07,2.5,2,0,0,LISO);
 F.p(UNO,'#2f4a78',ga,y+3.35,.1,4.9,1.15,.1,0,0,LISO);F.l('INSTITUCIÓN EDUCATIVA',4.6,.42,'#2f4a78','#f3e39a',ga,y+3.62,.17);F.l('ALIANZA PARA EL PROGRESO',4.6,.42,'#2f4a78','#ffffff',ga,y+3.15,.17);
 /* jardineras de ladrillo con cintas rojas */for(const[a0,a1]of[[-12,2.6],[8.6,22]]){const m=(a0+a1)/2,L=a1-a0,yy=gy(m);F.p(UNO,'#8f3f32',m,yy+.12,1.75,L,.4,.16,0,0,LADR);F.p(UNO,'#d9d3c4',m,yy+.34,1.75,L+.06,.06,.24,0,0,CONC);F.p(UNO,'#5f7a3a',m,yy+.1,.95,L,.3,1.5,0,0,PAST);F.ch(m,1.4,L,.9);for(let a=a0+.6;a<a1;a+=BAJO?1.6:.75)F.ma(a,yy+.5,.75,.34,pic2(['#b8402f','#9c4a34','#c9583a','#54703a']),BAJO?3:4)}
 F.p(UNO,'#a49e92',ga,y+.02,2.6,4.4,.1,5.2,0,0,CONC);
 for(const[p,q]of[[[-30,0],[-28.7,-40]],[[30,0],[29.4,-38]]])pn_tapia(F,p,q)}
function pn_tapia(F,A,B){const L=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.ceil(L/4),g=Math.atan2(-(B[1]-A[1]),B[0]-A[0]);for(let i=0;i<n;i++){const t=(i+.5)/n,a=A[0]+(B[0]-A[0])*t,b=A[1]+(B[1]-A[1])*t,q=F.w(a,b),y=alt(q[0],q[1])-F.y0;F.p(UNO,'#d8d4c8',a,y+1,b,L/n+.02,2.3,.14,g,0,BLOQ_());F.p(UNO,'#c9566a',a,y+2.2,b,L/n+.02,.12,.18,g,0,LISO);choca(q[0],q[1],L/n,.3,F.r+g)}}
const BLOQ_=()=>PANE;
/* bloque de aulas: corredor con columnas del lado 'fr' */
function pn_aulas(F,a,b,w,d,g,ct,mu){const q=F.w(a,b),y0=alt(...q)+.16,G=pu_F(q[0],q[1],F.r+g,y0),h=3.2,z=d/2-2.2;G.p(UNO,'#b5afa2',0,-.18,0,w+.3,.4,d+.3,0,0,CONC);G.p(pu_MURO,mu,0,h/2,-1.1,w,h,d-2.2,0,0,PANE);G.p(pu_CARA,'#c9566a',0,.4,z+.01,w,.8,1,0,0,PANE);G.ch(0,-1.1,w,d-2.2);
 const n=Math.max(2,Math.round(w/6));for(let i=0;i<n;i++){const x=-w/2+w/n*(i+.5);G.p(pu_CARA,'#5b6b73',x-1.5,1.05,z+.03,1,2.1,1,0,0,LISO);G.p(pu_CARA,'#5a6a5c',x+1,1.75,z+.03,2.4,1.1,1,0,0,LISO);for(let j=0;j<5;j++)G.p(pu_CARA,'#dfe2dc',x-.1+j*.55,1.75,z+.05,.05,1.1,1,0,0,LISO)}
 for(let i=0;i<=n;i++){const x=-w/2+.2+i*(w-.4)/n;G.p(UNO,PN_B,x,1.4,d/2-.2,.22,2.9,.22,0,0,PANE);G.ch(x,d/2-.2,.25,.25)}const H=h+1.25;for(const s of[-1,1]){const A=[-w/2-.5,h-.25,s*(d/2+.45)],B=[w/2+.5,h-.25,s*(d/2+.45)],D=[w/2+.5,H,0],E=[-w/2-.5,H,0];s>0?G.q(ct,A,B,D,E,ZINC):G.q(ct,B,A,E,D,ZINC);s>0?G.q('#8a877c',E,D,B,A,ZINC):G.q('#8a877c',D,E,A,B,ZINC)}for(const e of[1,-1]){const A=[e*w/2,h-.1,d/2],B=[e*w/2,h-.1,-d/2],D=[e*w/2,H-.1,0];e>0?G.t(mu,A,B,D,PANE):G.t(mu,B,A,D,PANE)}}
function pn_colegio(){const F=pn_K();
 pn_aulas(F,-24.5,-52,34,8.4,Math.PI/2,'#9fae7c','#ece6d2');pn_aulas(F,17,-63,17,8.4,0,'#8fa07a','#ece6d2');pn_aulas(F,24.6,-36,20,8,-Math.PI/2,'#8fa07a','#ece6d2')}
function pn_colegio2(){const F=pn_K();pn_aulas(F,-11,-8.5,16,9.5,Math.PI,'#d9dcda','#ece6d2');pn_aulas(F,21,-11,13,9,Math.PI,'#8fa9c9','#ece6d2');
 /* patio con cancha de micro */const P=(a,b)=>F.w(a,b);pn_piso((i,j)=>(i+j)%2?'#c4bfb2':'#bab5a8',P(-9,-55),P(9,-55),P(9,-31),P(-9,-31),.1,CONC,4,5);for(const[a0,b0,a1,b1]of[[-8,-54,8,-53.9],[-8,-32.1,8,-32],[-8,-54,-7.9,-32],[7.9,-54,8,-32],[-8,-43.05,8,-42.95]])pn_piso('#e9e4d2',P(a0,b0),P(a1,b0),P(a1,b1),P(a0,b1),.125,LISO,a1-a0>4?4:1,b1-b0>4?5:1);
 for(const s of[-1,1]){const b=-43+s*10.8,q=P(0,b),y=alt(...q)-F.y0;for(const e of[-1.5,1.5])F.p(pu_PALO,'#d8d4c8',e,y+1.05,b,.09,2.1,.09);F.p(UNO,'#d8d4c8',0,y+2.1,b,3.1,.09,.09,0,0,LISO);F.p(UNO,'#8d9296',0,y+2.6,b+s*.5,.12,3.4,.12,0,0,LISO);F.p(UNO,PN_B,0,y+3.4,b+s*.3,1.7,1.05,.06,0,0,LISO);F.ch(0,b+s*.5,.3,.3)}
 for(const[a,b,k]of[[-4.5,-25,1.7],[9.5,-24,1.5],[-15,-26,1.2],[1,-68,1.1]]){const q=P(a,b);su_arbol(q[0],q[1],k,pic2(['#4a6b36','#3f6230']),1);choca(q[0],q[1],.8,.8);SOMBRAS.push([q[0],q[1],3.4*k])}
 {const q=P(3,-22),y=alt(...q)-F.y0;F.p(pu_PALO,PN_G,3,y+3.2,-22,.08,6.4,.08);['#ffd23a','#1c4fa0','#d8342b'].forEach((c,i)=>F.p(UNO,c,3.6,y+[6,5.65,5.4][i],-22,1.1,[.44,.24,.24][i],.02,0,0,LISO));F.ch(3,-22,.3,.3)}
 pn_tapia(F,[-28.7,-40],[-28.2,-74]);pn_tapia(F,[29.4,-38],[29.3,-73]);pn_tapia(F,[-28.2,-74],[29.3,-73])}
/* frente al colegio: cerca, porton blanco, canecas azules, platano y mangos */
function pn_frenteCol(){const L=[[-843,663],[-869.6,680.5],[-904.6,717]],no=(x,z)=>Math.hypot(x+868.2,z-689.6)<1.8;pn_alambre(L,-6.2,2.6,'#8f897c',[.4,.8,1.2],no);pn_chocaL(L,-6.2,.2,no);
 const F=pu_F(-868.4,689.4,PN_KR+Math.PI,alt(-868.4,689.4));for(const e of[-1,1])F.p(UNO,PN_B,e*1.05,1.15,0,.12,2.3,.12,0,0,LISO);for(const h of[.2,1.15,2.2])F.p(UNO,PN_B,0,h,0,2.1,.07,.06,0,0,LISO);for(let i=0;i<8;i++)F.p(UNO,PN_B,-.9+i*.257,1.15,0,.03,2.1,.03,0,0,LISO);for(let i=0;i<4;i++)F.p(TUBO,i%3?'#2467a8':'#3a5f74',-2-i*.72,.45,.3+i%2*.4,.62,.92,.62,0,0,LISO);F.ch(-3,.5,3,.9);F.ch(0,0,2.1,.2);
 for(const[x,z]of[[-873,699],[-871.5,701.5],[-878,703]])su_platano(x,z,3.2);for(const[x,z,k]of[[-853,684,1.5],[-857,696,1.4],[-846,676,1.3],[-868,706,1.35],[-884,712,1.4],[-893,722,1.3]])if(pn_lejos(x,z,2)){su_arbol(x,z,k,pic2(['#3f662e','#4a7033','#567638']),1);choca(x,z,.8,.8);SOMBRAS.push([x,z,3.2*k])}
 for(let i=0;i<(BAJO?10:36);i++){const x=-843-r2()*52,z=678+r2()*50;if(pn_lejos(x,z,1.6))su_pasto(x,alt(x,z),z,.3+r2()*.5)}}
/* ---- Cancha de futbol La Campina ---- */
const PN_CR=Math.atan2(.65,.757),pn_c=(v,w)=>[-942+.65*v+.757*w,772+.757*v-.65*w];
function pn_cancha(m){/* m 0..1: mitad */const v0=9+m*38,v1=v0+38,P=pn_c,h=.035;pn_piso((i,j)=>pn_h(i+m*8,j)>.8?'#9a8a5a':(i%2?'#7d9448':'#86994d'),P(v0,0),P(v1,0),P(v1,38),P(v0,38),h,PAST,8,8);const ra=(a,b,c,d)=>pn_piso('#dcd9c4',P(a,b),P(c,b),P(c,d),P(a,d),h+.025,RAYA,Math.max(1,(c-a)/6|0),Math.max(1,(d-b)/6|0));
 ra(v0,.95,v1,1.07);ra(v0,36.9,v1,37.02);const vg=m?85:9,s=m?-1:1;ra(vg-.06,1,vg+.06,37);ra(47-.06,1,47+.06,37);const a=vg+s*11;ra(a-.06,8,a+.06,30);for(const w of[8,30])ra(Math.min(vg,a),w-.06,Math.max(vg,a),w+.06);
 pn_piso('#a08a5c',P(vg+(m?-4:0),15.5),P(vg+(m?0:4),15.5),P(vg+(m?0:4),22.5),P(vg+(m?-4:0),22.5),h+.012,TIER,2,3);
 const g=P(vg,19),F=pu_F(g[0],g[1],PN_CR+(m?Math.PI:0),alt(...g));for(const e of[-3.3,3.3]){F.p(pu_PALO,PN_B,e,1.2,0,.12,2.4,.12);F.ch(e,0,.2,.2);F.p(pu_PALO,'#c9c6bc',e,1.05,-.9,.07,2.4,.07,0,.75)}F.p(UNO,PN_B,0,2.4,0,6.72,.12,.12,0,0,LISO)}
function pn_canchaBorde(){/* llantas medio enterradas y eucaliptos */
 for(let i=0;i<(BAJO?20:38);i++){const q=pn_c(3.4+pn_h(i,2)*.5,-6+i*1.32*(BAJO?1.9:1));pon(TUBO,i%5?'#26282b':'#3a3d40',q[0],alt(...q)+.02,q[1],PN_CR+Math.PI/2+(pn_h(i,7)-.5)*.5,.62,.2,.62,Math.PI/2,LISO)}
 for(let i=0;i<12;i++){const q=pn_c(6+i*7.2,-4.6-pn_h(i,1)*1.6);pn_alto(q[0],q[1],1.2+pn_h(i,4)*.5,pic2(['#6b8246','#5f7a40','#758a4c']),true);choca(q[0],q[1],.5,.5);if(!BAJO||i%2){const k=pn_c(9+i*7.2,-5.6);pn_monte(k[0],k[1],.9+pn_h(i,6)*.5)}}
 pn_alambre([pn_c(0,-7),pn_c(92,-7)],0,3.4)}
function pn_canchaFondo(){for(let i=0;i<20;i++){const t=i/20,q=t<.45?pn_c(92+pn_h(i,3)*7,-4+t*100):pn_c(92-(t-.45)*160,42+pn_h(i,3)*7);if(!pn_lejos(q[0],q[1],4))continue;(i%3?pn_fronda:pn_alto)(q[0],q[1],1.25+pn_h(i,5)*.5,pic2(['#3f5f30','#4a6b36','#557038']));pn_monte(q[0]+2,q[1]+1.5,1.8+pn_h(i,8))}
 /* ranchos y estanques detras (satelite) */for(const[x,z,r,w]of[[-857,717,.7,7],[-838,727,.9,8],[-845,741,.8,8]]){const F=pu_F(x,z,r,alt(x,z)+.1);F.p(pu_MURO,'#b89a6a',0,1.3,0,w,2.6,5,0,0,MADE);pu_techo(F,w,5,2.5,1.5,['#5a5148','#665b4f'],.5,.4);pu_hastial(F,w,5,2.5,1.5,'#a88a5c',MADE);F.ch(0,0,w,5);pu_puerta(F,0,2.5,'#4a3626')}}
/* ---- alameda y potreros ---- */
function pn_alameda(a,b,i0){pn_linea([a,b],BAJO?9:6.2,0,(x,z,r,k,ux,uz)=>{for(const s of[-1,1]){const e=pn_h(k+i0*17,s+2),d=5.9+e*.7,X=x-uz*s*d,Z=z+ux*s*d;if(!pn_lejos(X,Z,-.2))continue;const cl_=e>.55;pn_alto(X,Z,.95+e*.5,pic2(cl_?['#6b8246','#758a4c']:['#5a7638','#647f3a','#4d6a34']),cl_);choca(X,Z,.4,.4);if(!BAJO&&(k+s)%2)su_pasto(X+1,alt(X,Z),Z+.6,.3+e*.4);if(!BAJO&&e>.7)pn_monte(X-uz*s*1.6,Z+ux*s*1.6,.8+e*.4)}});for(const s of[-7.2,7.2])pn_alambre([a,b],s,3.6,'#6f5b44')}
/* hatos: x, z, cuantos, radio */
const pn_HATO=[[-985,712,7,17],[-1035,775,6,19],[-790,730,5,16],[-985,890,6,18],[-1035,955,5,17],[-760,585,4,14],[-1095,770,4,16]];
function pn_hato(x,z,n,R){const C2=['#e9e4d8','#ded6c4','#b98a5a','#8a5a3c','#cfc6b4','#6f5644'];for(let i=0;i<(BAJO?Math.ceil(n*.6):n);i++){const a=i*2.4+pn_h(x|0,i),d=R*Math.sqrt((i+.5)/n),X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d;pn_vaca(X,Z,pn_h(i,z|0)*6.28,C2[(i*5+(n%3))%6],[1,0,1,2,1,0][(i+n)%6],i===n-1?.62:.92+pn_h(i,3)*.14);if(i%2)pn_garza(X+1.3,Z+1,pn_h(i,8)*6)}
 for(let i=0;i<(BAJO?8:30);i++){const X=x+(r2()-.5)*R*2.6,Z=z+(r2()-.5)*R*2.6;if(pn_lejos(X,Z,2))su_pasto(X,alt(X,Z),Z,.25+r2()*.35)}const q=pn_h(n,4)*6,X=x+Math.sin(q)*(R+4),Z=z+Math.cos(q)*(R+4);if(pn_lejos(X,Z,5)){su_arbol(X,Z,1.7,'#567638',1);choca(X,Z,.9,.9);SOMBRAS.push([X,Z,5])}}
/* ---- entrada de El Pindo ---- */
/* corral techado de eternit con base roja, a mano izquierda */
function pn_corral(){const F=pu_F(-1123.2,942.4,2.66,alt(-1123.2,942.4)+.12),w=25,d=8;/* mira a la via */F.p(UNO,'#a59c8c',0,-.05,0,w,.3,d,0,0,CONC);const R='#a5282c',A='#8fb6cc';for(const[a,b,sx,sz]of[[0,d/2,w,.16],[0,-d/2,w,.16],[-w/2,0,.16,d],[w/2,0,.16,d]]){F.p(UNO,R,a,.35,b,sx,.75,sz,0,0,PANE);F.ch(a,b,sx,sz)}
 for(let i=0;i<=5;i++)for(const s of[-1,1]){F.p(UNO,A,-w/2+i*w/5,1.35,s*d/2,.28,2.7,.28,0,0,PANE)}for(const s of[-1,1]){for(const h of[1.1,1.5,1.9])F.p(UNO,'#7d5f3f',0,h,s*d/2,w,.05,.05,0,0,MADE);const p=[-w/2-.6,2.6,s*(d/2+.7)],q=[w/2+.6,2.6,s*(d/2+.7)],m=[w/2+.6,4,0],n=[-w/2-.6,4,0];s>0?F.q('#8b867a',p,q,m,n,ZINC):F.q('#8b867a',q,p,n,m,ZINC);s>0?F.q('#6d695f',n,m,q,p,ZINC):F.q('#6d695f',m,n,p,q,ZINC)}
 for(let i=0;i<4;i++)F.p(TUBO,'#e4e6e4',-7+i*.7,.3,d/2-1,.42,.5,.42,0,0,LISO);const c=F.w(5,-.5);pn_vaca(c[0],c[1],1,'#8a5a3c',0,.9);for(const a of[-9,-4]){const q=F.w(a,d/2+1.4);su_platano(q[0],q[1],2.6)}for(const a of[2,7]){const q=F.w(a,d/2+1);su_coco(q[0],q[1],5.5);choca(q[0],q[1],.35,.35)}}
/* parqueadero blanco en U */
function pn_parq(){const F=pu_F(-1150,955.5,2.86,alt(-1150,955.5)+.1),w=25,d=17,h=3;F.p(UNO,'#a49f93',0,-.05,0,w,.3,d,0,0,CONC);for(const[a,b,sx,sz]of[[0,-d/2,w,.18],[-w/2,0,.18,d],[w/2,0,.18,d]]){F.p(UNO,PN_B,a,h/2,b,sx,h,sz,0,0,PANE);F.p(UNO,PN_AZ,a,h+.1,b,sx+.06,.3,sz+.06,0,0,LISO);F.ch(a,b,sx,sz)}
 for(const e of[-1,1]){const x0=e*w/2,x1=e*(w/2-5.6),A=[Math.min(x0,x1),2.7,d/2],B=[Math.max(x0,x1),2.7,d/2],D=[Math.max(x0,x1),2.95,-d/2],E=[Math.min(x0,x1),2.95,-d/2];F.q('#e6e8e6',A,B,D,E,ZINC);F.q('#9aa0a0',E,D,B,A,ZINC);for(let i=0;i<4;i++){F.p(UNO,PN_AZ,x1,1.35,-d/2+1+i*5,.14,2.7,.14,0,0,LISO);F.ch(x1,-d/2+1+i*5,.2,.2)}}
 for(let i=0;i<5;i++)for(const e of[-1,1])F.p(UNO,'#e9e4d2',e*(w/2-3),.115,-d/2+2+i*3,5,.01,.1,0,0,LISO)}
/* explanada de concreto al final de la via, con arboles grandes */
function pn_explanada(){const A=[-1172,935.5],B=[-1232,946],C2=[-1230,957],D=[-1171,946.5];pn_piso((i,j)=>pn_h(i,j+40)>.5?'#c4bca8':'#bbb39f',A,B,C2,D,.065,CONC,12,2);
 /* rampa de asfalto que baja a la plataforma */pn_piso('#6f6c68',[-1172.5,947],[-1181,948.4],[-1192.5,974],[-1172,974],.06,CONC,2,5);
 for(const[x,z,k]of[[-1236,930,2.1],[-1230,918,1.8],[-1204,929,1.9],[-1199,922,1.6],[-1165,925,1.5]]){su_arbol(x,z,k,'#3f622e',1);choca(x,z,1,1);SOMBRAS.push([x,z,3.6*k])}
 /* porton de malla con pilares amarillo y negro, abierto */
 const F=pu_F(-1177,948.6,2.97,alt(-1177,948.6));for(const e of[-1,1]){for(let i=0;i<8;i++)F.p(UNO,i%2?PN_N:PN_AM,e*3.1,.12+i*.24,0,.5,.24,.5,0,0,CONC);F.ch(e*3.1,0,.55,.55);const a=e*2.85,L=2.7;for(const h of[.12,1.1,2])F.p(UNO,PN_G,a,h,-L/2-.1,.06,.06,L,0,0,LISO);for(const b of[-.1,-L-.1])F.p(UNO,PN_G,a,1.06,b,.07,1.95,.07,0,0,LISO);if(!BAJO)for(let i=0;i<9;i++)for(const g of[0,Math.PI])F.p(pu_CARA,'#9aa2a4',a,1.05,-.4-i*.28,.02,1.9,1,Math.PI/2+g,0,LISO);F.ch(a,-L/2,.12,L)}
 const T0=pu_F(-1186,947,2.97,alt(-1186,947));for(const e of[-.9,.9])T0.p(pu_PALO,PN_G,e,1.1,0,.07,2.2,.07);T0.l('PROHIBIDO EL PASO DE ANIMALES',2.3,.6,PN_B,'#b3262a',0,1.8,.04);T0.ch(0,0,1.9,.15)}
/* ---- terminal: blanca con cenefa azul, vidrios y matas de coralillo ---- */
const pn_TE=()=>pu_F(-1168.5,979,-Math.PI/2,alt(-1172,979)+.14);
function pn_terminal(){const F=pn_TE(),w=30,d=11,h=3.5,z=0,p=(c,a,y,b,sx,sy,sz,ti=LISO)=>F.p(UNO,c,a,y,b,sx,sy,sz,0,0,ti);p('#b5b0a4',0,-.12,-d/2,w+.6,.36,d+.6,CONC);{const q=F.w(0,-d/2+1);PISOS.push({x:q[0],z:q[1],w:w/2,d:d/2+1,s:Math.sin(F.r),c:Math.cos(F.r),y:F.y0+.06})}
 p('#c9c4b8',0,-.05,1.6,w,.22,3.2,CONC);const mu=(a0,a1,b,g=.2)=>{p(PN_B,(a0+a1)/2,h/2,b,a1-a0,h,g,PANE);F.ch((a0+a1)/2,b,a1-a0,g)};
 /* frente: a -15..15 (izquierda = norte) */mu(-15,-8.6,0);mu(-1.6,-1.1,0);mu(3,3.4,0);mu(3.4,15,0);mu(-15,15,-d);for(const e of[-1,1]){p(PN_B,e*(w/2),h/2,-d/2,.2,h,d,PANE);F.ch(e*w/2,-d/2,.2,d)}p(PN_B,-2.6,h-.25,0,12,.5,.2,PANE);
 /* ventanales y puerta */for(const[a,b]of[[-8.5,-5.2],[-1,.9]]){F.p(UNO,'#7f9aa6',(a+b)/2,1.5,0,b-a,2.9,.04,0,0,VIDR);F.ch((a+b)/2,0,b-a,.12)}for(const a of[-8.5,-5.1,-1.7,1,3])p('#e4e6e4',a,1.55,0,.12,3.1,.14);p('#e4e6e4',-3.4,2.55,0,3.4,.1,.12);
 /* costado norte: puerta y ventana */F.p(pu_CARA,'#23272b',-w/2-.12,1.1,-2.4,1,2.2,1,-Math.PI/2,0,LISO);F.p(pu_CARA,'#4a5a62',-w/2-.12,1.8,-4.8,1.2,1.3,1,-Math.PI/2,0,VIDR);
 /* techo y cenefa azul */p('#c9cdcb',0,h+.12,-d/2,w+1.4,.24,d+2.2,CONC);for(const[a,b,sx,sz]of[[0,1.2,w+1.6,.14],[0,-d-1.1,w+1.6,.14],[-w/2-.75,-d/2+.05,.14,d+2.4],[w/2+.75,-d/2+.05,.14,d+2.4]])p(PN_AZ,a,h+.42,b,sx,.95,sz);
 F.l('AEROPUERTO',3.9,.62,PN_B,'#9a7a3a',-11.7,2.3,.13);F.l('EL PINDO',3.1,.62,PN_B,'#9a7a3a',-11.7,1.68,.13);F.p(TUBO,'#b08d45',-11.7,3.02,.12,.62,.05,.62,0,Math.PI/2,LISO);
 F.p(TUBO,'#d9dcda',-6.5,h+1.5,-3,1.5,.08,1.5,.6,1,LISO);F.p(pu_PALO,PN_G,-6.5,h+.8,-3,.07,1.2,.07);F.p(TUBO,'#3f6fae',9,h+1,-6,1.4,1.4,1.4,0,0,LISO);
 /* adentro */p('#d9d4c6',0,.055,-d/2,w-.4,.02,d-.4,TABL);p('#e6e2d6',-4.2,.6,-7.6,5.4,1.15,.7,LISO);p(PN_AZ,-4.2,.8,-7.24,5.4,.2,.02);F.ch(-4.2,-7.6,5.4,.8);F.l('MOSTRADOR',2.4,.36,PN_AZ,'#ffffff',-4.2,2.5,-d+.15);p('#2f4a58',-6.4,1.35,-7.6,.5,.34,.05);for(const[a,b,g]of[[4.6,-3.2,0],[4.6,-5.4,0],[10,-3.2,0],[10,-5.4,0]])for(let i=0;i<4;i++)pu_silla(F,a+i*.6,b,g,'#2f3438',.05);
 /* carrito de maletas */for(const h2 of[.4,1,1.5])p('#4f8a78',-9.6,h2,.8,1.7,.05,.05);p('#4f8a78',-9.6,.35,1.15,1.7,.05,.75);for(const e of[-.8,.8])p('#4f8a78',-9.6+e,.95,.8,.05,1.2,.05);F.ch(-9.6,1,1.8,.9);
 /* pasillo libre: puerta abierta entre a=-1.7.. y sala */}
function pn_termJardin(){const F=pn_TE();for(const[a0,a1]of[[-15,-10.6],[4,15]])for(let a=a0;a<a1;a+=BAJO?1.2:.62){F.ma(a,.5,2.5,.5,'#4a6b30',BAJO?3:4);if(!BAJO)for(let i=0;i<3;i++)F.p(BOL12,pic2(['#d8323a','#e0485a','#c92a34']),a+(r2()-.5)*.6,.62+r2()*.3,2.5+r2()*.45,.09,.07,.09)}F.ch(-12.8,2.5,4.6,.9);F.ch(9.5,2.5,11,.9);
 for(const[a,b,h]of[[6,1.7,3.6],[9,1.7,3.8],[12.4,1.7,4.2]]){const q=F.w(a,b);su_coco(q[0],q[1],h)}const q=F.w(3,-15);su_arbol(q[0],q[1],2.6,'#6f7a34',1);su_copas.push([q[0],q[1],8,12]);for(const[a,b,k]of[[-14,-17,1.9],[14,-16,2],[-6,-21,1.7],[10,-24,1.8],[22,-6,1.7]]){const e=F.w(a,b);su_arbol(e[0],e[1],k,pic2(['#3f622e','#4a6b36']),1);choca(e[0],e[1],.8,.8)}
 const c=F.w(-18.5,1.5);pon(TRONCO,'#b5b0a6',c[0],alt(...c)+4.5,c[1],0,.28,9,.28,0,CONC);pon(UNO,'#8b8478',c[0],alt(...c)+8.4,c[1],.4,2,.12,.12,0,LISO);choca(c[0],c[1],.4,.4);
 /* manga de viento */const m=[-1240,985],y=alt(...m);pon(pu_PALO,'#d8342b',m[0],y+3,m[1],0,.14,6,.14,0,LISO);for(let i=0;i<4;i++)pon(TUBO,i%2?PN_B:'#e8641e',m[0]-.5-i*.62,y+5.8-i*.1,m[1],0,.62-i*.1,.62,.62-i*.1,1.57,LISO);choca(m[0],m[1],.3,.3)}
/* ---- plataforma y calle de rodaje ---- */
function pn_plataforma(){const P=[[-1226,973.5],[-1175.5,973.5],[-1172.5,1021],[-1223,1015]];pn_piso((i,j)=>pn_h(i+3,j+9)>.6?'#77746f':'#6f6c68',P[0],P[1],P[2],P[3],.062,CONC,6,5);pn_piso('#75726d',[-1274,1015],[-1222.5,1013.5],[-1222.5,1022],[-1273,1027],.061,CONC,5,1);
 const lin=(L,g,c,h=.085)=>{for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l*g/2,nz=(b[0]-a[0])/l*g/2,n=Math.max(1,Math.round(l/9));pn_piso(c,[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz],h,RAYA,n,1)}};
 lin([[-1289,995],[-1284,1008],[-1275,1018],[-1262,1020.5],[-1240,1020],[-1222,1019],[-1212,1007],[-1203,994],[-1191,984]],.22,'#d9b83a');lin([[-1222,1019],[-1200,1017],[-1190,1008],[-1183,1003],[-1181,1008],[-1186,1016]],.18,'#d9b83a');for(const x of[-1246,-1244.6])lin([[x,1014.2],[x+.3,1024.6]],.18,'#d9b83a');
 lin([[-1226,973.7],[-1175.6,973.7],[-1172.7,1020.8]],.2,'#e9e4d2');for(const[x,z,t]of[[-1204,1001,'1'],[-1190,1013,'2']]){pn_piso('#e3b41e',[x-1.1,z-1.1],[x+1.1,z-1.1],[x+1.1,z+1.1],[x-1.1,z+1.1],.09,LISO);const m=cartel(t,1.4,1.4,'#e3b41e','#23272b',x,alt(x,z)+.11,z,0);m.rotation.order='YXZ';m.rotation.set(-Math.PI/2,-Math.PI/2,0)}
 /* luces azules de rodaje */for(const x of[-1268,-1252,-1236])for(const z of[1012.8,1026.6]){const y=alt(x,z);pon(pu_PALO,'#d8a02c',x,y+.12,z,0,.09,.24,.09,0,LISO);NOL=255;pon(BOL12,'#4f8fff',x,y+.3,z,0,.09,.09,.09,0,LISO);NOL=0;no_foco(x,y+.35,z,[.2,.45,1],4,.7,3)}}
/* ---- pista ---- */
const pn_cifra={1:[[1,0,1,4]],3:[[0,0,1,0],[0,2,1,2],[0,4,1,4],[1,0,1,4]],6:[[0,0,1,0],[0,2,1,2],[0,4,1,4],[0,0,0,4],[1,0,1,2]],8:[[0,0,1,0],[0,2,1,2],[0,4,1,4],[0,0,0,4],[1,0,1,4]]};
function pn_pista(i){const n=14,t0=PN_PL*i/n,t1=PN_PL*(i+1)/n,W=PN_PW,re=(c,a,l0,b,l1,h=.092,ti=RAYA)=>{const A=Math.max(a,t0),B=Math.min(b,t1);if(B<=A)return;pn_piso(c,pn_pi(A,l0),pn_pi(B,l0),pn_pi(B,l1),pn_pi(A,l1),h,ti,Math.max(1,Math.ceil((B-A)/10)),1)};
 pn_piso((u,v)=>v===1||v===2?(pn_h(u+i*9,v)>.5?'#6b6965':'#66645f'):'#75736e',pn_pi(t0,-W),pn_pi(t1,-W),pn_pi(t1,W),pn_pi(t0,W),.068,CONC,8,4);for(const s of[-1,1]){re('#c9b48c',t0,s*W,t1,s*(W+2.4),.055,TIER);re('#e6e1d0',t0,s*(W-.55),t1,s*(W-.3))}
 /* simetrica: d = distancia desde cada cabecera */
 const sim=(a,l0,b,l1)=>{re('#e6e1d0',a,l0,b,l1);re('#e6e1d0',PN_PL-b,l0,PN_PL-a,l1)};for(const s of[-1,1]){for(let k=0;k<4;k++){const l=s*(1.8+k*2.6);sim(3,l-.85,33,l+.85)}for(const d of[130,430])for(let k=0;k<2;k++){const l=s*(4.6+k*2);sim(d,l-.6,d+24,l+.6)}sim(262,s*7-1.6,292,s*7+1.6)}re('#e6e1d0',0,-W,1.2,W);re('#e6e1d0',PN_PL-1.2,-W,PN_PL,W);
 for(let t=78;t<PN_PL-78;t+=50)re('#e6e1d0',t,-.17,t+30,.17);
 /* numeros 18 y 36: se leen entrando */const nu=(tx,b,dir)=>[...tx].forEach((q,k)=>{for(const[x0,y0,x1,y1]of pn_cifra[q]){const e=.35,l=v=>dir*((k-.5)*4.4+(v-.5)*2.6),t=v=>b+dir*v*2.6,la=[l(x0)-e,l(x1)+e,l(x0)+e,l(x1)-e],L0=Math.min(...la),L1=Math.max(...la),ta=[t(y0),t(y1)],T0=Math.min(...ta)-e,T1=Math.max(...ta)+e;re('#e6e1d0',T0,L0,T1,L1)}});if(i===0)nu('18',43,1);if(i===n-1)nu('36',PN_PL-43,-1);
 if(i<2)re('#6f6b66',38,3,t1,9.5,.07,CONC);
 for(let t=Math.ceil(t0/60)*60;t<t1;t+=60)for(const s of[-1,1]){const p=pn_pi(t,s*(W+1.2)),y=alt(...p);pon(pu_PALO,'#d8a02c',p[0],y+.15,p[1],0,.1,.3,.1,0,LISO);NOL=255;pon(BOL12,t<8||t>PN_PL-60?(s?'#59d27a':'#fff'):'#fff6d0',p[0],y+.36,p[1],0,.12,.12,.12,0,LISO);NOL=0}
 if(!BAJO)for(let k=0;k<10;k++){const p=pn_pi(t0+(t1-t0)*r2(),(r2()<.5?-1:1)*(W+4+r2()*10));su_pasto(p[0],alt(...p),p[1],.2+r2()*.25)}}
/* zona de viraje antes de la cabecera 18 */
function pn_viraje(){pn_piso('#6f6c68',pn_pi(-19,-23),pn_pi(-19,23),pn_pi(-2,21),pn_pi(-2,-21),.064,CONC,6,2);for(let i=0;i<20;i++){const a=i*.3142,b=a+.3142,p=(t,r)=>{const q=pn_pi(-9+Math.cos(t)*r,Math.sin(t)*r);return[q[0],alt(...q)+.088,q[1]]};su_piso('#d9b83a',p(a,8),p(b,8),p(b,8.25),p(a,8.25),RAYA)}pn_piso('#e6e1d0',pn_pi(-19,-23),pn_pi(-19,23),pn_pi(-18.6,23),pn_pi(-18.6,-23),.09,RAYA,4,1);pn_piso('#e6e1d0',pn_pi(-1.4,-21),pn_pi(-1.4,21),pn_pi(-1,21),pn_pi(-1,-21),.09,RAYA,4,1);
 for(let i=0;i<8;i++){const p=pn_pi(-40-r2()*30,(r2()-.5)*60);pn_piso('#a88a60',[p[0]-5,p[1]-3],[p[0]+5,p[1]-3],[p[0]+4,p[1]+3],[p[0]-4,p[1]+3],.04,TIER)}}
/* malla del aeropuerto */
const pn_CW=(()=>{const L=[[-1180.2,949.2],[-1231,958],[-1246,946],[-1248,860],[-1249,809],[-1262,803.2],[-1289,801.8],[-1317,802.8],[-1333.5,808.6],[-1341,820],[-1343,836],[-1340.2,867],[-1335.2,899],[-1329.2,976],[-1324.2,1046],[-1320.2,1104],[-1319.4,1152]];return L})();
/* lados largos, paralelos a la pista */
const pn_CS=(()=>{const a=pn_CW[pn_CW.length-1],p=pn_pi(300,33),q=pn_pi(1140,33),r=pn_pi(1140,-44),s=pn_pi(140,-44);return[a,[p[0]-0,p[1]],q,r,s,[-1229,1034],[-1176,1026],[-1170,1016],[-1162,996]]})();
const pn_tro=(P,n)=>{/* parte una quebrada en pedazos de ~n metros */const o=[];let c=[P[0]],l=0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.max(1,Math.ceil(L/n));for(let j=1;j<=k;j++){const q=pn_rio(a,b,j/k);c.push(q);l+=L/k;if(l>n*.7){o.push(c);c=[q];l=0}}}if(c.length>1)o.push(c);return o};
/* ---- acueducto: tanques de tratamiento, bloque blanco y tanque elevado ---- */
function pn_acueducto(){const F=pu_F(-1211,868,0,alt(-1211,868)+.1),w=29,h=2.6;for(let i=0;i<4;i++){const b=-25+i*16.4,D=15.5;for(const[a,q,sx,sz]of[[0,b-D/2,w,.35],[0,b+D/2,w,.35],[-w/2,b,.35,D],[w/2,b,.35,D],[0,b,.3,D]]){F.p(UNO,'#aaa598',a,h/2-.3,q,sx,h+.6,sz,0,0,CONC);F.p(UNO,'#c4bfb2',a,h+.04,q,sx+.2,.1,sz+.2,0,0,CONC)}for(let k=-3;k<=3;k++)F.p(UNO,'#b9b4a7',k*3.9,h-.2,b,.18,.35,D,0,0,CONC);F.q(i<2?'#8a7a5a':'#5f7d72',[-w/2,h-.7,b+D/2],[w/2,h-.7,b+D/2],[w/2,h-.7,b-D/2],[-w/2,h-.7,b-D/2],VIDR);F.ch(0,b,w,D)}for(let k=0;k<14;k++)F.p(pu_PALO,PN_AZ,-w/2+k*w/13,h+.5,32.4,.05,1,.05);F.p(UNO,PN_AZ,0,h+1,32.4,w,.06,.06,0,0,LISO)}
function pn_acueducto2(){{const F=pu_F(-1207,911.5,0,alt(-1207,911.5)+.12),w=25,d=11,H=6.6,z=d/2;F.p(pu_MURO,PN_B,0,H/2-.2,0,w,H+.4,d,0,0,PANE);F.p(pu_TAPA,'#c9cdcb',0,H+.12,0,w+.8,.24,d+.8,0,0,CONC);F.p(UNO,'#5f93b8',0,3.3,0,w+.08,.25,d+.08,0,0,LISO);F.ch(0,0,w,d);for(let k=0;k<2;k++)for(let i=0;i<5;i++){if(!k&&i===2){pu_puerta(F,0,z,'#4a6a86',1.4);continue}pu_ventana(F,-10+i*5,k*3.3+1.9,z,1.8,1.2,false)}}
 const x=-1161.5,z=899,F=pu_F(x,z,.3,alt(x,z)),n=16,R=5.6;for(let i=0;i<8;i++){const a=i*.7854;F.p(TUBO,'#b9b5a8',Math.sin(a)*4.2,7,Math.cos(a)*4.2,.62,14.4,.62,0,0,CONC);F.ch(Math.sin(a)*4.2,Math.cos(a)*4.2,.6,.6)}F.p(TUBO,'#a8a498',0,7,0,1.5,14,1.5,0,0,CONC);for(const y of[5,10])for(let i=0;i<8;i++){const a=(i+.5)*.7854;F.p(UNO,'#aaa699',Math.sin(a)*3.9,y,Math.cos(a)*3.9,3.3,.4,.3,a,0,CONC)}
 for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(t,r,y)=>[Math.sin(t)*r,y,Math.cos(t)*r];F.q('#d9d9d2',p(a,R,14.6),p(b,R,14.6),p(b,R,19.6),p(a,R,19.6),CONC);F.q('#a8a498',p(a,4,13.6),p(b,4,13.6),p(b,R,14.6),p(a,R,14.6),CONC);F.t('#c9c9c2',p(a,R+.2,19.6),p(b,R+.2,19.6),[0,20.9,0],CONC);F.t('#8d897e',p(b,4,13.6),p(a,4,13.6),[0,13.6,0],CONC);F.q('#5f93b8',p(a,R+.03,18.6),p(b,R+.03,18.6),p(b,R+.03,19),p(a,R+.03,19),LISO)}
 for(let i=0;i<40;i++)F.p(UNO,PN_G,0,.4+i*.35,1.05,.5,.05,.05,0,0,LISO);for(const[a,b,k]of[[-1180,893,1.5],[-1172,878,1.6],[-1150,888,1.4],[-1185,860,1.5],[-1148,905,1.3],[-1176,845,1.4]]){if(pn_lejos(a,b,3)){su_arbol(a,b,k,pic2(['#4a6b36','#567638']),1);choca(a,b,.8,.8)}}}
/* casitas al otro lado de la via, junto a la madre vieja */
const pn_CA=[[838,-8,6,'#3f6fae'],[862,-10,7,'#8d9698'],[884,-14,8,'#c0563a'],[905,-9,8,'#4f7fc0'],[930,-13,9,'#8d9698'],[951,-10,7,'#9b8f83'],[972,-9,8,'#7a4131'],[990,-13,9,'#b8bebf'],[1019,-12,10,'#a5abac'],[1031,-24,8,'#8d9698'],[1052,-10,7,'#8a5a42'],[1090,-14,8,'#b8bebf']];
function pn_casita([z0,o,w,ct],i){let P=null;for(let j=0;j<pn_LO.length-1;j++){const a=pn_LO[j],b=pn_LO[j+1];if(j>8&&z0>=a[1]&&z0<=b[1])P=pn_rio(a,b,(z0-a[1])/(b[1]-a[1]))}if(!P)return;const x=P[0]+o-6,z=z0,d=7.5,F=pu_F(x,z,Math.PI/2,alt(x,z)+.15),mu=['#e6d8bd','#9cc4b8','#d9b98a','#c9a27a','#dfe3e0','#a9cc84'][i%6],t=[MADE,PANE,LADR,PANE][i%4];F.p(pu_MURO,t===LADR?'#a9573c':mu,0,1.35,0,w,3,d,0,0,t);F.ch(0,0,w,d);pu_techo(F,w,d,2.75,1.3,[ct,su_mez(ct,'#ffffff',.12)],1.1,.4);pu_hastial(F,w,d,2.75,1.3,mu,t);pu_puerta(F,-w*.2,d/2,'#5a3a24');pu_ventana(F,w*.22,1.65,d/2,1.2,1);if(i%2)pu_mecedora(F,w*.1,d/2+1.2,.3);pu_matera(F,-w*.42,d/2+.5,1);if(i%3===0)pu_ropa(F,0,d/2+3,1.7,4,0);if(i%2)pu_gallina(F,1.5,d/2+2.6,i);su_platano(x-d/2-2,z+w*.4,3);const q=F.w(w*.6,-1);su_arbol(q[0],q[1],1.15,pic2(su_VER));SOMBRAS.push([q[0],q[1],3.4])}
/* ---- registro ---- */
OBRAS2.push([-363,515,28,pn_parque],[-511,622,12,pn_kiosco],[...pn_BR,40,pn_puente]);
for(let i=0;i<9;i++){const p=i<3?pn_rio(pn_MU[0],pn_MU[1],(i+.5)/3):i<8?pn_rio(pn_MU[1],pn_MU[2],(i-2.5)/5):pn_rio(pn_MU[2],pn_MU[3],.5);OBRAS2.push([p[0],p[1]-6,18,()=>pn_muro(i)])}
for(const[a,b,n]of[[[-520,614.5],[-560,618.5],2],[[-560,618.5],[-656,626.6],4],[[-656,626.6],[-706,630.8],2]])for(let i=0;i<n;i++){const p=pn_rio(a,b,i/n),q=pn_rio(a,b,(i+1)/n);OBRAS2.push([(p[0]+q[0])/2,(p[1]+q[1])/2+7.1,14,()=>pn_cortina(p,q)])}
for(const[a,b]of[[[-699,612],[-716,613.5]],[[-752,635.4],[-784.7,639.7]],[[-784.7,639.7],[-825.5,651.7]],[[-825.5,651.7],[-848,666.5]]])OBRAS2.push([(a[0]+b[0])/2,(a[1]+b[1])/2+.3,26,()=>pn_bosque(a,b,a[0]===-699?3:6.6,2)]);
OBRAS2.push([...pn_KM,34,pn_colFrente],[-897,640,40,pn_colegio],[-893,646,40,pn_colegio2],[-868,690,32,pn_frenteCol],[...pn_c(28,19),28,()=>pn_cancha(0)],[...pn_c(66,19),28,()=>pn_cancha(1)],[...pn_c(45,-5),42,pn_canchaBorde],[...pn_c(75,30),45,pn_canchaFondo]);
for(const[a,b]of[[[-904.6,717],[-930,742.5]],[[-957,769.5],[-991,804.5]],[[-991,804.5],[-1025.5,839.4]],[[-1025.5,839.4],[-1065,872.5]]])OBRAS2.push([(a[0]+b[0])/2,(a[1]+b[1])/2+.2,26,()=>pn_alameda(a,b,-a[0]|0)]);
for(const h of pn_HATO)OBRAS2.push([h[0],h[1],h[3]+5,()=>pn_hato(...h)]);
OBRAS2.push([-1122,938,15,pn_corral],[-1150,956,16,pn_parq],[-1202,944,34,pn_explanada],[-1163,979,18,pn_terminal],[-1175,981,36,pn_termJardin],[-1220,1000,45,pn_plataforma],[-1296,890,40,pn_viraje],[-1207,868,34,pn_acueducto],[-1190,896,36,pn_acueducto2]);
for(let i=0;i<14;i++)OBRAS2.push([...pn_pi(PN_PL*(i+.5)/14,0),42,()=>pn_pista(i)]);
for(const[Q,h]of[[pn_CW,1],[pn_CS,0]])pn_tro(Q,h?26:60).forEach((L,i)=>{const m=L[L.length>>1];OBRAS2.push([m[0],m[1],h?20:42,()=>{const no=(x,z)=>x>-1181&&x<-1173.5&&z<952;if(h){pn_malla(L,0,{h:2.4,mu:.55,paso:3.4,salta:no});pn_chocaL(L,0,.3,no)}else{pn_alambre(L,0,4,'#8f897c',[.45,.9,1.35]);pn_chocaL(L,0,.25)}}])});
pn_CA.forEach((c,i)=>OBRAS2.push([-1352,c[0],16,()=>pn_casita(c,i)]));
/* postes de luz del camino */
OBRAS2.push([-600,628,60,()=>{for(const[x,z,r]of[[-545,623.5,3.1],[-580,626.5,3.1],[-616,629.8,3.1]])pn_poste(x,z,r)}]);
