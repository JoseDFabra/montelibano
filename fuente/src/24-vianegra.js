/* ---- Via negra (Montelibano-Cerro Matoso / Montelibano-La Apartada), Club Jagua y Parque Ecologico (encargado Z2) ----
 Trazado y fachadas: Street View julio de 2026; parque: fotos de visitantes, mayo de 2023. t = metros desde la Calle 16; l<0 lado del pueblo, l>0 lado del campo */
const VN_Q=[[911.7,1382.8],[938,1333],[975,1290],[1025,1246],[1154,1130],[1351,948],[1455,854],[1656,671],[2011,353],[2103,272],[2143,235],[2180,189],[2200,138],[2213,90],[2213,50],[2200,-15],[2182,-62],[2165,-105],[2150,-150],[2141,-195],[2137,-240],[2138,-285],[2148,-315],[2168,-360],[2190,-409],[2214,-458],[2253,-550],[2288.6,-639.6]];
const VN_T=VN_Q.reduce((a,p,i)=>(a.push(i?a[i-1]+Math.hypot(p[0]-VN_Q[i-1][0],p[1]-VN_Q[i-1][1]):0),a),[]),VN_FIN=VN_T[VN_T.length-1];
function vn_eje(t){t=cl(t,0,VN_FIN);let i=1;while(i<VN_T.length-1&&VN_T[i]<t)i++;const a=VN_Q[i-1],b=VN_Q[i],k=(t-VN_T[i-1])/(VN_T[i]-VN_T[i-1]);return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}
/* punto a l metros del eje; la normal gira suave en las curvas */
function vn_P(t,l){const p=vn_eje(t),a=vn_eje(t-7),b=vn_eje(t+7),L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[p[0]-(b[1]-a[1])/L*l,p[1]+(b[0]-a[0])/L*l]}
const vn_R=(t,g)=>{const a=vn_P(t,0),b=vn_P(t,g);return Math.atan2(a[0]-b[0],a[1]-b[1])};/* giro para mirar hacia la via desde el lado g */
const vn_y=(p,h)=>[p[0],alt(p[0],p[1])+h,p[1]];
const VN_CL27=[[1455,854],[1434,803],[1414,764],[1390,727],[1364,713],[1336.5,703],[1320,687],[1317,650],[1334,608]];
const VN_J=VN_T[6],VN_SAM=VN_T[8]+18,VN_ENT=VN_T[21]+12;/* cruce Calle 27, colegio, entrada del parque */
/* vias que salen: aqui se abren andenes y cercas. [t, lado, medio ancho] */
/* bocas: Calle 16, 21, 23 y 25 a la izquierda */const VN_AB=[[5,-1,12],[134,-1,6],[245,-1,5.6],[468,-1,6],[485,-1,7.5]/* Carrera 30 oriente */,[VN_J,-1,14],[VN_J+331,1,6],[VN_SAM-55,1,9],[VN_ENT-2,-1,12],[VN_T[10]+18,1,6]];
const vn_abre=(t,g,m=0)=>VN_AB.some(q=>q[1]===g&&Math.abs(q[0]-t)<q[2]+m);
/* faja paralela a la via entre la y lb, a la altura h */
function vn_faja(t0,t1,la,lb,h,c,ti,h2=h){const n=Math.max(1,Math.round((t1-t0)/(BAJO?9:4.5))),g=la+lb<0?-1:1;for(let i=0;i<n;i++){const a=t0+(t1-t0)*i/n,b=t0+(t1-t0)*(i+1)/n;if(vn_abre((a+b)/2,g))continue;su_piso(typeof c==='string'?c:c[(i+a|0)%c.length],vn_y(vn_P(a,la),h),vn_y(vn_P(b,la),h),vn_y(vn_P(b,lb),h2),vn_y(vn_P(a,lb),h2),ti)}}
/* cara vertical por los dos lados */
function vn_cara(c,A,B,h0,h1,ti=LISO,dos=true){const a=vn_y(A,h0),b=vn_y(B,h0),d=vn_y(B,h1),e=vn_y(A,h1);quad(c,a,b,d,e,ti);if(dos)quad(c,b,a,e,d,ti)}
function vn_borde(t0,t1,g){const n=Math.max(1,Math.round((t1-t0)/(BAJO?9:4.5)));for(let i=0;i<n;i++){const a=t0+(t1-t0)*i/n,b=t0+(t1-t0)*(i+1)/n;if(vn_abre((a+b)/2,g))continue;const A=vn_P(a,4*g),B=vn_P(b,4*g);g>0?vn_cara('#a8a194',A,B,0,HAND,CONC,false):vn_cara('#a8a194',B,A,0,HAND,CONC,false)}vn_faja(t0,t1,4*g,4.28*g,HAND,'#c4beb0',CONC)}
/* linea de rayas sobre la malla: barra fina entre dos puntos del mundo */
function vn_vara(c,a,b,g,ti=LISO){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],h=Math.hypot(dx,dz),L=Math.hypot(h,dy);pon(UNO,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,Math.atan2(dx,dz),g,g,L,-Math.atan2(dy,h),ti)}
/* malla eslabonada con postes: A,B puntos; o: h alto, z zocalo, p color de poste, m color de malla, v brazo con alambre de puas */
function vn_malla(A,B,o={}){if(fi_parte(A,B,(a,b)=>vn_malla(a,b,o)))return;const L=Math.hypot(B[0]-A[0],B[1]-A[1]);if(L<.6)return;const h=o.h||2,z=o.z||0,n=Math.max(1,Math.round(L/3)),R=Math.atan2(B[0]-A[0],B[1]-A[1]),P=k=>[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k],m=o.m||'#8e9694',cp=o.p||'#c3c1b8';
 if(z){const q=P(.5);for(let i=0;i<n;i+=4){const a=P(i/n),b=P(Math.min(1,(i+4)/n)),c=[(a[0]+b[0])/2,(a[1]+b[1])/2];pon(UNO,o.cz||'#8f8b82',c[0],alt(...c)+z/2-.1,c[1],R,.18,z+.2,Math.hypot(b[0]-a[0],b[1]-a[1]),0,CONC)}}
 for(let i=0;i<=n;i++){const p=P(i/n),y=alt(...p);pon(pu_PALO,cp,p[0],y+(z+h)/2,p[1],0,.1,z+h+.1,.1);if(o.v)vn_vara(cp,[p[0],y+z+h,p[1]],[p[0]+Math.cos(R)*.3*o.v,y+z+h+.32,p[1]-Math.sin(R)*.3*o.v],.07)}
 for(const k of[0,.5,1])for(let i=0;i<n;i+=3)vn_cara(m,P(i/n),P(Math.min(1,(i+3)/n)),z+h*k-.02,z+h*k+.02);
 if(o.v)for(let i=0;i<n;i+=3){const f=p=>[p[0]+Math.cos(R)*.28*o.v,p[1]-Math.sin(R)*.28*o.v];vn_cara('#7d8284',f(P(i/n)),f(P(Math.min(1,(i+3)/n))),z+h+.28,z+h+.3)}
 if(!BAJO){NV=1;const w=L/n;for(let i=0;i<n;i++)for(let j=0;j<6;j++)for(const s of[0,1]){const u0=(i+j/6)/n,u1=u0+h/L*(s?1:-1),a=P(cl(u0,0,1)),b=P(cl(u1,0,1)),k=Math.abs(cl(u1,0,1)-u0)*L/h,y=(q,e)=>[q[0],alt(q[0],q[1])+z+e,q[1]],A0=y(a,0),B0=y(b,h*k),u=[A0[0],A0[1]+.022,A0[2]],v=[B0[0],B0[1]+.022,B0[2]];quad(m,A0,B0,v,u,LISO);quad(m,B0,A0,u,v,LISO)}NV=0}
 const q=P(.5);choca(q[0],q[1],.24,L,R)}
/* cerca de potrero: estacones y tres alambres */
function vn_cerca(A,B,cp=['#7b6a55','#8a7a64','#6d5c48']){const L=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.max(1,Math.round(L/3.2)),P=k=>[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k],R=Math.atan2(B[0]-A[0],B[1]-A[1]);for(let i=0;i<n;i++){const p=P(i/n);pon(pu_PALO,pic2(cp),p[0],alt(...p)+.62,p[1],r2()*3,.13,1.35,.13,(r2()-.5)*.14,CORTEZA)}for(const h of[.35,.72,1.08])for(let i=0;i<n;i+=3)vn_cara('#6f7376',P(i/n),P(Math.min(1,(i+3)/n)),h-.012,h+.012);const q=P(.5);choca(q[0],q[1],.2,L,R)}
/* a lo largo de la via: parte en pedazos y respeta las bocacalles */
function vn_largo(t0,t1,l,f){const D=9,n=Math.max(1,Math.round((t1-t0)/D));for(let i=0;i<n;i++){const a=t0+(t1-t0)*i/n,b=t0+(t1-t0)*(i+1)/n;if(!vn_abre((a+b)/2,Math.sign(l),3))f(vn_P(a,l),vn_P(b,l),a,b)}}
const VN_VERDE=['#3f6030','#4a6b36','#557a38','#38562c','#607f3c'];
function vn_palo(p,k,c,ch=true,fino=false){if(!fi_fuera(p[0],p[1],.8))return;su_arbol(p[0],p[1],k,c||pic2(VN_VERDE),fino);if(ch)choca(p[0],p[1],.5*k,.5*k)}
/* palma real: tallo gris recto y corona */
function vn_palma(p,h=7){const y=alt(...p);pon(TRONCO,'#a19a8c',p[0],y+h*.42,p[1],0,.42,h*.86,.42,0,CONC);pon(pu_PALO,'#7f9a4a',p[0],y+h*.92,p[1],0,.26,h*.2,.26);const n=BAJO?7:11;for(let i=0;i<n;i++)su_penca(p[0],y+h,p[1],i*2.4,2.5+r2()*.6,.55,.95-i/n,1+r2()*.4,pic2(['#56713a','#647c3c','#4b6634']));su_copas.push([p[0],p[1],2.4,h]);choca(p[0],p[1],.4,.4)}
/* poste de luz de brazo curvo, con franjas amarillas y negras */
function vn_farol(t,l){if(vn_abre(t,Math.sign(l),1))return;const p=vn_P(t,l),y=alt(...p),R=vn_R(t,Math.sign(l)),s=Math.sin(R),c=Math.cos(R),q=(b,h)=>[p[0]+s*b,y+h,p[1]+c*b];pon(TRONCO,'#b5b0a6',p[0],y+4.3,p[1],0,.24,8.6,.24,0,CONC);for(let i=0;i<4;i++)pon(TUBO,i&1?'#e8b21f':'#1b1d20',p[0],y+.65+i*.22,p[1],0,.29,.22,.29);let a=q(0,8.4);for(const[b,h]of[[.35,9.1],[1.1,9.6],[2.2,9.75]]){const d=q(b,h);vn_vara('#9aa09f',a,d,.07);a=d}const d=q(2.5,9.72);NOL=255;pon(UNO,'#d9dcd6',d[0],d[1],d[2],R,.26,.12,.62);NOL=0;no_foco(d[0],d[1]-.05,d[2],NCH.LED,17,1.1,2);choca(p[0],p[1],.34,.34)}
/* poste electrico y cables hasta el siguiente */
function vn_luz(t,l,t2){const f=u=>{const p=vn_P(u,l),R=vn_R(u,1);return[p,alt(...p),R]},[p,y,R]=f(t),[q,y2,R2]=f(t2);pon(TRONCO,'#a9a499',p[0],y+5,p[1],0,.28,10.4,.28,0,CONC);for(const h of[9.6,8.9])pon(UNO,'#6f543c',p[0],y+h,p[1],R,.12,.12,2.2,0,MADE);choca(p[0],p[1],.36,.36);if(t2<VN_FIN)for(const[o,h]of[[-1,9.72],[0,9.72],[1,9.72],[0,8.2]]){let a=null;for(let i=0;i<=4;i++){const k=i/4,P=(g,pp,yy)=>[pp[0]+Math.sin(g)*o,yy+h,pp[1]+Math.cos(g)*o],A=P(R,p,y),B=P(R2,q,y2),v=[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k-3.2*k*(1-k),A[2]+(B[2]-A[2])*k];if(a){const e=.03,u=[a[0],a[1]-e,a[2]],w=[v[0],v[1]-e,v[2]];quad('#24262a',u,w,v,a,LISO);quad('#24262a',w,u,a,v,LISO)}a=v}}}
function vn_banca(p,R){const F=pu_F(p[0],p[1],R,alt(...p));for(const a of[-.9,.9])F.p(UNO,'#cfc6b0',a,.2,0,.22,.4,.5,0,0,CONC);F.p(UNO,'#d9d0b8',0,.45,0,2.4,.12,.55,0,0,CONC);F.ch(0,0,2.4,.55)}
/* ---- casas y negocios sobre la via, en orden (l:-1 = lado del pueblo) ---- */
const VN_CASAS=[
 {l:-1,t:266.5,w:23,d:22,ret:3,p:2,h:3.7,col:'#5d6a78',zo:'#2a2d31',zh:.5,tex:'panete',techo:'zinc',ct:'#4a525b',al:.3,sub:1.5,caida:'lados',pi:'#c9c2b4',f:[{k:'vidrio',a:1.6,w:5,h:2.5,y:.4,col:'#2a3338',marco:'#1d1f22'},{k:'vidrio',a:7.6,w:3,h:2.8,y:0,marco:'#1d1f22'},{k:'columna',a:12.2,w:.6,col:'#e0632a'},{k:'vidrio',a:13.2,w:2.2,h:3.4,y:.6,marco:'#e0632a'},{k:'vidrio',a:16.4,w:2.2,h:3.4,y:.6,marco:'#e0632a'},{k:'vidrio',a:19.6,w:2.2,h:3.4,y:.6,marco:'#e0632a'}],le:[{t:'LEGION',a:1.2,w:10.4,h:1.1,y:3.25,f:'#1d1f22',l:'#f4f1ea',z:.1}],ex:['matera'],medidor:0,foto:'2026-07',n:'gimnasio'},
 {l:-1,t:292,w:13,d:11,ret:0,p:2,h:3.1,cols:['#e6ddc8','#cfc3a8'],zo:'#c8a24a',zh:.35,tex:'panete',techo:'zinc',ct:'#8a5a42',al:1.1,sub:1.1,f:[{k:'cortina',a:.4,w:5.6,h:2.6,col:'#a8452f'},{k:'cortina',a:6.8,w:3.6,h:2.6,col:'#a8452f'},{k:'balcon',a:.3,w:12.4,piso:1,fo:1.2,tipo:'reja',col:'#6a4a30'},{k:'puerta',a:5.4,w:1,piso:1},{k:'ventana',a:1.4,w:1.6,h:1.2,y:.9,piso:1},{k:'ventana',a:8.6,w:1.6,h:1.2,y:.9,piso:1}],ex:['matera','matera','cables'],foto:'2026-07'},
 {l:-1,t:305,w:8,d:10,lote:'muro',h:2.4,col:'#dfe5e2',zo:'#33607a',f:[],foto:'2026-07'},
 {l:-1,t:313,w:5,d:10,lote:'muro',h:2.4,col:'#b7a24e',zo:'#b7a24e',f:[{k:'porton',a:.4,w:4.2,h:2.2,col:'#b7a24e'}],foto:'2026-07'},
 {l:-1,t:318,w:23,d:14,lote:'muro',h:2.6,col:'#4fae6a',zo:'#3f9358',f:[],foto:'2026-07',n:'muro PAOLA'},
 {l:-1,t:344,w:9,d:11,p:2,h:3,col:'#8b8f90',tex:'bloque',techo:'losa',varillas:1,para:.4,f:[{k:'puerta',a:1,w:1,tipo:'metal'},{k:'ventana',a:3.4,w:1.5,h:1.2,y:.9},{k:'ventana',a:1.6,w:1.5,h:1.2,y:.9,piso:1},{k:'ventana',a:5.4,w:1.5,h:1.2,y:.9,piso:1}],ex:['cables'],foto:'2026-07'},
 {l:-1,t:354,w:20,d:13,ret:4,p:1,h:3.1,col:'#efe9dc',zo:'#c9b79c',tex:'panete',techo:'teja',al:1,sub:1.6,f:[{k:'reja',a:.8,w:4,h:2.4,col:'#efeadb'},{k:'puerta',a:6,w:1,reja:1},{k:'ventana',a:8.2,w:1.8,h:1.3,y:.9,reja:'#efeadb'},{k:'porton',a:12.5,w:5.6,h:2.4,col:'#f4f1ea'}],pi:'#c9c2b4',ex:['matera','tanque','arbol'],foto:'2026-07'}
].map(o=>(o.c='Vía negra',o));
VN_CASAS.push({c:'Vía negra',l:-1,t:174,w:28,d:9,lote:'muro',h:2.5,col:'#efece4',f:[],foto:'2026-07',n:'chatarreria'});
const vn_casa=o=>()=>{cr_choques(o);casaReal(o)};
/* ---- pedazos de la via ---- */
function vn_tramo(t0,t1){const m=(t0+t1)/2,K=t0*7|0;
 for(const g of[-1,1])if(g<0||t1<VN_SAM+20)vn_borde(t0,t1,g);
 const C=t0>=VN_J-1,B=!C&&t0>=VN_T[4]+18,gris=['#b9b3a6','#b3ada0','#bdb7aa'],lad=['#b98f74','#c4a78c','#b0866c','#bfa58d'];
 /* lado del pueblo */
 if(!C&&!B)vn_faja(t0,t1,-4.28,-6.1,HAND,lad,TABL);
 else if(B){vn_faja(t0,t1,-4.28,-6.7,.15,'#66803c',PAST);vn_faja(t0,t1,-6.7,-8.3,HAND,lad,TABL);vn_faja(t0,t1,-8.3,-9.4,.07,'#66803c',PAST)}
 else{vn_faja(t0,t1,-4.28,-5.4,.15,'#66803c',PAST);vn_faja(t0,t1,-5.4,-7.6,HAND,gris,CONC);vn_faja(t0,t1,-7.6,-9.2,.1,'#b4683f',TIER,.55);for(let t=Math.ceil(t0/6)*6;t<t1;t+=6)if(!vn_abre(t,-1,2))su_piso('#d9b545',vn_y(vn_P(t,-6.45),HAND+.02),vn_y(vn_P(t+2.2,-6.45),HAND+.02),vn_y(vn_P(t+2.2,-6.55),HAND+.02),vn_y(vn_P(t,-6.55),HAND+.02),RAYA)}
 /* lado del campo */
 if(t1<VN_SAM+20)vn_faja(t0,t1,4.28,6,HAND,B?lad:C?['#b5a58f','#b98f74','#b9b3a6']:lad,TABL);else{vn_faja(t0,t1,4,5.6,.05,'#a98a62',TIER);vn_faja(t0,t1,5.6,7,.05,'#7c8046',PAST)}
 if(C||B){/* cerca del pueblo */vn_largo(t0,t1,-9.3,(a,b,u)=>{const verde=C&&(u*.021|0)%3===1;vn_malla(a,b,C?{h:2,z:.55,p:verde?'#2f7a5a':'#7d8284',m:verde?'#3f8a66':'#6f7a72'}:{h:2.1,z:.2,v:-1,p:'#c3c1b8'})})}
 for(let t=t0;t<t1;t+=36){if(C)vn_farol(t+9,-4.75);if(B)vn_farol(t+20,-4.9);if(C||B)vn_luz(t,C?7.4:-5.6,t+36);if(t0<VN_T[4]+18)vn_farol(t+15,6.6)}
 /* pasto y maleza de los bordes */
 for(let i=0;i<(BAJO?8:26);i++){const g=r2()<.5?-1:1,t=t0+r2()*(t1-t0),l=g<0?(C?-8.4-r2()*2.4:B?(r2()<.4?-4.6-r2()*1.8:-8.6-r2()*2):-6.3-r2()*1.2):(t0>VN_SAM?6.4+r2()*5:6.4+r2()*3);if(vn_abre(t,g,1)||!C&&!B&&g<0)continue;const p=vn_P(t,l);su_pasto(p[0],alt(...p),p[1],.3+r2()*.7)}}
/* arboles y monte: aparte para que ninguna obra pese mucho */
function vn_monte(t0,t1){const n=t1-t0,C=t0>=VN_J-1,B=!C&&t0>=VN_T[4]+18,q=BAJO?.5:1;
 if(C){/* tunel verde: arbolitos entre anden y calzada, palmas y monte cerrado detras de la malla */
  for(let t=t0+3;t<t1;t+=BAJO?18:9){if(vn_abre(t,-1,3))continue;const v=r2(),p=vn_P(t,-4.8);if(v<.22)vn_palma(vn_P(t,-8.4),6+r2()*3);else if(v<.75)vn_palo(p,.5+r2()*.25,'#5f8a38')}
  for(let i=0;i<n*.62*q;i++){const t=t0+r2()*n,l=-10.8-r2()*r2()*34;if(vn_abre(t,-1,6))continue;const p=vn_P(t,l);if(vn_ocupa(p))continue;vn_palo(p,1.15+r2()*.95,null,l>-16)}
  for(let i=0;i<n*.3*q;i++){const p=vn_P(t0+r2()*n,-10.6-r2()*7);if(vn_ocupa(p)||vn_abre(t0,-1,30))continue;su_mata(p[0],alt(...p)+.7,p[1],1.2+r2()*1.1,pic2(VN_VERDE),BAJO?4:6)}}
 /* derecha */
 const ent=t0>VN_J+160&&t0<VN_J+255;
 if(C&&!ent)for(let t=t0+4;t<t1;t+=t0<VN_J+140?17:t0<VN_SAM-60?8:t0<VN_T[12]?22:11){if(r2()<(t0<VN_J+140?.6:.2)||vn_abre(t,1,3))continue;const p=vn_P(t,8.4+r2()*2.6);if(vn_ocupa(p))continue;r2()<.35?(pu_arbol(p[0],p[1],1.15+r2()*.4,false,null,true),choca(p[0],p[1],.6,.6)):vn_palo(p,.95+r2()*.6)}
 if(!C&&t0>232)for(let t=t0+2;t<Math.min(t1,VN_T[4]+175);t+=BAJO?14:7){const p=vn_P(t,7.4+r2()*1.6);if(t<256&&t>242||vn_abre(t,1,3))continue;vn_palo(p,.95+r2()*.4,'#4f7434')}
 if(B)for(let i=0;i<9*q;i++){const p=vn_P(t0+r2()*n,11+r2()*r2()*30);if(p[0]>VN_Q[6][0]-75&&p[1]<905||vn_ocupa(p))continue;vn_palo(p,1+r2()*.8,null,false)}
 if(C)for(let i=0;i<4*q;i++){const p=vn_P(t0+r2()*n,20+r2()*34);if(!vn_ocupa(p))vn_palo(p,1+r2()*.9,null,false)}
 if(B)for(let i=0;i<5*q;i++){const p=vn_P(t0+r2()*n,-14-r2()*18);if(!vn_ocupa(p))vn_palo(p,1.1+r2()*.6,null,true)}
 if(C&&!ent)vn_largo(t0,t1,t0<VN_SAM-60?7.6:t0<VN_SAM+20?9:7.6,(a,b,u)=>{if(!(u>VN_SAM-75&&u<VN_SAM+25))vn_cerca(a,b)})}
/* lugares donde no se siembra: edificios, senderos, agua */
const VN_NO=[];const vn_ocupa=p=>vn_seg(p,...VN_PU)<8||vn_seg(p,...VN_MUE)<5||VN_NO.some(q=>q.length===3?Math.hypot(p[0]-q[0],p[1]-q[1])<q[2]:pu_dentroPol(q,p[0],p[1]));
/* ---- detalles vistos en la via ---- */
function vn_paola(){const p=vn_P(329,-5.72),R=vn_R(329,-1);cartel('PAOLA',9,1.3,'#4fae6a','#f4f8f0',p[0],alt(...p)+1.55,p[1],R)}
function vn_bateria(){[['BATERÍA 36',177],['BATERÍA 42',181],['BATERÍA 24',185],['RADIADOR',190],['POTE',195]].forEach(([t,a],i)=>{const p=vn_P(a,-5.68);cartel(t,3.4,.5,'#efece4','#1d1f22',p[0],alt(...p)+1.95-(i%2)*.6,p[1],vn_R(a,-1))})}
function vn_totem(){const p=vn_P(263.5,-7.6),R=vn_R(263.5,-1),F=pu_F(p[0],p[1],R+.5);F.p(UNO,'#8e8c86',0,.3,0,1.9,.6,1.1,0,0,CONC);F.p(UNO,'#1d1f22',0,1.75,0,1.3,2.4,.34);F.l('LEGION',1.15,.32,'#1d1f22','#f4f1ea',0,1.3,.18);F.ch(0,0,1.9,1.1);
 /* puesto de comida al otro lado */const k=vn_P(249,8.4),G=pu_F(k[0],k[1],vn_R(249,1));for(const a of[-3.6,0,3.6])for(const b of[-1.8,1.8])G.p(pu_PALO,'#3a4a3e',a,1.3,b,.14,2.6,.14);G.p(UNO,'#5a5f5c',0,2.68,0,8.4,.08,4.6,0,.06,ZINC);G.p(UNO,'#b9bfc0',-2.2,.55,1.2,2,1.1,.8);G.p(UNO,'#33454f',-2.2,1.2,1.2,1.9,.4,.7,0,0,VIDR);G.p(UNO,'#5fb08a',2.4,.55,1.5,2.2,1.05,.12);for(let i=0;i<3;i++)pu_silla(G,-1+i*1.5,-.6,i);G.ch(-2.2,1.2,2,.8);G.ch(2.4,1.5,2.2,.2)}
/* muro pintado con triangulos y ENAMÓRATE DE MONTELÍBANO */
const VN_MU=[VN_T[4]+178,VN_T[4]+262];
function vn_mural(t0,t1){const l=6.35,h=1.25,co=['#c8483c','#3f8f6a','#e8e2d0','#d9a63a','#5a8fc4'],n=Math.round((t1-t0)/1.8),R=vn_R((t0+t1)/2,1),c=vn_P((t0+t1)/2,l+.12);pon(UNO,'#2f55a0',c[0],alt(...c)+h/2-.1,c[1],R,t1-t0,h+.2,.2,0,PANE);choca(c[0],c[1],t1-t0,.3,R);
 const F=pu_F(...vn_P((t0+t1)/2,l),R,alt(...c));if(t0<VN_MU[0]+40)for(let i=0;i<n;i++){const a=-(t1-t0)/2+(i+.5)*(t1-t0)/n;F.t(co[i%5],[a-.8,.05,.03],[a+.8,.05,.03],[a,h-.08,.03],LISO);F.t(co[(i+2)%5],[a+.1,h-.05,.035],[a+.9-.1,.35,.035],[a+1.6,h-.05,.035],LISO)}
 else for(const[s,a,w]of[['ENAMÓRATE',-11,9],['DE',-4,3.2],['MONTELÍBANO',4.5,12]])F.l(s,w,1.02,'#2f55a0','#eef1f4',a,.68,.04);
 for(let i=0;i<8;i++){const p=vn_P(t0+(i+.5)*(t1-t0)/8,7.6+r2());su_mata(p[0],alt(...p)+.5,p[1],.7+r2()*.5,'#5f8a38',4)}}
/* seto y casa de dos pisos del Portal de Alcala */
function vn_seto(){for(let t=VN_J-58;t<VN_J-26;t+=2.2){const p=vn_P(t,8);pon(UNO,'#3f6a30',p[0],alt(...p)+.8,p[1],vn_R(t,1),2.3,1.7,1.2,0,PAST);if(r2()<.8)su_mata(p[0],alt(...p)+1.5,p[1],.8,'#4a7a35',5);if(((t-VN_J)|0)%9<2)choca(p[0],p[1],9,1.2,vn_R(t,1))}
 const q=vn_P(VN_J-42,17),F=pu_F(q[0],q[1],vn_R(VN_J-42,1));F.p(pu_MURO,'#e6cdb4',0,3,0,15,6,9,0,0,PANE);pu_techo(F,15,9,6,1.7,PU_TEJA,1,.4);pu_hastial(F,15,9,6,1.7,'#e6cdb4',PANE);for(const a of[-5,0,5]){pu_ventana(F,a,4.4,4.5,1.6,1.3);if(a)pu_ventana(F,a,1.6,4.5,1.6,1.3)}pu_puerta(F,0,4.5,'#5a3a24');F.ch(0,0,15,9);
 for(let i=0;i<3;i++){const p=vn_P(VN_J-12+i*7,7.4),G=pu_F(p[0],p[1],vn_R(VN_J-10,1));G.p(UNO,'#8d8a80',0,1.1,0,7,2.2,.18,0,0,LADR);G.ch(0,0,7,.25)}}
/* puesto con carpa negra en la esquina de la Calle 27 */
function vn_carpa(){const p=vn_P(VN_J+24,-10.5),F=pu_F(p[0],p[1],vn_R(VN_J+24,-1));for(const a of[-1.5,1.5])for(const b of[-1.5,1.5])F.p(pu_PALO,'#d9dcd6',a,1.1,b,.06,2.2,.06);for(const[a,b,c,d]of[[-1.6,1.6,1.6,1.6],[1.6,1.6,1.6,-1.6],[1.6,-1.6,-1.6,-1.6],[-1.6,-1.6,-1.6,1.6]]){F.t('#1d1f22',[a,2.2,b],[c,2.2,d],[0,3.3,0],ROPA);F.t('#1d1f22',[c,2.2,d],[a,2.2,b],[0,3.3,0],LISO)}for(const a of[-.8,.8])pu_silla(F,a,.3,a);vn_banca(vn_P(VN_J+31,-10.6),vn_R(VN_J+31,-1))}
/* valla de lado a lado y muro de bloque del GRUPO HE */
function vn_valla(){const t=VN_J+202,a=vn_P(t,-5),b=vn_P(t,7),R=Math.atan2(vn_P(t-5,0)[0]-vn_P(t+5,0)[0],vn_P(t-5,0)[1]-vn_P(t+5,0)[1]),y=alt(...vn_P(t,0));
 for(const p of[a,b]){for(const o of[-.35,.35])pon(TUBO,'#1f2226',p[0]+Math.sin(R)*o,y+3.6,p[1]+Math.cos(R)*o,0,.18,7.4,.18);for(let i=0;i<7;i++)vn_vara('#1f2226',[p[0]+Math.sin(R)*.35,y+i,p[1]+Math.cos(R)*.35],[p[0]-Math.sin(R)*.35,y+i+1,p[1]-Math.cos(R)*.35],.06);choca(p[0],p[1],.8,1,R)}
 for(const h of[5.4,7.4])for(const o of[-.3,.3])vn_vara('#1f2226',[a[0]+Math.sin(R)*o,y+h,a[1]+Math.cos(R)*o],[b[0]+Math.sin(R)*o,y+h,b[1]+Math.cos(R)*o],.1);
 const m=vn_P(t,1),F=pu_F(m[0],m[1],R,y);for(const[G,s]of[[F,1],[pu_F(m[0],m[1],R+Math.PI,y),-1]]){G.p(UNO,s>0?'#1d1f22':'#e9ecee',-3,6.4,.36,5.9,2.3,.05);G.p(UNO,s>0?'#e9ecee':'#1d1f22',3,6.4,.36,5.9,2.3,.05);G.l('LEGION',3.6,.8,'#1d1f22','#e8a23a',s>0?-3:3,6.5,.4);G.l('Anuncie aquí',4.8,.8,'#e9ecee','#2b2f33',s>0?3:-3,6.6,.4)}}
function vn_he(){const t0=VN_J+206,t1=VN_J+248,R=vn_R(VN_J+227,1),c=vn_P(VN_J+227,9.2),F=pu_F(c[0],c[1],R,alt(...c));F.p(UNO,'#9aa0a0',0,1.7,0,t1-t0,3.6,.2,0,0,LADR);for(let i=0;i<=10;i++)F.p(UNO,'#a5aaa8',-21+i*4.2,1.75,.06,.3,3.6,.3,0,0,CONC);F.p(UNO,'#aeb4b6',11,1.6,.18,4.4,3.2,.06,0,0,ZINC);for(const h of[3.75,3.95])F.p(UNO,'#8d9296',0,h,0,42,.02,.02);F.ch(0,0,t1-t0,.3);
 F.p(pu_MURO,'#c9cdd0',-4,3.2,-16,24,6.4,14,0,0,ZINC);F.p(UNO,'#3f6fae',-4,6.6,-16,25,.25,15,0,.05,ZINC);F.ch(-4,-16,24,14);
 const q=vn_P(VN_J+178,8.6),G=pu_F(q[0],q[1],vn_R(VN_J+178,1));G.p(UNO,'#8f979a',0,1.3,0,18,2.6,.16,0,0,ZINC);G.ch(0,0,18,.25);for(const a of[-6,2,8])G.pa(a,0,.6,.7);G.p(TUBO,'#20242a',5,3.9,-3,1.5,1.7,1.5);G.p(UNO,'#8f9698',5,1.5,-3,1.6,3,1.6,0,0,LADR)}
/* taches amarillos del reductor */
const vn_taches=(t,c)=>()=>{for(let i=0;i<4;i++)for(let l=-3.4;l<3.6;l+=.62){const p=vn_P(t+i*.75,l+(i&1)*.3);pon(UNO,c,p[0],alt(...p)+.09,p[1],vn_R(t,1),.14,.05,.14)}};
/* desvio de tierra con aviso en rombo */
const VN_ROM=[[VN_J+319,6.6,1],[VN_SAM-90,-4.9,0],[VN_T[12]-20,-4.9,0],[VN_T[17],-4.9,0],[VN_T[24],7,1]];const vn_rombo=([t,l,x])=>()=>{const p=vn_P(t,l),R=Math.atan2(vn_P(t-5,0)[0]-p[0],vn_P(t-5,0)[1]-p[1]),y=alt(...p);pon(pu_PALO,'#c9cdd0',p[0],y+1.1,p[1],0,.07,2.2,.07);const F=pu_F(p[0],p[1],R,y);const k=.52;F.q(x?'#e07a2a':'#e8b21f',[0,2.2-k,.05],[k,2.2,.05],[0,2.2+k,.05],[-k,2.2,.05],LISO);F.q('#9aa09f',[0,2.2-k,.03],[-k,2.2,.03],[0,2.2+k,.03],[k,2.2,.03],LISO)};
function vn_desvio(){for(let i=0;i<9;i++){const f=(k,o)=>{const p=vn_P(VN_J+331+k*1.3,5+k*4.4),q=vn_P(VN_J+331+(k+1)*1.3,5+(k+1)*4.4),L=Math.hypot(q[0]-p[0],q[1]-p[1]);return[p[0]-(q[1]-p[1])/L*o,p[1]+(q[0]-p[0])/L*o]};su_piso('#b98a5c',vn_y(f(i,-2.2),.05),vn_y(f(i+1,-2.2),.05),vn_y(f(i+1,2.2),.05),vn_y(f(i,2.2),.05),TIER)}}
/* colegio: naves blancas detras de la malla y motos en la entrada */
const VN_NAV=[[2090,386,46,13],[2096,407,46,13],[2101,431,40,13]];
const vn_nave=(x,z,w,d,r,h,c,te,o={})=>()=>{const F=pu_F(x,z,r);pu_base(F,w,d);ALE=F.y0+h;F.p(pu_MURO,c,0,h/2,0,w,h,d,0,0,PANE);ALE=null;if(o.zo)F.p(pu_MURO,o.zo,0,.35,0,w+.04,.7,d+.04,0,0,PANE);pu_techo(F,w,d,h,o.sub||1.6,te,o.al||.8,o.al||.8);pu_hastial(F,w,d,h,o.sub||1.6,c,PANE);const n=Math.max(2,Math.round(w/4.4));for(const s of[1,-1]){const G=s>0?F:pu_F(x,z,r+Math.PI,F.y0);for(let i=0;i<n;i++){const a=-w/2+(i+.5)*w/n;i===(n>>1)&&s>0?pu_puerta(G,a,d/2,'#5a3a24',1.6):pu_ventana(G,a,h*.55,d/2,2,1.1,!o.sr)}}F.ch(0,0,w,d)};
function vn_samac(){const t=VN_SAM-32;for(let i=0;i<4;i++){const p=vn_P(t+i*11,9.4),F=pu_F(p[0],p[1],vn_R(t+i*11,1));if(i!==1){F.p(UNO,'#e4e2da',0,.45,0,9,.9,.2,0,0,PANE);cr_reja(F,-4.5,4.5,.9,2.1,.02,'#f4f1ea',0,true,.3);F.ch(0,0,9,.25)}for(const a of[-4.8,4.8])F.p(UNO,'#d9d4c6',a,1.2,0,.35,2.4,.35,0,0,CONC)}
 for(let i=0;i<4;i++){su_piso('#a9a49a',vn_y(vn_P(t+17+i*6,6.1),.12),vn_y(vn_P(t+23+i*6,6.1),.12),vn_y(vn_P(t+23+i*6,9.2),.12),vn_y(vn_P(t+17+i*6,9.2),.12),TABL)}
 for(const h of[0,1,2]){su_piso('#b9a686',vn_y(vn_P(VN_SAM-60,5+h*9),.06),vn_y(vn_P(VN_SAM-50,5+h*9),.06),vn_y(vn_P(VN_SAM-50,14+h*9),.06),vn_y(vn_P(VN_SAM-60,14+h*9),.06),TIER)}}
/* gimnasio al aire libre: maquinas rojas y amarillas, baranda amarilla, aviso blanco */
function vn_gim(){const t=VN_T[9]+4,ro='#b5332a',am='#e0a42a';for(let i=0;i<5;i++){const p=vn_P(t+i*4.6,-8.3),F=pu_F(p[0],p[1],vn_R(t+i*4.6,-1),alt(...p)+.12);F.p(TUBO,ro,0,.75,0,.17,1.5,.17);if(i%2){for(const s of[-1,1]){F.p(UNO,ro,s*.7,1.35,0,.09,.7,.09);F.p(UNO,am,s*.7,.75,.15,.42,.07,.42);F.p(UNO,am,s*.7,1.02,-.06,.42,.5,.07)}F.p(UNO,ro,0,1.65,0,1.5,.1,.1)}else{for(const s of[-1,1]){F.p(UNO,am,s*.28,.7,0,.07,1.1,.07,0,s*.35);F.p(UNO,am,s*.28,.2,s*.25,.16,.06,.4);F.p(UNO,ro,s*.28,1.4,s*.2,.05,.7,.05,0,-s*.3)}F.p(UNO,am,0,1.5,0,.8,.07,.07)}F.ch(0,0,1.3,.7)}
 for(let i=0;i<14;i++){const p=vn_P(t-4+i*2,-4.75),q=vn_P(t-2+i*2,-4.75),y=alt(...p)+HAND;pon(UNO,'#e0a42a',p[0],y+.5,p[1],vn_R(t,-1),.09,1,.09);if(i<13){for(const h of[.55,1])vn_vara('#e0a42a',[p[0],y+h,p[1]],[q[0],alt(...q)+HAND+h,q[1]],.07)}choca(p[0],p[1],2,.12,vn_R(t+i*2,-1))}
 {const p=vn_P(t+9,-9.05),F=pu_F(p[0],p[1],vn_R(t+9,-1));F.p(UNO,'#eef0ee',0,2.1,0,1.6,.9,.05);for(const a of[-.7,.7])F.p(pu_PALO,'#8d9296',a,1.3,0,.06,2.6,.06)}vn_banca(vn_P(t+27,-8.4),vn_R(t+27,-1))}
/* talanquera negra con ranchito de teja */
function vn_rancho(){const t=VN_T[10]+18;for(const s of[-1,1])for(let j=0;j<4;j++){const a=vn_P(t+s*(3.4+j*2.4),9),b=vn_P(t+s*(5.8+j*2.4),9);for(const h of[.4,.8,1.2])vn_cara('#26282a',a,b,h-.09,h+.09,MADE);pon(UNO,'#26282a',a[0],alt(...a)+.75,a[1],0,.16,1.5,.16);choca((a[0]+b[0])/2,(a[1]+b[1])/2,.2,2.4,Math.atan2(b[0]-a[0],b[1]-a[1]))}
 const p=vn_P(t+7,14),F=pu_F(p[0],p[1],vn_R(t,1));for(const a of[-2.2,2.2])for(const b of[-1.8,1.8])F.p(pu_PALO,'#5a3d26',a,1.25,b,.2,2.5,.2);pu_techo(F,5,4.2,2.5,1.2,PU_TEJA,.6,.6);
 for(let i=0;i<5;i++){const a=k=>vn_P(t-2.4+(k?4.8:0),5+i*5);const b=k=>vn_P(t-2.4+(k?4.8:0),10+i*5);su_piso('#b98a5c',vn_y(a(0),.05),vn_y(a(1),.05),vn_y(b(1),.05),vn_y(b(0),.05),TIER)}}
/* ---- Club Jagua. CL pasa de la vista satelital a metros ---- */
const vn_CL=(a,b)=>[1324.2+(a-784)*.7713,806+(b-354)*.7713],VN_RC=-.09;
const vn_rec=(c,x,z,w,d,r,h,ti,n=1)=>{const s=Math.sin(r),o=Math.cos(r),p=(a,b)=>vn_y([x+a*o+b*s,z-a*s+b*o],h),m=Math.max(1,Math.ceil(d/14)),k=Math.max(1,Math.ceil(w/14));for(let i=0;i<k;i++)for(let j=0;j<m;j++)su_piso(typeof c==='string'?c:c[(j)%c.length],p(-w/2+w*i/k,-d/2+d*j/m),p(-w/2+w*(i+1)/k,-d/2+d*j/m),p(-w/2+w*(i+1)/k,-d/2+d*(j+1)/m),p(-w/2+w*i/k,-d/2+d*(j+1)/m),ti)};
const vn_lin=(x,z,r,h,L)=>{const s=Math.sin(r),o=Math.cos(r);for(const[a,b,w,d]of L)vn_rec('#f2f2ea',x+a*o+b*s,z-a*s+b*o,w,d,r,h,LISO)};
const VN_FUT=vn_CL(637,245),VN_BEI=vn_CL(735,432),VN_TEN=vn_CL(745,303),VN_VOL=vn_CL(832,438),VN_PIS=vn_CL(858,302);
function vn_futbol(k){return()=>{const[x,z]=VN_FUT,r=VN_RC,s=Math.sin(r),o=Math.cos(r),b=k?26:-26,X=x+b*s,Z=z+b*o;vn_rec(['#5c8a3c','#669544'],X,Z,74,52,r,.05,PAST);
 vn_lin(X,Z,r,.075,[[-34,0,.14,52],[34,0,.14,52],[0,k?25:-25,68,.14],[0,k?8.5:-8.5,40,.14],[-20,k?16.7:-16.7,.14,16.5],[20,k?16.7:-16.7,.14,16.5],...(k?[]:[[0,26,68,.14]])]);
 const g=(a,h,w,H)=>pon(UNO,'#f4f4ee',X+a*o+(k?25:-25)*s,alt(X,Z)+h,Z-a*s+(k?25:-25)*o,r,w,H,.12);g(-3.66,1.22,.12,2.44);g(3.66,1.22,.12,2.44);g(0,2.44,7.4,.12);
 if(!k)pz_aro('#f2f2ea',x,z,9.15,.14,.08,18);const F=pu_F(...vn_CL(586,k?262:232),Math.PI/2+r);F.p(UNO,'#2f62b0',0,3.6,0,20,.12,6,0,.12,ZINC);for(const a of[-9,0,9])F.p(pu_PALO,'#e4e6e2',a,1.7,2,.16,3.6,.16);for(let i=0;i<3;i++)F.p(UNO,'#c9c2b4',0,.2+i*.4,1-i*.9,20,.4+i*.2,.9,0,0,CONC);F.ch(0,0,20,4)}}
function vn_beis(){const[x,z]=VN_BEI;vn_rec('#5f8c3e',x-6,z-6,58,62,.05,.05,PAST);const h=vn_CL(772,392),H=pu_F(h[0],h[1],.0);
 {for(let i=0;i<10;i++){const a=2.2+i*.17,b=a+.17,p=q=>vn_y([h[0]+Math.sin(q-.9)*-34,h[1]+Math.cos(q-.9)*34],.07);tri('#b98a5c',vn_y(h,.07),p(b),p(a),TIER);tri('#b98a5c',vn_y(h,.07),p(a),p(b),TIER)}}
 for(let i=0;i<=8;i++){const a=.2+i*.25;H.p(TUBO,'#7d8284',Math.sin(a)*8,2.2,-Math.cos(a)*8,.1,4.4,.1)}const F=pu_F(...vn_CL(786,428),-Math.PI/2);F.p(UNO,'#2f62b0',0,3.2,0,24,.12,4.4,0,.1,ZINC);for(const a of[-11,-4,4,11])F.p(pu_PALO,'#e4e6e2',a,1.6,1.6,.14,3.2,.14);for(let i=0;i<3;i++)F.p(UNO,'#c9c2b4',0,.2+i*.35,.8-i*.8,23,.4,.8,0,0,CONC);F.ch(0,0,24,3.4)}
function vn_canchas(){{const[x,z]=VN_TEN;vn_rec('#4c8a5a',x,z,19,38,VN_RC,.06,LISO);vn_rec('#b5452f',x,z,12,27,VN_RC,.075,LISO);vn_lin(x,z,VN_RC,.09,[[-5.5,0,.1,24],[5.5,0,.1,24],[-4.1,0,.08,24],[4.1,0,.08,24],[0,12,11,.1],[0,-12,11,.1],[0,6.4,8.2,.08],[0,-6.4,8.2,.08],[0,0,.08,12.8]]);const F=pu_F(x,z,VN_RC);F.p(UNO,'#e8e8e0',0,.6,0,12.6,.75,.03);const s=Math.sin(VN_RC),o=Math.cos(VN_RC),w=(a,b)=>[x+a*o+b*s,z-a*s+b*o];for(const[a,b]of[[w(-10,-19.5),w(10,-19.5)],[w(-10,19.5),w(10,19.5)]])vn_malla(a,b,{h:3,p:'#2f7a5a',m:'#4f8f70'})}
 const[x,z]=VN_VOL;for(const e of[-10,10]){vn_rec('#4f9fc4',x+e,z,18,27,VN_RC,.06,LISO);vn_rec('#6fb6d6',x+e,z,9,18,VN_RC,.075,LISO);vn_lin(x+e,z,VN_RC,.09,[[-4.5,0,.1,18],[4.5,0,.1,18],[0,9,9,.1],[0,-9,9,.1]]);const F=pu_F(x+e,z,VN_RC);for(const a of[-5.2,5.2])F.p(pu_PALO,'#e4e6e2',a,1.25,0,.1,2.5,.1);F.p(UNO,'#e8e8e0',0,2,0,10,.8,.03)}}
function vn_piscina(){const[x,z]=VN_PIS,F=pu_F(x,z,VN_RC);F.p(UNO,'#d9cfb8',0,.12,0,16,.5,27,0,0,CONC);F.q('#4fc0dc',[-4.6,.4,10],[4.6,.4,10],[4.6,.4,-10],[-4.6,.4,-10],VIDR);for(let i=-1;i<2;i++)F.q('#2f8fb8',[i*2.2-.1,.41,9],[i*2.2+.1,.41,9],[i*2.2+.1,.41,-9],[i*2.2-.1,.41,-9],LISO);for(const[a,w,d]of[[-4.8,.4,20.6],[4.8,.4,20.6]])F.p(UNO,'#f4f1ea',a,.42,0,w,.1,d);for(const b of[-10.3,10.3])F.p(UNO,'#f4f1ea',0,.42,b,10,.1,.4);F.ch(0,0,9.6,20.4);
 /* baranda amarilla y tanque gris que se ven desde la Calle 27 */for(const b of[-13.2,13.2])for(const h of[.7,1.2])F.p(UNO,'#e0a42a',0,h,b,16,.07,.07);for(const h of[.7,1.2])F.p(UNO,'#e0a42a',7.9,h,0,.07,.07,26.4);for(let i=0;i<=12;i++)F.p(UNO,'#e0a42a',7.9,.8,-13.2+i*2.2,.08,1,.08);F.ch(7.9,0,.2,26.4);F.p(UNO,'#4f565c',4,1.7,16.5,6,2.6,3,0,0,ZINC);F.ch(4,16.5,6,3);
 const s=Math.sin(VN_RC),o=Math.cos(VN_RC);PISOS.push({x,z,w:8,d:13.4,s,c:o,y:F.y0+.38})}
/* quiosco redondo de techo naranja con mesas */
const vn_quiosco=p=>()=>{const F=pu_F(p[0],p[1],.4);F.p(TUBO,'#cfc6b0',0,.06,0,6,.14,6,0,0,CONC);F.p(TUBO,'#b5623c',0,1.4,0,.45,2.6,.45);F.p(CONO,'#c9743f',0,3.2,0,6.6,1.3,6.6);for(const a of[-1.4,1.4]){F.p(UNO,'#4a4038',a,.78,.2,.9,.07,1.6,0,0,MADE);F.p(UNO,'#4a4038',a,.4,.2,.12,.76,1.2);F.p(UNO,'#4a4038',a+.75,.45,.2,.3,.06,1.5,0,0,MADE);F.p(UNO,'#4a4038',a-.75,.45,.2,.3,.06,1.5,0,0,MADE)}F.ch(0,0,3,1.8)};
/* malla del club sobre murito gris: esquina de la via, borde de la Calle 27 */
const VN_MJ=[[1440,861],[1431,846],[1419,812],[1400,775],[1378,741],[1357,727],[1334,718]];
const vn_mallaclub=i=>()=>{const a=VN_MJ[i],b=VN_MJ[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/9);for(let k=0;k<n;k++){const P=u=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];vn_malla(P(k/n),P((k+1)/n),{h:2,z:.35,cz:'#a9a9a4',v:1,p:'#8f9492'})}};
/* porteria */
function vn_porteria(){const F=pu_F(1373,745,1.0);F.p(pu_MURO,'#b5623c',0,.6,0,5,1.2,3.4,0,0,LADR);F.p(UNO,PU_VID,0,1.7,0,4.9,1,3.3,0,0,VIDR);for(const a of[-2.4,2.4])for(const b of[-1.6,1.6])F.p(UNO,'#e4e2da',a,1.4,b,.2,2.8,.2);F.p(UNO,'#2f62b0',0,2.9,0,6.4,.14,4.8,0,.08,ZINC);F.ch(0,0,5,3.4);
 /* entrada: porton corredizo, aguja y nombre */const G=pu_F(1323,712,Math.PI);for(const a of[-4.6,4.6]){G.p(UNO,'#e4e2da',a,1.4,0,.6,2.8,.6,0,0,PANE);G.ch(a,0,.6,.6)}G.p(UNO,'#e4e2da',8,.75,0,6.2,1.5,.25,0,0,PANE);G.ch(8,0,6.2,.3);G.l('CLUB JAGUA',5.4,.8,'#e4e2da','#1f5b3a',8,.85,.15);G.p(UNO,'#e8e4da',0,1,.4,8.4,.12,.1);for(let i=0;i<4;i++)G.p(UNO,'#c8242a',-3.4+i*2.2,1,.4,1,.13,.11);G.p(UNO,'#e8b21f',4.6,.6,.7,.35,1.2,.35);
 for(let i=0;i<8;i++){su_piso('#9a958b',vn_y([1318.5,712+i*9],.05),vn_y([1327,712+i*9],.05),vn_y([1328,721+i*9],.05),vn_y([1319.5,721+i*9],.05),ASFA)}
 for(let i=0;i<9;i++)pon(UNO,'#c9553d',1330,alt(1330,725)+.4,722+i*1.5,0,.12,.8,.12)}
/* patio de baldosa, parqueadero y camino del club; palmas y jardin */
function vn_patio(){const w=vn_CL(838,318);vn_rec(['#b5674a','#bd7354'],w[0],w[1],52,46,VN_RC,.05,TABL);const q=vn_CL(912,408);vn_rec('#8f8b84',q[0],q[1],20,30,-.45,.05,ASFA);const F=pu_F(q[0],q[1],-.45);for(let i=0;i<8;i++)F.p(UNO,'#f2f2ea',-5,-.12,-13+i*3.6,8,.03,.12);
 for(const[a,b]of[[800,300],[800,345],[884,325],[875,415],[790,250],[866,250],[905,372]])vn_palma(vn_CL(a,b),5.5+r2()*2.5);for(let i=0;i<14;i++){const p=vn_CL(796+r2()*90,416+r2()*8);su_mata(p[0],alt(...p)+.35,p[1],.5+r2()*.4,pic2(['#a8452f','#4f7a35','#5f8a38']),4)}}
const VN_CLUB=[/* x,z(px),w,d,giro,h,color,techo,opc */[828,273,58,14,0,3.4,'#efe9dc',['#c9cdd0','#d5d8d6'],{zo:'#c9743f'}],[803,322,13,34,0,3.4,'#f2ead8',['#b9bfc0','#c9cdd0'],{}],[850,362,40,26,0,5,'#f4f0e6',['#dfe2e0','#cfd3d1'],{sub:2.4}],[838,392,24,20,0,4,'#f2ead8',['#dfe2e0','#cfd3d1'],{}],[716,205,30,9,Math.PI/2,3,'#f4f0e6',['#c9cdd0','#b9bfc0'],{}],[740,210,30,9,Math.PI/2,3,'#f4f0e6',['#c9cdd0','#b9bfc0'],{}]];
/* casas beige frente a la malla, junto a la entrada de servicio */
const VN_BEIGE=[[1288,968,26,10,.72],[1262,948,24,10,.72],[1309,930,18,9,.72]];
/* ---- Parque Ecologico de Montelibano. PE pasa de la vista satelital a metros ---- */
const vn_PE=(a,b)=>[1975.6+(a-784)*.7713,-144.9+(b-354)*.7713];
const VN_SA=[[975,150],[935,150],[890,150],[860,158],[825,155],[805,152],[792,170],[772,186],[753,176],[752,155],[740,130],[715,132],[700,145],[691,165],[689,215],[687,280],[682,320],[668,360],[640,390],[590,407],[540,390],[480,365],[450,358]].map(p=>vn_PE(...p));/* sendero oeste */
const VN_SB=[[945,152],[956,190],[966,240],[970,290],[985,350],[1008,400],[1028,450],[1036,520],[1041,580],[1050,640],[1053,700],[1056,760],[1050,830],[1020,900],[960,970],[900,1040]].map(p=>vn_PE(...p));/* sendero este, bordea la via */
const VN_SC=[[687,300],[712,330],[738,340],[745,372],[742,400],[720,415],[697,410],[690,385],[700,355],[712,330]].map(p=>vn_PE(...p));/* vuelta del parque infantil */
const VN_SD=[[1032,470],[985,505],[930,540],[880,562],[815,582],[796,574]].map(p=>vn_PE(...p));/* al puente, por el bosque */
const VN_SE=[[668,362],[655,420],[668,480],[688,520],[703,533]].map(p=>vn_PE(...p));/* del parque infantil al puente */
/* laguna por franjas [orilla oeste, orilla este] y el brazo que va hacia la via */
const VN_LA=[[[699,197],[712,203]],[[697,215],[738,222]],[[697,242],[798,236]],[[703,278],[815,262]],[[732,296],[833,298]],[[756,330],[868,328]],[[786,378],[888,372]],[[800,405],[891,402]],[[787,430],[900,432]],[[770,465],[884,470]],[[733,505],[818,508]],[[700,556],[770,545]],[[677,580],[738,566]],[[668,640],[722,622]],[[660,708],[715,706]],[[610,740],[686,738]],[[590,778],[668,784]],[[610,820],[645,822]]].map(q=>q.map(p=>vn_PE(...p)));
const VN_LB=[[[890,402],[886,468]],[[905,431],[900,468]],[[940,436],[936,459]],[[985,421],[972,455]],[[1000,433],[1000,468]]].map(q=>q.map(p=>vn_PE(...p)));
const vn_mz=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
const vn_agua=(A,B)=>()=>{const f=[0,.07,.3,.5,.7,.93,1];for(let i=0;i<6;i++){const v=i===0||i===5,n=BAJO?1:2;for(let j=0;j<n;j++){const p=(k,u)=>vn_y(vn_mz(vn_mz(A[0],A[1],k),vn_mz(B[0],B[1],k),u),v?.13:.11);su_piso(v?'#6f9a45':'#56707a',p(f[i],j/n),p(f[i+1],j/n),p(f[i+1],(j+1)/n),p(f[i],(j+1)/n),v?PAST:VIDR)}}
 for(let i=0;i<(BAJO?2:6);i++){const p=vn_mz(vn_mz(A[0],A[1],.12+r2()*.76),vn_mz(B[0],B[1],.12+r2()*.76),r2()),q=1.2+r2()*2.4;pon(TUBO,pic2(['#5f8f3c','#78a24a','#557f38']),p[0],alt(...p)+.13,p[1],r2()*3,q,.05,q*.7)}
 for(let s=0;s<2;s++){const a=A[s],b=B[s],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let i=0;i<(BAJO?3:Math.min(14,L*.7));i++){const p=vn_mz(a,b,r2());su_pasto(p[0]+r2()*2-1,alt(...p),p[1]+r2()*2-1,.6+r2()*1.1,pic2(['#6d8f3c','#7fa048','#5f7f38']))}}};
/* orilla: no se entra al agua, menos por el puente y el muelle */
const VN_PU=[vn_PE(700,532),vn_PE(794,572)],VN_MUE=[vn_PE(772,392),vn_PE(806,404)];
const vn_seg=(p,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=cl(((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz),0,1);return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dz*t)};
const vn_orilla=(a,b)=>()=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/2)),R=Math.atan2(b[0]-a[0],b[1]-a[1]);for(let i=0;i<n;i++){const p=vn_mz(a,b,(i+.5)/n);if(vn_seg(p,...VN_PU)>2.6&&vn_seg(p,...VN_MUE)>2.6)choca(p[0],p[1],.6,L/n+.1,R)}};
/* sendero */
const vn_send=(P,w,i,c=['#b0a693','#a99f8c','#b6ac9a'])=>()=>{const a=P[i],b=P[i+1],pr=P[i-1]||a,nx=P[i+2]||b,N=(p,q)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[-(q[1]-p[1])/L,(q[0]-p[0])/L]},n0=N(pr,b),n1=N(a,nx),L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.max(1,Math.round(L/5));for(let j=0;j<m;j++){const f=(k,o)=>{const p=vn_mz(a,b,k),n=vn_mz(n0,n1,k);return vn_y([p[0]+n[0]*o,p[1]+n[1]*o],.07)};su_piso(c[j%c.length],f(j/m,-w/2),f((j+1)/m,-w/2),f((j+1)/m,w/2),f(j/m,w/2),CONC);if(!BAJO)for(const s of[-1,1]){const g=f((j+r2())/m,s*(w/2+.2+r2()*.6));su_pasto(g[0],g[1]-.05,g[2],.2+r2()*.4)}}
 if(i%2){const p=vn_mz(a,b,.5),n=N(a,b);vn_banca([p[0]+n[0]*(w/2+1),p[1]+n[1]*(w/2+1)],Math.atan2(-n[0],-n[1]))}};
/* bosque del parque por cuadros de 34 m */
const VN_BOS=[];
const vn_bosque=(x,z,n)=>()=>{for(let i=0;i<n;i++){const p=[x+(r2()-.5)*34,z+(r2()-.5)*34];if(vn_ocupa(p)||VN_SEN.some(s=>vn_seg(p,s[0],s[1])<3.4))continue;vn_palo(p,1.1+r2()*1,null,true)}for(let i=0;i<(BAJO?1:4);i++){const p=[x+(r2()-.5)*34,z+(r2()-.5)*34];if(!vn_ocupa(p)&&!VN_SEN.some(s=>vn_seg(p,s[0],s[1])<2.8))su_mata(p[0],alt(...p)+.5,p[1],.8+r2()*.9,pic2(VN_VERDE),5)}};
const VN_SEN=[];for(const P of[VN_SA,VN_SB,VN_SC,VN_SD,VN_SE])for(let i=0;i<P.length-1;i++)VN_SEN.push([P[i],P[i+1]]);
VN_NO.push([...VN_LA.map(q=>q[0]),...VN_LA.map(q=>q[1]).reverse()],[...VN_LB.map(q=>q[0]),...VN_LB.map(q=>q[1]).reverse()],[[684,318],[752,318],[770,380],[770,425],[715,480],[650,480],[648,400]].map(p=>vn_PE(...p)),[...vn_P(VN_ENT,-22),24]);
/* baranda rustica de palos cruzados; a,b con altura absoluta */
const VN_MA=['#5a4c40','#64564a','#4e4238'];
function vn_barandal(a,b,h=1.05){const L=Math.hypot(b[0]-a[0],b[2]-a[2]),u=(p,y)=>[p[0],p[1]+y,p[2]],c=VN_MA[0];vn_vara(VN_MA[1],u(a,h),u(b,h),.11,MADE);vn_vara(c,u(a,.18),u(b,.18),.08,MADE);vn_vara(VN_MA[2],u(a,.18),u(b,h),.07,MADE);pon(UNO,c,a[0],a[1]+h/2,a[2],0,.13,h+.2,.13,0,MADE)}
/* pasarela entre dos puntos con alturas h0,h1 sobre el suelo */
function vn_pasarela(a,b,y0,y1,w=2,pilas=true,cierra=true){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),R=Math.atan2(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/2)),cx=Math.cos(R)*w/2,cz=-Math.sin(R)*w/2;for(let i=0;i<n;i++){const k=i/n,k1=(i+1)/n,p=vn_mz(a,b,k),q=vn_mz(a,b,k1),Y=y0+(y1-y0)*k,Y1=y0+(y1-y0)*k1,m=vn_mz(p,q,.5);
  pon(UNO,VN_MA[i%3],m[0],(Y+Y1)/2-.06,m[1],R,w,.12,L/n+.03,-Math.atan2(Y1-Y,L/n),TABL);for(const s of[-1,1])vn_barandal([p[0]+cx*s,Y,p[1]+cz*s],[q[0]+cx*s,Y1,q[1]+cz*s]);
  PISOS.push({x:m[0],z:m[1],w:w/2,d:L/n/2+.02,s:Math.sin(R),c:Math.cos(R),y:(Y+Y1)/2});if(cierra)for(const s of[-1,1])choca(m[0]+cx*s*1.02,m[1]+cz*s*1.02,.14,L/n,R);
  if(pilas&&i%2===0){const g=alt(...p);for(const s of[-1,1])pon(pu_PALO,VN_MA[2],p[0]+cx*s*.8,(Y+g)/2-.4,p[1]+cz*s*.8,0,.2,Math.max(.5,Y-g+.8),.2,0,CORTEZA)}}}
/* puente alto de madera: sube desde la orilla del parque infantil, cruza la laguna y baja por escalones al bosque */
const VN_PER=[[0,.35],[.12,1.2],[.62,5],[.84,5],[1,.3]];
const vn_puente=i=>()=>{const[A,B]=VN_PU,g=k=>{const j=VN_PER.findIndex((q,n)=>n&&k<=q[0]),a=VN_PER[j-1],b=VN_PER[j];return a[1]+(b[1]-a[1])*(k-a[0])/(b[0]-a[0])},y0=alt(...A),Yb=k=>y0+g(k)+(alt(...B)-y0)*k,R=Math.atan2(B[0]-A[0],B[1]-A[1]),L=Math.hypot(B[0]-A[0],B[1]-A[1]),[ka,kb]=[[0,.12],[.12,.37],[.37,.62],[.62,.84],[.84,1]][i],a=vn_mz(A,B,ka),b=vn_mz(A,B,kb);vn_pasarela(a,b,Yb(ka),Yb(kb),2,i===0||i===4);
 if(i<1||i>3)return;const n=Math.round((kb-ka)*L/5.6),cx=Math.cos(R)*.95,cz=-Math.sin(R)*.95;for(let j=0;j<=n;j++){const k=ka+(kb-ka)*j/n,p=vn_mz(A,B,k),Y=Yb(k),G=alt(...p);for(const s of[-1,1])pon(TUBO,j%3===1?'#a8613a':'#5a524a',p[0]+cx*s,(Y+G)/2-.2,p[1]+cz*s,0,.32,Y-G+.6,.32);for(const h of[.45,.8])if(Y-G>2)vn_vara('#7d7468',[p[0]-cx*1.5,G+(Y-G)*h,p[1]-cz*1.5],[p[0]+cx*1.5,G+(Y-G)*h,p[1]+cz*1.5],.18,MADE);
  if(j<n){const k2=ka+(kb-ka)*(j+1)/n,q=vn_mz(A,B,k2),Y2=Yb(k2);for(const s of[-1,1]){const P=(z,u,o)=>{const c=vn_mz(p,q,u);return[c[0]+cx*s,Y+(Y2-Y)*u-o,c[1]+cz*s]};vn_vara(VN_MA[0],P(0,0,1.1),P(0,1,1.1),.14,MADE);vn_vara(VN_MA[0],P(0,0,.12),P(0,1,.12),.14,MADE);for(let e=0;e<4;e++)vn_vara(VN_MA[1],P(0,e/4,e&1?.12:1.1),P(0,(e+1)/4,e&1?1.1:.12),.09,MADE)}}}};
/* muelle y pasarela baja con miradores */
function vn_muelle(){const y=p=>alt(...p),a=vn_PE(746,384),b=VN_MUE[0],c=VN_MUE[1];vn_pasarela(a,b,y(a)+.25,y(b)+.75,2.2);vn_pasarela(b,c,y(b)+.75,y(c)+.9,3.6);const R=Math.atan2(c[0]-b[0],c[1]-b[1]),e=[c[0]+Math.cos(R)*1.8,c[1]-Math.sin(R)*1.8],f=[c[0]-Math.cos(R)*1.8,c[1]+Math.sin(R)*1.8];vn_barandal([e[0],y(c)+.9,e[1]],[f[0],y(c)+.9,f[1]]);choca(c[0],c[1],3.6,.2,R)}
/* locomotora de juegos: azul, roja y verde con ruedas amarillas */
function vn_tren(){const p=vn_PE(716,372),F=pu_F(p[0],p[1],.7);F.p(UNO,'#c8a878',0,.03,0,15,.08,9,0,0,TIER);F.p(TUBO,'#c8402e',0,1.7,0,1.7,3.4,1.7,Math.PI/2,Math.PI/2);for(const a of[-.9,.5])F.p(UNO,'#4f9a3c',a,1.7,0,.5,1.74,1.74);F.p(BOL12,'#2f7fc0',2.3,1.6,0,1.1,.95,.95);F.p(CONO,'#2f7fc0',3.3,.9,0,1.8,1.6,1.8);F.p(UNO,'#7a3a2a',0,.85,0,5.2,.18,1.5);for(const[a,h]of[[1.1,1.2],[.1,.9]])F.p(TUBO,'#e4e6e2',a,2.6+h/2,0,.5,h,.5);
 for(const s of[-1,1]){for(let i=0;i<4;i++){F.p(TUBO,'#e8b21f',-1.4+i*1.05,.5,s*.85,.95,.14,.95,0,Math.PI/2);F.p(TUBO,'#1f3f6a',-1.4+i*1.05,.5,s*.93,.4,.04,.4,0,Math.PI/2)}F.p(TUBO,'#2f7fc0',-3,1.1,s*1,2.1,.12,2.1,0,Math.PI/2);F.p(TUBO,'#e8b21f',-3,1.1,s*1.07,.5,.05,.5,0,Math.PI/2)}for(const a of[-3.7,-2.2])for(const b of[-.75,.75])F.p(UNO,'#c8402e',a,2.2,b,.12,2.8,.12);F.p(UNO,'#e8712a',-2.95,3.7,0,2.3,.14,2.2);F.p(UNO,'#e8b21f',-4.8,.9,0,2.4,.08,.7,0,0);F.p(UNO,'#2f7fc0',4.9,.7,0,.9,.9,.08);F.ch(0,0,6.4,2.2);
 /* columpio, rodadero y torre verde de tirolesa */const c=vn_PE(728,392),G=pu_F(c[0],c[1],.2);for(const a of[-2,2])for(const s of[-1,1])G.p(pu_PALO,'#2f7fc0',a,1.2,s*.55,.1,2.6,.1,0,-s*.42);G.p(UNO,'#2f7fc0',0,2.35,0,4.2,.1,.1);for(const a of[-1,1]){for(const s of[-.22,.22])G.p(UNO,'#3a3f41',a+s,1.4,0,.02,1.9,.02);G.p(UNO,'#e8b21f',a,.45,0,.5,.05,.22)}G.ch(0,0,4.2,.5);
 const d=vn_PE(704,392),H=pu_F(d[0],d[1],2.2);for(const a of[-.6,.6])for(const b of[-.6,.6])H.p(UNO,'#c8402e',a,1.1,b,.1,2.2,.1);H.p(UNO,'#e8b21f',0,1.5,0,1.3,.08,1.3);H.p(UNO,'#e8b21f',0,.85,1.9,.7,.07,3.1,0,.46);H.p(CONO,'#2f7fc0',0,2.6,0,2,.9,2);H.ch(0,.8,1.3,4)}
function vn_torre(){const p=vn_PE(706,352),F=pu_F(p[0],p[1],.3);for(const a of[-1.4,1.4])for(const b of[-1.4,1.4])F.p(UNO,'#2f6b52',a,4,b,.22,8,.22);for(const h of[2.6,5.2,7.6])F.p(UNO,'#3a7a5e',0,h,0,3.2,.14,3.2,0,0,TABL);for(let i=0;i<3;i++)F.p(UNO,'#e0a42a',i&1?1:-1,1.3+i*2.5,0,.7,.1,3.4,0,(i&1?-1:1)*.82);F.p(UNO,'#5f8f7a',0,8.4,0,4,.1,4,0,.08,ZINC);for(const s of[-1,1])for(const h of[8.05-.0]){F.p(UNO,'#2f6b52',0,h,s*1.4,3,.08,.08)}F.ch(0,0,3.1,3.1);const q=vn_PE(742,350);vn_vara('#3a3f41',[p[0],F.y0+7.8,p[1]],[q[0],alt(...q)+3,q[1]],.03);pon(TUBO,'#2f6b52',q[0],alt(...q)+1.7,q[1],0,.22,3.4,.22);choca(q[0],q[1],.3,.3)}
/* casa de teja y ranchos de zinc del claro */
const VN_CLARO=[[711,440,14,9,.5,3,'#c9553d',PU_TEJA],[672,455,16,8,1.1,3,'#b9b2a4',PU_ZINC],[664,473,12,7,1.1,2.8,'#c9b9a6',PU_OXI]];
/* entrada: portico de madera y teja, estacada, caseta azul, setos rojos, aviso */
function vn_entrada(){const F=pu_F(2110,-303,Math.PI/2);/* a>0 = norte... la via queda hacia +b */
 for(let i=0;i<4;i++)su_piso('#8f8b84',vn_y([2134-i*8,-311+i*.8],.055),vn_y([2126-i*8,-310.2+i*.8],.055),vn_y([2126-i*8,-294.6-i*.8],.055),vn_y([2134-i*8,-293.8-i*.8],.055),ASFA);
 for(const a of[-4,4])for(const b of[-1.2,1.2]){F.p(TUBO,'#6a4a30',a,2,b,.3,4,.3);F.ch(a,b,.35,.35)}F.p(UNO,'#5a3d26',0,3.5,1.2,9,.22,.2,0,0,MADE);F.p(UNO,'#5a3d26',0,3.5,-1.2,9,.22,.2,0,0,MADE);for(let i=0;i<6;i++)for(const b of[1.2])F.p(UNO,'#6a4a30',-3.4+i*1.36,3.75,b,.09,.6,.09,0,(i&1?-.7:.7));pu_techo(F,10,3.6,4,1,PU_TEJA,.5,.5);
 /* hojas del porton abiertas */for(const s of[-1,1])for(let i=0;i<8;i++)F.p(UNO,'#4a3a2c',s*3.9,1.05,-1.6-i*.42,.05,2.1,.13,0,0,MADE);
 F.l('PARQUE ECOLÓGICO',5.4,.7,'#d9b84a','#5a2a1a',9.5,3.5,.1);F.l('DE MONTELÍBANO',5.4,.5,'#d9b84a','#5a2a1a',9.5,2.9,.1);for(const a of[7,12]){F.p(pu_PALO,'#6a4a30',a,2,0,.16,4,.16);F.ch(a,0,.2,.2)}
 /* estacada a los dos lados */const es=(A,B)=>{const L=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.round(L/(BAJO?.7:.34)),R=Math.atan2(B[0]-A[0],B[1]-A[1]);for(let i=0;i<n;i++){const p=vn_mz(A,B,(i+.5)/n);pon(UNO,pic2(['#8a7a64','#7b6b56','#94846c']),p[0],alt(...p)+1.05,p[1],R,.04,2.1+r2()*.1,.2,0,MADE)}for(const h of[.5,1.6])vn_vara('#6d5c48',vn_y(A,h),vn_y(B,h),.08);choca((A[0]+B[0])/2,(A[1]+B[1])/2,.2,L,R)};es([2110,-298],[2126,-286]);es([2126,-286],[2128,-278]);es([2110,-316],[2124,-322]);
 /* caseta */const G=pu_F(2117,-316.5,Math.PI/2+.3);G.p(pu_MURO,'#3f7f8f',0,1.3,0,4,2.6,3,0,0,TABL);pu_ventana(G,-.8,1.5,1.5,1.2,1,false);pu_puerta(G,1.1,1.5,'#2f4a58',.9);G.p(UNO,'#8d9698',0,2.85,.3,6.6,.1,5,0,.08,ZINC);for(const a of[-3,3])G.p(pu_PALO,'#6a4a30',a,1.4,2.4,.13,2.8,.13);G.ch(0,0,4,3);
 for(const[x,z,l]of[[2124,-313,5],[2121,-291,3]]){pon(UNO,'#4f7a35',x,alt(x,z)+.45,z,.3,1.1,.9,l,0,PAST);pon(UNO,'#c8482f',x,alt(x,z)+.95,z,.3,1.15,.16,l,0,PAST);choca(x,z,1.1,l,.3)}}
/* chiguiros */
const vn_chiguiros=L=>()=>{for(const[a,b,g]of L){const p=vn_PE(a,b),F=pu_F(p[0],p[1],g,alt(...p)+.03),c=pic2(['#8a5f3c','#7a5234','#946a44']);F.p(BOL12,c,0,.42,0,.27,.27,.5);F.p(BOL12,c,0,.44,-.28,.28,.28,.3);F.p(UNO,c,0,.62,.58,.24,.26,.42);F.p(UNO,'#5a3f2a',0,.58,.8,.2,.2,.06);for(const s of[-1,1]){F.p(UNO,'#6a4a30',s*.09,.79,.44,.05,.08,.05);for(const z of[-.3,.3])F.p(UNO,'#6a4a30',s*.13,.13,z,.09,.28,.1)}F.ch(0,0,.5,1)}};
function vn_miraka(){const p=vn_PE(952,474),F=pu_F(p[0],p[1],-.6);for(const a of[-2.4,2.4])for(const b of[-2.4,2.4])F.p(pu_PALO,'#6a4a30',a,1.3,b,.2,2.6,.2);F.p(UNO,'#a98a62',0,.1,0,6,.2,6,0,0,TABL);pu_techo(F,6,6,2.6,1.5,['#a98654','#b7945f','#97774a'],.6,.6);vn_banca(F.w(0,-1.6),F.r)}
/* letreros del parque */
const vn_letrero=(a,b,r,t,t2)=>()=>{const p=vn_PE(a,b),F=pu_F(p[0],p[1],r);for(const e of[-1,1])F.p(pu_PALO,'#6a4a30',e*1.05,.95,0,.13,1.9,.13);F.p(UNO,'#5f4630',0,1.45,0,2.3,.9,.08,0,0,MADE);F.l(t,2.1,.38,'#5f4630','#f2e6c4',0,1.63,.05);if(t2)F.l(t2,2.1,.3,'#5f4630','#f2e6c4',0,1.24,.05);F.ch(0,0,2.3,.2)};
/* ---- registro ---- */
(()=>{const O=(p,r,f)=>OBRAS2.push([p[0],p[1],r,f]),m=t=>vn_P(t,0);
 for(let t=0;t<VN_FIN-34;t+=36){const a=t,b=Math.min(t+36,VN_FIN-14);O(m(t+18),40,()=>vn_tramo(a,b));O(vn_P(t+17,-9),40,()=>vn_monte(a,b))}
 for(const o of VN_CASAS)O(vn_P(o.t+o.w/2,-14),20,vn_casa(o));
 O(vn_P(329,-6),6,vn_paola);O(vn_P(186,-6),12,vn_bateria);O(vn_P(247,0),12,vn_totem);for(let t=VN_MU[0];t<VN_MU[1]-1;t+=28)O(vn_P(t+14,6),16,(a=>()=>vn_mural(a,a+28))(t));O(vn_P(VN_J-40,12),24,vn_seto);O(vn_P(VN_J+26,-9),8,vn_carpa);O(vn_P(VN_J+202,0),10,vn_valla);O(vn_P(VN_J+222,14),32,vn_he);
 O(vn_P(VN_J+378,0),6,vn_taches(VN_J+378,'#e0a42a'));O(vn_P(VN_SAM-38,0),6,vn_taches(VN_SAM-38,'#eeeae0'));for(const t of[VN_J+345,VN_J+455,VN_J+590])O(vn_P(t,-8.4),2,()=>vn_banca(vn_P(t,-8.4),vn_R(t,-1)));
 O(vn_P(VN_J+331,20),22,vn_desvio);O(vn_P(VN_SAM-20,10),30,vn_samac);for(const[x,z,w,d]of VN_NAV)O([x,z],26,vn_nave(x,z,w,d,.05,4,'#f4f0e6',['#dfe2e0','#cfd3d1'],{zo:'#4f8f6a'}));O(vn_P(VN_T[9]+14,-7),18,vn_gim);O(vn_P(VN_T[10]+18,10),16,vn_rancho);
 for(const q of VN_ROM)O(vn_P(q[0],q[1]),2,vn_rombo(q));
 /* club */
 O(vn_CL(637,210),38,vn_futbol(0));O(vn_CL(637,280),38,vn_futbol(1));O(VN_BEI,38,vn_beis);O(vn_CL(790,370),36,vn_canchas);O(VN_PIS,18,vn_piscina);O(vn_CL(850,350),42,vn_patio);O([1345,730],36,vn_porteria);for(const p of[[1404,788],[1393,768],[1408,815]])O(p,4,vn_quiosco(p));for(let i=0;i<VN_MJ.length-1;i++)O(vn_mz(VN_MJ[i],VN_MJ[i+1],.5),22,vn_mallaclub(i));
 for(const[a,b,w,d,r,h,c,te,o]of VN_CLUB){const p=vn_CL(a,b);O(p,w/2+3,vn_nave(p[0],p[1],w*.8,d,VN_RC+r,h,c,te,o))}for(const[x,z,w,d,r]of VN_BEIGE)O([x,z],15,vn_nave(x,z,w,d,r,3,'#e6d3a8',['#d9c39a','#cdb68c'],{zo:'#b5623c'}));
 {const L=[[905,385],[882,420],[870,460],[800,470],[775,330],[700,330],[690,370],[655,470],[640,520],[880,240],[770,270],[700,250],[560,430],[610,400]];for(const q of L){const p=vn_CL(...q);O(p,14,()=>{for(let i=0;i<3;i++){const a=[p[0]+r2()*16-8,p[1]+r2()*16-8];if(!fi_fuera(a[0],a[1],1))continue;if(i)vn_palo(a,1.2+r2()*.7,null,true,true);else{pu_arbol(a[0],a[1],1.3,false,null,true);choca(a[0],a[1],.7,.7)}}})}}
 /* monte del humedal al otro lado de la Calle 27 */
 for(let i=0;i<VN_CL27.length-1;i++){const a=VN_CL27[i],b=VN_CL27[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/L,(b[0]-a[0])/L],q=(k,l)=>{const p=vn_mz(a,b,k);return[p[0]+n[0]*l,p[1]+n[1]*l]};if(L<15)continue;const s=1;O(q(.5,20*s),26,()=>{for(let j=0;j<(BAJO?6:14);j++)vn_palo(q(r2(),s*(11+r2()*26)),1.2+r2()*.9,null,j<4);vn_malla(q(.04,s*7.4),q(.96,s*7.4),{h:2,z:.2,p:'#2f7a5a',m:'#3f8a66'})})}
 /* parque */
 for(const L of[VN_LA,VN_LB])for(let i=0;i<L.length-1;i++){const A=L[i],B=L[i+1],c=vn_mz(vn_mz(A[0],A[1],.5),vn_mz(B[0],B[1],.5),.5);O(c,42,vn_agua(A,B));for(const s of[0,1]){if(L===VN_LA&&s===1&&i===7||L===VN_LA&&s===1&&i===8)continue;O(vn_mz(A[s],B[s],.5),16,vn_orilla(A[s],B[s]))}}
 O(vn_mz(...VN_LB[4],.5),14,vn_orilla(...VN_LB[4]));O(vn_mz(...VN_LA[17],.5),14,vn_orilla(...VN_LA[17]));O(vn_mz(...VN_LA[0],.5),8,vn_orilla(...VN_LA[0]));
 for(const[P,w]of[[VN_SA,3.6],[VN_SB,3.4],[VN_SC,2.2],[VN_SD,2.2],[VN_SE,2.4]])for(let i=0;i<P.length-1;i++)O(vn_mz(P[i],P[i+1],.5),28,vn_send(P,w,i));
 const X0=1905,X1=2150,Z0=-335,Z1=170,U=34;for(let x=X0-34;x<X1;x+=U)for(let z=Z0;z<Z1;z+=U){const c=[x+U/2,z+U/2];let e=1e9;for(const s of VN_SEN)e=Math.min(e,vn_seg(c,...s));if(e>56||vn_ocupa(c)&&vn_ocupa([c[0]+12,c[1]])&&vn_ocupa([c[0]-12,c[1]]))continue;let dv=1e9;for(let i=0;i<VN_Q.length-1;i++)dv=Math.min(dv,vn_seg(c,VN_Q[i],VN_Q[i+1]));const der=c[0]>vn_ejeX(c[1])-24;if(der)continue;O(c,24,vn_bosque(c[0],c[1],BAJO?6:dv<60?11:17))}
 for(let i=0;i<5;i++)O(vn_mz(...VN_PU,[.06,.25,.5,.73,.92][i]),12,vn_puente(i));O(vn_PE(775,392),16,vn_muelle);O(vn_PE(716,380),16,vn_tren);O(vn_PE(715,352),14,vn_torre);for(const[a,b,w,d,r,h,c,te]of VN_CLARO){const p=vn_PE(a,b);O(p,10,vn_nave(p[0],p[1],w,d,r,h,c,te))}
 O([2116,-303],22,vn_entrada);O(vn_PE(800,335),30,vn_chiguiros([[700,300,1],[704,306,2.2],[694,268,.4]]));O(vn_PE(745,410),20,vn_chiguiros([[752,405,2],[757,412,-1]]));O(vn_PE(952,474),8,vn_miraka);
 O(vn_PE(925,146),3,vn_letrero(925,143,0,'BIENVENIDOS','SENDERO'));O(vn_PE(692,312),3,vn_letrero(680,300,1.4,'PARQUE INFANTIL','PUENTE'));O(vn_PE(697,520),3,vn_letrero(692,520,1.2,'PUENTE','CUIDE LA LAGUNA'))})();
/* x de la via a la altura z (tramo norte) */
function vn_ejeX(z){for(let i=VN_Q.length-1;i>9;i--){const a=VN_Q[i-1],b=VN_Q[i];if(z<=a[1]&&z>=b[1])return a[0]+(b[0]-a[0])*(a[1]-z)/(a[1]-b[1])}return z>200?2150:2290}
/* lotes que el relleno automatico debe respetar */
for(let t=VN_T[4]+30;t<VN_FIN-60;t+=90){const b=Math.min(t+90,VN_FIN-50);RESERVA.push([vn_P(t,-44),vn_P(b,-44),vn_P(b,40),vn_P(t,40)])}
RESERVA.push([[1466,836],[1440,795],[1422,758],[1396,720],[1366,706],[1338,696],[1326,684],[1323,650],[1340,608],[1345,531],[1336,470],[1318,400],[1400,400],[1450,560],[1570,730]],[[1190,870],[1330,690],[1450,800],[1430,850],[1262,1000]],[[1240,850],[1160,680],[1312,640],[1330,700]],[vn_PE(650,120),vn_PE(960,120),vn_PE(1040,470),vn_PE(1040,720),vn_PE(640,840),vn_PE(560,720),vn_PE(640,420)]);
{const b=vn_P(247,-6);RESERVA.push([vn_P(173,-6.2),vn_P(203,-6.2),vn_P(203,-15),vn_P(173,-15)],[vn_P(251,-6.2),vn_P(375,-6.2),vn_P(375,-24),vn_P(251,-30)])}
