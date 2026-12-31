/* ---- esquina de la Calle 15 con Carrera 5 (bt_): Hotel Betocca con CELUFASHION, tienda de celulares de la esquina curva, El Lider y El Castillo del Pan ----
 Fotos: panoramica de la esquina oct-2026 (Cra 5 y Calle 15), Street View feb-2013 para el costado del hotel sobre la 15, fichas de Google Maps.
 Inventado: lo que hay al fondo de los locales y la mercancia exacta. Letra simple, sin logos.
 Electronica Audio TV y Sumergete Swimwear estan en 23-casas-calle15-c.js; aqui van sus vitrinas. */
const bt_u=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
/* cruce de las dos lineas de fachada. l1,l2 lados; s1,s2 sentido en que se aleja de la esquina (+1 crece t) */
function bt_esq(c1,l1,t1,s1,c2,l2,t2,s2,W1,W2){const A=cr_punto(cr_calle(c1),t1),B=cr_punto(cr_calle(c2),t2),f=(P,l,s)=>{const n=[-P.uz*l,P.ux*l],R=P.w/2+ANDEN+.02;return{o:[P.x+n[0]*R,P.z+n[1]*R],e:[P.ux*s,P.uz*s],n:[-n[0],-n[1]]}},p=f(A,l1,s1),q=f(B,l2,s2),D=p.e[0]*q.e[1]-p.e[1]*q.e[0],k=((q.o[0]-p.o[0])*q.e[1]-(q.o[1]-p.o[1])*q.e[0])/D,K=[p.o[0]+p.e[0]*k,p.o[1]+p.e[1]*k];
 const w=(a,b)=>[K[0]+p.e[0]*a+q.e[0]*b,K[1]+p.e[1]*a+q.e[1]*b],L=[w(0,0),w(W1,0),w(W1,W2),w(0,W2)];return{K,p,q,W1,W2,w,L}}
/* cara de un edificio: s = distancia desde la esquina; devuelve marco y conversion a 'a' */
function bt_cara(E,i,y0,s0=0,W=i?E.W2:E.W1,met=0){const g=i?E.q:E.p,o=i?E.p:E.q,m=s0+W/2,x=E.K[0]+g.e[0]*m+o.e[0]*met,z=E.K[1]+g.e[1]*m+o.e[1]*met,r=Math.atan2(g.n[0],g.n[1]),F=pu_F(x,z,r,y0),izq=Math.cos(r)*g.e[0]-Math.sin(r)*g.e[1]>0;return{F,W,izq,a:(s,w)=>izq?s:W-s-w}}
const bt_y=E=>{let M=-1e9,m=1e9;for(const q of[...E.L,E.w(E.W1/2,0),E.w(0,E.W2/2)]){const v=alt(q[0],q[1]);M=Math.max(M,v);m=Math.min(m,v)}return[M+HAND,m-.6]};
/* pared con sus elementos, como las casas reales. e.s = desde la esquina */
function bt_pared(C,y0b,o){const{F,W}=C,p=o.p||1,h=o.h,x=W/2,O={w:W,d:o.d||8,h,p,col:o.col,_c:o.col,_H:p*h,le:[],techo:'losa'},f=(o.f||[]).map(e=>({...e,a:C.a(e.s,e.w)})),zp=k=>k?o.vuelo||0:0;
 for(let k=0;k<p;k++){const c=(o.cols||[])[k]||o.col;O._c=c;cr_pano(F,-x,x,k?k*h:y0b,(k+1)*h,zp(k),f.filter(e=>(e.piso||0)===k&&CR_K[e.k][3]).map(e=>cr_caj(e,O)),c,LISO,k?null:o.zo,o.zh||1);if(k&&o.vuelo)F.q('#d9d2c4',[-x,h,0],[x,h,0],[x,h,o.vuelo],[-x,h,o.vuelo],CONC,[.45,.45,.8,.8]);for(const e of f)if((e.piso||0)===k){O._c=c;cr_elem(F,e,O,zp)}}
 for(const l of o.le||[])F.l(l.t,l.w,l.h,l.f||o.col,l.l,C.a(l.s,l.w)-x+l.w/2,l.y,(l.z||0)+.06+(l.y>h?o.vuelo||0:0))}
/* cuerpo: tapa y paredes de atras */
function bt_cuerpo(E,y0,yb,H,c,ct='#a7a59c',para=.5){const P=E.L,q=(i,y)=>[P[i][0],y,P[i][1]],or=E.p.e[0]*E.q.e[1]-E.p.e[1]*E.q.e[0]>0,v=(c,i,j,a,b,ti)=>{const A=[q(i,a),q(j,a),q(j,b),q(i,b)];quad(c,...A,ti);quad(c,A[1],A[0],A[3],A[2],ti)};
 v(c,1,2,yb,y0+H+para,LISO);v(c,2,3,yb,y0+H+para,LISO);const y=y0+H+.02,T4=[q(0,y),q(1,y),q(2,y),q(3,y)];or?quad(ct,T4[3],T4[2],T4[1],T4[0],CONC):quad(ct,...T4,CONC)}
const bt_choca=(E,m=0)=>{const c=E.w(E.W1/2+m/2,E.W2/2+m/2),r=Math.atan2(E.p.n[0],E.p.n[1]);choca(c[0],c[1],E.W1-m,E.W2-m,r)};
const bt_cj=(F,c,a,y,b,sx,sy,sz,ti=LISO,g=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,g,rx,ti);
/* ---- mercancia ---- */
function bt_celus(F,a,b,w,filas=5,y=.5){NV=2;cr_v(F,'#f3f1ea',a-w/2,a+w/2,y,y+filas*.36+.1,b,LISO);for(let i=0;i<filas;i++){const Y=y+.2+i*.36;bt_cj(F,'#dfe2e1',a,Y-.13,b+.12,w,.025,.24);const n=Math.max(2,w/.17|0);for(let j=0;j<n;j++){const X=a-w/2+(j+.5)*w/n;if(r2()<.12)continue;bt_cj(F,pic2(i%2?['#23262a','#2b3f86','#c8506e','#e6e0d2','#23262a']:['#e8508a','#f3f1ea','#58a6c8','#23262a','#f0c93a','#8a5ac8']),X,Y,b+.1,.085,.17,.02)}}NV=0}
function bt_mostrador(F,a,b,w,g=0){const G=cr_sub(F,a,b,g);bt_cj(G,'#eceae4',0,.25,0,w,.5,.55);bt_cj(G,'#9fc3cc',0,.73,.02,w-.04,.44,.5,VIDR);bt_cj(G,'#dfe2e1',0,.97,0,w+.04,.05,.6);NV=2;for(let i=0;i<w/.2-1;i++)for(let j=0;j<2;j++)bt_cj(G,pic2(['#23262a','#e6e0d2','#3a5fa8','#c8506e']),-w/2+.16+i*.2,.62+j*.2,.285,.08,.15,.015);NV=0}
function bt_bafle(F,a,b,g=0){const G=cr_sub(F,a,b,g);for(let i=0;i<3;i++){const u=i*2.094;G.p(TUBO,'#1b1d20',Math.sin(u)*.2,.42,Math.cos(u)*.2,.03,.9,.03,u,.42)}G.p(TUBO,'#1b1d20',0,.75,0,.035,.8,.035);bt_cj(G,'#202327',0,1.42,0,.42,.68,.36);G.p(TUBO,'#4a4f55',0,1.33,.185,.32,.02,.32,0,Math.PI/2);G.p(TUBO,'#4a4f55',0,1.62,.185,.15,.02,.15,0,Math.PI/2)}
function bt_aro(F,a,b){F.p(TUBO,'#1b1d20',a,.75,b,.03,1.5,.03);for(let i=0;i<10;i++){const u=i*.6283;bt_cj(F,'#fdfcf4',a+Math.cos(u)*.2,1.72+Math.sin(u)*.2,b,.13,.045,.04,LISO,0)}}
function bt_tele(F,a,y,b,w,i=0){const h=w*.58;bt_cj(F,'#15171a',a,y,b,w,h,.07);const C=[['#2f6fae','#f0a83a'],['#3f8f58','#e8d86a'],['#8a3a6a','#e8c0a0'],['#1f4f8a','#7fc3e0']][i%4];NV=2;cr_v(F,C[0],a-w/2+.04,a+w/2-.04,y-h/2+.05,y+h/2-.04,b+.037);cr_v(F,C[1],a-w*.3,a+w*.22,y-h*.3,y-h*.02,b+.04);NV=0;bt_cj(F,'#23262a',a,y-h/2-.05,b,w*.4,.05,.2)}
function bt_nevera(F,a,b,w){/* vitrina de charcuteria */bt_cj(F,'#eef0ee',a,.3,b,w,.6,.75);bt_cj(F,'#c8242a',a,.5,b+.38,w,.12,.02);bt_cj(F,'#a9cdd6',a,.9,b+.1,w-.06,.6,.55,VIDR);bt_cj(F,'#eef0ee',a,1.23,b,w,.06,.75);NV=2;for(let i=0;i<w/.22-1;i++){const X=a-w/2+.18+i*.22;F.p(TUBO,pic2(['#b8483a','#d8867a','#e6b0a0','#9a3428']),X,.72,b+.385,.12,.03,.12,0,Math.PI/2);F.p(BOL12,pic2(['#b8483a','#e0a090','#e8d48a']),X,.98,b+.385,.08,.05,.02)}for(let i=0;i<w/.3;i++)F.p(TUBO,pic2(['#8a3020','#a8442e']),a-w/2+.2+i*.3,1.75,b-.2,.06,.38,.06);NV=0;bt_cj(F,'#8d9296',a,1.96,b-.2,w,.03,.03)}
function bt_mani(F,a,b,c,c2,y=0,g=0){const G=cr_sub(F,a,b,g),P='#d9b896',p=(q,k,x,Y,sx,sy,sz)=>G.p(q,k,x,y+Y,0,sx,sy,sz);p(TUBO,'#c9ccca',0,.02,.34,.04,.34);for(const s of[-1,1]){p(TUBO,P,s*.08,.48,.12,.88,.12);p(TUBO,P,s*.21,1.2,.07,.56,.07)}p(BOL12,c2,0,.95,.17,.11,.12);p(TUBO,P,0,1.12,.22,.26,.15);p(BOL12,c,0,1.33,.17,.13,.13);p(TUBO,P,0,1.5,.08,.12,.08);p(BOL12,P,0,1.65,.09,.12,.1)}
function bt_matero(F,a,b){F.p(TRONCO,'#d9d2c0',a,.42,b,.62,-.7,.62,0,0,CONC);F.p(TUBO,'#d9d2c0',a,.05,b,.5,.1,.5);for(let i=0;i<(BAJO?8:16);i++)F.pa(a+Math.cos(i*2.4)*.12,.75,b+Math.sin(i*2.4)*.12,.9+r2()*.7,'#4f8a3a')}
/* ---- edificios ---- */
const BT_H=bt_esq('Vía a Montelíbano',1,8,1,'Carrera 5',1,238,-1,19.2,26.5),BT_C=bt_esq('Calle 15',1,540,-1,'Carrera 5',-1,238,-1,13.4,16),BT_L=bt_esq('Calle 15',-1,540,-1,'Carrera 5',-1,262,1,17.1,15),BT_P=bt_esq('Vía a Montelíbano',-1,8,1,'Carrera 5',1,262,1,12.6,16);
for(const E of[BT_H,BT_C,BT_L,BT_P])RESERVA.push(E.L);
LUGAR.betocca=BT_H.w(6,13);LUGAR.ellider=BT_L.w(7,7);LUGAR.celulares=BT_C.w(5,5);LUGAR.castillopan=BT_P.w(6,8);
const BT_O='#c17c30',BT_O2='#b8742e',BT_BL='#efece4';
function bt_hotel(){const E=BT_H,[y,yb]=bt_y(E),h=3.3,A=bt_cara(E,0,y),B=bt_cara(E,1,y),y0=yb-y;
 bt_cuerpo(E,y,yb,h*2,BT_O2,'#a7a59c',.5);bt_choca(E);
 const ven=(s,w=1.4,y=.95,h=1.25)=>({k:'ventana',s,w,h,y,reja:0,marco:'#e9ebe8',tipo:'vidrio'}),chi=s=>({k:'ventana',s,w:.95,h:.6,y:1.7,piso:1,reja:0,marco:'#eef0ee',tipo:'vidrio'}),bal=(s,w)=>[{k:'puerta',s:s+w*.22,w:w*.56,h:2.25,piso:1,tipo:'vidrio',col:'#e4e8e8'},{k:'balcon',s,w,piso:1,fo:.75,col:'#efeee8',dis:0,h:.9,losa:BT_O}];
 /* sobre la 15: garaje al fondo, ventanas, puerta y vitrina con cortina en la esquina */
 bt_pared(A,y0,{p:2,h,cols:[BT_O,BT_O2],col:BT_O,vuelo:.45,f:[{k:'cortina',s:.7,w:2.1,h:2.5,ab:.8,m:'papeleria',col:'#e4e4de'},{k:'puerta',s:3.6,w:.95,h:2.25,tipo:'panel',col:'#f3f1ec'},ven(5.4),ven(8.4),ven(11),{k:'calado',s:12.9,w:1.4,h:.75,y:2.1,col:'#e4e4de'},{k:'porton',s:14.9,w:3.6,h:2.5,col:'#eceae4'},...bal(.3,3.4),chi(4.6),...bal(6.3,2.9),chi(10),...bal(11.6,2.9),chi(15),...bal(16,2.8)]});
 /* sobre la Cra 5 */
 bt_pared(B,y0,{p:2,h,cols:[BT_O,BT_O2],col:BT_O,vuelo:.45,f:[{k:'abierto',s:.7,w:2.7,h:2.45,m:'papeleria',pared:'#f3f1ea'},{k:'cortina',s:4.9,w:2.7,h:2.3,ab:0,col:'#e4e4de'},{k:'vidrio',s:11.4,w:2.6,h:2.55,marco:'#e9ebe8'},{k:'puerta',s:21,w:.95,h:2.25,tipo:'metal',col:'#f3f1ec'},...bal(.4,4),...bal(9.6,3.8),chi(14.4),...bal(16.3,2.7),chi(20),...bal(21.6,2.6),chi(25)]});
 for(const[C,p]of[[A,[[2.9,3.5],[4.6,14.8],[18.5,19.2]]],[B,[[3.5,4.8],[7.7,11.3],[14.1,20.9],[22,26.5]]]]){const{F,W}=C;for(const[s,t]of p)bt_cj(F,'#f3f1ea',C.a(s,t-s)-W/2+(t-s)/2,1.42,.03,t-s,.1,.05);bt_cj(F,'#f3f1ea',0,h*2+.3,.5,W+.9,.2,.5,CONC);bt_cj(F,BT_O2,0,h*2+.05,.42,W+.8,.5,.2,LISO);bt_cj(F,'#d9d2c4',0,h-.02,.24,W+.4,.14,.5,CONC);
  /* salientes del segundo piso y focos */
  for(let s=5.1;s<W-3;s+=5.3)bt_cj(F,BT_O2,C.a(s,.5)-W/2+.25,h*1.5+.1,.52,.7,h+.5,.2,LISO);NV=2;for(let s=1.2;s<W;s+=2.7){const a=C.a(s,.3)-W/2+.15;bt_cj(F,'#fff8dc',a,h-.1,.26,.3,.03,.3)}NV=0}
 {const{F,W,a}=B,q=(s,w)=>a(s,w)-W/2+w/2;
  F.l('CELUFASHION',2.9,.62,'#55705a','#f3f6ee',q(.6,2.9),2.86,.12);F.l('CELUFASHION',2.3,.5,'#3b4148','#dfe4e6',q(5.1,2.3),1.45,-.1);NV=2;for(let i=0;i<5;i++)bt_cj(F,'#dfe4e6',q(5.3+i*.42,.2),1.05,-.1,.16,.18,.02);NV=0;bt_cj(F,'#3b4148',q(4.95,2.6),1.3,-.125,2.6,1.7,.03);
  F.l('Betocca Hotel',2.9,.5,BT_O,'#a8761f',q(11.2,2.9),2.86,.09);
  /* aviso alto verde limon del hotel */
  bt_cj(F,'#eef0e8',q(7.6,.75),h*1.5+.25,.85,.75,3.5,.32);NV=2;for(const g of[0,Math.PI/2])0;NV=0;'BETOCCA'.split('').forEach((c,i)=>F.l(c,.5,.42,'#d6dc4a','#5a7a2a',q(7.6,.75),h*1.5+1.7-i*.46,1.03));
  bt_matero(F,q(10.9,.6),.75);bt_matero(F,q(14.3,.6),.75);F.ch(q(10.9,.6),.75,.6,.6);F.ch(q(14.3,.6),.75,.6,.6);bt_cj(F,'#b89a72',q(9.8,5.8),.01,.8,5.8,.03,1.5,TABL);
  /* recepcion detras del vidrio */bt_cj(F,'#5a3a24',q(11.9,1.6),.55,-1.2,1.6,1.1,.4,MADE);
  bt_aro(F,q(1.2,.3),.35);bt_bafle(F,q(2.7,.4),.4,.2)}
 {const{F,W,a}=A,q=(s,w)=>a(s,w)-W/2+w/2;F.l('CELUFASHION',1.9,.4,'#55705a','#f3f6ee',q(.8,1.9),2.95,.12)}}
/* tienda de celulares: galeria cubierta con alero curvo, columnas redondas y arcos */
function bt_celulares(){const E=BT_C,[y,yb]=bt_y(E),G=2.3,H=3.5,BL='#e9e7e1',y0=yb-y,P=(a,b)=>E.w(a,b);
 const I={...E,K:P(G,G),W1:E.W1-G,W2:E.W2-G};I.w=(a,b)=>P(a+G,b+G);I.L=[I.w(0,0),I.w(I.W1,0),I.w(I.W1,I.W2),I.w(0,I.W2)];
 bt_choca(E,G);bt_cuerpo(I,y,yb,H,BL,'#a7a59c',.3);
 /* piso de la galeria */
 {const Y=y+.02,q=(a,b)=>{const w=P(a,b);return[w[0],Y,w[1]]},or=E.p.e[0]*E.q.e[1]-E.p.e[1]*E.q.e[0]>0,f=(A,B,C,D)=>or?quad('#d3cfc6',D,C,B,A,TABL):quad('#d3cfc6',A,B,C,D,TABL);f(q(.6,0),q(E.W1,0),q(E.W1,G),q(.6,G));f(q(0,.6),q(.6,0),q(G,G),q(0,G));f(q(0,G),q(G,G),q(G,E.W2),q(0,E.W2))}
 const A=bt_cara(I,0,y,0,I.W1),B=bt_cara(I,1,y,0,I.W2),ar=(s,w=1.7)=>({k:'arco',s,w,h:2.7,col:'#3b3835',fo:'#d8c0a0'});
 bt_pared(A,y0,{h:H,col:BL,f:[{k:'cortina',s:.5,w:3.4,h:2.75,ab:.88,m:'papeleria',pared:'#f3f1ea',col:'#d9dbd8'},ar(5),ar(7.8,1.8)]});
 bt_pared(B,y0,{h:H,col:BL,f:[{k:'cortina',s:.5,w:3.4,h:2.75,ab:.88,m:'papeleria',pared:'#f3f1ea',col:'#d9dbd8'},ar(5.2),ar(7.8),ar(10.6)]});
 for(const C of[A,B]){const{F,W,a}=C,q=(s,w)=>a(s,w)-W/2+w/2;bt_celus(F,q(.7,1.5),-1.75,1.5,5,.55);bt_celus(F,q(2.3,1.4),-1.75,1.4,5,.55);bt_mostrador(F,q(.8,2.8),-.5,2.8);NV=2;for(let i=0;i<3;i++)bt_cj(F,'#202327',q(.9+i*.95,.5),2.62,-1.55,.5,.32,.3);NV=0;bt_bafle(F,q(3.9,.4),.45,.3);bt_cj(F,'#fdfcf4',q(1.2,1.8),H-.3,1.1,1.8,.06,.12);bt_cj(F,'#fdfcf4',q(6.4,1.6),H-.3,1.1,1.6,.06,.12)}
 /* detras de los arcos: sala con cuadro, repisa alumbrada y cortina naranja */
 for(const[C,L]of[[A,[[5,1.7],[7.8,1.8]]],[B,[[5.2,1.7],[7.8,1.7],[10.6,1.7]]]])for(const[s,w]of L){const{F,W,a}=C,x=a(s,w)-W/2+w/2;NV=1;cr_v(F,'#b8a58c',x-w/2-.3,x+w/2+.3,.02,2.75,-.75);for(const e of[-1,1])bt_cj(F,'#d9d4ca',x+e*(w/2+.06),1.37,-.4,.1,2.75,.75);NV=0;bt_cj(F,'#5a4a5f',x,1.75,-.72,w*.72,.7,.04);bt_cj(F,'#8f9ab0',x,1.62,-.69,w*.66,.28,.02);bt_cj(F,'#ffe2a0',x,1.28,-.7,w*.8,.05,.06);bt_cj(F,'#4a3226',x,.5,-.5,w*.6,.9,.35,MADE);bt_cj(F,'#c8662a',x+w*.4,1.35,-.65,.22,2.5,.05)}
 {const F=A.F;bt_aro(F,A.a(.1,.3)-A.W/2,.7)}
 /* alero curvo: sale .9 sobre el anden y gira en la esquina */
 const R=3.2,O=-.9,pts=[[E.W1,O]];for(let i=0;i<=8;i++){const u=i/8*Math.PI/2;pts.push([O+R-R*Math.sin(u),O+R-R*Math.cos(u)])}pts.push([O,E.W2]);
 const or=E.p.e[0]*E.q.e[1]-E.p.e[1]*E.q.e[0]>0,b1=y+H-.22,b2=y+H+.75;
 for(let i=0;i<pts.length-1;i++){const a=P(...pts[i]),b=P(...pts[i+1]),c=P(Math.max(G,pts[i][0]),Math.max(G,pts[i][1])),d=P(Math.max(G,pts[i+1][0]),Math.max(G,pts[i+1][1])),v=(k,p,Y)=>[p[0],Y,p[1]],Q=(k,a,b,c,d,ti)=>{quad(k,a,b,c,d,ti);quad(k,b,a,d,c,ti)};
  Q('#f0eeea',v(0,a,b1),v(0,b,b1),v(0,b,b2),v(0,a,b2),LISO);Q('#dedcd6',v(0,a,b1),v(0,b,b1),v(0,d,b1),v(0,c,b1),CONC);Q('#b5b2a8',v(0,a,b2),v(0,b,b2),v(0,d,b2),v(0,c,b2),CONC)}
 /* columnas estriadas */
 for(const[a,b]of[[1.1,1.1],[4.8,.35],[8.6,.35],[12.6,.35],[.35,4.8],[.35,8.6],[.35,12.2],[.35,15.4]]){const w=P(a,b),F=pu_F(w[0],w[1],0,y);F.p(TUBO,'#eceae4',0,H/2-.1,0,.44,H-.2,.44,0,0,PANE);F.p(TUBO,'#dedcd4',0,.14,0,.62,.28,.62,0,0,CONC);F.p(TUBO,'#dedcd4',0,H-.36,0,.58,.22,.58,0,0,CONC);F.ch(0,0,.46,.46)}
 /* valla azul claro sobre el alero, en diagonal hacia el cruce */
 {const w=P(2.6,2.6),g=Math.atan2(E.p.n[0]+E.q.n[0],E.p.n[1]+E.q.n[1]),F=pu_F(w[0],w[1],g,y+H+.55);bt_cj(F,'#8fb8cc',0,1.35,-.12,8.2,2.7,.16);F.l('Y PARTES',4.6,.8,'#8fc3dc','#f3f7f8',1.2,2.05,0);F.l('CRÉDITOS',2.6,.5,'#7fb890','#f3f7f8',-2.3,.9,0);NV=2;for(let i=0;i<4;i++){const a=-3.4+i*.75;bt_cj(F,'#1f2a36',a,1.85,.02,.4,.85,.05);bt_cj(F,['#5fa8d8','#e8a86a','#7fc38a','#b88ad0'][i],a,1.87,.05,.34,.74,.02)}for(let i=0;i<4;i++)bt_cj(F,'#f3f7f8',.6+i*1.05,.85,.02,.8,.16,.02);NV=0;for(const e of[-3.9,-1.3,1.3,3.9])F.p(pu_PALO,'#8d9296',e,1.1,-.9,.07,2.6,.07,0,.6);for(const e of[-2.6,2.6]){bt_cj(F,'#3a4145',e,2.95,.5,.3,.12,.2);bt_cj(F,'#3a4145',e,2.8,.2,.05,.05,.7)}}}
const BT_R='#9c1736',BT_RO='#7a1626';
function bt_lider(){const E=BT_L,[y,yb]=bt_y(E),h=5,y0=yb-y,GR='#8f9299';bt_choca(E);bt_cuerpo(E,y,yb,h,GR,'#9ba09f',.4);
 const A=bt_cara(E,0,y),B=bt_cara(E,1,y);
 bt_pared(A,y0,{h,col:GR,zh:.3,f:[{k:'abierto',s:1.1,w:4.2,h:2.75,m:'viveres',pared:'#eceae4'}]});
 bt_pared(B,y0,{h,col:GR,f:[{k:'abierto',s:1,w:3.6,h:2.75,m:'viveres',pared:'#eceae4'},{k:'vidrio',s:5.3,w:3.6,h:2.75},{k:'abierto',s:9.6,w:4.4,h:2.75,m:'viveres',pared:'#eceae4'}]});
 for(const C of[A,B]){const{F,W,a,izq}=C,q=(s,w)=>a(s,w)-W/2+w/2;
  /* franja y toldo corrido color vino */
  bt_cj(F,BT_R,0,4.35,.12,W+.3,1.75,.28,LISO);bt_cj(F,cr_osc(BT_R,.2),0,5.28,.1,W+.4,.14,.4);for(let i=0;i<4;i++)bt_cj(F,cr_osc(BT_R,.35),q(7.6+i*1.4,1.1),4.75,.27,1.1,.14,.02);
  const n=Math.round(W/1.4);for(let i=0;i<n;i++){const u=-W/2+i*W/n,v=u+W/n,k=i%2?BT_R:cr_cla(BT_R,.06);F.q(k,[u,2.95,1.25],[v,2.95,1.25],[v,3.5,.26],[u,3.5,.26],LISO);F.q(cr_osc(k,.3),[u,3.48,.26],[v,3.48,.26],[v,2.93,1.25],[u,2.93,1.25],LISO);F.q(cr_osc(k,.12),[u,2.68,1.27],[v,2.68,1.27],[v,2.95,1.25],[u,2.95,1.25],LISO)}
  F.l('EL LÍDER',4.4,.95,BT_R,'#f3f4f4',q(1.3,4.4),4.55,.3);F.l('MIL RAZONES PARA AHORRAR',4.2,.24,BT_R,'#f3f4f4',q(1.4,4.2),3.92,.3);
  bt_cj(F,'#a8705e',0,.04,.85,W,.1,1.7,TABL)}
 /* sobre la 15: charcuteria y viveres; sobre la carrera: televisores y sonido */
 {const{F,W,a}=A,q=(s,w)=>a(s,w)-W/2+w/2;bt_nevera(F,q(1.3,2.3),-.75,2.3);bt_mostrador(F,q(3.8,1.3),-.75,1.3);for(let i=0;i<2;i++)bt_cj(F,'#fdfcf4',q(1.6+i*1.9,1.3),2.66,-.7,1.3,.05,.12)}
 {const{F,W,a}=B,q=(s,w)=>a(s,w)-W/2+w/2;for(let i=0;i<3;i++)bt_tele(F,q(1.15+i*1.12,1),1.95,-1.55,1,i);for(let i=0;i<2;i++)bt_tele(F,q(1.4+i*1.5,1.25),1.02,-1.35,1.25,i+1);bt_bafle(F,q(4.7,.4),.5,.1);bt_bafle(F,q(9,.4),.5,-.15);bt_cj(F,'#202327',q(5.6,.6),.55,-.35,.6,1.1,.5);bt_tele(F,q(6.5,1.7),1.35,-.35,1.7,3);bt_nevera(F,q(9.8,2.2),-.75,2.2);for(let i=0;i<2;i++)bt_tele(F,q(12.2+i*.9,.8),1.75,-1.5,.8,i+2);for(const s of[.4,4.9,9.2,14.4]){bt_cj(F,'#a3a6ac',q(s,.4),1.35,1.1,.32,2.7,.32,PANE);F.ch(q(s,.4),1.1,.34,.34)}}}
/* El Castillo del Pan: casa roja de esquina, techo de zinc a cuatro aguas */
function bt_castillo(){const E=BT_P,[y,yb]=bt_y(E),h=3.4,y0=yb-y,RO=BT_RO;bt_choca(E);
 const A=bt_cara(E,0,y),B=bt_cara(E,1,y);
 bt_pared(A,y0,{h,col:RO,f:[{k:'abierto',s:1.5,w:2.3,h:2.5,m:'comida',pared:'#efe0c0'},{k:'ventana',s:9.4,w:1.4,h:1.2,y:.95,reja:'#7a1624',marco:'#7a1624'}]});
 bt_pared(B,y0,{h,col:RO,f:[{k:'abierto',s:1.7,w:2.5,h:2.5,m:'comida',pared:'#efe0c0'},{k:'puerta',s:8.1,w:1,h:2.3,tipo:'metal',col:'#e4e4e0'},{k:'ventana',s:11.4,w:1.6,h:1.2,y:.95,reja:'#7a1624',marco:'#7a1624'}]});
 for(const[i,C]of[A,B].entries()){const{F,W,a}=C,q=(s,w)=>a(s,w)-W/2+w/2,s0=i?1.5:1.3,w=i?2.9:2.7;for(let j=0;j<5;j++){const u=q(s0,w)-w/2+j*w/5,v=u+w/5;F.q('#b8263c',[u,2.45,1.05],[v,2.45,1.05],[v,2.85,.03],[u,2.85,.03],LISO);F.q('#7a1624',[u,2.84,.03],[v,2.84,.03],[v,2.44,1.05],[u,2.44,1.05],LISO);F.q('#a31f33',[u,2.25,1.06],[v,2.25,1.06],[v,2.45,1.05],[u,2.45,1.05],LISO)}
  if(!i){F.l('EL CASTILLO DEL PAN',3.1,.36,BT_RO,'#f3eee4',q(6.7,3.1),2.6,.05);bt_mostrador(F,q(1.7,1.9),-.6,1.9)}else F.l('Crem Helado',1.5,.5,BT_RO,'#f3eee4',q(5.6,1.5),1.7,.05);bt_cj(F,'#8d3a2f',0,.03,.85,W,.08,1.7,TABL)}
 A.F.l('TORTAS',1.2,.4,BT_RO,'#f3eee4',A.a(.15,1.2)-A.W/2+.6,1.75,.05);A.F.l('PUDINES',1.2,.4,BT_RO,'#f3eee4',A.a(.15,1.2)-A.W/2+.6,1.15,.05);
 /* techo */
 const o=.9,q=(a,b,Y)=>{const w=E.w(a,b);return[w[0],y+Y,w[1]]},W1=E.W1,W2=E.W2,m=W1/2,c=['#7a3038','#6d2a32','#7a3038','#6d2a32'],P=[q(-o,-o,h-.1),q(W1+.2,-o,h-.1),q(W1+.2,W2+.2,h-.1),q(-o,W2+.2,h-.1)],t1=q(m,m,h+2.1),t2=q(m,W2-m,h+2.1),d=(k,...v)=>{v.length===3?(tri(k,v[0],v[1],v[2],ZINC),tri(k,v[1],v[0],v[2],ZINC)):(quad(k,...v,ZINC),quad(k,v[1],v[0],v[3],v[2],ZINC))};d(c[0],P[0],P[1],t1);d(c[1],P[1],P[2],t2,t1);d(c[2],P[2],P[3],t2);d(c[3],P[3],P[0],t1,t2);
 {const L=E.L;for(const[i,j]of[[1,2],[2,3]]){const a=[L[i][0],yb,L[i][1]],b=[L[j][0],yb,L[j][1]],e=[L[j][0],y+h,L[j][1]],f=[L[i][0],y+h,L[i][1]];quad(RO,a,b,e,f,LISO);quad(RO,b,a,f,e,LISO)}}
 for(const s of[7,10.4,13.6]){const w=E.w(-1.2,s);pu_arbol(w[0],w[1],.62,false,['#3f6b36','#4a7638','#38602f'],false);choca(w[0],w[1],.3,.3);SOMBRAS.push([w[0],w[1],1.8])}}
/* vitrinas de Electronica Audio TV y Sumergete Swimwear sobre las casas de 23-casas-calle15-c.js */
function bt_vitrinas(){const o=CASAS.find(o=>o.n==='Electrónica Audio TV'),b=CASAS.find(o=>o.n==='boutique Sumérgete Swimwear');
 if(o){const s=cr_sitio(o),F=pu_F(s.x,s.z,s.r,cr_nivel(s)[0]+.12),x=-o.w/2;bt_tele(F,x+.75,1.75,-1.6,.8,0);bt_tele(F,x+1.65,1.75,-1.6,.8,1);bt_tele(F,x+1.2,1.1,-1.5,1,2);bt_bafle(F,x+2.15,-.7);bt_cj(F,'#202327',x+.5,.4,-.6,.45,.8,.4)}
 if(b){const s=cr_sitio(b),F=pu_F(s.x,s.z,s.r,cr_nivel(s)[0]+.12),x=-b.w/2,e=b.f.find(e=>e.k==='abierto');bt_mani(F,x+e.a+1.75,-.35,'#1f2a3a','#1f2a3a');bt_mani(F,x+e.a+.55,-.6,'#2f9d9a','#2f9d9a');bt_mani(F,x+e.a+1.2,-1.1,'#d8508a','#d8508a');cr_v(F,'#c9dde0',x+e.a,x+e.a+.95,.05,2.2,.02,VIDR);bt_cj(F,'#e9ebe8',x+e.a+.97,1.15,.03,.06,2.3,.06)}}
{const p=(E,a,b,R,f)=>OBRAS2.push([...E.w(a,b),R,f]);p(BT_H,9,13,60,bt_hotel);p(BT_C,6,7,50,bt_celulares);p(BT_L,8,7,50,bt_lider);p(BT_P,6,8,50,bt_castillo);const q=cr_punto(cr_calle('Calle 15'),515);OBRAS2.push([q.x-5,q.z+5,22,bt_vitrinas])}
