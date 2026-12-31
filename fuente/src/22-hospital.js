/* ---- hospital local (encargado M). La Olimpica esta en 24-olimpica.js ----
 HOSP: x,z,r,w,d = sala de urgencias visitable (como EST). puerta = afuera, bajo la marquesina. salida = anden de la Carrera 5, frente al porton.
 Exterior segun Street View de julio 2026: murete blanco con reja verde, portones entre columnas, caseta, jardinera de flores, pabellones blancos bajos y torre de concreto. a local crece hacia el OESTE.
 cama = sitio LIBRE de pie junto a la camilla 2 (para aparecer). camilla = [x,z,giro,alto] encima del colchon (para acostar). techo = mallas que se ocultan al entrar. */
let HOSP=null;
/* lote frente a una calle: centro a D metros del eje, lo mas cerca posible de (x,z) */
function ho_lote(calle,x,z,D){let m=null,e=1e9;for(const s of SEG){if(s.n!==calle)continue;const dx=x-s.a[0],dz=z-s.a[1],t=cl(dx*s.ux+dz*s.uz,0,s.L),d=Math.hypot(dx-s.ux*t,dz-s.uz*t);if(d<e){e=d;m={s,t,l:-s.uz*dx+s.ux*dz>0?1:-1}}}
 const{s,t,l}=m,nx=-s.uz*l,nz=s.ux*l;return{x:s.a[0]+s.ux*t+nx*D,z:s.a[1]+s.uz*t+nz*D,r:Math.atan2(-nx,-nz),z1:D-s.w/2-ANDEN}}
const ho_H=ho_lote('Carrera 5',...LUGAR.hospital,28);
/* aparta los lotes: x0..x1 a lo ancho, z0 fondo, z1 borde del anden */
for(const[p,x0,x1,z0,n]of[[ho_H,-28.3,99,-24,'hospital']]){const s=Math.sin(p.r),c=Math.cos(p.r),w=(a,b)=>[p.x+a*c+b*s,p.z-a*s+b*c];RESERVA.push([w(x0,z0),w(x1,z0),w(x1,p.z1),w(x0,p.z1)]);const q=w((x0+x1)/2,(z0+p.z1)/2);pu_ocupa(q[0],q[1],p.r,x1-x0,p.z1-z0,n).h=0;LUGAR[n]=[p.x,p.z]}
const HO_B='#f6f5ef',HO_V='#58aa7e',HO_A='#3a75b8',HO_R='#cf2128',HO_G='#c9cdd0';
const ho_y=(F,a,b)=>{if(F.pl&&Math.abs(a)<F.pl[0]&&Math.abs(b)<F.pl[1])return 0;const q=F.w(a,b);return alt(q[0],q[1])-F.y0};/* F.pl: medio ancho y medio fondo de una sala de piso parejo */
/* piso que sigue el terreno, a dy de la tierra */
function ho_losa(F,x0,x1,z0,z1,c,ti,dy=.04,paso=5){const n=Math.max(1,Math.ceil((x1-x0)/paso)),m=Math.max(1,Math.ceil((z1-z0)/paso));if(ti===TABL)ANG=((F.r%Math.PI+Math.PI)%Math.PI)/Math.PI*255;const p=(i,j)=>{const a=x0+(x1-x0)*i/n,b=z0+(z1-z0)*j/m,q=F.w(a,b);return[q[0],alt(q[0],q[1])+dy,q[1]]};
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)quad(c,p(i,j+1),p(i+1,j+1),p(i+1,j),p(i,j),ti);ANG=0}
/* prisma de perfil [z,y] (de abajo-atras hacia adelante y arriba), medio ancho h */
function ho_perfil(F,P,h,c,cs={}){for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];F.q(cs[i]||c,[-h,p[1],p[0]],[h,p[1],p[0]],[h,q[1],q[0]],[-h,q[1],q[0]],cs[i]?VIDR:LISO)}
 for(let i=1;i<P.length-1;i++)for(const e of[1,-1]){const v=k=>[e*h,P[k][1],P[k][0]];e>0?F.t(c,v(0),v(i+1),v(i),LISO):F.t(c,v(0),v(i),v(i+1),LISO)}}
/* tapia o reja por tramos que bajan con el terreno. alto: muro lleno; reja: murete con barrotes */
function ho_cerca(F,a0,b0,a1,b1,reja){const L=Math.hypot(a1-a0,b1-b0),n=Math.ceil(L/4),g=Math.atan2(-(b1-b0),a1-a0),l=L/n;for(let i=0;i<n;i++){const t=(i+.5)/n,a=a0+(a1-a0)*t,b=b0+(b1-b0)*t,y=ho_y(F,a,b),u=(k,y1,sx,sy,sz,c,ti=LISO,G=UNO)=>F.p(G,c,a+(a1-a0)/L*k,y+y1,b+(b1-b0)/L*k,sx,sy,sz,g,0,ti),q=F.w(a,b);
  if(reja){u(0,.2,l,.9,.2,HO_B,PANE);u(0,.67,l,.08,.28,HO_V);for(const h of[.95,1.95])u(0,h,l,.05,.04,HO_A);const m=Math.round(l/(BAJO?.4:.2));for(let k=0;k<m;k++)u(-l/2+(k+.5)*l/m,1.42,.035,1.5,.035,HO_A,LISO,pu_TRON);u(-l/2,1,.24,2.5,.28,HO_B,PANE);if(i===n-1)u(l/2,1,.24,2.5,.28,HO_B,PANE)}
  else{u(0,.85,l,2.5,.16,HO_B,PANE);u(0,2.13,l+.02,.08,.26,'#b9b2a4',CONC);u(-l/2,.85,.26,2.6,.26,'#dfe5e2',PANE)}
  choca(q[0],q[1],l,.3,F.r+g)}}
function ho_ambulancia(x,z,r){const F=pu_F(x,z,r,alt(x,z)+.04),B='#f7f7f4',N='#1b1d20';
 F.p(UNO,B,0,1.52,-.95,2.02,1.96,3.5);F.p(UNO,'#e9eae6',0,2.52,-.95,1.9,.08,3.4);ho_perfil(F,[[.8,.5],[2.62,.5],[2.7,1.1],[2.1,1.32],[1.45,2.2],[.8,2.28]],.97,B,{3:'#2f4a58'});
 F.p(UNO,N,0,.46,.02,1.9,.2,5.3);for(const e of[-1,1]){F.p(UNO,HO_V,e*1.015,1.12,-.95,.02,.24,3.5);F.p(UNO,HO_A,e*1.015,.9,-.95,.02,.12,3.5);F.p(UNO,HO_V,e*.975,1.12,1.6,.02,.24,1.6);F.p(UNO,'#2f4a58',e*.972,1.68,1.24,.02,.52,.7,0,0,VIDR);F.p(UNO,'#2f4a58',e*1.015,1.98,.05,.02,.5,.95,0,0,VIDR);F.p(UNO,N,e*1.08,1.5,1.72,.2,.26,.1);F.p(UNO,'#fff3c8',e*.72,.92,2.66,.36,.2,.1);F.p(UNO,'#c9281f',e*.86,1.2,-2.71,.16,.5,.04);
  for(const b of[-1.85,1.75]){F.p(TUBO,N,e*.88,.36,b,.72,.24,.72,Math.PI/2,Math.PI/2);F.p(TUBO,'#c5c9ca',e*.99,.36,b,.4,.05,.4,Math.PI/2,Math.PI/2)}
  F.l('AMBULANCIA',2.3,.32,'#f7f7f4',HO_R,e*1.03,1.5,-1.15,e*Math.PI/2);F.p(UNO,'#2f4a58',e*.48,1.95,-2.71,.6,.55,.03,0,0,VIDR);F.p(UNO,HO_R,e*.45,2.64,.45,.55,.17,.28);F.p(UNO,'#e8501e',e*.85,2.36,-2.68,.2,.14,.1)}
 F.p(UNO,'#8d9296',0,1.5,-2.71,.03,1.8,.03);F.p(UNO,'#23262a',0,.85,2.69,.9,.22,.06);F.p(UNO,'#f3d23a',0,.62,2.68,.45,.16,.04);F.p(UNO,'#dfe2e0',0,2.64,.45,.55,.13,.24);F.p(UNO,'#33373a',0,.42,-2.78,1.9,.14,.2);
 F.ch(0,-.05,2.1,5.5)}
/* sillas metalicas de sala, n puestos en fila mirando hacia (sin g, cos g) */
function ho_banca(F,a,b,n,g,c='#3f77ad'){const s=Math.sin(g),o=Math.cos(g),y=ho_y(F,a,b),e=(u,v,h,sx,sy,sz,k,rx=0)=>F.p(UNO,k,a+u*o+v*s,y+h,b-u*s+v*o,sx,sy,sz,g,rx);for(let i=0;i<n;i++){const u=(i-(n-1)/2)*.58;e(u,0,.45,.5,.05,.46,c);e(u,-.26,.76,.5,.5,.04,c,-.16)}e(0,-.05,.38,n*.58,.06,.08,'#8d9296');for(const u of[-1,1]){e(u*(n*.29-.3),0,.2,.05,.4,.05,'#8d9296');e(u*(n*.29-.3),0,.04,.06,.05,.55,'#8d9296')}F.ch(a,b,Math.abs(o)>.5?n*.58:.6,Math.abs(o)>.5?.6:n*.58)}
/* cortina de tela con pliegues sobre riel, a lo largo de z */
function ho_cortina(F,a,b0,b1,c){const n=BAJO?6:14,l=(b1-b0)/n,y=ho_y(F,a,b0);F.p(UNO,'#b9bfc0',a,y+2.32,(b0+b1)/2,.04,.04,b1-b0);for(let i=0;i<n;i++)F.p(UNO,i%2?c:su_mez(c,'#ffffff',.25),a+(i%2?.05:-.05),y+1.3,b0+(i+.5)*l,.025,1.95,l*1.18,i%2?.42:-.42);for(const b of[b0,b1])F.p(pu_PALO,'#b9bfc0',a,y+1.17,b,.05,2.34,.05);F.ch(a,(b0+b1)/2,.16,b1-b0)}
function ho_camilla(F,a,b,c){const y=ho_y(F,a,b);F.p(UNO,'#aeb5b7',a,y+.52,b,.86,.07,2);F.p(UNO,'#eef2f0',a,y+.64,b+.25,.8,.16,1.45);F.p(UNO,'#eef2f0',a,y+.78,b-.7,.8,.14,.62,0,-.42);F.p(UNO,'#ffffff',a,y+.93,b-.78,.55,.12,.32,0,-.42);F.p(UNO,c,a,y+.735,b+.5,.84,.04,.95);for(const e of[-1,1]){F.p(UNO,'#c5cacb',a+e*.45,y+.86,b+.1,.03,.04,1.1);for(const k of[-.35,.1,.55])F.p(UNO,'#c5cacb',a+e*.45,y+.7,b+k,.025,.32,.025);for(const k of[-.82,.82]){F.p(UNO,'#8d9296',a+e*.36,y+.3,b+k,.05,.44,.05);F.p(TUBO,'#22262a',a+e*.36,y+.08,b+k,.14,.05,.14,Math.PI/2,Math.PI/2)}}F.p(UNO,'#d8dedd',a,y+.8,b-1.02,.86,.55,.05);F.ch(a,b,.9,2.1)}
function ho_atril(F,a,b){const y=ho_y(F,a,b);for(const g of[0,1.57])F.p(UNO,'#9aa1a4',a,y+.06,b,.5,.04,.05,g);F.p(pu_PALO,'#c5cacb',a,y+1,b,.035,1.9,.035);F.p(UNO,'#c5cacb',a,y+1.94,b,.4,.025,.025);F.p(UNO,'#dcecf2',a+.16,y+1.72,b,.15,.28,.06);F.p(UNO,HO_A,a+.16,y+1.74,b+.032,.1,.08,.01);F.p(pu_PALO,'#e9f0f0',a+.16,y+1.2,b,.012,.8,.012)}
function ho_ventilador(F,a,b,g){const y=ho_y(F,a,b),s=Math.sin(g),o=Math.cos(g);F.p(TUBO,'#2b2f33',a,y+.05,b,.46,.06,.46);F.p(pu_PALO,'#8d9296',a,y+.7,b,.05,1.3,.05);F.p(TUBO,'#2b2f33',a,y+1.4,b,.18,.26,.18,g,Math.PI/2);for(let i=0;i<3;i++){const q=i*2.09+.3;F.p(BOL12,'#6fa3c4',a+s*.16+Math.cos(q)*.14*o,y+1.4+Math.sin(q)*.14,b+o*.16-Math.cos(q)*.14*s,.13,.13,.025,g)}for(let i=0;i<14;i++){const q=i*Math.PI/7;F.p(UNO,'#c5cacb',a+s*.2+Math.cos(q)*.29*o,y+1.4+Math.sin(q)*.29,b+o*.2-Math.cos(q)*.29*s,Math.abs(Math.sin(q))*.13+.02,Math.abs(Math.cos(q))*.13+.02,.03,g)}F.ch(a,b,.4,.4)}
function ho_tintos(F,a,b,g){const y=ho_y(F,a,b),s=Math.sin(g),o=Math.cos(g),e=(G,c,u,h,v,sx,sy,sz,rr=0,rx=0,ti)=>F.p(G,c,a+u*o+v*s,y+h,b-u*s+v*o,sx,sy,sz,g+rr,rx,ti);
 e(UNO,'#d8a02c',0,.68,0,1.2,.55,.62);e(UNO,'#7c5434',0,.98,0,1.34,.05,.74,0,0,MADE);e(UNO,'#f7f3e6',0,.7,.32,.95,.32,.02);for(const u of[-1,1]){e(TUBO,'#22262a',u*.5,.28,.36,.54,.05,.54,0,Math.PI/2);e(TUBO,'#c5cacb',u*.5,.28,.39,.12,.05,.12,0,Math.PI/2);e(UNO,'#5a4636',u*.5,.2,-.25,.05,.42,.05)}
 for(const[u,c]of[[-.45,'#c23a33'],[-.2,'#2f5fa8'],[.05,'#3a7f5a']]){e(TUBO,c,u,1.17,-.1,.19,.34,.19);e(TUBO,'#23262a',u,1.38,-.1,.13,.09,.13)}for(let i=0;i<3;i++)e(TUBO,'#f4f1ea',.32+i*.12,1.08+i%2*.03,.1,.08,.16,.08);e(UNO,'#c98d54',.42,1.07,-.15,.36,.14,.26);
 e(pu_PALO,'#d8d4c8',-.62,1.35,-.3,.04,2,.04);const X=a-.62*o-.3*s,Z=b+.62*s-.3*o,R=1.15,q=i=>[X+Math.sin(i*Math.PI/4)*R,y+2.08,Z+Math.cos(i*Math.PI/4)*R];for(let i=0;i<8;i++){const c=i%2?'#f4f1ea':HO_R;F.t(c,q(i),q(i+1),[X,y+2.48,Z],LISO);F.t('#a89a88',q(i+1),q(i),[X,y+2.46,Z],LISO)}
 F.l('TINTOS',.9,.28,'#f7f3e6',HO_R,a+s*.335,y+.7,b+o*.335,g);F.ch(a,b,1.3,.8)}
const ho_ac=(F,a,y,b)=>{F.p(UNO,'#e4e6e2',a,y,b+.2,.85,.58,.36);F.p(TUBO,'#4a5054',a-.12,y,b+.375,.46,.03,.46,0,Math.PI/2);F.p(UNO,'#8d9296',a,y-.33,b+.15,.7,.05,.4)};

/* nivel del piso de urgencias: por encima del punto mas alto del terreno */
function ho_piso(w,d){const q=pu_F(ho_H.x,ho_H.z,ho_H.r,0);let m=-9;for(let a=-w/2;a<=w/2;a+=2)for(let b=-d/2;b<=d/2;b+=2)m=Math.max(m,alt(...q.w(a,b)));return m+.06}
function ho_hospital(){const p=ho_H,w=22,d=14,F=pu_F(p.x,p.z,p.r,ho_piso(w,d)),h=3.5,z=d/2,g=(a,b)=>F.w(a,b),A=(a,b,r)=>[...g(a,b),p.r+r],b_=(c,a,y,b,sx,sy,sz,ti=LISO,rr=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,rr,rx,ti);F.pl=[w/2+.4,z+.4];
 /* pisos */
 for(let i=0;i<w;i+=2)for(let j=0;j<d;j+=2)F.q((i+j)&2?'#d3dcd8':'#e6e9e4',[-w/2+i,0,-z+j+2],[-w/2+i+2,0,-z+j+2],[-w/2+i+2,0,-z+j],[-w/2+i,0,-z+j],TABL);{const y=ho_y(F,0,z+1.8)+.04;F.q('#b9b2a4',[-2.2,y,z+1.8],[2.2,y,z+1.8],[2.2,.005,z-.05],[-2.2,.005,z-.05],CONC)}
 /* urgencias: muros con zocalo verde y linea azul por dentro y por fuera */
 const muro=(a,b,sx,sz,al=h)=>{const ia=sx<1?-Math.sign(a)*.04:0,ib=sz<.2?0:-Math.sign(b)*.04;/* zocalo y linea solo por dentro */b_(HO_B,a,al/2-.4,b,sx,al+.8,sz,CONC);b_(HO_V,a+ia,.45,b+ib,sx,.9,sz<.2?sz+.03:sz);b_(HO_A,a+ia*1.2,.96,b+ib*1.2,sx,.12,sz<.2?sz+.036:sz);F.ch(a,b,sx,sz)},pu=3.4,l=w/2-pu/2;
 for(const e of[-1,1]){muro(e*(pu/2+l/2),z-.13,l,.26);muro(e*(w/2-.13),0,.26,d-.52);pu_ventana(F,e*7,1.95,z,3.4,1.35,false,'#dfe2e0');F.p(UNO,PU_VID,e*7,1.95,z-.275,3.4,1.35,.03,0,0,VIDR);b_('#dfe2e0',e*7,1.95,z-.3,.07,1.35,.03);b_('#c5cacb',e*1.72,1.3,z-.13,.1,2.6,.34);
  /* puerta corrediza abierta */b_('#c5cacb',e*2.3,1.25,z+.05,1.15,2.4,.05);F.p(UNO,PU_VID,e*2.3,1.3,z+.08,.95,2.1,.03,0,0,VIDR);b_(HO_R,e*2.3,1.35,z+.1,.95,.08,.02)}
 muro(0,-z+.13,w,.26);b_(HO_B,0,3.05,z-.13,pu,.9,.26,CONC);
 for(const e of[-1,1])muro(e*(1.7+(w/2-1.95)/2),0,w/2-1.95,.16,2.9);b_('#dfe2e0',0,2.75,0,3.5,.3,.2);
 /* recepcion */
 b_('#e9ecea',6,.55,3,3.8,1.15,.6);b_(HO_A,6,.75,3.31,3.8,.16,.03);b_('#8a5a3a',6,1.14,3.02,4,.07,.8,MADE);b_('#e9ecea',4.35,.55,2,.6,1.1,1.6);F.ch(6,3,4,.8);F.ch(4.35,2,.6,1.6);b_('#23282b',6.4,1.42,2.9,.55,.36,.05);b_('#23282b',6.4,1.2,2.9,.12,.14,.12);b_('#f7f7f2',5.3,1.19,3.05,.3,.03,.22);F.p(TUBO,'#c23a33',5,1.24,2.85,.09,.14,.09);pu_silla(F,6,1.5,0,'#2f5fa8',0);b_('#a9b0b2',9.9,.75,.45,1.5,1.5,.5);for(const y of[.35,.8,1.25])b_('#7d8488',9.9,y,.71,1.4,.03,.02);
 F.l('RECEPCIÓN',2.6,.42,HO_A,'#ffffff',6,2.35,.1);
 /* sala de espera mirando a la cartelera */
 ho_banca(F,-6.6,2.5,8,Math.PI);ho_banca(F,-6.6,4.5,8,Math.PI);
 b_('#b98a52',-7.6,1.95,.12,2.6,1.25,.05);for(let i=0;i<8;i++)b_(['#f4f0df','#dfeef2','#f7e6b0','#f4f0df','#e8c9c4'][i%5],-8.6+(i%4)*.66,2.26-(i>>2)*.6,.155,.48+(i%3)*.04,.46,.015,LISO,0,0);
 F.l('SALA DE ESPERA',2.6,.36,HO_V,'#ffffff',-7.6,2.72,.1);[['#c8282c','I'],['#e8722a','II'],['#f0c52e','III'],['#3f9a55','IV'],['#2f66ad','V']].forEach(([c,t],i)=>b_(c,-4.3,2.45-i*.22,.11,1.5,.2,.03));b_('#1b1d20',-2.6,2.2,.12,1,.6,.06);b_('#2f4a58',-2.6,2.2,.155,.92,.52,.02,VIDR);
 ho_ventilador(F,-10.2,1,2.4);F.p(TUBO,'#dfe6e8',10.3,.5,5.8,.36,1,.36);F.p(TUBO,'#9cc7dd',10.3,1.2,5.8,.3,.42,.3);F.ch(10.3,5.8,.4,.4);b_('#3a4145',2.3,.35,6.45,.34,.7,.3);
 /* tres camillas con cortina */
 [-8.6,-4.6,-.6].forEach((a,i)=>{ho_camilla(F,a,-5.6,['#8fc4b0','#8fb4d8','#8fc4b0'][i]);ho_atril(F,a-.85,-6.1);b_('#e4e6e2',a+1,.42,-6.4,.45,.84,.42);F.p(TUBO,'#dcecf2',a+1,.95,-6.35,.09,.2,.09);b_('#c5cacb',a,1.75,-z+.29,1.7,.14,.05);b_('#1d3b33',a+.55,1.95,-z+.33,.44,.32,.1);b_('#6fe0a0',a+.55,1.97,-z+.385,.34,.03,.01);F.ch(a+1,-6.4,.45,.42)});for(const a of[-6.6,-2.6,1.4])ho_cortina(F,a,-6.7,-4.1,a<-3?'#6fb3a0':'#7fb0cf');
 /* estacion de enfermeria y droguero */
 b_('#e9ecea',5.6,.5,-3,2.6,1,.7);b_('#c9cdd0',5.6,1.03,-3,2.7,.06,.8);F.ch(5.6,-3,2.7,.8);b_('#23282b',5.2,1.27,-3.05,.5,.34,.05,LISO,Math.PI);b_('#f7f7f2',6.2,1.08,-3,.25,.04,.34);for(let i=0;i<2;i++){const a=4.4+i*2;b_('#dfe2e0',a,1.05,-6.5,1.8,2.1,.5);F.p(UNO,PU_VID,a,1.4,-6.24,1.6,1.2,.02,0,0,VIDR);for(const y of[1.05,1.45,1.85])b_('#f4f4ef',a,y,-6.22,1.6,.03,.02)}F.ch(5.4,-6.5,3.8,.5);b_('#e9ecea',9.6,.45,-6.45,1.9,.9,.6);b_('#aeb5b7',9.6,.92,-6.45,1.9,.05,.62);F.p(pu_PALO,'#c5cacb',9.6,1.08,-6.6,.04,.3,.04);F.ch(9.6,-6.45,1.9,.6);
 /* silla de ruedas */{const a=9.4,b=-1.6;b_('#23262a',a,.5,b,.48,.06,.46);b_('#23262a',a,.8,b-.24,.48,.55,.04);for(const e of[-1,1]){F.p(TUBO,'#3a4145',a+e*.3,.31,b-.08,.6,.04,.6,Math.PI/2,Math.PI/2);F.p(TUBO,'#aeb5b7',a+e*.3,.31,b-.08,.46,.05,.46,Math.PI/2,Math.PI/2);F.p(TUBO,'#23262a',a+e*.24,.1,b+.42,.18,.04,.18,Math.PI/2,Math.PI/2);b_('#aeb5b7',a+e*.26,.72,b+.02,.05,.04,.4)}F.ch(a,b,.7,.9)}
 /* techo y fachada blanca: malla aparte */
 const q=[[box(w+.3,.22,d+.3),'#dcdfd9',0,h+.11,0],[box(w+.4,1.25,.3),'#f4f3ec',0,h+.55,z+.05],[box(w+.5,.1,.44),'#d3d5ce',0,h+1.2,z+.05],[box(w+.3,.6,.18),HO_B,0,h+.45,-z],[box(1.3,.9,.9),'#c5cacb',-6,h+.7,-2],[box(1.3,.9,.9),'#c5cacb',4,h+.7,-3],[cyl(.75,.75,1.4,12),'#2b2f33',7.5,h+.95,-4]];
 for(const e of[-1,1]){q.push([box(.18,.6,d),HO_B,e*(w/2+.05),h+.45,0]);for(const b of[-3.5,3.5])q.push([box(1.4,.05,.3),'#ffffff',e*5.5,h-.03,b])}
 q.push(...pu_placas(w-.4,d-.4,h-.012,0,0,2));const t=malla(q);t.position.set(p.x,F.y0,p.z);t.rotation.y=p.r;t.add(pu_focos([-3.5,3.5].flatMap(b=>[-9,-3,3,9].map(a=>[a,h-.03,b,1.5,.32]))));S.add(t);const techo=[t];
 /* marquesina de ambulancias, rampa con pasamanos */
 b_('#f1f1ec',0,3.5,z+2.7,11.4,.4,5.2,CONC);b_('#ffffff',0,3.5,z+5.34,11.5,.84,.1);b_(HO_V,0,3.98,z+5.32,11.54,.12,.16);b_(HO_A,0,3.05,z+5.32,11.54,.1,.16);for(const e of[-1,1])for(const b of[z+1.4,z+5]){F.p(TUBO,HO_B,e*5.2,1.5,b,.32,3.7,.32);F.p(TUBO,'#f0c52e',e*5.2,.5,b,.35,.9,.35);F.ch(e*5.2,b,.36,.36)}for(const e of[-2.5,2.5])b_('#fdfbf0',e,3.29,z+2.7,1.4,.03,.3);
 F.l('URGENCIAS',5.8,.72,'#ffffff',HO_R,0,3.51,z+5.41);
for(const e of[-1,1]){b_('#c9c2b4',e*2.3,.02,z+1.3,.16,.4,2.2,CONC);for(const b of[.3,1.3,2.3])F.p(pu_PALO,HO_G,e*2.3,.6,z+b,.05,.9,.05);for(const y of[.65,1.02])b_(HO_G,e*2.3,y,z+1.3,.05,.05,2.1);F.ch(e*2.3,z+1.3,.18,2.2)}
 {/* la de adorno, a la derecha; la de turno (75-ambulancia.js) va en el otro carril */const s=g(3.65,z+3.5);ho_ambulancia(s[0],s[1],p.r)}
 for(let i=0;i<4;i++)pu_silla(F,6.2+i*.8,z+.75,(r2()-.5)*.3,PU_PL[(i*2)%5],0);
 PISOS.push({x:p.x,z:p.z,w:w/2,d:d/2,s:Math.sin(p.r),c:Math.cos(p.r),y:F.y0});
 HOSP={x:p.x,z:p.z,r:p.r,w,d,puerta:g(0,z+1.4),cama:A(-3.55,-4.7,0),camilla:[...A(-4.6,-5.4,0),.78],salida:g(-3,p.z1+.9),techo,agentes:[A(-5.65,-4.6,Math.PI/2,0),A(6,2.1,0),A(5.6,-4.1,0)].map((q,i)=>[...q,['doctor','enfermera','enfermera'][i]])}}

/* ---- exterior del hospital (b = 21.5 es el borde del anden) ---- */
const HO_RE='#2f7a48',HO_BL='#f4f3ec',HO_LA='#a9573c',ho_zr=ho_H.z1-2.3;
/* murete blanco con reja verde entre columnitas, por tramos que siguen el terreno */
function ho_murete(F,a0,a1,b,h=.95,H=2.15){const L=a1-a0,n=Math.max(1,Math.round(L/3.7)),l=L/n;for(let i=0;i<=n;i++){const a=a0+i*l,y=ho_y(F,a,b);F.p(UNO,HO_BL,a,y+H/2-.1,b,.3,H+.25,.34,0,0,PANE);F.p(UNO,'#ffffff',a,y+H+.06,b,.38,.08,.42,0,0,CONC);if(i===n)break;const m=a+l/2,k=ho_y(F,m,b),x0=a+.15,x1=a+l-.15;F.p(UNO,HO_BL,m,k+h/2-.15,b,l,h+.3,.2,0,0,PANE);F.p(UNO,'#ffffff',m,k+h+.02,b,l-.3,.06,.27,0,0,CONC);
  for(const y1 of[h+.12,(h+H)/2,H-.06])cr_b(F,x0,k+y1,x1,k+y1,b,.045,HO_RE,true);const c=Math.round((x1-x0)/(BAJO?.34:.19));for(let j=1;j<c;j++){const x=x0+(x1-x0)*j/c;cr_b(F,x,k+h+.06,x,k+H,b,.022,HO_RE,true)}
  const q=F.w(m,b);choca(q[0],q[1],l,.3,F.r)}}
/* hoja de porton de barrotes: de (a,b) hacia (a+ux*L, b+uz*L) */
function ho_hoja(F,a,b,g,L,H=2,cho=true){const G=cr_sub(F,a,b,g),y=ho_y(F,a,b);for(const k of[.12,H*.5,H])G.p(UNO,HO_RE,L/2,y+k,0,L,.07,.05);const n=Math.round(L/.18);for(let i=0;i<=n;i++)G.p(UNO,HO_RE,i*L/n,y+H/2+.05,0,i%n?.022:.07,H,i%n?.022:.07);if(cho)G.ch(L/2,0,L,.16)}
/* columna blanca rayada del porton */
function ho_colu(F,a,b,H=2.9){const y=ho_y(F,a,b);F.p(UNO,HO_BL,a,y+H/2-.15,b,.7,H+.3,.7,0,0,PANE);for(let i=0;i<9;i++)F.p(UNO,'#d9d9d2',a,y+.35+i*.29,b,.74,.035,.74);F.p(UNO,'#ffffff',a,y+H+.03,b,.84,.1,.84,0,0,CONC);F.ch(a,b,.7,.7)}
/* jardinera de flores rojas y amarillas con filo de concreto verde */
function ho_jardinera(F,a0,a1,b0,b1){const n=Math.max(1,Math.round((a1-a0)/4)),m=(b0+b1)/2,l=(a1-a0)/n;for(let i=0;i<n;i++){const a=a0+(i+.5)*l,y=ho_y(F,a,m);F.p(UNO,'#7a5a42',a,y+.05,m,l,.2,b1-b0,0,0,TIER);F.p(UNO,'#cfcbbf',a,y+.09,b1,l,.3,.12,0,0,CONC);for(let j=0;j<(BAJO?2:5);j++){const x=a+((j+.5)/(BAJO?2:5)-.5)*l;F.ma(x,y+.38,m+(r2()-.5)*.3,.5,pic2(['#4f7238','#5b7d3c','#6b8a3a']),4);if(!BAJO)for(let k=0;k<4;k++)F.p(BOL12,pic2(['#d23a30','#d23a30','#e8b13a','#e0672e']),x+(r2()-.5)*.8,y+.62+r2()*.18,m+(r2()-.2)*.6,.075,.05,.075)}}for(const e of[a0,a1])F.p(UNO,'#cfcbbf',e,ho_y(F,e,m)+.09,m,.12,.3,b1-b0,0,0,CONC);F.ch((a0+a1)/2,m,a1-a0,b1-b0)}
/* carro parqueado, liviano. c color; alto: camioneta */
function ho_carro(F,a,b,g,c,alto=0){const y=ho_y(F,a,b)+.05,G=cr_sub(F,a,b,g),e=(q,x,h,z,sx,sy,sz,ti=LISO,rx=0)=>G.p(UNO,q,x,y+h,z,sx,sy,sz,0,rx,ti),H=alto?.12:0,V='#2b3c46';e(c,0,.62+H,0,1.72,.52,4.2);e(cr_osc(c,.12),0,.4+H,0,1.76,.2,4.26);e(c,0,.84+H,1.45,1.6,.1,1.2,LISO,.06);
 const z0=alto?-2.02:-1.55,z1=.95,p=[[z0,.86+H],[z1,.86+H],[z1-.62,1.42+H*1.8],[z0+(alto?.12:.5),1.42+H*1.8]];for(const s of[1,-1]){const v=q=>[s*.8,y+q[1],q[0]],w=q=>[s*.68,y+q[1],q[0]],A=v(p[0]),B=v(p[1]),D=w(p[2]),E=w(p[3]);s>0?G.q(V,B,A,E,D,VIDR):G.q(V,A,B,D,E,VIDR);G.p(UNO,c,s*.74,y+1.12+H,-.35,.07,.6+H,.09)}
 const f=(P,Q,k)=>G.q(k,[-.8,y+P[1],P[0]],[.8,y+P[1],P[0]],[.68,y+Q[1],Q[0]],[-.68,y+Q[1],Q[0]],k===V?VIDR:LISO);f(p[1],p[2],V);G.q(V,[.8,y+p[0][1],p[0][0]],[-.8,y+p[0][1],p[0][0]],[-.68,y+p[3][1],p[3][0]],[.68,y+p[3][1],p[3][0]],VIDR);G.q(c,[-.68,y+p[2][1],p[2][0]],[.68,y+p[2][1],p[2][0]],[.68,y+p[3][1],p[3][0]],[-.68,y+p[3][1],p[3][0]],LISO);
 for(const s of[-1,1]){for(const z of[-1.3,1.35]){G.p(TUBO,'#1b1d20',s*.78,y+.32,z,.64,.2,.64,Math.PI/2,Math.PI/2);G.p(TUBO,'#b9bdbf',s*.86,y+.32,z,.36,.05,.36,Math.PI/2,Math.PI/2)}e('#f4efda',s*.62,.68+H,2.1,.34,.16,.06);e('#b5281f',s*.66,.72+H,-2.1,.3,.16,.05)}e('#22262a',0,.5+H,2.12,1,.14,.05);G.ch(0,0,1.8,4.3)}
/* poste de concreto con farola y transformador */
function ho_poste(F,a,b,H=9,tr=0){const y=ho_y(F,a,b);F.p(TRONCO,'#a9a59a',a,y+H/2,b,.3,H,.3,0,0,CONC);F.p(UNO,'#7a766c',a,y+H-.5,b,1.7,.1,.1);for(const k of[-.75,0,.75])F.p(TUBO,'#5a3a2c',a+k,y+H-.38,b,.08,.16,.08);if(tr)F.p(TUBO,'#9aa0a2',a+.35,y+H-1.8,b,.6,.95,.6);F.p(pu_PALO,'#8d9296',a,y+H-1.6,b+.7,.06,1.5,.06,0,1.2);NOL=255;F.p(UNO,'#c9ccca',a,y+H-1.32,b+1.4,.24,.1,.5);NOL=0;no_focoF(F,a,y+H-1.35,b+1.4,NCH.LED,15,1,2);F.ch(a,b,.34,.34)}
const ho_ext=()=>pu_F(ho_H.x,ho_H.z,ho_H.r,alt(ho_H.x,ho_H.z));
const ho_p=(F,c,a,y,b,sx,sy,sz,ti=LISO,g=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,g,rx,ti);
/* reja, porton de urgencias, caseta, jardin y parqueadero: mitad oriental */
function ho_frenteE(){const F=ho_ext(),zr=ho_zr,z1=ho_H.z1;
 ho_losa(F,-28,42,7.2,zr,'#a7a39a',CONC,.045);ho_losa(F,-28,-6,zr,z1,'#bdb6a8',CONC,.05);ho_losa(F,-6,9,zr,z1+.02,'#a7675a',TABL,.055,3);
 ho_murete(F,-28.1,-5.9,zr);ho_murete(F,9.4,41.5,zr);ho_colu(F,-5.7,zr+.1);ho_colu(F,9.1,zr+.1);
 /* caseta con techo y ventanilla; a los lados, los dos portones verdes abiertos */
 {const a=2.6,y=ho_y(F,a,zr-1.2);ho_p(F,HO_BL,a,y+1.2,zr-1.4,3.6,2.8,2.6,PANE);ho_p(F,'#b98a72',a,y+.45,zr-.06,3.62,1,.06,LADR);pu_panel(F,'#22303a',a-.4,y+1.65,zr-.08,1.7,.85,VIDR);pu_marco(F,a-.4,y+1.65,zr-.09,1.7,.85,.07,.05,'#dfe2e0',LISO);ho_p(F,HO_BL,a-1.4,y+2.85,zr-.6,8.6,.3,4.4,CONC);ho_p(F,'#dedfd8',a-1.4,y+2.68,zr-.6,8.4,.06,4.2);for(const k of[-4.2,-.4])F.p(TUBO,HO_BL,k,y+1.35,zr+1.3,.24,2.8,.24,0,0,PANE),F.ch(k,zr+1.3,.26,.26);F.ch(a,zr-1.4,3.6,2.6);F.l('HOSPITAL',1.5,.24,HO_BL,'#2b2f33',a-3.6,y+2.86,zr+1.62)}
 ho_hoja(F,-5.35,zr,Math.PI/2-.12,4.2);ho_hoja(F,4.5,zr+.02,0,2.1);ho_hoja(F,8.75,zr,Math.PI/2+.14,2.2);
 for(const[a0,a1]of[[-13.5,-6],[9.2,11]])for(let i=0;i<3;i++)ho_p(F,'#3f8f58',a0+(a1-a0)*(i+.5)/3,ho_y(F,a0+(a1-a0)*(i+.5)/3,z1)+.1,z1-.06,(a1-a0)/3,.24,.14,CONC);
 ho_jardinera(F,11,41,zr+.35,z1-.1);
 /* materas de concreto y caneca verde sobre el anden ancho */
 for(let i=0;i<4;i++){const a=-23.5+i*3.4,b=z1-1.1,y=ho_y(F,a,b);ho_p(F,'#d5d2c8',a,y+.27,b,1.5,.5,.55,CONC);ho_p(F,'#5a4632',a,y+.5,b,1.34,.08,.4,TIER);for(let j=0;j<3;j++)F.pa(a-.4+j*.4,y+.5,b,.3+r2()*.25);F.ch(a,b,1.5,.6)}
 {const a=-26.6,b=z1-1.2,y=ho_y(F,a,b);ho_p(F,'#1f6b3e',a,y+.62,b,2,1.1,1.3);ho_p(F,'#185730',a,y+1.2,b,2.1,.1,1.4,LISO,0,.05);for(const e of[-.8,.8])F.p(TUBO,'#22262a',a+e,y+.1,b,.2,.12,.2,Math.PI/2,Math.PI/2);F.ch(a,b,2,1.3)}
 /* palma real y mangos detras del muro */
 for(const[a,b,k]of[[-19.5,zr-2.6,9.5]]){const s=F.w(a,b);su_coco(s[0],s[1],k);su_cocoS(s[0],s[1],k);choca(s[0],s[1],.4,.4);SOMBRAS.push([s[0],s[1],2.6])}
 for(const[a,b,k,g]of[[-16,zr-2.4,1.15,1],[-12.6,zr-3.2,1,0],[14.5,zr-3,1.05,0],[-25,zr-2.4,.55,0]]){const s=F.w(a,b);pu_arbol(s[0],s[1],k,false,['#4a6b36','#567638','#41602f'],!!g);choca(s[0],s[1],.5,.5)}
 {const s=F.w(-25.5,zr-3.6);su_platano(s[0],s[1],2.4)}
 for(let i=0;i<=5;i++)ho_losa(F,17+i*2.8,17.1+i*2.8,9.4,14.2,'#f0ebdc',RAYA,.06);ho_carro(F,18.4,11.8,0,'#e9eae6',1);ho_carro(F,21.2,11.8,Math.PI,'#8d9396');ho_carro(F,26.8,11.8,0,'#f2f2ee',1);ho_carro(F,-22.6,10,.1,'#b9bdbf');ho_carro(F,-17.4,10,.02,'#f2f2ee',1);
 ho_poste(F,12.5,z1-.5,9,1);ho_tintos(F,-9.6,z1-1,0)}
/* mitad occidental: porton de consulta externa, jardinera, puerta verde y porton de servicio */
function ho_frenteO(){const F=ho_ext(),zr=ho_zr,z1=ho_H.z1;ho_losa(F,42,98.8,7.2,zr,'#a7a39a',CONC,.045);ho_losa(F,41.5,54.5,zr,z1+.02,'#a7a39a',CONC,.05);
 ho_colu(F,42,zr+.1);ho_colu(F,54,zr+.1);{const a=46.2,y=ho_y(F,a,zr-1);ho_p(F,HO_BL,a,y+1.25,zr-1.1,3.4,2.9,2.4,PANE);pu_panel(F,'#3a1f22',a,y+1.5,zr+.12,2.2,1.05,VIDR);pu_marco(F,a,y+1.5,zr+.11,2.2,1.05,.08,.05,'#f7f7f2',LISO);ho_p(F,'#ffffff',a+.3,y+2.8,zr-.9,5,.24,3.2,CONC);F.p(TUBO,'#8d9296',a,y+2.35,zr+.14,.22,.06,.22,0,Math.PI/2);F.ch(a,zr-1.1,3.4,2.4)}
 ho_hoja(F,42.4,zr,Math.PI/2-.1,1.5);ho_hoja(F,48.3,zr+.05,0,2.4);ho_hoja(F,53.6,zr,Math.PI/2+.12,2.9);{const y=ho_y(F,49.5,zr);F.l('ENTRADA',1,.26,'#f4f4ef','#2b2f33',49.5,y+1.45,zr+.12)}
 ho_murete(F,54.4,89.5,zr);ho_jardinera(F,56,89,zr+.35,z1-.1);
 {const a=91.6,y=ho_y(F,a,zr);ho_p(F,HO_BL,a,y+1.35,zr-1,4,3,2.4,PANE);ho_p(F,'#ffffff',a,y+2.9,zr-1,4.3,.16,2.7,CONC);ho_p(F,HO_RE,a+.9,y+1.05,zr+.22,1,2.1,.06,MADE);F.ch(a,zr-1,4,2.4)}ho_colu(F,98.5,zr+.1,2.5);ho_hoja(F,93.7,zr,0,2.35);ho_hoja(F,96.05,zr,.0,2.35);
 for(let i=0;i<=8;i++)ho_losa(F,57+i*2.8,57.1+i*2.8,9.4,14.2,'#f0ebdc',RAYA,.06);[[58.4,'#e9eae6',1],[64,'#5a6066',0],[66.8,'#f2f2ee',0],[75.2,'#a3282a',0]].forEach(([a,c,k],i)=>ho_carro(F,a,11.8,i%2*Math.PI,c,k));
 for(const[a,b,k]of[[80,zr-2.6,1.2],[88.5,zr-4,1.35],[72,zr-2.2,.7]]){const s=F.w(a,b);pu_arbol(s[0],s[1],k,false,null,k>1.3);choca(s[0],s[1],.5,.5)}
 for(let i=0;i<5;i++){const a=60+i*3.1,b=8.4,y=ho_y(F,a,b);F.ma(a,y+.4,b,.55,pic2(['#c9b23a','#5b7d3c','#7a8f3a']),4)}ho_poste(F,55.2,z1-.45);ho_poste(F,85,z1-.45,9,1)}
/* pabellones: bajos, blancos, con cinta de concreto; torre de concreto y pabellon de ladrillo con el nombre */
function ho_pab(){const F=ho_ext(),B=(a0,a1,b0,b1,h,c,ti)=>{const a=(a0+a1)/2,b=(b0+b1)/2;F.p(pu_MURO,c,a,h/2-.35,b,a1-a0,h+.7,b1-b0,0,0,ti);F.ch(a,b,a1-a0,b1-b0)},T=(a0,a1,b0,b1,y,k=.5,s=.9)=>{const a=(a0+a1)/2,b=(b0+b1)/2;F.p(pu_TAPA,'#d9dad3',a,y+.1,b,a1-a0+k*2,.2,b1-b0+k*2,0,0,CONC);ho_p(F,HO_BL,a,y+s/2,b1+k,a1-a0+k*2,s,.2,PANE);ho_p(F,'#c9cac3',a,y+s+.04,b1+k,a1-a0+k*2+.1,.08,.32,CONC);for(const e of[-1,1])ho_p(F,HO_BL,a+e*((a1-a0)/2+k),y+s/2,b,.2,s,b1-b0+k*2,PANE);ho_p(F,HO_BL,a,y+s/2,b0-k,a1-a0+k*2,s,.2,PANE)};
 /* ala oriental */
 B(-27.6,-11.3,-20,6,3.6,HO_BL,PANE);T(-27.6,-11.3,-20,6,3.6);for(let i=0;i<4;i++)pu_ventana(F,-25.4+i*3.9,2,6,2.4,1.1,false,'#dfe2e0');ho_ac(F,-19.5,2.9,6);ho_ac(F,-15.6,2.9,6);
 /* detras de urgencias, sin puerta */
 B(-11,40,-22,-7.6,3.7,HO_BL,PANE);T(-11,40,-22,-7.6,3.7,.3);
 /* hacia la torre: corredor de ladrillo y columnas */
 B(11.4,20.5,-7.4,5,3.5,HO_LA,LADR);T(11.4,20.5,-7.4,5,3.5,1.2);for(const a of[13.6,17.8])pu_ventana(F,a,1.9,5,2.6,1.5,false,'#e9ecea');for(const a of[11.9,16,20])F.p(TUBO,HO_BL,a,1.75,6,.3,3.7,.3,0,0,PANE),F.ch(a,6,.32,.32);
 /* torre: marco de concreto hundido con vidrio alto y losa que vuela */
 {const a=25.4,C='#a3a096';B(20.8,30,-7.4,3.4,3.6,HO_BL,PANE);for(const e of[-1,1])ho_p(F,C,a+e*4.4,3.7,1,.5,7.8,8.4,CONC);ho_p(F,C,a,7.35,1,9.3,.5,8.4,CONC);ho_p(F,C,a,3.9,-3,8.6,7,.4,CONC);pu_panel(F,'#22303a',a,5.9,-2.75,7.8,1.7,VIDR);for(let i=0;i<=5;i++)ho_p(F,'#d5d8d6',a-3.9+i*1.56,5.9,-2.7,.08,1.7,.08);ho_p(F,'#8f8c83',a,4.6,1,8.4,.3,8,CONC);ho_p(F,C,a+1,3.5,6.4,13,.3,5,CONC);for(const k of[19.8,25.4,32])F.p(TUBO,HO_BL,k,1.6,8.2,.32,3.6,.32,0,0,PANE),F.ch(k,8.2,.34,.34);pu_panel(F,'#2f4a58',a,1.45,3.42,6.6,2.7,VIDR);for(let i=0;i<=4;i++)ho_p(F,'#dfe2e0',a-3.3+i*1.65,1.45,3.47,.08,2.7,.08);for(const e of[-3.4,3.4])F.p(pu_PALO,'#8d9296',a+e,9,-1,.05,3,.05)}
 /* pabellon de consulta: ladrillo, ventanas corridas y cinta blanca larga */
 B(31,91,-20,4.6,3.4,HO_LA,LADR);T(31,91,-20,4.6,3.3,1.5,1.35);
 for(let i=0;i<13;i++){const a=34.4+i*4.4;if(i===4||i===10){pu_panel(F,'#2f4a58',a,1.3,4.63,2.6,2.6,VIDR);pu_marco(F,a,1.3,4.62,2.6,2.6,.1,.08,'#e9ecea',LISO,false);ho_p(F,'#e9ecea',a,1.3,4.68,.08,2.6,.06)}else{pu_panel(F,PU_VID,a,2,4.63,3,1.4,VIDR);pu_marco(F,a,2,4.62,3,1.4,.09,.08,'#f1f1ec',PANE);ho_p(F,'#e9ecea',a,2,4.67,.06,1.4,.05)}F.p(TUBO,HO_BL,a+2.2,1.6,5.8,.28,3.7,.28,0,0,PANE);F.ch(a+2.2,5.8,.3,.3)}
 F.l('E.S.E. Hospital Local Montelíbano',13,.72,HO_BL,'#2f8a55',52,4.12,6.22,0,'700');ho_banca(F,60,5.2,5,0,'#3f9a78');ho_banca(F,44,5.2,5,0,'#3f9a78');
 for(const[a,b,c]of[[-20,-8,'#2b2f33'],[2,-15,'#3f6fae'],[48,-9,'#3f6fae'],[74,-11,'#2b2f33']]){F.p(TUBO,c,a,4.9,b,1.6,1.7,1.6);F.p(CONO,c,a,5.9,b,1.65,.3,1.65)}for(const[a,b]of[[36,0],[63,1],[82,-2],[-23,0]])ho_p(F,'#c5cacb',a,4.2,b,1.6,.9,1.1);
 /* tapia de atras y de los lados, y monte */
 for(const[a0,b0,a1,b1]of[[-28.1,-23.6,98.8,-23.6],[-28.1,-23.6,-28.1,ho_zr],[98.8,-23.6,98.8,ho_zr-.4]])ho_cerca(F,a0,b0,a1,b1,0);
 for(let i=0;i<(BAJO?4:9);i++){const s=F.w(12+i*9.6,-23+(i%2)*.6);if(i%3===1)su_coco(s[0],s[1],7+r2()*2)}}
{const w=(a,b)=>{const s=Math.sin(ho_H.r),c=Math.cos(ho_H.r);return[ho_H.x+a*c+b*s,ho_H.z-a*s+b*c]};OBRAS2.push([...w(5,15),40,ho_frenteE],[...w(70,15),34,ho_frenteO],[...w(35,-8),66,ho_pab])}

function ho_carrito(F,a,b,g){const y=ho_y(F,a,b),s=Math.sin(g),o=Math.cos(g),e=(u,h,v,sx,sy,sz,c='#b4babc',rx=0)=>F.p(UNO,c,a+u*o+v*s,y+h,b-u*s+v*o,sx,sy,sz,g,rx);for(const u of[-1,1]){for(const h of[.62,.78,.95])e(u*.25,h,0,.018,.018,.8);e(u*.25,.36,-.05,.025,.03,.72);for(const v of[-.38,.38])e(u*.25,v<0?.55:.7,v,.02,v<0?.95:.55,.02);for(const v of[-.32,.32])F.p(TUBO,'#23262a',a+u*.24*o+v*s,y+.08,b-u*.24*s+v*o,.13,.04,.13,g+Math.PI/2,Math.PI/2);for(const v of[-.13,.13])e(u*.25,.78,v,.012,.34,.012)}for(const v of[-.39,.39])for(const h of[.62,.78,.95])e(0,h,v,.5,.018,.018);e(0,.6,0,.5,.015,.78,'#8d9396');e(0,1.04,-.44,.54,.05,.05,HO_R)}
