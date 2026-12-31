/* ---- Restaurante Los Coches por dentro (lo_): pasillo de las motos y restaurante sobre el San Jorge. La entrada es h4_coches (22-lado-cra4.js); pedir y comer: 58-comida.js.
 Fotos de la ficha de Google Maps: restaurante ene-2026 y mesa de la baranda oct-2024 (zinc a la vista, vigas y postes de colores, sillas pintadas, mesa blanca de patas azules, toldos verde y ladrillo, baranda negra). Fondo del lote: satelite 2026; el largo del pasillo se ajusto al rio del juego. Entrada, adoquin, seto y puertas: Street View jul-2026.
 Marco: a = derecha entrando, b negativo = hacia el rio. */
const lo_F=()=>h4_F('p',44.15),lo_w=(a,b)=>lo_F().w(a,b);
const LO={a0:-7.4,a1:11.4,b0:-59,b1:-81.2,/* pasillo */p0:-1.7,p1:4.95,
 /* mesas [a,b,libre] frente a la baranda y atras */
 M:[[-5.2,-79.4,0],[-1.2,-79.4,1],[2.9,-79.4,1],[7.6,-79.4,1],[-5.2,-75,0],[.2,-75,0],[8.6,-75,0],[8.6,-70.6,0],[4.6,-66.4,0],[8.8,-66,0]]};
const lo_R=RESERVA.length;RESERVA.push([lo_w(-9.5,-13.4),lo_w(12.5,-13.4),lo_w(12.5,-97),lo_w(-9.5,-97)]);
const lo_tapa=(x,z)=>x<20&&x>-130&&z<-20&&pu_cercaPol(RESERVA[lo_R],x,z);
const LO_CO=['#d8342b','#e8b820','#2f8a4a','#2c62a8','#e8712a','#7a3f8a'];
const lo_pisos=(F,a0,a1,b0,b1)=>{const q=F.w((a0+a1)/2,(b0+b1)/2);PISOS.push({x:q[0],z:q[1],w:Math.abs(a1-a0)/2,d:Math.abs(b1-b0)/2,s:Math.sin(F.r),c:Math.cos(F.r),y:F.y0+.02})};
/* silla de palo pintada: espaldar de tablas */
function lo_silla(F,a,b,r,i){const S=h4_sub(F,a,b,r),c=LO_CO[i%4],d=LO_CO[(i*3+1)%4],e=BAJO?0:1;for(const u of[-.19,.19]){h4_b(S,c,u,0,-.19,.045,.98,.045,LISO);h4_b(S,c,u,0,.19,.045,.44,.045,LISO)}h4_b(S,d,0,.43,0,.44,.04,.44,MADE);for(const y of e?[.58,.72,.86]:[.76])h4_b(S,e?d:c,0,y,-.19,.38,e?.08:.26,.025,LISO)}
function lo_mesa(F,a,b,i){for(const u of[-.55,.55])for(const v of[-.32,.32])h4_b(F,'#2456a6',a+u,0,b+v,.07,.72,.07,LISO);h4_b(F,'#2456a6',a,.64,b,1.16,.08,.7,LISO);h4_b(F,'#ece9e0',a,.72,b,1.34,.035,.86,LISO);if(i>0&&i<4){a-=.4;b-=.3}h4_b(F,'#a8252b',a-.1,.755,b,.16,.1,.08,LISO);if(!BAJO)for(const[u,c,h]of[[-.22,'#8a2a1c',.17],[.03,'#5a2f18',.19]])F.p(TUBO,c,a+u,.755+h/2,b,.05,h,.05);if(i>0&&i<4){a+=.4;b+=.3}else if(!BAJO){for(const v of[-.24,.24])h4_b(F,'#6a4630',a+.2,.756,b+v,.4,.006,.28,LISO)}F.ch(a,b,1.3,.82)}
/* ---- pasillo de las motos ---- */
function lo_pasillo(){const F=lo_F(),a0=LO.p0,a1=LO.p1,z0=-14.5,z1=LO.b0,L=z0-z1,m=(z0+z1)/2;
 for(let i=0;i<4;i++)h4_piso(F,i%2?'#8b8984':'#94918b',a0,a1,z1+L*i/4,z1+L*(i+1)/4,.015,TABL);lo_pisos(F,.2,3.1,-.3,z0);lo_pisos(F,a0,a1,z0+.1,z1-.2);
 /* frente de cada lado, donde se abre el pasillo */
 const I=h4_sub(F,a0,m,Math.PI/2),D=h4_sub(F,a1,m,-Math.PI/2),h=L/2;h4_c(h4_sub(F,(a0+.4)/2,z0,Math.PI),'#4f9a3f',-(.4-a0)/2,(.4-a0)/2,-.1,3.1,0);h4_c(h4_sub(F,(a1+3.1)/2,z0,Math.PI),'#3f86b4',-(a1-3.1)/2,(a1-3.1)/2,-.1,3.1,0);F.ch((a0+.4)/2,z0+.1,.4-a0,.2);F.ch((a1+3.1)/2,z0+.1,a1-3.1,.2);
 /* izquierda: cuartos del hotel con puertas de colores. derecha: tapia pintada por tramos */
 h4_c(I,'#f1e6c8',-h,h,-.1,3.2,0);h4_c(I,'#2f8a4a',-h,h,-.05,.9,.012);h4_c(I,'#e3a92a',-h,h,.9,1.02,.014);const n=6;for(let i=0;i<n;i++){const u=-h+(i+.5)*L/n,c=LO_CO[(i*5+1)%6];h4_b(I,'#f7f4ea',u,0,.03,1.12,2.32,.08,LISO);h4_b(I,c,u,0,.06,.92,2.2,.08,MADE);h4_ov(I,'#d8b23a',u+.33,1.02,.11,.035);h4_b(I,'#f7f4ea',u,2.42,.02,.34,.3,.06,LISO);I.l(String(i+1),.24,.24,'#f7f4ea','#2456a6',u,2.57,.06);if(i<n-1){const v=u+L/n/2;h4_b(I,'#f7f4ea',v,1.12,.02,1.3,1.1,.06,LISO);h4_c(I,'#3a4a52',v-.55,v+.55,1.22,2.12,.056,VIDR);if(!BAJO)for(let k=0;k<6;k++)h4_b(I,'#f7f4ea',v-.5+k*.2,1.2,.07,.025,.95,.025,LISO)}}
 h4_c(D,'#d9d2be',-h,h,-.1,2.7,0);
 /* seto podado con flores coloradas por toda la derecha (jul-2026), con un claro en el puesto libre */
 for(const[p,q]of[[z0-.4,LO_PU[1]+1.5],[LO_PU[1]-1.5,z1+4]]){const l=p-q,b=(p+q)/2;h4_b(F,'#3f6a2c',a1-.42,0,b,.78,1.75,l,PAST);h4_b(F,'#4c7a34',a1-.42,1.75,b,.6,.1,l-.1,PAST);h4_b(F,'#56823a',a1-1,0,b,.26,.34,l,PAST);F.ch(a1-.5,b,1,l);const n=Math.round(l/(BAJO?2.6:1.3));for(let i=0;i<n;i++)F.ma(a1-.5-r2()*.12,1.1+r2()*.55,q+(i+.5)*l/n,.62,i%2?'#4f7a34':'#416b2c',BAJO?3:5);const S=h4_sub(F,a1-.86,b,-Math.PI/2);for(let i=0;i<l*(BAJO?1.5:4);i++)h4_ov(S,r2()<.8?'#d8402c':'#f08a5a',(r2()-.5)*l*.98,.5+r2()*1.25,.12+r2()*.12,.05+r2()*.035)}
 h4_b(D,'#d8d3c6',0,2.7,-.08,L,.12,.22,CONC);F.ch(a0-.1,m,.2,L);F.ch(a1+.1,m,.2,L);
 /* aleros: zinc sobre las motos de la izquierda, el resto a cielo abierto */
 for(const[e,w,s,y]of[[a0,1.9,1,3.05]]){const P=[e,y+.42,z0],Q=[e,y+.42,z1+3],R1=[e+s*w,y,z1+3],T1=[e+s*w,y,z0];if(s>0){F.q('#c7ccca',Q,P,T1,R1,ZINC);F.q('#a9aeac',R1,T1,P,Q,LISO,[.6,.6,.85,.85])}else{F.q('#c7ccca',P,Q,R1,T1,ZINC);F.q('#a9aeac',T1,R1,Q,P,LISO,[.6,.6,.85,.85])}for(let i=0;i<8;i++){const b=z0-.3-i*(L-3.6)/7;h4_barra(F,LO_CO[i%6],[e,y+.36,b],[e+s*w,y-.04,b],.07)}h4_barra(F,'#e3a92a',[e+s*(w-.05),y-.05,z0],[e+s*(w-.05),y-.05,z1+3],.08)}
 /* rayas de parqueo y el puesto del cliente */
 for(let i=0;i<11;i++){const b=-17-i*3.3;if(b<z1+4)break;for(const[p,q]of[[a0+.1,a0+1.55]])h4_piso(F,'#e9dfb0',p,q,b-.04,b+.04,.03,LISO)}
 {const b=LO_PU[1];h4_piso(F,'#e8b820',a1-1.6,a1-.08,b-1.2,b+1.2,.028,LISO);h4_piso(F,'#aaa498',a1-1.5,a1-.16,b-1.1,b+1.1,.034);h4_b(D,'#2456a6',b-m,1.55,.03,1.7,.62,.05,LISO);D.l('PARQUEA AQUÍ',1.5,.26,'#2456a6','#ffffff',b-m,1.98,.06);D.l('MOTOS CLIENTES',1.3,.18,'#2456a6','#ffc928',b-m,1.7,.06)}
 for(let i=0;i<(BAJO?3:6);i++)pu_matera(F,a0+.35,-15.6-i*7.4,1.1);
 /* arco de llegada al restaurante */
 for(const a of[a0+.15,a1-.15])h4_b(F,'#d8342b',a,0,z1+.6,.2,3.3,.2,LISO);h4_b(F,'#2456a6',(a0+a1)/2,3.1,z1+.6,a1-a0,.62,.12,LISO);F.l('RESTAURANTE LOS COCHES',5.6,.4,'#2456a6','#ffc928',(a0+a1)/2,3.41,z1+.68)}
const LO_PU=[4,-46.8];/* puesto libre */
/* ---- restaurante abierto ---- */
function lo_salon(){const F=lo_F(),{a0,a1,b0,b1}=LO,w=a1-a0,m=(a0+a1)/2,d=b0-b1,bm=(b0+b1)/2;SOMBRAS.push([...F.w(m,bm-4),7],[...F.w(m-4,bm+4),7],[...F.w(m+5,bm+4),7]);
 lo_pisos(F,a0,a1,b0,b1);h4_piso(F,'#8f4a34',a0,a1,-78,b0,.02,TABL);h4_piso(F,'#a7a49c',a0,a1,b1,-78,.02,CONC);
 /* losa volada sobre la barranca */
 h4_c(h4_sub(F,m,b1,Math.PI),'#b3aea2',-w/2,w/2,-.45,.02,0,CONC);for(const[e,r]of[[a0,-Math.PI/2],[a1,Math.PI/2]])h4_c(h4_sub(F,e,bm,r),'#a9a498',-d/2,d/2,-1.2,.02,0,CONC);h4_cielo(F,'#8a867c',a0,a1,b1,-76,-.45,CONC);for(let i=0;i<5;i++)h4_b(F,'#9a958a',a0+.4+i*(w-.8)/4,-5,b1+.5,.34,4.6,.34,CONC);
 /* postes y vigas de colores */
 const A=[a0+.12,-1.1,5.1,a1-.12],B=[b1+.14,-74,-66.6,b0-.14];let k=0;for(const b of B)for(const a of A){h4_b(F,LO_CO[(k++*5+3)%6],a,0,b,.15,2.95,.15,LISO);if(b!==B[0]||a===A[0]||a===A[3])F.ch(a,b,.2,.2)}
 for(const b of B){h4_b(F,'#e8b820',m,2.92,b,w+.3,.16,.12,LISO);if(!BAJO||b===B[1]){for(const s of[-1,1])h4_barra(F,LO_CO[(b*-1|0)%6],[m+s*w/2,3.05,b],[m,4.95,b],.09);for(let i=-3;i<4;i++)if(i)h4_barra(F,LO_CO[(i+3)%6],[m+i*2.35,3.05,b],[m+i*2.35,4.93-Math.abs(i)*.47,b],.06);h4_barra(F,'#2456a6',[m,3.05,b],[m,4.95,b],.08)}}
 for(const a of A)h4_b(F,'#2f8a4a',a,2.8,bm,.12,.14,d,LISO);
 /* zinc a dos aguas, a la vista por debajo */
 for(const s of[-1,1]){const e=m+s*(w/2+.7),P=[e,2.98,b1-.5],Q=[e,2.98,b0+.5],R1=[m,5.05,b0+.5],T1=[m,5.05,b1-.5];if(s>0){F.q('#c9cecb',Q,P,T1,R1,ZINC);F.q('#b9bcb4',R1,T1,P,Q,LISO,[.6,.6,.85,.85])}else{F.q('#c9cecb',P,Q,R1,T1,ZINC);F.q('#b9bcb4',T1,R1,Q,P,LISO,[.6,.6,.85,.85])}for(let i=1;i<5;i++){const t=i/5;h4_barra(F,'#e8b820',[e+(m-e)*t,2.95+2.05*t,b1-.4],[e+(m-e)*t,2.95+2.05*t,b0+.4],.06)}}
 for(let i=0;i<4;i++){const a=a0+2.6+i*4.6;h4_barra(F,'#3a3d3f',[a,4,-70.4],[a,2.95,-70.4],.03);F.p(TUBO,'#f4f1e6',a,2.9,-70.4,.2,.14,.2);if(!(i%2))for(let j=0;j<4;j++){const r=j*Math.PI/2+.4;h4_barra(F,'#6a4630',[a,2.86,-70.4],[a+Math.cos(r)*.62,2.84,-70.4+Math.sin(r)*.62],.09)}}
 /* toldos recogidos hacia el rio */
 for(let i=0;i<4;i++){const p=a0+i*w/4+.05,q=a0+(i+1)*w/4-.05,c=i%2?'#9a4a32':'#2f6a4a';F.q(c,[q,2.9,b1],[p,2.9,b1],[p,2.42,b1-1],[q,2.42,b1-1],LISO);F.q(c,[q,2.4,b1-1],[p,2.4,b1-1],[p,2.88,b1],[q,2.88,b1],LISO,[.9,.9,.7,.7])}
 /* baranda negra con pasamanos ladrillo */
 const bar=(p,q)=>{const l=Math.hypot(p[0]-q[0],p[1]-q[1]),n=Math.round(l/2.3);for(let i=0;i<=n;i++){const a=p[0]+(q[0]-p[0])*i/n,b=p[1]+(q[1]-p[1])*i/n;h4_barra(F,'#26282b',[a,0,b],[a,.85,b],.05)}for(const y of[.24,.45,.66])h4_barra(F,'#26282b',[p[0],y,p[1]],[q[0],y,q[1]],.022);h4_barra(F,'#7a3524',[p[0],.86,p[1]],[q[0],.86,q[1]],.07)};
 bar([a0+.1,b1+.12],[a1-.1,b1+.12]);bar([a1-.1,b1+.12],[a1-.1,-68]);bar([a0+.1,b1+.12],[a0+.1,-68]);F.ch(m,b1+.12,w,.2);for(const a of[a0+.1,a1-.1])F.ch(a,(b1-68)/2,.2,-b1-68);
 h4_b(F,'#3f86b4',a1-.1,0,-63.7,.16,1.1,8.6);F.ch(a1-.1,-63.7,.2,8.8);for(const[p,q]of[[a0,LO.p0],[LO.p1,a1]]){h4_b(F,'#e8b820',(p+q)/2,0,b0-.05,q-p,1.1,.16);h4_b(F,'#d8342b',(p+q)/2,1.1,b0-.05,q-p,.08,.24,LISO);F.ch((p+q)/2,b0-.05,q-p,.2)}
 /* cocina a la izquierda de la entrada */
 h4_c(h4_sub(F,a0+.1,-63.4,Math.PI/2),'#f1ede0',-4.4,4.4,0,2.9,0);h4_c(h4_sub(F,a0,-63.4,-Math.PI/2),'#4f9a3f',-4.4,4.4,-.1,2.9,0);F.ch(a0,-63.4,.2,8.8);h4_c(h4_sub(F,a0+.1,-63.4,Math.PI/2),'#2c62a8',-4.4,4.4,.95,1.6,.01,TABL);
 h4_b(F,'#e8712a',-3.1,0,-63.4,.6,1.02,6.4);h4_b(F,'#ece9e0',-3.1,1.02,-63.4,.74,.06,6.6,LISO);F.ch(-3.1,-63.4,.7,6.5);h4_b(F,'#d8342b',-3.1,2.25,-63.4,.1,.5,6.5,LISO);h4_sub(F,-3.04,-63.4,Math.PI/2).l('PESCADO FRESCO DEL SAN JORGE',5.6,.34,'#d8342b','#fff6df',0,2.5,.02);
 h4_b(F,'#a9aeb0',-6.7,0,-63.2,.8,.92,3.2,LISO);F.ch(-6.7,-63.2,.9,3.3);for(let i=0;i<3;i++){F.p(TUBO,['#8d9396','#3a3d3f','#b9bec0'][i],-6.7,1.06,-64.2+i,.55,.28,.55);F.p(TUBO,'#c98a2a',-6.7,1.19,-64.2+i,.48,.04,.48)}h4_b(F,'#e9ecea',-6.7,0,-60.6,.8,1.85,.8,LISO);F.ch(-6.7,-60.6,.8,.8);
 if(!BAJO)for(let i=0;i<5;i++){F.p(TUBO,'#d9c48a',-3.1,1.2,-61-i*.9,.24,.24,.24);h4_ov(h4_sub(F,-2.72,-61-i*.9,Math.PI/2),['#e8712a','#8bbf3a','#d8342b'][i%3],0,1.16,0,.06)}
 /* mesas */
 LO.M.forEach(([a,b,l],i)=>{lo_mesa(F,a,b,i);const s=l?[[a,b+.74,Math.PI]]:[[a-.32,b+.72,Math.PI],[a+.38,b+.72,Math.PI],[a-.32,b-.72,0],[a+.38,b-.72,0]];s.forEach(([x,z,r],k)=>{if(BAJO&&k>1&&i>3)return;lo_silla(F,x,z,r,i+k)})})}
/* ---- solar, matas y orilla ---- */
function lo_solar(){const F=lo_F(),n=BAJO?9:20;for(let i=0;i<n;i++){const e=i%2?-1:1,a=e>0?LO.a1+1+r2()*2:LO.a0-1-r2()*1.6,b=-58-r2()*26,q=F.w(a,b);su_mata(q[0],alt(q[0],q[1])+.5,q[1],.8+r2()*.8)}
 for(let i=0;i<(BAJO?8:22);i++){const a=-9+r2()*21,b=-86.5-r2()*3.5,q=F.w(a,b);if(Math.abs(a-2)<9&&i%2)su_pasto(q[0],alt(q[0],q[1]),q[1],.7+r2()*.7);else su_mata(q[0],alt(q[0],q[1])+.2,q[1],.5+r2()*.5)}
 for(const[a,b]of[[-8.7,-82],[12.6,-83.5]]){const q=F.w(a,b);su_arbol(q[0],q[1],.95,su_VER[1],1)}
 /* tapias del solar */for(const[a,e]of[[-9.3,1],[12.4,-1]]){const T_=h4_sub(F,a,-37,e*Math.PI/2);h4_c(T_,'#a9573c',-22,22,-.2,2.2,0,LADR)}}
{const f=(b,R,fn)=>{const q=lo_w(2,b);OBRAS2.push([q[0],q[1],R,fn])};f(-36,30,lo_pasillo);f(-70,22,lo_salon);f(-72,30,lo_solar)}
