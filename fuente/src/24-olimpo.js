/* ---- GIMNASIO OLIMPO (omp_): tercer reto de fuerza (82-olimpo.js) ----
 UBICACION REAL: ficha "Olimpo Gym" de Google Maps, Cra. 13 #11k-55 (Avenida de los Estudiantes), 7.97457,-75.42125, vista en dic-2026. Cae en el edificio blanco de ventanal corrido (Street View feb-2013), que en oct-2026 ya
 tiene pisos de ladrillo y porche blanco: es la casa t 1301.8 lado 1 de 23-casas-avenidasur.js, que aqui se reemplaza. Real: sitio, pisos de ladrillo, porche, ventanal de marco negro, negro y amarillo por dentro (fotos de la ficha, 2022).
 Tres niveles (pedido del dueño): abajo la tarima, en el segundo las maquinas y arriba la terraza. En la foto de 2013 el segundo piso es un ventanal corrido de marco negro (asi quedo); el tercer piso de ladrillo se vio en 2026, y aqui
 conserva sus pilares y la viga de ladrillo pero abierto: que sea terraza lo pide el dueño, no se vio.
 Inventado: que se entre por el primer piso, escaleras, maquinas, terraza, distribucion, marmol, columnas, frases y gente. El nombre va en letra del juego, sin su logotipo.
 OMP_LOTE: c calle, l lado, t metros desde el inicio, w ancho, d fondo con retiro, ret retiro (minimo 2.9 por las gradas). */
const OMP_Y2=4.6,OMP_Y3=7.9;/* altura del piso 2 y de la terraza sobre el primero */
const OMP_LOTE={c:'Avenida de los Estudiantes',l:1,t:1301.8,w:13.63,d:17.6,ret:2.9};
{const i=CASAS.findIndex(o=>o.c===OMP_LOTE.c&&(o.l||1)===OMP_LOTE.l&&Math.abs(o.t-OMP_LOTE.t)<1.5);if(i>=0)CASAS.splice(i,1)}
const OMP_MA='#ece8df',OMP_OR='#d4a62a',OMP_NE='#17181b',OMP_TA=.12;/* marmol, dorado, negro, alto de la tarima */
/* tarima (a0,a1,b0,b1) y los tres puestos de la competencia: [maquina, a, b] */
const OMP_T=[-6.35,6.35,-7.05,-3.1],OMP_P=[['sentadilla',-4,-5.1],['banca',4,-4.75],['pesomuerto',0,-5.15]];
GZ_DEF.olimpo={c:OMP_OR,h:4.4,door:0,nom:'Gimnasio Olimpo',fn:omp_local,
 m:[...OMP_P.map(q=>[...q,0]),['mancuernas',-5.45,-.7,-GZ_PI],['banca',-4.3,2,GZ_PI,1],['trote',5.6,5.3,0],['trote',4,5.3,0,1]],
 g:[[4.2,1.4,2.6,'entrena',{mujer:true,piel:2,camisa:OMP_OR,pantalon:OMP_NE,peinado:'cola',cuerpo:'normal'}],[-4.2,4.15,0,'conversa',{mujer:true,piel:1,camisa:OMP_NE,pantalon:OMP_NE,peinado:'cola',cuerpo:'normal'}],[1.6,3.4,2.4,'estira',{mujer:false,piel:3}]]};
const OMP_G=gz_prepara('olimpo',OMP_LOTE);for(const m of OMP_G.maq)if(OMP_P.some(p=>p[0]===m.k&&!m.npc)){m.y+=OMP_TA;m.barra+=OMP_TA}
function omp_columna(F,a,b,h,R,ch=1){F.p(UNO,OMP_NE,a,.11,b,R*2.7,.22,R*2.7,0,0,LISO);F.p(TUBO,OMP_OR,a,.26,b,R*2.3,.08,R*2.3,0,0,LISO);F.p(TUBO,OMP_MA,a,h/2+.1,b,R*2,h-.5,R*2,0,0,LISO);F.p(TUBO,OMP_OR,a,h-.24,b,R*2.3,.09,R*2.3,0,0,LISO);F.p(UNO,OMP_MA,a,h-.1,b,R*2.8,.2,R*2.8,0,0,LISO);if(ch)F.ch(a,b,R*2,R*2)}
function omp_local(G){const H=[[-6.2,-2.3,.7,3],[-1.4,1.4,0,2.8],[2.3,6.2,.7,3]],q=gz_salon(G,H,OMP_MA,'#d9d4c8',['#f1eee6','#2a2b2f']),{F,b_,x,z,h,iz,bz}=q;q.me=2;gz_ch(F,0);/* lo de este piso no estorba arriba */
 /* fachada: cuatro columnas, porche blanco, dintel negro con el nombre y encima los dos pisos de ladrillo */for(const a of[-6.5,-1.85,1.85,6.5])omp_columna(F,a,z+.5,h-.15,.24);
 b_(OMP_NE,0,h+.42,z+.42,2*x,1.15,1);for(const y of[-.17,1.01])b_(OMP_OR,0,h+y,z+.44,2*x+.08,.07,1.04);
 F.l('GIMNASIO',2.9,.6,OMP_NE,'#f4f1ea',-4.3,h+.42,z+.94);F.l('OLIMPO',4.6,.86,OMP_NE,'#e9bb3c',0,h+.43,z+.94);F.l('FUERZA',2.9,.6,OMP_NE,'#f4f1ea',4.3,h+.42,z+.94);
 omp_casco(G,q);
 for(const s of[-1,1]){b_('#33424c',s*4.25,1.85,z-.12,3.9,2.3,.04,VIDR);for(const a of[2.95,4.25,5.55])b_(OMP_NE,s*a,1.85,z-.06,.07,2.3,.07);b_(OMP_OR,s*4.25,.68,z+.03,4,.08,.12);b_(OMP_NE,s*1.37,1.4,z-.05,.08,2.8,.16);b_('#6d8088',s*1.32,1.35,z-.75,.04,2.6,1.25,VIDR);b_(OMP_OR,s*1.27,1.15,z-1.2,.04,.6,.05);F.ch(s*1.32,z-.75,.08,1.25)}
 /* piso de marmol a cuadros en la entrada */for(let i=0;i<5;i++)for(let j=0;j<2;j++)b_((i+j)%2?'#d8d3c6':OMP_MA,-5.24+i*2.62,.012,z-1.55-j*2.2,2.62,.012,2.2);b_(OMP_OR,0,.018,z-4.88,2*iz-.1,.012,.07);
 /* tarima de competencia: madera al centro de cada puesto, caucho a los lados */const[a0,a1,b0,b1]=OMP_T,am=(a0+a1)/2,bm=(b0+b1)/2,W=a1-a0,D=b1-b0;b_('#24262a',am,OMP_TA/2-.02,bm,W,OMP_TA,D);b_(OMP_OR,am,.06,b1+.01,W,.05,.03);
 for(const[k,a]of OMP_P){b_('#a9794a',a,OMP_TA-.013,bm,1.5,.014,D-.2,MADE);for(const s of[-1,1])b_(OMP_OR,a+s*.78,OMP_TA-.012,bm,.04,.014,D-.2)}{const p=F.w(am,bm);PISOS.push({x:p[0],z:p[1],w:W/2,d:D/2,s:Math.sin(F.r),c:Math.cos(F.r),y:F.y0+OMP_TA})}
 /* tazon de tiza */for(const a of[-2.1,2.1]){F.p(TUBO,OMP_NE,a,.42,-3.5,.3,.66,.3,0,0,LISO);F.p(TUBO,'#f7f5ee',a,.76,-3.5,.26,.03,.26,0,0,LISO);F.ch(a,-3.5,.3,.3).alto=.8}
 /* espejos y pared de honor */gz_espejoF(q,-bz+.03,-6.2,6.2,.5,2.5);b_(OMP_NE,0,3.42,-bz+.04,12.8,1.2,.04);b_(OMP_OR,0,2.8,-bz+.06,12.8,.05,.03);F.l('OLIMPO',4,.9,OMP_NE,'#e9bb3c',0,3.44,-bz+.08);F.l('SENTADILLA',2.3,.34,OMP_NE,'#f4f1ea',-4.6,3.44,-bz+.08);F.l('BANCA',1.5,.34,OMP_NE,'#f4f1ea',4.6,3.44,-bz+.08);
 gz_espejo(q,-iz+.03,-1,-2.7,2.3);gz_espejo(q,iz-.03,1,-2.7,2.3);F.l('AQUÍ PESA HASTA LA EXCUSA',4.6,.42,'#f1eee6',OMP_NE,-iz+.05,3.1,-.2,GZ_PI);F.l('SI LA BARRA SE DOBLA, TÚ NO',4.6,.42,'#f1eee6',OMP_NE,iz-.05,3.1,-.2,-GZ_PI);
 for(const s of[-1,1])omp_columna(F,s*6.1,3.6,h-.02,.19);
 /* recepcion */b_(OMP_MA,-4.2,.55,5.05,3,1.1,.7,LISO);b_(OMP_NE,-4.2,1.13,5.05,3.15,.07,.82);b_(OMP_OR,-4.2,.14,5.42,3,.06,.03);F.l('RECEPCIÓN',1.9,.32,OMP_MA,'#8a6410',-4.2,.66,5.42);b_(OMP_NE,-4.9,1.38,5,.52,.34,.04);b_(OMP_NE,-4.9,1.2,5,.1,.12,.1);F.p(TUBO,'#c9ced1',-3.2,1.27,5.05,.13,.22,.13);F.ch(-4.2,5.05,3,.7);
 /* discos, termo, banca de espera */gz_disco(q,-6.1,-2.6,GZ_PI);gz_disco(q,6.1,-2.6,-GZ_PI);gz_termo(q,-6.1,2.9);b_('#5a3a24',2.7,.44,z-.62,1.5,.07,.4,MADE);for(const a of[2.15,3.25])b_(OMP_NE,a,.2,z-.62,.06,.4,.36);F.ch(2.7,z-.62,1.5,.4).alto=.46;
 gz_luces(q,[[-4.4,3,3],[0,3,3],[4.4,3,3],[-4.2,-2.6,3],[0,-2.6,3],[4.2,-2.6,3]]);gz_suelta(G,0,[[box(12.6,.05,.06),'#ffdf8a',0,4.08,-bz+.12],[box(2*x-1,.05,.05),'#ffdf8a',0,h-.24,z+.98]],GZ_LU);G.pis();
 /* cielo raso con vigas y el hueco de la escalera */const[u0,,v0,v1]=OMP_H1,T_=[],ra=(p,q_,s_,t_)=>T_.push([box(q_-p,.12,t_-s_),'#b9bab6',(p+q_)/2,h+.1,(s_+t_)/2]);ra(-x,u0,-z,z);ra(u0,x,v1,z);ra(u0,x,-z,v0);for(let b=-z+2.4;b<z;b+=2.5){const e=b>v0-.2&&b<v1+.2?u0:x-.2;T_.push([box(e+x-.2,.22,.2),OMP_NE,(e-x+.2)/2,h-.03,b])}gz_techo(G,T_,[[-6.2,3.4,-1,GZ_PI],[6.2,3.4,4.2,-GZ_PI]]);
 omp_escalera(G,0,OMP_E1,OMP_Y2,-1,v1);F.l('MÁQUINAS, ARRIBA',1.9,.26,'#f1eee6',OMP_NE,iz-.05,2.35,2.9,-GZ_PI)}
/* ---- escaleras: [a0,a1,b arriba,b abajo]; huecos [a0,a1,b0,b1]. La 1 pegada a la pared derecha, la 2 a la izquierda ---- */
const OMP_E1=[5.12,6.55,-5.3,2.7],OMP_H1=[5.12,6.6,-5.3,.9],OMP_E2=[-6.55,-5.12,-2.8,2.94],OMP_H2=[-6.6,-5.12,-2.8,1.4];
{const G=OMP_G,P=G.F(),A=G.w/2,B=G.d/2,N=(a0,a1,b0,b1,y0,m)=>{const q=P.w((a0+a1)/2,(b0+b1)/2);NIV.push({x:q[0],z:q[1],w:(a1-a0)/2+.03,d:(b1-b0)/2+.03,s:G.caja.s,c:G.caja.c,y:G.y+y0,m})},[a,,c,d]=OMP_H1,[,e,f,g]=OMP_H2;
 N(-A,a,-B,B,OMP_Y2);N(a,A,d,B,OMP_Y2);N(a,A,-B,c,OMP_Y2);N(e,A,-B,B,OMP_Y3);N(-A,e,g,B,OMP_Y3);N(-A,e,-B,f,OMP_Y3);
 for(const[E,y,h]of[[OMP_E1,0,OMP_Y2],[OMP_E2,OMP_Y2,OMP_Y3-OMP_Y2]])N(E[0],E[1],E[2],E[3],y+h/2,-h/(E[3]-E[2]));
 /* maquinas y gente de arriba: n3 = piso (2 o 3). Solo claves que ya existen */const pon1=(n3,L,Q)=>{const Y=G.y+(n3===2?OMP_Y2:OMP_Y3),M=L.map(([k,a,b,g,npc])=>{const w=P.w(a,b);return{k,x:w[0],z:w[1],r:G.r+g,y:Y,npc:!!npc,G,p2:1,n3,barra:Y+2.2}});G.maq.push(...M);GZ.maq.push(...M);for(const m of M)if(m.npc)GZ.gente.push({x:m.x,z:m.z,a:m.r,q:'maq',m,o:{mujer:GZ.gente.length%2===0},G,p2:1,ny:Y});for(const[a,b,g,q,o]of Q){const w=P.w(a,b);GZ.gente.push({x:w[0],z:w[1],a:G.r+g,q,o:o||{},G,p2:1,ny:Y})}};
 pon1(2,[['trote',-4.3,6.9,0],['trote',-2.6,6.9,0,1],['trote',-.9,6.9,0],['bici',.8,7.1,0],['bici',2.2,7.1,0,1],['bici',3.6,7.1,0],['prensa',-3.4,1.9,GZ_PI],['prensa',-3.4,-.7,GZ_PI,1],['extension',-.3,1.9,GZ_PI],['extension',-.3,-.7,GZ_PI],['banca',2.7,-.7,GZ_PI],['remo',2.7,1.9,GZ_PI],['polea',-3.9,-7.4,Math.PI],['polea',-1.9,-7.4,Math.PI,1],['pecho',.1,-7.4,0]],
  [[-.3,4.3,2.7,'entrena',{mujer:false,piel:2,camisa:OMP_NE,pantalon:OMP_NE,gorra:OMP_OR,cuerpo:'normal'}]]);
 pon1(3,[['dominadas',1.3,1.2,0],['dominadas',3.6,1.2,0,1],['fondos',5.4,1.2,0],['cajon',2.2,4.6,GZ_PI],['bici',-3.6,7,0],['bici',-2.1,7,0,1]],[[-.4,-3,.9,'conversa',{mujer:true,piel:1,camisa:'#1f9bd1',pantalon:'#22262b',peinado:'cola',cuerpo:'normal'}],[.35,-2.4,-2.3,'conversa',{piel:3,camisa:OMP_OR,cuerpo:'normal'}]]);
 const o=P.w(0,0);for(const f_ of[omp_piso2,omp_terraza])OBRAS2.push([o[0],o[1],Math.max(G.w,G.d)/2,()=>f_(G)])}
const omp_Fn=(G,y)=>gz_ch(pu_F(G.x,G.z,G.r,G.y+y),1);
/* y0 = piso de donde sale, H lo que sube, lado = -1/+1 el lado abierto, hb = hasta donde llega el hueco de arriba */
function omp_escalera(G,y0,E,H,lado,hb){const F=pu_F(G.x,G.z,G.r,G.y+y0),[a0,a1,b0,b1]=E,L=b1-b0,W=a1-a0,m=(a0+a1)/2,K=H/L,g=Math.atan2(H,L),ll=Math.hypot(H,L),n=Math.round(H/.2),e=lado<0?a0:a1,bc=b1-1.9/K,p=(c,a,y,b,x,h,z,ti=LISO,rx=0)=>F.p(UNO,c,a,y,b,x,h,z,0,rx,ti),ch=(a,b,w,d,al)=>{const q=F.ch(a,b,w,d);q.y0=F.y0;q.alto=al;if(y0)q.alta=1;return q};
 for(let i=0;i<n;i++){const y=H*(i+1)/n,b=b1-L*(i+.5)/n;p('#3a3d42',m,y-.1,b,W,.2,L/n+.004,CONC);NV=2;p(OMP_OR,m,y+.004,b+L/n/2-.03,W-.08,.014,.05);NV=0}
 p('#5b6066',m,H/2-.24,(b0+b1)/2,W,.1,ll,CONC,g);p(OMP_NE,e,H/2-.12,(b0+b1)/2,.06,.36,ll,LISO,g);
 /* debajo, hasta donde no cabe una persona, va cerrado */for(let i=0;i<6;i++){const b=b1-(b1-bc)*(i+.5)/6,h=Math.max(.05,(b1-b)*K-.12);p('#2a2b2f',m,h/2,b,W-.02,h,(b1-bc)/6,LISO)}ch(m,bc,W,.1,1.6);
 /* baranda y pasamanos */for(const y of[.35,.65,.95])p(y>.9?OMP_OR:GZ_N,e,H/2+y,(b0+b1)/2,.05,.05,ll,LISO,g);for(let i=0;i<=6;i++)p(GZ_N,e,H*(1-i/6)+.48,b0+L*i/6,.05,.96,.05);p(OMP_OR,lado<0?a1-.08:a0+.08,H/2+.92,(b0+b1)/2,.05,.05,ll*.94,LISO,g);
 ch(e,(b0+hb)/2,.1,hb-b0,H+1.05);ch(e,(hb+b1)/2,.1,b1-hb,H-.35)}
/* baranda recta de tubos entre dos puntos */
function omp_baranda(F,u,s,v,t,c=1){const A=Math.abs(v-u)>.1,l=A?Math.abs(v-u):Math.abs(t-s),n=Math.max(1,Math.round(l/1.3)),a=(u+v)/2,b=(s+t)/2;for(let i=0;i<=n;i++)F.p(UNO,GZ_N,u+(v-u)*i/n,.53,s+(t-s)*i/n,.06,1.06,.06,0,0,LISO);for(const y of[.3,.55,.8,1.06])F.p(UNO,y>1?OMP_OR:GZ_N,a,y,b,A?l:.04,.04,A?.04:l,0,0,LISO);if(c)F.ch(a,b,A?l:.1,A?.1:l).alto=1.1}
/* lo fijo de arriba: ladrillo, ventanal, losas, pilares. Se ve desde la calle */
const OMP_LA='#b5694c',OMP_V2=[.8,2.72];
function omp_casco(G,q){const{x,z,b_}=q,Y2=OMP_Y2,Y3=OMP_Y3,F2=omp_Fn(G,Y2),lo=(Y,c,[u0,u1,v0,v1])=>{for(const[p,r_,s,t]of u0>0?[[-x,u0,-z,z],[u0,x,v1,z],[u0,x,-z,v0]]:[[u1,x,-z,z],[-x,u1,v1,z],[-x,u1,-z,v0]])b_(c,(p+r_)/2,Y-.07,(s+t)/2,r_-p,.13,t-s,CONC)};
 lo(Y2,'#34373c',OMP_H1);lo(Y3,'#a9a59a',OMP_H2);
 /* costados y fondo hasta el muro de la terraza */const H=Y3+1.1-Y2+.1,ym=Y2-.1+H/2;for(const s of[-1,1])b_(OMP_LA,s*(x-.1),ym,0,.2,H,2*z,LADR);b_(OMP_LA,0,ym,-z+.1,2*x,H,.2,LADR);for(const s of[-1,1])b_('#d9d4c8',s*(x-.1),Y3+1.12,0,.3,.07,2*z,CONC);b_('#d9d4c8',0,Y3+1.12,-z+.1,2*x,.07,.3,CONC);
 /* frente del segundo: antepecho, ventanal corrido de marco negro y dintel */const[v0,v1]=OMP_V2,wy=Y2+(v0+v1)/2;b_(OMP_LA,0,Y2+v0/2-.05,z-.1,2*x,v0+.1,.2,LADR);b_(OMP_LA,0,(Y2+v1+Y3)/2,z-.1,2*x,Y3-Y2-v1,.2,LADR);b_('#e6e6e2',0,Y3-.06,z+.04,2*x+.1,.24,.24,CONC);
 for(let i=0;i<=8;i++)b_(OMP_NE,-x+.14+i*(2*x-.28)/8,wy,z-.08,.08,v1-v0,.12);for(const y of[v0,v1])b_(OMP_NE,0,Y2+y,z-.06,2*x,.08,.18);gz_suelta(G,0,[[box(2*x-.3,v1-v0,.02),'#ffffff',0,wy,z-.1]],GZ_VI);F2.ch(0,z-.12,3.2,.24).alto=3;
 /* terraza: pilares y viga de ladrillo donde estaba el tercer piso, y baranda negra */for(const a of[-x+.2,-2.25,2.25,x-.2])b_(OMP_LA,a,Y3+1.25,z-.2,.4,2.5,.4,LADR);b_(OMP_LA,0,Y3+2.62,z-.2,2*x,.36,.42,LADR);b_('#e6e6e2',0,Y3+2.84,z-.2,2*x+.12,.1,.54,CONC);b_(OMP_LA,0,Y3+.12,z-.12,2*x,.24,.24,LADR);
 const F3=omp_Fn(G,Y3);for(const[u,v]of[[-x+.4,-2.45],[-2.05,2.05],[2.45,x-.4]])omp_baranda(F3,u,z-.14,v,z-.14,0);F3.ch(0,z-.12,2*x,.24).alto=2.4}
/* dibuja las maquinas de un piso con la rutina de siempre (choques con altura propia) */
const omp_maq=(G,n3)=>gz_maquinas({n:'legion',c:G.c,maq:G.maq.filter(q=>q.n3===n3)},1);
/* ---- segundo piso: maquinas ---- */
function omp_piso2(G){G.o2=TAREA;const F=omp_Fn(G,OMP_Y2),{w,d}=G,x=w/2,z=d/2,h=OMP_Y3-OMP_Y2-.14,iz=x-.21,bz=z-.21,b_=(c,a,y,b,sx,sy,sz,ti=LISO,rr=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,rr,rx,ti),q={F,b_,x,z,w,d,h,iz,bz,me:2},[u0,,v0,v1]=OMP_H1;
 /* caucho, muros por dentro: blanco arriba, negro abajo, linea dorada */for(const[p,r_,s,t]of[[-iz,u0,-bz,bz],[u0,iz,v1,bz],[u0,iz,-bz,v0]])b_('#4b4f55',(p+r_)/2,.004,(s+t)/2,r_-p,.012,t-s,CONC);
 for(const s of[-1,1]){b_('#efece4',s*iz,h/2,0,.02,h,2*bz,LISO);b_('#1f2023',s*(iz-.012),.5,0,.02,1,2*bz);b_(OMP_OR,s*(iz-.02),1.02,0,.03,.05,2*bz)}b_('#efece4',0,h/2,-bz,2*iz,h,.02,LISO);b_('#1f2023',0,.5,-bz+.012,2*iz,1,.02);b_('#efece4',0,.36,bz,2*iz,.72,.02,LISO);b_('#efece4',0,(OMP_V2[1]+h)/2,bz,2*iz,h-OMP_V2[1],.02,LISO);
 gz_espejoF(q,-bz+.03,-4.9,4.6,.4,2.3);F.l('MÁQUINAS',2.6,.5,'#efece4',OMP_NE,0,2.72,-bz+.03);F.l('DESPACIO TAMBIÉN SE LLEGA',3.6,.4,'#efece4',OMP_NE,iz-.03,2.2,4.3,-GZ_PI);F.l('TERRAZA, ARRIBA',1.9,.3,'#efece4',OMP_NE,-iz+.04,2.1,4,GZ_PI);
 /* baranda del fin del hueco: el lado largo lo tapa la de la escalera */omp_baranda(F,u0,v1,iz,v1);
 /* columnas, matas, termo, toallas */for(const a of[-1.9,1.1])for(const b of[3.4,-3.6]){F.p(TUBO,OMP_NE,a,h/2,b,.26,h,.26,0,0,LISO);F.ch(a,b,.28,.28)}for(const[a,b]of[[6.1,8.1],[-6.1,-8.1]]){F.p(TUBO,'#e9e4d8',a,.24,b,.46,.48,.46);for(let i=0;i<4;i++)F.ma(a+Math.sin(i*1.6)*.14,.72+i*.16,b+Math.cos(i*1.6)*.14,.26,'#4f7a34',3);F.ch(a,b,.46,.46).alto=1}gz_termo(q,-6.15,-5.7);gz_disco(q,-6.1,-4.4,GZ_PI);
 b_(OMP_NE,6.2,.45,2.2,.5,.9,1.1);for(let i=0;i<3;i++)b_(i%2?OMP_OR:'#f4f4ef',6.2,.94+i*.06,2.2,.34,.05,.5);F.ch(6.2,2.2,.5,1.1).alto=1;
 const f=[];for(const a of[-3.3,.2,3.6])for(const b of[-4,1.2,4.8]){b_(OMP_NE,a,h-.05,b,.18,.07,2.2);f.push([box(.11,.04,2.1),'#fffbea',a,h-.1,b])}f.push([box(2*iz-.4,.04,.05),'#ffdf8a',0,h-.05,-bz+.1]);/* cielo raso claro */{const[,e,s0,s1]=OMP_H2;for(const[p,r_,s,t]of[[e,iz,-bz,bz],[-iz,e,s1,bz],[-iz,e,-bz,s0]])f.push([box(r_-p,.012,t-s),'#a9aca9',(p+r_)/2,h-.006,(s+t)/2])}gz_suelta(G,OMP_Y2,f,GZ_LU);
 omp_maq(G,2);omp_escalera(G,OMP_Y2,OMP_E2,OMP_Y3-OMP_Y2,1,OMP_H2[3])}
/* ---- tercer piso: terraza ---- */
function omp_terraza(G){G.o3=TAREA;const F=omp_Fn(G,OMP_Y3),{w,d}=G,x=w/2,z=d/2,b_=(c,a,y,b,sx,sy,sz,ti=LISO,rr=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,rr,rx,ti),[,u1,v0,v1]=OMP_H2,lo=(c,p,r_,s,t,ti)=>b_(c,(p+r_)/2,.004,(s+t)/2,r_-p,.014,t-s,ti);
 lo('#c39a78',u1,x-.2,-z+.2,z-.24,TABL);lo('#c39a78',-x+.2,u1,v1,z-.24,TABL);lo('#c39a78',-x+.2,u1,-z+.2,v0,TABL);b_('#3f7d45',3.35,.014,2.2,5.9,.014,8.4,PAST);
 /* hueco de la escalera */omp_baranda(F,-x+.2,v1,u1,v1);
 /* sombra: cuatro postes, marco y tiras de malla */const A0=-1.6,A1=6.3,B0=-8.3,B1=-4,hs=2.55;for(const a of[A0,A1])for(const b of[B0,B1]){b_(GZ_N,a,hs/2,b,.1,hs,.1);F.ch(a,b,.12,.12)}for(const b of[B0,B1])b_(GZ_N,(A0+A1)/2,hs,b,A1-A0+.1,.1,.1);for(const a of[A0,A1])b_(GZ_N,a,hs,(B0+B1)/2,.1,.1,B1-B0);for(let i=0;i<8;i++)b_(i%2?'#2f6a4a':'#3b7d58',A0+.5+i*.985,hs+.07,(B0+B1)/2,.9,.025,B1-B0+.5);
 /* mesa y sillas */const M=(a,b,c)=>{F.p(TUBO,'#f4f1ea',a,.72,b,.9,.05,.9,0,0,LISO);F.p(TUBO,GZ_N,a,.36,b,.08,.7,.08,0,0,LISO);F.p(TUBO,GZ_N,a,.03,b,.5,.05,.5,0,0,LISO);F.ch(a,b,.8,.8).alto=.76;for(const g of[GZ_PI,-GZ_PI,Math.PI]){const u=a+Math.sin(g)*.85,v=b+Math.cos(g)*.85;pu_silla(F,u,v,g+Math.PI,c,.02);F.ch(u,v,.46,.46).alto=.46}};M(4.4,-6.2,OMP_OR);M(1.7,-6.4,'#f4f1ea');
 /* matas en materas por el borde */for(const[a,b,k]of[[6,-3,1],[6.05,8,1.15],[-6.05,8,1.1],[-6.05,4.6,.9],[-6.05,-8.1,1.15],[-3.4,-8.2,.9]]){F.p(TUBO,'#a8553a',a,.25,b,.52,.5,.52,0,0,LISO);F.ch(a,b,.5,.5).alto=1.1;for(let i=0;i<5;i++)F.ma(a+Math.sin(i*1.3)*.17,.68+i*.13*k,b+Math.cos(i*1.3)*.17,.25*k,i%2?'#4f7a34':'#5f8a42',3)}
 F.l('CARDIO AL AIRE',2.4,.34,OMP_LA,'#f4f1ea',-4,.72,-z+.22);F.l('AQUÍ SÍ CORRE BRISA',3.4,.42,OMP_LA,'#f4f1ea',2.6,.72,-z+.22);
 /* cables con bombillos: prenden de noche */for(const[P,Q,n]of[[[-6.4,2.6,-3],[-2.25,2.5,8.5],7],[[-1.6,2.55,-4],[2.25,2.5,8.5],7],[[6.3,2.55,-4],[6.4,2.5,8.5],6],[[-6.4,2.6,-8.2],[-1.6,2.55,-8.3],4]]){let o=null;for(let i=0;i<=n;i++){const t=i/n,p=[P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t-4*t*(1-t)*.35,P[2]+(Q[2]-P[2])*t];if(o){const X=p[0]-o[0],Y=p[1]-o[1],Z=p[2]-o[2],l=Math.hypot(X,Y,Z);b_('#26282c',(p[0]+o[0])/2,(p[1]+o[1])/2,(p[2]+o[2])/2,.012,.012,l,LISO,Math.atan2(X,Z),-Math.asin(Y/l))}o=p;if(i&&i<n){NOL=255;F.p(pu_ESF,'#ffe9b0',p[0],p[1]-.07,p[2],.045,.06,.045,0,0,LISO);NOL=0;if(i%2){const n0=NCH.L.length;no_focoF(F,p[0],p[1]-.1,p[2],NCH.CAL,5.5,1,1);/* alumbra la terraza, no la calle */if(NCH.L.length>n0)NCH.L[n0].s=F.y0}}}}
 for(const b of[-3,-8.2])b_(GZ_N,-6.4,1.32,b,.07,2.64,.07);
 /* chispa propia: obliga a que la terraza sea un trozo aparte */gz_suelta(G,OMP_Y3,[[box(.3,.02,.02),'#ffdf8a',2.35,hs-.06,B1]],GZ_LU);omp_maq(G,3)}
/* ---- que se ve segun el piso: dentro del edificio solo el propio y lo que asoma por los huecos ---- */
const omp_ve=n=>{if(!gz_en(OMP_G))return true;const y=J.y-OMP_G.y;return n===1?y<OMP_Y2-.7:n===2?y>.75&&y<OMP_Y3-.25:y>OMP_Y2+.75};
function omp_apaga(k,n){const G=OMP_G;if(!G[k])return;let t=G['t'+k];if(!t||!t.T.includes(G[k]))t=G['t'+k]=TRL.find(t=>t.T.includes(G[k]));if(!t||t.T.length>1)return;const v=omp_ve(n);if(v&&G['v'+k]!==false)return;G['v'+k]=v;for(const c of[t.G,t.M,t.F])if(c){const e=v&&!t.fue&&!!c.sube;for(const m of c.M)m.visible=e;for(const m of c.C)m.visible=e;for(const m of c.X)m.visible=v}}
