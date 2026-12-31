/* ---- Cementerio Montes del Libano (Carrera 5 con Calle 20C) y la acera norte hasta x 525. Street View jul-2026 y satelite ----
 marco: a crece hacia el este, b=0 es el filo interior del anden y baja hacia el fondo. La porteria queda en a=0 (x~357). */
const CE=(()=>{const ci=cr_calle('Carrera 5'),p=cr_punto(ci,867.4),l=-1,nx=-p.uz*l,nz=p.ux*l,R=p.w/2+ANDEN;return{x:p.x+nx*R,z:p.z+nz*R,r:Math.atan2(-nx,-nz)}})();
const ce_w=(a,b)=>{const s=Math.sin(CE.r),c=Math.cos(CE.r);return[CE.x+a*c+b*s,CE.z-a*s+b*c]},ce_F=()=>pu_F(CE.x,CE.z,CE.r,alt(CE.x,CE.z)),ce_y=(F,a,b)=>alt(...F.w(a,b))-F.y0;
/* la carrera dobla en x 370: para la acera norte hacia el este va otro marco, con la misma cuenta de a */
const CE2=(()=>{const p=cr_punto(cr_calle('Carrera 5'),900),l=-1,nx=-p.uz*l,nz=p.ux*l,R=p.w/2+ANDEN,k=(p.x-356.9)/p.ux;return{x:p.x-p.ux*k+nx*R,z:p.z-p.uz*k+nz*R,r:Math.atan2(-nx,-nz)}})();
const ce_w2=(a,b)=>{const s=Math.sin(CE2.r),c=Math.cos(CE2.r);return[CE2.x+a*c+b*s,CE2.z-a*s+b*c]},ce_F2=()=>pu_F(CE2.x,CE2.z,CE2.r,alt(CE2.x+40,CE2.z));
RESERVA.push([ce_w(-41,0),ce_w(27,0),ce_w(27,-63),ce_w(-36,-63)],[ce_w2(27,0),ce_w2(100,0),ce_w2(100,-20),ce_w2(27,-34)],[ce_w2(100,0),ce_w2(150,0),ce_w2(150,-9),ce_w2(100,-20)]);
const CE_B='#eceae2',CE_AZ='#6fb0dd';
const ce_c=(F,c,a,y,b,sx,sy,sz,ti=LISO,g=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,g,rx,ti);
/* piso por tramos sobre el terreno */
function ce_piso(F,a0,a1,b0,b1,c,ti,dy=.05,p=4){const n=Math.max(1,Math.ceil((a1-a0)/p)),m=Math.max(1,Math.ceil((b1-b0)/p)),q=(i,j)=>{const a=a0+(a1-a0)*i/n,b=b0+(b1-b0)*j/m;return[a,ce_y(F,a,b)+dy,b]};if(ti===TABL)ANG=((F.r%Math.PI+Math.PI)%Math.PI)/Math.PI*255;for(let i=0;i<n;i++)for(let j=0;j<m;j++)F.q(c,q(i,j+1),q(i+1,j+1),q(i+1,j),q(i,j),ti);ANG=0}
/* tapia blanca de balaustres con columnas, como la del frente */
function ce_tapia(F,a0,a1,b,H=1.9){const n=Math.max(1,Math.round((a1-a0)/4)),l=(a1-a0)/n;for(let i=0;i<=n;i++){const a=a0+i*l,y=ce_y(F,a,b);ce_c(F,'#f5f3ec',a,y+H/2,b,.32,H+.5,.32,PANE);ce_c(F,'#ffffff',a,y+H+.32,b,.42,.12,.42,CONC);if(i===n)break;const m=a+l/2,k=ce_y(F,m,b);ce_c(F,CE_B,m,k+.25,b,l,.9,.2,PANE);ce_c(F,CE_B,m,k+H-.05,b,l,.2,.24,CONC);ce_c(F,CE_B,m,k+1.22,b,l,.1,.2,CONC);const c=Math.round(l/(BAJO?.42:.21));for(let j=0;j<c;j++){const x=a+.16+(j+.5)*(l-.32)/c;ce_c(F,'#f1efe7',x,k+1.24,b,.09,1.1,.13)}}const q=F.w((a0+a1)/2,b);choca(q[0],q[1],a1-a0,.32,F.r)}
/* muro de bovedas: gavetas en cuadricula. vacias: obra nueva sin tapar. g: giro del frente */
function ce_bovedas(F,a,b,g,n,m,o={}){const G=cr_sub(F,a,b,g),y=ce_y(F,a,b),W=n*.86+.12,H=m*.78+.2,D=2.35,c=o.c||'#dcd9cf';G.p(pu_TAPA,c,0,y+H/2-.2,-D/2,W,H+.4,D,0,0,CONC);if(!o.nueva)G.p(pu_TAPA,'#efece3',0,y+H+.06,-D/2+.06,W+.24,.12,D+.3,0,0,CONC);
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const x=-W/2+.49+i*.86,h=y+.12+j*.78,e=r2(),v=o.nueva||e<.1,k=v?'#26241f':pic2(['#f6f5f0','#f6f5f0','#dfe3e4','#cfe0ea','#c9c5ba','#3f4347','#e9dcc4']);cr_v(G,k,x-.36,x+.36,h,h+.64,.012,v?LISO:e<.5?TABL:CONC,v?[.6,.6,.3,.3]:null);if(!v){cr_b(G,x,h+.26,x,h+.52,.02,.035,k==='#3f4347'?'#d8d4c8':'#6a6862');cr_b(G,x-.09,h+.43,x+.09,h+.43,.02,.035,k==='#3f4347'?'#d8d4c8':'#6a6862');if(e>.62)for(let u=0;u<2;u++)G.p(BOL12,pic2(['#d23a50','#f0c93a','#e8a0b0','#f4f1ea','#8a5ac0']),x-.2+u*.4,h+.1,.09,.08,.08,.07)}}
 for(let i=0;i<=n;i++)G.p(UNO,o.nueva?'#c2beb3':'#e6e3da',-W/2+.06+i*.86,y+H/2,.03,.1,H,.1,0,0,CONC);for(let j=0;j<=m;j++)G.p(UNO,o.nueva?'#c2beb3':'#e6e3da',0,y+.06+j*.78,.03,W,.1,.1,0,0,CONC);
 if(o.nueva)for(let i=0;i<=n;i+=2)for(const u of[-.12,.12])G.p(pu_PALO,'#7a4a36',-W/2+.1+i*.85,y+H+.3,-.3+u,.03,.8,.03);G.ch(0,-D/2,W,D)}
const CE_T=['#f4f3ee','#f4f3ee','#e6e4dc','#cfe2ee','#b9c4c6','#e9e0cc','#9fc3dc','#f0d9d4'];
/* una tumba: base, tapa, cabecera y cruz. mira hacia +b */
function ce_tumba(F,a,b){const y=ce_y(F,a,b),e=r2(),h=e<.45?.45:e<.8?.75:1.15,c=pic2(CE_T),t=r2()<.4?TABL:CONC,d=cr_osc(c,.12);F.p(pu_TAPA,c,a,y+h/2-.1,b,.9,h+.2,2,0,0,t);if(h>.5)F.p(pu_TAPA,d,a,y+h+.04,b,1,.09,2.1,0,0,CONC);const z=b-.86,H=.35+r2()*.45;ce_c(F,c,a,y+h+H/2,z,.72,H,.16,t);const k=pic2(['#f7f6f2','#f7f6f2','#4a4d50','#8d9296','#b9a26a']),Y=y+h+H;ce_c(F,k,a,Y+.27,z,.07,.56,.07);ce_c(F,k,a,Y+.34,z,.34,.07,.07);
 if(e>.5&&!BAJO){F.p(TUBO,pic2(['#a8553a','#dcd8cc','#3f6f8a']),a+.2,y+h+.18,z+.22,.14,.2,.14);for(let i=0;i<3;i++)F.p(BOL12,pic2(['#d23a50','#f0c93a','#e8a0b0','#f4f1ea','#8a5ac0']),a+.2+(i-1)*.08,y+h+.34+(i%2)*.06,z+.22,.07,.06,.07)}}
/* mausoleo con techo a dos aguas y reja */
function ce_mausoleo(F,a,b,g,c='#f4f3ee'){const G=cr_sub(F,a,b,g),y=ce_y(F,a,b);G.p(pu_MURO,c,0,y+1.1,-1.3,2.3,2.6,2.6,0,0,TABL);G.p(prisma,'#c9c6bc',0,y+2.4,-1.3,2.7,.7,3,0,0,CONC);cr_v(G,'#26241f',-.6,.6,y+.1,y+2,.012,LISO,[.6,.6,.35,.35]);cr_reja(G,-.6,.6,y+.1,y+2,.05,'#2c2f31',3);G.p(UNO,'#f7f6f2',0,y+3.35,-1.3,.09,.8,.09);G.p(UNO,'#f7f6f2',0,y+3.5,-1.3,.46,.09,.09);G.ch(0,-1.3,2.3,2.6)}
function ce_frente(){const F=ce_F();
 /* jardin alto con filo azul; el paso de la porteria es de tableta roja */
 const M=(a0,a1)=>{const n=Math.ceil((a1-a0)/5),l=(a1-a0)/n;for(let i=0;i<n;i++){const a=a0+(i+.5)*l,y=ce_y(F,a,-.1);ce_c(F,CE_AZ,a,y+.2,-.12,l+.01,.75,.22,PANE);ce_c(F,'#9ccbea',a,y+.6,-.12,l,.05,.28,CONC)}ce_piso(F,a0,a1,-5.3,-.2,'#647c3e',PAST,.5,3);const q=F.w((a0+a1)/2,-2.7);choca(q[0],q[1],a1-a0,5.2,F.r)};
 M(-29,-3.4);M(3.4,26);ce_piso(F,13,27,-.1,1.9,'#b9b2a4',CONC,.05,3);ce_piso(F,-3.2,3.2,-6.5,.05,'#a7584a',TABL,.055,1.6);for(let i=0;i<6;i++)ce_piso(F,-3.2,3.2,-5.9+i*1.08,-5.8+i*1.08,'#c9b8a8',CONC,.062,3.3);
 for(const e of[-1,1]){const q=F.w(e*3.1,-2.7);ce_c(F,CE_AZ,e*3.3,ce_y(F,e*3.3,-2.7)+.2,-2.7,.2,.75,5,PANE)}
 ce_tapia(F,-29,-1.9,-5.6);ce_tapia(F,1.9,26,-5.6);
 /* porteria: dos machones y dintel calado con cruz */
 {const y=ce_y(F,0,-5.6);for(const e of[-1,1]){ce_c(F,'#e4e2da',e*1.62,y+1.6,-5.6,.75,3.5,.9,PANE);F.ch(e*1.62,-5.6,.75,.9);cr_calado(F,{dis:1,col:'#f4f2ea'},e*1.62-.26,e*1.62+.26,y+.5,y+.9,-5.14,{col:'#e4e2da'})}ce_c(F,'#e4e2da',0,y+3.75,-5.6,4,.95,.9,PANE);cr_calado(F,{dis:1,col:'#f4f2ea'},-1.8,1.8,y+3.5,y+4,-5.13,{col:'#e4e2da'});ce_c(F,'#f4f2ea',0,y+4.27,-5.6,4.2,.12,1.05,CONC);ce_c(F,'#dedbd1',0,y+4.95,-5.6,.12,1.3,.12);ce_c(F,'#dedbd1',0,y+5.2,-5.6,.62,.12,.12);
  for(const e of[-1,1])ho_hojaGris(F,e*1.2,-6,e)}
 /* palmas reales, materas de ladrillo con flores, abanico de viajero y arbolitos */
 for(const[a,k]of[[-25,8.5],[-16.5,7.5],[-9,6.5],[7.2,8.5],[17.5,9.5],[24.5,8]]){const s=F.w(a,-2.8);su_coco(s[0],s[1],k);su_cocoS(s[0],s[1],k);SOMBRAS.push([s[0],s[1],2.4])}
 for(const a of[-16.5,-9,7.2,17.5]){const y=ce_y(F,a,-2.8)+.5;F.p(TUBO,'#a4604a',a,y+.12,-2.8,2.3,.36,2.3,0,0,LADR);if(a!==17.5)for(let i=0;i<8;i++){const u=i*.785;F.ma(a+Math.cos(u)*.75,y+.5,-2.8+Math.sin(u)*.75,.42,'#4f7238',4);for(let j=0;j<3;j++)F.p(BOL12,'#d23a30',a+Math.cos(u+j*.2)*.95,y+.62+r2()*.2,-2.8+Math.sin(u+j*.2)*.95,.08,.06,.08)}}
 for(let i=0;i<9;i++){const u=-1.25+i*.31,s=F.w(12.6,-3.2),y=alt(...s)+.5;su_penca(s[0],y+1,s[1],F.r+Math.PI/2+(u>0?0:Math.PI),1+Math.abs(u)*1.6,.42,3.4-Math.abs(u)*1.3,.3,pic2(['#5b8a3c','#6b9a44']))}
 for(const[a,k]of[[10,.85],[22,.7]]){const s=F.w(a,-3.4);pu_arbol(s[0],s[1],k,false,['#3f6a33','#4d7a3a','#37602d'])}for(let i=0;i<5;i++){const a=19.6+i*1.1;F.ma(a,ce_y(F,a,-1.6)+.95,-1.6,.62,'#4f7238',5);for(let j=0;j<3;j++)F.p(BOL12,'#d2402f',a+(r2()-.5)*.8,ce_y(F,a,-1.6)+1.3,-1.4+r2()*.3,.08,.06,.08)}}
/* hoja de reja gris abierta hacia adentro */
function ho_hojaGris(F,a,b,e){const G=cr_sub(F,a,b,Math.PI/2+e*.12),y=ce_y(F,a,b);for(const k of[.1,1.1,2.4])G.p(UNO,'#5b5f63',.6,y+k,0,1.2,.06,.05);for(let i=0;i<=8;i++)G.p(UNO,'#5b5f63',i*.15,y+1.25,0,i%8?.025:.06,2.4,.03);G.ch(.6,0,1.2,.1)}
/* ampliacion en obra de la esquina con la 20C: gavetas de concreto, arena y polisombra verde */
function ce_obra(){const F=ce_F();ce_piso(F,-40,-29.2,-14,0,'#b98f66',TIER,.045);ce_bovedas(F,-35,-7.5,0,9,4,{nueva:1,c:'#aaa69a'});ce_bovedas(F,-31.2,-12.6,-.0,4,3,{nueva:1,c:'#b3aea2'});
 for(const[a,b,R,h,c]of[[-36,-2.6,2.3,1.3,'#b7a083'],[-32.6,-1.9,1.6,.85,'#c2ad90'],[-38.2,-1.6,1.2,.6,'#a89276']]){const y=ce_y(F,a,b);F.p(BOL12,c,a,y-.1,b,R,h,R*.8,1,0,TIER);F.p(BOL12,cr_osc(c,.12),a+R*.5,y-.12,b+.3,R*.6,h*.6,R*.6,2,0,TIER);F.ch(a,b,R*1.5,R*1.2)}
 const P=[-40,-37.2,-34.4,-31.8,-29.3];P.forEach((a,i)=>{const y=ce_y(F,a,-4.2);F.p(pu_PALO,'#a58a62',a,y+.8,-4.2,.09,1.9,.09);if(i){const p=P[i-1],q=ce_y(F,p,-4.2),t=.9+(i%2)*.35,u=1.25-(i%2)*.2;for(const d of[0,1]){const A=[p,q+.05,-4.2],B=[a,y+.05,-4.2],D=[a,y+t,-4.2],E=[p,q+(i%2?1.05:1.25),-4.2];d?F.q('#1f9d84',B,A,E,D,LISO):F.q('#25b394',A,B,D,E,LISO)}}});F.ch(-34.6,-4.2,10.8,.15);
 for(let i=0;i<14;i++)ce_c(F,'#a9573c',-30.6+(i%4)*.34,ce_y(F,-30,-3)+.08+(i/4|0)*.17,-2.9,.32,.16,.16,LADR,(r2()-.5)*.2)}
/* calles del cementerio y techo azul sobre la entrada */
const CE_BB=[-19,-36.5,-52];
function ce_calles(){const F=ce_F();ce_piso(F,-36,25.8,-62,-6.1,'#c2b8a2',TIER,.04,8);ce_piso(F,-1.5,1.5,-61,-6.4,'#b7b2a6',CONC,.07,5);for(const b of CE_BB)ce_piso(F,-35.5,25.4,b-1.2,b+1.2,'#b7b2a6',CONC,.075,6);ce_piso(F,-19.2,-17.2,-61,-6.4,'#b7b2a6',CONC,.065,5);
 /* capilla abierta: techo azul en cruz sobre columnas */
 {const y=ce_y(F,0,-12)+.1,A=(a0,a1,b0,b1,h,c)=>{F.q(c,[a0,h,b1],[a1,h,b1],[a1,h+.45,(b0+b1)/2],[a0,h+.45,(b0+b1)/2],ZINC);F.q(c,[a1,h,b0],[a0,h,b0],[a0,h+.45,(b0+b1)/2],[a1,h+.45,(b0+b1)/2],ZINC);F.q('#6d7478',[a0,h-.03,b0],[a1,h-.03,b0],[a1,h-.03,b1],[a0,h-.03,b1],LISO,[.6,.6,.6,.6])};A(-9,3,-14.6,-9.4,y+3,'#3f6fae');A(-2.4,2.4,-18,-14.6,y+2.8,'#4a7fbf');
  for(const a of[-8.7,-4.6,-1.9,2.7])for(const b of[-14.3,-9.7]){F.p(TUBO,'#f1efe7',a,y+1.45,b,.24,3,.24,0,0,PANE);F.ch(a,b,.26,.26)}ce_piso(F,-9,-1.6,-14.6,-9.4,'#b56a4c',TABL,.09,3);
  ce_c(F,'#efece3',-8.2,y+.5,-12,.8,1,2,TABL);ce_c(F,'#d8d2c4',-8.2,y+1.04,-12,1,.08,2.3,CONC);F.ch(-8.2,-12,.8,2);ce_c(F,'#6b3f22',-8.75,y+2,-12,.08,1.4,.1,MADE);ce_c(F,'#6b3f22',-8.75,y+2.25,-12,.08,.1,.8,MADE);for(let i=0;i<3;i++){const a=-6.4+i*1.3;ce_c(F,'#8a5a3a',a,y+.45,-12,.4,.06,3.4,MADE);for(const e of[-1.4,1.4])ce_c(F,'#6b3f22',a,y+.22,-12+e,.34,.44,.07,MADE);F.ch(a,-12,.4,3.4)}}
 /* tapias de los lados y del fondo */
 for(const[a,b0,b1]of[[-36,-62,-10.2],[26,-62,-5.7]]){const n=Math.ceil((b1-b0)/5),l=(b1-b0)/n;for(let i=0;i<n;i++){const b=b0+(i+.5)*l,y=ce_y(F,a,b);ce_c(F,i%4===2?'#c9c2b2':CE_B,a,y+.95,b,.2,2.4,l+.02,PANE)}F.ch(a,(b0+b1)/2,.24,b1-b0)}
 {const n=12,l=62/n;for(let i=0;i<n;i++){const a=-36+(i+.5)*l;ce_c(F,CE_B,a,ce_y(F,a,-62)+.95,-62,l+.02,2.4,.2,PANE)}F.ch(-5,-62,62,.24)}
 for(const[a,b,k]of[[-34,-20.5,1.1],[-19.8,-46,.9],[24,-34,1.2],[3,-60,1.1],[-34,-58,1.3],[23.6,-59,1.2]]){const s=F.w(a,b);pu_arbol(s[0],s[1],k,true);choca(s[0],s[1],.5,.5)}}
/* cuadros de tumbas: [a0,a1,b0,b1]; cada fila lleva su choque, entre filas se camina */
const CE_Q=[[-35,-20,-17.6,-10.5],[-35,-20,-35,-20.6],[-35,-20,-50.6,-38],[-35,-20,-61,-53.4],[-16.6,-2,-35,-20.6],[-16.6,-2,-50.6,-38],[-16.6,-2,-61,-53.4],[2,25,-17.6,-7],[2,25,-35,-20.6],[2,25,-50.6,-38],[2,25,-61,-53.4]];
function ce_cuadro([a0,a1,b0,b1],k){const F=ce_F();let b=b0+1.15,i=0;const W=a1-a0;while(b<b1-.9){const bo=(i+k)%3===1&&b1-b>3.4;if(bo){const n=Math.floor((W-1.4)/.86);ce_bovedas(F,(a0+a1)/2,b+1.3,0,n,3+(i+k)%2);b+=3.9}else{let u=a0+.6,ini=null;const tr=[];for(;u<a1-.5;u+=1.16){if(r2()<(BAJO?.5:.26)){if(ini!==null){tr.push([ini,u-.62]);ini=null}continue}if(r2()<.035&&u<a1-2.6){if(ini!==null){tr.push([ini,u-.62]);ini=null}ce_mausoleo(F,u+.75,b+1.25,0,pic2(CE_T));u+=1.5;continue}ce_tumba(F,u,b);if(ini===null)ini=u-.5}if(ini!==null)tr.push([ini,Math.min(u-.6,a1)]);for(const[p,q]of tr)F.ch((p+q)/2,b,q-p,2.1);b+=3.4}i++}
 if(!BAJO)for(let j=0;j<14;j++){const a=a0+r2()*W,c=b0+r2()*(b1-b0);F.pa(a,ce_y(F,a,c),c,.15+r2()*.3)}}
/* acera norte: x 383 a 525. seto, potrero arbolado, cerca de postes, entrada y jardineras blancas */
function ce_verdeA(){const F=ce_F2();const cer=(a0,a1,b,h=1.25)=>{const n=Math.round((a1-a0)/2.6);let p=null;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,y=ce_y(F,a,b);ce_c(F,'#b5b1a6',a,y+h/2,b,.13,h+.2,.13,CONC);if(p)for(const k of[.3,.65,1])cr_cable(F,[p[0],p[1]+k,b],[a,y+k,b],.03,'#7d7a72',.016);p=[a,y]}F.ch((a0+a1)/2,b,a1-a0,.16)};
 ce_piso(F,27,72,-34,-.1,'#647c3e',PAST,.04,9);
 cer(27,58,-3.4);for(let a=28;a<58;a+=BAJO?2.4:1.25)F.ma(a,ce_y(F,a,-3)+.65,-3.2+(r2()-.5)*.4,.95,pic2(['#4f7a32','#5b8a3a','#466e2e']),BAJO?4:6);
 {const y=ce_y(F,61,-3.4);for(const e of[58.4,63.6])ce_c(F,'#a9a598',e,y+.9,-3.4,.4,2,.4,CONC);cr_reja(F,58.7,63.3,y+.15,y+1.35,-3.4,'#8a6a4a',3,true,.4);F.ch(61,-3.4,5,.2);ce_piso(F,58.6,63.4,-3.2,0,'#b07a52',TIER,.055,2.5)}
 for(let i=0;i<4;i++){const a=66+i*3,y=ce_y(F,a,-3);ce_c(F,'#a29d90',a,y+.35,-3,3.02,.9,.35,CONC)}F.ch(70.5,-3,12,.4);for(let a=64.6;a<76;a+=1.3)F.ma(a,ce_y(F,a,-3.5)+.9,-3.6,.75,'#3f6a30',5);
 {const s=F.w(39,-1.7);su_platano(s[0],s[1],3)}for(const[a,b,k]of[[30,-2,.9]]){const s=F.w(a,b);pu_arbol(s[0],s[1],k,false,['#4a7a2f','#5a8a3a','#3f6c2a'])}
 for(const[a,b,k,g]of[[45,-9,1.5,1],[54,-7.5,1.6,1],[64,-8,1.5,1],[71,-7,1.7,1],[33,-14,1.4,0],[42,-20,1.6,1],[58,-19,1.5,0],[69,-22,1.5,0],[50,-27,1.5,0]]){const s=F.w(a,b);pu_arbol(s[0],s[1],k,false,['#33592a','#41692f','#2c4f26'],!!g);choca(s[0],s[1],.6,.6)}for(const[a,b,h]of[[48,-6,8],[57,-5.4,9],[36,-9,8]]){const s=F.w(a,b);su_coco(s[0],s[1],h);choca(s[0],s[1],.4,.4)}}
function ce_verdeB(){const F=ce_F2();ce_piso(F,72,100,-22,-.1,'#647c3e',PAST,.04,9);ce_piso(F,100,150,-8.8,-.1,'#647c3e',PAST,.04,7);
 for(let i=0;i<9;i++){const a=78+i*3,y=ce_y(F,a,-3);ce_c(F,'#a29d90',a,y+.35,-3,3.02,.9,.35,CONC);F.ma(a-1,y+.95,-3.6,.8,'#3f6a30',5);F.ma(a+.6,y+.9,-3.6,.75,'#4b7736',5)}F.ch(90,-3,27,.4);
 {const y=ce_y(F,83,-2.9);cr_reja(F,81.6,84,y+.1,y+1.6,-2.75,'#b08a4a',0,true,.09)}
 for(const[a,b,k]of[[77,-7,1.7],[86,-7.5,1.8],[95,-7,1.7],[81,-15,1.5],[92,-16,1.5]]){const s=F.w(a,b);pu_arbol(s[0],s[1],k,false,['#33592a','#41692f','#2c4f26'],k>1.6);choca(s[0],s[1],.6,.6)}
 for(const a of[96.5,99]){const y=ce_y(F,a,-1.4);ce_c(F,'#8a5a3a',a,y+.45,-1.4,1.8,.07,.4,MADE);for(const e of[-.7,.7])ce_c(F,'#b9b2a4',a+e,y+.2,-1.4,.12,.42,.36,CONC);F.ch(a,-1.4,1.8,.4)}
 /* entrada de tierra y porton */
 ce_piso(F,104,113,-8.8,.05,'#b39a78',TIER,.055,3);{const y=ce_y(F,108.5,-7.6);for(const e of[104.4,112.6])ce_c(F,'#efece3',e,y+1.1,-7.6,.45,2.5,.45,PANE),F.ch(e,-7.6,.45,.45);cr_reja(F,104.7,112.3,y+.12,y+1.9,-7.6,'#8d9296',0,true,.16);F.ch(108.5,-7.6,7.8,.15)}
 /* jardineras blancas con palma y flores rojas */
 for(const[a0,a1]of[[114,127],[128.8,142]]){const n=4,l=(a1-a0)/n;for(let i=0;i<n;i++){const a=a0+(i+.5)*l,y=ce_y(F,a,-1.2);ce_c(F,'#eeeade',a,y+.35,-.5,l+.01,.9,.2,PANE);ce_c(F,'#6b4a32',a,y+.45,-1.9,l,.3,2.6,TIER);for(let j=0;j<3;j++){F.ma(a-1+j,y+.95,-1.4,.55,pic2(['#4f7238','#7a3a3a','#5b7d3c']),4);F.p(BOL12,'#c8352c',a-1+j,y+1.25,-1,.12,.09,.12)}}for(const e of[a0,a1])ce_c(F,'#eeeade',e,ce_y(F,e,-1.7)+.35,-1.8,.2,.9,2.8,PANE);F.ch((a0+a1)/2,-1.7,a1-a0,2.8)}
 {const s=F.w(119,-2),q=F.w(123,-2.2);su_palma2(s);su_palma2(q)}
 for(let i=0;i<3;i++)ce_c(F,'#cfc8b8',127.9,ce_y(F,127.9,-1)+.08+i*.16,-.6-i*.5,1.6,.18,.6,CONC);
 {const n=12,l=36/n;for(let i=0;i<n;i++){const a=114+(i+.5)*l,y=ce_y(F,a,-4.4),b=i<8;ce_c(F,b?'#e9e6da':'#b9bdbc',a,y+.75,-4.4,l+.01,1.9,.2,b?PANE:CONC);ce_c(F,'#f4f1e8',a-l/2,y+.9,-4.4,.26,2.2,.3,CONC)}F.ch(132,-4.4,36,.3)}
 for(const[a,b,k]of[[117,-7,1.2],[133,-7,1.4],[146,-7,1.5]]){const s=F.w(a,b);pu_arbol(s[0],s[1],k,false,['#3f6a33','#4d7a3a','#37602d'],k>1.3);choca(s[0],s[1],.5,.5)}{const y=ce_y(F,146,-1.4);F.p(pu_PALO,'#6d5a46',143.6,y+3.6,-1.2,.2,7.4,.2,0,0,CORTEZA);F.ch(143.6,-1.2,.25,.25)}}
/* palma de abanico, bajita */
function su_palma2(s){su_coco(s[0],s[1],7);su_cocoS(s[0],s[1],7);choca(s[0],s[1],.4,.4)}
OBRAS2.push([...ce_w(-1,-3),30,ce_frente],[...ce_w(-35,-7),12,ce_obra],[...ce_w(-5,-34),44,ce_calles],...CE_Q.map((q,i)=>[...ce_w((q[0]+q[1])/2,(q[2]+q[3])/2),13,()=>ce_cuadro(q,i)]),[...ce_w2(50,-14),32,ce_verdeA],[...ce_w2(112,-9),42,ce_verdeB]);
