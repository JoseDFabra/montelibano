/* ---- JUAN WHITE (antes Punto Azul): esquina de la Calle 23 con la Avenida de los Estudiantes, 7.9839818,-75.414948 ----
 fotos: fachada (azul, letras blancas, vidriera) y adentro abr 2026 (ficha de Google Maps, revisada dic 2026). Street View en la esquina y sus dos calles: solo feb 2013, sin nueva; de ahi solo la forma de la casa y el techo.
 a = a lo largo del frente, con la avenida a la izquierda (a negativo); b=0 filo del anden de la Calle 23, b negativo hacia adentro */
const jw_O=[708,69],jw_R=1.709,jw_F=()=>pu_F(jw_O[0],jw_O[1],jw_R,alt(jw_O[0],jw_O[1])+HAND);
RESERVA.push([[-9.2,.05],[9.4,.05],[9.4,-17],[-9.2,-17]].map(([a,b])=>{const s=Math.sin(jw_R),c=Math.cos(jw_R);return[jw_O[0]+a*c+b*s,jw_O[1]-a*s+b*c]}));
const JW_A='#3563b4',JW_AO='#1c3f8a';
const jw_B=(F,c,a0,a1,y0,y1,b0,b1,ti=LISO)=>F.p(UNO,c,(a0+a1)/2,(y0+y1)/2,(b0+b1)/2,a1-a0,y1-y0,b1-b0,0,0,ti);
const jw_piso=(F,a0,a1,b0,b1,y)=>{const q=F.w((a0+a1)/2,(b0+b1)/2);PISOS.push({x:q[0],z:q[1],w:(a1-a0)/2,d:(b1-b0)/2,s:Math.sin(F.r),c:Math.cos(F.r),y:F.y0+y})};
const jw_ZP=['#f4f4f0','#23262a','#8a5a3a','#c8242a','#2f5fa8','#d8c8a8','#6d7376'];
/* zapato: suela y cuerpo */
const jw_za=(F,a,y,b,g,c)=>{F.p(UNO,'#f1efe8',a,y+.02,b,.11,.04,.28,g);F.p(UNO,c,a,y+.075,b-.03,.1,.08,.2,g)};
function jw_casa(){const F=jw_F(),B=(...q)=>jw_B(F,...q),x=8.6,h=.32,z=-7.4,zb=-16.6,H=3.15;
 /* placa del frente con parches, muretes azules */B('#b0aba0',-9,9.2,-.4,.04,-4.6,0,CONC);if(!BAJO)for(let i=0;i<9;i++)F.pa(-8+r2()*16,.04,-4+r2()*3.6,.1+r2()*.12);jw_piso(F,-9,9.2,-4.6,0,.05);B(JW_A,9,9.2,-.3,.6,-7.4,-.1,CONC);F.ch(9.1,-3.7,.2,7.2);
 /* corredor con baldosa gris grande, y el local */B('#8d8a83',-x,x,-.4,h-.03,zb,-4.4,CONC);B('#9d9d98',-x,x,h-.03,h,z,-4.4,TABL);B('#c9c2b0',-x,x,h-.06,h+.004,-4.55,-4.4,CONC);jw_piso(F,-x,x,zb,-4.4,h);B('#8d8a83',-x,x,-.3,h*.5,-4.8+.0,-4.05,CONC);jw_piso(F,-x,x,-4.4,-4.05,h*.5);
 B('#c4c1ba',-x+.2,x-.2,h,h+.01,zb+.2,z,LISO);
 /* muros: azul por fuera, blanco y gris por dentro */const v0=1.1,v1=7;B(JW_A,-x,v0,h,h+H,z-.2,z,LISO);B(JW_A,v1,x,h,h+H,z-.2,z,LISO);B(JW_A,v0,v1,h+2.65,h+H,z-.2,z,LISO);for(const[a0,a1,b0,b1]of[[-x,-x+.2,zb,z],[x-.2,x,zb,z],[-x,x,zb,zb+.2]]){B(JW_A,a0,a1,-.2,h+H,b0,b1,PANE);F.ch((a0+a1)/2,(b0+b1)/2,a1-a0,b1-b0)}
 F.ch((-x+v0)/2,z-.1,x+v0,.2);F.ch((x+v1)/2,z-.1,x-v1,.2);const bl='#eceae4';B(bl,-x+.2,-x+.23,h,h+H,zb+.2,z-.2);B(bl,x-.23,x-.2,h,h+H,zb+.2,z-.2);B('#8f8f8c',-x+.2,x-.2,h,h+H,zb+.2,zb+.23);B(bl,-x+.2,v0,h,h+H,z-.23,z-.2);
 /* vidriera: dos paneles fijos y la puerta de vidrio abierta */const V=(a0,a1)=>{for(const y of[h+.03,h+2.6])B('#c9cdd0',a0,a1,y-.03,y+.04,z-.13,z-.07);for(const a of[a0,a1])B('#c9cdd0',a-.025,a+.025,h,h+2.65,z-.13,z-.07);F.ch((a0+a1)/2,z-.1,a1-a0,.12)};V(v0,3.1);V(4.7,v1);/* reflejos: franjas delgadas para que se vea adentro */for(const[a,s]of[[1.5,.12],[2.4,.06],[5.2,.14],[6.3,.07]])jw_B(F,'#dfeef4',a,a+s,h+.1,h+2.5,z-.105,z-.095);F.p(UNO,'#c9cdd0',4.72,h+1.3,z-.95,.05,2.5,1.6);F.p(UNO,PU_VID,4.72,h+1.3,z-.95,.03,2.3,1.45,0,0,VIDR);
 /* nombre en letras blancas con bulto */F.l('JUAN WHITE',7.4,1.3,JW_A,'#ffffff',-3.9,h+1.45,z+.03);B('#2f5fc0',-x,v0,h,h+.1,z,z+.02);
 const Y=h+H;/* el techo va aparte: jw_techo */
 B('#e9e6df',-x,x,Y-.02,Y+.3,z-.16,z-.02,PANE);for(const a of[-8.35,.35,4,8.35]){F.p(TUBO,JW_A,a,h+1.45,-4.75,.2,2.9,.2);F.ch(a,-4.75,.25,.25)}
 F.p(UNO,'#e4e6e2',6.6,Y-.55,zb+.4,1.1,.34,.3);
 /* bolardos hacia la avenida y mata */for(const a of[-8.9])for(const b of[-1,-2.6,-4.2]){F.p(TUBO,'#f0c52e',a,.45,b,.16,.85,.16);F.ch(a,b,.2,.2)}pu_matera(F,-8.2,-5.2,1.3);pu_matera(F,8,-5.4,1.3)}
/* adentro: zapatos, ropa en percheros dorados, sofas rojos, caja con listones */
function jw_adentro(){const F=jw_F(),B=(...q)=>jw_B(F,...q),x=8.4,h=.32,z=-7.6,zb=-16.4;
 /* estanteria de tablas con luz, pared izquierda y derecha */for(const[e,b0,b1]of[[-1,-16,-8.4],[1,-15.2,-8.6]]){B('#b98a52',e<0?-x:x-.42,e<0?-x+.42:x,h,h+.12,b0,b1,MADE);for(let k=0;k<5;k++){const y=h+.42+k*.46;B('#c9995e',e<0?-x:x-.4,e<0?-x+.4:x,y,y+.04,b0,b1,MADE);if(e<0)continue;const n=Math.floor((b1-b0)/(BAJO?.9:.36));for(let i=0;i<n;i++)jw_za(F,e*(x-.2),y+.04,b0+.2+i*(b1-b0-.3)/n,Math.PI/2+(r2()-.5)*.2,pic2(jw_ZP))}for(let i=0;i<=3;i++){const b=b0+(b1-b0)*i/3;B('#8a6238',e<0?-x:x-.42,e<0?-x+.42:x,h,h+2.6,b-.03,b+.03,MADE)}F.ch(e*(x-.2),(b0+b1)/2,.5,b1-b0)}
 /* percheros dorados con ropa */const pe=(a,b,L,g)=>{const G=cr_sub(F,a,b,g);jw_B(G,'#d8b24a',-L/2,L/2,h+1.42,h+1.46,-.02,.02);for(const e of[-L/2,L/2]){G.p(pu_TRON,'#d8b24a',e,h+.72,0,.04,1.42,.04);jw_B(G,'#d8b24a',e-.02,e+.02,h,h+.04,-.28,.28)}const n=Math.floor(L/(BAJO?.24:.11));for(let i=0;i<n;i++){const c=pic2(['#e8b8c4','#b9c98a','#f1efe8','#23262a','#d8c0a0','#8fb0c8','#c86a5a']),l=.55+r2()*.3;G.p(UNO,c,-L/2+.12+i*(L-.24)/n,h+1.36-l/2,0,.045,l,.42)}G.ch(0,0,L,.5)};pe(-4.6,-9.6,2.4,.1);pe(-1.4,-10.4,2.2,-.1);pe(-4.4,-12.4,2.4,0);pe(5.6,-9.8,1.6,Math.PI/2);
 /* maniqui del ventanal, sin cara */for(const[a,b,c,d]of[[2.2,-8.2,'#7fb0d0','#23262a'],[5.9,-8.2,'#f1efe8','#3a5a8a']]){F.p(TUBO,'#c5cacb',a,h+.02,b,.5,.04,.5);for(const e of[-.09,.09])F.p(TUBO,d,a+e,h+.48,b,.15,.88,.16);F.p(TUBO,c,a,h+1.2,b,.4,.6,.25);for(const e of[-.24,.24])F.p(TUBO,c,a+e,h+1.22,b,.1,.52,.12);F.p(BOL12,'#d9d6cf',a,h+1.68,b,.1,.14,.11);F.ch(a,b,.45,.45)}
 /* sofas rojos */for(const[a,b,g]of[[2.1,-12,0],[4.4,-13.6,Math.PI/2]]){const G=cr_sub(F,a,b,g),C=(...q)=>jw_B(G,...q);C('#b01c28',-.95,.95,h+.12,h+.45,-.45,.4);C('#c42432',-.95,.95,h+.4,h+.95,-.5,-.25);for(const e of[-1,1])C('#a01822',e>0?.8:-1.02,e>0?1.02:-.8,h+.1,h+.65,-.48,.42);G.ch(0,0,2,.95)}
 /* caja: listones verticales, pantalla y monitor */B('#d9c6a0',-3.4,.6,h,h+1.05,-15.2,-14.6,MADE);for(let i=0;i<(BAJO?14:32);i++)B('#8f8a80',-3.4+i*4/(BAJO?14:32),-3.34+i*4/(BAJO?14:32),h+.04,h+1.02,-14.6,-14.57);B('#f1efe8',-3.5,.7,h+1.05,h+1.11,-15.3,-14.5);F.ch(-1.4,-14.9,4.2,.8);for(let i=0;i<(BAJO?16:44);i++)B('#7a756b',-5+i*7/(BAJO?16:44),-4.93+i*7/(BAJO?16:44),h,h+2.9,zb+.03,zb+.08);
 B('#17181a',-2.3,-.7,h+1.75,h+2.65,zb+.08,zb+.14);F.p(UNO,'#23262a',-.2,h+1.33,-14.9,.5,.34,.04);B('#23262a',-2.6,-2.2,h+1.11,h+1.2,-15,-14.7);for(let i=0;i<4;i++)B(pic2(['#e8602c','#23262a','#2f5fa8','#f1efe8']),1.4+i*.62,1.9+i*.62,h+1.3,h+2.1,zb+.08,zb+.14,LISO);
 /* zapatos colgados en dos hileras */for(const a of[6.2,7])for(let k=0;k<7;k++)jw_za(F,a,h+.5+k*.3,zb+.16,Math.PI/2,pic2(jw_ZP));for(const[a,b]of[[-6.6,-10.6],[.6,-13.2]]){B('#c9995e',a-.5,a+.5,h,h+.7,b-.4,b+.4,MADE);F.ch(a,b,1,.8)}}
/* luces: las dos lineas de la fachada y las del cielo raso */
const jw_ML=new T.MeshBasicMaterial({vertexColors:true});
function jw_luz(){const F=jw_F(),h=.32,L=[];F.p(UNO,'#17181a',-.2,h+3.02,-7.36,17,.03,.03);for(const y of[2.62,2.86])L.push([box(17,.045,.04),'#ffffff',0,h+y+.08,-7.36]);for(const e of[-1,1])for(let k=0;k<4;k++)L.push([box(.02,.02,6.6),'#ffe2ae',e*7.99,h+.86+k*.46,-12]);L.push([box(1.5,.8,.02),'#dff0ff',-1.5,h+2.2,-16.25]);const m=new T.Mesh(une(L),jw_ML);m.position.set(F.x,F.y0,F.z);m.rotation.y=F.r;S.add(m)}
/* techo en malla aparte: se quita al entrar */
const JW_T={n:'Juan White',b:'Ver zapatos',x:0,z:0,techo:null,caja:null,en:false,hola:0};
{const F=pu_F(jw_O[0],jw_O[1],jw_R,0),p=F.w(0,-12);JW_T.caja={x:p[0],z:p[1],w:8.45,d:4.55,s:Math.sin(jw_R),c:Math.cos(jw_R)};LUGAR.juanwhite=[...F.w(3.9,-3),'Juan White']}
const jw_en=()=>{try{return dentro(JW_T.caja,J.x,J.z)}catch(e){return false}};
function jw_techo(){const F=jw_F(),x=8.6,h=.32,z=-7.4,zb=-16.6,Y=h+3.15,yc=Y+1.25,zc=-11.8,yf=Y-.25,L=[],c=['#8a5a42','#7b4a37','#9d6a4c','#83523d','#74452f'],n=BAJO?22:46,w=(2*x+.8)/n,la=(b0,y0,b1,y1)=>{const l=Math.hypot(b1-b0,y1-y0),g=Math.atan2(y0-y1,b1-b0);for(let i=0;i<n;i++)L.push([box(w,.05,l),c[(i*7+(i/5|0))%5],-x-.4+w*(i+.5),(y0+y1)/2+(i%2)*.025,(b0+b1)/2,g])};la(zc,yc,-3.95,yf);la(zb-.5,Y-.1,zc,yc);
 L.push([box(2*x+.8,.14,.1),'#8a2f2a',0,yf-.03,-3.95],[box(2*x-.4,.06,9),'#f2f1ec',0,Y-.03,-12]);for(let i=0;i<(BAJO?9:19);i++)L.push([box(.1,.2,3.5),'#23211f',-x+i*2*x/(BAJO?8:18),yf+.1,-5.7,.165]);
 for(const e of[-1,1]){const g=new T.BufferGeometry(),A=[e*x,Y-.05,z,e*x,Y-.05,zb,e*x,yc-.06,zc];g.setAttribute('position',new T.Float32BufferAttribute(e>0?A:[...A.slice(3,6),...A.slice(0,3),...A.slice(6)],3));g.computeVertexNormals();L.push([g,JW_A])}
 const m=malla(L);m.position.set(F.x,F.y0,F.z);m.rotation.y=F.r;S.add(m);const l=new T.Mesh(une([-6,-3.4,1.6,4.4,6.6].map(a=>[box(.08,.03,7.4),'#ffffff',a,Y-.075,-12])),jw_ML);m.add(l);JW_T.techo=m}
/* los modelos de verdad (55-ropa.js) en la pared, las mesas y la vitrina; espejo, tarima y bancas para medirse */
function jw_muestra(){if(typeof ro_suelto!=='function')return;const F=jw_F(),B=(...q)=>jw_B(F,...q),h=.32,t=new GeTaller(),Z=RO_CAT.filter(q=>q.r==='zap'&&q.z),n=Z.length;let k=0;const N=BAJO?6:10;
 for(let j=0;j<5;j++)for(let i=0;i<N;i++){const q=Z[k%n];ro_suelto(t,q.id,k/n|0,-8.17,h+.46+j*.46,-15.55+i*6.7/(N-1),PI/2-.25,1.12);k+=1}
 for(const[a,b,o]of[[-6.6,-10.6,0],[.6,-13.2,6]])for(let i=0;i<6;i++)ro_suelto(t,Z[(i+o)%n].id,i%2,a-.34+(i%3)*.34,h+.7,b-.18+(i/3|0)*.36,.3,1.1);
 /* vitrina del frente: tres pedestales */[['picoteras',1.35],['duros',2.75],['tacones',5.05],['guayos',6.75]].forEach(([id,a],i)=>{F.p(TUBO,i%2?'#eceae4':JW_A,a,h+.3+i%2*.1,-7.95,.44,.6+i%2*.2,.44);for(const s of[-1,1])ro_suelto(t,id,0,a+s*.075,h+.6+i%2*.2,-7.95,s*.12+.3,1.25);F.ch(a,-7.95,.42,.42)});
 const m=new T.Mesh(t.fin(),ge_mat);m.position.set(F.x,F.y0,F.z);m.rotation.y=F.r;S.add(m);
 /* espejo falso de cuerpo entero y tarima */B('#8a6238',4.98,6.02+.0,h,h+2.45,-16.36,-16.3,MADE);B('#b9cdd6',5.06,5.94,h+.1,h+2.35,-16.3,-16.27,VIDR);jw_B(F,'#e6f1f5',5.2,5.3,h+.15,h+2.3,-16.265,-16.26);jw_B(F,'#e6f1f5',5.42,5.46,h+.15,h+2.3,-16.265,-16.26);F.p(TUBO,'#c42432',5.9,h+.008,-14.7,1.5,.016,1.5);F.p(TUBO,'#f1efe8',5.9,h+.014,-14.7,1.2,.012,1.2);
 for(const[a,b]of[[7.1,-13.6],[-2.6,-8.6]]){B('#5a3a24',a-.28,a+.28,h+.38,h+.46,b-.75,b+.75,MADE);for(const e of[-.6,.6])B('#23262a',a-.22,a+.22,h,h+.38,b+e-.04,b+e+.04);F.ch(a,b,.56,1.5).alto=.46}
 F.l('MÍDETE SIN PENA',1.9,.22,'#eceae4',JW_A,-1.9,h+2.98,-16.36);F.l('Si te quedan, son tuyos. Si no, también',2.4,.2,'#eceae4','#23262a',5.5,h+2.68,-16.36)}
/* Nando, el que atiende, y la llegada */
const JW_D={hola:['¡Entra, entra! Los pies primero','¿Vienes por zapatos o por el aire?','Mira, que mirar todavía es gratis'],compra:['¡Uf! Esos caminan solos hasta el espejo','Buena esa. Que no te los pise nadie','Llévatelos puestos, que la caja estorba'],falta:['Una carrerita en moto y son tuyos','Te los guardo. Mentira, pero corre'],sale:['Vuelve, que los tenis te extrañan','Cuidado con el barro, mi llave']};
let jw_n=0;const jw_dice=k=>{const F=jw_F(),p=F.w(1.6,-9.4),L=JW_D[k];globo('jw',L[jw_n++%L.length],'Nando',p[0],F.y0+2.4,p[1])};
const jw_atiende=()=>{const F=jw_F(),p=F.w(5.9,-14.7);return ro_abre('Juan White',{sec:'zap',sitio:{x:p[0],z:p[1],a:jw_R},habla_:jw_dice})};
/* cada cuadro: techo, saludo y musica bajita */
const JW_M={g:null,sig:0,i:0};
function jw_paso(){const en=J.pie&&jw_en();if(en!==JW_T.en){JW_T.en=en;if(en&&reloj-JW_T.hola>25){JW_T.hola=reloj;jw_dice('hola')}}jw_musica(en)}
function jw_musica(en){if(!A)return;const M=JW_M;if(!M.g){if(!en)return;M.g=A.createGain();M.g.gain.value=0;M.g.connect(A.destination)}M.g.gain.setTargetAtTime(en&&!mudo&&!pausa?.2:0,A.currentTime,.4);if(!en){M.sig=0;return}if(M.sig<A.currentTime)M.sig=A.currentTime+.05;
 const AC=[[220,277.2,329.6],[246.9,293.7,370],[196,246.9,293.7],[220,277.2,329.6]],ME=[659.3,0,554.4,587.3,0,493.9,0,554.4,0,440,493.9,0,554.4,0,0,0];
 for(let z=0;M.sig<A.currentTime+.16&&z<4;z++){const i=M.i++,t=M.sig,c=AC[(i>>4)%4],no=(f,v,d,tp)=>{const o=A.createOscillator(),g=A.createGain();o.type=tp;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(M.g);o.start(t);o.stop(t+d+.02)};
  if(i%16===0||i%16===10)no(c[0]/2,.3,.55,'sine');if(i%4===2)for(const f of c)no(f,.05,.22,'triangle');const m=ME[i%16];if(m&&(i>>5)%2===0)no(m,.07,.4,'sine');M.sig+=.19}}
for(const[f,R]of[[jw_casa,12],[jw_adentro,10],[jw_luz,10],[jw_techo,12],[jw_muestra,10]]){const s=Math.sin(jw_R),c=Math.cos(jw_R);OBRAS2.push([jw_O[0]-9*s,jw_O[1]-9*c,R,f])}
