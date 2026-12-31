/* ---- Colegio San Bernardo, sede urbana (Carrera 9 con Calle 16, frente a la Cancha Teresa Sierra) y la tapia larga de la Calle 17 ----
 Fotos: Street View feb-2013 (portada, muro blanco y azul), satelite 2026 (lote, naves, arboles). Muro continuo por los cuatro costados y porton abierto.
 marco: origen en el fondo de la casa crema de la 9; u crece hacia la Carrera 11, v hacia la Calle 16 */
const CSB_9=cr_calle('Carrera 9'),CSB_B=[333.8,370.6],csb_u=[.933,.361],csb_9=(t,o)=>{const p=cr_punto(CSB_9,t);return[p.x+p.uz*o,p.z-p.ux*o]},csb_w=(a,b)=>[CSB_B[0]+a*csb_u[0]-b*csb_u[1],CSB_B[1]+a*csb_u[1]+b*csb_u[0]];
/* esquinas del colegio y del lote vecino de la 17 */
const CSB_P=[csb_9(69,7.6),[302,385.7],[319.6,408.8],[325.9,414.6],[341.8,393.2],[350.6,399.8],[363.8,382.2],CSB_B],CSB_N=[[341.2,350.2],[370.4,373.4],[363.8,382.2],CSB_B,[343.7,362.2],[336.2,353.3]];
RESERVA.push(CSB_P,CSB_N,[csb_9(69.2,5.3),csb_9(102,5.3),csb_9(102,7.7),csb_9(69.2,7.7)]);
{const c=csb_w(-6,15);LUGAR.sanbernardourbano=[c[0],c[1],'Colegio San Bernardo (sede urbana)',28]}
const CSB_G=78.5,CSB_BL='#edefee',CSB_AZ='#2350ad';/* centro de la portada, en metros de la Carrera 9 */
/* muro con zocalo azul, remate y columnas en cada tramo */
function csb_muro(A,B){const L=sb_L(A,B),n=Math.max(1,Math.ceil(L/4.5)),r=sb_giro(A,B);sb_muro(A,B,2.6,.2,CSB_BL,PANE,{zo:CSB_AZ,zh:.8,p:4.5,tapa:'#cfcdc4'});for(let i=0;i<=n;i++){const p=sb_mz(A,B,i/n);sb_p(UNO,CSB_BL,p[0],1.3,p[1],.32,3,.32,r,0,PANE);sb_p(UNO,CSB_AZ,p[0],.3,p[1],.36,1,.36,r,0,PANE);sb_p(UNO,CSB_AZ,p[0],2.86,p[1],.4,.12,.4,r)}}
function csb_portada(){const p=csb_9(CSB_G,7.6),q=csb_9(CSB_G,0),F=pu_F(p[0],p[1],Math.atan2(q[0]-p[0],q[1]-p[1]),alt(...p)),A=CSB_AZ;
 for(const e of[-1,1]){F.p(UNO,A,e*1.75,1.45,0,.7,3.5,.5,0,0,PANE);F.ch(e*1.75,0,.7,.5);/* hoja abierta hacia adentro */F.p(UNO,'#8f9a98',e*1.36,1.2,-.95,.06,2.3,1.35,0,0,CORT);F.ch(e*1.38,-.95,.1,1.35)}
 F.p(UNO,A,0,3.05,0,4.2,.95,.5,0,0,PANE);F.p(UNO,A,0,3.7,0,2.5,.36,.5,0,0,PANE);F.p(UNO,A,0,3.98,0,1.4,.24,.5,0,0,PANE);
 F.l('INSTITUCIÓN EDUCATIVA',2.5,.27,A,'#f4f2ea',0,3.66,.27);F.l('SAN BERNARDO',3.9,.48,A,'#f4f2ea',0,3.26,.27);F.l('SEDE URBANA',2.2,.25,A,'#f4f2ea',0,2.84,.27);
 F.q('#b5b0a3',[-1.3,.04,2.5],[1.3,.04,2.5],[1.3,.04,-3],[-1.3,.04,-3],CONC)}
/* nave de salones: a dos aguas, con el corredor hacia g=1 (Calle 16) o g=-1 */
function csb_nave(a,b,W,D,g,te,h=3){const p=csb_w(a,b),F=pu_F(p[0],p[1],sb_giro(csb_w(0,0),csb_w(1,0))+(g<0?Math.PI:0),Math.max(...[-1,1].flatMap(i=>[-1,1].map(j=>alt(...csb_w(a+i*W/2,b+j*D/2)))))+.12),x=W/2+.3,z=D/2+.4,y=h+1.5,n=Math.round(W/6);
 F.p(pu_MURO,CSB_BL,0,h/2-.4,0,W,h+.8,D,0,0,PANE);F.p(UNO,CSB_AZ,0,.35,D/2+.02,W,.9,.05);F.ch(0,0,W,D);
 F.q(te,[-x,h-.1,z+1.4],[x,h-.1,z+1.4],[x,y,0],[-x,y,0],ZINC);F.q(te,[x,h-.1,-z],[-x,h-.1,-z],[-x,y,0],[x,y,0],ZINC);F.q('#6d6a62',[x,h-.14,z+1.4],[-x,h-.14,z+1.4],[-x,y-.05,0],[x,y-.05,0],ZINC);
 F.t(CSB_BL,[W/2,h-.05,D/2],[W/2,h-.05,-D/2],[W/2,y-.1,0],PANE);F.t(CSB_BL,[-W/2,h-.05,-D/2],[-W/2,h-.05,D/2],[-W/2,y-.1,0],PANE);
 for(let i=0;i<n;i++){const c=-W/2+W*(i+.5)/n;pu_panel(F,CSB_AZ,c-1.8,1.05,D/2+.05,1,2.1,MADE);pu_panel(F,'#3a4a52',c+.8,1.65,D/2+.05,2.6,1.1,VIDR);F.p(UNO,'#cfd4d2',c+.8,1.65,D/2+.07,2.6,.05,.03)}
 for(let i=0;i<=n;i++)F.p(pu_PALO,CSB_AZ,-W/2+.1+i*(W-.2)/n,1.4,z+1.2,.1,2.9,.1)}
{const O=(p,r,f)=>OBRAS2.push([p[0],p[1],r,f]),P=CSB_P;
 /* costado de la 9 con la portada, jardinera de tierra y matas */
 O(csb_9(86,8),22,()=>{csb_muro(P[0],csb_9(CSB_G-2,7.6));csb_muro(csb_9(CSB_G+2,7.6),P[1]);csb_portada();for(const[a,b]of[[69.5,76.6],[80.4,100]])sb_piso(csb_9(a,5.3),csb_9(b,5.3),csb_9(b,7.5),csb_9(a,7.5),HAND+.01,'#a5835f',TIER,8);
  for(let i=0;i<sb_n(9,4);i++){const p=csb_9(i<5?70.5+i*1.25:81.5+(i-5)*4,6.6);su_mata(p[0],alt(...p)+.55,p[1],.45+r2()*.25,pic2(['#4f7238','#5b7d3c','#6a8f3e']),4)}});
 /* Calle 16, fondo de la esquina, Carrera 11 y fondo del lote de la 17 */
 O([316,402],22,()=>{csb_muro(P[1],P[2]);csb_muro(P[2],P[3])});
 O([341,402],20,()=>{csb_muro(P[3],P[4]);csb_muro(P[4],P[5])});
 O([354,384],24,()=>{csb_muro(P[5],P[6]);csb_muro(P[6],P[7]);csb_muro(P[7],P[0])});
 /* patio de tierra, cancha y tableros */
 O(csb_w(-6,14),24,()=>{const TI=['#b59068','#b08b63','#b8946d'];sb_piso(csb_w(-8.2,-4.2),csb_w(.5,.3),csb_w(8,43),csb_w(-23.6,25.4),.05,TI,TIER,sb_n(8,12));sb_piso(csb_w(-11.5,6),csb_w(1,6),csb_w(1,23),csb_w(-11.5,23),.09,'#b9b2a4',CONC,6);
  for(const e of[0,1]){const p=csb_w(-5.2,e?22.4:6.6),F=pu_F(p[0],p[1],sb_giro(csb_w(0,0),csb_w(1,0))+(e?Math.PI:0),alt(...p));F.p(TUBO,CSB_AZ,0,1.6,0,.16,3.3,.16);F.p(UNO,'#f4f4ef',0,3.2,.5,1.6,1,.06);F.p(TUBO,'#e0622a',0,2.85,.85,.5,.04,.5);F.p(UNO,CSB_AZ,0,3,.25,.1,.1,.6);F.ch(0,0,.25,.25)}
  const q=csb_w(3,2.5);sb_p(pu_PALO,'#d8d4c8',q[0],3,q[1],.08,6.2,.08);for(const[c,y,h]of[['#ffd23a',5.7,.4],['#1c4fa0',5.4,.2],['#d8342b',5.2,.2]])sb_p(UNO,c,q[0]+.6,y,q[1],1.1,h,.02)});
 O(csb_w(14.5,4.2),16,()=>csb_nave(14.5,4,25,6.2,1,'#857d86'));
 O(csb_w(15,14),16,()=>csb_nave(14.5,14.4,19,6,-1,'#9db59a'));
 /* ficus grandes del satelite: esquina de la 9 con 16, junto a la portada y hacia la 11 */
 for(const[a,b,k]of[[-17,23.5,1.5],[-10,29,1.7],[-1,34,1.8],[4,27,1.6],[-5.5,.8,1.3],[27.6,9.3,1]])O(csb_w(a,b),7,()=>sb_arbol(...csb_w(a,b),k,'#3f6330'));
 /* ---- lote vecino: tapia de la Calle 17 con porton rojo y tableros pintados, sin los avisos de 2013 ---- */
 const Q=CSB_N,q=t=>{const k=(t-5.3)/37.3;return[Q[0][0]+(Q[1][0]-Q[0][0])*k,Q[0][1]+(Q[1][1]-Q[0][1])*k]},m=(A,B,h,c)=>sb_muro(A,B,h,.18,c,PANE,{p:6}),pan=(A,B,s)=>{const c=sb_mz(A,B,.5),L=sb_L(A,B),F=pu_F(c[0],c[1],sb_giro(A,B)+(s<0?Math.PI:0),alt(...c));F.p(UNO,'#c0302c',0,1.2,.1,L,1.9,.04,0,0,PANE);F.p(UNO,'#eeeeea',0,1.2,.13,L-.35,1.6,.04,0,0,PANE)};
 O(q(13),20,()=>{m(Q[5],Q[0],2.4,'#e4e2da');m(q(5.3),q(13.2),2.4,'#eceae4');const a=q(14.7),F=pu_F(a[0],a[1],sb_giro(Q[0],Q[1])+Math.PI,alt(...a));F.p(UNO,'#8f2f28',0,1.15,0,2.8,2.4,.1,0,0,CORT);for(const e of[-1,1])F.p(UNO,'#6d6a62',e*1.5,1.25,0,.24,2.7,.24,0,0,CONC);F.ch(0,0,3.1,.24);m(q(16.3),q(23),2.4,'#eceae4');pan(q(17),q(22),-1)});
 O(q(33),20,()=>{m(q(23),q(30.8),2.4,'#eceae4');pan(q(23.6),q(30.4),-1);m(q(30.8),q(42.6),2.3,'#b9b5a9');m(Q[1],Q[2],2.4,'#e9e7e0')});
 for(const[x,z,k]of[[347.5,360.5,1.3],[354,366.2,1.35],[346,368.5,1.1],[365.5,375.6,1]])O([x,z],6,()=>sb_arbol(x,z,k));
 O([357.5,372.5],7,()=>{const F=pu_F(357.5,372.5,sb_giro(Q[0],Q[1]));F.p(pu_MURO,'#cdbfae',0,1.2,0,8,3,4.6,0,0,PANE);F.ch(0,0,8,4.6);F.q('#9a817c',[-4.3,2.7,2.7],[4.3,2.7,2.7],[4.3,3.5,-2.7],[-4.3,3.5,-2.7],ZINC)})}
su_TIERRA.delete('Carrera 12');/* en las fotos de la Calle 17 con 12 ya esta pavimentada */
