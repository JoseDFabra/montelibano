/* ---- Parque San José: Avenida de los Estudiantes (Cra 13) entre calles 16 y 17. Sitio real 7.980281,-75.4169761 (x 478.9, z 487.5) ----
 fotos: ficha de Google Maps 2018-2025, esfera de la Calle 16 dic 2026, Street View feb 2013 (costado de casas).
 t = metros por el eje de la avenida hacia el sur; n = metros hacia el parque desde ese eje */
const sj_A=[558.8,361.4],sj_U=[-.575,.81815],sj_W=(t,n)=>[sj_A[0]+sj_U[0]*t+sj_U[1]*n,sj_A[1]+sj_U[1]*t-sj_U[0]*n];
const sj_R=Math.atan2(-sj_U[1],sj_U[0]),sj_E=t=>23.45-.1139*(t-129.1),sj_N0=n=>131.2+.1177*n,sj_S0=n=>200.05+.149*n;
/* costado de las casas: q = metros por la Carrera 13D desde la Calle 17, f = metros hacia adentro desde la linea de fachadas */
const sj_Q=(q,f=0)=>[506.9-.6637*q+.748*(3.72+f),482.7+.748*q+.6637*(3.72+f)],sj_RQ=Math.atan2(-.748,-.6637);
/* acera norte de la Calle 17: k = metros por la calle hacia el oriente, f = hacia adentro */
const sj_K=(k,f=0)=>[482.1+.745*(k-184.4)+.667*(5.22+f),460.5+.667*(k-184.4)-.745*(5.22+f)],sj_RK=Math.atan2(-.667,.745);
RESERVA.push([[132.4,10.9],[134.2,23.2],[203,15.4],[201.8,10.9]].map(q=>sj_W(...q)),[[5.2,-.2],[15.6,-.2],[15.6,11.2],[5.2,11.2]].map(q=>sj_Q(...q)),[[64,-.2],[74.1,-.2],[74.1,12],[64,12]].map(q=>sj_Q(...q)));
const sj_GR=['#a2968c','#988d84','#aa9e93','#91877f'],sj_VE='#17774f',sj_GRI='#c9c5bb',sj_CO=['#4b7034','#567c3a','#40632d'],sj_Y=(t,n)=>alt(...sj_W(t,n))+HAND;
/* marco local: a hacia el sur, -b hacia las casas (b = -n) */
const sj_F=t=>{const p=sj_W(t,0);return pu_F(p[0],p[1],sj_R,sj_Y(t,16))};
const sj_piso=(c,t0,t1,n0,n1,h,ti)=>{const p=(t,n)=>{const w=sj_W(t,n);return[w[0],alt(...w)+HAND+h,w[1]]},f=(q,t)=>typeof q==='function'?q(t):q,N=Math.max(1,Math.round((t1-t0)/4));for(let i=0;i<N;i++){const a=t0+(t1-t0)*i/N,b=t0+(t1-t0)*(i+1)/N;su_piso(c,p(a,f(n0,a)),p(b,f(n0,b)),p(b,f(n1,b)),p(a,f(n1,a)),ti)}};
const sj_suela=(t0,t1)=>{for(let t=t0;t<t1;t+=5){const m=t+2.5,e=sj_E(m),n=(11.1+e)/2,w=sj_W(m,n);PISOS.push({x:w[0],z:w[1],w:2.55,d:(e-11.1)/2,s:Math.sin(sj_R),c:Math.cos(sj_R),y:sj_Y(m,n)+.012})}};
/* banca de concreto: tabla plana que se abre en las puntas, arco abajo y hueco redondo en cada cabeza */
function sj_banca(F,a,b,r,c,L=2.5){const s=Math.sin(r),o=Math.cos(r),X=[-1,-.82,-.5,-.38,-.2,0,.2,.38,.5,.82,1],P=(i,y,e)=>{const x=X[i]*L/2,z=e*(.24+.09*X[i]*X[i]);return[a+x*o+z*s,y,b-x*s+z*o]},yb=i=>{const t=Math.abs(X[i]);return t>.9?.4:t>=.5?0:.34*Math.sqrt(1-t*t*4)};
 for(let i=0;i<10;i++){pz_q(F,sj_GRI,P(i,.47,-1),P(i+1,.47,-1),P(i+1,.47,1),P(i,.47,1),[0,1,0],CONC);for(const e of[-1,1])pz_q(F,c,P(i,yb(i),e),P(i+1,yb(i+1),e),P(i+1,.47,e),P(i,.47,e),[e*s,0,e*o],LISO);if(i>1&&i<8)pz_q(F,'#6f6c66',P(i,yb(i),-1),P(i+1,yb(i+1),-1),P(i+1,yb(i+1),1),P(i,yb(i),1),[0,-1,0],LISO)}
 for(const[i,j,e]of[[0,1,-1],[10,9,1]]){pz_q(F,c,P(i,.4,-1),P(i,.4,1),P(i,.47,1),P(i,.47,-1),[e*o,0,-e*s],LISO);pz_q(F,c,P(j,0,-1),P(j,0,1),P(i,.4,1),P(i,.4,-1),[e*o,-.3,-e*s],LISO);const x=e*L*.463;F.p(BOL12,'#23262a',a+x*o,.2,b-x*s,.03,.12,.12,r,0,LISO)}F.ch(a,b,L*.92,.5)}
/* arbol del parque: tronco encalado, varias ramas y copa cerrada */
function sj_arbol(t,n,R=3.2,h=2.5,man=false){const[x,z]=sj_W(t,n);pz_arbol(x,z,R,h,sj_CO,HAND,man);pon(TRONCO,'#e9e6dc',x,sj_Y(t,n)+.55,z,1,man?1.22:.68,1.1,man?1.22:.68,0,CONC);choca(x,z,.45,.45)}
/* matera larga de concreto con tierra y matas */
function sj_jard(F,A,B,g,h,c,que=0){const r=Math.atan2(-(B[1]-A[1]),B[0]-A[0]),L=Math.hypot(B[0]-A[0],B[1]-A[1]),x=(A[0]+B[0])/2,z=(A[1]+B[1])/2,s=Math.sin(r),o=Math.cos(r);
 for(const e of[-1,1]){F.p(UNO,c,x+e*s*(g/2-.07),h/2,z+e*o*(g/2-.07),L,h,.14,r,0,CONC);F.p(UNO,c,x+e*o*(L/2-.07),h/2,z-e*s*(L/2-.07),.14,h-.004,g-.28,r,0,CONC)}F.p(UNO,'#6d5642',x,h/2-.05,z,L-.2,h-.06,g-.2,r,0,TIER);
 const N=Math.max(1,Math.round(L/(que===2?1.1:.62)));for(let i=0;i<N;i++){const v=(i+.5)/N-.5,a=x+o*v*L*.9,b=z-s*v*L*.9;if(que===1){const w=F.w(a,b);pz_flor(w[0],F.y0+h-.08,w[1],.85,pz_ROJ)}else if(que===2)F.ma(a,h+.18,b,.42,pic2(sj_CO),5);else F.pa(a,h-.08,b,.42+r2()*.3,'#5f8a3a')}F.ch(x,z,L*Math.abs(o)+g*Math.abs(s),L*Math.abs(s)+g*Math.abs(o))}
/* seto recortado con postes delgados, del lado de la avenida */
function sj_seto(F,a0,a1,n){F.p(UNO,'#4a7034',(a0+a1)/2,.4,-n,a1-a0-.7,.78,.36,0,0,LISO);const N=Math.round((a1-a0)/(BAJO?.95:.62));for(let i=0;i<N;i++)F.ma(a0+(i+.5)*(a1-a0)/N,.52,-n+(r2()-.5)*.1,.56,pic2(['#3f6a2c','#4a7733','#375f28']),BAJO?4:6);for(let a=a0+.3;a<a1;a+=4.2)F.p(pu_PALO,'#8d9295',a,.85,-n-.42,.06,1.7,.06);F.ch((a0+a1)/2,-n,a1-a0,.8)}
/* agave o lirio de hojas largas */
const sj_roseta=(F,a,b,y,l,c,k=9)=>{const w=F.w(a,b);for(let i=0;i<k;i++)su_penca(w[0],F.y0+y,w[1],i*2.4,l*(.8+r2()*.3),l*.14,l*.75,l*(.1+r2()*.35),pic2(c))};
const sj_luz=(F,a,b,h=5.4)=>{F.p(TUBO,'#b9a03a',a,h/2,b,.11,h,.11,0,0,LISO);F.p(UNO,'#6f7476',a,h-.1,b,1,.06,.06,0,0,LISO);for(const e of[-1,1])F.p(UNO,'#f3f1e4',a+e*.45,h-.02,b,.34,.24,.12,0,-.5,LISO);F.ch(a,b,.22,.22)};
/* ---- San José: pedestal de granito, corona de mosaico y la imagen ---- */
const sj_MANTO=new T.LatheGeometry([[.0,2.02],[.17,1.98],[.3,1.86],[.33,1.6],[.27,1.3],[.3,1.0],[.36,.5],[.43,.0]].reverse().map(q=>new T.Vector2(q[0],q[1])),12),sj_FAL=new T.SphereGeometry(1,9,6);sj_MANTO.suave=sj_FAL.suave=true;
function sj_santo(F,a,b){const g=(c,A,B,D,E,n,ti)=>pz_q(F,c,A,B,D,E,n,ti);F.p(UNO,'#d8cdb8',a,.36,b,2.5,.72,2.5,0,0,TABL);F.p(UNO,'#e6ddcb',a,.74,b,2.58,.06,2.58,0,0,CONC);F.ch(a,b,2.5,2.5);
 for(const[x,z]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(u,y,w)=>[a+x*w-z*u*w,y,b+z*w+x*u*w];for(const[y0,y1,w0,w1,c]of[[.77,1.6,.62,.54,'#cbc8c0'],[1.6,2.65,.54,.43,'#c4c1b8']])g(c,k(-1,y0,w0),k(1,y0,w0),k(1,y1,w1),k(-1,y1,w1),[x,.1,z],CONC);g('#4e4c48',k(-1,1.59,.545),k(1,1.59,.545),k(1,1.615,.542),k(-1,1.615,.542),[x,.1,z],LISO);
  [[2.65,1.02],[2.85,.78],[3.05,.55]].forEach(([y,w],j)=>{const N=BAJO?8:Math.round(w*12),H=BAJO?1:2;for(let i=0;i<N;i++)for(let v=0;v<H;v++){const u0=-1+2*i/N,u1=-1+2*(i+1)/N,h=.2/H;g(pic2(['#5b3a3c','#f2ecdc','#d8a545','#cdbfa4','#f2ecdc','#77504a']),k(u0,y+v*h,w),k(u1,y+v*h,w),k(u1,y+v*h+h,w),k(u0,y+v*h+h,w),[x,0,z],LISO)}})}
 for(const[y,g]of[[2.75,2.02],[2.95,1.54],[3.15,1.08]])F.p(UNO,'#cdb38a',a,y,b,g,.19,g,0,0,LISO);
 F.p(UNO,'#a9bcc0',a,2.63,b,2.04,.05,2.04,0,0,LISO);F.p(UNO,'#cfc3ab',a,2.84,b,2.0,.02,2.0,0,0,LISO);F.p(UNO,'#cfc3ab',a,3.04,b,1.52,.02,1.52,0,0,LISO);F.p(UNO,'#cfc3ab',a,3.24,b,1.08,.02,1.08,0,0,LISO);
 /* imagen: mira a la avenida (+b) */const M='#6a3428',m='#7c4032',K='#e8cdbb',y=3.25;F.p(sj_MANTO,M,a,y,b,1.05,1.06,.86,0,0,LISO);for(let i=0;i<7;i++){const q=-1.25+i*.42;F.p(pu_PALO,i&1?m:'#592a20',a+Math.sin(q)*.4,y+.6,b+Math.cos(q)*.32,.05,1.15,.05,0,-.05,LISO)}
 F.p(UNO,'#c9a94e',a,y+1.33,b+.01,.58,.08,.5,0,0,LISO);F.p(UNO,'#d9c3c6',a+.03,y+.92,b+.36,.17,1.72,.04,0,-.02,LISO);
 F.p(sj_FAL,M,a+.32,y+1.72,b+.04,.17,.21,.17,0,0,LISO);F.p(sj_FAL,M,a-.32,y+1.72,b+.04,.17,.21,.17,0,0,LISO);F.p(TUBO,m,a-.4,y+1.42,b+.08,.19,.62,.2,0,0,LISO);F.p(TUBO,m,a+.3,y+1.52,b+.24,.18,.5,.18,.5,-1.05,LISO);F.p(TUBO,M,a+.39,y+1.55,b+.08,.19,.42,.2,0,0,LISO);
 F.p(BOL12,K,a-.42,y+1.07,b+.1,.07,.1,.07,0,0,LISO);F.p(BOL12,K,a+.06,y+1.74,b+.4,.09,.09,.08,0,0,LISO);F.p(TUBO,'#b9a48a',a-.47,y+.72,b+.2,.04,1.4,.04,0,.05,LISO);
 F.p(TUBO,K,a,y+2.05,b,.15,.2,.15,0,0,LISO);F.p(sj_FAL,K,a,y+2.27,b+.02,.135,.18,.15,0,0,LISO);F.p(sj_FAL,'#d9d6cf',a,y+2.34,b-.05,.155,.15,.15,0,0,LISO);F.p(sj_FAL,'#dedbd4',a,y+2.15,b+.1,.105,.15,.09,0,0,LISO);F.p(BOL12,K,a,y+2.26,b+.175,.025,.04,.03,0,0,LISO);for(const e of[-1,1])F.p(BOL12,'#2a2320',a+e*.05,y+2.3,b+.16,.016,.012,.01,0,0,LISO)}
/* letrero de lata en forma de arbol: "Protege sus zonas verdes" (texto leido en la foto) */
const sj_LET={};function sj_letrero(F,a,b,r){if(!sj_LET.m){const k=document.createElement('canvas');k.width=k.height=256;const g=k.getContext('2d'),o=(c,L)=>{g.fillStyle=c;for(const[x,y,q]of L){g.beginPath();g.arc(x,y,q,0,7);g.fill()}},t=(x,y,s,L)=>{g.font=`700 ${s}px "Trebuchet MS",Arial,sans-serif`;L.forEach((v,i)=>g.fillText(v,x,y+i*s*1.12))};
  o('#d2146a',[[56,96,34],[84,60,34],[196,70,34],[212,104,30],[196,222,28],[160,222,24]]);o('#2160c4',[[62,160,48],[40,140,30],[92,190,34],[60,196,26]]);o('#e0528f',[[186,158,48],[214,146,30],[168,184,28]]);o('#1b8a4e',[[128,64,54],[92,92,34],[166,94,36],[128,108,34]]);g.textAlign='center';g.fillStyle='#fff';t(128,56,20,['Protege','sus zonas','verdes']);t(66,146,11.5,['La alegría','la da el parque','y el cuidado va','de tu parte']);t(188,146,11.5,['Conserve en','buen estado','sus juegos']);
  sj_LET.m=new T.MeshLambertMaterial({map:new T.CanvasTexture(k),alphaTest:.5,side:T.DoubleSide});sj_LET.g=new T.PlaneGeometry(1.25,1.25)}
 const m=new T.Mesh(sj_LET.g,sj_LET.m),w=F.w(a,b);m.position.set(w[0],F.y0+1.45,w[1]);m.rotation.y=F.r+r;S.add(m);F.p(UNO,'#3b3f42',a,.45,b-.02,.1,.9,.05,r,0,LISO);F.ch(a,b,.3,.3)}
/* ---- 1. plazoleta de la Calle 17: imagen de San José, bancas y jardineras ---- */
function sj_plazoleta(){const F=sj_F(142),A=t=>t-142;sj_suela(132.4,156.5);
 for(let i=0;i<4;i++){const f=k=>n=>sj_N0(n)+k*(152-sj_N0(n))/4;for(let j=0;j<3;j++){const c=sj_GR[(i*3+j*2)%4],p=(k,v)=>{const n=11.1+v*(sj_E(k<.5&&!i?134:138+k*4)-11.1)/3,t=f(k)(n),w=sj_W(t,n);return[w[0],alt(...w)+HAND+.012,w[1]]};su_piso(c,p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),LADR)}}
 sj_piso('#c9c3b5',151.9,152.3,11.1,sj_E,.02,CONC);sj_piso('#c9c3b5',146.2,146.5,11.1,sj_E,.02,CONC);ANG=pz_ang(...sj_U);sj_piso('#a39a90',146.5,151.9,11.1,sj_E,.014,TABL);ANG=0;
 for(let i=0;i<3;i++)sj_piso('#c9c3b5',134.6+i*4,138.4+i*4,20.6,20.8,.02,CONC);
 {/* bordillo blanco hacia la Calle 17 y la avenida */const p=sj_W(sj_N0(11.6),11.6),q=sj_W(sj_N0(22.4),22.4);pon(UNO,'#e8e5da',(p[0]+q[0])/2,sj_Y(133,17)+.02,(p[1]+q[1])/2,Math.atan2(-(q[1]-p[1]),q[0]-p[0]),10.9,.16,.2,0,CONC)}
 sj_santo(F,A(141.3),-17.2);
 sj_banca(F,A(135.2),-13.4,1.35,sj_VE);sj_banca(F,A(134.8),-19.4,-1.45,'#d3d0c8');sj_banca(F,A(141),-21.4,.05,sj_VE);sj_banca(F,A(148.6),-20.1,.1,'#d3d0c8');sj_banca(F,A(147.2),-14.4,1.5,sj_VE);sj_banca(F,A(143.6),-13.5,.5,'#d3d0c8');
 /* ixoras y palmas frente a la avenida */sj_jard(F,[A(137),-12.1],[A(142.6),-12.1],1.1,.28,'#c2b9a8',1);sj_jard(F,[A(145),-12.1],[A(150.6),-12.1],1.1,.28,'#c2b9a8',1);sj_roseta(F,A(139.6),-12.1,.35,.85,['#4f7a33','#5f8a3a','#6f9440']);sj_roseta(F,A(147.8),-12.1,.35,.8,['#c9a43a','#d8b850','#8a9a3c']);
 sj_arbol(136.4,21.4,2.4,2.4);sj_arbol(147.8,18.7,2.7,2.5);sj_arbol(150.4,14.3,2.9,2.6);
 sj_luz(F,A(143.8),-20.9);{const w=F.w(A(136.4),-16.6);F.p(TUBO,'#4a5054',A(136.4),.45,-16.6,.34,.62,.34,0,0,LISO);choca(w[0],w[1],.35,.35)}}
/* ---- 2. el paseo: jardineras verdes en zigzag, setos y arboles encalados ---- */
function sj_paseo(){const F=sj_F(163),A=t=>t-163;sj_suela(156.5,176.5);ANG=pz_ang(...sj_U);for(let i=0;i<6;i++)sj_piso(sj_GR[i%4],152.3+i*3.7,156+i*3.7,14.9,sj_E,.012,TABL);ANG=0;
 sj_piso('#a98c68',152.3,174.5,11.1,14.75,.006,TIER);sj_piso('#c4bdae',152.3,174.5,14.72,14.92,.022,CONC);
 for(let i=0;i<(BAJO?10:26);i++)F.pa(A(153+r2()*21),0,-12.9-r2()*1.7,.16+r2()*.16,pic2(['#7c8a46','#6d7f3c','#5f7638']));
 sj_seto(F,A(152.8),A(161.4),11.75);sj_seto(F,A(163),A(174.4),11.75);
 /* zigzag verde y jardinera gris */sj_jard(F,[A(161.2),-15.2],[A(164.6),-16.9],.62,.62,sj_VE);sj_jard(F,[A(161),-15.5],[A(162.6),-18.2],.62,.62,sj_VE);sj_jard(F,[A(155.4),-15.4],[A(160),-15.4],.62,.5,sj_GRI);sj_jard(F,[A(167.4),-15.9],[A(170.8),-15.9],1.5,.42,'#d9cbae',2);sj_roseta(F,A(169.1),-15.9,.4,1.15,['#aebf9a','#8fa884','#c9d2b4'],12);
 for(const[t,n,R]of[[154.6,13.2,3.1],[158.4,13.4,3.3],[162.4,13.2,3.2],[166.6,13.5,3.4],[171,13.3,3.2],[157.2,19.2,2.7],[165.6,18.4,2.7]])sj_arbol(t,n,R,2.5);
 for(const[t,n]of[[157.2,19.2],[165.6,18.4]]){const w=sj_W(t,n);pz_aro('#c9c3b5',w[0],w[1],.95,.16,HAND+.1,10);pz_aro('#8a7354',w[0],w[1],.8,.8,HAND+.03,10)}
 sj_banca(F,A(154.2),-19.6,.08,sj_VE);sj_banca(F,A(160.8),-19,.08,'#d3d0c8');sj_banca(F,A(168.8),-18.4,.08,sj_VE);sj_banca(F,A(173),-16.2,1.4,'#d3d0c8');sj_luz(F,A(162.8),-19.1);sj_luz(F,A(174),-14.4)}
function sj_aviso(){const F=sj_F(153);sj_letrero(F,.9,-14.4,-.9)}
/* ---- 3. gimnasio al aire libre: barras verdes, arenero y pergola de madera; punta sur con el arbol de luces (dic 2026) ---- */
const sj_LUZ={};
function sj_gimnasio(){const F=sj_F(186),A=t=>t-186;sj_suela(176.5,201.5);
 sj_piso('#ab9069',174.5,190.4,11.1,t=>sj_E(t)-1.7,.006,TIER);ANG=pz_ang(...sj_U);sj_piso('#a2968c',174.5,190.4,t=>sj_E(t)-1.7,sj_E,.012,TABL);ANG=0;sj_seto(F,A(175),A(189.6),11.75);
 const V='#1d6b45',v='#9aa3a4',po=(a,b,h,c=V)=>{F.p(TUBO,c,a,h/2,b,.1,h,.1,0,0,LISO);F.ch(a,b,.14,.14)},ba=(a,b,a2,b2,y,c=V)=>F.p(TUBO,c,(a+a2)/2,y,(b+b2)/2,.05,Math.hypot(a2-a,b2-b),.05,Math.atan2(a2-a,b2-b),Math.PI/2,LISO);
 /* barras a varias alturas */const q=[[A(177.4),2.35],[A(178.9),2.1],[A(180.4),1.8],[A(181.9),1.5]];q.forEach(([a,h])=>po(a,-13.2,h));for(let i=0;i<3;i++)ba(q[i][0],-13.2,q[i+1][0],-13.2,q[i+1][1]-.05,v);
 /* paralelas y pasamanos */for(const b of[-14.6,-15.2]){po(A(177.6),b,1.25);po(A(179.8),b,1.25);ba(A(177.6),b,A(179.8),b,1.22)}for(const b of[-14.6,-15.6]){po(A(181.4),b,2.3);po(A(184),b,2.3);ba(A(181.4),b,A(184),b,2.27)}for(let i=1;i<7;i++)ba(A(181.4+i*.37),-14.6,A(181.4+i*.37),-15.6,2.27,v);po(A(176.3),-14.9,.45);po(A(176.3),-13.9,.45);ba(A(176.3),-13.9,A(176.3),-14.9,.42);
 /* arenero */sj_jard(F,[A(183.2),-13.1],[A(185.8),-13.1],1.5,.5,'#8e8b83',3);
 /* pergola */{const a0=A(186.2),a1=A(190.2),b0=-12.7,b1=-15.6;for(const a of[a0,a1])for(const b of[b0,b1])po(a,b,2.7,'#b9862e');for(const b of[b0,b1])F.p(UNO,'#8a6a44',(a0+a1)/2,2.72,b,a1-a0+.8,.16,.12,0,0,MADE);for(let i=0;i<9;i++)F.p(UNO,'#94734c',a0-.2+i*(a1-a0+.4)/8,2.86,(b0+b1)/2,.09,.12,b0-b1+1,0,0,MADE);if(!BAJO)for(let i=0;i<5;i++)F.ma(a0+.4+i*.8,2.98,b0-.5-r2()*2,.55,'#58803a',5);sj_banca(F,(a0+a1)/2,-15.1,.04,sj_VE,2.2)}
 for(const[t,n,R]of[[175.6,13.4,3.1],[186.2,14.5,0],[182.8,16.4,2.4]])if(R)sj_arbol(t,n,R,2.7);sj_luz(F,A(185),-15.7);
 /* punta: adoquin, bordillo, bancas y arbol grande */sj_piso('#a2968c',190.4,201.7,11.1,sj_E,.012,LADR);sj_piso('#e8e5da',190.4,201.7,11.05,11.25,.04,CONC);sj_piso('#c9c3b5',190.3,190.6,11.1,sj_E,.02,CONC);
 sj_arbol(192.4,13.5,4.2,3.8,true);sj_banca(F,A(195.2),-14.9,.06,'#d9d6ce');sj_banca(F,A(200.2),-13.9,1.45,'#d9d6ce');F.p(TUBO,'#d9d6ce',A(200.9),.3,-11.9,.5,.6,.5,0,0,CONC);{const w=F.w(A(200.9),-11.9);su_mata(w[0],F.y0+.75,w[1],.35,'#4a7733')}}
function sj_navidad(){const F=sj_F(197.7),a=0,b=-12.9,w=F.w(a,b);if(!sj_LUZ.m){const k=document.createElement('canvas');k.width=k.height=128;const g=k.getContext('2d');g.fillStyle='#b8740c';g.fillRect(0,0,128,128);for(let i=0;i<900;i++){const v=su_h(i,3),q=su_h(i,8);g.fillStyle=q>.75?'#fffbe0':q>.4?'#ffe27a':'#ffc21f';g.fillRect(su_h(i,1)*126,v*126,2,2)}g.fillStyle='#8a5406';for(let i=0;i<4;i++)g.fillRect(0,i*32,128,2);const t=new T.CanvasTexture(k);t.wrapS=T.RepeatWrapping;t.repeat.set(3,1);sj_LUZ.m=new T.MeshBasicMaterial({map:t});sj_LUZ.g=new T.CylinderGeometry(.1,1.25,4.6,14,1,true)}
 const m=new T.Mesh(sj_LUZ.g,sj_LUZ.m);m.position.set(w[0],F.y0+2.35,w[1]);S.add(m);for(let i=0;i<4;i++){const q=i*Math.PI/2,x=Math.cos(q),y=Math.sin(q);for(const g of[0,Math.PI])F.t('#ffb61f',...((A,B,D)=>g?[A,D,B]:[A,B,D])([a+x*.62,5.05+y*.62,b],[a-y*.14,5.05+x*.14,b],[a+y*.14,5.05-x*.14,b]),LISO)}F.p(BOL12,'#fff0b0',a,5.05,b,.12,.12,.05,0,0,LISO);F.p(TUBO,'#8a5406',a,.04,b,2.6,.08,2.6,0,0,LISO);F.ch(a,b,2,2)}
/* ---- 4. Papeleria L&J: esquina de dos pisos con balcon de balaustres por los dos frentes (2013) ---- */
function sj_lyj(){const w=10,d=11,p=sj_Q(10.4,d/2),F=pu_F(p[0],p[1],sj_RQ),z=d/2,x=-w/2,h=3.35,H=6.35,B='#eceeea',Z='#6d9cc0';F.ch(0,0,w,d);
 F.p(pu_MURO,B,0,h/2-.15,0,w,h+.3,d,0,0,PANE);F.p(pu_MURO,'#e4e4dc',0,(h+H)/2,0,w-.1,H-h,d-.1,0,0,PANE);
 for(const[y,g]of[[.35,.7],[.86,.12],[1.08,.12]]){F.p(UNO,Z,0,y,z+.006,w+.02,g,.012,0,0,PANE);F.p(UNO,Z,x-.006,y,0,.012,g,d+.02,0,0,PANE)}
 /* placa del balcon y cubierta volada */F.p(UNO,'#cfccc2',-.5,h+.1,.5,w+1,.24,d+1,0,0,CONC);F.p(UNO,'#c2beb3',-.5,H+.12,.5,w+2.2,.2,d+2.2,0,0,CONC);F.p(prisma,'#a9a498',-.5,H+.2,.5,w+2.1,1.15,d+2.1,0,0,CONC);
 const ve=(f,u,y,an,al,c='#1d2529')=>{f?F.p(UNO,c,u,y,z+.015,an,al,.05,0,0,VIDR):F.p(UNO,c,x-.015,y,u,.05,al,an,0,0,VIDR);const m='#8f9494';for(const e of[-.5,0,.5])f?F.p(UNO,m,u+e*an,y,z+.05,.05,al+.05,.05,0,0,LISO):F.p(UNO,m,x-.05,y,u+e*an,.05,al+.05,.05,0,0,LISO);for(const e of[-.5,.5])f?F.p(UNO,m,u,y+e*al,z+.05,an,.05,.05,0,0,LISO):F.p(UNO,m,x-.05,y+e*al,u,.05,.05,an,0,0,LISO)};
 ve(1,-3.4,h+1.75,1.5,1);ve(1,-.4,h+1.75,1.7,1);ve(1,3,h+1.75,1.5,1);ve(0,3,h+1.75,1.6,1);ve(0,-.3,h+1.75,1.9,1);ve(0,-3.6,h+1.75,1.6,1.1);
 /* balaustrada */const ba=(a,b,a2,b2)=>{const L=Math.hypot(a2-a,b2-b),N=Math.round(L/(BAJO?.55:.3)),r=Math.atan2(-(b2-b),a2-a);for(const[y,g]of[[h+.27,.1],[h+1.05,.12]])F.p(UNO,'#d8d5cb',(a+a2)/2,y,(b+b2)/2,L+.16,g,.2,r,0,CONC);for(let i=0;i<=N;i++){const t=i/N,X=a+(a2-a)*t,Q=b+(b2-b)*t;if(i%8===0||i===N)F.p(UNO,'#d8d5cb',X,h+.66,Q,.2,.7,.2,r,0,CONC);else{F.p(TUBO,'#dedbd1',X,h+.5,Q,.13,.36,.13,0,0,LISO);F.p(TUBO,'#dedbd1',X,h+.84,Q,.08,.34,.08,0,0,LISO)}}};ba(x-.92,z+.92,w/2-.1,z+.92);ba(x-.92,z+.92,x-.92,-z+.1);
 /* columna verde agua y puertas */F.p(UNO,'#a9cdb9',x-.75,h/2,z+.75,.34,h,.34,0,0,PANE);F.ch(x-.75,z+.75,.36,.36);F.p(UNO,'#dcd9cf',x+w/2-.5,.05,z+.55,w+1,.1,1.1,0,0,TABL);F.p(UNO,'#dcd9cf',x-.55,.05,0,1.1,.1,d,0,0,TABL);
 for(const[u,g]of[[-3.7,1.1],[-1.3,1.1],[3.7,1]]){pu_panel(F,'#14181a',u,1.2,z+.02,g,2.2,LISO,.5);for(const e of[-1,1])F.p(UNO,'#2f3436',u+e*g/2,1.2,z+.05,.07,2.25,.08,0,0,LISO)}F.p(UNO,'#14181a',x-.02,1.2,2.6,.05,2.2,1.9,0,0,LISO);F.p(UNO,'#8b8f90',x-.05,2.25,2.6,.12,.2,1.95,0,0,CORT);F.p(UNO,'#c9cfcf',x-.1,.75,2.3,.5,1,1.1,0,0,LISO);
 F.l('PAPELERIA L&J',5,.72,B,'#3a72a4',-2.1,2.8,z+.035);['ÚTILES ESCOLARES Y DE OFICINA','SERVICIO DE FOTOCOPIAS','ANILLADO - LAMINADO','TRANSCRIPCIÓN DE TEXTOS'].forEach((t,i)=>{F.l(t,2.7,.2,B,'#2b3038',1.35,2.3-i*.23,z+.03);if(i<3)F.l(t,2.1,.19,B,'#2b3038',x-.03,2.2-i*.23,.2,-Math.PI/2)});F.l('PAPELERIA L&J',4.4,.66,B,'#3a72a4',x-.035,2.85,2.6,-Math.PI/2);
 F.p(UNO,'#e8e6e0',1.6,h+2.4,z+.2,.8,.5,.36,0,0,LISO);F.p(TUBO,'#2a66a8',2,H+1.4,-2,1.3,1.2,1.3,0,0,LISO)}
/* ---- 5. comidas de la esquina de la Calle 16: paredes verde limon, corredor en L y bombillos (dic 2026) ---- */
function sj_comidas(){const w=9.8,d=11,p=sj_Q(69.1,d/2),F=pu_F(p[0],p[1],sj_RQ),V='#a9d51c',v='#8fbf1a',z=d/2,T_=2.5,zf=z-T_,xf=w/2-T_,cx=-T_/2,cz=-T_/2,W=w-T_,D=d-T_,h=3.1;
 F.p(pu_MURO,V,cx,h/2-.1,cz,W,h+.2,D,0,0,PANE);F.ch(cx,cz,W,D);F.p(UNO,'#cdbf9c',0,.06,0,w,.2,d,0,0,TABL);F.p(UNO,'#e3c21e',0,.05,z,w,.22,.12,0,0,LISO);F.p(UNO,'#e3c21e',w/2,.05,0,.12,.22,d,0,0,LISO);PISOS.push({x:p[0],z:p[1],w:w/2,d:d/2,s:Math.sin(sj_RQ),c:Math.cos(sj_RQ),y:F.y0+.17});
 /* techo principal con culata blanca hacia el parque y corredor de lamina oscura */F.p(prisma,'#7d7a72',cx,h+.62,cz,D+1,1.35,W+.9,Math.PI/2,0,ZINC);F.p(prisma,'#ece7da',cx,h+.5,cz,D+1.04,1.33,W-.1,Math.PI/2,0,PANE);F.p(pu_MURO,'#ece7da',cx,h+.3,cz,W+.01,.55,D+.01,0,0,PANE);
 const te=(A,B,D_,E,n)=>{pz_q(F,'#4b5055',A,B,D_,E,n,ZINC);pz_q(F,'#33383c',A.map((q,i)=>i===1?q-.03:q),B.map((q,i)=>i===1?q-.03:q),D_.map((q,i)=>i===1?q-.03:q),E.map((q,i)=>i===1?q-.03:q),[0,-1,0],LISO)};
 te([-w/2-.2,h+.25,zf],[xf,h+.25,zf],[w/2+.5,2.6,z+.5],[-w/2-.2,2.6,z+.5],[0,1,.2]);te([xf,h+.25,zf],[xf,h+.25,-d/2-.1],[w/2+.5,2.6,-d/2-.1],[w/2+.5,2.6,z+.5],[.2,1,0]);
 F.p(UNO,'#26292c',0,2.6,z+.5,w+.8,.14,.05,0,0,LISO);F.p(UNO,'#26292c',w/2+.5,2.6,.2,.05,.14,d+.6,0,0,LISO);
 for(const[a,b]of[[-w/2+.15,z-.1],[-1.6,z-.1],[1.7,z-.1],[w/2-.1,z-.1],[w/2-.1,1.6],[w/2-.1,-1.8],[w/2-.1,-d/2+.2]]){F.p(pu_PALO,'#3d4245',a,1.35,b,.09,2.6,.09);F.ch(a,b,.14,.14)}
 for(let i=0;i<(BAJO?14:30);i++){const f=i/(BAJO?13:29)*(w+d),e=f<w,a=e?-w/2+f:w/2+.52,b=e?z+.52:z-(f-w);F.p(BOL12,i%3?'#ffe08a':'#fff6d0',a,2.5-(i&1)*.05,b,.05,.06,.05,0,0,LISO)}
 /* bolardos de colores */[[-3.6,z+.02],[-.4,z+.02],[1,z+.02],[3.2,z+.02],[w/2,3.4],[w/2,.2],[w/2,-3.4]].forEach(([a,b],i)=>{F.p(TUBO,i&1?'#e7cf2a':'#4fa51f',a,.5,b,.3,.9,.3,0,0,LISO);F.ch(a,b,.3,.3)});
 /* frente: puertas, barra naranja, avisos */pu_panel(F,'#b9c4bf',-4.1,1.25,zf+.02,1.3,2.3,CORT,.5);pu_panel(F,'#3a2618',-.2,1.25,zf+.02,1.1,2.2,MADE,.5);F.p(UNO,'#b5411f',-2.1,1.45,zf+.03,1.3,1.1,.05,0,0,LISO);F.p(UNO,'#26333a',-2.1,1.7,zf+.06,1,.5,.04,0,0,VIDR);
 F.p(TUBO,'#1f7a35',1.5,1.75,zf+.05,1,.06,1,0,Math.PI/2,LISO);F.p(TUBO,'#e9c83a',1.5,1.75,zf+.08,.7,.05,.7,0,Math.PI/2,LISO);F.p(TUBO,'#2d9148',1.5,1.75,zf+.1,.55,.05,.55,0,Math.PI/2,LISO);
 F.p(UNO,'#e9fbff',.2,2.42,z+.6,2.3,.62,.12,0,0,LISO);F.p(sj_FAL,'#bfeaf7',-.6,2.62,z+.6,.5,.34,.08,0,0,LISO);F.p(sj_FAL,'#bfeaf7',.8,2.58,z+.6,.6,.36,.08,0,0,LISO);
 F.p(UNO,'#c8481f',xf+.5,.6,2.2,.8,1.05,2,0,0,LISO);F.p(UNO,'#3b4044',xf+.5,1.16,2.2,.9,.08,2.1,0,0,LISO);F.ch(xf+.5,2.2,.8,2);F.p(UNO,'#26333a',xf+.02,1.7,-1.2,.05,1,2.2,0,0,VIDR);F.p(UNO,'#e9ecec',xf+.6,.95,-3.6,.8,1.7,.8,0,0,LISO);F.ch(xf+.6,-3.6,.8,.8);
 /* mesas y sillas */const me=(a,b,c)=>{F.p(UNO,'#b98a52',a,.88,b,.85,.05,.85,0,0,MADE);F.p(pu_PALO,'#4a4038',a,.5,b,.08,.72,.08);F.ch(a,b,.8,.8);for(const[x,y,r]of[[-.72,0,1.57],[.72,0,-1.57],[0,.72,3.14]]){F.p(UNO,c,a+x,.58,b+y,.42,.05,.42,r,0,LISO);F.p(UNO,c,a+x-Math.sin(r)*.2,.84,b+y-Math.cos(r)*.2,.4,.45,.04,r,0,LISO);if(!BAJO)for(const e of[-1,1])for(const g of[-1,1])F.p(pu_PALO,c,a+x+e*.17,.36,b+y+g*.17,.04,.42,.04)}};me(-3.3,z-1,'#5fb52a');me(.6,z-.95,'#e9c22c');me(3.3,z-1.1,'#5fb52a');me(w/2-1,-.6,'#e9c22c');}
/* el rancho de la esquina es Güepaje Nojoda y va en 24-zonarosa.js */
for(const[p,r,f]of[[sj_W(142,17),13,sj_plazoleta],[sj_W(163,16),14,sj_paseo],[sj_W(153,14),3,sj_aviso],[sj_W(186,14),16,sj_gimnasio],[sj_W(197.7,13),4,sj_navidad],[sj_Q(10.4,5),10,sj_lyj],[sj_Q(69.1,5),10,sj_comidas]])OBRAS2.push([p[0],p[1],r,f]);
LUGAR.sanjose=sj_W(150,18);
