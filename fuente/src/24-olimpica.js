/* ---- Supertienda Olimpica (ol_): fachada fiel a la foto (Street View feb-2013, Calle 16 #8-15), sus dos vecinos y el salon por dentro ----
 Portico de concreto gris de 13 m, vidriera azul de dos cuerpos, franja roja con el nombre en letra simple, puerta corrediza abierta, gradas y rampa.
 Inventado: el salon. Lote ho_O (a -15.5..15.5, no pasar de a=15.5: ahi va la Carrera 7C). Marco del salon ol_K: a = derecha de quien mira la fachada, b=0 la vidriera, b negativo hacia adentro, y=0 el piso.
 Lo que se compra y la gente estan en 51-tiendas.js. OL.techo = malla del techo. */
const ho_O=ho_lote('Calle 16',...LUGAR.olimpica,23.3);
{const p=ho_O,s=Math.sin(p.r),c=Math.cos(p.r),w=(a,b)=>[p.x+a*c+b*s,p.z-a*s+b*c];RESERVA.push([w(-15.5,-10.5),w(15.5,-10.5),w(15.5,p.z1),w(-15.5,p.z1)]);const q=w(0,(p.z1-10.5)/2);pu_ocupa(q[0],q[1],p.r,31,p.z1+10.5,'olimpica').h=0;LUGAR.olimpica=[p.x,p.z]}
const OL=(()=>{const p=ho_O,zf=p.z1-5.2,q=pu_F(p.x,p.z,p.r,0),A=[-15,-7,0,7,15].map(a=>alt(...q.w(a,zf))),yb=Math.max(...A.slice(1,4))+.46,o=q.w(0,zf),m=q.w(0,zf-11.5);return{p,zf,A,yb,W:13,H:7.4,L:23.2,x:o[0],z:o[1],r:p.r,techo:null,caja:{x:m[0],z:m[1],w:6.4,d:11.55,s:Math.sin(p.r),c:Math.cos(p.r)}}})();
const ol_K=()=>pu_F(OL.x,OL.z,OL.r,OL.yb),ol_en=()=>{try{return dentro(OL.caja,J.x,J.z)}catch(e){return false}};
/* cajas de los mostradores de pago: centro en a, con la cajera a la derecha y el cliente a la izquierda */
const OL_CJ=[-4.95,-2.75,-.55],OL_R='#c8202a',OL_G=[[-2.4,-8],[.2,-8],[2.8,-8],[-2.4,-14.4],[.2,-14.4],[2.8,-14.4]];
/* producto: solo frente y tapa, con su etiqueta. G mira hacia +b */
const ol_pr=(G,c,e,x,y,z,w,h,d)=>{const a=x-w/2,b=x+w/2;NV=1;G.q(c,[a,y,z],[b,y,z],[b,y+h,z],[a,y+h,z],LISO);G.q(c,[a,y+h,z],[b,y+h,z],[b,y+h,z-d],[a,y+h,z-d],LISO);if(e&&!BAJO)G.q(e,[a+w*.12,y+h*.3,z+.004],[b-w*.12,y+h*.3,z+.004],[b-w*.12,y+h*.68,z+.004],[a+w*.12,y+h*.68,z+.004],LISO);NV=0};
const ol_bo=(G,c,e,x,y,z,h)=>{const w=h*.27;ol_pr(G,c,e,x,y,z,w,h*.68,w);NV=1;G.q(c,[x-w*.18,y+h*.68,z-w*.3],[x+w*.18,y+h*.68,z-w*.3],[x+w*.18,y+h,z-w*.3],[x-w*.18,y+h,z-w*.3],LISO);NV=0};
const OL_C={granos:['#e8c23a','#d8342b','#f3f1ea','#2f6fae','#c98a3a','#4f9a4a'],aseo:['#3f8fd0','#f3f1ea','#e66fa0','#5fb84a','#8a5fc0','#ffd21f'],mecato:['#ffc928','#e8452e','#2f8f5a','#1f5fae','#e8712a','#c22a86'],licor:['#7a3a1a','#1f5b3a','#d9a23a','#e9ecee','#8a2028','#2b2320'],nevera:['#f3f1ea','#e8712a','#3f8fd0','#d8342b','#5fb84a','#ffd21f'],salud:['#f3f1ea','#7fc4c9','#3f8f58','#e9ecee','#ef9fb0','#6aa7d8']};
/* estante de ancho w y alto h, espalda en b=-d. k: que lleva */
function ol_est(G,w,h,d,n,k,bot=0){const e=(c,a,y,b,x,s,z,ti=LISO)=>G.p(UNO,c,a,y,b,x,s,z,0,0,ti),K=OL_C[k];e('#d9dbda',0,h/2,-d+.02,w,h,.04);e('#6f7678',0,.08,-d/2,w,.16,d);
 for(let j=0;j<n;j++){const y=.17+j*(h-.2)/n,H=(h-.2)/n;if(j)e('#c3c7c8',0,y-.02,-d/2,w,.035,d);NV=1;G.q(j%2?'#ffd21f':'#f7f5ef',[-w/2,y-.045,.006],[w/2,y-.045,.006],[w/2,y+.02,.006],[-w/2,y+.02,.006],LISO);NV=0;
  let x=-w/2+.05,c=pic2(K),t=pic2(K),q=0,pw=.2,ph=.2;while(x<w/2-.12){if(!q){q=BAJO?1:2+(r2()*3|0);c=pic2(K);t=pic2(K);pw=BAJO?.5:.16+r2()*.16;ph=H*(.5+r2()*.32)}q--;pw=Math.min(pw,w/2-.03-x);if(pw<.08)break;bot?ol_bo(G,c,t,x+pw/2,y,-.05,H*.86):ol_pr(G,c,t,x+pw/2,y,-.05-r2()*.03,pw-.015,ph,d*.6);x+=bot?(BAJO?.34:.19):pw}}}
/* gondola de dos caras a lo largo de b, desde b0 hacia adentro */
function ol_gondola(K,a,b0,k1,k2,L=4.6){for(const e of[-1,1])ol_est(cr_sub(K,a+e*.45,b0-L/2,e*Math.PI/2),L,1.85,.44,4,e<0?k1:k2);for(const b of[b0,b0-L])K.p(UNO,OL_R,a,.95,b,.92,1.9,.05);K.ch(a,b0-L/2,.92,L+.05)}
/* ---- fachada, cuerpo y vecinos (la llama 20-pueblo.js) ---- */
function ho_olimpica(){const{p,zf,A,yb,W,H,L}=OL,F=pu_F(p.x,p.z,p.r,yb),K=ol_K(),c=(k,a,y,b,x,h,d,ti=LISO,g=0,rx=0)=>F.p(UNO,k,a,y,b,x,h,d,g,rx,ti),y_=(a,b)=>ho_y(F,a,b),lo=Math.min(...A)-yb-.8,
 G1='#a9a69e',G2='#6f6f70',AZ='#2f5f86',Hm=H-.75;
 /* cimiento, piso y muros con su cara de adentro */
 c('#9c988e',0,lo/2-.02,zf-L/2,W+.2,-lo-.04,L,CONC);K.q('#e4e2da',[-6.4,.005,.1],[6.4,.005,.1],[6.4,.005,-L+.1],[-6.4,.005,-L+.1],LISO);NV=2;for(let a=-5.6;a<6;a+=1.4)K.p(UNO,'#c9c6bb',a,.007,-L/2,.02,.004,L-.3);for(let b=-1.2;b>-L;b-=1.4)K.p(UNO,'#c9c6bb',0,.007,b,12.6,.004,.02);NV=0;
 for(const e of[-1,1]){c(G1,e*6.4,Hm/2,zf-L/2,.2,Hm,L,CONC);K.p(UNO,'#f3f2ec',e*6.29,Hm/2,-L/2,.02,Hm,L-.3);K.p(UNO,OL_R,e*6.275,3.55,-L/2,.02,.5,L-.3);K.ch(e*6.4,-L/2,.2,L)}
 c(G1,0,Hm/2,zf-L+.1,W,Hm,.2,CONC);K.p(UNO,'#f3f2ec',0,Hm/2,-L+.21,12.6,Hm,.02);K.p(UNO,OL_R,0,3.55,-L+.225,12.6,.5,.02);K.ch(0,-L+.1,W,.2);
 {const q=K.w(0,-L/2+1),pi=(a,b,w,d,y)=>{const o=K.w(a,b);PISOS.push({x:o[0],z:o[1],w:w/2,d:d/2,s:Math.sin(K.r),c:Math.cos(K.r),y:K.y0+y})};pi(0,(1.95-L)/2,W,L+1.95,.01);
  /* gradas a la izquierda y rampa a la derecha */const yg=y_(0,zf+3.2)+.05,n=Math.max(2,Math.ceil(-yg/.17));OL.yg=yg;for(let i=1;i<n;i++){c('#aaa69c',-1.4,yg*i/n-.3,zf+1.95+(i-.5)*.34,10,.6,.34,CONC);pi(-1.4,1.95+(i-.5)*.34,10,.34,yg*i/n)}
  const R=3.1,yr=y_(5.05,zf+1.95+R)+.05;for(let i=0;i<10;i++)pi(5.05,1.95+(i+.5)*R/10,2.7,R/10+.01,yr*(i+.5)/10);K.q('#b9b5aa',[3.7,yr+.01,1.95+R],[6.4,yr+.01,1.95+R],[6.4,.02,1.95],[3.7,.02,1.95],CONC);for(const e of[3.7,6.4])for(let i=0;i<4;i++){const b=2.05+i*.95,y=yr*(b-1.95)/R;F.p(TUBO,'#c9cdd0',e,y+.45,zf+b,.05,.95,.05);if(i<3){const b2=b+.475;F.p(UNO,'#c9cdd0',e,yr*(b2-1.95)/R+.92,zf+b2,.05,.05,1,0,Math.atan2(-yr,R))}}for(const e of[3.7,6.4])K.ch(e,3.4,.08,2.9)}
 /* portico: dos pilares y viga, con la aleta oscura del costado derecho */
 for(const e of[-1,1])c(G1,e*(W/2-.55),H/2+lo/2+.2,zf+.25,1.1,H-lo-.4,1.5,CONC);c(G1,0,H-.45,zf+.25,W,.9,1.5,CONC);c(G2,W/2+.35,H/2-.2+lo/2,zf-1.6,.7,H-.4-lo,2.4,CONC);
 for(const a of[-4.2,0,4.6]){c('#3a4145',a,H+.22,zf+.7,.4,.22,.3);c('#8d9296',a,H+.08,zf+.5,.06,.2,.06)}
 for(const e of[-1,1]){K.ch(e*(W/2-.55),.25,1.1,1.5);K.ch(e*3.7,0,3.9,.2)}
 /* franja roja con el nombre, dentro del marco */
 const x0=-W/2+1.1,x1=W/2-1.1,w=x1-x0;c(OL_R,0,H-1.45,zf+.12,w,1.05,.2);F.l('OLÍMPICA',5.6,.85,OL_R,'#f4f5f6',.5,H-1.45,zf+.25);
 /* vidriera: 6 paños por 2 cuerpos; los dos del centro, abiertos */
 const Y=[.15,2.75,H-2];for(let i=0;i<6;i++)for(let j=0;j<2;j++){if(!j&&(i===2||i===3))continue;const a=x0+(i+.5)*w/6,y=(Y[j]+Y[j+1])/2,h=Y[j+1]-Y[j];c(j?'#3f7aa8':AZ,a,y,zf,w/6-.06,h-.06,.05,VIDR);if(!j&&i!==4){NV=2;c(pic2(['#e8c23a','#c8202a','#f3f1ea']),a,1.1,zf+.04,1,.7,.02);c('#f3f1ea',a,1.75,zf+.04,1.1,.3,.02);NV=0}}
 for(let i=0;i<=6;i++)if(i!==3)c('#eef0f0',x0+i*w/6,(Y[0]+Y[2])/2,zf+.05,.1,Y[2]-Y[0],.12);else c('#eef0f0',0,(Y[1]+Y[2])/2,zf+.05,.1,Y[2]-Y[1],.12);for(const y of[Y[1],Y[2]])c('#eef0f0',0,y,zf+.05,w,.12,.12);for(const e of[-1,1])c('#eef0f0',e*3.6,Y[0],zf+.05,3.6,.12,.12);
 /* hojas corredizas recogidas a los lados */
 for(const e of[-1,1]){c('#9fc3cc',e*2.35,1.3,zf-.14,1.1,2.4,.04,VIDR);for(const u of[-.56,.56])c('#f4f5f6',e*2.35+u,1.3,zf-.14,.09,2.5,.08)}c('#f4f5f6',0,2.6,zf+.1,3.6,.22,.2);F.l('ENTRADA',1.4,.2,'#f4f5f6',OL_R,0,2.6,zf+.21);c('#3a4145',0,.012,zf+1,2.6,.02,1);
 c('#b9b5aa',0,-.04+lo/2,zf+1.02,W,-lo,1.86,CONC);c('#c9c5ba',0,-.01,zf+1.02,W,.04,1.86,TABL);
 {const q=F.w(-W/2-.9,zf+3.2);su_coco(q[0],q[1],2.6);choca(q[0],q[1],.3,.3)}
 ho_losa(F,-15.4,15.4,zf+1.9,p.z1,'#a7a39a',CONC,.05,4);
 for(let i=0;i<8;i++){const a=-6+i*1.5;ho_losa(F,a-.04,a+.04,p.z1-1.6,p.z1-.2,'#efe9da',RAYA,.07)}
 /* techo aparte, con cielo raso y lamparas */
 {const f=[[box(12.8,.14,L-.1),'#8f9698',0,Hm+.02,-L/2],[box(12.55,.05,L-.4),'#eceeea',0,5.2,-L/2]];for(let i=0;i<9;i++)f.push([box(12.7,.06,.1),'#7d8486',0,Hm+.12,-1.5-i*2.5]);for(const a of[-3.7,3.7])for(let i=0;i<3;i++)f.push([box(1.5,.9,1.3),'#dfe3e3',a,Hm+.55,-4-i*7],[cyl(.45,.45,.06,12),'#4a5256',a,Hm+1.02,-4-i*7]);f.push(...pu_placas(12.5,L-.5,5.165,0,-L/2,2.1));const t=malla(f);t.position.set(K.x===undefined?OL.x:K.x,OL.yb,OL.z);t.rotation.y=OL.r;S.add(t);OL.techo=t}
 /* vecino derecho: caseta azul de muebles y colchones en la esquina */
 {const x=11.3,B=zf-3.2,yv=Math.max(A[3],A[4])-yb+.14,G=cr_sub(F,x,0,0),k=(q,a,y,b,sx,sy,sz,ti=LISO)=>G.p(UNO,q,a,yv+y,b,sx,sy,sz,0,0,ti);k('#27507f',0,1.3,B-2.4,7.8,2.8,.15,PANE);for(const e of[-1,1])k('#27507f',e*3.85,1.3,B,.15,2.8,5,PANE);k('#c3bcae',0,-.4,B+.3,8,.9,6,CONC);k('#8f8a80',0,2.85,B+.6,8.4,.18,6.6,CONC);k('#1f4a80',0,3.15,B+3.8,8.4,.55,.14);G.l('MUEBLES & COLCHONES LA 16 CON 7',7.6,.42,'#1f4a80','#f0e4a8',0,yv+3.15,B+3.89);k('#1f4a80',0,2.5,B+2.45,7.8,.5,.12);G.l('MUEBLES & COLCHONES',4.8,.36,'#1f4a80','#e8c23a',.6,yv+2.5,B+2.53);
  k('#22201f',-2.8,.85,B+3.2,1.1,1.7,.5,MADE);k('#8d2a22',-1.3,.65,B+3.3,1.5,1.3,.5,MADE);for(let i=0;i<4;i++)for(let j=0;j<2;j++)k('#c9b070',-3.05+j*.5,.35+i*.38,B+3.46,.1,.03,.02);k('#7fb8cc',2.4,.85,B+3.1,1.5,1.7,.22,ROPA);k('#4a86b8',3.5,.55,B+3.4,.9,1.1,.7,TABL);for(let i=0;i<3;i++){G.p(TUBO,'#22262a',.4+i*.45,yv+.4,B+3.5,.05,.8,.05);G.p(TUBO,'#22262a',.4+i*.45,yv+.8,B+3.5,.34,.06,.34);G.p(TUBO,'#22262a',.4+i*.45,yv+.03,B+3.5,.34,.05,.34)}k('#c8302a',-.1,.35,B+3.6,.4,.7,.4);k('#d8c8b0',.6,.35,B,2.6,.5,1.9,ROPA);k('#c9b8d0',-1.6,.35,B-.6,1.5,.5,1.9,ROPA);F.ch(x,B,7.9,5.2)}
 /* vecino izquierdo: planchon de dos pisos con toldo verde de muebles */
 {const x=-11.2,B=zf-4.2,yv=Math.max(A[0],A[1])-yb+.14,G=cr_sub(F,x,0,0),k=(q,a,y,b,sx,sy,sz,ti=LISO,rx=0)=>G.p(UNO,q,a,yv+y,b,sx,sy,sz,0,rx,ti);k('#a8a49a',0,1.2,B-1,7.8,3.9,6,CONC);k('#8f8b82',0,3.3,B+.4,8.2,.25,9,CONC);k('#8f8b82',0,6.2,B+.4,8.2,.25,9,CONC);for(const a of[-3.7,0,3.7])for(const b of[-3.6,4.4])k('#9c988e',a,4.75,B+b,.3,2.9,.3,CONC);k('#a9573c',-1.8,4.6,B-3.4,3.8,2.5,.15,LADR);k('#2b2724',0,1.3,B+2.05,7,2.5,.06);NV=2;for(let i=0;i<7;i++)k(pic2(['#8a5a3a','#5a3222','#a8343a','#c9b8a0']),-3+i,.6+(i%2)*.3,B+2.3,.8,1.1+(i%2)*.5,.4,MADE);NV=0;k('#2f8f5a',0,2.7,B+3.6,7.8,.06,3,LISO,.16);G.l('MUEBLES',3.4,.55,'#2f8f5a','#f0ead8',0,yv+2.75,B+5.1);for(let i=0;i<5;i++)G.p(pu_PALO,'#6a4a3a',-3.6+i*1.8,yv+6.8,B+3.8,.03,1,.03);F.ch(x,B-1,7.9,6)}}
/* ---- por dentro ---- */
const ol_pata=(K,c,a,b,h)=>K.p(UNO,c,a,h/2,b,.06,h,.06);
function ol_frente(){const K=ol_K(),e=(c,a,y,b,x,h,z,ti=LISO,g=0,rx=0)=>K.p(UNO,c,a,y,b,x,h,z,g,rx,ti);
 /* cajas de pago */
 OL_CJ.forEach((a,i)=>{e('#eceeea',a,.42,-5,.6,.84,2.3);e(OL_R,a,.86,-5,.66,.06,2.36);e('#22262a',a-.05,.9,-4.55,.42,.03,1.3);e('#c9cdd0',a,.9,-5.75,.5,.03,.7);e('#22262a',a+.12,1.16,-5.35,.08,.34,.44);e('#6fb0c8',a+.17,1.18,-5.35,.02,.26,.36);e('#22262a',a+.1,.98,-5.35,.16,.12,.3);e('#e8c23a',a-.05,.95,-4.9,.4,.05,.06);
  NV=1;for(let k=0;k<4;k++)e(pic2(OL_C.granos),a-.05,1,-4.75+k*.22,.18,.18,.14);NV=0;ol_pata(K,'#8d9296',a+.24,-3.95,2.5);e(OL_R,a+.24,2.55,-3.95,.56,.46,.1);for(const g of[0,Math.PI])K.l('CAJA '+(i+1),.52,.22,OL_R,'#ffffff',a+.24,2.55,-3.95+(g?-.056:.056),g);K.ch(a,-5,.62,2.36)});
 for(const b of[-3.9,-6.1])ol_pata(K,'#c9cdd0',.75,b,1);e('#c9cdd0',.75,.98,-5,.05,.05,2.2);e('#c9cdd0',.75,.5,-5,.04,.04,2.2);K.ch(.75,-5,.08,2.2);
 /* carritos recogidos */
 for(let i=0;i<(BAJO?3:6);i++)ol_carrito(K,5.55-i*.34,-2);K.ch(4.75,-2,2.5,.62);e(OL_R,4.7,.5,-2.42,2.7,.05,.05);e(OL_R,4.7,.5,-1.58,2.7,.05,.05);K.l('CARRITOS',1.6,.3,OL_R,'#ffffff',4.9,2.1,-2.7);e('#8d9296',4.9,1.05,-2.74,.05,2.1,.05);
 /* flores en baldes */
 for(let i=0;i<4;i++){const a=-5.7+(i%2)*.62,b=-1+(-(i>>1))*.6;K.p(TUBO,['#3f8fd0','#e8c23a','#e66fa0','#f3f1ea'][i],a,.22,b,.4,.44,.4);for(let k=0;k<(BAJO?5:11);k++){const x=a+(r2()-.5)*.4,z=b+(r2()-.5)*.4,y=.72+r2()*.3;K.p(BOL12,['#d8342b','#ffd21f','#ef9fb0','#f7f5ef','#c94f8a'][(k+i)%5],x,y,z,.075,.06,.075);NV=1;e('#4f8a3a',(x+a)/2,y/2+.12,(z+b)/2,.018,y-.25,.018);NV=0}}K.ch(-5.4,-1.3,1.25,1.1);K.l('FLORES',1.1,.26,'#f7f5ef','#c22a86',-5.4,1.62,-1.78);e('#8d9296',-5.4,.8,-1.82,.05,1.6,.05);
 /* botiquin y aseo, a la derecha de la entrada */
 {const G=cr_sub(K,5.75,-5.4,-Math.PI/2);ol_est(G,2.6,1.9,.45,4,'salud');G.p(UNO,'#1f8a4c',0,2.25,-.2,2.6,.55,.12);G.l('PRIMEROS AUXILIOS',2.4,.34,'#1f8a4c','#ffffff',0,2.25,-.13);K.ch(6,-5.4,.55,2.65)}
 /* punta de gondola con mecato */
 {const G=cr_sub(K,.2,-7.55,0);ol_est(G,.95,1.7,.4,4,'mecato');G.p(UNO,'#ffd21f',0,1.92,-.2,.95,.36,.08);G.l('MECATO',.9,.28,'#ffd21f',OL_R,0,1.92,-.15);K.ch(.2,-7.77,.96,.46)}
 K.l('BIENVENIDOS',3,.5,OL_R,'#ffffff',0,3.55,-.12,Math.PI);
 /* aire acondicionado y lamparas que quedan a la vista */
 for(const s of[-1,1])for(const b of[-4,-12,-20]){e('#f4f5f3',s*6.08,2.95+.0,b,.36,.42,1.5);e('#aeb6b8',s*5.89,2.82,b,.02,.08,1.3)}
 for(const a of[-3.6,1.5,4.3])for(let i=0;i<5;i++){const b=-2.6-i*4.4;e('#8d9296',a,4.32,b,.16,.05,2);e('#fffef4',a,4.28,b,.1,.04,1.9);if(!BAJO)for(const u of[-.8,.8])e('#8d9296',a,4.75,b+u,.015,.85,.015)}}
function ol_carrito(K,a,b){const e=(c,x,y,z,w,h,d,rx=0)=>K.p(UNO,c,a+z,y,b-x,d,h,w,0,0,LISO);for(const u of[-1,1]){for(const h of[.62,.78,.95])e('#b4babc',u*.25,h,0,.02,.02,.8);e('#b4babc',u*.25,.36,-.05,.025,.03,.72);for(const v of[-.38,.38])e('#b4babc',u*.25,v<0?.55:.7,v,.02,v<0?.95:.55,.02);for(const v of[-.32,.32])e('#23262a',u*.24,.08,v,.04,.13,.13)}for(const v of[-.39,.39])for(const h of[.62,.78,.95])e('#b4babc',0,h,v,.5,.02,.02);e('#8d9396',0,.6,0,.5,.015,.78);e(OL_R,0,1.04,-.44,.54,.05,.05)}
const OL_K=[['granos','aseo'],['mecato','granos'],['granos','salud'],['aseo','granos'],['granos','mecato'],['mecato','aseo']];
function ol_goA(){const K=ol_K();for(let i=0;i<3;i++)ol_gondola(K,OL_G[i][0],OL_G[i][1],...OL_K[i]);ol_letreros(K,-7.4,['GRANOS','ACEITE Y PASTA','MECATO','ASEO'])}
function ol_goB(){const K=ol_K();for(let i=3;i<6;i++)ol_gondola(K,OL_G[i][0],OL_G[i][1],...OL_K[i]);ol_letreros(K,-13.5,['PANELA Y CAFÉ','ENLATADOS','GALLETAS','DESAYUNO'])}
function ol_letreros(K,b,T){T.forEach((t,i)=>{const a=[-3.85,-1.1,1.5,4.3][i];K.p(UNO,OL_R,a,3.05,b,1.7,.5,.05);for(const g of[0,Math.PI])K.l(t,1.6,.42,OL_R,'#ffffff',a,3.05,b+(g?-.03:.03),g);for(const u of[-.7,.7])K.p(UNO,'#8d9296',a+u,3.8,b,.015,1,.015)})}
/* izquierda: frutas y verduras, y panaderia */
function ol_izq(){const K=ol_K(),e=(c,a,y,b,x,h,z,ti=LISO,g=0,rx=0)=>K.p(UNO,c,a,y,b,x,h,z,g,rx,ti),FR=[['#e58a1f',.075],['#d8342b',.07],['#5f9a34',.06],['#e9c82f',.085],['#8a2f55',.065],['#c9a878',.07],['#d9b13a',.08],['#4f8a30',.1],['#f08a24',.07],['#c8321f',.06]];
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){const b=-7.9-i*.92,a=j?-5.85:-5.25,y=j?1:.72,[c,r]=FR[(i*2+j)%10];e('#8a5a34',a,y-.12,b,.6,.2,.88,MADE);e('#5a3a24',a,y-.01,b,.52,.02,.8);const n=BAJO?4:5,m=BAJO?2:3;NV=1;for(let u=0;u<n;u++)for(let v=0;v<m;v++)K.p(BOL12,c,a-.19+v*.38/(m-1),y+.05+r2()*.05,b-.32+u*.64/(n-1),r*1.15,r,r*1.15);NV=0;e('#f7f5ef',a+.31,y+.02,b,.01,.13,.3)}
 e('#6b4a2c',-5.55,.3,-9.74,1.2,.6,4.6,MADE);K.ch(-5.6,-9.74,1.3,4.7);for(let i=0;i<4;i++){NV=1;for(let k=0;k<4;k++)K.p(BOL12,i%2?'#e9c82f':'#7f9a34',-6.05,1.75-(k%2)*.16,-8.2-i*1.1-k*.09,.06,.2,.06);NV=0}e('#8d9296',-6.05,2,-9.8,.04,.04,4.4);
 const G=cr_sub(K,-6.24,-9.74,Math.PI/2);G.p(UNO,'#3f8f45',0,2.5,.03,4.2,.6,.06);G.l('FRUTAS Y VERDURAS',3.9,.5,'#3f8f45','#ffffff',0,2.5,.07);
 /* panaderia: vitrina con panes, horno y estante */
 e('#c98a3a',-4.95,.45,-16,.7,.9,4.6,MADE);e('#bfe0e6',-4.62,1.18,-16,.03,.5,4.5,VIDR);e('#f3f1ea',-4.98,1.44,-16,.72,.04,4.6);for(const y of[.93,1.2])for(let i=0;i<(BAJO?8:15);i++){NV=1;K.p(BOL12,['#c98a3a','#b8722a','#e0a850'][i%3],-4.95+(i%2)*.16,y+.05,-13.95-i*4.1/(BAJO?7:14),.1,.07,.13);NV=0}K.ch(-4.95,-16,.75,4.65);
 e('#c9cdd0',-5.95,1,-17.6,.6,2,1.1);e('#2b2320',-5.64,1.25,-17.6,.02,.7,.8);e('#ff9a3a',-5.63,1.02,-17.6,.02,.06,.7);K.ch(-5.95,-17.6,.6,1.1);const P=cr_sub(K,-6.24,-15.4,Math.PI/2);for(const y of[1.2,1.6]){P.p(UNO,'#8a5a34',0,y,.18,2.8,.05,.36,0,0,MADE);NV=1;for(let i=0;i<(BAJO?6:12);i++)P.p(BOL12,i%2?'#c98a3a':'#a8642a',-1.25+i*2.5/(BAJO?5:11),y+.09,.18,.09,.08,.16);NV=0}P.p(UNO,'#f3c43a',-.6,2.5,.03,4,.6,.06);P.l('PANADERÍA',3,.5,'#f3c43a','#6a2f1a',-.6,2.5,.07)}
/* derecha: neveras con puerta de vidrio */
function ol_der(){const K=ol_K();for(let i=0;i<7;i++){const G=cr_sub(K,5.5,-8.6-i*1.52,-Math.PI/2),e=(c,a,y,b,x,h,z,ti=LISO)=>G.p(UNO,c,a,y,b,x,h,z,0,0,ti);e('#eef2f2',0,1.05,-.68,1.5,2.1,.06);for(const s of[-1,1])e('#c9cdd0',s*.73,1.05,-.34,.05,2.1,.7);e('#c9cdd0',0,.12,-.34,1.5,.24,.7);e(['#1f6fae',OL_R,'#1f8a4c'][i%3],0,2.22,-.3,1.5,.3,.74);NV=2;e('#ffffff',0,2.03,-.03,1.4,.03,.05);NV=0;
  for(let j=0;j<4;j++){const y=.27+j*.44;e('#dfe6e8',0,y-.015,-.36,1.42,.02,.6);let x=-.64,c=pic2(OL_C.nevera),t=pic2(OL_C.nevera),k=0;while(x<.66){if(!k--){k=2;c=pic2(OL_C.nevera);t=pic2(OL_C.nevera)}i<4?ol_bo(G,c,t,x,y,-.14,.36):ol_pr(G,c,t,x,y,-.14,.15,.24,.3);x+=BAJO?.32:.17}}
  for(const s of[-.72,0,.72])e('#8d9296',s,1.14,.02,.04,1.78,.04);e('#22262a',.08,1.2,.05,.03,.5,.03)}
 K.ch(5.85,-13.16,.8,10.7);for(const[b,t,c]of[[-10,'JUGOS Y GASEOSAS','#1f6fae'],[-16,'LÁCTEOS','#1f8a4c']]){const G=cr_sub(K,6.24,b,-Math.PI/2);G.p(UNO,c,0,2.68,.05,4,.5,.06);G.l(t,3.7,.42,c,'#ffffff',0,2.68,.09)}}
/* fondo: licores y electrodomesticos */
function ol_fondo(){const K=ol_K(),e=(c,a,y,b,x,h,z,ti=LISO,g=0,rx=0)=>K.p(UNO,c,a,y,b,x,h,z,g,rx,ti),b=-22.5;for(let i=0;i<2;i++)ol_est(cr_sub(K,-4.85+i*2.65,b,0),2.6,2.1,.45,4,'licor',1);K.ch(-3.5,-22.75,5.3,.55);e('#4a1f2a',-3.5,2.5,-22.93,5.2,.6,.08);K.l('LICORES',3,.5,'#4a1f2a','#e8c23a',-3.5,2.5,-22.88);
 e('#d9dbda',3.2,.1,-22.2,5.8,.2,1.4);K.ch(3.2,-22.25,5.8,1.5);e('#1f4f8a',3.2,3.05,-22.93,5.6,.5,.08);K.l('ELECTRODOMÉSTICOS',4.6,.42,'#1f4f8a','#ffffff',3.2,3.05,-22.88);
 for(const[a,c,h]of[[.75,'#e9ecee',1.75],[1.55,'#9aa3a6',1.65]]){e(c,a,.2+h/2,-22.45,.72,h,.66);e('#5a6266',a,.2+h*.64,-22.11,.7,.015,.01);for(const y of[.45,.78])e('#5a6266',a+.28,.2+h*y,-22.09,.03,.3,.03)}
 for(const a of[2.4,3.12]){e('#f3f4f2',a,.65,-22.4,.66,.9,.64);K.p(TUBO,'#8d9296',a,.62,-22.07,.46,.03,.46,0,Math.PI/2);K.p(TUBO,'#3a4a55',a,.62,-22.05,.36,.03,.36,0,Math.PI/2);e('#c9cdd0',a,1.03,-22.07,.6,.1,.02)}
 e('#22262a',4,.62,-22.4,.62,.84,.62);for(const u of[-.15,.15])for(const v of[-.15,.15])K.p(TUBO,'#8d9296',4+u,1.06,-22.4+v,.17,.03,.17);e('#3a4a55',4,.56,-22.08,.46,.4,.02);
 for(const[a,y,w]of[[1.2,2.4,.01],[2.75,1.85,1.25],[4.25,1.95,1.45],[5.6,1.7,.9]]){if(w<.1)continue;e('#15171a',a,y,-22.86,w,w*.6,.07);e(['#3f8fd0','#5fb84a','#e8712a'][(a*2|0)%3],a,y,-22.82,w-.08,w*.6-.08,.01);e('#ffd21f',a-w*.2,y-w*.08,-22.812,w*.3,w*.16,.005)}
 for(const a of[4.85,5.55]){ol_pata(K,'#f3f4f2',a,-22.2,1.2);K.p(TUBO,'#f3f4f2',a,.23,-22.2,.36,.05,.36);K.p(TUBO,'#3f8fd0',a,1.3,-22.12,.46,.03,.46,0,Math.PI/2);K.p(TUBO,'#f3f4f2',a,1.3,-22.09,.14,.05,.14,0,Math.PI/2)}}
{const f=(a,b,R,fn)=>OBRAS2.push([...ol_K().w(a,b),R,fn]);f(0,-4,8,ol_frente);f(.2,-10.3,6,ol_goA);f(.2,-16.7,6,ol_goB);f(-5.4,-13,6,ol_izq);f(5.6,-13,6,ol_der);f(0,-22.3,7,ol_fondo)}
