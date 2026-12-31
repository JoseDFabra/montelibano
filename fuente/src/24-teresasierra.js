/* ---- Cancha Teresa Sierra: manzana entre la Calle 16, la Carrera 8 (callejon), la Calle 17A y la Carrera 9 ----
 Satelite 2026 (tamano, tierra naranja, lineas, arboles) foto a nivel de cancha de sept-2021 (malla azul, luminarias, pasto en las orillas) y Street View feb/abr-2013 (no hay mas nueva): tapia baja con malla alta, graderia azul de columnas amarillas
 sobre el callejon, porton de tubos y valla sobre la 9, arboles sobre la 16 y la 9.
 marco: origen en la esquina 17A con 8; a crece por la 17A hacia la 9, b crece por el callejon hacia la 16 */
const TS_O=[306.3,250.2],TS_U=[.742,.671],TS_V=[-.671,.742],TS_R=Math.atan2(-TS_U[1],TS_U[0]);
const ts_w=(a,b)=>[TS_O[0]+a*TS_U[0]+b*TS_V[0],TS_O[1]+a*TS_U[1]+b*TS_V[1]];
const TS_A0=4.8,TS_A1=70,TS_B0=7.9,TS_B1=91,TS_C=ts_w(37.4,49.5),TS_RB=[268,238];
PU_YA.push('cancha');delete LUGAR.cancha;LUGAR.teresa=[TS_C[0],TS_C[1],'Cancha Teresa Sierra',30];
/* sobre la 16 ya no hay casetas: en la manzana solo esta la cancha (dato del dueno, dic-2026) */RESERVA.push([ts_w(2,91),ts_w(80,91),ts_w(80,97.5),ts_w(2,97.5)]);
RESERVA.push([ts_w(4.3,5.4),ts_w(78.4,5.4),ts_w(81.6,46),ts_w(76,91.6),ts_w(4.3,91.6)],[0,1,2,3,4,5,6,7].map(i=>[TS_RB[0]+10*Math.cos(i*Math.PI/4),TS_RB[1]+10*Math.sin(i*Math.PI/4)]),[ts_w(-12.5,8),ts_w(-4.4,8),ts_w(-4.4,27),ts_w(-12.5,27)],[ts_w(-18,5.4),ts_w(-4.4,5.4),ts_w(-4.4,8),ts_w(-18,8)]);
{const O=(a,b,r,f)=>{const p=ts_w(a,b);OBRAS2.push([p[0],p[1],r,f])};
 /* tierra: una obra por mitad */
 const TI=['#cc8f58','#ca8d56','#cd9159'],y=.07;
 const li=(a0,b0,a1,b1)=>{const n=Math.max(1,Math.ceil(Math.hypot(a1-a0,b1-b0)/6)),l=Math.hypot(a1-a0,b1-b0),u=-(b1-b0)/l*.12,v=(a1-a0)/l*.12,P=(k,s)=>{const q=ts_w(a0+(a1-a0)*k+u*s,b0+(b1-b0)*k+v*s);return[q[0],alt(q[0],q[1])+y+.035,q[1]]};for(let i=0;i<n;i++)su_piso('#f1e8d6',P(i/n,1),P((i+1)/n,1),P((i+1)/n,-1),P(i/n,-1),LISO)};
 const arco=(a,b,r,t0,t1)=>{const n=sb_n(16,8);for(let i=0;i<n;i++){const p=t0+(t1-t0)*i/n,q=t0+(t1-t0)*(i+1)/n;li(a+Math.cos(p)*r,b+Math.sin(p)*r,a+Math.cos(q)*r,b+Math.sin(q)*r)}};
 const L0=10,L1=67,M0=10.8,M1=88,ac=(L0+L1)/2,bc=(M0+M1)/2;
 for(const e of[0,1])O(37,e?70:29,46,()=>{const b0=e?bc:TS_B0,b1=e?TS_B1:bc,s=e?-1:1,g=e?M1:M0;
  sb_piso(ts_w(TS_A0,b0),ts_w(TS_A1,b0),ts_w(TS_A1,b1),ts_w(TS_A0,b1),y,TI,LISO,sb_n(5,8));
  li(L0,g,L1,g);li(L0,g,L0,bc);li(L1,g,L1,bc);if(!e)li(L0,bc,L1,bc);arco(ac,bc,9.15,e?0:Math.PI,e?Math.PI:Math.PI*2);
  /* areas, punto penal y porteria */
  for(const[m,h]of[[20.1,16.5],[9.1,5.5]]){li(ac-m,g,ac-m,g+s*h);li(ac+m,g,ac+m,g+s*h);li(ac-m,g+s*h,ac+m,g+s*h)}li(ac-.2,g+s*11,ac+.2,g+s*11);
  const q=ts_w(ac,g),F=pu_F(q[0],q[1],TS_R,alt(q[0],q[1]));for(const k of[-3.66,3.66]){F.p(TUBO,'#f4f2ea',k,1.22,0,.12,2.44,.12);F.p(TUBO,'#c9ccc8',k,1.2,s*-1.1,.06,2.4,.06,0,0);F.ch(k,0,.2,.2)}F.p(UNO,'#f4f2ea',0,2.44,0,7.44,.12,.12)});
 /* tapia y malla: [desde, hasta, alto de tapia, color, zocalo] */
 const T1='#cdc6a6',T2='#efece2',PO='#2c4a8c',cerca=(a,b,t,c,h)=>{sb_muro(ts_w(...a),ts_w(...b),t,.16,c,PANE,{tapa:'#b9b39c'});sb_malla(ts_w(...a),ts_w(...b),h-t,t,{c:PO,m:'#4a68a8',p:4.6,s:.5})};
 O(20,TS_B0,22,()=>cerca([TS_A0,TS_B0],[37,TS_B0],1.1,T1,5.6));O(54,TS_B0,22,()=>cerca([37,TS_B0],[TS_A1,TS_B0],1.1,T1,5.6));
 O(20,TS_B1,22,()=>cerca([TS_A0,TS_B1],[37,TS_B1],1.3,'#c9c2a4',5.2));O(54,TS_B1,22,()=>cerca([37,TS_B1],[TS_A1,TS_B1],1.3,'#c9c2a4',5.2));
 O(TS_A0,30,24,()=>cerca([TS_A0,TS_B0],[TS_A0,46.5],1.1,T1,2.8));O(TS_A0,70,24,()=>cerca([TS_A0,49.5],[TS_A0,TS_B1],1.1,T1,3.4));
 O(TS_A1,28,24,()=>cerca([TS_A1,TS_B0],[TS_A1,46.6],.8,T2,2.4));O(TS_A1,72,24,()=>cerca([TS_A1,50.4],[TS_A1,TS_B1],.8,T2,2.4));
 /* graderia cubierta junto al callejon: azul, columnas amarillas, techo de zinc que cae hacia atras */
 O(8,29,20,()=>{const p=ts_w(6.9,28),F=pu_F(p[0],p[1],TS_R+Math.PI/2,alt(...p)+.05),W=30;/* x corre por el callejon, z mira a la cancha */
  for(let k=0;k<4;k++){F.p(UNO,k%2?'#2f66b0':'#2a5a9e',0,.05+k*.4/2+.1,1.35-k*.85+.0,W,.4*(k+1)+.3,.85,0,0,PANE);F.p(UNO,'#cfc8b4',0,.05+.4*(k+1),1.35-k*.85,W,.05,.88,0,0,CONC)}F.ch(0,0,W,3.5);
  for(let i=0;i<=6;i++){const x=-W/2+i*W/6;F.p(UNO,'#e0b52c',x,2.1,-1.65,.16,4.2,.16);F.p(UNO,'#e0b52c',x,1.9,1.9,.16,3.9,.16);if(i<6)for(const y of[2.05,2.6])F.p(UNO,'#e0b52c',x+W/12,y,-1.65,W/6,.07,.07)}
  F.q('#b9c0c2',[-W/2-.6,4.25,2.6],[W/2+.6,4.25,2.6],[W/2+.6,3.95,-2.2],[-W/2-.6,3.95,-2.2],ZINC);F.q('#7d8487',[W/2+.6,4.2,2.6],[-W/2-.6,4.2,2.6],[-W/2-.6,3.9,-2.2],[W/2+.6,3.9,-2.2],ZINC);
  for(const e of[-1,1]){F.p(UNO,'#2a5a9e',e*(W/2+.06),.8,-.1,.12,1.7,3.4,0,0,PANE)}
  const g=ts_w(6.9,43.2);cartel('DE NOSOTROS DEPENDE EL FUTURO DE NUESTRO PUEBLO',3,.7,'#2a5a9e','#f2e9c4',g[0],alt(...p)+1.05,g[1],Math.atan2(TS_V[0],TS_V[1]))});
 /* entrada de la 9: porton de tubos, pilares, valla informativa y llantas */
 O(72,48,14,()=>{const p=ts_w(TS_A1,48.5),F=pu_F(p[0],p[1],TS_R+Math.PI/2,alt(...p));for(const e of[-1,1]){F.p(UNO,'#f2f0e8',e*2,1.25,0,.35,2.7,.35,0,0,PANE);F.ch(e*2,0,.35,.35)}
  for(const[x0,g]of[[-1.8,-.9],[1.8,Math.PI+.9]]){const G=cr_sub(F,x0,0,g);for(const y of[.15,1.15,2.1])G.p(UNO,'#b4babc',.85,y,0,1.7,.05,.05);for(let i=0;i<=6;i++)G.p(UNO,'#b4babc',i*.283,1.12,0,.04,2,.04)}
  const q=ts_w(73,40),V=pu_F(q[0],q[1],TS_R+Math.PI/2,alt(...q));for(const e of[-1,1])V.p(UNO,'#8a6a48',e*.95,1.6,0,.1,3.3,.1);V.p(UNO,'#eeece2',0,2.75,0,2.1,1.05,.06);V.l('CANCHA TERESA SIERRA',1.95,.3,'#eeece2','#2a5a9e',0,2.95,.05);V.l('CANCHA TERESA SIERRA',1.95,.3,'#eeece2','#2a5a9e',0,2.95,-.05,Math.PI);
  for(let i=0;i<4;i++){const l=ts_w(73.6,36-i*2.6);sb_p(TUBO,i%2?'#23262a':'#e9e6da',l[0],.12,l[1],.8,.26,.8,TS_R,1.57)}});
 /* luminarias en las esquinas y pasto en las orillas (foto 2021) */
 for(const[a,b,g]of[[7,10,.8],[67.5,10,-.8],[7,89,2.3],[67.5,89,-2.3]])O(a,b,5,()=>{const p=ts_w(a,b),r=TS_R+g,L=sb_p;L(TUBO,'#aeb4b4',p[0],6,p[1],.2,12.4,.2);L(UNO,'#8d9296',p[0],12,p[1],2.4,.12,.12,r);for(const e of[-.9,-.3,.3,.9])L(UNO,'#f4f3e4',p[0]+Math.cos(r)*e+Math.sin(r)*.2,12.3,p[1]-Math.sin(r)*e+Math.cos(r)*.2,.45,.4,.25,r,.5);choca(p[0],p[1],.4,.4);for(let i=0;i<sb_n(46,14);i++){const u=(r2()-.5)*15,v=(r2()-.5)*13,q=ts_w(cl(a+u,5.6,69),cl(b+v,8.6,90));su_pasto(q[0],alt(q[0],q[1])+.06,q[1],.1+r2()*.13)}});
 /* arboles sobre la 17A, la 9 y la 16 */
 const AR=[[12,6.6,1],[20,6.5,.9],[27,6.6,1.1],[41,6.5,1],[49,6.6,1.15],[57,6.5,1],[65,6.7,1.2],[74,14,1.3],[75,23,1.1],[74.5,31,1.3],[75.5,58,1.4],[74,66,1.3],[76,73,1.2],[74,81,1.5],[72.5,88,1.2]];
 for(const[a,b,k]of AR)O(a,b,6,()=>{const p=ts_w(a,b);sb_arbol(p[0],p[1],k)});
 /* edificio redondo blanco de la 17 con 8: techo de gajos con anillo, y su muro verde con tanque sobre la 17A */
 OBRAS2.push([TS_RB[0],TS_RB[1],14,()=>{const[X,Z]=TS_RB,n=sb_n(24,14),y0=Math.max(...[0,1,2,3].map(i=>alt(X+9*Math.cos(i*1.57),Z+9*Math.sin(i*1.57))))+.15,P=(i,r,y)=>[X+Math.cos(i/n*6.2832)*r,y0+y,Z+Math.sin(i/n*6.2832)*r];
  for(let i=0;i<n;i++){quad(i%3?'#efece4':'#dcd8cc',P(i+1,8.4,-1),P(i,8.4,-1),P(i,8.4,3.6),P(i+1,8.4,3.6),PANE);quad(i%2?'#f4f3ee':'#e3e2dc',P(i+1,9.4,3.5),P(i,9.4,3.5),P(i,3,5.4),P(i+1,3,5.4),ZINC);tri('#c9cbc8',P(i+1,3,5.5),P(i,3,5.5),P(0,0,6),ZINC);if(i%3===1){const a=(i+.5)/n*6.2832;pon(UNO,'#5b7f93',X+Math.cos(a)*8.4,y0+1.9,Z+Math.sin(a)*8.4,Math.PI/2-a,1.5,1.2,.1,0,VIDR)}}
  pon(TUBO,'#dcd9cf',X,y0+5.45,Z,0,6.2,.25,6.2);for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;choca(X+Math.cos(a)*7.6,Z+Math.sin(a)*7.6,6.4,1.6,Math.PI/2-a)}}]);
 O(-17,5.6,13,()=>{sb_muro(ts_w(-28,5.5),ts_w(-5,5.5),3.1,.18,'#3f8f5c',PANE,{tapa:'#b9b39c'});const p=ts_w(-8,7);sb_p(UNO,'#b9b2a4',p[0],1.8,p[1],1.8,3.6,1.8,TS_R,0,CONC);sb_p(TUBO,'#3f7f5a',p[0],4.4,p[1],1.6,1.6,1.6)});
 /* construccion baja del callejon (paredes rosadas, hoy con techo azul) y el arbolon de la esquina */
 O(-8.5,20,11,()=>{const p=ts_w(-8.6,20.5),F=pu_F(p[0],p[1],TS_R+Math.PI/2,Math.max(...[[-12,14],[-5,14],[-12,27],[-5,27]].map(q=>alt(...ts_w(...q))))+.1);F.p(UNO,'#4a9465',0,1.2,0,12.4,3.6,7.4,0,0,PANE);F.ch(0,0,12.4,7.4);F.q('#2f62c0',[-6.6,3.05,4.1],[6.6,3.05,4.1],[6.6,3.6,-4.1],[-6.6,3.6,-4.1],ZINC);for(const x of[-3.4,1.6]){F.p(UNO,'#6d7478',x,1.7,3.72,1.5,1,.06);F.p(UNO,'#8a5a3a',x+2.4,1.05,3.72,.95,2.1,.06,0,0,MADE)}});
 O(-14,12.5,7,()=>{const p=ts_w(-14.5,11);sb_arbol(p[0],p[1],1.7)});
}
