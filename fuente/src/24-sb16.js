/* ---- Calle 16, sitios especiales: El Edén, D1, Jugui Frutty, Apache Store, letreros de El Ala Corrida y el lote de la loma ----
 Fotos: Street View jul-2026 y 360 de dic-2026. Letreros con letra propia, sin copiar logos. En F, a crece a la derecha de quien mira la fachada y b hacia la calle (b=f es el borde del anden) */
function c6_L(c,l,t,w,d,f){const s=cr_sitio({c,l,t,w,d,terraza:{f}});if(!s)return null;const y=cr_nivel(s)[0],P=pu_F(s.x,s.z,s.r,0),e=w/2-.02;RESERVA.push([P.w(-e,f-.1),P.w(e,f-.1),P.w(e,-d),P.w(-e,-d)]);return{F:()=>pu_F(s.x,s.z,s.r,y),s,y,w,d,f,p:(a,b)=>P.w(a,b)}}
const c6_b=(F,c,a,y,b,sx,sy,sz,ti=LISO,g=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,g,rx,ti);
/* cimiento que baja hasta el terreno, y piso que se camina */
function c6_base(L,F,h,c,ti=CONC){let lo=0;for(const a of[-1,0,1])for(const b of[L.f,0,-L.d])lo=Math.min(lo,alt(...F.w(a*L.w/2,b))-F.y0);const D=L.d+L.f;c6_b(F,c,0,(h+lo-.4)/2,(L.f-L.d)/2,L.w,h-lo+.4,D,ti);const q=F.w(0,(L.f-L.d)/2);PISOS.push({x:q[0],z:q[1],w:L.w/2,d:D/2,s:Math.sin(F.r),c:Math.cos(F.r),y:F.y0+h})}
const c6_cort=(F,c,a,y,z,w,h)=>{pu_panel(F,c,a,y+h/2,z,w,h,CORT,.9);for(const e of[-1,1])c6_b(F,'#8d9296',a+e*w/2,y+h/2,z,.07,h,.06)};
const c6_vid=(F,a,y,z,w,h,m='#dfe2e0')=>{pu_panel(F,'#33454f',a,y+h/2,z,w,h,VIDR,.8);for(const e of[-1,0,1])c6_b(F,m,a+e*w/2,y+h/2,z+.02,.06,h,.05);for(const k of[0,1])c6_b(F,m,a,y+k*h,z+.02,w+.06,.06,.05)};
const c6_est=(F,a,y,z,w,h)=>{pu_panel(F,'#e9e2d0',a,y+h/2,z,w,h,ESTA,.95);for(const e of[-1,0,1])c6_b(F,'#dfe2e0',a+e*w/2,y+h/2,z+.02,.06,h,.05)};

/* ================= El Edén, night club (Calle 16 # 21-44) ================= */
const C6_ED=c6_L('Calle 16 sur',1,168.82,18.18,9,2.9);
function c6_eden(){const L=C6_ED,F=L.F(),h=3.7,B='#dccba0',C='#8a6442',R='#7f8f82';c6_base(L,F,.3,'#c9a58c',TABL);F.p(pu_MURO,B,0,h/2,-L.d/2,L.w,h,L.d,0,0,PANE);c6_b(F,'#e9e2cc',0,h+.02,-L.d/2,L.w+.1,.14,L.d+.1,CONC);F.ch(0,-L.d/2,L.w,L.d);
 c6_b(F,B,0,3.1,.32,L.w,1.05,.62,PANE);c6_b(F,'#efe9d6',0,3.68,.34,L.w+.1,.12,.78,CONC);
 for(const[a,w]of[[-6.3,2.3],[-.5,2.1],[5.8,1.9],[8.2,1.5]]){c6_b(F,C,a,1.95,.55,w,3.7,1.1,CORTEZA);c6_b(F,'#efe9d6',a,3.85,.55,w+.14,.14,1.24,CONC);F.ch(a,.55,w,1.1)}
 for(const[a,y,w,g]of[[-8.3,1,1.1,1.5],[-2.7,.95,1.4,1.55],[2.6,1,1.1,1.6]]){c6_b(F,'#2b2f33',a,y+g/2,.03,w,g,.05,VIDR);cr_reja(F,a-w/2,a+w/2,y,y+g,.12,'#23262a',1)}c6_b(F,'#2b2f33',-4.6,2.4,.03,1.5,.45,.05,VIDR);
 c6_b(F,'#eef0ee',1.4,1.4,.05,1,2.2,.07);c6_b(F,'#8fa3ad',1.4,1.65,.1,.55,1.1,.04,VIDR);for(const a of[3.9,4.6])F.p(TUBO,'#23262a',a,2.05,.06,.5,.1,.5,0,Math.PI/2,VIDR);
 F.l('NIGHT CLUB',2.6,.42,B,'#2447a8',2.9,3.36,.65);F.l('EL EDÉN',2.4,.56,'#c8323a','#1d2f7a',2.9,2.88,.66);
 /* reja verde ondulada delante de las matas, y paso de la puerta abierto */for(const[x0,x1]of[[-8.9,.7],[2.1,8.9]]){c6_b(F,'#b58a74',(x0+x1)/2,.45,2.55,x1-x0,.3,.35,LADR);const n=sb_n(26,12)*(x1-x0)/8|0;for(let i=0;i<=n;i++){const a=x0+(x1-x0)*i/n,k=.95+.16*Math.sin(a*1.9);F.p(pu_TRON,R,a,.6+k/2,2.55,.035,k,.035);if(i<n){const m=a+(x1-x0)/n/2;c6_b(F,R,m,.6+k,2.55,(x1-x0)/n+.03,.05,.05);c6_b(F,R,m,.85,2.55,(x1-x0)/n+.03,.04,.04)}}F.ch((x0+x1)/2,2.55,x1-x0,.2);c6_b(F,'#4f7238',(x0+x1)/2,.62,1.75,x1-x0-.6,.5,.45,PAST)}
 for(const a of[-3.6,6.9,-7.6])F.ma(a,.95,1.8,.42,'#5b7d3c',4);c6_b(F,'#d5d9da',-3,h+.6,-3,1.6,1,1.2)}

/* ================= Tiendas D1 de San Bernardo: caja blanca, faja roja y cubierta alta de zinc ================= */
const C6_D1=c6_L('Calle 16 sur',-1,408.99,22.22,13,3);
function c6_d1(){const L=C6_D1,F=L.F(),h=3.9,R='#d3222a',W=L.w;c6_base(L,F,.32,'#bdb8ab');F.p(pu_MURO,'#f1f0ec',0,h/2+.3,-L.d/2,W,h,L.d,0,0,PANE);F.ch(0,-L.d/2,W,L.d);
 c6_b(F,R,0,3.72,-L.d/2,W+.3,.95,L.d+.3);c6_b(F,'#e9e8e4',0,4.3,-L.d/2,W+.1,.24,L.d+.1,CONC);c6_b(F,R,W/2-.5,2.2,.1,1,3.9,.4);
 for(const a of[-10.6,-6.8])c6_b(F,'#e4e2dc',a,1.95,.06,.4,3.3,.2,PANE);c6_est(F,-9,.35,.06,1.5,2.3);c6_est(F,-1.8,.75,.06,3,2.1);c6_est(F,3.5,.35,.06,3.6,2.6);c6_est(F,8.3,.35,.06,2.8,2.5);c6_b(F,'#dfe4e4',3.5,3.02,.1,3.8,.14,.12);
 /* aviso colgado */c6_b(F,'#f4f4f2',.9,3.55,.42,1.5,1.35,.5);F.l('D1',1.3,1.15,R,'#ffffff',.9,3.55,.69);F.l('D1',1.3,1.15,R,'#ffffff',.9,3.55,.15,Math.PI);
 /* cubierta alta en postes cafés */const T_='#5a3a2c',y0=8.2,y1=9.3;for(const a of[-10.2,-3.4,3.4,10.2])for(const b of[-.6,-11.6]){c6_b(F,T_,a,4.4+(b>-2?1.9:2.4),b,.3,b>-2?3.8:4.8,.3,MADE)}
 F.q('#9aa3a5',[-W/2-1.4,y0,2.4],[W/2+1.4,y0,2.4],[W/2+1.4,y1,-L.d],[-W/2-1.4,y1,-L.d],ZINC);F.q('#4a4e50',[W/2+1.4,y0-.05,2.4],[-W/2-1.4,y0-.05,2.4],[-W/2-1.4,y1-.05,-L.d],[W/2+1.4,y1-.05,-L.d],ZINC);for(let i=0;i<sb_n(7,4);i++)c6_b(F,T_,0,y0-.1+(2.2-(-L.d))*i/6*.071,2.2-15*i/6,W+2.4,.12,.1,MADE);
 /* rampa con baranda, estibas y cajas */F.q('#b5b0a3',[1.2,.33,1.7],[5.4,.33,1.7],[5.4,.02,3.05],[1.2,.02,3.05],CONC);for(const a of[-.4,1.2]){F.p(pu_PALO,'#d5d9da',a,.85,2.7,.05,1.1,.05)}c6_b(F,'#d5d9da',.4,1.38,2.7,1.7,.05,.05);c6_b(F,'#d5d9da',.4,.9,2.7,1.7,.05,.05);F.ch(.4,2.7,1.7,.1);
 for(let i=0;i<sb_n(6,3);i++){const k=i%3;c6_b(F,'#b08a58',7.2+k*1.35,.42+(i>2?.55:0),2.3,1.2,.18,1.1,MADE);c6_b(F,pic2(['#b98d5c','#c9a06a','#a87a4a']),7.2+k*1.35,.72+(i>2?.55:0),2.3,.95,.42,.8,LISO)}F.ch(8.5,2.3,4,1.1);
 for(let i=0;i<2;i++)c6_b(F,i?'#c8322c':'#1f8a5a',5.9,.55+i*.4,2.3,.7,.38,.5);
 /* carrito de la esquina con parasol azul */F.p(CONO,'#27348a',-8,2.75,2.4,3.2,.7,3.2);F.p(pu_PALO,'#d8d4c8',-8,1.5,2.4,.06,2.6,.06);c6_b(F,'#e8a02c',-8.6,.85,2.4,1.1,.7,.7);F.ch(-8.5,2.4,1.2,.8)}

/* ================= Jugui Frutty: barra verde de listones, piso rojo, valla blanca larga ================= */
const C6_JU=c6_L('Calle 16 sur',1,48.16,10.84,8,2.6);
const C6_BAR=[1.3,-3.6];/* frente de la barra, donde se pide */
function c6_jugui(){const L=C6_JU,F=L.F(),W=L.w,V='#2f5f45',V2='#264d3a',xg=-W/2+2.2,y=.14;c6_base(L,F,y,'#9c4a38',TABL);c6_b(F,'#8f8a80',-W/2+1.1,y+.005,(L.f-L.d)/2,2.18,.03,L.d+L.f,CONC);
 /* garaje café angosto con teja de barro */c6_b(F,'#8a7a68',-W/2+1.1,1.4,-4,2.16,2.8,7.9,LADR);F.ch(-W/2+1.1,-4,2.16,7.9);c6_b(F,'#4f382c',-W/2+1.1,1.25,.02,1.8,2.3,.08,CORT);F.q('#b5583a',[-W/2,2.65,.7],[xg+.4,2.65,.7],[xg+.4,3.5,-3],[-W/2,3.5,-3],TEJA);
 /* postes, techo de zinc oxidado */for(const a of[xg+.15,xg+3,xg+5.8,W/2-.12]){F.p(pu_PALO,V,a,1.45,2.3,.09,2.7,.09);F.ch(a,2.3,.12,.12)}const n=6,X=i=>xg+(W/2-xg)*i/n;for(let i=0;i<n;i++){const c=['#a9a49a','#9a6248','#b3aca0','#8f5a42','#a59c90','#a06a50'][i];F.q(c,[X(i),2.62,2.6],[X(i+1),2.62,2.6],[X(i+1),3.5,-L.d],[X(i),3.5,-L.d],ZINC);F.q('#6a5a4e',[X(i+1),2.58,2.6],[X(i),2.58,2.6],[X(i),3.46,-L.d],[X(i+1),3.46,-L.d],ZINC)}
 /* valla sobre el techo */const vm=(xg+W/2)/2,vw=W/2-xg-.2;c6_b(F,'#e9eae6',vm,3.42,2.2,vw,1.3,.12);for(const e of[-1,1])c6_b(F,'#4a4e50',vm+e*vw/2,3,2.16,.1,2.2,.1);F.l('JUGUI FRUTTY',3.7,.82,'#f4f5f0','#d8522a',vm-2.2,3.46,2.28);F.l('JUGUI FRUTTY',3.7,.82,'#f4f5f0','#3f8f3a',vm+2.2,3.46,2.28);
 /* barra con listones, cocina detras */const bx=C6_BAR[0],bz=C6_BAR[1]-.9,bw=6.6;c6_b(F,V,bx,y+.5,bz,bw,1,.55,MADE);c6_b(F,'#8a5a38',bx,y+1.06,bz+.05,bw+.2,.08,.8,MADE);for(let i=0;i<sb_n(24,11);i++)c6_b(F,i%3?'#9a6a42':'#b07f52',bx-bw/2+.15+i*(bw-.3)/(sb_n(24,11)-1),y+.72,bz+.3,.13,.5,.04,MADE);F.ch(bx,bz,bw,.7);
 c6_b(F,V2,(xg+W/2)/2,1.6,-L.d+.1,W/2-xg,3.2,.16,MADE);F.ch((xg+W/2)/2,-L.d+.1,W/2-xg,.2);for(const a of[xg,W/2])for(let i=0;i<1;i++){c6_b(F,V2,a,.6,-3.5,.1,1.1,8.6,MADE);F.ch(a,-3.5,.14,8.6)}
 c6_b(F,'#8a5a38',bx,2,-L.d+.4,5.6,.06,.4,MADE);for(let i=0;i<sb_n(11,5);i++)F.p(TUBO,['#d8342b','#f0a81f','#e8c21f','#f08a9a','#5a2a6a','#c98a3a'][i%6],bx-2.5+i*5/sb_n(11,5),2.2,-L.d+.4,.17,.34,.17);
 for(const a of[-1.4,.2,2.6]){F.p(TUBO,'#26292c',bx+a,y+1.18,bz,.2,.18,.2);F.p(TUBO,a>1?'#f0a81f':a>0?'#d8342b':'#cfe6ea',bx+a,y+1.42,bz,.17,.32,.17,0,0,VIDR);F.p(TUBO,'#26292c',bx+a,y+1.6,bz,.18,.05,.18)}for(let i=0;i<sb_n(9,4);i++)F.p(BOL12,['#f0a81f','#e8c21f','#9cc23a','#d8462b'][i%4],bx+1+(i%5)*.24,y+1.2+(i>4?.14:0),bz-.1,.2,.2,.2);
 c6_b(F,'#f4f1e6',bx+.2,2.55,bz+.1,2.6,.6,.05);F.l('JUGOS NATURALES',2.4,.4,'#2f5f45','#ffe27a',bx+.2,2.55,bz+.14);
 /* mesas, materas de madera con lengua de suegra, banderines, tanque negro */for(const[a,b]of[[xg+1.3,-1.2],[xg+4,.1],[W/2-1.5,-1.1]].slice(0,sb_n(3,2))){sb_mesa(F,a,b,y,pic2(['#c23a33','#e9e6df']));F.ch(a,b,.8,.8)}
 for(const a of[xg+.6,W/2-.7]){c6_b(F,'#a9824e',a,.42,2.75,.6,.6,.45,MADE);for(let i=0;i<sb_n(7,4);i++)c6_b(F,i&1?'#6f8f4a':'#4f7040',a-.2+i*.066,1.1,2.72+(i%3)*.05,.07,.95,.02,LISO,i*.7,(i%3-1)*.14);F.ch(a,2.75,.6,.45)}
 for(let i=0;i<sb_n(14,7);i++){const a=xg+.3+i*(W/2-xg-.6)/sb_n(14,7);F.t(['#d8342b','#f0c52e','#2f8fd0','#3f9a4a'][i%4],[a,2.5,2.62],[a+.34,2.5,2.62],[a+.17,2.14,2.62],LISO)}
 F.p(TUBO,'#1d1f21',W/2-1.6,4.3,-L.d+1.4,1.3,1.4,1.3);F.p(TUBO,'#1d1f21',W/2-1.6,5.05,-L.d+1.4,.7,.12,.7);
 /* el vaso rojo grande de la entrada */{const a=xg+1.9,b=2.35;F.p(TUBO,'#c8262a',a,.95,b,.75,1.6,.75);F.p(TUBO,'#f4f1e6',a,1.8,b,.85,.12,.85);F.p(TUBO,'#f4f1e6',a,1,b,.77,.45,.77);F.p(pu_PALO,'#3f9a4a',a+.1,2.2,b,.07,.8,.07,0,.15);F.ch(a,b,.8,.8)}}

/* ================= Apache Store y T90 Sport, esquina de la Calle 16 # 17-53 ================= */
const C6_AP=c6_L('Calle 16',-1,1425.82,10.56,8,2);
function c6_apache(){const L=C6_AP,F=L.F(),W=L.w,B='#ece9e3',K='#9a4a38',N='#1b1c1f',x1=.7;c6_base(L,F,.38,'#a9a49a');F.p(pu_MURO,B,0,4.9,-L.d/2,W,9.8,L.d,0,0,PANE);F.ch(0,-L.d/2,W,L.d);c6_b(F,'#d9d5cc',0,9.9,-L.d/2,W+.2,.2,L.d+.2,CONC);for(const y of[3.35,6.5,9.55])c6_b(F,K,0,y,-L.d/2,W+.24,.42,L.d+.3,CORTEZA);
 /* local negro con dos cortinas blancas */c6_b(F,N,(-W/2+x1)/2,1.75,.05,x1+W/2,2.8,.14);c6_cort(F,'#e4e5e1',-2.6,.4,.15,1.9,2.25);c6_cort(F,'#e4e5e1',-.35,.6,.15,1.25,2.05);F.l('T90 SPORT',1.5,.42,'#e4e5e1','#5f8a1f',-2.6,1.95,.19);F.l('T90 SPORT',1,.3,'#e4e5e1','#5f8a1f',-.35,1.95,.19);c6_b(F,'#5a5e60',-4.5,2.4,.16,1.1,.42,.12);
 /* Apache: puerta oscura, vitrina, zocalo azul y blanco, toldo y aviso luminoso */c6_b(F,'#22262a',2.3,1.5,.06,1.1,2.3,.08,VIDR);c6_est(F,4.05,.95,.07,1.9,1.7);c6_b(F,'#2447a8',(x1+W/2)/2,.62,.06,W/2-x1,.5,.1);c6_b(F,'#d5d9da',1.2,2.75,.4,.95,.65,.6);F.p(TUBO,'#8d9296',1.2,2.75,.72,.5,.04,.5,0,Math.PI/2);
 F.q('#1f3f9a',[1.5,2.55,1.5],[W/2+.3,2.55,1.5],[W/2+.3,3.1,.1],[1.5,3.1,.1],ROPA);F.q('#16307a',[W/2+.3,2.52,1.5],[1.5,2.52,1.5],[1.5,3.07,.1],[W/2+.3,3.07,.1],ROPA);
 c6_b(F,'#0f2f8f',3.4,3.95,1.32,3.7,1.35,.16);c6_b(F,'#3a86ff',3.4,4.64,1.34,3.8,.06,.2);c6_b(F,'#3a86ff',3.4,3.27,1.34,3.8,.06,.2);F.l('APACHE STORE',3.4,.72,'#0f2f8f','#dff1ff',3.4,3.9,1.42);
 c6_b(F,'#2447a8',3.1,.1,1.4,4.2,.5,1.1,CONC);c6_b(F,'#e4e2da',3.1,.37,1.35,4.2,.06,1.1,CONC);
 /* balcones curvos de reja negra en la esquina */for(const y of[3.5,6.65]){F.p(TUBO,K,3.4,y,.1,4,.34,2.7,0,0,CORTEZA);const n=sb_n(26,13);for(let i=0;i<=n;i++){const u=i/n*Math.PI,a=3.4+Math.cos(u)*1.92,b=.1+Math.sin(u)*1.27;F.p(pu_TRON,N,a,y+.65,b,.03,.95,.03);if(i<n){const v=(i+.5)/n*Math.PI,l=Math.hypot(Math.sin(v)*1.92,Math.cos(v)*1.27)*Math.PI/n+.03,g=Math.atan2(-Math.cos(v)*1.27,-Math.sin(v)*1.92);c6_b(F,N,3.4+Math.cos(v)*1.92,y+1.12,.1+Math.sin(v)*1.27,l,.05,.05,LISO,g)}}
  c6_b(F,'#3a2f2a',3.4,y+1.3,.04,1.3,2.1,.06,VIDR);c6_b(F,'#5a3f34',-2.2,y+1.6,.04,2.6,1.4,.07,VIDR);for(const e of[-1.3,0,1.3])c6_b(F,'#3f2c26',-2.2+e,y+1.6,.09,.08,1.45,.06);c6_b(F,'#d9d5cc',-2.2,y+.82,.12,2.9,.12,.24,CONC)}
 F.p(TUBO,'#d5d9da',1,5.6,.5,.85,.06,.85,0,1.2)}

/* ================= letreros pintados en el muro verde de El Ala Corrida ================= */
function c6_ala(t){const o=CASAS.find(o=>o.c==='Calle 16 sur'&&o.l===1&&Math.abs(o.t-t)<.1);if(!o)return;const s=cr_sitio(o),F=pu_F(s.x,s.z,s.r,cr_nivel(s)[0]);for(const a of[-5,2.6])F.l('EL ALA CORRIDA',3.1,.42,'#2f7a4c','#e9efe4',a,.78,s.ret+.14)}

/* ================= el lote vacio de la loma, entre la parroquia y el parque: cerca de palos y puas, trillos y la Calle 21 que lo cruza ================= */
const C6_LO=[[[745,684.6],[797.2,652.6],[801.3,666],[816,717],[806,709],[782,700.5],[753,697.5]],[[807.4,648.6],[855,621.4],[856,686],[884,694],[862,716],[826.6,721],[811.8,667]]];
const c6_den=(p,x,z)=>pu_dentroPol(p,x,z);
function c6_suelo(k,m){/* pasto seco por cuadros; m=mitad del lote */const P=C6_LO[k],xs=P.map(p=>p[0]),zs=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs),e=sb_n(4,6),C=['#a08a55','#96854f','#a99360','#8c8a4c','#b09a68','#7f8a48'];
 for(let x=x0,i=0;x<x1;x+=e,i++)for(let z=z0,j=0;z<z1;z+=e,j++){if((x+e/2<(x0+x1)/2?0:1)!==m)continue;const q=[[x,z],[x+e,z],[x+e,z+e],[x,z+e]];if(!q.every(p=>c6_den(P,p[0],p[1])))continue;const n=Math.sin(x*.21+k)*Math.cos(z*.17)+Math.sin(x*.07+z*.11);su_piso(n>.55?'#8f9450':n<-.8?'#b98f60':C[(i*7+j*5)%6],...q.map(p=>sb_y(p,.05)),n<-.8?TIER:PAST)}}
function c6_cerca(A,B){/* palos y tres hilos de puas */const L=sb_L(A,B),n=Math.max(1,Math.round(L/2.6)),h=[.45,.8,1.15];for(let i=0;i<=n;i++){const p=sb_mz(A,B,i/n);sb_p(TRONCO,['#7a6a58','#8a7a66','#6a5a4a'][i%3],p[0],.62,p[1],.13,1.5,.13,i,((i*37)%7-3)*.025,CORTEZA);if(i<n){const q=sb_mz(A,B,(i+1)/n),m=sb_mz(A,B,(i+.5)/n),r=sb_giro(A,B),W=L/n,dy=alt(q[0],q[1])-alt(p[0],p[1]),ym=(alt(q[0],q[1])+alt(p[0],p[1]))/2,F=pu_F(m[0],m[1],r,ym);for(const y of h)cr_b(F,-W/2,y-dy/2,W/2,y+dy/2,0,.022,'#8d9092',true);choca(m[0],m[1],W,.12,r)}}}
const c6_trillo=(A,B)=>{const n=Math.ceil(sb_L(A,B)/4),u=[(B[1]-A[1])/sb_L(A,B)*.55,-(B[0]-A[0])/sb_L(A,B)*.55],W=i=>1+.35*Math.sin(i*1.7);for(let i=0;i<n;i++){const p=sb_mz(A,B,i/n),q=sb_mz(A,B,(i+1)/n),d=Math.sin(i*.9)*.7,e=Math.sin((i+1)*.9)*.7,f=(p,s,k,o)=>sb_y([p[0]+u[0]*(s*W(k)+o),p[1]+u[1]*(s*W(k)+o)],.075);su_piso('#bf9565',f(p,-1,i,d),f(q,-1,i+1,e),f(q,1,i+1,e),f(p,1,i,d),TIER)}};
function c6_monte(k){const P=C6_LO[k],xs=P.map(p=>p[0]),zs=P.map(p=>p[1]);let n=0;for(let i=0;i<400&&n<sb_n(k?46:38,16);i++){const x=Math.min(...xs)+r2()*(Math.max(...xs)-Math.min(...xs)),z=Math.min(...zs)+r2()*(Math.max(...zs)-Math.min(...zs));if(!c6_den(P,x,z))continue;n++;n%6?su_pasto(x,alt(x,z),z,.45+r2()*.7,pic2(['#8f9450','#a99a58','#7c8a44','#b5a468'])):su_mata(x,alt(x,z)+.45,z,.55+r2()*.4,pic2(['#5b7d3c','#6f8a3a','#4f7238']),4)}}
function c6_lote0(){c6_suelo(0,0);c6_trillo([801,665],[762,692]);c6_monte(0);for(const[x,z,k]of[[771,686,.85],[794,697,1],[757,691,.7]])sb_arbol(x,z,k)}
function c6_lote1(){c6_suelo(1,0);c6_suelo(1,1);c6_trillo([813,663],[855,665]);c6_monte(1);for(const[x,z,k]of[[846,640,.8],[822,704,1],[869,702,.9]])sb_arbol(x,z,k);
 /* escombros y basura en la esquina de la Carrera 18 */for(let i=0;i<sb_n(16,7);i++){const x=812+r2()*5,z=648.5+r2()*4;sb_p(UNO,pic2(['#b9b2a4','#a5563c','#d9d4c8','#8f8a80']),x,.1+r2()*.2,z,.3+r2()*.5,.15+r2()*.25,.3+r2()*.4,r2()*3,0,CONC)}sb_p(CONO,'#a87a50',816,.35,651,3.4,1,2.8,0,0,TIER)}
function c6_cercas(){const[a,b]=C6_LO;/* pasos abiertos donde llegan los trillos */c6_cerca(a[0],a[1]);c6_cerca(a[1],[799,659]);c6_cerca([802.7,671],a[3]);c6_cerca(b[0],b[1])}
function c6_cercas2(){const b=C6_LO[1];c6_cerca(b[1],[855.6,662]);c6_cerca([856,667],b[2]);c6_cerca(b[2],b[3]);c6_cerca(b[4],b[5]);c6_cerca(b[5],[813.6,673]);c6_cerca(b[0],[809.4,656.5])}

/* ================= registro ================= */
if(C6_ED){const O=(L,r,f)=>{const q=L.p(0,-L.d/3);OBRAS2.push([q[0],q[1],r,f])};O(C6_ED,17,c6_eden);O(C6_D1,20,c6_d1);O(C6_JU,14,c6_jugui);O(C6_AP,14,c6_apache);for(const t of[327.28,344.15]){const p=cr_punto(cr_calle('Calle 16 sur'),t+8);OBRAS2.push([p.x-p.uz*7,p.z+p.ux*7,10,()=>c6_ala(t)])}
 RESERVA.push(...C6_LO);OBRAS2.push([785,684,42,c6_lote0],[840,680,46,c6_lote1],[790,672,45,c6_cercas],[850,680,45,c6_cercas2]);
 const e=(L,b,n)=>[...L.p(0,b),n],h=sb_P(214,-14);Object.assign(LUGAR,{eden:e(C6_ED,2,'El Edén Night Club'),chaparral:[...h,'El Gran Chaparral'],d1sanbernardo:e(C6_D1,1,'Tiendas D1 de la 16'),arasanbernardo:[...sb_P(260,10),'Ara de la 16'],jugui:[...C6_JU.p(...C6_BAR),'Jugui Frutty'],apache:e(C6_AP,1,'Apache Store'),alacorrida:[...sb_P(344,9),'El Ala Corrida']})}
