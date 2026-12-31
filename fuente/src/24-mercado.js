/* ---- Mercado Viejo (Calle 15 con Carrera 3) y El Cosechero (Calle 15 # 7-86, Tierra Grata) ----
 Fotos: Mercado Viejo Street View feb-2013 y satelite 2026; El Cosechero panoramica dic-2026 y fotos de su ficha.
 Real: bodegas azul noche, casa de dos pisos con balcon de madera, cortinas metalicas, casa amarilla de la esquina; nave de arco con celosia, columnas amarillas, cobertizo del parqueadero, mesones verdes.
 Inventado: el interior y el aviso del Mercado Viejo (la foto solo muestra el frente), y donde va cada puesto. */
PU_YA.push('mercadoviejo');LUGAR.mercadoviejo=[-237,66];LUGAR.cosechero=[34.8,340];
/* marco u,v del Mercado Viejo: u a lo largo de la Calle 15 desde la 14A, v hacia adentro */
const mv_P=(u,v)=>[-279.7+u*.9363-v*.3512,38.3+u*.3512+v*.9363],mv_BC=(s,d)=>mv_P(42.6+.9033*s-.429*d,.429*s+.9033*d);
const mv_L=[mv_P(24.3,5.25),mv_P(40.2,5.25),mv_BC(23.95,5.25),mv_P(52.6,28),mv_P(43.4,27.2)];
/* marco de El Cosechero: a hacia la derecha de quien mira la fachada, b hacia la calle */
const ec_R=Math.atan2(.688,-.726),ec_0=[-110.1+.726*216-.688*12.5,175.8+.688*216+.726*12.5],ec_w=(a,b)=>[ec_0[0]+a*Math.cos(ec_R)+b*Math.sin(ec_R),ec_0[1]-a*Math.sin(ec_R)+b*Math.cos(ec_R)];
const ec_L=[ec_w(-21.4,5.75),ec_w(21.6,5.75),ec_w(21.6,-35),ec_w(-21.4,-35)];
RESERVA.push(mv_L,ec_L);
if(typeof gp_plano==='function'){gp_plano(mv_L,alt(...mv_P(38,10)),2.5);const y=alt(...ec_w(0,4));gp_plano([ec_w(-21.4,3.2),ec_w(-10,3.2),ec_w(-10,-26),ec_w(-21.4,-26)],alt(...ec_w(-15.4,3)),3.4);gp_plano([ec_w(-9.6,3.6),ec_w(21.6,3.6),ec_w(21.6,-35),ec_w(-9.6,-35)],y,3.4)}
const mv_A=()=>{const q=mv_P(38,7.6);return pu_F(q[0],q[1],Math.atan2(.3512,-.9363),alt(...q)+.12)},mv_B=()=>{const q=mv_BC(0,5.25);return pu_F(q[0],q[1],Math.atan2(.7199,-.6946),alt(...mv_P(38,7.6))+.12)};
const ec_F=()=>pu_F(ec_0[0],ec_0[1],ec_R,alt(...ec_w(0,-3))+.1);
const MV={AZ:'#262d44',AZ2:'#2f3853',CR:'#efece2',VD:'#1f8a3c',RO:'#8e2430',AM:'#f0b51e',MA:'#8a5a3a'};
const mv_n=(a,b)=>BAJO?b:a;
const mv_c=(F,c,a,y,b,sx,sy,sz,ti=LISO,g=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,g,rx,ti);
function mv_tubo(F,A,B,g,c,G=pu_TRON){const X=B[0]-A[0],Y=B[1]-A[1],Z=B[2]-A[2],L=Math.hypot(X,Y,Z);F.p(G,c,(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2,g,L,g,Math.atan2(X,Z),Math.acos(cl(Y/L,-1,1)),LISO)}
/* lamina que se ve por los dos lados */
function mv_lam(F,c,A,B,D,E,ti=ZINC,c2='#6d6f70'){F.q(c,A,B,D,E,ti);const k=q=>[q[0],q[1]-.05,q[2]];F.q(c2,k(B),k(A),k(E),k(D),ti)}
const mv_loc=(F,a,b,g,dy=0)=>{const q=F.w(a,b);return pu_F(q[0],q[1],F.r+g,F.y0+dy)};
/* ---- mercancia ---- */
const MV_F={naranja:['#e58a1f','#d9791c','#e8a03a'],mandarina:['#f08a24','#e67a18','#d9a23a'],limon:['#5f9a34','#74a83c','#4f8a30'],tomate:['#c8321f','#d8472a','#b82a1c'],cebolla:['#8a2f55','#a03c66','#7a2849'],papa:['#c9a878','#b8966a','#d6b98c'],lulo:['#e0862c','#cf6f22','#7f8f34'],maracuya:['#d9b13a','#c9a02c','#e0c050'],remolacha:['#5a2338','#6d2c40','#4a1c2e'],aguacate:['#3f6a34','#4d7a3a','#35582c'],mango:['#d8a02c','#c8602c','#8a9a3a'],melon:['#cdbb8e','#bfae80','#d8c89c'],patilla:['#2f5f34','#3c7040','#285230'],papaya:['#d99a2c','#e0ac3c','#9aa03c'],zanahoria:['#e0701f','#d0601a','#e88434'],pepino:['#2f6a38','#3d7a40','#28582e'],yuca:['#7a5238','#8a6044','#6b4630'],name:['#6b5040','#7d6150','#5c4234'],platano:['#5f8a34','#6f9a3c','#54802e'],maduro:['#e0b52c','#d6a422','#c8921e'],calabacin:['#e8a81e','#dd9a18','#f0b838'],ahuyama:['#6f8a5c','#7d9868','#5f7a4e'],coco:['#6a4a32','#7a5a3e','#5c3e2a'],aji:['#c8321f','#3f8a34','#e0a82c']};
const MV_R={limon:.05,tomate:.06,cebolla:.06,papa:.06,melon:.12,patilla:.19,ahuyama:.17,coco:.1,aguacate:.075,mango:.08,aji:.045};
/* largos: radio y largo */
const MV_G={papaya:[.09,.17],zanahoria:[.032,.13],pepino:[.045,.15],yuca:[.055,.24],name:[.085,.2],platano:[.035,.15],maduro:[.035,.15],calabacin:[.05,.18]};
/* monton de fruta sobre un cajon w x d. n: cuantas se dibujan sobre el lomo */
function mv_pila(F,k,a,b,y,w,d,h,n){const K=MV_F[k],L=MV_G[k],r0=MV_R[k]||.065,Y=(u,v)=>y+h*(1-.75*Math.max(u*u,v*v)),m=cr_osc(K[0],.22);
 /* lomo de color para que no se vean huecos */
 const p=(u,v)=>[a+u*w/2,Y(u,v)-.03,b+v*d/2],s=.55;F.q(m,p(-s,s),p(s,s),p(s,-s),p(-s,-s),LISO);F.q(m,p(-1,1),p(1,1),p(s,s),p(-s,s),LISO);F.q(m,p(1,1),p(1,-1),p(s,-s),p(s,s),LISO);F.q(m,p(1,-1),p(-1,-1),p(-s,-s),p(s,-s),LISO);F.q(m,p(-1,-1),p(-1,1),p(-s,s),p(-s,-s),LISO);
 n=Math.round(n*mv_n(1,.27));const kx=Math.max(2,Math.round(Math.sqrt(n*w/d))),kz=Math.max(2,Math.round(n/kx)),e=Math.max(r0,Math.min(r0*(L?9:mv_n(9,3.2)),w/kx,d/kz)*(L?.3:.47));
 for(let i=0;i<kx;i++)for(let j=0;j<kz;j++){const u=((i+.5+(j%2?.22:-.22))/kx*2-1)*.92,v=((j+.5)/kz*2-1)*.92,c=pic2(K);if(L){const q=Math.max(1,e/L[0]*.62);F.p(BOL12,c,a+u*w/2,Y(u,v)+L[0]*.35,b+v*d/2,L[0]*q,L[0]*q*.9,L[1]*Math.min(q,1.35),(r2()-.5)*1.1,(r2()-.5)*.3)}else F.p(BOL12,c,a+u*w/2,Y(u,v)+e*.3,b+v*d/2,e,e*.93,e,r2()*3)}}
/* letrero de precio a mano en una varita */
function mv_precio(F,t,a,y,b,g=0,w=.42){F.p(pu_TRON,'#b9bfc0',a,y-.22,b-.01,.015,.5,.015);F.l(t,w,.24,'#fbfaf4','#c8242a',a,y+.08,b,g,'700')}
/* guacal plastico */
function mv_guacal(F,c,a,y,b,g=0,s=1){const G=mv_loc(F,a,b,g);mv_c(G,c,0,y+.14*s,0,.56*s,.27*s,.38*s);for(const h of[.05,.24])mv_c(G,cr_osc(c,.25),0,y+h*s,0,.58*s,.025,.4*s)}
/* bulto de fique o malla */
function mv_bulto(F,c,a,y,b,g,malla,s=1){const G=mv_loc(F,a,b,g);G.p(BOL12,c,0,y+.17*s,0,.27*s,.19*s,.46*s);if(malla){for(const[u,v]of[[-.1,.16],[.1,.02],[-.08,-.16],[.05,.26],[.1,-.24]].slice(0,mv_n(5,2)))G.p(BOL12,pic2(MV_F.naranja),u*s,y+.27*s,v*s,.1*s,.09*s,.1*s);G.p(BOL12,'#c8324a',0,y+.17*s,.47*s,.05,.05,.06)}else{G.p(BOL12,cr_osc(c,.3),0,y+.18*s,.45*s,.07*s,.06*s,.08*s);mv_c(G,cr_osc(c,.16),0,y+.355*s,0,.05,.012,.5*s)}}
/* racimo de platano colgado o parado */
function mv_racimo(F,a,y,b,k='platano',s=1){mv_tubo(F,[a,y+.62*s,b],[a,y-.05*s,b],.05*s,'#6f7a3e');const m=mv_n(4,2);for(let i=0;i<m;i++)for(let j=0;j<5;j++){const g=j*1.257+i*.6,R=.13*s;F.p(BOL12,pic2(MV_F[k]),a+Math.sin(g)*R,y+(.06+i*.52/m)*s,b+Math.cos(g)*R,.045*s,.13*s,.045*s,g,-.55)}}
function mv_bombillo(F,a,y,b,l=.5){F.p(pu_TRON,'#1d1f21',a,y+l/2+.06,b,.014,l,.014);F.p(TUBO,'#23262a',a,y+.07,b,.05,.08,.05);F.p(BOL12,'#fffbe0',a,y-.02,b,.062,.075,.062)}
function mv_balanza(F,a,y,b,g=0){/* de reloj, colgada de un gancho en y */const G=mv_loc(F,a,b,g);mv_tubo(G,[0,y,0],[0,y-.22,0],.015,'#8d9296');G.p(TUBO,'#c8242a',0,y-.36,0,.3,.1,.3,0,Math.PI/2);G.p(TUBO,'#f7f5ee',0,y-.36,.012,.25,.1,.25,0,Math.PI/2);mv_c(G,'#1b1d20',.02,y-.33,.068,.014,.11,.008,LISO,0,0);for(const e of[-1,1])mv_tubo(G,[0,y-.5,0],[e*.17,y-.86,0],.01,'#8d9296');G.p(TUBO,'#c5cacb',0,y-.88,0,.42,.05,.42)}
function mv_gramera(F,a,y,b,g=0){const G=mv_loc(F,a,b,g);mv_c(G,'#d8dcda',0,y+.05,0,.34,.1,.32);mv_c(G,'#aeb5b7',0,y+.12,0,.36,.025,.28);mv_c(G,'#2c3a34',0,y+.06,.163,.2,.05,.006)}
function mv_nevera(F,a,y,b,g=0,s=1,c='#f4f5f2',ab=0){const G=mv_loc(F,a,b,g);mv_c(G,c,0,y+.2*s,0,.62*s,.4*s,.44*s);if(ab){mv_c(G,'#e8ecec',0,y+.402*s,0,.52*s,.01,.34*s);mv_c(G,c,0,y+.36*s,-.33*s,.66*s,.07,.46*s,LISO,0,-1.15)}else{mv_c(G,'#ffffff',0,y+.43*s,0,.66*s,.07,.48*s);mv_c(G,'#c9cecd',0,y+.39*s,0,.64*s,.012,.46*s)}}
function mv_pescado(F,a,y,b,g,s=1,c){const G=mv_loc(F,a,b,g);c=c||pic2(['#9aa7ac','#b4bcbd','#7f8c86','#a8a08a']);G.p(BOL12,c,0,y,0,.055*s,.035*s,.17*s,0,0);G.p(BOL12,cr_cla(c,.45),.012*s,y-.012,.01,.045*s,.025*s,.13*s);G.t(c,[-.06*s,y,-.24*s],[.06*s,y,-.24*s],[0,y+.01,-.13*s],LISO);G.t(c,[.06*s,y,-.24*s],[-.06*s,y,-.24*s],[0,y+.01,-.13*s],LISO)}
/* pieza de carne colgada de gancho en y */
function mv_carne(F,a,y,b,t,g=0){const G=mv_loc(F,a,b,g);mv_tubo(G,[0,y+.02,0],[0,y-.12,0],.016,'#aeb5b7');
 if(t===0){/* costilla */mv_c(G,'#8f2a28',0,y-.5,0,.34,.76,.07,LISO,0,.03);for(let i=0;i<mv_n(6,3);i++)mv_c(G,'#e8c8b4',0,y-.2-i*mv_n(.11,.2),.038,.32,.035,.012)}
 else if(t===1){/* pierna */G.p(BOL12,'#96302c',0,y-.42,0,.17,.32,.14);G.p(BOL12,'#e6cdb8',.07,y-.36,.05,.1,.22,.09);mv_c(G,'#efe6d8',0,y-.74,0,.05,.14,.05)}
 else if(t===2){/* chorizos */for(let i=0;i<mv_n(7,4);i++){const u=(i/(mv_n(7,4)-1)-.5);G.p(BOL12,i%2?'#8a2f22':'#a03a28',u*.42,y-.16-.42*(1-4*u*u),0,.045,.09,.045,0,0)}}
 else{/* lomo largo */G.p(BOL12,'#a33a34',0,y-.45,0,.085,.36,.06);G.p(BOL12,'#d8b4a0',-.035,y-.5,.03,.04,.26,.04)}}
/* sombrilla de colores. deja choque pequeno en el palo */
function mv_sombrilla(F,a,b,R=1.25,h=2.15,K=['#c8242a','#f4f1ea'],y=0){F.p(pu_PALO,'#d8d4c8',a,y+(h+.4)/2,b,.045,h+.4,.045);const g=r2()*.7,q=i=>[a+Math.sin(g+i*Math.PI/4)*R,y+h,b+Math.cos(g+i*Math.PI/4)*R];for(let i=0;i<8;i++){const c=K[i%K.length],A=q(i),B=q(i+1),v=d=>[d[0],d[1]-.14,d[2]];F.t(c,A,B,[a,y+h+.42,b],LISO);F.t(cr_osc(c,.4),B,A,[a,y+h+.4,b],LISO);F.q(c,v(A),v(B),B,A,LISO);F.q(cr_osc(c,.3),v(B),v(A),A,B,LISO)}F.p(CONO,'#b9b2a4',a,y+.12,b,.5,.26,.5);F.ch(a,b,.25,.25)}
function mv_charco(F,a,b,R,y=.012){const n=9,g=r2()*6,p=i=>{const q=R*(.86+.14*Math.sin(i*2.1+g));return[a+Math.sin(i*6.283/n)*q,y,b+Math.cos(i*6.283/n)*q*.7]};for(let i=0;i<n;i++)F.t('#5d6a70',p(i),p((i+1)%n),[a,y,b],VIDR)}
/* carreta de madera con rueda de bicicleta */
function mv_carreta(F,a,b,g,ca){const G=mv_loc(F,a,b,g),M='#9a5a34';mv_c(G,M,0,.62,0,.95,.06,1.5,MADE);for(const e of[-1,1]){mv_c(G,'#b5482c',e*.47,.78,0,.05,.3,1.5,MADE);G.p(TUBO,'#1f2124',e*.56,.33,.12,.66,.05,.66,Math.PI/2,Math.PI/2);G.p(TUBO,'#9aa1a4',e*.56,.33,.12,.52,.06,.52,Math.PI/2,Math.PI/2);G.p(TUBO,'#1f2124',e*.56,.33,.12,.1,.09,.1,Math.PI/2,Math.PI/2);mv_tubo(G,[e*.36,.62,-.7],[e*.36,.8,-1.35],.05,'#7c5434');mv_c(G,'#7c5434',e*.36,.3,-.6,.05,.6,.05,MADE)}mv_c(G,'#b5482c',0,.78,.74,.95,.3,.05,MADE);mv_tubo(G,[-.45,.33,.12],[.45,.33,.12],.04,'#5a4636');
 if(ca)mv_pila(G,ca,0,0,.66,.84,1.36,.3,22);const q=F.w(a,b);choca(q[0],q[1],1.15,1.6,F.r+g)}
/* meson: frente hacia +b del marco G. bines = frutas, L largo, D fondo */
function mv_meson(F,a,b,g,L,D,B,o={}){const G=mv_loc(F,a,b,g),h=o.h||.86,c=o.c||MV.VD,N=B.length,w=L/N,in_=o.in===undefined?.12:o.in;
 if(o.palo){for(const x of[-1,1])for(const z of[-1,1])mv_c(G,'#6b4a30',x*(L/2-.06),h/2,z*(D/2-.06),.07,h,.07,MADE);mv_c(G,c,0,h-.03,0,L,.06,D,MADE);mv_c(G,'#7c5434',0,.3,0,L-.1,.04,D-.1,MADE)}
 else{mv_c(G,c,0,h/2,0,L,h,D);mv_c(G,cr_osc(c,.45),0,.05,0,L+.01,.1,D+.01);for(let i=1;i<N;i++)for(const z of[-1,1])mv_c(G,cr_osc(c,.25),-L/2+i*w,h/2+.05,z*D/2,.02,h-.1,.012)}
 B.forEach((k,i)=>{const x=-L/2+(i+.5)*w;/* cajon rojo inclinado */if(o.caj!==0){const e=o.caj||MV.RO;for(const z of[-1,1])mv_c(G,e,x,h+.07,z*(D/2-.025),w-.03,.15,.04);for(const s of[-1,1])mv_c(G,e,x+s*(w/2-.03),h+.07,0,.035,.15,D-.06)}
  if(k)mv_pila(G,k,x,0,h+.06,w-.1,D-.1,o.al||.26,o.n||30)});
 (o.pr||[]).forEach(([t,i,z=0])=>mv_precio(G,t,-L/2+(i+.5)*w,h+.66,z));const q=F.w(a,b);choca(q[0],q[1],L+.04,D+.04,F.r+g);return G}
/* prenda colgada, se ve por ambos lados */
function mv_prenda(F,a,y,b,t,c,g=0){const G=mv_loc(F,a,b,g),d=cr_osc(c,.18),v=(P,k)=>{for(let i=1;i<P.length-1;i++){const f=q=>[q[0],y+q[1],0];G.t(k,f(P[0]),f(P[i]),f(P[i+1]),LISO);G.t(d,f(P[0]),f(P[i+1]),f(P[i]),LISO)}};
 if(t===0){v([[-.2,-.62],[.2,-.62],[.2,-.02],[-.2,-.02]],c);v([[-.36,-.22],[-.2,-.28],[-.2,-.02]],c);v([[.36,-.22],[.2,-.02],[.2,-.28]],c)}else if(t===1){v([[-.34,-.95],[.34,-.95],[.15,-.4],[-.15,-.4]],c);v([[-.17,-.4],[.17,-.4],[.14,-.02],[-.14,-.02]],c)}else{v([[-.2,-.95],[-.03,-.95],[0,-.3],[-.19,-.02]],c);v([[.03,-.95],[.2,-.95],[.19,-.02],[0,-.3]],c);v([[-.19,-.02],[0,-.3],[.19,-.02]],c)}}
/* par de chancletas pegadas a un tablero que mira a +b */
function mv_chancla(F,a,y,b,c,k){for(const e of[-1,1]){F.p(BOL12,c,a+e*.055,y,b,.046,.115,.018,0,0);F.p(BOL12,k,a+e*.055,y+.03,b+.02,.036,.02,.02)}}
/* puesto de jugos: carrito, vaso y licuadora, frascos */
function mv_jugos(F,a,b,g,K){const G=mv_loc(F,a,b,g);mv_c(G,'#e9ecea',0,.62,0,1.5,.6,.62);mv_c(G,K,0,.62,.316,1.5,.44,.01);G.l('JUGOS',1.1,.3,K,'#ffffff',0,.64,.325);mv_c(G,'#c5cacb',0,.95,0,1.6,.05,.72);for(const e of[-1,1]){G.p(TUBO,'#1f2124',e*.5,.2,.18,.4,.05,.4,Math.PI/2,Math.PI/2);mv_c(G,'#8d9296',e*.68,.17,-.25,.04,.34,.04)}
 [['#e0862c',-.58],['#d8c23a',-.36],['#b8304a',-.14]].forEach(([c,u])=>{G.p(TUBO,c,u,1.13,-.1,.17,.3,.17);G.p(TUBO,'#f4f1ea',u,1.29,-.1,.18,.03,.18)});G.p(TUBO,'#2b2f33',.2,1.04,-.05,.17,.13,.17);G.p(CONO,'#d9e6e4',.2,1.2,-.05,.2,.26,.2,0,Math.PI);G.p(TUBO,'#e0862c',.2,1.16,-.05,.12,.12,.12);mv_pila(G,'naranja',.56,0,.97,.42,.5,.16,14);for(let i=0;i<mv_n(4,1);i++)G.p(TUBO,'#f4f6f4',-.5+i*.1,1.04,.24,.07,.13,.07);const q=F.w(a,b);choca(q[0],q[1],1.6,.75,F.r+g)}
/* pared con vanos: huecos [x0,x1,alto], ch en los tramos */
function mv_muro(F,c,x0,x1,b,h,V,ti=PANE,e=.18,y0=-.3){let x=x0;for(const[p,q,al]of[...V,[x1,x1,0]]){if(p>x+.02){mv_c(F,c,(x+p)/2,(h+y0)/2,b,p-x,h-y0,e,ti);F.ch((x+p)/2,b,p-x,e)}if(q>p&&al<h)mv_c(F,c,(p+q)/2,(h+al)/2,b,q-p,h-al,e,ti);x=q}}
function mv_lado(F,c,a,b0,b1,h,V=[],ti=PANE,e=.18,y0=-.3){let x=b0;for(const[p,q,al]of[...V,[b1,b1,0]]){if(p>x+.02){mv_c(F,c,a,(h+y0)/2,(x+p)/2,e,h-y0,p-x,ti);F.ch(a,(x+p)/2,e,p-x)}if(q>p&&al<h)mv_c(F,c,a,(h+al)/2,(p+q)/2,e,h-al,q-p,ti);x=q}}
const mv_piso=(F,a0,a1,b0,b1)=>{const q=F.w((a0+a1)/2,(b0+b1)/2);PISOS.push({x:q[0],z:q[1],w:(a1-a0)/2,d:(b1-b0)/2,s:Math.sin(F.r),c:Math.cos(F.r),y:F.y0})};
/* losa por cuadros para que el tono no sea parejo */
function mv_losa(F,a0,a1,b0,b1,K,y=0,paso=3){const n=Math.ceil((a1-a0)/paso),m=Math.ceil((b1-b0)/paso);for(let i=0;i<n;i++)for(let j=0;j<m;j++){const p=k=>a0+(a1-a0)*k/n,q=k=>b0+(b1-b0)*k/m;F.q(pic2(K),[p(i),y,q(j+1)],[p(i+1),y,q(j+1)],[p(i+1),y,q(j)],[p(i),y,q(j)],CONC)}}

/* ================= MERCADO VIEJO ================= */
/* nave de adelante 12 x 10.8 y galpon de atras 10 x 6 */
function mv_nave(){const F=mv_A(),A=MV.AZ,h=4.2,cu=6.5,Z=['#8f9496','#9da2a3','#84898b','#a59a8c'];
 mv_piso(F,-6,6,-10.8,2.2);mv_piso(F,-12,-2,-17.2,-10.8);mv_losa(F,-6,6,-10.8,2.2,['#a59f94','#9b958a','#aea89c']);mv_losa(F,-12,-2,-17.2,-10.8,['#9b958a','#a59f94','#918b80']);mv_c(F,'#b9b2a4',0,-.1,2.26,12.1,.2,.14,CONC);
 /* entradas por la 14A y la Carrera 3: rampa de tierra */F.q('#a99c88',[-12,0,-11.2],[-12,0,-17],[-16.8,-.09,-17],[-14.6,-.09,-11.2],CONC);F.q('#a99c88',[-2,0,-17],[-2,0,-11.2],[2.4,-.09,-11.2],[-1.7,-.09,-17],CONC);
 /* frente azul noche: porton del medio y dos vanos */
 mv_muro(F,A,-6,6,-.09,h,[[-5.2,-3.1,2.7],[-1.9,1.9,3.3],[3.1,5.2,2.7]]);F.t(A,[-6,h,0],[6,h,0],[0,cu,0],PANE);F.t(A,[6,h,-.18],[-6,h,-.18],[0,cu,-.18],PANE);
 for(const e of[-1,1]){mv_c(F,'#a9b0b2',e*4.15,2.5,.02,2.1,.36,.2,CORT);mv_c(F,MV.AZ2,e*2.5,1.65,.02,.36,3.3,.06,PANE);mv_c(F,'#1a1f30',e*2.55,.35,.012,1.2,.7,.03,PANE);mv_c(F,'#1a1f30',e*5.6,.35,.012,.8,.7,.03,PANE)}mv_c(F,'#8f979a',0,3.13,.02,3.8,.4,.26,CORT);
 F.l('MERCADO VIEJO',6.2,.9,MV.AZ,'#efece2',0,4.35,.02);
 /* lados: muro con franja de zinc para el aire */
 mv_lado(F,'#d9d3c4',5.91,-10.8,-.18,3.3);mv_lado(F,'#d9d3c4',-5.91,-7.4,-.18,3.3,[[-3.4,-1,2.6]]);for(const e of[-1,1]){mv_c(F,A,e*6.01,1.6,-5.4,.02,3.8,e>0?10.7:.01,PANE)}
 for(let i=0;i<mv_n(18,8);i++)mv_c(F,'#8d9296',5.9,3.75,-.5-i*10/mv_n(18,8),.05,.9,.05);
 mv_muro(F,'#d9d3c4',-2,6,-10.71,h,[]);F.t('#d9d3c4',[-6,h,-10.7],[6,h,-10.7],[0,cu,-10.7],PANE);F.t('#8c867a',[6,h,-10.8],[-6,h,-10.8],[0,cu,-10.8],PANE);mv_c(F,'#d9d3c4',-4,3.9,-10.71,4,.6,.18,PANE);
 for(const a of[-6,-2]){mv_c(F,'#c9c2b4',a,2,-10.7,.3,4.1,.3,CONC);F.ch(a,-10.7,.32,.32)}
 /* techo a dos aguas con laminas y dos tejas de luz */
 const n=5;for(let i=0;i<n;i++)for(const e of[-1,1]){const p=k=>.55-11.8*k/n,c=i===2?'#dfe6e2':pic2(Z),y=h-.14,X=e*6.55,E=[X,y,p(i)],D=[X,y,p(i+1)],U=[0,cu,p(i+1)],V=[0,cu,p(i)];e>0?mv_lam(F,c,E,D,U,V,ZINC,i===2?'#e8efe8':'#77706a'):mv_lam(F,c,D,E,V,U,ZINC,i===2?'#e8efe8':'#77706a')}
 F.p(prisma,'#8d8a86',0,cu-.03,-5.35,.5,.14,11.8,0,0,ZINC);
 /* cerchas de madera */for(const b of[-2.6,-5.4,-8.2]){mv_c(F,'#5c4634',0,h-.05,b,11.8,.14,.1,MADE);for(const e of[-1,1]){mv_tubo(F,[e*5.9,h,b],[0,cu-.12,b],.13,'#5c4634');mv_tubo(F,[e*2.9,h,b],[e*2.2,5.5,b],.09,'#5c4634')}mv_c(F,'#5c4634',0,5.3,b,.1,2.3,.1,MADE)}
 for(const e of[-1,1])for(const u of[2,4])mv_c(F,'#6b523c',e*u,cu-u*.36-.13,-5.4,.08,.08,10.6,MADE);
 /* galpon de atras: media agua sobre postes */
 {const y=b=>3.95+(b+10.7)*.16;for(let i=0;i<4;i++){const p=k=>-12.4+10.8*k/4,c=i===2?'#dfe6e2':pic2(Z);mv_lam(F,c,[p(i+1),y(-17.7),-17.7],[p(i),y(-17.7),-17.7],[p(i),y(-10.6),-10.6],[p(i+1),y(-10.6),-10.6],ZINC,i===2?'#e8efe8':'#77706a')}
  for(const b of[-12.6,-14.8,-16.9])mv_c(F,'#5c4634',-7,y(b)-.11,b,10.6,.1,.08,MADE);for(const a of[-12,-7,-2])for(const b of[-13.9,-17.1]){if(a===-7&&b<-15)continue;F.p(pu_PALO,'#6b4a30',a,1.7,b,.16,3.5,.16,0,0,CORTEZA);F.ch(a,b,.22,.22)}
  mv_muro(F,'#a8a298',-12,-2,-17.2,2.6,[],LADR);mv_muro(F,'#a8a298',-12,-6,-10.75,3.9,[],LADR)}
 /* bodega vecina, azul, con franja de zinc y puerta blanca de reja */
 {const a=9.75,w=7.3,d=5,H=4.7;F.p(pu_MURO,A,a,H/2-.2,-d/2,w,H+.4,d,0,0,PANE);mv_c(F,MV.AZ2,a,H+.02,-d/2,w+.12,.14,d+.12,CONC);F.ch(a,-d/2,w,d);mv_c(F,'#9aa09c',a,3.75,.02,w-1,.6,.05,ZINC);mv_c(F,'#1a1f30',a,.35,.012,w,.7,.03,PANE);pu_panel(F,'#e4e6e2',a-1.6,1.1,.03,1.1,2.2,LISO);for(let i=0;i<5;i++)mv_c(F,'#aeb5b7',a-2.05+i*.22,1.75,.05,.02,.7,.02);mv_c(F,'#aeb5b7',a-1.6,1.4,.05,1.05,.03,.02);pu_panel(F,'#8f979a',a+1.6,1.35,.03,2.6,2.7,CORT);mv_c(F,'#7d8280',a+1.6,2.78,.12,2.8,.26,.26);
  mv_losa(F,6,13.4,0,2.2,['#a59f94','#9b958a'],-.02);for(let i=0;i<4;i++)mv_c(F,pic2(['#c98d54','#b87c46','#d8a86a']),a-3+i*.42,.16+(i%2)*.02,.35+(i%2)*.1,.4,.34,.32,LISO,r2())}
 /* bombillos y cables */for(const b of[-1.6,-4,-6.7,-9.4])for(const a of[-3.6,3.6])mv_bombillo(F,a,2.75,b,1.25);for(const a of[-9.6,-4.6])mv_bombillo(F,a,2.45,-14.1,.75);
 mv_charco(F,-2.4,-2.7,.8);mv_charco(F,2.3,-6.4,.55);mv_charco(F,-6.8,-14.2,.7);mv_charco(F,1.2,1.4,.6)}
/* carnes, pescado, queso y viandas de la nave */
function mv_puestos1(){const F=mv_A();
 /* carniceria a lo largo del muro +a */
 for(const[b,L,t]of[[-3.1,3.9,'CARNES'],[-7.9,4.4,'CERDO Y RES']]){mv_c(F,'#eceeea',4.1,.45,b,.75,.9,L);mv_c(F,'#c23a33',3.72,.45,b,.02,.42,L);mv_c(F,'#d8dcda',4.1,.93,b,.82,.06,L+.06);F.ch(4.1,b,.82,L);
  mv_c(F,'#c5cacb',3.95,2.55,b,.05,.05,L);for(const e of[-1,1])mv_c(F,'#c5cacb',3.95,1.75,b+e*L/2,.05,1.65,.05);const n=mv_n(7,5);for(let i=0;i<n;i++)mv_carne(F,3.95,2.52,b-L/2+.4+i*(L-.8)/(n-1),[0,3,1,2,0,1,3][(i+(L>4?2:0))%7],-Math.PI/2);
  for(let i=0;i<mv_n(7,4);i++)F.p(BOL12,pic2(['#a33a34','#8f2a28','#b8504a']),4.1+(r2()-.5)*.3,1.0,b-L/2+.35+i*.45,.16,.06,.13,r2()*3);F.p(TUBO,'#c9a27a',4.3,1.05,b+L/2-.35,.42,.18,.42);mv_c(F,'#c5cacb',4.3,1.17,b+L/2-.35,.04,.02,.3,LISO,.6);mv_gramera(F,4.2,.96,b-L/2+.3,-Math.PI/2);F.l(t,2,.4,'#c23a33','#ffffff',5.8,2.95,b,-Math.PI/2)}
 mv_balanza(F,3.75,2.52,-5.35,-Math.PI/2);
 /* mosaico blanco detras */mv_c(F,'#e8ece8',5.8,1.1,-5.6,.03,2.2,9.4,TABL);
 /* pescado sobre hielo */{const b=-5.1,L=2.9;mv_c(F,'#5f8fa3',-4.2,.4,b,.9,.8,L,TABL);mv_c(F,'#e6eef0',-4.2,.86,b,.96,.14,L+.04);F.ch(-4.2,b,.96,L);for(let i=0;i<mv_n(16,6);i++)F.p(BOL12,pic2(['#f2f8fa','#dfeef4','#ffffff']),-4.2+(r2()-.5)*.7,.95,b+(r2()-.5)*(L-.3),.16,.06,.16,r2()*3);for(let i=0;i<mv_n(16,8);i++)mv_pescado(F,-4.38+(i%2)*.36,1.02+r2()*.02,b-L/2+.25+(i>>1)*(L-.45)/mv_n(7,3),Math.PI/2+(r2()-.5)*.4,1.15);
  mv_balanza(F,-3.85,2.5,b+.9,Math.PI/2);mv_c(F,'#5c4634',-3.85,2.52,b+.9,.05,.05,.5);mv_tubo(F,[-3.85,2.5,b+.9],[-3.85,4.1,b+.9],.02,'#8d9296');F.l('PESCADO FRESCO',2.2,.4,'#1f5f8a','#ffffff',-5.8,2.35,b,Math.PI/2);for(const[z,s]of[[-6.95,1.1],[-6.95,1]])mv_nevera(F,-5.3+(s>1?0:.75),0,z,.1,s,'#f4f5f2',s>1);mv_precio(F,'BOCACHICO',-4,1.35,b-.9,Math.PI/2,.5)}
 /* queso costeno, a la entrada */{const G=mv_loc(F,-4.35,-.95,0);/* mesa contra el vano */mv_c(G,'#f0ece0',0,.42,-.15,1.5,.84,.6,TABL);mv_c(G,'#5f8a3a',0,.852,-.15,1.4,.012,.52);for(let i=0;i<3;i++){mv_c(G,pic2(['#fbfaf0','#f4f1e2','#fdfcf6']),-.45+i*.42,1,-.15,.34,.26,.38,LISO,(r2()-.5)*.2)}mv_c(G,'#fbfaf0',-.03,1.2,-.17,.3,.14,.32,LISO,.2);mv_c(G,'#c5cacb',.6,.88,.02,.05,.015,.3,LISO,.4);mv_precio(G,'QUESO COSTEÑO',-.05,1.62,-.3,0,.62);F.ch(-4.35,-1.1,1.5,.6)}
 /* isla de viandas en el medio */
 mv_meson(F,0,-4.9,Math.PI/2,2.6,1.5,['yuca','name'],{palo:1,c:MV.MA,caj:'#7c5434',h:.72,al:.36,n:26,pr:[['YUCA',0,.5],['ÑAME',1,.5]]});mv_meson(F,0,-7.7,Math.PI/2,2.6,1.5,['platano','maduro'],{palo:1,c:MV.MA,caj:'#7c5434',h:.72,al:.34,n:36,pr:[['PLÁTANO',0,.5]]});
 mv_c(F,'#6b4a30',0,2.45,-6.3,.06,.06,1.6,MADE);for(const e of[-1,1])mv_tubo(F,[0,2.45,-6.3+e*.7],[0,4.15,-6.3+e*.7],.02,'#8d9296');for(const b of[-5.8,-6.3,-6.8])mv_racimo(F,0,1.75,b,b===-6.3?'maduro':'platano',1.1);F.ch(0,-6.3,1.5,.4);
 for(const[a,b,g,c]of[[-1.55,-9.7,.3,'#b89a6a'],[-1.1,-9.9,-.2,'#c4a878'],[2.5,-9.9,1.4,'#b89a6a'],[1.7,-9.9,1.7,'#cbb084']])mv_bulto(F,c,a,0,b,g);mv_bulto(F,'#c4a878',-1.35,.33,-9.8,.9);mv_bulto(F,'#b89a6a',2.1,.33,-9.9,1.5);F.ch(-1.3,-9.8,1,1);F.ch(2.1,-9.9,1.4,.8);mv_racimo(F,.3,.05,-10.2);mv_racimo(F,.75,.05,-10.1,'platano',.9)}
/* ropa, chancletas y verduras del galpon */
function mv_puestos2(){const F=mv_A(),K=['#c8324a','#2f66ad','#f0c52e','#3f9a78','#f4f1ea','#e8722a','#7a3a8a','#d86a9a','#23282b','#5fa8c8'];
 /* ropa colgada en dos varas */
 for(const[b,y]of[[-16.7,2.35],[-15.75,2.0]]){mv_tubo(F,[-11.7,y,b],[-7.4,y,b],.035,'#8d9296');for(const a of[-11.6,-7.5])mv_c(F,'#8d9296',a,y/2,b,.045,y,.045);const n=mv_n(b<-16?9:11,5);for(let i=0;i<n;i++)mv_prenda(F,-11.3+i*3.5/(n-1),y,b,(i*2+(b<-16?0:1))%3,K[(i*3+(b<-16?0:4))%K.length],b<-16?(r2()-.5)*.2:1.2+(r2()-.5)*.3)}F.ch(-9.55,-16.2,4.3,1.4);
 mv_meson(F,-9.6,-14.85,0,3.4,.7,[0],{palo:1,c:'#b98a52',caj:0,h:.7});for(let i=0;i<mv_n(16,8);i++){const x=-11+(i%8)*.4;mv_c(F,K[(i*7+3)%10],x,.75+(i>>3)*.07,-14.85+(i%2)*.05,.32,.07,.42,LISO,(r2()-.5)*.2)}mv_precio(F,'BLUSAS $15.000',-9.6,1.2,-14.7,0,.7);
 /* chancletas en tablero */
 mv_c(F,'#d8c39a',-4.5,1.45,-17.05,3.8,1.9,.05,MADE);for(let j=0;j<4;j++)for(let i=0;i<mv_n(11,6);i++)mv_chancla(F,-6.2+i*3.4/(mv_n(11,6)-1),.75+j*.44,-17,K[(i*3+j)%10],K[(i+j*2+4)%10]);mv_meson(F,-4.5,-16.35,0,3.2,.7,[0],{palo:1,c:'#b98a52',caj:0,h:.55});for(let i=0;i<mv_n(10,5);i++)for(const e of[-1,1])F.p(BOL12,K[i%10],-5.9+i*.31*mv_n(1,2)+e*.055,.6,-16.35,.045,.02,.12,.1);F.l('CHANCLETAS',2,.34,'#f0c52e','#8e2430',-4.5,2.62,-17.03);
 /* verduras y frutas contra el muro */
 mv_meson(F,-9.2,-11.6,Math.PI,4.6,1.1,['tomate','cebolla','aji','pepino'],{palo:1,c:MV.MA,caj:'#7c5434',h:.75,n:24,pr:[['TOMATE',0,.3],['CEBOLLA',1,.3]]});
 mv_meson(F,-3.6,-14,Math.PI/2,1.9,1.05,['mango','aguacate'],{palo:1,c:MV.MA,caj:'#7c5434',h:.75,n:24,pr:[['AGUACATE',1,.3]]});
 for(const[a,b,c]of[[-6.4,-11.35,'#1f6b46'],[-6.4,-11.35,'#8e2430']])mv_guacal(F,c,a,c==='#8e2430'?.28:0,b,.1);F.ch(-6.4,-11.35,.6,.45);
 /* patio de la Carrera 3: cocos y patillas bajo sombrilla */
 mv_sombrilla(F,-13.6,-13.2,1.1,2.1,['#2f66ad','#f0c52e'],-.05);mv_pila(F,'patilla',-14.3,-12.2,0,1.2,1,.3,8);mv_pila(F,'coco',-13.2,-12,0,.8,.8,.24,12);F.ch(-13.9,-12.1,2,1)}
/* andén, plazoleta de los jugos y calle */
function mv_afuera(){const F=mv_A(),B=mv_B();
 ho_losa(B,-8,.6,-4.6,.05,'#a59f94',CONC,.05,2.2);
 mv_sombrilla(F,-4.2,1.35,1.2,2.2,['#c8242a','#f4f1ea']);mv_meson(F,-4.2,.95,0,1.7,.8,['naranja','limon'],{palo:1,c:MV.MA,caj:'#7c5434',h:.7,n:20,pr:[['NARANJA',0,.2]]});
 mv_sombrilla(F,4.2,1.35,1.2,2.2,['#1f8a5b','#f0c52e']);mv_nevera(F,3.6,0,1.1,0,1.1);mv_nevera(F,4.4,0,1.1,.2,1,'#f4f5f2',1);for(let i=0;i<4;i++)mv_pescado(F,4.28+i*.09,.42,1.1,(r2()-.5)*.3,.9);F.ch(4,1.1,1.6,.5);
 for(const[a,b,g,y,m]of[[2.5,.45,.2,0,1],[2.95,.45,-.1,0,1],[2.7,.45,.1,.33,1],[-2.5,.4,.1,0,0],[-2.95,.42,-.15,0,0]])mv_bulto(F,m?'#d8762a':'#c4a878',a,y,b,g,m);F.ch(2.7,.45,1,.9);F.ch(-2.7,.4,1,.9);
 /* jugos: dos sombrillas en la plazoleta, entre la nave y la casa */
 {const p=(s,d)=>[-s,-d];for(const[s,d,g,K,C]of[[4.9,.2,.2,'#e0701f',['#e8722a','#f4f1ea']],[7,2.5,0,'#2f8a4a',['#3f9a55','#f0c52e']]]){const[a,b]=p(s,d);mv_jugos(B,a,b,g,K);mv_sombrilla(B,a-.6,b-.6,1.35,2.2,C);if(d>1)for(const e of[-1,1])pu_silla(B,a+e*.8,b+1.15,Math.PI+e*.4,PU_PL[(s*3+e+1|0)%5],0)}}
 mv_carreta(F,8.6,1.25,1.45,'ahuyama');F.l('SE VENDE HIELO',1.2,.3,'#f4f5f2','#1f5f8a',5.65,1.5,.03);
 for(let i=0;i<mv_n(14,5);i++){const a=-6+r2()*14;mv_c(F,pic2(['#d8d4c8','#6f8a3e','#c98d54','#e8e4da','#8fa84a']),a,.012,.3+r2()*1.7,.12+r2()*.12,.008,.08+r2()*.1,LISO,r2()*3)}}
/* casa de balcon, bodega de cortinas y casa amarilla de la esquina */
function mv_casas(){const F=mv_B(),A=MV.AZ;
 /* dos pisos, a -8 .. -14.6 */
 {const a=-11.3,w=6.6,d=8,h=3.7,y2=4.05;F.ch(a,-d/2,w,d);mv_losa(F,a-w/2,a+w/2,0,.02,['#b56a4c'],0);F.p(pu_MURO,A,a,h/2-.2,-d/2-.6,w,h+.4,d-1.2,0,0,PANE);/* muro de abajo con tres locales abiertos */
  mv_muro(F,A,a-w/2,a+w/2,-.09,h,[[a-2.9,a-1.6,2.3],[a-.95,a+.85,2.4],[a+1.45,a+2.75,2.4]].map(v=>v),PANE,.18,0);for(const[x,q,m]of[[-2.25,1.3,3],[-.05,1.8,1],[2.1,1.3,2]]){pu_panel(F,'#d8ccb8',a+x,1.2,-1.17,q+.3,2.4,ESTA,.6);F.q('#c9c4b8',[a+x-q/2,.012,0],[a+x+q/2,.012,0],[a+x+q/2,.012,-1.2],[a+x-q/2,.012,-1.2],TABL,[1,1,.6,.6]);for(let i=0;i<m+1;i++)mv_c(F,pic2(['#c8324a','#2f66ad','#f0c52e','#f4f1ea']),a+x-q/2+.25+i*.32,.3+(i%2)*.1,-.8,.28,.6,.3)}
  for(const[x,q]of[[-2.1,1.2],[.1,1],[2.1,1.25]]){mv_c(F,'#1b1d20',a+x,3.05,.012,q,.34,.02);for(let i=0;i<=8;i++)mv_c(F,'#e4e6e2',a+x-q/2+i*q/8,3.05,.03,.02,.34,.02);for(const e of[-1,1])mv_c(F,'#e4e6e2',a+x,3.05+e*.18,.03,q+.04,.035,.03)}
  mv_c(F,'#d9d6cc',a,h+.16,-d/2+.5,w+.5,.24,d+1,CONC);/* balcon: antepecho de bloque calado, blanco gastado */mv_c(F,'#dcd9cf',a,y2+.32,.9,w+.3,.5,.12,LADR);mv_c(F,'#e9e6dc',a,y2+.92,.9,w+.3,.09,.14,CONC);mv_c(F,'#e9e6dc',a,y2+.72,.9,w+.3,.06,.1,CONC);for(const e of[-1,1]){mv_c(F,'#dcd9cf',a+e*(w/2+.1),y2+.32,-.2,.12,.5,2.2,LADR);mv_c(F,'#e9e6dc',a+e*(w/2+.1),y2+.92,-.2,.14,.09,2.2,CONC);mv_c(F,'#f0ede4',a+e*(w/2+.05),y2+1.35,.88,.2,2.7,.2,CONC)}
  F.p(pu_MURO,'#c9a878',a,y2+1.3,-d/2-.65,w,2.7,d-1.3,0,0,MADE);pu_puerta(F,a+.3,-1.3,'#5a3a24',.95);for(const x of[-2,2.2])pu_ventana(F,a+x,y2+1.35,-1.3,1.3,1.1,true,'#6b3f22');
  {const G=mv_loc(F,a+.3,-1.28,0,y2);mv_c(G,'#5a3a24',0,1.05,.02,1,2.1,.05,MADE)}
  /* techo de dos aguas con el triangulo a la calle, forro de madera por debajo */{const h1=y2+2.65,c1=h1+1.75,W=w/2+.75;for(const e of[-1,1]){const E=[a+e*W,h1-.2,1.6],D=[a+e*W,h1-.2,-d-.2],U=[a,c1,-d-.2],V=[a,c1,1.6];e>0?mv_lam(F,'#a4492f',E,D,U,V,TEJA,'#8a5a34'):mv_lam(F,'#94402a',D,E,V,U,TEJA,'#8a5a34');const k=(p,s)=>[p[0],p[1]+s,p[2]+.01];e>0?F.q('#8e2f26',k(E,-.22),k(E,.03),k(V,.03),k(V,-.22),LISO):F.q('#8e2f26',k(E,.03),k(E,-.22),k(V,-.22),k(V,.03),LISO);if(e>0)F.q('#8e2f26',k(V,-.22),k(E,-.22),k(E,.03),k(V,.03),LISO)}F.t('#9a6538',[a-w/2,h1,-1.28],[a+w/2,h1,-1.28],[a,c1-.15,-1.28],MADE)}
  for(const[x,s]of[[-2.2,.42],[-.6,.48],[1.7,.4]]){F.p(TUBO,'#a4492f',a+x,y2+.15,.45,.4,.36,.4);F.ma(a+x,y2+1.15,.5,s,pic2(['#4a6b36','#5b7d3c']),mv_n(5,3))}
  for(let i=0;i<3;i++)mv_bulto(F,i<2?'#e8e6dc':'#c8324a',a+2.75-(i%2)*.1,i*.3,.35,.3+i*.2,0,.85);pu_silla(F,a-.55,.45,.2,'#f4f4f0',0);mv_c(F,'#d8dcda',a+1.15,1.7,.05,.3,.36,.12);F.ch(a+2.7,.35,.7,.6)}
 /* un piso, cortinas metalicas y ventana de rombos: a -14.6 .. -18.6 */
 {const a=-16.6,w=4,d=6.6,h=3.6;F.ch(a,-d/2,w,d);F.p(pu_MURO,A,a,h/2-.2,-d/2,w,h+.4,d,0,0,PANE);mv_c(F,'#cfccc2',a,h+.1,-d/2+.3,w+.05,.24,d+.7,CONC);mv_c(F,'#1a1f30',a,.3,.012,w,.6,.03,PANE);for(const x of[-1.35]){pu_panel(F,'#d8dcda',a+x,1.15,.02,1.15,2.3,CORT);mv_c(F,'#aeb5b7',a+x,2.38,.1,1.25,.24,.22)}pu_panel(F,'#d8dcda',a-.05,1.15,.02,1.05,2.3,CORT);mv_c(F,'#aeb5b7',a-.05,2.38,.1,1.15,.24,.22);
  pu_panel(F,'#2a3a4a',a+1.25,1.45,.02,1.1,1.5,ESTA);for(let i=0;i<6;i++)for(const e of[-1,1])cr_b(F,a+1.25+e*(-.55+i*.22-.1),.72,a+1.25+e*(-.55+i*.22+.1),2.18,.05,.018,'#d8dcda');for(const x of[-1.2,1])mv_c(F,'#9aa09c',a+x,3.05,.02,1.6,.42,.05,ZINC)}
 /* casa amarilla de la esquina: a -18.6 .. -23.9 */
 {const a=-21.25,w=5.3,d=5.5,h=3.1;F.ch(a,-d/2,w,d);const Y='#e2a62c';F.p(pu_MURO,'#e6e4da',a,h/2-.2,-d/2,w,h+.4,d,0,0,PANE);mv_c(F,'#2f6fc0',a,h+.1,-d/2+.4,w+.5,.2,d+1.2,CONC);mv_c(F,'#2f6fc0',a,2.45,.35,w,.09,.7,LISO,0,.25);
  for(const[x,q,c]of[[-1.9,1,'#1f7a5a'],[-.55,1,'#1b2a33'],[.8,1,'#1b2a33'],[2,.85,'#2f4f9a']]){pu_panel(F,c,a+x,1.1,.02,q,2.2,c==='#1b2a33'?ESTA:MADE);pu_marco(F,a+x,1.1,0,q,2.2,.08,.06,'#e6e4da',PANE,false)}
  const y=h+.2;F.p(pu_MURO,Y,a+.6,y+1.35,-d/2-.1,w-1.2,2.7,d-.2,0,0,PANE);F.p(pu_MURO,Y,a-2.05,y+1.35,-d/2-.9,1.2,2.7,d-1.8,0,0,PANE);for(const x of[-.3,1.9])pu_ventana(F,a+x,y+1.45,-.2,1.1,1.1,true,'#6b3f22');mv_c(F,'#6b3f22',a-2.05,y+1.05,-1.78,.85,2.1,.05,MADE);for(let i=0;i<=6;i++)mv_c(F,'#6b3f22',a-2.6+i*.2,y+.48,.05,.035,.9,.035);mv_c(F,'#6b3f22',a-2,y+.95,.05,1.35,.06,.07);mv_c(F,Y,a-2.58,y+1.35,.03,.14,2.7,.14,PANE);
  /* techo a dos aguas eternit */{const h1=y+2.7,W=w/2+.45,p=[[.75,h1-.2],[-d/2,h1+1],[-d-.4,h1-.2]];mv_lam(F,'#a8a598',[a-W,p[0][1],p[0][0]],[a+W,p[0][1],p[0][0]],[a+W,p[1][1],p[1][0]],[a-W,p[1][1],p[1][0]],ZINC,'#8f7a5c');mv_lam(F,'#9a978a',[a+W,p[2][1],p[2][0]],[a-W,p[2][1],p[2][0]],[a-W,p[1][1],p[1][0]],[a+W,p[1][1],p[1][0]],ZINC,'#8f7a5c');for(const e of[-1,1]){const x=a+e*(w/2-.0),v=[[x,h1,-.2],[x,h1,-d],[x,h1+.95,-d/2]];e>0?F.t(Y,v[0],v[1],v[2],PANE):F.t(Y,v[1],v[0],v[2],PANE)}}
  /* costado de la Carrera 3 */for(const b of[-1.5,-3.8]){F.p(UNO,'#23323a',a-w/2-.01,y+1.45,b,.04,1.1,1);F.p(UNO,'#23323a',a-w/2-.01,1.5,b,.04,1,1)}F.l('JtoroBBQ',2.6,.5,'#23282b','#f0b51e',a+.4,2.86,.1)}
 mv_losa(F,-23.9,-8,.02,.9,['#b56a4c','#a9604a','#bd7455'],-.02,1.6)}

/* ================= EL COSECHERO ================= */
const ec_W=9.25,ec_Y=4.4,ec_S=4,ec_arc=a=>{const R=(ec_W*ec_W+ec_S*ec_S)/(2*ec_S);return ec_Y+ec_S-R+Math.sqrt(R*R-a*a)};
function ec_aviso(F,a,y,b,w,h){/* letrero sencillo: ovalo verde con el nombre */mv_c(F,'#c3d96a',a,y,b,w,h,.12);const n=mv_n(22,12),p=(i,k,z)=>[a+Math.cos(i*6.283/n)*w*k,y+Math.sin(i*6.283/n)*h*k,b+z];for(let i=0;i<n;i++){F.t('#e9f0c0',p(i,.46,.065),p(i+1,.46,.065),[a,y,b+.065],LISO);F.t('#1f6f55',p(i,.43,.075),p(i+1,.43,.075),[a,y,b+.075],LISO)}F.l('el',w*.14,h*.24,'#1f6f55','#c3d96a',a-w*.2,y+h*.2,b+.082,0,'italic 700');F.l('Cosechero',w*.66,h*.34,'#1f6f55','#dff08a',a,y-h*.05,b+.085,0,'italic 700')}
function ec_nave(){const F=ec_F(),W=ec_W,D=34,n=mv_n(14,8),X=i=>-W+2*W*i/n,m=8;
 mv_piso(F,-W,W,-D,.6);mv_losa(F,-W,W,-D,.6,['#e6dec9','#ddd4bd','#ece5d3','#d8cfb8'],0,3.2);ho_losa(F,-W-.2,17,.6,6.05,'#aaa69c',CONC,.04,2);ho_losa(F,W,17,-D,.6,'#a29e94',CONC,.045,5);ho_losa(F,17,21.5,-D,6.05,'#938f86',CONC,.035,4);
 mv_c(F,'#b9b2a4',0,-.08,.62,2*W,.18,.1,CONC);
 /* arco: lamina clara por fuera, oscura por dentro, tejas de luz */
 for(let j=0;j<m;j++){const lu=j%2===1,p=k=>.5-(D+.6)*k/m,T_=(b0,b1,c,c2)=>{for(let i=0;i<n;i++){const A=[X(i),ec_arc(X(i)),b0],B=[X(i+1),ec_arc(X(i+1)),b0],E=[X(i+1),ec_arc(X(i+1)),b1],G=[X(i),ec_arc(X(i)),b1];mv_lam(F,c,A,B,E,G,ZINC,c2)}};if(lu){T_(p(j),p(j)-1,'#e8efe8','#f4f8ee');T_(p(j)-1,p(j+1),'#c3c8c9','#4a4d50')}else T_(p(j),p(j+1),'#c9cdcd','#4a4d50')}
 for(let j=0;j<=6;j++){const b=-.4-j*5.5;for(let i=0;i<n;i++)mv_tubo(F,[X(i)*.985,ec_arc(X(i))-.2,b],[X(i+1)*.985,ec_arc(X(i+1))-.2,b],.12,'#8d9296')}
 /* muros de bloque pintado */mv_lado(F,MV.CR,-W+.1,-D,.2,ec_Y,[],CONC,.2);mv_lado(F,MV.CR,W-.1,-D,.2,ec_Y,[[-4.2,-1.4,2.9]],CONC,.2);mv_muro(F,MV.CR,-W,W,-D+.1,ec_Y,[],CONC);for(let i=0;i<n;i++){const a=X(i),b=X(i+1);F.q(MV.CR,[a,ec_Y,-D+.2],[b,ec_Y,-D+.2],[b,ec_arc(b),-D+.2],[a,ec_arc(a),-D+.2],CONC);F.q(MV.CR,[b,ec_Y,-D],[a,ec_Y,-D],[a,ec_arc(a),-D],[b,ec_arc(b),-D],CONC)}
 /* fachada: celosia de laminas entre parales, viga y columnas amarillas */
 const N=12,x=i=>-W+2*W*i/N;for(let i=0;i<N;i++){const a=x(i)+.09,b=x(i+1)-.09,t=Math.min(ec_arc(cl(a,-W,W)),ec_arc(cl(b,-W,W)))-.3,y0=ec_Y+.12;F.q('#2c2f31',[a,y0,.42],[b,y0,.42],[b,ec_arc(b)-.05,.42],[a,ec_arc(a)-.05,.42],LISO);F.q('#4a4d50',[b,y0,.38],[a,y0,.38],[a,ec_arc(a)-.05,.38],[b,ec_arc(b)-.05,.38],LISO);if(t>y0+.2){const s=mv_n(.2,.34);for(let y=y0+.08;y<t;y+=s)F.q('#8f9496',[a,y,.56],[b,y,.56],[b,y+s*.62,.46],[a,y+s*.62,.46],LISO);F.q('#b9bebf',[a,t,.5],[b,t,.5],[b,ec_arc(b)-.02,.5],[a,ec_arc(a)-.02,.5],LISO)}}
 for(let i=0;i<=N;i++){const a=cl(x(i),-W+.05,W-.05),t=Math.max(ec_arc(a),ec_Y+.2);mv_c(F,'#c9cdcd',a,(ec_Y+t)/2,.52,.12,t-ec_Y,.14)}
 mv_c(F,MV.AM,0,ec_Y-.1,.5,2*W+.2,.5,.34);mv_c(F,MV.AM,0,ec_Y-.3,-4.6,2*W-.3,.3,.24);
 for(const a of[-W+.12,-4.6,.6,4.9,W-.12]){mv_c(F,MV.AM,a,2.1,.45,.32,4.2,.34);mv_c(F,'#1f2124',a,.35,.45,.33,.12,.35);F.ch(a,.45,.36,.36);if(Math.abs(a)<8){mv_c(F,MV.AM,a,2.05,-4.6,.24,4.1,.24);F.ch(a,-4.6,.26,.26)}}
 /* cerchitas blancas bajo la viga */for(const[a,b]of[[-9,-4.6],[.6,4.9],[4.9,9]]){mv_tubo(F,[a,3.45,.3],[b,3.45,.3],.06,'#eceeea');const k=6;for(let i=0;i<k;i++)mv_tubo(F,[a+(b-a)*i/k,i%2?3.95:3.45,.3],[a+(b-a)*(i+1)/k,i%2?3.45:3.95,.3],.045,'#eceeea')}
 ec_aviso(F,-1.6,5.75,.72,4.6,1.9);
 /* baranda verde de la entrada */for(const[a,b]of[[-8.9,-4.9],[5.2,8.9]])for(const y of[.5,1])mv_tubo(F,[a,y,.1],[b,y,.1],.05,'#3f9a55');F.ch(-6.9,.1,4,.12);F.ch(7.05,.1,3.7,.12);
 /* entrepiso con baranda blanca al costado -a */
 mv_c(F,'#d8dcda',-7.7,3.12,-19,2.7,.16,27,CONC);for(let i=0;i<=5;i++){mv_c(F,'#eceeea',-6.4,1.55,-6-i*5.2,.14,3.1,.14);F.ch(-6.4,-6-i*5.2,.16,.16);mv_c(F,'#eceeea',-6.4,3.75,-6-i*5.2,.06,1.1,.06)}for(const y of[3.45,3.85,4.25])mv_c(F,'#eceeea',-6.4,y,-19,.045,.045,27);F.q('#cfd4d2',[-6.42,3.25,-32],[-6.42,3.25,-6],[-6.42,3.8,-6],[-6.42,3.8,-32],CORT);for(let i=0;i<mv_n(9,4);i++)mv_guacal(F,pic2(['#8e2430','#1f6b46','#23282b']),-7.4,3.2+(i%3)*.27,-9-Math.floor(i/3)*4,1.57);
 /* afiches de frutas y lamparas */const K=['#d8a02c','#c8322c','#6fa03c','#e0701f','#8e2430','#3f7a3a'];for(let i=0;i<8;i++){const b=-8-i*3.1;mv_c(F,K[i%6],-W+.22,2.45,b,.03,1.1,2.9);F.p(BOL12,pic2(['#f0b838','#c8321f','#5f9a34']),-W+.26,2.45,b,.02,.42,.42);F.p(BOL12,'#f4f1ea',-W+.27,2.5,b+.7,.02,.24,.24)}
 for(const b of[-3,-9.5,-16,-22.5,-29])for(const a of[-3.4,3.4]){F.p(pu_TRON,'#1d1f21',a,(ec_arc(a)+5.1)/2,b,.02,ec_arc(a)-5.1,.02);F.p(CONO,'#aeb5b7',a,5.05,b,.62,.3,.62);F.p(BOL12,'#fffdf0',a,4.88,b,.17,.1,.17)}
 /* banderines */for(const b of[-7,-13]){let p=null;for(let i=0;i<=mv_n(20,10);i++){const u=i/mv_n(20,10),a=-6+u*12,y=4.35-1.4*u*(1-u);if(p){const g=(p[0]+a)/2,c=['#f0c52e','#c8322c','#3f9a55','#2f66ad'][i%4];F.t(c,[g-.13,y,b],[g,y-.26,b],[g+.13,y,b],LISO);F.t(c,[g+.13,y,b],[g,y-.26,b],[g-.13,y,b],LISO)}p=[a,y]}}}
/* mesones verdes de la mitad de adelante */
function ec_puestos1(){const F=ec_F(),P=(t,i,z)=>[t,i,z];
 const I=(a,b,B,pr)=>{const G=mv_meson(F,a,b,Math.PI/2,4.6,1.7,B,{n:46,al:.3,pr});for(const s of[1,-1])G.l('el Cosechero',1.15,.3,MV.VD,'#f0d84a',-1.2,.5,s*.862,s>0?0:Math.PI,'italic 700')};
 I(3.1,-9.3,['mandarina','limon','aguacate'],[P('MANDARINA $3.900',0,.5),P('LIMÓN',1,.5)]);I(-1.7,-9.3,['tomate','zanahoria','pepino'],[P('TOMATE',0,.5),P('ZANAHORIA',1,.5)]);I(3.1,-15.8,['lulo','maracuya','mango'],[P('LULO',0,.5),P('MARACUYÁ',1,.5)]);I(-1.7,-15.8,['papa','cebolla','remolacha'],[P('PAPA LAVADA $2.400',0,.5),P('CEBOLLA',1,.5)]);
 /* contra el costado del entrepiso */const G=mv_meson(F,-7.6,-12.4,Math.PI/2,9,1.3,['calabacin','ahuyama','papaya','melon'],{n:22,al:.3,pr:[P('PAPAYA',2,.4),P('MELÓN',3,.4)]});G.l('el Cosechero',1.3,.32,MV.VD,'#f0d84a',0,.5,.662,0,'italic 700');
 /* arrume de naranja en malla y patilla de $18.000 */
 mv_guacal(F,'#8e2430',.1,0,-4.1,0,1.3);for(const[a,b,g,y]of[[-.5,-2.9,.3,0],[.1,-2.9,-.2,0],[.7,-2.95,.2,0],[-.3,-3.5,1.4,0],[.6,-3.5,1.7,0],[-.2,-2.95,.5,.33],[.45,-3,-.4,.33],[.1,-3.45,1.5,.33],[.15,-3.1,.9,.66]])mv_bulto(F,'#d8762a',a,y,b,g,1);F.ch(.1,-3.3,2,1.8);mv_pila(F,'patilla',2.5,-3.4,0,1.3,1.1,.34,9);mv_precio(F,'PATILLA $18.000',2.5,.85,-2.9,0,.7);F.ch(2.5,-3.4,1.3,1.1);
 /* cajas de pago */for(const a of[-3.3,-6.6]){mv_c(F,MV.VD,a,.45,-2.6,.7,.9,1.7);mv_c(F,'#c5cacb',a,.92,-2.6,.74,.05,1.74);mv_c(F,'#23282b',a,1.12,-3,.3,.32,.1,LISO,Math.PI/2);mv_gramera(F,a,.95,-2.2,Math.PI/2);F.ch(a,-2.6,.75,1.75)}
 for(let i=0;i<mv_n(3,1);i++)ho_carrito(F,6.6+i*.34,-6.2,Math.PI/2);F.ch(7,-6.2,1.5,.6);
 for(let i=0;i<mv_n(8,4);i++)mv_guacal(F,['#8e2430','#1f6b46','#23282b','#8e2430'][i%4],5.6+(i%2)*.62,(i>>1)*.27,-2.2,0);F.ch(5.9,-2.2,1.2,.4)}
/* mitad de atras: mas mesones, pina, carnes y viveres */
function ec_puestos2(){const F=ec_F();
 const I=(a,b,B,pr)=>mv_meson(F,a,b,Math.PI/2,4.6,1.7,B,{n:32,al:.3,pr});
 I(3.1,-22.3,['platano','maduro','yuca'],[['PLÁTANO',0,.5],['YUCA',2,.5]]);I(-1.7,-22.3,['name','papa','coco'],[['ÑAME',0,.5]]);mv_meson(F,-7.6,-23.2,Math.PI/2,9,1.3,['naranja','tomate','limon','aji'],{n:20,al:.28,pr:[['NARANJA',0,.4]]});
 /* pina en guacales */for(let k=0;k<2;k++)for(let i=0;i<mv_n(4,2);i++)mv_guacal(F,k?'#8e2430':'#1f6b46',2.5+i*.6*mv_n(1,2)-.2,k*.27,-28.4,0);for(let i=0;i<mv_n(12,6);i++){const a=2.2+(i%6)*.4,b=-28.55+(i/6|0)*.3,y=.66;F.p(BOL12,pic2(['#c8922c','#a87a28','#8f8a34']),a,y+.05,b,.1,.14,.1,r2()*3);for(let j=0;j<mv_n(3,2);j++)F.p(CONO,'#4f7a3a',a+(j-1)*.03,y+.26,b,.06,.2,.06,j*2,.25)}F.ch(3.3,-28.4,2.6,.6);
 /* carnes y pollo contra el muro +a: vitrinas blancas con franja roja */
 for(let k=0;k<3;k++){const b=-10.6-k*6.6,L=5.4;mv_c(F,'#eceeea',7.2,.5,b,.8,1,L);mv_c(F,'#c8242a',6.79,.72,b,.02,.14,L);F.p(UNO,'#cfe2e6',6.95,1.2,b,.03,.42,L,0,0,VIDR);mv_c(F,'#dfe5e4',7.25,1.43,b,.66,.04,L);F.ch(7.2,b,.85,L);for(let i=0;i<mv_n(9,4);i++)F.p(BOL12,k===1?pic2(['#e8c4a4','#efd2b6']):pic2(['#a33a34','#8f2a28','#c86a5e']),7.15+(i%2)*.2,1.06,b-L/2+.35+i*.58*mv_n(1,2),.17,.08,.15,r2()*3);
  /* fondo iluminado y afiche */mv_c(F,'#fbfbf6',W_(1),2.05,b,.04,1.1,L);mv_c(F,'#c8242a',W_(1)-.01,1.55,b,.04,.14,L);mv_c(F,['#a8443a','#e8c4a4','#8e2430'][k],W_(1),3.4,b,.05,1.05,L);mv_c(F,'#dfe5e4',W_(1)-.06,2.62,b,.18,.06,L);F.l(['CARNES','POLLO','FRUTAS'][k],2,.42,'#c8242a','#ffffff',W_(1)-.06,2.95,b,-Math.PI/2);for(let i=0;i<mv_n(5,2);i++)if(k<2)mv_carne(F,8.75,2.6,b-2+i,[1,3,2,0,3][i],-Math.PI/2);mv_gramera(F,7.25,1.45,b+1.6,-Math.PI/2)}
 /* bultos al fondo */for(let i=0;i<mv_n(14,7);i++)mv_bulto(F,pic2(['#c4a878','#b89a6a','#e8e6dc','#cbb084']),-3.4+(i%5)*.72+(i/5|0)*.3,(i/5|0)*.32,-32.6,1.5+(r2()-.5)*.3);F.ch(-2,-32.6,3.6,1);mv_carreta(F,2.6,-31.6,1.5,'papa');F.p(TUBO,'#2f5fa8',5.6,.45,-32.2,.6,.9,.6);F.ch(5.6,-32.2,.6,.6)}
function W_(e){return e*(ec_W-.24)}
/* cobertizo del parqueadero, postes, descargue y la iglesia de al lado */
function ec_afuera(){const F=ec_F(),x0=ec_W+.1,x1=16.6;
 for(let i=0;i<6;i++){const p=k=>3.4-36*k/6,c=pic2(['#9da2a3','#aeb3b3','#8f9496']);mv_lam(F,c,[x0,4.1,p(i)],[x1,4.75,p(i)],[x1,4.75,p(i+1)],[x0,4.1,p(i+1)],ZINC,'#6f7678')}
 for(let i=0;i<=6;i++){const b=3.1-i*5.8;mv_tubo(F,[x0,3.95,b],[x1,4.6,b],.09,'#5f6668');mv_tubo(F,[x1-.4,-.1,b],[x1-.4,4.55,b],.13,'#c5cacb',pu_PALO);F.ch(x1-.4,b,.2,.2);if(i%2===0){mv_c(F,'#fffdf0',13,4.2,b-1.5,.9,.05,.16)}}
 for(const u of[.25,.5,.75])mv_c(F,'#5f6668',x0+(x1-x0)*u,4.0+.65*u,-14.6,.07,.07,36);for(const e of[-.02,1])mv_tubo(F,[x0+(x1-x0)*e,4.05+.65*e,3.35],[x0+(x1-x0)*e,4.05+.65*e,-32.6],.08,'#2f9a78');
 for(const a of[9.9,13.3]){for(let i=0;i<5;i++)F.p(pu_PALO,i%2?'#23262a':'#f0b51e',a,.4+i*.85,3.3,.15,.85,.15);F.ch(a,3.3,.2,.2)}
 for(let i=0;i<3;i++)F.q('#f0ebdc',[10+i*2.2,-.03,-1],[10.1+i*2.2,-.03,-1],[10.1+i*2.2,-.03,-4],[10+i*2.2,-.03,-4],LISO);
 /* aviso real: parqueadero gratis; pendones en el muro */mv_c(F,'#c3d96a',12.6,1.6,-33.9,3,1.5,.06);F.l('PARQUEADERO GRATIS',2.7,.45,'#c3d96a','#1f6f55',12.6,1.75,-33.86);F.l('CLIENTES',1.8,.36,'#1f6f55','#ffffff',12.6,1.25,-33.86);for(const b of[-7.5,-10])mv_c(F,b<-8?'#c3d96a':'#23282b',ec_W+.02,2,b,.03,1.1,1);
 for(let i=0;i<mv_n(2,1);i++)ho_carrito(F,10.2+i*.36,-7,Math.PI/2);F.ch(10.4,-7,1.1,.6);for(let i=0;i<mv_n(12,5);i++)mv_guacal(F,pic2(['#8e2430','#1f6b46','#23282b']),10+(i%3)*.62,(i/3|0)*.27,-13,0);F.ch(10.6,-13,1.9,.5);mv_carreta(F,11,-18,.3,'platano');for(let i=0;i<5;i++)mv_bulto(F,'#d8762a',10.2+(i%3)*.6,i>2?.33:0,-22+(i%2)*.1,.1,1);F.ch(10.8,-22,1.8,1);
 /* tapia gris de la defensoria al otro lado del callejon */mv_lado(F,'#a29d93',21.4,-34.5,4.4,2.5,[],LADR,.2);for(let i=0;i<6;i++)mv_c(F,'#b9b4a8',21.27,1.15,4-i*7.4,.1,2.7,.4,CONC);mv_c(F,'#dfe8ea',21.26,1.6,1.4,.04,.7,1.5);F.p(UNO,'#8f979a',20.6,.9,-33,1.4,1.6,1.4,.1,0,ZINC);F.ch(20.6,-33,1.4,1.4);
 mv_charco(F,14.5,-9,1.1,-.04);mv_charco(F,18.6,-3,1.3,-.055);mv_charco(F,-3,3.6,.9,-.045);
 mv_sombrilla(F,-7.6,3.9,1.2,2.15,['#1f8a5b','#f4f1ea'],-.06);mv_jugos(F,-7.6,3.4,0,'#1f8a5b')}
function ec_iglesia(){const F=pu_F(ec_0[0],ec_0[1],ec_R,alt(...ec_w(-15.4,-3))+.08),a=-15.4,w=11.6,d=24,b0=-.6,h=3.7,su=2.5,R=(w*w/4+su*su)/(2*su),Y=x=>h+su-R+Math.sqrt(Math.max(0,R*R-(x-a)*(x-a))),n=mv_n(12,8),X=i=>a-w/2+w*i/n,B='#eef2f4',K='#2f5fb4';
 F.ch(a,b0-d/2,w,d);F.p(pu_MURO,B,a,h/2-.2,b0-d/2,w,h+.4,d,0,0,CONC);ho_losa(F,-21.4,-9.45,b0,6.05,'#b0aca2',CONC,.04,2);
 for(let i=0;i<n;i++){const p=X(i),q=X(i+1);F.q(B,[p,h,b0],[q,h,b0],[q,Y(q)+.12,b0],[p,Y(p)+.12,b0],CONC);F.q(B,[q,h,b0-d],[p,h,b0-d],[p,Y(p),b0-d],[q,Y(q),b0-d],PANE);F.q(pic2(['#b5685a','#a85f52','#c07868']),[p,Y(p),b0-.02],[q,Y(q),b0-.02],[q,Y(q),b0-d],[p,Y(p),b0-d],ZINC);mv_tubo(F,[p,Y(p)+.14,b0+.04],[q,Y(q)+.14,b0+.04],.16,'#dfe5e8')}
 mv_c(F,K,a,3.35,b0+.06,w+.05,.1,.14);mv_c(F,K,a,.35,b0+.02,w,.7,.05,PANE);for(const x of[-5.6,-2,2,5.6]){mv_c(F,B,a+x,1.7,b0+.08,.42,3.4,.18,PANE);mv_c(F,K,a+x-.26,1.7,b0+.07,.08,3.4,.16)}
 for(const x of[-3.8,3.8]){pu_panel(F,'#a9c0c8',a+x,1.75,b0+.02,2.5,1.7,VIDR);pu_marco(F,a+x,1.75,b0,2.5,1.7,.08,.08,'#ffffff',LISO);mv_c(F,'#ffffff',a+x,1.75,b0+.06,.05,1.7,.04)}pu_panel(F,'#2f4a58',a,1.25,b0+.02,2.9,2.5,VIDR);for(const x of[-1.45,0,1.45])mv_c(F,'#dfe2e0',a+x,1.25,b0+.06,.07,2.5,.05);
 F.l('Iglesia de Dios Ministerial',6.6,.55,'#eef2f4','#2f5fb4',a,3.82,b0+.03);F.p(UNO,'#2f9fb4',a,4.95,b0+.1,2.4,1.1,.16);F.l('IGLESIA',2.1,.6,'#2f9fb4','#ffffff',a,4.95,b0+.19)}

/* registro: cada pedazo por aparte */
{const m=mv_P(38,2),i=mv_P(46,20),j=mv_BC(16,10);OBRAS2.push([...m,13,mv_nave],[...mv_P(38,13),7,mv_puestos1],[...i,8,mv_puestos2],[...mv_P(40,7),10,mv_afuera],[...j,11,mv_casas],[...ec_w(0,-17),24,ec_nave],[...ec_w(0,-9),12,ec_puestos1],[...ec_w(0,-25),13,ec_puestos2],[...ec_w(14,-14),22,ec_afuera],[...ec_w(-15.4,-12),14,ec_iglesia])}
/* sitios libres para vendedores: [x,z,giro,que vende]; giro = hacia donde mira (sin, cos) */
const MERCADO=(()=>{const A=(a,b,g,n)=>{const q=mv_P(38-a,7.6-b);return[+q[0].toFixed(2),+q[1].toFixed(2),+(Math.atan2(.3512,-.9363)+g).toFixed(2),n]},B=(s,d,g,n)=>{const q=mv_BC(s,5.25+d);return[+q[0].toFixed(2),+q[1].toFixed(2),+(Math.atan2(.7199,-.6946)+g).toFixed(2),n]},C_=(a,b,g,n)=>{const q=ec_w(a,b);return[+q[0].toFixed(2),+q[1].toFixed(2),+(ec_R+g).toFixed(2),n]},H=Math.PI/2;
 return{viejo:[A(5.1,-3.1,-H,'carne'),A(5.1,-7.9,-H,'cerdo'),A(-5.2,-4.7,H,'pescado'),A(1.25,-3.1,0,'viandas'),A(-9.6,-14.1,0,'ropa'),A(-4.5,-15.6,0,'chancletas'),A(-6.2,-12.3,Math.PI,'verduras'),A(-5.45,1,.5,'naranjas'),B(4.95,1.02,.2,'jugos'),B(6.85,3.4,0,'jugos')],cosechero:[C_(8.35,-10.6,-H,'carnes'),C_(8.35,-17.2,-H,'pollo'),C_(-2.6,-2.6,-H,'caja'),C_(-5.9,-2.6,-H,'caja'),C_(.7,-9.3,H,'frutas'),C_(.7,-15.8,-H,'verduras'),C_(.7,-22.3,H,'viandas'),C_(-7.6,2.55,0,'jugos')]}})();
