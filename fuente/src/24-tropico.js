/* ---- Tropico Restaurante (tp_): segundo y tercer piso de Bancolombia (foto jul-2026). Comer: 62-tropico.js ----
 Se sube por la puerta de la derecha. Segundo piso: salon con ventanales corridos. Tercero: terraza abierta con vista a la plaza y remate de ladrillo.
 Marco: el de Bancolombia (a -5,2..5,2; b = 0 fachada, negativo hacia adentro). El interior es del juego. */
const TP_Y=4.15,TP_Y2=7.25,TP_H=2.7,tp_O=k17_P(29.8,0),tp_y0=alt(tp_O[0],tp_O[1])+HAND,tp_G=()=>pu_F(tp_O[0],tp_O[1],k17_r,tp_y0),tp_F2=()=>pu_F(tp_O[0],tp_O[1],k17_r,tp_y0+TP_Y),tp_F=()=>pu_F(tp_O[0],tp_O[1],k17_r,tp_y0+TP_Y2);
const TP_E=[3.05,5.05,-8,-.8],TP_E2=[3.05,5.05,-8.6,-2.4],TP_C=-3.4;/* escaleras: a0,a1, b arriba, b abajo. TP_C: hasta donde llega la losa de la terraza sobre la escalera */
LUGAR.tropico=tp_G().w(4.05,.7);
/* escaleras y pisos en NIV: lo llama 62-tropico.js (NIV nace en 40-juego.js) */
function tp_registra(){const P=tp_G(),s=Math.sin(k17_r),c=Math.cos(k17_r),N=(a0,a1,b0,b1,y,m)=>{const q=P.w((a0+a1)/2,(b0+b1)/2);NIV.push({x:q[0],z:q[1],w:(a1-a0)/2+.02,d:(b1-b0)/2+.02,s,c,y:tp_y0+y,m})},E=(e,y0,y1)=>N(e[0],e[1],e[2],e[3],(y0+y1)/2,-(y1-y0)/(e[3]-e[2]));
 N(-5.2,3.05,-12,.2,TP_Y);N(3.05,5.2,-12,TP_E[2],TP_Y);N(3.05,5.2,TP_E2[3],.2,TP_Y);E(TP_E,0,TP_Y);
 N(-5.2,3.05,-12,.2,TP_Y2);N(3.05,5.2,-12,TP_E2[2],TP_Y2);N(3.05,5.2,TP_C,.2,TP_Y2);E(TP_E2,TP_Y,TP_Y2)}
/* 0 afuera, 1 subiendo, 2 salon, 3 terraza */
const tp_en=(m=0)=>{try{const P=tp_G(),dx=J.x-P.x,dz=J.z-P.z,s=Math.sin(P.r),c=Math.cos(P.r),a=dx*c-dz*s,b=dx*s+dz*c,h=J.y-tp_y0;if(!(a>-5.2-m&&a<5.2+m&&b>-12-m&&b<.3+m))return 0;return h>TP_Y2-.6?3:a>3&&(b<-2.6&&b>-8&&h<TP_Y-.3)?1:h>TP_Y-.6?2:a>3?1:0}catch(e){return 0}};
/* mesas [a,b,piso]; la silla del jugador mira a la plaza */
const TP_M=[[-3.9,-1.05,3],[-1.35,-1.05,3],[1.2,-1.05,3],[4.1,-1.05,3],[-3.9,-1.15,2],[-1.35,-1.15,2],[1.2,-1.15,2],[-3.6,-4.8,2],[-.6,-4.8,2],[-3.6,-5.2,3],[-.4,-5.2,3]],TP_S=TP_M.map(([a,b,n])=>[a,b-.62,n]),tp_piso=n=>n===3?tp_F():tp_F2();
const tp_menu=(g,w,h)=>{g.fillStyle='#1f2a22';g.fillRect(0,0,w,h);g.fillStyle='#ffd76a';g.textAlign='center';g.font=`${h*.12}px Shrikhand,Georgia,serif`;g.fillText('Trópico',w/2,h*.15);g.font=`700 ${h*.062}px Barlow,Arial,sans-serif`;TP_PL.forEach((q,i)=>{const y=h*(.27+i*.097);g.textAlign='left';g.fillStyle='#fff6df';g.fillText(q[1],w*.07,y);g.textAlign='right';g.fillStyle='#ffd76a';g.fillText('$'+q[2].toLocaleString('es-CO'),w*.93,y)})};
/* plato de escenaComer, nombre, precio, descripcion */
const TP_PL=[['bocachico','Bocachico frito',14000,'Con yuca, patacón y limón'],['mojarra','Mojarra frita',15000,'Doradita, con arroz de coco'],['viudo','Viudo de pescado',16000,'Con yuca y plátano'],['sancocho','Sancocho',13000,'De los que curan el alma'],['carne','Carne asada',15000,'Con yuca y suero'],['arroz','Arroz con pollo',12000,'Porción de casa'],['corozo','Jugo de corozo',4000,'Bien frío'],['guarapo','Guarapo',3000,'Con hielo y limón']];
const tp_c=F=>(c,a,y,b,sx,sy,sz,ti=LISO,g=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,g,rx,ti);
/* colision con piso y techo: lo de arriba no estorba abajo */
const tp_ch=(U,a,b,x,z,al,alta=1)=>{const k=U.ch(a,b,x,z);k.y0=U.y0;k.alto=al;if(alta)k.alta=1;return k};
function tp_casco(){const G=tp_G(),F=tp_F2(),K=tp_F(),g=tp_c(G),f=tp_c(F),k=tp_c(K),W=5.2,BL='#f4f4f1',CR='#f0e4c8',TE='#2b8a7c',MA='#7a4a2c',L='#c4623a',[e0,e1]=TP_E;
 SOMBRAS.push([...F.w(-1,-6),6.5]);
 /* las dos escaleras */
 const esc=(U,E,h,n)=>{const c_=tp_c(U),[a0,a1,b0,b1]=E,l=(b1-b0)/n;for(let i=0;i<n;i++){const y=(i+1)*h/n,b=b1-(i+.5)*l;c_('#c9b8a0',(a0+a1)/2,y-.09,b,a1-a0,.18,l+.02,CONC);c_(TE,(a0+a1)/2,y-.03,b+l/2+.005,a1-a0,.1,.02)}for(const q of[a0+.09,a1-.06])c_(MA,q,h/2+.85,(b0+b1)/2,.05,.07,Math.hypot(h,b1-b0),MADE,0,Math.atan2(h,b1-b0))};
 esc(G,TP_E,TP_Y,24);esc(F,TP_E2,TP_Y2-TP_Y,18);g('#c9b8a0',4.05,.0,-.4,2.1,.06,.85,CONC);
 g(CR,e0-.05,TP_Y/2-.06,-4,.06,TP_Y-.12,8,PANE);g(TE,e0+.0,.55,-.5,.02,1.1,1,PANE);g(CR,e1+.06,TP_Y/2,-4,.04,TP_Y,8,PANE);g(CR,4.05,2,-8.05,2.1,4,.08,PANE);
 /* losas con el hueco de la escalera */
 const lo=(U,a0,a1,q0,q1,c)=>{tp_c(U)('#d9d7cf',(a0+a1)/2,-.13,(q0+q1)/2,a1-a0,.22,q1-q0,CONC);U.q(c,[a0,.0,q1],[a1,.0,q1],[a1,.0,q0],[a0,.0,q0],TABL)};
 lo(F,-W,3.05,-12,.2,'#d8cdb8');lo(F,3.05,W,-12,TP_E[2],'#d8cdb8');lo(F,3.05,W,-3,.2,'#d8cdb8');lo(K,-W,3.05,-12,.2,'#b98a5c');lo(K,3.05,W,-12,TP_E2[2],'#b98a5c');lo(K,3.05,W,TP_C,.2,'#b98a5c');
 /* muros laterales y de atras de los dos pisos */
 const H=TP_Y2-TP_Y;for(const s of[-1,1]){f(BL,s*(W-.07),H/2,-5.9,.14,H,12.2,PANE);f(CR,s*(W-.15),H/2-.1,-5.95,.02,H-.2,11.8,PANE);k(BL,s*(W-.07),1.3,-7.9,.14,2.9,8.2,PANE);k(CR,s*(W-.15),1.3,-7.9,.02,2.7,8,PANE);k(BL,s*(W-.07),.5,-1.8,.14,1,4,PANE)}
 f(BL,0,H/2,-11.93,W*2,H,.14,PANE);f(CR,0,H/2-.1,-11.84,W*2-.2,H-.2,.02,PANE);k(BL,0,1.3,-11.93,W*2,2.9,.14,PANE);k(CR,0,1.3,-11.84,W*2-.2,2.7,.02,PANE);
 /* frente del segundo piso: antepecho, ventanal corrido y banda blanca con el nombre */
 f(BL,0,.36,.2,W*2,.95,.16,PANE);for(let i=0;i<=8;i++)f('#e9ecec',-W+.05+i*(W*2-.1)/8,1.55,.2,.07,1.5,.1);f('#e9ecec',0,2.3,.2,W*2,.07,.1);f('#e9ecec',0,.86,.22,W*2,.06,.16);
 {const q=new T.Mesh(new T.PlaneGeometry(W*2,1.45),GZ_VI),p=F.w(0,.2);q.position.set(p[0],F.y0+1.57,p[1]);q.rotation.y=F.r;S.add(q)}f(BL,0,2.72,.22,W*2,.82,.2,PANE);
 k(BL,0,.42,.2,W*2,.95,.16,PANE);k('#d9dcda',0,.92,.2,W*2+.04,.06,.24,CONC);
 {const m=cs_tx('tpl',768,256,(q,w,h)=>{q.font=`italic ${h*.62}px Shrikhand,"Brush Script MT",cursive`;q.textAlign='center';q.textBaseline='middle';q.lineWidth=16;q.strokeStyle='#6d5320';q.strokeText('Trópico',w/2+3,h*.52+5);q.fillStyle='#e0b04a';q.fillText('Trópico',w/2,h*.52);q.strokeStyle='#e0b04a';q.lineWidth=7;q.beginPath();q.moveTo(w*.24,h*.88);q.quadraticCurveTo(w*.5,h*.98,w*.78,h*.84);q.stroke()},{letra:1,tr:1}),q=new T.Mesh(new T.PlaneGeometry(3.6,1.2),m),p=F.w(-.8,.33);q.position.set(p[0],F.y0+3.06,p[1]);q.rotation.y=F.r;S.add(q)}
 g('#1f4a3a',4.05,2.9,.1,2.1,.36,.1,MADE);G.l('Trópico, sube',1.9,.3,'#1f4a3a','#ffd76a',4.05,2.9,.165);
 /* remate de ladrillo sobre la terraza */
 k('#dfe1de',0,TP_H+.08,-5.9,W*2+.1,.18,12.4,CONC);k(L,0,TP_H+.62,.2,W*2+.1,.95,.16,LADR);for(const s of[-1,1])k(L,s*(W-.05),TP_H+.62,-5.9,.16,.95,12.3,LADR);k(L,0,TP_H+.62,-11.95,W*2,.95,.16,LADR);if(!BAJO)for(let i=0;i<13;i++)k('#a9573c',-W+.3+i*.8,TP_H+1.12+(i*7%5>1?.06:0),.2,.36,.12,.15,LADR);for(const a of[-W+.12,-1.75,1.75,W-.12])k('#d9d7cf',a,TP_H/2,.12,.24,TP_H,.24,CONC);pu_tanque_(K,3,TP_H+.2,-9.5);
 /* colisiones. Los muros de los lados no tienen tope: ahi tambien se frena la camara */
 tp_ch(G,-1.1,-6,8.2,12,TP_Y,0);tp_ch(G,4.1,-10.05,2.2,3.9,TP_Y,0);for(const s of[-1,1])G.ch(s*(W-.05),-6,.14,12.2);G.ch(0,-11.93,W*2,.16);tp_ch(F,0,.22,W*2,.14,H);tp_ch(K,0,.22,W*2,.14,1.5);
 /* alrededor de la segunda escalera */tp_ch(F,3,-5.2,.1,5.6,H);for(let i=0;i<=9;i++)f('#2b2e33',3.02,1.5,-8+i*5.6/9,.03,3,.03);f(MA,3.02,1,-5.2,.07,.07,5.6,MADE);
 const by=(a0,a1,b0,b1)=>{const l=Math.max(a1-a0,b1-b0),n=Math.round(l/.42);for(let i=0;i<=n;i++)k('#2b2e33',a0+(a1-a0)*i/n,.5,b0+(b1-b0)*i/n,.03,1,.03);k(MA,(a0+a1)/2,1.02,(b0+b1)/2,Math.max(.08,a1-a0),.07,Math.max(.08,b1-b0),MADE);tp_ch(K,(a0+a1)/2,(b0+b1)/2,Math.max(.1,a1-a0),Math.max(.1,b1-b0),1.5)};by(3.02,3.02,TP_E2[2],TP_C);by(3.02,5.1,TP_C,TP_C)}
/* mesa redondeada en el piso n */
function tp_mesa(F,a,b,i,otra){const c_=tp_c(F);F.p(TUBO,'#4a3222',a,.36,b,.1,.72,.1);F.p(TUBO,'#4a3222',a,.03,b,.5,.05,.5);c_('#c98f5e',a,.735,b,.98,.04,.82,MADE);c_(i%2?'#ffc928':'#2b8a7c',a,.745,b,.34,.025,.83);tp_ch(F,a,b,.95,.75,.76);tp_silla(F,a,b-.72,0,i);if(otra)tp_silla(F,a,b+.72,Math.PI,i);else tp_silla(F,a+.78,b,-Math.PI/2,i);NV=2;F.p(TUBO,'#f2f0e6',a+.36,.81,b+.24,.08,.12,.08);F.p(BOL12,['#d8342b','#c94f8a','#ffc928'][i%3],a+.36,.92,b+.24,.06,.06,.06);NV=0}
const tp_mata=(F,a,b)=>{F.p(TUBO,'#a8553a',a,.25,b,.44,.5,.44);F.pa(a,.45,b,1,'#4f7a3a');F.ma(a,.95,b,.38,'#5f8a3f',5);tp_ch(F,a,b,.4,.4,.9)};
function tp_salon(){const F=tp_F2(),K=tp_F(),c_=tp_c(F),k=tp_c(K),MA='#7a4a2c',W=5.2;
 /* segundo piso: barra y cocina al fondo, menu, cuadro */
 c_('#2b8a7c',-2.1,.52,-9.4,5.4,1.04,.5,PANE);c_('#c98f5e',-2.1,1.07,-9.4,5.6,.07,.66,MADE);c_('#e9e6da',-2.1,.45,-11.4,5.4,.9,.6);c_('#8d9296',-3.4,.93,-11.4,1.4,.07,.55);NV=2;for(const a of[-3.8,-3.1]){F.p(TUBO,'#3a3d40',a,1.06,-11.4,.42,.2,.42);F.p(TUBO,'#e8712a',a,.985,-11.4,.36,.02,.36)}for(let i=0;i<(BAJO?6:12);i++)F.p(TUBO,['#ffc928','#d8342b','#3f8a3f','#f2f0e6'][i%4],-4.4+i*.42*(BAJO?2:1),2.03,-11.65,.13,.24,.13);NV=0;c_(MA,-2.1,1.88,-11.65,5.2,.05,.3,MADE);c_('#e4e6e2',1.35,.95,-11.35,.9,1.9,.7);c_('#8fb9c4',1.35,1.05,-10.99,.76,1.5,.02,VIDR);tp_ch(F,-2.1,-9.4,5.5,.6,1.1);tp_ch(F,-.6,-11.45,9,.7,1.9);
 {const q=new T.Mesh(new T.PlaneGeometry(2.1,1.5),cs_tx('tpm',512,366,tp_menu,{letra:1})),p=F.w(-W+.18,-7.2);q.position.set(p[0],F.y0+1.65,p[1]);q.rotation.y=F.r+Math.PI/2;S.add(q)}
 TP_M.forEach(([a,b,n],i)=>tp_mesa(n===3?K:F,a,b,i,b<-3));for(const[a,b]of[[-4.75,-3],[4.8,-9.4],[2.4,-7.6]])tp_mata(F,a,b);for(const[a,b]of[[-4.75,-3.4],[4.7,-9.6],[2.45,-3.2],[-4.7,-8.2],[2.4,-11.2]])tp_mata(K,a,b);
 /* terraza: matas en la baranda, barra de jugos, mural de guacamayas en letras */
 for(const a of[-2.6,0,2.6]){k('#a8553a',a,1.05,.2,1.5,.22,.24,CONC);for(let i=0;i<(BAJO?2:4);i++)K.ma(a-.55+i*(BAJO?1.1:.37),1.22,.2,.17,['#4f7a3a','#6b9a3f','#c94f8a'][i%3],4)}
 k('#2b8a7c',-2.4,.52,-10.2,4,1.04,.5,PANE);k('#c98f5e',-2.4,1.07,-10.2,4.2,.07,.62,MADE);tp_ch(K,-2.4,-10.2,4.1,.6,1.1);NV=2;for(let i=0;i<(BAJO?5:9);i++)K.p(TUBO,['#d8342b','#ffc928','#3f8a3f','#c94f8a'][i%4],-4+i*.4*(BAJO?1.8:1),1.25,-10.25,.13,.28,.13);NV=0;K.l('Jugos y guarapo',2.6,.4,'#1f4a3a','#ffd76a',-2.4,1.9,-11.8);
 /* luces */{const f=[],n=BAJO?10:20,Y=TP_Y2-TP_Y;for(let i=0;i<n;i++){const u=i/(n-1),y=Y+TP_H-.2-.2*Math.sin(u*4*Math.PI)**2;for(const b of[-.35,-3.2])f.push([box(.07,.09,.07),['#ffe9a8','#ff9a4a','#8fe0c8'][i%3],-5+u*10,y,b])}for(const a of[-3.6,-.6])for(const b of[-1.2,-4.8])f.push([cyl(.18,.24,.16,10),'#ffe9a8',a,Y-.75,b]);for(const b of[-7,-10])f.push([box(3,.04,.2),'#fff6d8',-1.5,Y-.28,b]);const t=new T.Mesh(une(f),GZ_LU);t.position.set(F.x,F.y0,F.z);t.rotation.y=F.r;S.add(t)}}
function tp_silla(F,a,b,g,i){const s=Math.sin(g),o=Math.cos(g),c=['#2b8a7c','#d98b3a','#c94f4a'][i%3],e=(u,y,v,x,h,z,k=c)=>F.p(UNO,k,a+u*o+v*s,y,b-u*s+v*o,x,h,z,g,0,MADE);e(0,.45,0,.44,.05,.44);e(0,.95,-.21,.44,.14,.04);e(0,.72,-.21,.44,.08,.04);for(const u of[-.19,.19]){e(u,.5,-.21,.04,1,.04,'#4a3222');e(u,.22,.19,.04,.44,.04,'#4a3222')}}
OBRAS2.push([...tp_G().w(0,-6),9,()=>tp_casco()],[...tp_G().w(0,-6),9,()=>tp_salon()]);
{const g=gz_cam;gz_cam=function(y){y=g(y);try{if(cs_en())return Math.min(y,cs_y+CS_H-.3);const t=tp_en();if(t===3)return Math.min(y,tp_y0+TP_Y2+TP_H-.2);if(t===2)return Math.min(y,tp_y0+TP_Y+2.65);if(t===1)return Math.min(y,J.y+2.5)}catch(e){}return y}}
