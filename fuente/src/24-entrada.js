/* ---- Entrada a Montelibano: Carrera 5 del hospital a la glorieta, puente peatonal del Katuma, colegio FEM y glorieta con las letras y el camion minero ----
 fotos: Street View jul 2026 (toda la via y la glorieta), ficha de la FEM jul 2025, satelite 2026.
 t = metros por el eje desde (945,-212) hacia el oriente; l = metros a la derecha (sur +, norte -).
 Tacasaluma, Los Cholos, Paimana (norte) y El Faro (sur x 1775-1965) van en 24-tacasaluma.js */
su_TIERRA.add('Hacienda Cuba');
const EN_V=[[945,-212],[1030,-243],[1119,-275.7],[1250,-322],[1375,-367],[1505,-413],[1583,-440],[1660,-467.3],[1690,-478],[1813,-521],[1925,-560],[2028,-597],[2110,-629],[2179,-648],[2240,-659],[2283.3,-652.5]];
const EN_G=[2301.5,-652.5];/* centro de la glorieta */
const en_S=(()=>{let T=0;return EN_V.slice(1).map((b,i)=>{const a=EN_V[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),s={a,L,t:T,ux:(b[0]-a[0])/L,uz:(b[1]-a[1])/L};T+=L;return s})})();
const en_seg=t=>{let s=en_S[0];for(const q of en_S)if(t>=q.t)s=q;return s};
const en_P=(t,l=0)=>{const s=en_seg(t),d=t-s.t;return[s.a[0]+s.ux*d-s.uz*l,s.a[1]+s.uz*d+s.ux*l]},en_T=x=>{let s=en_S[0];for(const q of en_S)if(x>=q.a[0])s=q;return s.t+(x-s.a[0])/s.ux},en_X=t=>en_P(t)[0],en_R=t=>{const s=en_seg(t);return Math.atan2(-s.uz,s.ux)};
const en_F=(t,l,g=0,y)=>{const p=en_P(t,l);return pu_F(p[0],p[1],en_R(t)+g,y===undefined?alt(p[0],p[1]):y)};
/* huecos del separador, en x */
const EN_HU=[[1085,1112],[1297,1316],[1650,1672],[1822,1847]],en_hu=x=>EN_HU.some(q=>x>q[0]&&x<q[1]);
{/* lotes: nada de casas de relleno a los lados */const f=(x0,x1,l0,l1)=>RESERVA.push([en_P(en_T(x0),l0),en_P(en_T(x1),l0),en_P(en_T(x1),l1),en_P(en_T(x0),l1)]);
 for(let x=946;x<2190;x+=62){const b=Math.min(x+62,2200);f(x,b,9.8,46);f(x,b,-46,-9.8)}
 RESERVA.push([[2200,-790],[2440,-790],[2440,-560],[2200,-560]],[[1350,-215],[1540,-215],[1600,-262],[1660,-215],[1590,-130],[1530,-60],[1350,-60]],[[1485,-396],[1655,-430],[1715,-370],[1715,-290],[1600,-190],[1485,-280]],[[2440,-760],[2600,-790],[2600,-690],[2440,-640]]);
 /* a los dos lados de la via al Katuma y del arranque de La Apartada */
 const K=[[1664,-452],[1668,-426],[1684,-385],[1694,-355],[1698,-313],[1685,-285],[1667,-262],[1613,-197],[1578,-162],[1545,-118],[1525,-80],[1520,-66]];for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),x=-(b[1]-a[1])/L,z=(b[0]-a[0])/L;for(const e of[-1,1])RESERVA.push([5.4,26].flatMap((d,k)=>(k?[b,a]:[a,b]).map(p=>[p[0]+x*e*d,p[1]+z*e*d])))}}
/* ---- ayudas ---- */
const en_YE='#d9a02a',en_GRI='#a9a69e',en_OL='#7f8a5c',en_VD=['#4a6b36','#567638','#3e6033','#5f7f3a'];
/* cara doble vertical delgada entre dos puntos 3D */
function en_hilo(c,A,B,g=.03){const u=q=>[q[0],q[1]+g,q[2]];quad(c,A,B,u(B),u(A),LISO);quad(c,B,A,u(A),u(B),LISO)}
/* malla ciclon con postes de p a q (mundo) */
function en_malla(p,q,o={}){if(fi_parte(p,q,(a,b)=>en_malla(a,b,o)))return;const h=o.h||2.1,L=Math.hypot(q[0]-p[0],q[1]-p[1]),N=Math.max(1,Math.round(L/3)),c=o.c||'#9aa0a0',y0=o.y||0,hy=(a,b)=>alt(a,b)+(typeof y0==='function'?y0(a,b):y0),P=i=>{const x=p[0]+(q[0]-p[0])*i/N,z=p[1]+(q[1]-p[1])*i/N;return[x,hy(x,z),z]},nx=(q[1]-p[1])/L*(o.lado||1),nz=-(q[0]-p[0])/L*(o.lado||1);
 for(let i=0;i<=N;i++){const a=P(i);pon(pu_TRON,o.po||'#b4b6b0',a[0],a[1]+h/2,a[2],.6,.09,h,.09,0,LISO);if(o.brazo)pon(pu_TRON,o.po||'#b4b6b0',a[0]+nx*.17,a[1]+h+.13,a[2]+nz*.17,Math.atan2(nx,nz),.07,.44,.07,.9,LISO);if(i===N)break;const b=P(i+1),up=(v,k)=>[v[0],v[1]+k,v[2]];
  for(const k of[.08,h-.05])en_hilo(c,up(a,k),up(b,k),.04);if(o.brazo)for(const k of[1,2]){const e=v=>[v[0]+nx*.17*k,v[1]+h+.12*k,v[2]+nz*.17*k];en_hilo('#8b8f8c',e(a),e(b),.025)}
  if(!BAJO){const m=o.den||5;for(let j=0;j<m;j++){const at=k=>{k=cl(k,0,1);return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]},w=h/3,k0=(j+.5)/m;en_hilo(c,up(at(k0-w*.32),.1),up(at(k0+w*.32),h-.08),.022);en_hilo(c,up(at(k0+w*.32),.1),up(at(k0-w*.32),h-.08),.022)}}}
 if(!o.libre)for(let i=0,n=Math.ceil(L/14);i<n;i++){const k=(i+.5)/n;choca(p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k,L/n,.25,Math.atan2(-(q[1]-p[1]),q[0]-p[0]))}}
/* cerca de alambre con estacas de madera */
function en_estacas(t0,t1,l,paso=4){const N=Math.max(1,Math.round((t1-t0)/paso));let a=null;for(let i=0;i<=N;i++){const p=en_P(t0+(t1-t0)*i/N,l),Y=alt(...p),b=[p[0],Y,p[1]];pon(pu_TRON,pic2(['#4a3d30','#5a4a38','#3c332a']),p[0],Y+.55,p[1],r2()*3,.14,1.3,.14,(r2()-.5)*.1,MADE);if(a)for(const k of[.4,.75,1.05])en_hilo('#8b8f8c',[a[0],a[1]+k,a[2]],[b[0],b[1]+k,b[2]],.02);a=b}}
function en_arbol(x,z,k,c,fino){if(!fi_fuera(x,z,.9))return;su_arbol(x,z,k,c||pic2(en_VD),fino);SOMBRAS.push([x,z,3*k]);choca(x,z,.6,.6)}
/* pared de monte: masas de hojas baratas a varias alturas */
function en_monte(t0,t1,l,g,d=1){const N=Math.round((t1-t0)/6*d*(BAJO?.6:1)),s=Math.sign(l);for(let i=0;i<N;i++){const p=en_P(t0+(t1-t0)*(i+r2())/N,l+s*r2()*g),R=2.4+r2()*2.2,y=alt(...p),h=1.4+r2()*5.4,c=pic2(['#3f5f2e','#4a6b36','#37562b','#567638','#5f7f3a']);if(h>3)pon(TRONCO,'#6a5843',p[0],y+h/2,p[1],0,.3,h,.3,0,CORTEZA);su_lobo(p[0],y+h,p[1],R,R*.8,c,BAJO?4:6)}
 for(let i=0,n=N*1.6;i<n;i++){const p=en_P(t0+(t1-t0)*r2(),l-s*r2()*1.5);su_mata(p[0],alt(...p)+.5,p[1],.8+r2()*.7,pic2(en_VD),BAJO?3:5)}}
const en_yerba=(t0,t1,l0,l1,n,h=.7)=>{for(let i=0;i<n*(BAJO?.4:1);i++){const p=en_P(t0+(t1-t0)*r2(),l0+(l1-l0)*r2());su_pasto(p[0],alt(...p),p[1],h*(.6+r2()*.8),pic2(['#6d8a3c','#7f9a46','#5f7638','#8c8f4c']))}};
/* mata de coralito (ixora) del separador; con flores a ratos */
function en_cora(x,y,z,s,flor){su_lobo(x,y+.4*s,z,.42*s,.46*s,pic2(['#3f6a2c','#4c7a34','#5a7f38','#6a5a34']),BAJO?3:5);if(flor)for(let i=0;i<(BAJO?1:3);i++){const a=r2()*6.28,u=Math.cos(a)*.13*s,v=Math.sin(a)*.13*s,X=x+Math.sin(a)*.3*s,Z=z+Math.cos(a)*.3*s;carta(HOJ.hoja,pic2(['#e0503a','#d8402e','#e8703a']),X,y+(.62+r2()*.25)*s,Z,u,0,v,-v*.5,.12*s,u*.5,0,1,0,1)}}
/* croton amarillo de la glorieta */
const en_crot=(x,y,z,s=.5)=>{const n=BAJO?3:5;for(let i=0;i<n;i++)su_penca(x,y,z,i*6.283/n+r2(),s*(.55+r2()*.3),s*.11,s*(.8+r2()*.3),s*.05,pic2(['#e0c02a','#d8b322','#b9b03a','#c99a26']))};
/* poste blanco de dos brazos del separador */
function en_poste2(x,z,r){const y=alt(x,z);pon(TUBO,'#cdd0cc',x,y+4.4,z,0,.19,8.8,.19,0,LISO);pon(TUBO,en_GRI,x,y+.25,z,0,.42,.5,.42,0,CONC);for(const e of[-1,1]){const s=Math.sin(r)*e,c=Math.cos(r)*e;pon(pu_TRON,'#cdd0cc',x+s*.75,y+9.35,z+c*.75,Math.atan2(s,c),.09,1.95,.09,.92,LISO);pon(UNO,'#8a8f90',x+s*1.85,y+9.95,z+c*1.85,Math.atan2(s,c),.24,.1,.7,0,LISO);no_foco(x+s*1.85,y+9.88,z+c*1.85,NCH.LED,17,1.1,2)}choca(x,z,.35,.35)}
/* poste verde oliva de la glorieta con lampara LED mirando a a */
function en_poste1(x,z,a,refl,y=alt(x,z)){pon(TRONCO,en_OL,x,y+4.2,z,0,.34,8.4,.34,0,CONC);const s=Math.sin(a),c=Math.cos(a);pon(pu_TRON,'#5c615c',x+s*.9,y+8.55,z+c*.9,a,.08,1.9,.08,1.25,LISO);pon(UNO,'#3b4040',x+s*2,y+8.86,z+c*2,a,.3,.09,.75,-.12,LISO);NOL=255;pon(UNO,'#f3ecc8',x+s*2.02,y+8.8,z+c*2.02,a,.22,.03,.55,-.12,LISO);NOL=0;no_foco(x+s*2.02,y+8.75,z+c*2.02,NCH.LED,17,1.1,2);if(refl)pon(UNO,'#23282b',x+s*.35,y+6.9,z+c*.35,a,.42,.34,.2,.5,LISO);choca(x,z,.4,.4)}
/* poste de energia con cables */
function en_luz(t,l,sig){for(let k=0;k<5&&!fi_fuera(...en_P(t,l),.5);k++)t+=2.5;const p=en_P(t,l),y=alt(...p),r=en_R(t);pon(TRONCO,'#8d8574',p[0],y+4.6,p[1],0,.26,9.4,.26,0,CORTEZA);pon(UNO,'#6b5a45',p[0],y+8.7,p[1],r+1.57,1.9,.12,.12,0,MADE);for(const e of[-.8,0,.8]){const a=en_P(t,l+e);pon(pu_TRON,'#4a3a33',a[0],y+8.85,a[1],0,.08,.2,.08);if(sig){const b=en_P(sig,l+e),yb=alt(...b),m=en_P((t+sig)/2,l+e);en_hilo('#1f2224',[a[0],y+8.95,a[1]],[m[0],(y+yb)/2+8.25,m[1]],.025);en_hilo('#1f2224',[m[0],(y+yb)/2+8.25,m[1]],[b[0],yb+8.95,b[1]],.025)}}choca(p[0],p[1],.35,.35)}
/* ---- separador, rayas y postes de un tramo ---- */
function en_sep(t0,t1){const N=Math.max(1,Math.round((t1-t0)/6));for(let i=0;i<N;i++){const a=t0+(t1-t0)*i/N,b=t0+(t1-t0)*(i+1)/N,m=(a+b)/2,x=en_X(m);if(en_hu(x)||x>2226)continue;const p=en_P(m),r=en_R(m),L=b-a+.05,y=alt(...p),pun=[-5,5].some(d=>en_hu(x+d)),am=pun||x>1995;
  for(const e of[-1,1]){const q=en_P(m,e*1.02);pon(UNO,am?(i%4===2?'#c9a04a':en_YE):i%3?'#8f8a80':'#9c968a',q[0],y+.08,q[1],r,L,.34,.2,0,CONC)}pon(UNO,x>1995?'#6f8038':i%3?'#8d6a4a':'#7f7044',p[0],y+.1,p[1],r,L,.26,1.86,0,x>1995?PAST:TIER);
  const pal=x>1700&&x<1820,due=x>1995,n=due?5:pal?3:4;for(let k=0;k<n;k++){const q=en_P(a+(b-a)*(k+.5+(r2()-.5)*.3)/n,(r2()-.5)*.35);if(due)su_lobo(q[0],y+.42,q[1],.75,.36,pic2(['#8fa52f','#7f9a2e','#a3b23a']),BAJO?3:5);else if(pal)en_crot(q[0],y+.22,q[1],.45);else if(r2()<.9)en_cora(q[0],y+.2,q[1],.8+r2()*.7,x>1360&&x<1500||r2()<.2)}
  if(pal&&i%3===0)su_coco(p[0],p[1],5.2+r2()*1.2)}
 for(let t=Math.ceil(t0/36)*36;t<t1;t+=36){const x=en_X(t);if(en_hu(x-2)||en_hu(x+2)||x>2215||Math.abs(x-1583)<12)continue;const p=en_P(t);x<1990?en_poste2(p[0],p[1],en_R(t)):en_poste1(p[0],p[1],en_R(t)+(Math.round(t/36)%2?0:Math.PI))}
 /* borde blanco y juntas de las losas */
 for(let t=t0;t<t1;t+=6)for(const l of[-4.6,4.6]){const x=en_X(t+3);if(en_hu(x))continue;const f=(d,e)=>{const p=en_P(t+d,l+e);return[p[0],alt(...p)+.085,p[1]]};if(x>1995)su_piso('#e9e6da',f(1.5,-.06),f(4.5,-.06),f(4.5,.06),f(1.5,.06),RAYA);else if(!BAJO)su_piso('#6f6b64',f(0,-3),f(.06,-3),f(.06,3),f(0,3),LISO)}}
/* resalto amarillo gastado sobre un sentido */
function en_tope(x,s){const t=en_T(x),f=(d,l,h)=>{const p=en_P(t+d,s*l);return[p[0],alt(...p)+h,p[1]]};for(const[a,b,h0,h1]of[[-2,-.8,.06,.13],[-.8,.8,.13,.13],[.8,2,.13,.06]])su_piso('#d9bb55',f(a,1.2,h0),f(b,1.2,h1),f(b,7.8,h1),f(a,7.8,h0),RAYA)}
/* senal de rombo */
function en_senal(x,l,c='#c9ccc8'){const t=en_T(x),p=en_P(t,l),y=alt(...p),r=en_R(t);pon(pu_TRON,'#b9bcb8',p[0],y+1.1,p[1],r,.07,2.2,.07,0,LISO);const u=Math.cos(r+1.57)*.42,v=-Math.sin(r+1.57)*.42,a=[p[0]+u,y+2.3,p[1]+v],b=[p[0],y+2.72,p[1]],d=[p[0]-u,y+2.3,p[1]-v],e=[p[0],y+1.88,p[1]];quad(c,a,b,d,e,LISO);quad(c,d,b,a,e,LISO);choca(p[0],p[1],.2,.2)}
/* valla publicitaria vieja, laminas grises sin texto */
function en_valla(x,z,r,w=11,h=3.2){const F=pu_F(x,z,r,alt(x,z));for(let i=0;i<=5;i++)F.p(pu_TRON,'#5b5f60',-w/2+i*w/5,1.6+h/2,-.12,.12,3.2+h,.12);const n=Math.round(w/1.8);for(let i=0;i<n;i++)for(let j=0;j<2;j++)F.p(UNO,pic2(['#9aa5a4','#a9b2b0','#8b9796','#c2c8c4']),-w/2+(i+.5)*w/n,1.7+h*(j+.5)/2,0,w/n-.02,h/2-.02,.06,0,0,LISO);F.ch(0,0,w,.4)}
/* ---- tramos de la via ---- */
function en_tramo(x0,x1){const t0=en_T(x0),t1=en_T(x1),Z=(a,b,f)=>{const p=Math.max(a,x0),q=Math.min(b,x1);if(q-p>1)f(en_T(p),en_T(q),q-p)},aqui=x=>x0<=x&&x1>x;en_sep(t0,t1);
 const fila=(a,b,l,paso,k,fino)=>{const t2=en_T(a),n=Math.floor((en_T(b)-t2)/paso);for(let i=0;i<n;i++){const u=t2+(i+.5+(r2()-.5)*.4)*paso;if(u<t0||u>=t1)continue;const p=en_P(u,l+(r2()-.5)*1.5);en_arbol(p[0],p[1],k*(.85+r2()*.3),null,fino)}};
 const cables=(a,b,l)=>{for(let u=en_T(a);u<en_T(b);u+=38)if(u>=t0&&u<t1)en_luz(u,l,u+38<en_T(b)?u+38:0)};
 /* norte */
 Z(1135,1285,(a,b)=>{en_malla(en_P(a,-11.2),en_P(b,-11.2),{brazo:1});en_monte(a,b,-15,18)});cables(1140,1290,-12.6);
 Z(1680,1800,(a,b,d)=>{en_estacas(a,b,-13.5);en_yerba(a,b,-10.2,-34,d*1.3,1.1)});fila(1690,1800,-17,34,1.2);
 Z(1800,2205,(a,b,d)=>{en_estacas(a,b,-11.8);en_yerba(a,b,-13,-40,d*.7,.45);en_monte(a,b,-41,8,.35)});fila(1800,2190,-12.6,13,1.45,1);
 /* sur */
 Z(958,1204,(a,b,d)=>{en_malla(en_P(a,11.2),en_P(b,11.2),{brazo:1});en_yerba(a,b,12,24,d*.5,.35)});fila(958,1204,13.6,15,1.35,1);cables(958,1204,10.6);
 fila(1212,1330,12.8,11,1.3,1);Z(1205,1330,(a,b,d)=>{en_estacas(a,b,11.4);en_monte(a,b,23,16,1.1);en_yerba(a,b,11,15,d*.5,.4)});
 Z(1255,1345,(a,b)=>{/* quebrada de agua cafe detras de los arboles */const N=Math.max(1,Math.round((b-a)/5));for(let i=0;i<N;i++){const f=(k,l,h)=>{const u=a+(b-a)*k/N,p=en_P(u,l+Math.sin(u*.09)*.9);return[p[0],alt(...p)+h,p[1]]};su_piso('#6b5238',f(i,17,.06),f(i+1,17,.06),f(i+1,21.6,.06),f(i,21.6,.06),VIDR);for(const[l0,l1]of[[16,17],[21.6,22.8]])su_piso('#6d563c',f(i,l0,l0<17?.02:.08),f(i+1,l0,l0<17?.02:.08),f(i+1,l1,l0<17?.08:.02),f(i,l1,l0<17?.08:.02),TIER)}for(let i=0;i<N*3;i++){const p=en_P(a+(b-a)*r2(),r2()<.5?16.6:22.3);su_pasto(p[0],alt(...p),p[1],.8+r2()*.9)}const p=en_P((a+b)/2,19.3);choca(p[0],p[1],b-a,4,en_R((a+b)/2))});
 fila(1340,1500,12.6,9.5,1.25,1);Z(1345,1500,(a,b,d)=>{en_estacas(a,b,11.4,3);en_yerba(a,b,11,24,d*.7,.6);en_monte(a,b,26,14,.8)});
 Z(1684,1773,(a,b)=>{en_malla(en_P(a,11.4),en_P(b,11.4),{brazo:1});en_monte(a,b,16,20,1.1)});
 Z(1967,2205,(a,b)=>{en_malla(en_P(a,11.8),en_P(b,11.8),{h:1.7,den:3});en_monte(a,b,15.5,22,1.15)});fila(1970,2200,14,17,1.3);cables(1967,2200,10.9);
 if(aqui(1145))en_crema();if(aqui(1212))en_paradero(en_T(1212));if(aqui(1700)){en_tope(1700,-1);en_farol(1712,10.6);en_farol(1690,11);en_senal(1742,-10.6)}if(aqui(1435))en_senal(1435,10.4);if(aqui(1362))en_tope(1362,-1);
 if(aqui(1856))en_betania();if(aqui(2168)){const p=en_P(en_T(2168),17);en_valla(p[0],p[1],en_R(en_T(2168))+Math.PI+.25)}}
/* farol blanco de copa */
function en_farol(x,l){const p=en_P(en_T(x),l),y=alt(...p);pon(TUBO,'#e6e8e4',p[0],y+1.3,p[1],0,.13,2.6,.13,0,LISO);pon(CONO,'#dfe9ea',p[0],y+2.75,p[1],0,.62,.5,.62,Math.PI,LISO);pon(TUBO,'#f2f4f0',p[0],y+3.02,p[1],0,.72,.08,.72,0,LISO);no_foco(p[0],y+2.7,p[1],NCH.CAL,10,1,1);choca(p[0],p[1],.2,.2)}
/* edificio crema con franjas verde agua, setos de coralito y parqueo, detras de la malla del sur */
function en_crema(){const F=en_F(en_T(1145),32,Math.PI),d=14;F.p(UNO,'#8f8b84',0,.03,11.5,54,.06,7,0,0,ASFA);
 for(const[a,w,h,c]of[[-17,18,4,'#ece6d2'],[4,24,5.4,'#efe8d4'],[21,10,4.4,'#a9c9b4']]){F.p(pu_MURO,c,a,h/2-.2,0,w,h+.4,d,0,0,LISO);F.p(pu_TAPA,'#c98a66',a,h+.08,0,w+.4,.24,d+.4,0,0,CONC);F.ch(a,0,w,d)}
 for(const[a,w]of[[-3,8],[21,8],[-19,9]]){F.p(UNO,'#a9c9b4',a,2.3,7.05,w,2.6,.14,0,0,LISO);for(let i=0;i<5;i++)F.p(UNO,'#e9ece6',a,1.5+i*.3,7.2,w-.6,.08,.16,.0,0,LISO)}F.p(pu_CARA,'#7f8b8d',8,1.2,7.04,1.6,2.4,1,0,0,CORT);
 for(const a of[-14,-4,13,22]){F.p(UNO,'#35552a',a,.5,8.3,5.4,.9,.8,0,0,LISO);for(let i=0;i<7;i++){const w=F.w(a-2.4+i*.8,8.4);en_cora(w[0],F.y0+.4,w[1],.95,1)}}}
/* paradero de concreto: dos aros en C y techo inclinado */
function en_paradero(t){const F=en_F(t,11.8,Math.PI),c='#cfc49a';for(const a of[-2.1,2.1]){const Q=[[1.1,.12],[-.7,.12],[-1.25,.75],[-1.2,1.7],[-.75,2.3],[1.2,2.75]];for(let i=0;i<5;i++){const A=Q[i],B=Q[i+1],L=Math.hypot(B[0]-A[0],B[1]-A[1]);F.p(UNO,c,a,(A[1]+B[1])/2,(A[0]+B[0])/2,.34,.24,L+.14,0,-Math.atan2(B[1]-A[1],B[0]-A[0]),CONC)}}F.p(UNO,'#bdb38c',0,2.62,.25,5,.13,2.7,0,-.22,CONC);F.p(UNO,c,0,.45,-.6,3.8,.1,.5,0,0,CONC);F.p(UNO,'#9b8f78',0,.03,0,5.4,.08,2.9,0,0,CONC);F.ch(0,-.9,4.6,.7)}
/* casa grande de tejas en el potrero del norte (casa de pastoral) */
function en_betania(){const F=en_F(en_T(1856),-38,0),w=26,d=9,h=3.2;F.p(pu_MURO,'#f1ede0',0,h/2-.2,0,w,h+.4,d,0,0,PANE);F.p(pu_CARA,'#a5634a',0,.4,d/2+.02,w,.8,1,0,0,PANE);for(let i=0;i<7;i++)i===3?pu_puerta(F,0,d/2,'#5a3a24',1.2):pu_ventana(F,-w/2+2+i*(w-4)/6,1.7,d/2,1.5,1.2);const X=w/2+1,Z=d/2+1,r=h+2.1;for(const e of[-1,1]){F.q(PU_TEJA[1],[-e*X,h-.1,e*Z],[e*X,h-.1,e*Z],[e*(X-4.5),r,0],[-e*(X-4.5),r,0],TEJA);F.t(PU_TEJA[0],[e*X,h-.1,e*Z],[e*X,h-.1,-e*Z],[e*(X-4.5),r,0],TEJA)}F.p(UNO,'#e4dcc9',0,h-.15,0,w+1.9,.1,d+1.9,0,0,LISO);F.ch(0,0,w,d)}
/* ---- puente peatonal del Katuma (junto a la FEM): la via pasa por debajo, letrero de 4 m ---- */
const en_BX=1590,en_loma=x=>{const d=Math.abs(x-en_BX),k=1-ss((d-10)/(x<en_BX?82:58));return .5+4*k};
/* talud del sur: barranca roja, monte y malla arriba. El del norte es de 24-tacasaluma.js */
function en_talud(x0,x1){const A=en_T(x0),B=en_T(x1),N=Math.max(1,Math.round((B-A)/(BAJO?7:4.5)));for(let i=0;i<N;i++){const a=A+(B-A)*i/N,b=A+(B-A)*(i+1)/N,H=t=>en_loma(en_X(t)),pt=(t,l,k)=>{const p=en_P(t,l);return[p[0],alt(...p)+k,p[1]]},O=()=>.02,v=t=>H(t)*.42,cap=(c,l0,h0,l1,h1,ti)=>su_piso(c,pt(a,l0,h0(a)),pt(b,l0,h0(b)),pt(b,l1,h1(b)),pt(a,l1,h1(a)),ti);
  cap('#b0673c',9.75,O,11.3,v,TIER);cap('#6f8a3e',11.3,v,14.2,H,PAST);for(let k=0;k<(BAJO?2:5);k++){const t=a+(b-a)*r2(),q=r2(),p=en_P(t,11+3.3*q);su_mata(p[0],alt(...p)+H(t)*(.36+.6*q)+.25,p[1],.55+r2()*.5,pic2(en_VD),4)}
  cap('#74903f',14.2,H,20,H,PAST);cap('#6b8a3c',20,H,31,O,PAST);const p=en_P((a+b)/2,20.4);choca(p[0],p[1],b-a+.2,21,en_R((a+b)/2))}
 en_malla(en_P(A,16),en_P(B,16),{brazo:1,libre:1,y:x=>en_loma(x)-.05});
 for(let i=0,n=(x1-x0)/9;i<n;i++){const t=A+(B-A)*(i+r2())/n,p=en_P(t,18.6+r2()*2);if(Math.abs(en_X(t)-en_BX)<6)continue;const y=alt(...p)+en_loma(p[0]),k=1+r2()*.5;pon(TRONCO,'#6a5843',p[0],y+2,p[1],r2()*6,.5*k,4.4,.5*k,0,CORTEZA);for(let j=0;j<4;j++)su_lobo(p[0]+(r2()-.5)*3.4,y+4+r2()*2.4,p[1]+(r2()-.5)*3.4,2*k,1.6*k,pic2(en_VD),BAJO?4:7,p[0],y+3.5,p[1])}}
function en_puente(){const t=en_T(en_BX),F=en_F(t,0),c='#a89f8c',Y=4.75,W=2.6;
 F.p(UNO,'#8f8778',0,Y+.12,0,W,.24,30,0,0,CONC);for(const x of[-1.05,1.05])F.p(UNO,c,x,Y-.42,0,.34,.86,25.6,0,0,CONC);for(let z=-10;z<=10;z+=5)F.p(UNO,'#8f8778',0,Y-.45,z,2,.6,.22,0,0,CONC);
 for(const e of[-1,1]){F.p(UNO,c,0,Y-1.35,e*11.7,3.3,1,.9,0,0,CONC);for(const x of[-1.15,1.15])F.p(UNO,'#b3a68c',x,Y-2.6,e*11.7,.5,2.2,.6,0,0,CONC);F.p(UNO,'#9c927f',0,Y-.6,e*13.6,3.4,1.5,3,0,0,CONC);/* talud pavimentado bajo el estribo */const K=[[-4,.05,e*9.8],[4,.05,e*9.8],[4,3.9,e*12.6],[-4,3.9,e*12.6]];e>0?F.q('#8a8072',K[1],K[0],K[3],K[2],CONC):F.q('#8a8072',...K,CONC);
  /* costados del estribo del norte, por si el talud vecino queda mas bajo */
  if(e<0){for(const s of[-1,1]){F.t('#7f8a4a',[s*4,3.9,-12.6],[s*4,.05,-9.8],[s*9,0,-13],PAST);F.t('#7f8a4a',[s*4,.05,-9.8],[s*4,3.9,-12.6],[s*9,0,-13],PAST);F.t('#7f8a4a',[s*4,3.9,-12.6],[s*9,0,-13],[s*4,3.9,-19],PAST);F.t('#7f8a4a',[s*9,0,-13],[s*4,3.9,-12.6],[s*4,3.9,-19],PAST)}F.q('#74903f',[-4,3.9,-12.6],[4,3.9,-12.6],[4,3.9,-19],[-4,3.9,-19],PAST);F.ch(0,-15,8.4,10.4)}else F.ch(0,13.5,6,6)}
 /* baranda alta de tubo con malla */
 for(const x of[-1.25,1.25]){for(let z=-12;z<=12;z+=2)F.p(pu_TRON,'#b9bcb6',x,Y+1.45,z,.08,2.45,.08,0,0,LISO);for(const h of[.4,1.25,2.1,2.65])F.p(UNO,'#b9bcb6',x,Y+h,0,.06,.06,24.2,0,0,LISO);if(!BAJO)for(let i=0;i<38;i++){const z=-12+i*.6;en_hilo('#a9aeaa',F.m([x,Y+.3,z]),F.m([x,Y+2.6,z+1.1]),.022);en_hilo('#a9aeaa',F.m([x,Y+2.6,z]),F.m([x,Y+.3,z+1.1]),.022)}}
 for(let z=-12;z<=12;z+=4)F.p(UNO,'#b9bcb6',0,Y+2.68,z,2.5,.05,.05,0,0,LISO);
 /* pasos amarillos con malla hacia cada lado */
 for(const e of[-1,1])for(const x of[-1.3,1.3]){for(const h of[1,2])F.p(UNO,'#c9a63a',x,Y+h-.1,e*15.3,.06,.06,6.4,0,0,LISO);for(let k=0;k<4;k++)F.p(pu_TRON,'#c9a63a',x,Y+.9,e*(12.4+k*2),.08,2.1,.08,0,0,LISO)}
 /* altura maxima, a los dos sentidos */
 for(const e of[-1,1]){const s=e*Math.PI/2,z=e>0?-3:3;F.p(UNO,'#f2f0e8',e*1.25,Y-.42,z,.06,.72,2.4,0,0,LISO);F.l('4.00 m',.72,.56,'#ffffff','#1d1d1d',e*1.29,Y-.42,z+e*.75,s);F.l('ALTURA MÁXIMA',1.4,.26,'#f2f0e8','#b3261e',e*1.29,Y-.28,z-e*.4,s);F.l('PERMITIDA',1.1,.24,'#f2f0e8','#b3261e',e*1.29,Y-.58,z-e*.4,s)}
 const p=en_P(t-5,0);en_poste2(p[0],p[1],en_R(t))}
/* ---- via al Katuma y al colegio: setos de coralito, mallas y canchas ---- */
const EN_K=[[1660,-467.3],[1668,-426],[1684,-385],[1694,-355],[1698,-313]];
function en_seto(a,b,n){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,p=(t,l)=>[a[0]+ux*t-uz*l*n,a[1]+uz*t+ux*l*n],r=Math.atan2(-uz,ux),m=p(L/2,5.35),y=alt(...m);pon(UNO,'#e9e7df',m[0],y+.2,m[1],r,L,.42,.16,0,CONC);const q=p(L/2,5.85);pon(UNO,'#35552a',q[0],y+.45,q[1],r,L,.8,.6,0,LISO);for(let t=.4;t<L;t+=BAJO?1.3:.8){const w=p(t,5.8+r2()*.2);en_cora(w[0],alt(...w)+.25,w[1],.95,r2()<.6)}choca(q[0],q[1],L,1.1,r);en_malla(p(0,6.9),p(L,6.9),{brazo:1,libre:1,lado:-n})}
function en_cancha(x,z,r,w=15,d=27,c='#5f9a7c'){const F=pu_F(x,z,r,alt(x,z)+.06),h=(c2,a,b,sx,sz,y=.05)=>F.p(UNO,c2,a,y,b,sx,.04,sz,0,0,LISO);F.p(UNO,c,0,0,0,w,.08,d,0,0,CONC);for(const e of[-1,1]){h('#f2f0e6',e*(w/2-.6),0,.08,d-1.2);h('#f2f0e6',0,e*(d/2-.6),w-1.2,.08);h('#a8553c',0,e*(d/2-3.4),4.6,5.6,.035);F.p(UNO,'#e6e4da',0,1.7,e*(d/2-.2),.16,3.4,.16,0,0,LISO);F.p(UNO,'#e6e4da',0,3.35,e*(d/2-.7),.12,.12,1.2,0,0,LISO);F.p(UNO,'#f5f5f0',0,3.35,e*(d/2-1.3),1.8,1.1,.06,0,0,LISO);F.p(TUBO,'#d8542a',0,3.02,e*(d/2-1.6),.46,.03,.46,0,0,LISO)}h('#f2f0e6',0,0,w-1.2,.08);pz_aro('#f2f0e6',x,z,1.8,.08,.15,14)}
/* bloque sencillo de colegio o club: muro, franja de ventanas y techo a dos aguas claro */
function en_bloque(x,z,r,w,d,h,o={}){const F=pu_F(x,z,r,alt(x,z)+.12),c=o.c||'#efece2',zo=o.zo||'#3f6f8a';F.p(pu_MURO,c,0,h/2-.2,0,w,h+.4,d,0,0,PANE);for(const e of[-1,1]){const g=e<0?Math.PI:0;F.p(pu_CARA,zo,0,.45,e*(d/2+.02),w,.9,1,g,0,PANE);const n=Math.max(2,Math.round(w/4));for(let i=0;i<n;i++)F.p(pu_CARA,PU_VID,-w/2+(i+.5)*w/n,h*.6,e*(d/2+.03),w/n*.66,h*.36,1,g,0,VIDR);F.q(o.t||'#b9c0be',[-e*(w/2+.8),h-.15,e*(d/2+1.3)],[e*(w/2+.8),h-.15,e*(d/2+1.3)],[e*(w/2+.8),h+d*.16,0],[-e*(w/2+.8),h+d*.16,0],ZINC);F.t(c,[e*w/2,h,e*d/2],[e*w/2,h,-e*d/2],[e*w/2,h+d*.14,0],PANE);for(let i=0;i<=n;i++)F.p(pu_PALO,'#e9e7df',-w/2+i*w/n,h/2,e*(d/2+1.1),.14,h,.14)}F.p(UNO,'#8d938f',0,h-.18,0,w+1.6,.06,d+2.6,0,0,LISO);F.ch(0,0,w,d)}
function en_seto2(i,n){en_seto(i?EN_K[i]:[1662.6,-453.8],EN_K[i+1],n)}
function en_katuma1(){for(const e of[-1,1])for(let i=0;i<5;i++)pon(UNO,i%2?'#1f2224':'#e8c22a',1662.4+e*(6.4+i*.8),alt(1662,-452)+.95,-455-e*i*.12,-.1,.8,.14,.14,0,LISO);en_cancha(1641,-405,.42)}
function en_katuma2(){en_cancha(1628,-377,.42);en_bloque(1622,-348,.1,40,13,4.2,{zo:'#d9d4c6'});en_bloque(1600,-306,1.62,50,13,4.2,{zo:'#d9d4c6'});for(let i=0;i<9;i++){const x=1625+r2()*50,z=-285-r2()*45;en_arbol(x,z,1+r2()*.4)}}
function en_tenis(){for(const x of[1510,1531])en_cancha(x,-336,.0,16,34,'#a8553c');en_malla([1498,-357],[1543,-357],{h:3});en_malla([1498,-315],[1543,-315],{h:3});en_malla([1498,-357],[1498,-315],{h:3});en_malla([1543,-357],[1543,-315],{h:3})}
/* coliseo cubierto del colegio */
function en_coliseo(){const F=pu_F(1569,-236,.02,alt(1569,-236)+.1),w=34,d=44,h=7;F.p(UNO,'#a9b3a6',0,0,0,w,.12,d,0,0,CONC);for(const e of[-1,1]){for(let i=0;i<=6;i++)F.p(UNO,'#e9e7df',e*(w/2-.3),h/2,-d/2+i*d/6,.4,h,.4,0,0,CONC);F.p(pu_MURO,'#d9d4c6',e*(w/2-.3),.6,0,.18,1.2,d,0,0,PANE);F.ch(e*(w/2-.3),0,.4,d)}
 const n=8,P=i=>{const k=i/n*2-1;return[k*(w/2+1),h+3.4*(1-k*k)]};for(let i=0;i<n;i++){const[a,ya]=P(i),[b,yb]=P(i+1);F.q('#dfe3e0',[a,ya,d/2+1],[b,yb,d/2+1],[b,yb,-d/2-1],[a,ya,-d/2-1],ZINC);F.q('#8a908e',[b,yb-.12,d/2+1],[a,ya-.12,d/2+1],[a,ya-.12,-d/2-1],[b,yb-.12,-d/2-1],ZINC)}for(const e of[-1,1]){F.p(UNO,'#f2f0e6',0,3.3,e*18,1.8,1.1,.06,0,0,LISO);F.p(UNO,'#e6e4da',0,1.7,e*18.7,.16,3.4,.16)}F.p(UNO,'#f2f0e6',0,.075,0,16,.03,.1,0,0,LISO)}
/* entrada de la FEM: muro de piedra con el nombre, escalones de ladrillo claro, materas y esferas blancas */
function en_fem(){const F=pu_F(1583.4,-180.6,Math.PI/4),w=6.2;
 F.p(UNO,'#8f897d',0,1.75,0,w,3.5,.5,0,0,CONC);const n=BAJO?60:210;for(let i=0;i<n;i++){const a=-w/2+.22+r2()*(w-.44),y=.3+r2()*3,s=.16+r2()*.16;F.p(BOL12,pic2(['#a39a8c','#8d7f70','#b8a68c','#75706a','#c2b49c','#9a8a78','#6d6a68']),a,y,.24,s,s*.75,.06,0,0,CONC)}
 F.p(UNO,'#b9bdbf',0,2.35,.36,3.9,1.15,.08,0,0,LISO);F.l('FEM',1.3,.55,'#b9bdbf','#3a3f42',-1.15,2.38,.415,0);['FUNDACIÓN','EDUCATIVA DE','MONTELÍBANO'].forEach((q,i)=>F.l(q,1.9,.27,'#b9bdbf','#3a3f42',.85,2.68-i*.3,.415,0));
 F.p(UNO,'#6b655c',0,1.18,.75,4.2,.55,.7,0,0,LADR);F.p(UNO,'#c2a183',0,.75,1.2,5.6,.6,.9,0,0,LADR);F.p(UNO,'#b8967a',0,.3,1.9,6.6,.6,1.2,0,0,LADR);
 F.l('SINCE 1981',2.4,.36,'#1f3f94','#f2d23a',0,.86,1.67,0);F.l('OFFERING A WORLD CLASS EDUCATION',4.4,.24,'#1f3f94','#f2d23a',0,.42,2.52,0);
 for(let i=0;i<9;i++){const q=F.w(-2+i*.5,.8);su_pasto(q[0],F.y0+1.4,q[1],.5+r2()*.3,'#5f6f3a')}
 for(const a of[-3.9,3.9]){F.p(TUBO,'#e6e3da',a,.62,2.1,.95,1.25,.95,0,0,CONC);F.p(TUBO,'#efece4',a,1.2,2.1,1.1,.12,1.1,0,0,CONC);const q=F.w(a,2.1);for(let i=0;i<6;i++)su_penca(q[0],F.y0+1.2,q[1],i*1.05,.9,.16,.8,.3,'#6f8f3a')}for(const[a,b,s]of[[-2,3,.3],[.9,3.1,.38],[3,2.9,.46]])F.p(pu_ESF,'#efece4',a,s,b,s,s,s,0,0,LISO);
 F.p(UNO,'#ddd6c4',0,.05,2.7,8.6,.14,1.7,0,0,TIER);F.p(UNO,'#9c3f3a',0,.06,3.6,8.8,.2,.16,0,0,LADR);F.ch(0,1.3,8.4,3.6);
 F.p(UNO,'#5f6664',0,3.95,-3,15,.12,7,0,.03,ZINC);for(const a of[-7,-2.4,2.4,7])for(const b of[.1,-6])F.p(pu_PALO,'#1f6b46',a,1.95,b,.14,3.9,.14);
 for(const a of[-5.4,5.4])for(const b of[.6,2.2])for(let k=0;k<4;k++)F.p(TUBO,k%2?'#1f2224':'#e8c22a',a,.15+k*.3,b,.2,.3,.2,0,0,LISO);
 for(const e of[-1,1]){const a=F.w(e*7.4,0),b=F.w(e*24,0);en_malla(a,b,{po:'#1f6b46',c:'#2f7a56'})}F.ch(-5.4,1.4,.4,2);F.ch(5.4,1.4,.4,2)}
function en_aulas(){en_bloque(1403,-188,0,62,11,4);en_bloque(1376,-168,Math.PI/2,28,11,4);en_bloque(1430,-168,Math.PI/2,28,11,4);en_bloque(1403,-132,.03,66,11,3.8);en_bloque(1495,-104,.05,34,12,3.8,{t:'#9aa6a4'});en_cancha(1470,-168,0);for(let i=0;i<12;i++)en_arbol(1445+r2()*90,-206+r2()*24,1+r2()*.4)}
/* ---- glorieta: isla con letras y camion ---- */
/* poligono convexo [x,y] extruido de z0 a z1 en el marco F (antihorario visto de frente) */
function en_ext(F,c,Q,z0,z1){const n=Q.length,r=[...Q].reverse();if(n===4){F.q(c,...Q.map(p=>[p[0],p[1],z1]),LISO);F.q(c,...r.map(p=>[p[0],p[1],z0]),LISO)}else for(let i=1;i<n-1;i++){F.t(c,[...Q[0],z1],[...Q[i],z1],[...Q[i+1],z1],LISO);F.t(c,[...Q[0],z0],[...Q[i+1],z0],[...Q[i],z0],LISO)}
 for(let i=0;i<n;i++){const A=Q[i],B=Q[(i+1)%n];F.q(c,[A[0],A[1],z1],[A[0],A[1],z0],[B[0],B[1],z0],[B[0],B[1],z1],LISO)}}
/* letras macizas en un cuadro de 1 x 1 */
const en_AB=(()=>{const g=.27,b=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],an=(cx,cy,rx,ry,gx,gy,a0,a1,n)=>{const R=[];for(let i=0;i<n;i++){const p=(k,x,y)=>{const a=a0+(a1-a0)*(i+k)/n;return[cx+Math.cos(a)*x,cy+Math.sin(a)*y]};R.push([p(0,rx,ry),p(1,rx,ry),p(1,rx-gx,ry-gy),p(0,rx-gx,ry-gy)])}return R},H=Math.PI;
 const A={M:[b(0,0,.24,1),b(.76,0,1,1),[[.24,1],[.24,.62],[.5,.18],[.5,.56]],[[.5,.56],[.5,.18],[.76,.62],[.76,1]]],N:[b(0,0,g,1),b(1-g,0,1,1),[[g,1],[g,.56],[1-g,0],[1-g,.44]]],T:[b(0,.74,1,1),b(.36,0,.64,.74)],E:[b(0,0,.3,1),b(.3,.76,.95,1),b(.3,.39,.86,.62),b(.3,0,.95,.24)],L:[b(0,0,.3,1),b(.3,0,.92,.26)],I:[b(.34,0,.66,1)],'Í':[b(.34,0,.66,.8),[[.36,.86],[.56,.86],[.78,1.06],[.5,1.06]]],A:[[[0,0],[.28,0],[.62,1],[.36,1]],[[.72,0],[1,0],[.64,1],[.38,1]],b(.24,.2,.76,.4)],
  O:n=>an(.5,.5,.5,.5,.27,.25,0,2*H,n),C:n=>an(.52,.5,.52,.5,.27,.25,H*.27,H*1.73,n),U:n=>[b(0,.4,g,1),b(1-g,.4,1,1),...an(.5,.42,.5,.42,g,.25,H,2*H,n)],P:n=>[b(0,0,.28,1),b(.28,.77,.5,1),b(.28,.38,.5,.6),...an(.5,.69,.48,.31,.26,.21,-H/2,H/2,n>>1)],R:n=>[...A.P(n),[[.42,.42],[.7,0],[1,0],[.7,.44]]],B:n=>[b(0,0,.3,1),b(.3,.79,.55,1),b(.3,.42,.55,.6),b(.3,0,.55,.21),...an(.55,.74,.4,.26,.26,.17,-H/2,H/2,n>>1),...an(.55,.27,.45,.27,.27,.17,-H/2,H/2,n>>1)],Q:n=>[...A.O(n),[[.55,.3],[.85,-.08],[1.02,.06],[.72,.42]]],'#':[b(.2,0,.36,1),b(.62,0,.78,1),b(0,.6,1,.76),b(0,.24,1,.4)]};return A})();
/* texto macizo centrado en x=0, base en y; w,h = letra; g = fondo */
function en_letras(F,tx,cs,y,z,w,h,g,sep,n){const L=tx.length*(w+sep)-sep;[...tx].forEach((k,i)=>{if(k===' ')return;const x0=-L/2+i*(w+sep),G=en_AB[k],c=cs[i%cs.length];for(const P of typeof G==='function'?G(n):G){let a=0;for(let j=0;j<P.length;j++){const p=P[j],q=P[(j+1)%P.length];a+=p[0]*q[1]-q[0]*p[1]}en_ext(F,c,(a>0?P:[...P].reverse()).map(p=>[x0+p[0]*w,y+p[1]*h]),z-g/2,z+g/2)}})}
const en_RG=2.007;/* las letras miran al oriente-nororiente, por donde llega la gente de La Apartada */
/* corona circular plana entre r0 y r1, altura h; f(ang medio) decide color o null */
function en_corona(F,r0,r1,h,n,f,ti){for(let i=0;i<n;i++){const a=i/n*6.28318,b=(i+1)/n*6.28318,c=typeof f==='function'?f((a+b)/2,i):f;if(!c)continue;const p=(t,r)=>[Math.sin(t)*r,h,Math.cos(t)*r];if(r0>0)F.q(c,p(a,r0),p(a,r1),p(b,r1),p(b,r0),ti);else F.t(c,[0,h,0],p(a,r1),p(b,r1),ti)}}
function en_borde(F,r,g,h0,h1,n,f){for(let i=0;i<n;i++){const a=(i+.5)/n*6.28318,c=f(a,i);if(c)F.p(UNO,c,Math.sin(a)*(r-g/2),(h0+h1)/2,Math.cos(a)*(r-g/2),2*r*Math.tan(Math.PI/n)+.02,h1-h0,g,a,0,CONC)}}
const en_Fg=()=>pu_F(EN_G[0],EN_G[1],en_RG,alt(...EN_G)),en_A0=Math.PI+.12,en_ram=a=>Math.abs(angd(a,en_A0))<.14;/* rampa azul al suroccidente */
function en_isla(){const F=en_Fg(),n=BAJO?28:44;
 en_borde(F,13.02,.34,-.4,.3,n,(a,i)=>en_ram(a)?null:i%5===2?'#c99a3a':en_YE);en_corona(F,0,6,.27,n,'#d8a95c',CONC);en_corona(F,6,9.9,.272,n,(a,i)=>i%2?'#b5645c':'#ad5c56',TABL);en_corona(F,9.9,11.5,.275,n,(a,i)=>i%2?'#dcb060':'#d3a656',CONC);en_corona(F,11.5,12.7,.262,n,a=>en_ram(a)?null:'#cfc3ac',TIER);
 {const q=(da,r,h)=>[Math.sin(en_A0+da)*r,h,Math.cos(en_A0+da)*r];F.q('#3f8fc4',q(-.15,11.4,.285),q(-.14,13.3,.1),q(.14,13.3,.1),q(.15,11.4,.285),LISO);if(!BAJO){const w=F.w(Math.sin(en_A0)*12.2,Math.cos(en_A0)*12.2);pz_aro('#f2f4f2',w[0],w[1],.42,.09,.24,10)}}
 for(let i=0,m=BAJO?46:104;i<m;i++){const a=i/m*6.283+r2()*.03;if(en_ram(a))continue;const r=11.8+r2()*.6,w=F.w(Math.sin(a)*r,Math.cos(a)*r);r2()<.8?en_crot(w[0],F.y0+.26,w[1],.55+r2()*.35):su_pasto(w[0],F.y0+.26,w[1],.3,'#6f8a3a')}
 /* anden interior levantado, plataforma del camion y base de las letras */
 const lim=Math.acos(.8);en_borde(F,7.3,.24,.2,.62,BAJO?20:30,a=>Math.abs(Math.cos(a))<.8?'#8f9290':null);for(const e of[-1,1])for(let i=0;i<8;i++){const p=k=>{const a=lim+(Math.PI-2*lim)*k/8;return[e*Math.sin(a)*7.1,.56,Math.cos(a)*7.1]},A=p(i),B=p(i+1),C=[e*3.4,.56,B[2]],D=[e*3.4,.56,A[2]];pz_q(F,'#dba95a',A,B,C,D,[0,1,0],CONC)}
 F.p(UNO,'#b3aea2',0,.6,-1.3,6.9,.76,11.6,0,0,CONC);F.p(UNO,'#8f9290',0,.42,-1.3,7.5,.36,12.1,0,0,CONC);
 F.p(UNO,'#8f9290',0,.42,6.7,13.4,.38,1.3,0,0,CONC);F.p(UNO,'#8f9290',0,.42,-8.2,8.8,.38,.9,0,0,CONC);F.p(UNO,'#f2f1ec',0,.72,-8.2,8.4,.3,.5,0,0,CONC);
 en_letras(F,'MONTELÍBANO',['#cf3630','#b4b0b8','#f2da26','#3cbd36','#1c62c6','#1d93a4','#cfcccf','#46204f','#c0242d','#f2da26','#e02d27'],.6,6.7,1.02,1.9,.55,.17,BAJO?12:20);
 {const w=F.w(0,-8.2),G=pu_F(w[0],w[1],en_RG+Math.PI,F.y0);en_letras(G,'#CAPITAL NIQUELERA',['#d8342b','#2b56b0','#f0cf2a','#e8722a','#2f9a44','#d8342b','#2b56b0','#e24fa0','#fff','#f0cf2a','#2b56b0','#2f9a44','#d8342b','#f0cf2a','#7a2f8a','#2b56b0','#2f9a44','#d8342b'],.87,0,.38,.62,.16,.07,BAJO?6:10)}
 F.ch(0,-1.3,7.5,12.1);F.ch(0,6.7,13.4,1.3);F.ch(0,-8.2,8.8,.9);
 for(const e of[-1,1])for(let i=0;i<4;i++){const w=F.w(e*(4.1+i*.75),5.4+(i%2)*.3);i<3?en_crot(w[0],F.y0+.5,w[1],1.05):su_lobo(w[0],F.y0+.8,w[1],.5,.35,'#a8542e',5)}
 for(const a of[-2.3,2.3])F.p(pu_PALO,'#e9ebe8',a,4.4,-7.5,.09,8.2,.09,0,0,LISO);
 /* bancas con espaldar rojo de malla y canecas de concreto */
 for(const[a,b,r]of[[7.9,4.6,1.05],[-7.9,4.6,-1.05],[8,-3.4,1.9],[-8,-3.4,-1.9]]){const s=Math.sin(r),o=Math.cos(r),q=(x,z)=>[a+x*o+z*s,b-x*s+z*o],p=(c,x,y,z,sx,sy,sz,ti)=>{const v=q(x,z);F.p(UNO,c,v[0],y,v[1],sx,sy,sz,r,0,ti)};p('#b9b5aa',0,.72,.1,2.5,.11,.5,CONC);for(const e of[-.8,.8])p('#a5a197',e,.47,.1,.18,.44,.34,CONC);p('#8e2a30',0,1.12,-.22,2.3,.3,.04,LISO);for(const e of[-.9,.9])p('#7a2026',e,.95,-.22,.06,.5,.06,LISO);const w=F.w(a,b);choca(w[0],w[1],2.5,.7,F.r+r)}
 for(const[a,b]of[[8.4,1.6],[-8.4,1.6],[7,-6.6],[-7,-6.6]]){F.p(UNO,'#a9a59b',a,.78,b,.62,1.02,.62,.4,0,CONC);F.ch(a,b,.7,.7)}
 for(const[a,rf]of[[.95,1],[2.15,0],[3.75,1],[4.75,0],[5.85,1]]){const w=F.w(Math.sin(a)*12.1,Math.cos(a)*12.1);en_poste1(w[0],w[1],en_RG+a,rf,F.y0+.2)}
 for(let i=0;i<6;i++)PISOS.push({x:EN_G[0],z:EN_G[1],w:12.6,d:3.4,s:Math.sin(i*Math.PI/6),c:Math.cos(i*Math.PI/6),y:F.y0+.28})}
/* ---- camion minero de tolva numero 22, sin marca. Frente hacia +Z ---- */
function en_camion(){const B=en_Fg(),[x,z]=B.w(0,-1.35),F=pu_F(x,z,en_RG,B.y0+.98),Y='#d99a2b',Y2='#c98a22',N='#1c1e20',G='#3a3d3e',n=BAJO?12:22;
 const eje=(c,a,y,b,r,w,ti)=>{for(let i=0;i<n;i++){const P=(k,s)=>{const t=(i+k)/n*6.2832;return[a+s*w/2,y+Math.cos(t)*r,b+Math.sin(t)*r]},t=(i+.5)/n*6.2832;pz_q(F,c,P(0,-1),P(1,-1),P(1,1),P(0,1),[0,Math.cos(t),Math.sin(t)],ti)}},
 cara=(c,a,y,b,r0,r1,e,h=0)=>{for(let i=0;i<n;i++){const P=(k,r,d=0)=>{const t=(i+k)/n*6.2832;return[a+e*d,y+Math.cos(t)*r,b+Math.sin(t)*r]};if(r0>0)pz_q(F,c,P(0,r1),P(1,r1),P(1,r0,-h),P(0,r0,-h),[e,0,0],LISO);else{const A=P(0,r1),D=P(1,r1),O2=[a,y,b];e>0?F.t(c,O2,D,A,LISO):F.t(c,O2,A,D,LISO)}}},
 rueda=(a,b,w,e)=>{const R=1.32;eje('#17181a',a,R,b,R,w,CONC);for(const s of[-1,1]){const f=s===e;cara('#202224',a+s*w/2,R,b,.78,R,s,.02);cara(Y2,a+s*w/2,R,b,.34,.78,s,f?.22:.05);cara('#8a6420',a+s*(w/2-(f?.2:.04)),R,b,0,.36,s)}if(!BAJO)for(let i=0;i<26;i++){const t=i/26*6.2832;F.p(UNO,'#101112',a+(i%2?.24:-.24)*w,R+Math.cos(t)*R,b+Math.sin(t)*R,w*.46,.07,.17,0,t,LISO)}};
 for(const e of[-1,1]){rueda(e*2.02,2.35,.82,e);rueda(e*1.22,-2.35,.72,e);rueda(e*2.08,-2.35,.72,e)}
 /* chasis, ejes, tanques */
 for(const e of[-1,1])F.p(UNO,Y2,e*.72,1.75,-.3,.34,.5,8.2,0,0,LISO);F.p(UNO,Y,0,1.32,-2.35,1.6,1,1,0,0,LISO);F.p(BOL12,Y2,0,1.32,-2.6,.75,.75,.95,0,0,LISO);F.p(UNO,G,0,1.35,2.35,3.4,.35,.4,0,0,LISO);F.p(UNO,Y2,1.75,1.55,.25,.9,.85,1.3,0,0,LISO);F.p(UNO,'#23262a',1.75,1.05,.25,.86,.2,1.2,0,0,LISO);F.p(TUBO,Y2,-1.75,1.5,.25,.95,1.3,.95,0,1.5708,LISO);
 for(const e of[-1,1]){F.p(TUBO,'#c9cdcc',e*.45,2.35,-1.05,.16,2,.16,0,-.45,LISO);F.p(TUBO,Y,e*.45,1.8,-.75,.28,1.3,.28,0,-.45,LISO);F.p(TUBO,G,e*1.35,2.1,1.35,.24,1,.24,0,0,LISO)}
 /* motor y frente */
 F.p(UNO,Y,0,1.95,3.35,3.1,1.55,2.2,0,0,LISO);F.p(UNO,'#15171a',0,2.02,4.47,2.1,1.2,.06,0,0,LISO);for(let i=0;i<9;i++)F.p(UNO,'#2b2f33',-.95+i*.237,2.02,4.51,.05,1.15,.05,0,0,LISO);F.p(UNO,Y2,0,1.02,4.35,4.5,.5,.6,0,0,LISO);F.p(UNO,Y,0,1.38,4.3,4.6,.16,.7,0,0,LISO);
 for(const e of[-1,1]){F.p(UNO,Y,e*1.95,2.1,4.15,.9,1.1,.5,0,0,LISO);for(const k of[-.18,.18])F.p(UNO,'#f3efd8',e*1.95+k,1.95,4.42,.28,.22,.05,0,0,LISO);F.p(UNO,Y,e*2.05,2.86,2.5,1.05,.12,2.3,0,0,LISO);F.p(UNO,Y,e*2.05,2.6,3.75,1.05,.12,.75,0,.75,LISO);F.p(UNO,Y,e*2.05,2.58,1.22,1.05,.12,.8,0,-.8,LISO)}
 /* plataforma y baranda negra */
 F.p(UNO,Y,0,2.96,2.95,5.2,.14,3.1,0,0,LISO);F.p(UNO,'#f0d23a',0,2.96,4.52,5.2,.12,.03,0,0,LISO);const ba=(a0,b0,a1,b1)=>{const L=Math.hypot(a1-a0,b1-b0),r=Math.atan2(-(b1-b0),a1-a0),m=Math.max(1,Math.round(L/.8));for(const h of[.55,1.05])F.p(UNO,N,(a0+a1)/2,3.02+h,(b0+b1)/2,L,.055,.055,r,0,LISO);for(let i=0;i<=m;i++)F.p(pu_TRON,N,a0+(a1-a0)*i/m,3.55,b0+(b1-b0)*i/m,.06,1.06,.06,0,0,LISO)};ba(-2.5,4.45,2.5,4.45);ba(2.5,4.45,2.5,2.9);ba(-2.5,4.45,-2.5,1.6);
 for(const e of[-1,1]){const a=e*1.9;for(const k of[-.28,.28])F.p(UNO,N,a+k,2,4.72,.05,2.3,.05,0,-.12,LISO);for(let i=0;i<6;i++)F.p(UNO,Y2,a,1+i*.38,4.86-i*.045,.55,.05,.2,0,0,LISO)}
 /* cabina del lado izquierdo del conductor */
 {const a=1.35,b=2.1,w=1.9,d=1.75,h=1.75,y=3.03;F.p(UNO,Y,a,y+.32,b,w,.64,d,0,0,LISO);F.p(UNO,'#22303a',a,y+1.12,b,w-.06,1,d-.06,0,0,VIDR);for(const e of[-1,1])for(const f of[-1,1])F.p(UNO,N,a+e*(w/2-.05),y+1.12,b+f*(d/2-.05),.12,1.05,.12,0,0,LISO);F.p(UNO,N,a+w/2,y+1.1,b-.1,.03,1.05,.08,0,0,LISO);F.p(UNO,N,a,y+h-.06,b,w+.12,.14,d+.12,0,0,LISO)}
 for(const[a,b]of[[2.75,3.6],[-2.75,3.8]]){F.p(UNO,N,a,3.85,b,.4,.05,.05,0,0,LISO);F.p(UNO,N,a*1.06,3.6,b,.32,.55,.09,0,0,LISO)}F.p(UNO,Y2,-1.5,3.45,1.75,1.3,.85,1.2,0,0,LISO);F.p(TUBO,G,-1.5,3.55,3,.75,.75,.75,0,0,LISO);
 /* tolva: costados, piso en cola de pato, frente y visera sobre la cabina */
 const S0=[[1.15,2.45],[-2.1,2.62],[-5.35,3.45],[-5.4,4.15],[.95,4.95]],W=2.62;
 for(const e of[-1,1]){for(let i=1;i<4;i++)for(const[o,c,s]of[[0,Y,e],[-.14,'#a87a30',-e]]){const m=q=>[e*(W+o),q[1],q[0]],a=m(S0[0]),b=m(S0[i]),d=m(S0[i+1]);const nx=(b[1]-a[1])*(d[2]-a[2])-(b[2]-a[2])*(d[1]-a[1]);nx*s>0?F.t(c,a,b,d,LISO):F.t(c,a,d,b,LISO)}
  const y=u=>4.95+(u-.95)*.126;F.p(UNO,Y2,e*(W+.03),(y(-5.4)+y(.95))/2-.08,-2.22,.26,.24,6.4,0,-.125,LISO);
  for(let i=0;i<5;i++){const z=.3-i*1.12,y1=y(z)-.15,y0=z>-2.1?2.6:2.62+(-2.1-z)*.2554;F.p(UNO,Y2,e*(W+.07),(y0+y1)/2,z,.16,y1-y0,.2,0,0,LISO);if(i<4)F.p(UNO,'#f2df3a',e*(W+.02),y1-.35,z-.56,.02,.1,.7,0,-.126,LISO)}
  F.p(UNO,Y2,e*(W+.05),3.3,-1.9,.24,.16,4.4,0,.12,LISO);F.p(UNO,'#a5302a',e*(W+.02),4.2,-1.5,.02,.3,.3,0,.78,LISO);F.l('22',.95,.5,Y,'#f7ea3a',e*(W+.06),3.95,-4.75,e*Math.PI/2)}
 const an=(c,a,b,o,s)=>pz_q(F,c,[-W,a[1]+o,a[0]],[W,a[1]+o,a[0]],[W,b[1]+o,b[0]],[-W,b[1]+o,b[0]],[0,s,0],LISO);
 for(const[i,j]of[[0,1],[1,2]]){an('#a87a30',S0[i],S0[j],.16,1);an(Y2,S0[i],S0[j],0,-1)}F.p(UNO,Y,0,3.8,-5.38,2*W,.7,.1,0,0,LISO);
 pz_q(F,'#a87a30',[W,2.6,1.05],[-W,2.6,1.05],[-W,4.95,.85],[W,4.95,.85],[0,0,-1],LISO);pz_q(F,Y,[-W,2.45,1.2],[W,2.45,1.2],[W,4.95,1],[-W,4.95,1],[0,0,1],LISO);
 an(Y,[3.85,5.25],[1,4.95],.08,1);an(Y2,[3.85,5.25],[1,4.95],-.06,-1);F.p(UNO,Y2,0,5.26,3.85,2*W,.2,.12,0,0,LISO);for(const e of[-1,1])F.p(UNO,Y2,e*W,5.12,2.42,.14,.24,2.88,0,-.105,LISO);if(!BAJO)for(let i=0;i<5;i++)F.p(UNO,Y2,-2+i,5,2.4,.12,.12,2.8,0,-.105,LISO);
 for(let i=0;i<4;i++)F.p(UNO,Y2,0,2.5+(i>1?(i-1)*.36:0),.4-i*1.5,4.6,.2,.18,0,0,LISO);
 F.l('22',.62,.46,'#f0d23a','#1d1d1d',-1.0,3.3,4.5,0)}
/* isleta de bordillo amarillo con seto o crotones, de A a B; ga y gb = anchos */
function en_isleta(A,B,ga,gb,o={}){const L=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/L,uz=(B[1]-A[1])/L,p=(t,l)=>[A[0]+ux*t-uz*l,A[1]+uz*t+ux*l],Q=[p(0,-ga/2),p(L,-gb/2),p(L,gb/2),p(0,ga/2)],h=.26,v=q=>[q[0],alt(...q)+h-.03,q[1]];su_piso(o.p||'#6f8038',...Q.map(v),o.ti||PAST);
 for(let i=0;i<4;i++){const a=Q[i],b=Q[(i+1)%4],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.2)continue;const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;pon(UNO,en_YE,x,alt(x,z)+.08,z,Math.atan2(-(b[1]-a[1]),b[0]-a[0]),l+.22,.44,.24,0,CONC)}
 const n=L*(BAJO?1:2.2)|0;for(let i=0;i<n;i++){const t=.6+r2()*(L-1.2),g=ga+(gb-ga)*t/L,w=p(t,(r2()-.5)*(g-.8));if(o.crot){if(o.libre&&o.libre(t,L))continue;en_crot(w[0],alt(...w)+h-.04,w[1],.5+r2()*.25)}else su_lobo(w[0],alt(...w)+h+.2,w[1],.8,.38,pic2(['#8fa52f','#7f9a2e','#a3b23a','#6f8f2c']),BAJO?3:5)}return{p,L}}
/* pintura en el piso */
const en_pin=(x,z,r,Q,c='#efece2')=>{const s=Math.sin(r),o=Math.cos(r),f=q=>{const X=x+q[0]*o+q[1]*s,Z=z-q[0]*s+q[1]*o;return[X,alt(X,Z)+.13,Z]};su_piso(c,f(Q[0]),f(Q[1]),f(Q[2]),f(Q[3]),RAYA)},en_flecha=(x,z,r)=>{en_pin(x,z,r,[[-.09,-1.6],[.09,-1.6],[.09,.5],[-.09,.5]]);en_pin(x,z,r,[[-.4,.5],[.4,.5],[.02,1.7],[-.02,1.7]])};
function en_alred(){const[X,Z]=EN_G,P=(a,r)=>[X+Math.sin(a)*r,Z+Math.cos(a)*r];
 for(let i=0;i<34;i++){const a=i/34*6.283,p=P(a,18.1);en_pin(p[0],p[1],a+Math.PI/2,[[-.06,-.8],[.06,-.8],[.06,.8],[-.06,.8]])}for(let i=0;i<48;i++){const a=i/48*6.283,p=P(a,13.5);en_pin(p[0],p[1],a+Math.PI/2,[[-.05,-.92],[.05,-.92],[.05,.92],[-.05,.92]],'#d9b045')}
 for(let i=0;i<8;i++){const a=i*.785+.3,p=P(a,i%2?15.8:20.4);en_flecha(p[0],p[1],a+Math.PI/2)}
 for(let i=0;i<9;i++){const a=en_RG+en_A0,p=P(a,13.9+i*1.05);en_pin(p[0],p[1],a,[[-1.7,-.27],[1.7,-.27],[1.7,.27],[-1.7,.27]])}
 /* isletas de cada boca */
 en_isleta([2229,-657],[2274,-653.9],1.9,6.2);en_poste1(2262,-654.7,2.4,1);en_poste1(2240,-656.2,-.6);
 const E=en_isleta([2331,-669.5],[2369,-685],6.4,1.8,{crot:1,p:'#c9a26a',ti:CONC,libre:t=>t>3&&t<17});
 {/* adorno blanco de arcos sobre pilar amarillo, bloque blanco y bancas */const w=E.p(9,0),y=alt(...w)+.22;pon(TUBO,en_YE,w[0],y+1.2,w[1],0,.42,2.4,.42,0,LISO);pon(TUBO,'#eceae2',w[0],y+3.3,w[1],0,.26,1.9,.26,0,LISO);for(let i=0;i<8;i++){const a=i/8*6.283,q=(u,d=0)=>[w[0]+Math.sin(a)*u*2.7,y+4+Math.sin(u*2.5)*1.5-d,w[1]+Math.cos(a)*u*2.7];for(let k=0;k<5;k++)en_hilo('#f4f3ee',q(k/5),q((k+1)/5),.1);for(const u of[.75,1]){const g=q(u,.6);pon(pu_TRON,'#f4f3ee',g[0],g[1]+.3,g[2],0,.05,.6,.05,0,LISO)}}choca(w[0],w[1],.7,.7);
  const r=.387,b=E.p(14.5,0);pon(UNO,'#efece4',b[0],alt(...b)+1,b[1],r,1.5,1.6,.5,0,CONC);choca(b[0],b[1],1.5,.6,r);for(const t of[4,12]){const c=E.p(t,1.4),k=E.p(t,1.68),y0=alt(...c);pon(UNO,'#b9b5aa',c[0],y0+.62,c[1],r,1.9,.1,.45,0,CONC);for(const e of[-.6,.6]){const d=E.p(t+e,1.4);pon(UNO,'#a5a197',d[0],y0+.4,d[1],r,.16,.4,.3,0,CONC)}pon(UNO,'#8e2a30',k[0],y0+.98,k[1],r,1.8,.28,.04,0,LISO);choca(c[0],c[1],1.9,.6,r)}const q=E.p(28,0);en_poste1(q[0],q[1],.4)}
 {const q=en_isleta([2291.5,-622.5],[2283.5,-605],2.6,1.4).p(7,0);en_poste1(q[0],q[1],4.4)}
 {const q=en_isleta([2311.8,-679.6],[2320,-684],2.4,2.6,{crot:1,p:'#8a7048',ti:TIER}).p(4.5,0);en_poste1(q[0],q[1],3.4)}
 for(const[a,g]of[[2.62,1],[1.25,0],[.55,1],[5.5,0]]){const p=P(a,25.6);en_poste1(p[0],p[1],a+Math.PI,g)}
 for(const[x,z,r]of[[2272,-683,.9],[2329,-634,2.2],[2316,-622,2.6]]){const y=alt(x,z);pon(pu_TRON,'#d8dad6',x,y+1,z,r,.08,2,.08,0,LISO);pon(UNO,'#f0a81c',x,y+2.1,z,r,.6,.75,.04,0,LISO);cartel('<',.5,.6,'#f0a81c','#1d1d1d',x+Math.sin(r)*.03,y+2.1,z+Math.cos(r)*.03,r);choca(x,z,.2,.2)}
 en_valla(2324,-606,.35,10);en_valla(2260,-622,.95,11)}
/* potreros, cercas y arboles alrededor de la glorieta */
const en_calle=(x,z,m)=>{const c=calleCerca(x,z);return c&&c.d<m};
function en_campoSE(){en_malla([2332,-632],[2312,-590],{h:1.3,den:1,po:'#8a7a62'});en_malla([2340,-640],[2420,-668],{h:1.3,den:1,po:'#8a7a62'});const v=(x,z)=>[x,alt(x,z)+.04,z];for(let i=0;i<5;i++){const x=2345+r2()*70,z=-590-r2()*40,R=3+r2()*4;su_piso('#b0673c',v(x-R,z-R*.4),v(x+R,z-R*.5),v(x+R*.8,z+R*.5),v(x-R*.8,z+R*.4),TIER)}for(let i=0;i<(BAJO?60:160);i++){const x=2330+r2()*95,z=-575-r2()*70;if(!en_calle(x,z,3))su_pasto(x,alt(x,z),z,.4+r2()*.5)}for(const[x,z]of[[2360,-612],[2392,-590],[2410,-628]])en_arbol(x,z,1.1)}
function en_campoSO(){en_malla([2214,-640],[2262,-634],{h:1.7,den:3});en_malla([2262,-634],[2256,-590],{h:1.7,den:3});for(let i=0;i<(BAJO?26:62);i++){const x=2200+r2()*58,z=-562-r2()*74;if(en_calle(x,z,6))continue;const y=alt(x,z),h=3+r2()*4.5,R=2.6+r2()*1.8;pon(TRONCO,'#6a5843',x,y+h/2,z,0,.36,h,.36,0,CORTEZA);su_lobo(x,y+h,z,R,R*.85,pic2(en_VD),BAJO?4:7)}for(const[x,z]of[[2216,-636],[2228,-637],[2242,-637],[2254,-627]])en_arbol(x,z,1.35,null,1)}
function en_campoNO(){const p=[2236,-673.5];pon(UNO,'#8b979c',p[0],alt(...p)+1,p[1],.15,1.7,2,1.3,0,LISO);pon(UNO,'#6f7a7e',p[0],alt(...p)+2.05,p[1],.15,1.95,.1,1.6,0,LISO);choca(p[0],p[1],1.7,1.3,.15);for(const[x,z,s]of[[2214,-673,1.6],[2226,-681,1.5],[2248,-685,1.7],[2262,-694,1.6],[2250,-706,1.4],[2222,-700,1.3]])en_arbol(x,z,s,null,1);for(let i=0;i<(BAJO?40:110);i++){const x=2205+r2()*72,z=-672-r2()*42;if(!en_calle(x,z,2.2))su_pasto(x,alt(x,z),z,.3+r2()*.5)}for(let i=0;i<3;i++)su_platano(2212+i*4,-687-i*2,3)}
/* colegio Bernardo Ospina Villa: salones bajos de techo claro entre arboles, cerca de palos y toldos azules */
function en_ospina(){const a=(x,z,r,w,d,t,c)=>{const F=pu_F(x,z,r,alt(x,z)+.12),h=3;F.p(pu_MURO,c||'#b5623f',0,.5,0,w,1.4,d,0,0,LADR);for(let i=0;i<=4;i++)for(const e of[-1,1])F.p(UNO,'#e6e0d0',-w/2+i*w/4,h/2,e*d/2,.22,h,.22,0,0,PANE);F.p(pu_MURO,'#e9e4d4',0,h/2,-d*.1,w*.72,h,d*.6,0,0,PANE);for(const e of[-1,1]){const X=w/2+.7,Z=d/2+.9;F.q(t,[-e*X,h-.2,e*Z],[e*X,h-.2,e*Z],[e*X,h+1.5,0],[-e*X,h+1.5,0],ZINC);F.q('#5c6462',[e*X,h-.27,e*Z],[-e*X,h-.27,e*Z],[-e*X,h+1.43,0],[e*X,h+1.43,0],ZINC)}F.ch(0,0,w,d)};
 a(2321,-752,.2,17,13,'#b9c4c6');a(2337,-731,.35,19,12,'#cfd6d4');a(2313,-731,1.75,16,8,'#8d7a62');a(2299,-757,.5,11,11,'#a9b4b6');
 for(const[x,z]of[[2330,-717],[2341,-713]]){const F=pu_F(x,z,.35,alt(x,z));F.p(UNO,'#2f6fc4',0,2.5,0,6.5,.06,3.2,0,.14,LISO);for(const e of[-3,3])for(const b of[-1.4,1.4])F.p(pu_TRON,'#8d9295',e,1.25,b,.08,2.5,.08)}
 const p=[2316,-694],q=[2392,-707],n=BAJO?44:95;for(let i=0;i<=n;i++){const x=p[0]+(q[0]-p[0])*i/n,z=p[1]+(q[1]-p[1])*i/n;pon(pu_TRON,pic2(['#5a4a38','#6b5a45','#4a3d30']),x,alt(x,z)+.6,z,r2()*3,.09,1.2+r2()*.3,.09,0,MADE)}for(const k of[.45,.95])en_hilo('#5a4a38',[p[0],alt(...p)+k,p[1]],[q[0],alt(...q)+k,q[1]],.05);choca(2354,-700.5,77,.3,Math.atan2(13,76));
 for(const[x,z,s]of[[2322,-704,1.5],[2338,-704,1.7],[2352,-709,1.8],[2368,-712,1.7],[2384,-716,1.6],[2306,-714,1.5],[2352,-742,1.7],[2330,-768,1.6],[2362,-728,1.7]])en_arbol(x,z,s,'#3f6a2e',!BAJO)}
/* casa del occidente del camino de la Hacienda Cuba */
function en_cuba(){const F=pu_F(2264,-715,1.2,alt(2264,-715)+.1),w=14,d=12,h=2.9;F.p(pu_MURO,'#c9a27c',0,h/2-.2,0,w,h+.4,d,0,0,PANE);pu_puerta(F,-2,d/2,'#5a3a24');pu_ventana(F,3,1.6,d/2,1.4,1.1);for(const e of[-1,1]){const X=w/2+1.4,Z=d/2+1.4;F.q('#a9b4b6',[-e*X,h-.2,e*Z],[e*X,h-.2,e*Z],[e*2,h+2,0],[-e*2,h+2,0],ZINC);F.t('#9aa6a8',[e*X,h-.2,e*Z],[e*X,h-.2,-e*Z],[e*2,h+2,0],ZINC)}F.ch(0,0,w,d);for(const[x,z,s]of[[2283,-702,1.4],[2272,-734,1.4],[2250,-728,1.5]])en_arbol(x,z,s,null,!BAJO)}
/* ---- registro por tramos ---- */
{const add=(x,z,r,f)=>OBRAS2.push([x,z,r,f]);
 for(let x=948;x<2215;x+=52){const a=x,b=Math.min(x+52,2228),m=en_P(en_T((a+b)/2));add(m[0],m[1],60,()=>en_tramo(a,b))}
 for(let x=1504;x<1650;x+=38){const a=x,b=Math.min(x+38,1644),m=en_P(en_T((a+b)/2),15);if(b-a>1)add(m[0],m[1],42,()=>en_talud(a,b))}
 add(...en_P(en_T(en_BX)),20,en_puente);add(1660,-430,40,en_katuma1);for(let i=0;i<3;i++)for(const n of[-1,1])add((EN_K[i][0]+EN_K[i+1][0])/2+n*5.8,(EN_K[i][1]+EN_K[i+1][1])/2,26,()=>en_seto2(i,n));add(1620,-345,55,en_katuma2);add(1520,-336,30,en_tenis);add(1569,-236,32,en_coliseo);add(1584,-180,30,en_fem);add(1430,-160,90,en_aulas);
 add(...EN_G,14,en_isla);add(EN_G[0]+.1,EN_G[1],8,en_camion);add(EN_G[0],EN_G[1]+.1,60,en_alred);add(2370,-620,60,en_campoSE);add(2235,-600,45,en_campoSO);add(2240,-690,45,en_campoNO);add(2335,-730,55,en_ospina);add(2264,-715,25,en_cuba);
 Object.assign(LUGAR,{glorieta:[...EN_G],puentekatuma:en_P(en_T(en_BX)),fem:[1592,-172],ospina:[2321,-740]})}
