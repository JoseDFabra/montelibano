/* ---- Piñalito y Avenida sur, sitios hechos a mano: iglesia de ladrillo, EDS La Estrella, Plazoleta La Avenida, valla del gimnasio,
 Parque La Paz, bomba y triangulo de la esquina de la Calle 11A, y Parque Piñalito.
 Fotos: avenida oct-2026, Calle 11A jul-2026; Plazoleta y Parque Piñalito solo tienen feb-2013. ---- */
/* marco sobre la linea de fachada: a hacia la derecha de quien mira, b positivo hacia la calle, b negativo hacia adentro */
function pq_F(c,l,t,y){const s=cr_calle(c),q=CALLES[s][2],w=CALLES[s][1];let i=0,L=0;for(;i<q.length-2;i++){const d=Math.hypot(q[i+1][0]-q[i][0],q[i+1][1]-q[i][1]);if(t<L+d)break;L+=d}const[a,b]=[q[i],q[i+1]],d=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/d,uz=(b[1]-a[1])/d,h=w/2+ANDEN,nx=-uz*l,nz=ux*l,x=a[0]+ux*(t-L)+nx*h,z=a[1]+uz*(t-L)+nz*h;if(y===undefined){y=-1e9;for(const e of[-11,-5,0,5,11])y=Math.max(y,alt(x+ux*e-nx*0,z+uz*e));y+=HAND}/* el punto mas alto del frente: la calle va en loma */return pu_F(x,z,Math.atan2(-nx,-nz),y)}
const pq_pol=(F,P)=>P.map(p=>F.w(...p)),pq_c=(F,c,a,y,b,sx,sy,sz,ti=LISO,g=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,g,rx,ti);
const pq_piso=(F,a,b,w,d,y)=>{const[x,z]=F.w(a,b);PISOS.push({x,z,w:w/2,d:d/2,s:Math.sin(F.r),c:Math.cos(F.r),y:F.y0+y})};
/* losa que tapa el desnivel del terreno */
const pq_losa=(F,a,b,w,d,y,c,ti=CONC,g=1.6)=>{pq_c(F,c,a,y-g/2,b,w,g,d,ti);pq_piso(F,a,b,w,d,y+.01)};
const pq_arbol=(F,a,b,k,c)=>su_arbol(...F.w(a,b),k,c||pic2(['#4a6b36','#5a7a3a','#3e6033']),true);
/* techo de lamina a una agua: b0 (atras) a b1 (adelante) */
function pq_techo(F,a,b0,b1,w,y0,y1,c,ti=ZINC){const A=[a-w/2,y1,b1],B=[a+w/2,y1,b1],D=[a+w/2,y0,b0],E=[a-w/2,y0,b0];F.q(c,A,B,D,E,ti);F.q('#8b8880',E,D,B,A,LISO);pq_c(F,c,a,y1-.04,b1,w,.1,.06)}
const pq_mata=(F,a,y,b,R)=>F.ma(a,y,b,R,pic2(['#4a6b36','#567a3c','#3e6033']),BAJO?3:5);
function pq_flor(F,a,y,b,R,c='#c8323a'){pq_mata(F,a,y,b,R);const n=BAJO?3:7;for(let i=0;i<n;i++)pq_c(F,c,a+(r2()-.5)*R*1.7,y+R*(.25+r2()*.5),b+(r2()-.5)*R*1.5,.16,.12,.16)}
const PQ_LA='#a35a3e',PQ_AV='Avenida de los Estudiantes';
/* --- iglesia de ladrillo de la avenida --- */
const pq_ig=()=>pq_F(PQ_AV,-1,1479.5);
RESERVA.push(pq_pol(pq_ig(),[[-28.2,-.2],[28.4,-.2],[28.4,-34],[-23.4,-34]]));
function pq_iglesia(){const F=pq_ig(),y=.75;ALE=null;
 pq_losa(F,4,-18.4,48.6,31.2,y,'#b3aca0');pq_losa(F,-21.6,-17.2,4,33.6,.05,'#8f8a5c',PAST);
 /* gradas largas frente a la avenida */for(let i=0;i<4;i++){const b=-.35-i*.62;pq_c(F,i&1?'#a9a295':'#b8b1a4',5,(i+1)*.15-.4,b-.05,27,.8,.66,CONC);pq_piso(F,5,b-.05,27,.66,(i+1)*.15)}
 /* jardineras de ladrillo con flores rojas */const J=[[-14.8,-1.5,11.6,2.6],[-24.6,-1.6,7,2.4],[22.8,-1.5,7.6,2.6],[-11.6,-5.4,8,1.6],[20.6,-5.2,8,1.6]];
 for(const[a,b,w,d]of J){const h=b<-3?1.35:.95;pq_c(F,PQ_LA,a,h/2-.2,b,w,h+.4,d,LADR);pq_c(F,'#8c4a34',a,h+.02,b,w+.1,.09,d+.1,LADR);pq_c(F,'#5a4634',a,h+.05,b,w-.3,.06,d-.3,TIER);F.ch(a,b,w,d);for(let i=0;i<w;i+=BAJO?1.7:.95)pq_flor(F,a-w/2+.6+i,h+.3,b+(r2()-.5)*.8,.62)}
 for(let i=0;i<16;i++)F.pa(-23.4+r2()*3.4,.05,-4-r2()*8,.7+r2()*.7,'#7c8a46');
 /* nave: muros con ranuras verticales y techo de dos aguas con el triangulo hacia la avenida */
 const a=-7.5,b0=-9,w=25,d=22,h=5.2,H=9.2;ALE=F.y0+h;F.p(pu_MURO,PQ_LA,a,y+h/2,b0-d/2,w,h,d,0,0,LADR);F.ch(a,b0-d/2,w,d);
 for(const[b,s]of[[b0,1],[b0-d,-1]]){const A=[a-w/2*s,y+h,b],B=[a+w/2*s,y+h,b],T=[a,y+H,b];F.t(PQ_LA,A,B,T,LADR)}
 for(let i=0;i<15;i++){const x=-10.4+i*1.48,k=1-Math.abs(x)/(w/2),t=y+h+(H-h)*k-.5;if(Math.abs(x)<1.7)continue;pq_c(F,'#8c4a34',a+x,(y+1.2+t)/2,b0+.12,.34,t-y-1.2,.3,LADR);pq_c(F,'#2a2422',a+x+.74,(y+2.2+t-.5)/2,b0+.02,.5,Math.max(.4,t-y-2.9),.05,VIDR)}
 /* roseton con cruz */{const Y=y+6.5;F.p(TUBO,'#8c4a34',a,Y,b0+.1,2.5,.24,2.5,0,Math.PI/2,LADR);F.p(TUBO,'#2f3b46',a,Y,b0+.17,2.1,.2,2.1,0,Math.PI/2);pq_c(F,'#e8e2d4',a,Y,b0+.3,.16,1.9,.06);pq_c(F,'#e8e2d4',a,Y+.25,b0+.3,1.2,.16,.06)}
 /* puerta principal de reja */pq_c(F,'#1c1a1a',a,y+1.55,b0+.04,3.4,3.1,.08);for(let i=0;i<13;i++)pq_c(F,'#3a2a26',a-1.6+i*.267,y+1.5,b0+.12,.05,3,.05);pq_c(F,'#8c4a34',a,y+3.25,b0+.15,4,.3,.4,LADR);
 {const e=1.1,q=(H-h)/(w/2),yb=y+h-e*q,f=b0+1.5,g=b0-d-.8;for(const s of[-1,1]){const X=a+s*(w/2+e),P=[X,yb,f],Q=[X,yb,g],R=[a,y+H+.08,g],T=[a,y+H+.08,f];s>0?F.q('#6d6a66',P,Q,R,T,pq_eter()):F.q('#6d6a66',Q,P,T,R,pq_eter());s>0?F.q('#7a5a44',T,R,Q,P,MADE):F.q('#7a5a44',R,T,P,Q,MADE);
  const L=Math.hypot(w/2+e,H-h+e*q),an=Math.atan2(H-h+e*q,w/2+e);/* tapa inclinada del frente */F.q('#7a4a36',[X,yb-.32,f],[a,y+H-.24,f],[a,y+H+.1,f],[X,yb+.02,f],LISO);F.q('#7a4a36',[a,y+H-.24,f],[X,yb-.32,f],[X,yb+.02,f],[a,y+H+.1,f],LISO)}}
 /* cuerpo bajo del costado con alero */ALE=F.y0+4.6;F.p(pu_TAPA,PQ_LA,11,y+1.9,b0-9,12,3.8,16,0,0,LADR);F.ch(11,b0-9,12,16);pq_c(F,'#7a4a36',11,y+3.9,b0-8.6,12.8,.24,17.4);for(const x of[7.4,10.4,13.4]){pq_c(F,'#2a2422',x,y+2,b0-.96,1.7,1.7,.08,VIDR);for(let i=0;i<5;i++)pq_c(F,'#8f949a',x-.7+i*.35,y+2,b0-.9,.04,1.7,.04)}
 /* torre */{const x=8.6,z=-7.6,T=12.4;ALE=null;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]])pq_c(F,PQ_LA,x+i*1.15,y+T/2,z+j*1.15,.62,T,.62,LADR);pq_c(F,'#96523a',x,y+4.4,z,2.2,8.8,2.2,LADR);for(const k of[9,T-.1])pq_c(F,'#8c4a34',x,y+k,z,3.2,.34,3.2,LADR);F.p(pu_PIRA_(),'#7a4a36',x,y+T+.65,z,3.3,1.1,3.3);pq_c(F,'#c9a24a',x,y+10.5,z,.8,.8,.8);pq_c(F,'#e8e2d4',x,y+T+1.9,z,.12,1.5,.12);pq_c(F,'#e8e2d4',x,y+T+2.1,z,.8,.12,.12);for(let i=0;i<3;i++)pq_c(F,'#2a2422',x-.6+i*.6,y+5.4,z+1.12,.22,4.6,.06);F.ch(x,z,3,3)}
 /* reja con columnas de ladrillo a la derecha */for(const x of[15,19.5,24,27.6]){pq_c(F,PQ_LA,x,y+1.1,-7.4,.55,2.4,.55,LADR);pq_c(F,'#8c4a34',x,y+2.35,-7.4,.7,.14,.7);F.ch(x,-7.4,.55,.55)}for(let x=15.4;x<27.4;x+=BAJO?.45:.22)pq_c(F,'#4a2f2a',x,y+1,-7.4,.04,1.9,.04);for(const k of[.25,1.8])pq_c(F,'#4a2f2a',21.3,y+k,-7.4,12.4,.05,.05);F.ch(21.3,-7.4,12.4,.2);pq_c(F,'#e4e4de',22,y+1.4,-7.3,1.1,.7,.04);
 for(const[p,q]of[[-20,-13],[24,-14],[18,-22]])pq_arbol(F,p,q,.8);su_coco(...F.w(-19,-4.4),9);su_coco(...F.w(27,-3.6),8);SOMBRAS.push([...F.w(-19,-4.4),3],[...F.w(8.6,-4),3])}
const pq_eter=()=>typeof ESTA!=='undefined'?CONC:LISO;
let _pqP=null;const pu_PIRA_=()=>_pqP||(_pqP=new T.ConeGeometry(.7071,1,4,1).rotateY(Math.PI/4));
/* --- EDS La Estrella --- */
const pq_ed=()=>pq_F(PQ_AV,1,1437.6),PQ_AZ='#1f3f7a',PQ_NA='#e8742c';
RESERVA.push(pq_pol(pq_ed(),[[-11.7,-1.3],[-5,-.3],[12.4,-.2],[12.4,-23.4],[-11.7,-23.4]]));
function pq_estrella(){const F=pq_ed(),bl='#eceeed';ALE=null;pq_losa(F,.4,-11.9,24,22.6,.04,'#a7a297');
 for(const a of[-6,0,6])pq_c(F,'#8b867c',a,.05,-11.9,.05,.02,23.4);pq_c(F,'#8b867c',0,.05,-5,24.8,.02,.05);for(const[a,b]of[[-3,-4],[3,-9.6],[7,-3.4],[-1,-8]])F.p(TUBO,'#77716a',a,.045,b,1.6+r2(),.02,1.1+r2());
 /* marquesina: canto azul con filo naranja, nombre en blanco */const cx=2.4,cz=-7,w=17,d=8.6,y=4.7,al=1.05;
 pq_c(F,'#dfe1de',cx,y+.04,cz,w-.2,.08,d-.2);pq_c(F,'#b9bdbb',cx,y+al-.2,cz,w-.2,.06,d-.2,ZINC);
 for(const[a,b,l,g]of[[cx,cz+d/2,w,0],[cx,cz-d/2,w,Math.PI],[cx+w/2,cz,d,Math.PI/2],[cx-w/2,cz,d,-Math.PI/2]]){const G=cr_sub(F,a,b,g);pq_c(G,PQ_AZ,0,y+al/2+.1,0,l+.1,al-.2,.12);pq_c(G,PQ_NA,0,y+.1,.03,l+.16,.2,.14);pq_c(G,'#e4e6e4',0,y+al+.03,0,l+.14,.06,.18);G.l('PETROMIL',Math.min(6,l*.6),.68,PQ_AZ,'#ffffff',l>12?-3:0,y+al/2+.12,.075)}
 for(const a of[-3.4,2.4,8.2])for(const b of[-2,2])pq_c(F,'#f7f5e4',cx+(a-2.4),y-.01,cz+b,.8,.05,.45);
 for(const a of[-2.6,7.4]){pq_c(F,'#c9c4b8',a,.12,cz,4.6,.24,1.25,CONC);pq_c(F,'#f0b91c',a,.2,cz,4.66,.08,1.3);for(const e of[-1,1]){pq_c(F,bl,a+e*1.85,2.4,cz,.42,4.8,.42);pq_c(F,PQ_NA,a+e*1.85,.75,cz,.46,.5,.46)}if(typeof gp_surtidor==='function')gp_surtidor(F,a,cz,'PETROMIL');else pq_c(F,bl,a,1,cz,.9,1.9,.6);F.ch(a,cz,4.6,1.25)}
 SOMBRAS.push([...F.w(cx,cz),7]);
 /* torre de precios en la esquina sur */{const G=cr_sub(F,-10.6,-2,0);pq_c(G,'#c9c4b8',0,.15,0,2.6,.3,1.2,CONC);pq_c(G,PQ_AZ,0,2.5,0,2,4.6,.4);pq_c(G,PQ_NA,0,4.85,0,2.05,.14,.44);for(const s of[0,Math.PI]){const H=cr_sub(G,0,0,s);H.l('PETROMIL',1.8,.55,PQ_AZ,'#ffffff',0,4.4,.215);H.l('17.144',1.7,.62,'#15181c','#f4f4ee',0,3.5,.215);H.l('12.564',1.7,.62,'#15181c','#f4f4ee',0,2.75,.215);H.l('EDS LA ESTRELLA',1.8,.36,PQ_AZ,'#ffffff',0,1.9,.215)}G.ch(0,0,2.2,1)}
 /* caseta blanca del aviso verde (costado norte) */{const a=9.6,b=-15.6;ALE=F.y0+3;F.p(pu_TAPA,bl,a,1.5,b,5.4,3,5,0,0,PANE);pq_c(F,'#dfe1de',a,3.05,b+.5,6,.14,6.4);for(const e of[-1,1])pq_c(F,bl,a+e*2.6,1.5,b+3.5,.22,3,.22);pq_c(F,'#c9d24a',a,3.5,b+3.7,6,.95,.14);F.l('LUMA',2.6,.7,'#c9d24a','#2a6a8a',a-.6,3.5,b+3.78);pq_c(F,'#2f3b46',a,1.4,b+2.52,3.4,1.7,.05,VIDR);F.ch(a,b,5.4,5)}
 /* tienda y oficina del fondo con techo de zinc */{const a=-3.4,b=-20.6;ALE=F.y0+3.1;F.p(pu_TAPA,'#f0f0ec',a,1.55,b,17,3.1,5.4,0,0,PANE);pq_c(F,PQ_AZ,a,.3,b+2.71,17.02,.6,.03);pq_techo(F,a,b-3,b+4.4,17.8,3.9,3.1,'#d9dbd8');for(const x of[-8,-4,0,4]){pq_c(F,x===0?'#2f3b46':'#7d8488',a+x,1.25,b+2.73,2.4,2.3,.05,x===0?VIDR:CORT)}for(const x of[-8,-2.7,2.7,8])pq_c(F,bl,a+x,1.5,b+4.2,.16,3,.16);F.ch(a,b,17,5.4)}
 /* jardineras del borde y dispensador de aire */for(const[a,w]of[[-10.4,3.4],[11,2.6]]){pq_c(F,'#e4e4de',a,.25,-.75,w,.6,.9,CONC);for(let i=0;i<w;i+=.8)pq_mata(F,a-w/2+.4+i,.7,-.75,.42);F.ch(a,-.75,w,.9)}pq_c(F,'#c8322c',-8.6,.6,-14,.5,1.2,.4);F.ch(-8.6,-14,.5,.4)}
/* --- Plazoleta La Avenida (comidas) --- */
const pq_pl=()=>pq_F(PQ_AV,-1,1552.8);
RESERVA.push(pq_pol(pq_pl(),[[-11.4,-.2],[12.8,-.2],[12.8,-18],[-8.8,-18]]));
function pq_mesa(F,a,b,c,g=0){const G=cr_sub(F,a,b,g);pq_c(G,c,0,.72,0,.9,.05,.9);for(const[x,z]of[[-.4,-.4],[.4,-.4],[.4,.4],[-.4,.4]])pq_c(G,c,x,.36,z,.06,.72,.06);for(let i=0;i<4;i++){const s=i*Math.PI/2,x=Math.sin(s)*.85,z=Math.cos(s)*.85;pq_c(G,c,x,.42,z,.42,.05,.42);pq_c(G,c,x*1.22,.7,z*1.22,Math.abs(Math.cos(s))*.4+.04,.5,Math.abs(Math.sin(s))*.4+.04);for(const e of[-1,1])pq_c(G,c,x+e*.17,.21,z,.05,.42,.3)}F.ch(a,b,1.1,1.1)}
function pq_plazoleta(){const F=pq_pl();ALE=null;pq_losa(F,1.8,-9.2,21.6,17.8,.04,'#9c8f74',TIER);pq_losa(F,1.6,-11.6,20,10.4,.16,'#b0604c',TABL);
 /* ramada larga de zinc con horcones */const h=2.7;ALE=F.y0+h;for(const b of[-6.8,-11.6])for(let i=0;i<6;i++){const a=-8+i*3.84;pq_c(F,'#6a4a34',a,h/2+.1,b,.16,h+(b<-8?.7:0),.16,MADE);F.ch(a,b,.2,.2)}pq_techo(F,1.6,-11.8,-5.8,21.2,3.75,2.75,'#a9a69c');{const G=cr_sub(F,1.6,-11.8,Math.PI);pq_techo(G,0,0,5.4,21.2,3.75,2.75,'#9f9c92')}
 /* locales del fondo: barras de comida */const K=[['#e2a24a','#8a2f30'],['#c84a34','#f0e4c4'],['#5a9a5a','#f0e4c4'],['#e2c04a','#7a3a2a']];K.forEach(([c,e],i)=>{const a=-5.9+i*5;F.p(pu_TAPA,c,a,1.4,-15.6,4.9,2.6,3,0,0,PANE);pq_c(F,'#241f1b',a,1.75,-14.08,3.8,1.2,.05);pq_c(F,e,a,1.08,-13.85,4,.1,.6);pq_c(F,'#c9a878',a,.6,-14,4,.95,.2,MADE);pq_c(F,'#d9dcda',a-1.1,1.3,-13.95,.9,.35,.4);pq_c(F,'#c8322c',a+1.2,1.3,-13.95,.5,.32,.36);pq_c(F,e,a,2.55,-14.04,4.4,.4,.06);F.ch(a,-15.4,4.9,3.4)});
 ['JUGOS','ASADOS','ARROCES','COMIDAS RÁPIDAS'].forEach((t,i)=>F.l(t,3.6,.34,K[i][1],i===0||i===3?'#ffffff':'#7a2a20',-5.9+i*5,2.55,-14));
 for(let i=0;i<5;i++)for(let j=0;j<2;j++)pq_mesa(F,-5.8+i*3.8,-8.3-j*2.9,['#7ab83a','#c8323a','#f0f0ea','#2f6fb0'][(i+j)%4],.2*i);
 F.l('PLAZOLETA LA AVENIDA',9,.9,'#2f5a3a','#f4e8b0',1.6,3.1,-5.72);SOMBRAS.push([...F.w(-3,-9),5],[...F.w(6,-9),5]);
 /* kiosco de palma para las motos, a la izquierda, y baranda negra */for(const[a,b]of[[-9.6,-2],[-5.2,-2],[-9.6,-5],[-5.2,-5]]){F.p(pu_PALO,'#7a5a3e',a,1.15,b,.15,2.3,.15,0,0,CORTEZA);F.ch(a,b,.2,.2)}for(const s of[1,-1]){const A=[-10.4,2.1,-3.5+s*2.2],B=[-4.4,2.1,-3.5+s*2.2],D=[-5,3.3,-3.5],E=[-9.8,3.3,-3.5];s>0?F.q('#a08a5c',A,B,D,E,PAJA):F.q('#a08a5c',B,A,E,D,PAJA);s>0?F.q('#6d5a3c',E,D,B,A,PAJA):F.q('#6d5a3c',D,E,A,B,PAJA)}
 for(const[a0,a1]of[[-3.6,-.4],[1.4,6]]){for(let a=a0;a<=a1+.01;a+=(a1-a0)/2){pq_c(F,'#1f2326',a,.55,-1.2,.09,1.1,.09)}for(const y of[.6,1.05])pq_c(F,'#1f2326',(a0+a1)/2,y,-1.2,a1-a0,.06,.06);F.ch((a0+a1)/2,-1.2,a1-a0,.15)}
 pq_arbol(F,8.6,-3,.72);for(let i=0;i<26;i++)F.pa(-4+r2()*15,.05,-1.8-r2()*3.4,.25+r2()*.3,'#7c8a46')}
/* --- valla del gimnasio sobre el separador --- */
function pq_valla(){const s=pq_F(PQ_AV,1,1388),e=9.5+ANDEN,F=pu_F(...s.w(0,e),s.r+Math.PI/2);ALE=null;
 F.p(TUBO,'#c9ccca',0,.4,0,1.1,.8,1.1,0,0,CONC);F.p(TUBO,'#aeb3b2',0,3.2,0,.55,6.4,.55);F.ch(0,0,1.1,1.1);
 pq_c(F,'#2b2d2f',-.6,7,0,13,2.5,.4);pq_c(F,'#c9a23a',-.6,5.95,.02,13.02,.36,.44);for(const g of[0,Math.PI]){const G=cr_sub(F,-.6,0,g);G.l('GIMNASIO',2.8,.55,'#2b2d2f','#e2b93a',-2.6,7.75,.22);G.l('LEGION',4.4,1,'#2b2d2f','#f4f4ee',-2.2,6.95,.22);G.l('Fitness para todos',4.6,.6,'#2b2d2f','#e2b93a',3.4,7.5,.22);G.p(TUBO,'#e2b93a',-5.4,7.2,.22,1.5,.05,1.5,0,Math.PI/2);G.p(TUBO,'#2b2d2f',-5.4,7.2,.24,.9,.05,.9,0,Math.PI/2)}}
/* --- Parque La Paz: jardineras azul gris, senderos, arboles y postes amarillos --- */
const pq_pa=()=>pq_F('Calle 11A',-1,1131);
const PQ_PA=[[-21,-.1],[21,-.1],[23,-19],[-19,-19]];RESERVA.push(pq_pol(pq_pa(),PQ_PA));
function pq_banca(F,a,b,g){const G=cr_sub(F,a,b,g);pq_c(G,'#b9b5aa',0,.42,0,1.7,.1,.5,CONC);pq_c(G,'#b9b5aa',0,.75,-.22,1.7,.4,.08,CONC);for(const e of[-1,1])pq_c(G,'#a8a498',e*.65,.2,0,.14,.4,.44,CONC);F.ch(a,b,1.7,.6)}
function pq_jardinera(F,a,b,w,d,ar){pq_c(F,'#8fa0ac',a,.18,b,w,.62,d,CONC);pq_c(F,'#a5b4be',a,.51,b,w+.06,.06,d+.06,CONC);pq_c(F,'#5f6a3a',a,.52,b,w-.4,.08,d-.4,PAST);F.ch(a,b,w,d);const n=Math.round(w*d/(BAJO?6:2.6));for(let i=0;i<n;i++){const x=a+(r2()-.5)*(w-.9),z=b+(r2()-.5)*(d-.9);r2()<.35?pq_flor(F,x,.85,z,.42,r2()<.5?'#c8323a':'#e2c23a'):pq_mata(F,x,.85,z,.5)}for(const[x,z,k]of ar||[])pq_arbol(F,a+x,b+z,k)}
function pq_farol(F,a,b){pq_c(F,'#d99a2a',a,2.6,b,.13,5.2,.13);pq_c(F,'#d99a2a',a+.45,5,b,1,.09,.09);NOL=255;pq_c(F,'#e8e4d4',a+.9,4.94,b,.5,.08,.22);NOL=0;no_focoF(F,a+.9,4.9,b,NCH.LED,13,1,2);F.ch(a,b,.2,.2)}
function pq_lapaz(){const F=pq_pa();ALE=null;pq_losa(F,1,-9.6,40,18.6,.03,'#a59a88',TABL);
 pq_jardinera(F,-13,-2.6,14,3.6,[[-4,0,.72],[2.6,.2,.78]]);pq_jardinera(F,3.4,-2.6,12,3.6,[[-3.4,0,.74],[3,0,.7]]);pq_jardinera(F,16,-2.6,6.4,3.6,[[0,0,.8]]);pq_jardinera(F,-9,-14,12,5,[[-3,0,.8],[3,1,.7]]);pq_jardinera(F,9.6,-14.4,13,5,[[-3.4,0,.76],[3,-.5,.8]]);
 for(const a of[-16,-5.2,6,17.6])pq_farol(F,a,-5.2);for(const[a,b,g]of[[-10,-6,0],[-1,-6.2,0],[9,-6.2,0],[-6,-10.6,Math.PI],[8,-11,Math.PI],[1.4,-14,Math.PI/2]])pq_banca(F,a,b,g);
 /* juegos: pasamanos y rodadero */{const G=cr_sub(F,.2,-9,.2);for(const e of[-1,1])for(const z of[-.5,.5])pq_c(G,'#c8322c',e*1.3,1.1,z,.07,2.2,.07);for(let i=0;i<7;i++)pq_c(G,'#e2b93a',-1.2+i*.4,2.15,0,.05,.05,1);for(const z of[-.5,.5])pq_c(G,'#c8322c',0,2.15,z,2.7,.06,.06);G.ch(0,0,2.7,1.1)}
 for(const a of[-4.6,10.6]){F.p(TUBO,'#9aa3a6',a,.5,-.9,.5,.9,.5);F.ch(a,-.9,.5,.5)}for(const[a,b]of[[-12,-4],[4,-4],[14,-6],[-8,-12],[9,-12]])SOMBRAS.push([...F.w(a,b),3.4])}
/* --- bomba de la esquina de la avenida y triangulo de la cruz --- */
const pq_bo=()=>pq_F('Calle 11A',-1,1184.5);RESERVA.push(pq_pol(pq_bo(),[[-14,-.1],[8,-.1],[8,-13],[-14,-13]]));
function pq_bomba(){const F=pq_bo(),bl='#e9ebe9';ALE=null;pq_losa(F,-3,-6.4,21.6,12.6,.03,'#aaa599');const w=12,d=7,y=4.5,cx=-3,cz=-5.6;pq_c(F,'#dfe1de',cx,y,cz,w,.1,d);for(const[a,b,l,g]of[[cx,cz+d/2,w,0],[cx,cz-d/2,w,Math.PI],[cx+w/2,cz,d,Math.PI/2],[cx-w/2,cz,d,-Math.PI/2]]){const G=cr_sub(F,a,b,g);pq_c(G,bl,0,y+.5,0,l+.1,.9,.12);pq_c(G,'#3f7fc0',0,y+.2,.03,l+.14,.34,.12)}
 for(const a of[-6.4,.4]){pq_c(F,'#c9c4b8',a,.12,cz,2.4,.24,1.2,CONC);pq_c(F,bl,a-.9,2.3,cz,.36,4.5,.36);if(typeof gp_surtidor==='function')gp_surtidor(F,a+.2,cz,'');F.ch(a,cz,2.4,1.2)}SOMBRAS.push([...F.w(cx,cz),5]);
 /* baranda de tubo y jardinera de la esquina */pq_c(F,'#d9ae2c',5.6,.3,-2.4,3.4,.5,2.2,CONC);for(let i=0;i<4;i++)pq_flor(F,4.4+i*.8,.8,-2.4,.5);pq_arbol(F,6,-3.4,.62);F.ch(5.6,-2.4,3.4,2.2);
 /* oficina */F.p(pu_TAPA,bl,-10.4,1.4,-10.6,6,2.8,3.4,0,0,PANE);pq_c(F,'#2f3b46',-10.4,1.4,-8.88,3,1.4,.04,VIDR);pq_c(F,'#3f7fc0',-10.4,2.6,-8.88,6,.4,.04);F.ch(-10.4,-10.6,6,3.4)}
/* entre la bomba y la cruz no va ninguna casa (dato del dueno) */RESERVA.push([[-273.6,1425.7],[-267.5,1440.5],[-261.8,1454.3],[-255.7,1469.1],[-236.3,1456.3]]);
function pq_cruz(){const F=pq_F('Calle 11A',-1,1199);const A=[[-5,-1],[4,-1],[2.4,-5.4]];ALE=null;/* triangulo con sardinel amarillo, flores rojas y cruz rosada */
 pq_poli(F,A,.18,'#5a4634',TIER);for(let i=0;i<3;i++){const p=A[i],q=A[(i+1)%3],l=Math.hypot(q[0]-p[0],q[1]-p[1]);const G=cr_sub(F,(p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(-(q[1]-p[1]),q[0]-p[0]));pq_c(G,'#e2bc3a',0,0,0,l+.1,.5,.18,CONC);F.ch((p[0]+q[0])/2,(p[1]+q[1])/2,1,1)}
 for(const[a,b]of[[-3.4,-1.8],[-1.8,-1.7],[-.2,-1.8],[1.4,-1.8],[2.4,-2.6],[2,-4],[.6,-3.8],[-1,-3]])pq_flor(F,a,.5,b,.5);pq_c(F,'#e2a0b0',.6,2.6,-2.8,.26,5,.26);pq_c(F,'#e2a0b0',.6,3.9,-2.8,2.2,.26,.26);F.ch(.4,-2.8,2.4,1.6)}
function pq_poli(F,P,y,c,ti){let s=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];s+=p[0]*q[1]-q[0]*p[1]});const Q=s>0?[...P].reverse():P;for(let i=1;i<Q.length-1;i++)F.t(c,[Q[0][0],y,Q[0][1]],[Q[i][0],y,Q[i][1]],[Q[i+1][0],y,Q[i+1][1]],ti)}
/* --- Parque Piñalito: explanada de tierra con arboles, llantas enterradas y muro de bloque al fondo (feb-2013) --- */
const pq_pi=()=>pq_F('Calle 11D',1,330);RESERVA.push(pq_pol(pq_pi(),[[-13,-.1],[14,-.1],[14,-24],[-13,-24]]));
function pq_pinalito(){const F=pq_pi();ALE=null;pq_losa(F,.5,-12,26.6,23.6,.02,'#a08d72',TIER);
 /* muro de bloque sin panetar */const b=-23.4;for(let i=0;i<7;i++){const a=-10.9+i*3.8;pq_c(F,'#9b9891',a,1.1,b,3.7,2.2,.16,LADR);pq_c(F,'#8a877f',a+1.86,1.15,b,.24,2.4,.24,CONC)}F.ch(.5,b,26.6,.3);pq_c(F,'#9b9891',13.6,1,-12,.16,2,22.6,LADR);F.ch(13.6,-12,.3,22.6);
 /* llantas medio enterradas en el borde de la calle */const K=['#8a5a4a','#4a4a4a','#6a5a50','#c8b13a','#3f6fa0','#7a3f38'];for(let i=0;i<13;i++){const a=-11.4+i*1.85;if(i===6||i===7)continue;F.p(pq_LL(),K[i%6],a,.05,-1,1,1,1,0);F.ch(a,-1,.9,.35)}
 for(const[a,q,k]of[[-6,-4.4,.62],[5.4,-7,.85],[10,-14,.95],[-9,-15,.9],[1,-18,.82],[9.6,-4,.6]])pq_arbol(F,a,q,k);for(const[a,q]of[[5.4,-7],[10,-14],[-9,-15],[1,-18]])SOMBRAS.push([...F.w(a,q),3.6]);
 for(const[a,q,g]of[[-3,-8,.3],[3.4,-12,-.4],[-4,-14,1.2]])pq_banca(F,a,q,g);F.p(pq_LL(),'#c8322c',6.4,1,-9.6,1,1,1,0);for(const e of[-1,1])pq_c(F,'#b9b4a4',6.4+e*.3,2.2,-9.6,.03,1.6,.03);
 F.l('PARQUE PIÑALITO',4.2,.7,'#2f6a4a','#f4f0dc',0,2.1,-1.3);for(const e of[-1,1]){pq_c(F,'#6a4a34',e*2,1.2,-1.4,.12,2.4,.12,MADE);F.ch(e*2,-1.4,.15,.15)}for(let i=0;i<(BAJO?8:26);i++)F.pa(-12+r2()*25,.02,-3-r2()*19,.15+r2()*.3,'#8a8a4e')}
let _pqL=null;const pq_LL=()=>_pqL||(_pqL=new T.TorusGeometry(.36,.13,6,14));
for(const[f,R,fn]of[[pq_ig(),70,pq_iglesia],[pq_ed(),60,pq_estrella],[pq_pl(),55,pq_plazoleta],[pq_F(PQ_AV,1,1388),60,pq_valla],[pq_pa(),55,pq_lapaz],[pq_bo(),50,pq_bomba],[pq_F('Calle 11A',-1,1199),40,pq_cruz],[pq_pi(),50,pq_pinalito]])OBRAS2.push([...f.w(0,-6),R,fn]);
