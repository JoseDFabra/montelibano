/* ---- callejon peatonal de la Carrera 8 (cj_): entre el colegio San Jorge, sede Simon Bolivar, y la Cancha Teresa Sierra ----
 Foto feb-2013 (no hay mas nueva; el dueño confirma que hoy es peatonal): cinco gradas de concreto con rampa angosta a la derecha, camino de concreto con palos a la orilla,
 muro blanco y azul del colegio con malla y porton azul, y la tapia de la cancha. La baranda no existe en la foto. Por la 17A entra a ras, en tierra.
 Mismo marco de 24-teresasierra.js: a cruza el callejon (cancha hacia +a), b baja de la 17A a la Calle 16 */
PEATONAL.push([[239.1,325.9],[276.5,283.8],[306.3,250.2]]);
const CJ_T=94,CJ_N=5,CJ_G=.38,CJ_A=[-2.6,2.1],cj_al=b=>alt(...ts_w(0,b)),cj_Y0=()=>cj_al(CJ_T+CJ_N*CJ_G+.4)+HAND,CJ_H=.155;
/* altura del camino: arriba de las gradas casi a nivel, hasta que lo alcanza la loma */
const cj_y=b=>{const h=cj_Y0()+CJ_N*CJ_H,g=cj_al(b)+.1;return Math.max(g,h+(CJ_T-b)*.002)};
{const a=ts_w(-2.75,95.9),W=(...q)=>q.map(p=>ts_w(...p));RESERVA.push(W([-4.4,5.4],[4.3,5.4],[4.3,97],[-4.4,97]));
 const O=(x,b,r,f)=>{const p=ts_w(x,b);OBRAS2.push([p[0],p[1],r,f])},R_=TS_R,
  /* losa plana que se pisa */pi=(a0,a1,b0,b1,y)=>{const q=ts_w((a0+a1)/2,(b0+b1)/2);PISOS.push({x:q[0],z:q[1],w:(a1-a0)/2+.03,d:(b1-b0)/2+.03,s:Math.sin(R_),c:Math.cos(R_),y})},
  P=(x,b,y)=>{const q=ts_w(x,b);return[q[0],y,q[1]]},
  bq=(c,a0,a1,b0,b1,y0,y1,ti=CONC)=>{const q=ts_w((a0+a1)/2,(b0+b1)/2);pon(UNO,c,q[0],(y0+y1)/2,q[1],R_,a1-a0,y1-y0,b1-b0,0,ti)},
  ch=(a0,a1,b0,b1)=>{const q=ts_w((a0+a1)/2,(b0+b1)/2);return choca(q[0],q[1],a1-a0,b1-b0,R_)};
 /* gradas, rampa y muro de contencion */
 O(0,95,7,()=>{const y=cj_Y0(),[A,Z]=CJ_A,m=.95,b0=CJ_T;for(let i=0;i<CJ_N;i++){const b1=b0+(CJ_N-i)*CJ_G,Y=y+(i+1)*CJ_H;bq(i%2?'#a29c90':'#aaa498',A,m,b0-.1,b1-CJ_G+CJ_G,y-.7,Y);bq('#8b857a',A,m,b1,b1+.012,Y-CJ_H,Y-.03);pi(A,m,b1-CJ_G,b1,Y)}
  const L=CJ_N*CJ_G,H=CJ_N*CJ_H,n=8;quad('#b3ada1',P(m,b0+L,y+.01),P(Z,b0+L,y+.01),P(Z,b0,y+H),P(m,b0,y+H),CONC);for(let i=0;i<n;i++)pi(m,Z,b0+L*(1-(i+1)/n),b0+L*(1-i/n),y+H*(i+.5)/n);
  bq('#8f897d',Z,Z+.2,b0-.2,b0+L,y-.6,y+H+.1);ch(Z,Z+.2,b0-.2,b0+L);bq('#cdc6a6',Z,4.88,b0-.18,b0,y-.8,y+H+.95,PANE);bq('#b9b39c',Z,4.88,b0-.22,b0+.04,y+H+.95,y+H+1.02);bq('#7d766a',Z+.2,4.88,b0,b0+.05,y-.4,y+.35);ch(Z,4.88,b0-.18,b0);bq('#cdc6a6',4.72,4.88,91,b0,y-.8,y+H+.95,PANE);ch(4.72,4.88,91,b0);
  sb_malla(ts_w(Z+.1,b0-.09),ts_w(4.8,b0-.09),3.4,y+H+1-alt(...ts_w(3.4,b0)),{c:'#5a2f28',m:'#8d8f8c',p:3,s:.5});
  /* esquina del muro del colegio, con su base azul */bq('#eceae4',A-.2,A,b0,b0+L+.1,y-.6,y+1.15,PANE);bq('#2f5fb0',A-.24,A+.03,b0,b0+L+.12,y-.6,y+.42,PANE);ch(A-.24,A+.03,b0,b0+L+.12);bq('#2f5fb0',A-.42,A+.05,b0+L-.1,b0+L+.32,y-.6,y+.75,PANE);ch(A-.42,A+.05,b0+L-.1,b0+L+.32);
  bq('#eceae4',-5.4,A-.2,b0+L-.1,b0+L+.08,y-.6,y+1.1,PANE);bq('#2f5fb0',-5.4,A-.2,b0+L-.13,b0+L+.11,y-.6,y+.4,PANE);ch(-5.4,A-.2,b0+L-.1,b0+L+.08);
  sb_malla(ts_w(-5.4,b0+L),ts_w(A-.1,b0+L),1.4,y+1.1-alt(...ts_w(-4,b0+L)),{c:'#3a6b52',m:'#5f8a72',p:3,s:.5})});
 /* el camino, por tramos; se pisa en losas de 4 m */
 const T0=30;for(let k=0;k<4;k++){const b0=T0+k*16,b1=b0+16;O(1,(b0+b1)/2,11,()=>{for(let i=0;i<4;i++){const p=b0+i*4,q=p+4,Y=cj_y((p+q)/2),[A,Z]=CJ_A;quad(i%2?'#a8a296':'#aea89c',P(A,q,Y),P(Z,q,Y),P(Z,p,Y),P(A,p,Y),CONC);quad('#a5794f',P(Z,q,Y-.02),P(4.75,q,Y-.02),P(4.75,p,Y-.02),P(Z,p,Y-.02),TIER);pi(A-.1,4.75,p,q,Y);
   /* muro del colegio: blanco, franja azul y malla; el porton azul va en b 86..88.6 */const po=k===3&&i===2;if(!po){const g=cj_al(q)-.5;bq('#eceae4',A-.2,A,p,q,g,Y+.75,PANE);bq('#2f5fb0',A-.22,A+.03,p,q,g,Y+.3,PANE);bq('#cfd3cf',A-.25,A+.05,p,q,Y+.75,Y+.81);ch(A-.2,A,p,q);sb_malla(ts_w(A-.1,p),ts_w(A-.1,q),1.5,Y+.8-cj_al((p+q)/2),{c:'#3a6b52',m:'#5f8a72',p:4,s:.55})}
   else{for(const b of[p+.2,q-.2]){bq('#2f5fb0',A-.35,A+.08,b-.2,b+.2,Y-.8,Y+2.7,PANE);bq('#e8c86a',A-.37,A+.1,b-.22,b+.22,Y+1.1,Y+1.5)}bq('#2f5fb0',A-.35,A+.08,p,q,Y+2.7,Y+3.05,PANE);bq('#eceae4',A-.3,A+.03,p+.4,q-.4,Y+2.5,Y+2.7);for(let j=0;j<9;j++)bq('#24497f',A-.15,A-.1,p+.5+j*.37,p+.54+j*.37,Y,Y+2.4);bq('#24497f',A-.16,A-.09,p+.4,q-.4,Y+1.2,Y+1.28);ch(A-.35,A+.08,p,q)}
   /* borde del lado de la cancha */const g=cj_al(q)-.4;if(Y>cj_al(q)+.2)bq('#8f897d',4.7,4.78,p,q,g,Y+.05)}
  /* palos a la orilla del camino */const b=b0+7,q=ts_w(3.5,b);if(k){sb_arbol(q[0],q[1],1.15);for(let j=0;j<sb_n(9,4);j++){const u=ts_w(2.4+r2()*2.1,b0+r2()*16);su_pasto(u[0],cj_y(b)-.02,u[1],.09+r2()*.1)}}else ch(4.75,4.9,b0,b1)})}
 /* arboles del patio del colegio, detras del muro */for(const b of[42,54,66,78,90])O(-5,b,5,()=>{const q=ts_w(-5,b);sb_arbol(q[0],q[1],.95)});
 /* anden seguido y derecho por la Calle 16, del colegio a la Carrera 9: tapa los cortes que dejaban las bocas de la Carrera 8 */
 {const ci=cr_calle('Calle 16'),Q=(t,o,h)=>{const k=cr_punto(ci,t),r=k.w/2+o,x=k.x+k.uz*r,z=k.z-k.ux*r;return[x,alt(x,z)+h,z]};for(let t=903;t<1019;t+=29){const m=Q(t+14.5,1,0);OBRAS2.push([m[0],m[2],17,()=>{for(let i=0;i<8;i++){const p=t+i*3.625,q=p+3.625;su_piso(i%2?'#b9b5ab':'#b4b0a6',Q(p,0,HAND+.012),Q(q,0,HAND+.012),Q(q,1.72,HAND+.012),Q(p,1.72,HAND+.012),CONC);quad('#9d988d',Q(q,0,-.05),Q(p,0,-.05),Q(p,0,HAND+.012),Q(q,0,HAND+.012),CONC)}}])}}
 /* tierra a ras por la 17A */O(0,18,16,()=>{sb_piso(ts_w(-4.3,5.4),ts_w(4.4,5.4),ts_w(4.4,30),ts_w(-4.3,30),.06,['#a98a66','#a58560','#ad8f6b'],LISO,sb_n(5,8))});
}
/* por ahi no suben motos ni carros: la grada los frena */
const cj_den=(x,z)=>{const u=x-TS_O[0],v=z-TS_O[1],a=u*TS_U[0]+v*TS_U[1],b=u*TS_V[0]+v*TS_V[1];return a>-2.9&&a<4.9&&b>29&&b<96.2};
