/* ---- ropa y zapatos (ro_): catalogo, zapatos con malla propia, extras de la ropa, panel de tienda (abreTienda) y ropero ----
 G.rop={c:{id:1} comprado, p:{ranura:[id,color]} puesto}. Los zapatos se hornean en la malla de la persona (hueso del pie), asi siguen toda animacion.
 LOOK_OP: funciones(op) que cambian las opciones del jugador antes de crearlo. LOOK_FN: funciones(persona,look) despues. aplicaLook() lo rehace. */
window.LOOK_OP=window.LOOK_OP||[];window.LOOK_FN=window.LOOK_FN||[];
/* ---- horma del pie: z, centro y, medio ancho, medio alto ---- */
const RO_H=[[-.086,.05,.012,.014],[-.068,.052,.036,.05],[-.012,.056,.041,.056],[.05,.046,.044,.046],[.11,.035,.048,.034],[.15,.03,.043,.028],[.176,.025,.027,.02],[.187,.022,.008,.008]];
const RO_S=[[-.096,.004],[-.09,.026],[-.066,.041],[0,.042],[.07,.048],[.13,.05],[.165,.043],[.187,.028],[.197,.01],[.199,.003]];
/* medio ancho y alto del empeine en z */
const ro_en=z=>{let i=1;while(i<RO_H.length-1&&RO_H[i][0]<z)i++;const p=RO_H[i-1],q=RO_H[i],k=cl((z-p[0])/(q[0]-p[0]),0,1);return[p[2]+(q[2]-p[2])*k,p[1]+p[3]+(q[1]+q[3]-p[1]-p[3])*k]};
/* juego de piezas para armar un zapato. q taller, hx centro del pie, off(z) cuanto baja el pie en z */
function ro_kit(q,hx,piel,off,muestra){const W=12,O_=off||(()=>0),X=z=>hx+.003*ss((z+.02)/.1),k={hx,W,
 /* suela pareja entre y0 e y1 (numeros o funciones de z), ancho x */
 suela(y0,y1,c,x=1,c2){const f=v=>typeof v==='function'?v:()=>v,a=f(y0),b=f(y1);q.tono=c2?(X_,y)=>y>a(0)+(b(0)-a(0))*.55?1:c2:null;q.tubo(RO_S.map(([z,w])=>[X(z),(a(z)+b(z))/2+O_(z),z*(x>1?1+(x-1)*.4:1),w*x,Math.max(.003,(b(z)-a(z))/2)*(w<.012?.55:1),c,W]),{n:8,min:8,e:6,fijo:1});q.tono=null;return k},
 /* capellada: c color; o.p puntera, o.t talon, h suelo interno, g grosor */
 capa(c,o={}){const h=o.h||0,g=o.g||0;q.tono=o.tono||null;const R=RO_H.map(([z,y,u,r])=>[X(z),y+h/2+O_(z),z,u+(u>.02?g:0),Math.max(.004,r-h/2+(u>.02?g*.6:0)),z>.1&&o.p||z<-.03&&o.t||c,W]);q.tubo(R,{n:10,min:10,fijo:1,e:2.3,f:p=>{const m=h+O_(p[2]);if(p[1]<m)p[1]=m}});q.tono=null;return k},
 /* pie descubierto */
 pie(h=.014){if(muestra)return k;q.tono=ge_cuero;q.tubo(RO_H.slice(0,-1).map(([z,y,u,r],i)=>i<5?[X(z),y+.006+O_(z),z,u*.9,r*.92,piel,W]:[X(z),y+.004+O_(z),.152,.02,.012,piel,W]),{n:9,min:9,fijo:1,e:2.3,f:p=>{const m=h+O_(p[2]);if(p[1]<m)p[1]=m}});q.tono=null;/* dedos: el gordo por dentro */for(let i=0;i<5;i++){const x=-.027+[0,.022,.037,.05,.061][i],r=[.0135,.0105,.0098,.009,.008][i],z=.164-[0,-.002,.004,.013,.024][i],y=h+r*.8+O_(z);q.pon(new T.SphereGeometry(1,7,5).scale(r,r*.85,r*1.55),piel,X(z)+x,y,z,0,0,0,0,W);q.pon(ge_caja(r*1.15,.002,r*.95),ge_mez(piel,'#ffe6d8',.5),X(z)+x,y+r*.72,z+r*.75,.5,0,0,0,W)}return k},
 /* tira por encima del empeine, ancho w; d: cuanto se corre hacia atras en los lados */
 tira(z,w,c,d=0,g=.004,x0=-1,x1=1,d1=0){const n=10;q.cas(1,n,(i,j)=>{const x=Math.sin((x0+(x1-x0)*j)*PI/2),zz=z+(.5-i)*-w-Math.abs(x)*d+x*d1,[u,t]=ro_en(zz),s=Math.sqrt(Math.max(0,1-x*x*.97));return[X(zz)+x*(u+g),.012+O_(zz)+(t+g-.008)*s,zz]},c,W);return k},
 /* cana: anillos [y,ancho,largo,color,z] del tobillo hacia arriba */
 cana(L){{const u=L[L.length-1];L.push([u[0]-.012,.018,.02,'#2a2622',u[4]])}q.tubo(L.map(([y,u,w,c,z=-.008])=>[hx,y,z,u,w,c,y<.075?W:y<.14?[10,.5,12,.5]:10]),{n:12,min:12,hor:1,fijo:1});return k},
 /* cordones */
 cord(c,n=4,z0=.028,z1=.088){for(let i=0;i<n;i++){const z=z0+(z1-z0)*i/(n-1||1),t=ro_en(z)[1];q.pon(ge_caja(.046-.004*i,.007,.0085),c,X(z),t+.0035+O_(z),z,.5,0,0,0,W)}return k},
 /* franja a los lados: caja delgada inclinada */
 lado(c,z,y,l,h,r=0){for(const s of[-1,1]){const u=ro_en(z)[0];q.pon(ge_caja(.006,h,l),c,X(z)+s*(u+.0005),y+O_(z),z,r,s*-.06,0,0,W)}return k},
 caja(c,x,y,z,a,b,d,rx=0){q.pon(ge_caja(a,b,d),c,X(z)+x,y+O_(z),z,rx,0,0,0,W);return k},
 bola(c,x,y,z,r){q.pon(ge_bola(r,r*.7,r,6,4),c,X(z)+x,y+O_(z),z,0,0,0,0,W);return k}};return k}
/* c = [principal, detalle, suela] */
const RO_Z={
 abarcas:{f:(k,c)=>{k.suela(0,.012,'#1f1d1c',1.05).suela(.012,.02,c[0],1.04).pie(.02).tira(.105,.026,c[0],.045,.004,-1,1,0).tira(.075,.02,c[1],-.02,.005).tira(.02,.016,c[0],.05);k.cana([[.062,.043,.066,c[0],-.012],[.078,.04,.058,c[0],-.012]]).bola('#d9b45a',.046,.055,-.02,.008).bola('#d9b45a',-.046,.055,-.02,.008).bola('#d9b45a',0,.071,.092,.007)}},
 chancletas:{f:(k,c)=>k.suela(0,.011,c[1],1.03).suela(.011,.018,c[0],1.03).pie(.018).tira(.075,.032,c[0],.03).caja(c[1],0,.07,.098,.012,.012,.02,.5)},
 sandalias:{f:(k,c)=>k.suela(0,.014,c[2],1.04).suela(.014,.022,c[1],1.03).pie(.022).tira(.12,.022,c[0],.01).tira(.07,.02,c[0],0,.004,-1,1,.02).tira(.07,.02,c[0],0,.0055,-1,1,-.02).cana([[.076,.04,.05,c[0]],[.092,.037,.046,c[0]]]).bola(c[1],.04,.085,-.005,.009)},
 blancos:{f:(k,c)=>k.suela(0,.022,c[2],1.07).capa(c[0],{h:.014,t:c[1]}).cana([[.075,.04,.053,c[0]],[.112,.04,.05,c[0]],[.108,.032,.04,'#d9d5cc']]).cord('#ffffff').lado(c[1],.05,.046,.05,.006,.35).lado(c[1],.035,.05,.05,.006,.35)},
 botin:{alta:.19,f:(k,c)=>k.suela(0,.026,c[2],1.09,c[1]).capa(c[0],{h:.016,g:.004,p:c[2]}).cana([[.06,.05,.062,c[0]],[.1,.057,.066,c[0]],[.15,.06,.069,c[0]],[.178,.061,.07,c[1]],[.194,.061,.07,c[1]],[.19,.05,.058,'#2a2622']]).cord('#ffffff',5,.03,.095).bola(c[1],.058,.13,-.008,.016).bola(c[1],-.058,.13,-.008,.016).caja('#ffffff',0,.12,.06,.03,.008,.012).caja('#ffffff',0,.145,.062,.03,.008,.012)},
 runners:{f:(k,c)=>k.suela(0,.008,'#26282c',1.08).suela(z=>.008+.012*ss((z-.12)/.07),z=>.034+.012*ss((-z-.02)/.05),c[2],1.12).capa(c[0],{h:.026,g:.003,t:c[1]}).cana([[.08,.041,.054,c[0]],[.114,.041,.052,c[1]],[.13,.034,.05,c[1],-.018],[.112,.03,.038,'#26282c']]).cord(c[1],3,.04,.08).lado(c[1],-.03,.062,.03,.012,-.5).lado(c[1],.085,.05,.04,.007,-.35).caja(c[1],0,.028,-.098,.05,.02,.02,-.4)},
 guayos:{f:(k,c)=>{for(const[x,z]of[[-.028,-.062],[.028,-.062],[-.03,.05],[.03,.05],[-.032,.105],[.032,.105],[0,.15]])k.caja(c[1],x,.007,z,.013,.014,.013);k.suela(.012,.022,c[2],1.03).capa(c[0],{h:.02,g:.001}).cana([[.075,.04,.053,c[0]],[.108,.04,.05,c[1]],[.103,.031,.04,'#26282c']]).cord(c[1],4,.03,.085).lado(c[1],.02,.05,.012,.034,.3).lado(c[1],.05,.046,.012,.03,.3).caja(c[1],0,.09,-.066,.03,.03,.008)}},
 trabajo:{alta:.23,f:(k,c)=>k.suela(z=>z<-.02?0:.004,.028,'#2a2520',1.12).suela(.028,.034,c[2],1.12).capa(c[0],{h:.03,g:.005,p:c[1]}).cana([[.06,.05,.063,c[0]],[.1,.058,.067,c[0]],[.16,.06,.069,c[0]],[.205,.062,.071,c[0]],[.22,.065,.073,c[1]],[.236,.063,.072,c[1]],[.23,.05,.058,'#2a2018']]).cord('#d8b46a',5,.028,.09).caja('#d8b46a',0,.13,.062,.036,.007,.012).caja('#d8b46a',0,.155,.064,.036,.007,.012).caja('#d8b46a',0,.18,.066,.036,.007,.012)},
 caucho:{alta:.375,f:(k,c)=>k.suela(0,.024,c[1],1.1).capa(c[0],{h:.02,g:.006,p:c[1]}).cana([[.05,.052,.064,c[0]],[.1,.057,.066,c[0]],[.2,.061,.069,c[0]],[.31,.067,.077,c[0]],[.36,.069,.078,c[0]],[.362,.072,.081,c[1]],[.382,.072,.081,c[1]],[.376,.06,.068,'#1a1a1a']]).caja(c[1],0,.075,-.082,.07,.05,.01)},
 mocasin:{f:(k,c)=>k.suela(z=>z<-.03?0:.006,.016,c[1],1.03).capa(c[0],{h:.014}).cana([[.075,.038,.052,c[0]],[.1,.037,.048,c[1]],[.096,.03,.04,'#2a2018']]).tira(.052,.024,c[2],.0,.004).caja(c[1],0,.092,.053,.03,.005,.01,.35).tira(.12,.008,c[1],.055,.003)},
 tacones:{alza:.06,off:z=>-.06*ss((z+.045)/.115),f:(k,c)=>k.suela(0,.01,c[1],1.0).pie(.01).tira(.118,.05,c[0],.012,.004).tira(.072,.012,c[0],.02).cana([[.082,.036,.044,c[0]],[.096,.034,.041,c[0]]]).capaT(c[0]).caja(c[1],0,-.028,-.066,.03,.07,.03)},
 plataformas:{alza:.055,f:(k,c)=>k.suela(-.055,-.036,c[1],1.1).suela(-.036,-.012,c[2],1.09).suela(-.012,.012,c[1],1.08).pie(.012).tira(.108,.036,c[0],.02,.005).tira(.058,.022,c[0],.01,.005).cana([[.08,.041,.052,c[0]],[.1,.038,.047,c[0]]]).bola('#e8c84a',.042,.09,0,.009)},
 picoteras:{f:(k,c)=>k.suela(0,.018,'#1d2a3a',1.1).suela(.018,.034,c[2],1.12).capa(c[0],{h:.026,g:.004,p:c[1],t:'#8a3fc0'}).cana([[.078,.042,.055,'#ffc928'],[.112,.044,.055,'#17b8a2'],[.128,.044,.055,'#17b8a2'],[.12,.034,.042,'#1d2a3a']]).cord('#ffc928',4).lado('#17b8a2',.06,.052,.04,.014,.4).lado('#ffc928',.02,.058,.034,.012,.4).lado(c[1],-.02,.06,.03,.012,.4)},
 duros:{alta:.156,f:(k,c)=>k.suela(0,.016,c[1],1.12).suela(.016,.036,'#ffffff',1.14).capa(c[0],{h:.026,g:.006,p:c[1],tono:(x,y,z)=>1+.14*Math.sin(z*90+y*60)}).cana([[.06,.052,.064,c[0]],[.11,.058,.068,c[0]],[.142,.063,.073,c[1]],[.162,.063,.073,c[1]],[.156,.05,.058,'#1d1d20']]).tira(.03,.026,c[1],0,.008).tira(.065,.02,c[1],0,.008).cord('#ffffff',3,.085,.11).bola('#ffffff',.06,.1,.0,.012).bola('#ffffff',-.06,.1,.0,.012)}};
/* se llama desde ge_cuerpo por cada pie */
function ro_calza(q,a,hx){const[m,col]=a.calz,Z=RO_Z[m];if(Z)ro_arma(q,Z,col,hx,a.piel,false);q.tono=null}
function ro_arma(q,Z,col,hx,piel,mu){const k=ro_kit(q,hx,piel,Z.off,mu);k.capaT=c=>{q.tubo([[hx,.02,-.03,.042,.052,c,12],[hx,.075,-.03,.039,.05,c,12]],{n:7,min:6,hor:1,arc:[PI+.1,2*PI-.1],fijo:1});return k};Z.f(k,col)}
/* zapato suelto para vitrinas: agrega a un taller sin huesos y lo mueve a su sitio */
function ro_suelto(t,id,ic,x,y,z,g=0,e=1){const v0=t.P.length,it=RO_POR[id],Z=RO_Z[it.z];ro_arma(t,Z,it.cols[ic%it.cols.length],0,'#a06b49',true);const s=Math.sin(g),c=Math.cos(g),al=Z.alza||0;for(let i=v0;i<t.P.length;i+=3){const a=t.P[i]*e,b=t.P[i+2]*e,p=t.N[i],q=t.N[i+2];t.P[i]=x+a*c+b*s;t.P[i+1]=y+(t.P[i+1]+al)*e;t.P[i+2]=z-a*s+b*c;t.N[i]=p*c+q*s;t.N[i+2]=-p*s+q*c}}
/* ---- extras de la ropa: franjas de guayabera, numero de futbol, vuelo de blusa, gafas, mochila ---- */
function ro_extra(t,a,U){const{en,pw,pecho}=U,sup=(an,y,e)=>{const r=en(y),p=[Math.cos(an)*(r[1]+e),y,r[3]+Math.sin(an)*(r[2]+e)];pecho(p);return p},cinta=(y0,y1,an,w,e,c,n=5)=>t.cas(n,1,(i,j)=>sup(an+w*(.5-j),y1+(y0-y1)*i,e),c,(x,y)=>pw(y));t.tono=null;
 if(a.est==='guayabera'){const c=ge_mez(a.camisa,'#6a5a48',.24);for(const s of[-1,1]){for(const d of[.42,.52])cinta(.9,1.36,PI/2+s*d,.035,.007,c,ge_bajo?3:6);for(const y of[1.24,1.02])t.cas(1,1,(i,j)=>sup(PI/2+s*.72+(.5-j)*.42,y+.035-.07*i,.009),ge_mez(a.camisa,'#6a5a48',.12),(x,y)=>pw(y))}}
 if(a.est==='futbol'){const c=a.col2||'#ffffff';for(const s of[-1,1])cinta(.9,1.33,s>0?.12:PI-.12,.16,.006,c,4);t.tubo([[0,1.405,-.014,.112,.074,c,1],[0,1.425,-.013,.094,.068,c,1]],{n:10,hor:1,fijo:1});
  /* el 10 en la espalda */const B=-PI/2,z=(u0,u1,y0,y1)=>t.cas(1,2,(i,j)=>sup(B+u0+(u1-u0)*j,y1+(y0-y1)*i,.009),c,(x,y)=>pw(y));z(-.42,-.27,1.12,1.3);z(-.05,.42,1.265,1.3);z(-.05,.42,1.12,1.155);z(-.05,.07,1.15,1.27);z(.3,.42,1.15,1.27)}
 if(a.est==='blusa'){const c=ge_mez(a.camisa,'#ffffff',.22),n=ge_n(20,12);t.tubo([[0,1.375,-.012,.15,.09,c,1],[0,1.33,-.006,.176,.112,c,1],[0,1.27,.004,.186,.128,c,1],[0,1.235,.006,.194,.134,c,1]],{n,hor:-1,fijo:1,f:(p,an)=>{const k=1+.05*Math.sin(an*9)*ss((1.36-p[1])/.1);p[0]*=k;p[2]*=k;pecho(p)}})}
 if(a.gaf){const[mo,ve]=a.gaf,r=a.gafR,L=mo&&[[.012,.009,-.012],[.024,.0125,-.02],[.036,.0125,-.021],[.048,.009,-.014]];for(const s of[-1,1]){const l=s>0?L:L.map(p=>p).reverse();t.cas(1,3,(i,j)=>{const p=l[Math.round(j*3)],q=ge_cara(p[0]*s,p[1+i],.012);return q},ve,2);t.cas(1,3,(i,j)=>{const p=l[Math.round(j*3)],q=ge_cara(p[0]*s,(i?p[1]-.0005:p[1]+.0045),.0135);return q},mo,2);t.esp=s<0;const h=ge_cara(.049,.004,.012);t.tubo([[h[0],h[1],h[2],.003,.004,mo,2],[.079,1.6,.04,.003,.004,mo,2],[.082,1.592,-.02,.003,.004,mo,2]],{n:4,min:4,ref:[0,1,0],fijo:1});t.esp=false}const b=ge_cara(0,.004,.013);t.pon(ge_caja(.024,.004,.005),mo,0,b[1],b[2],0,0,0,0,2)}
 if(a.moc){const[c1,c2,c3]=a.moc,P=[];for(let i=0;i<=8;i++){const k=i/8,an=2.35-2.6*k,p=sup(an,1.43-.45*Math.pow(k,1.1),.02);P.push([...p,.006,.017,c1,(x,y)=>pw(y)])}t.tubo(P,{n:4,min:4,ref:[0,1,0],fijo:1});const Q=[];for(let i=0;i<=8;i++){const k=i/8,an=-2.2+1.75*k,p=sup(an,1.43-.45*Math.pow(k,1.1),.02);Q.push([...p,.006,.017,c1,(x,y)=>pw(y)])}t.tubo(Q,{n:4,min:4,ref:[0,1,0],fijo:1});
  const x=en(.96)[1]+.035,z=-.1,w=0;t.tubo([[x-.01,1.0,z,.03,.075,c1,w],[x,.975,z,.036,.085,c1,w],[x,.93,z,.045,.095,c2,w],[x+.004,.905,z,.05,.098,c2,w],[x+.005,.88,z,.052,.1,c1,w],[x+.005,.855,z,.052,.1,c3,w],[x+.004,.825,z,.052,.1,c3,w],[x+.002,.8,z,.05,.096,c2,w],[x,.775,z,.043,.085,c1,w],[x,.75,z,.024,.05,c1,w],[x,.742,z,.002,.004,c1,w]],{n:10,min:7,hor:-1,e:2.4,fijo:1})}
 t.tono=null}
/* ---- catalogo ---- r ranura: zap sup inf cab gaf moc. op(c,o,mu): cambia las opciones de gePersona */
const RO_CAT=[];const ro_z=(id,n,d,p,cols,x)=>RO_CAT.push(Object.assign({id,r:'zap',z:id,n,d,p,cols},x));
ro_z('chancletas','Chancletas Pa’l Río','Mojan, secan y vuelven a salir',8000,[['#1f9bd1','#0f5f8a'],['#d8342b','#7a1a16'],['#2b2b2d','#8a8f94'],['#e24fa0','#ffffff']]);
ro_z('abarcas','Abarcas Tres Puntá','Suela de llanta: duran más que la moto',12000,[['#e0b878','#8a4a22'],['#2f1d12','#d9a04a'],['#c8452e','#f1e4c8']]);
ro_z('sandalias','Sandalias Brisa del San Jorge','Fresquitas, como la ribera a las seis',28000,[['#17b8a2','#fff6df','#0f6f62'],['#f1e4c8','#d9b98a','#8a5a3a'],['#ef9fb0','#fff6df','#a8433a']]);
ro_z('caucho','Botas Charco Bravo','Que llueva: tú pisas el charco de frente',35000,[['#ffc928','#1d2a3a'],['#1f5a3a','#0f2f1f'],['#d8342b','#fff6df'],['#23262a','#ffc928']]);
ro_z('blancos','Blanquitos Sin Barro','Nadie los pise. Nadie',60000,[['#f7f6f2','#2f9e6a','#ffffff'],['#f7f6f2','#d8342b','#ffffff'],['#f7f6f2','#1c4fa0','#ffffff'],['#23262a','#f7f6f2','#f7f6f2']]);
ro_z('mocasin','Mocasín Dominguero','Misa, sancocho y siesta, en ese orden',75000,[['#6a3a1f','#3a2014','#8a5230'],['#1f1f22','#3a3a40','#4a4a50'],['#1c3f6e','#d9b98a','#2f5f9a']]);
ro_z('trabajo','Botas Aguantatodo','Para el que madruga y no se queja',80000,[['#c08a4a','#7a4f26','#d9b98a'],['#4a3a2c','#241c16','#7a5a3a'],['#23262a','#4a4f55','#8a8f94']]);
ro_z('tacones','Tacones Rompepista','El piso de la caseta ya los conoce',90000,[['#d8342b','#8a1a16'],['#1d1d20','#1d1d20'],['#e8b83a','#b8862a'],['#ef9fb0','#c94f8a']]);
ro_z('guayos','Guayos Tumbagoles','Saltas un poquito más. Los goles van por tu cuenta',95000,[['#ff5a1f','#1d2a3a','#1d2a3a'],['#8bd12f','#1d1d20','#f7f6f2'],['#1d1d20','#ffc928','#ffc928']],{salta:1.03});
ro_z('botin','Tenis Tapatobillo','Altos, serios y con ganas de cancha',110000,[['#d8342b','#1d1d20','#f7f6f2'],['#1c4fa0','#ffc928','#f7f6f2'],['#1d1d20','#d8342b','#f7f6f2'],['#6a3b7a','#ef9fb0','#f7f6f2']]);
ro_z('plataformas','Plataformas Mírame Bien','Cinco centímetros más cerca del sol',120000,[['#e24fa0','#f7e9d0','#ffc928'],['#1d1d20','#d9b98a','#a5713f'],['#17b8a2','#f7f6f2','#ef9fb0']]);
ro_z('runners','Runners Corre que te Alcanzo','Corres un pelín más. El pelín se nota',150000,[['#17b8a2','#ff5a1f','#ffffff'],['#1d2a3a','#8bd12f','#ffffff'],['#ef4f7a','#ffc928','#ffffff'],['#e9ecee','#1c4fa0','#1f9bd1']],{corre:1.04});
ro_z('picoteras','Zapatillas Picoteras','Tienen más colores que un picó prendido',220000,[['#d8342b','#1f9bd1','#ffffff'],['#e24fa0','#8bd12f','#ffffff'],['#ff8a1f','#6a3bc0','#ffffff']]);
ro_z('duros','Los Duros del Barrio','Brillan tanto que saludan solos',280000,[['#e8b83a','#1d1d20'],['#dfe6ea','#1c4fa0'],['#d98a7a','#7a2a4a']]);
const ro_r=(r,id,n,d,p,cols,op)=>RO_CAT.push({r,id,n,d,p,cols:cols.map(c=>Array.isArray(c)?c:[c]),op});
/* torso al aire (hombre) o top deportivo (mujer): el cuerpo lo dibuja rp_torso, 67-ropero.js */ro_r('sup','sincam','Sin camisa','A pura brisa del San Jorge',0,['#17b8a2','#1d1d20','#e24fa0','#1c4fa0','#ff8a1f'],(c,o,mu)=>{o.pr=mu?'top liso':'sin liso';o.camisa=c[0];o.manga=0});
ro_r('sup','esqueleto','Esqueleto Ventilado','Aire acondicionado natural',6000,['#f3efe6','#d8342b','#1d2a3a','#8bd12f'],(c,o)=>{o.camisa=c[0];o.pr='esqueleto liso'});
ro_r('sup','camiseta','Camiseta de Diario','La que nunca falla',10000,['#1f9bd1','#d8342b','#2b2b2d','#8bd12f','#f3efe6'],(c,o)=>{o.camisa=c[0];o.pr='camiseta liso'});
ro_r('sup','rayas','Camiseta Rayá','Rayas a lo ancho, sabor a lo largo',18000,['#1c4fa0','#d8342b','#1f7a5a'],(c,o)=>{o.camisa=c[0];o.pr='camiseta rayas'});
ro_r('sup','blusa','Blusa Vuelo Alto','El vuelo se mueve antes que tú',32000,['#ef4f7a','#17b8a2','#ffc928','#f3efe6'],(c,o)=>{o.camisa=c[0];o.pr='esqueleto blusa';o.manga=0});
ro_r('sup','lisa','Camisa Bien Planchá','Planchada con amor, o con la colcha',38000,['#8fb8d8','#f3efe6','#c86a5a','#2b3a4a'],(c,o)=>{o.camisa=c[0];o.pr='camisa liso';o.manga=1});
ro_r('sup','futbol','Camiseta La Diez de la Cancha','Con el 10 atrás, así toque ir al arco',45000,[['#1f7a5a','#ffffff'],['#ffc928','#1c4fa0'],['#d8342b','#1d1d20'],['#6a3bc0','#ffc928']],(c,o)=>{o.camisa=c[0];o.color2=c[1];o.pr='camiseta futbol'});
ro_r('sup','flores','Camisa Palma y Playa','Vacaciones de lunes a domingo',55000,['#1f9bd1','#d8342b','#1f7a5a','#e24fa0'],(c,o)=>{o.camisa=c[0];o.pr='camisa flores';o.manga=1});
ro_r('sup','guayabera','Guayabera del Festival','Fresca, elegante y con cuatro bolsillos pa’ nada',85000,['#fbfaf5','#bcd8e8','#f0d8b0','#e8b8c4'],(c,o)=>{o.camisa=c[0];o.pr='camisa guayabera';o.manga=2});
ro_r('inf','licra','Licra Deportiva','Estira más que quincena de enero',0,['#1d1d20','#1c3f6e','#6a3b7a','#17685e'],(c,o)=>{o.pantalon=c[0];o.ab='pantalon';o.licra=1});RO_CAT[RO_CAT.length-1].mu=1;
ro_r('inf','bermuda','Bermuda Playera','Rodillas al sol',9000,['#3a5a8a','#c8a878','#2b2b2d','#d8342b'],(c,o)=>{o.pantalon=c[0];o.ab='bermuda'});
ro_r('inf','falda','Falda Cumbia','Da la vuelta ella solita',26000,['#d8342b','#f3efe6','#17b8a2','#ffc928'],(c,o)=>{o.falda=c[0];o.ab='falda'});
ro_r('inf','jean','Jean Oscuro','Combina con todo, hasta con la mora del banco',35000,['#22324a','#1d1d20','#6d86a8'],(c,o)=>{o.pantalon=c[0];o.ab='pantalon'});
ro_r('inf','lino','Pantalón de Lino','Pa’ la foto en la catedral',65000,['#f1ead8','#c8b08a','#8a9a7a'],(c,o)=>{o.pantalon=c[0];o.ab='pantalon'});
ro_r('cab','nada','Sin nada','El peinado también es ropa',0,['#d9d5cc'],(c,o)=>{o.sombrero=false;o.gorra=''});
ro_r('cab','gorra','Gorra de Esquina','Visera adelante, cuento atrás',12000,['#d8342b','#1c4fa0','#1d1d20','#ffc928','#f3efe6'],(c,o)=>{o.sombrero=false;o.gorra=c[0]});
ro_r('cab','vueltiao','Sombrero Vueltiao','El de siempre, el que no se presta',40000,['#e6d6ae'],(c,o)=>{o.sombrero=true;o.gorra=''});
ro_r('cab','fino','Vueltiao Fino Quinciano','Más vueltas que chisme de plaza',140000,['#2a1f18'],(c,o)=>{o.sombrero='fino';o.gorra=''});
ro_r('gaf','gnada','Sin gafas','Los ojos también saludan',0,['#d9d5cc'],()=>{});
ro_r('gaf','gafas','Gafas de Sol Bravo','Con este sol son medicina',15000,[['#1d1d20','#17191c'],['#d8342b','#2a1416'],['#f3efe6','#24303a']],(c,o)=>{o.gafas=c});
ro_r('gaf','espejo','Gafas Espejo','Te ven y se ven',60000,[['#e8b83a','#2f9ec0'],['#1d1d20','#e8702a'],['#dfe6ea','#8a5fd0']],(c,o)=>{o.gafas=c});
ro_r('moc','mnada','Sin mochila','Manos y espalda libres',0,['#d9d5cc'],()=>{});
ro_r('moc','morral','Morral Escolar','Cabe todo menos la tarea',22000,['#b23a30','#1c4fa0','#1d2a3a'],(c,o)=>{o.morral=c[0]});
ro_r('moc','mochila','Mochila Tejida','Tejida a mano, vuelta por vuelta',70000,[['#f1e4c8','#8a3a26','#2a1f18'],['#c9b48a','#1d2a3a','#17b8a2'],['#f1e4c8','#d8342b','#ffc928']],(c,o)=>{o.mochila=c});
const RO_POR={};for(const q of RO_CAT)RO_POR[q.id]=q;
const RO_RAN=[['zap','Zapatos','pies'],['sup','Camisas','cuerpo'],['inf','Pantalones','cuerpo'],['cab','Cabeza','cabeza'],['gaf','Gafas','cabeza'],['moc','Bolsos','atras2']];
/* lo que traia puesto al llegar al pueblo: siempre es suyo */
const RO_BASE={zap:'Los zapatos de siempre',sup:'Tu camisa de siempre',inf:'Tu pantalón de siempre',cab:'Como llegaste al pueblo'};
for(const r in RO_BASE){const q={r,id:'b_'+r,n:RO_BASE[r],d:'Con esto llegaste al pueblo',p:0,cols:[['#fff6df']],op:()=>{}};RO_CAT.unshift(q);RO_POR[q.id]=q}
const ro_g=()=>{if(!G.rop||typeof G.rop!=='object')G.rop={};G.rop.c=G.rop.c||{};G.rop.p=G.rop.p||{};return G.rop};
const ro_def=r=>r==='gaf'?'gnada':r==='moc'?'mnada':'b_'+r;
const ro_tiene=id=>{const q=RO_POR[id];return!!q&&(!q.p||!!ro_g().c[id]||id==='vueltiao'&&G.s!=='m')};
const ro_puesto=r=>{const p=ro_g().p[r];return p&&RO_POR[p[0]]?p:[ro_def(r),0]};
let ro_pru=null;/* prueba: {ranura:[id,color]} */
const ro_lleva=r=>ro_pru&&ro_pru[r]||ro_puesto(r);
let ro_sem={};
function ro_tipo(b){const mu=!!b.mujer,o=Object.assign({},b,{pr:''});o.pro=ro_sem[mu]||(ro_sem[mu]=ge_aspecto(b).semilla);
 for(const[r]of RO_RAN){const[id,c]=ro_lleva(r),q=RO_POR[id],col=q.cols[c]||q.cols[0];if(q.z){o.calzado=[q.z,col];const Z=RO_Z[q.z];if(Z.alza)o.alza=Z.alza;if(Z.alta)o.cana=Z.alta}else q.op(col,o,mu)}
 /* pantalon y camisa nunca con el mismo color exacto: el taller los distingue por el color */
 if(o.ab==='falda')delete o.pantalon;else delete o.falda;if(o.pantalon&&o.pantalon===o.camisa)o.pantalon=ge_mez(o.pantalon,'#000000',.06);
 o.prenda=((o.pr||(mu?'camiseta liso':'camisa liso'))+' '+(o.ab||'pantalon')).trim();if(!o.pr&&!mu&&o.manga===undefined)o.manga=2;delete o.pr;delete o.ab;for(const f of LOOK_OP)try{f(o)}catch(e){console.error(e)}return o}
/* el jugador se crea en creaCosas: ahi, y solo ahi, se cambian las opciones */
let ro_on=0;
{const f=gePersona;gePersona=function(o={}){if(ro_on&&o.piel===1&&o.pantalon==='#2f4a6d'&&!o.falda&&!o.uniforme)o=ro_tipo(o);return f(o)};
 const c=creaCosas;creaCosas=function(...a){ro_on=1;try{c(...a)}finally{ro_on=0}ro_fin()}}
function ro_fin(){for(const f of LOOK_FN)for(const q of[yo,yoM])try{f(q,G.look||{})}catch(e){console.error(e)}}
/* rehace solo al jugador, donde este; la moto y la mision no se tocan */
function aplicaLook(){if(!yo||ESC)return;const antes=new Set(Object.keys(ge_cache)),pa=yoM.parent,pos=yoM.position.clone(),vi=[yo.visible,yoM.visible],moto0=moto,vm=VM,jv=J.veh,qu=VEHS.slice(),K=cargas,gc=geMoto;
 /* se usa el mismo creaCosas (con todas sus envolturas) pero sin crear vehiculos ni cargas */
 const dm=daMoto,pc=ponCargas,m0=G.m;let r;daMoto=()=>{};ponCargas=()=>{};geMoto=()=>moto0;const vms=VEHS.length;
 try{const cj=[geCaja,gePico];creaCosas()}finally{daMoto=dm;ponCargas=pc;geMoto=gc}
 if(!VM&&vm){VM=vm;if(!VEHS.includes(vm)){VEHS.push(vm);S.add(vm.m)}}J.veh=jv;for(const k in cargas)if(K[k]){cargas[k]=K[k]}
 moto=moto0;if(pa){pa.add(yoM);yoM.position.copy(pos)}ponCargas(J.veh);yo.visible=vi[0];yoM.visible=vi[1];yo.position.set(J.x,J.y,J.z);yo.rotation.y=J.a;yo.quieto(reloj);mira();
 for(const k in ge_cache)if(!antes.has(k))delete ge_cache[k]}
/* ---- efectos minimos ---- */
const ro_ef=k=>{const q=RO_POR[ro_puesto('zap')[0]];return q&&q[k]||1};
{const f=gi_pie;gi_pie=function(dt,st){f(dt,st);const k=ro_ef('corre')-1;if(k>0&&J.v>4.6&&!SA.aire){J.x+=Math.sin(J.a)*J.v*k*dt;J.z+=Math.cos(J.a)*J.v*k*dt}};const s=sa_sube;sa_sube=function(){s();SA.vy*=ro_ef('salta')}}
/* ---- panel de tienda ----
 abreTienda({titulo,sitio:{x,z,a},secciones:[{n,foco,items:[{id,n,d,precio,cols}]}],tiene(sec,id),puesto(sec,id),prueba(sec,id,col),pone(sec,id,col),quita(sec,id),cierra(),sec,alGanar}) */
const RO={on:0,D:null,s:0,i:0,c:0,anda:0,giro:0,vel:.35,cam:null,dc:2,t:0,ro:0};
const ROU=(()=>{const st=document.createElement('style');st.textContent=`#ro{position:absolute;z-index:4;right:max(12px,var(--sr));top:max(12px,var(--st));bottom:max(12px,var(--sb));width:min(47%,470px);display:flex;flex-direction:column;gap:10px;background:var(--crema);border-radius:14px;box-shadow:0 0 0 3px var(--ink),0 5px 0 3px var(--ink);padding:14px 16px;font:700 16px/1.25 Barlow,sans-serif;color:var(--ink)}
#ro .h{display:flex;align-items:center;gap:10px}#ro h2{margin:0;flex:1;font:400 26px/1 var(--letra);color:var(--rojo);text-wrap:balance}#ro .pl{font:400 18px/1 var(--num);background:var(--sol);border-radius:5px;padding:7px 9px;white-space:nowrap}
#ro .x{width:48px;height:48px;border-radius:50%;background:var(--rojo);color:#fff;padding:0;display:grid;place-items:center;flex:none;box-shadow:0 0 0 3px var(--ink)}#ro .x svg,#ro .v svg{width:22px;height:22px;stroke:currentColor;stroke-width:4;fill:none;stroke-linecap:round;stroke-linejoin:round}
#ro .s{display:flex;flex-wrap:wrap;gap:6px}#ro .s button{flex:1 1 auto;min-height:44px;padding:0 9px;border-radius:9px;background:#1d2a3a1c;font-size:15px}#ro .s button[aria-pressed=true]{background:var(--ink);color:var(--crema)}
#ro .m{flex:1;display:grid;grid-template-columns:54px minmax(0,1fr) 54px;gap:10px;align-items:center;min-height:0}#ro .v{height:min(100%,92px);min-height:54px;border-radius:12px;background:var(--sol);padding:0;display:grid;place-items:center;box-shadow:0 0 0 3px var(--ink)}
#ro .n{text-align:center}#ro .n img{display:block;width:72px;height:72px;object-fit:contain;margin:0 auto 4px}#ro .n b{display:block;font:400 25px/1.08 var(--letra);text-wrap:balance}#ro .n p{margin:6px 0 0;font-weight:500;text-wrap:balance}#ro .n i{font-style:normal;font-size:14px;color:#4a4f52}
#ro .c{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;min-height:44px}#ro .c button{width:44px;height:44px;border-radius:50%;padding:0;box-shadow:inset 0 0 0 3px var(--ink)}#ro .c button[aria-pressed=true]{box-shadow:inset 0 0 0 3px var(--ink),0 0 0 4px var(--rojo)}
#ro .p{text-align:center;font:400 30px/1 var(--num);color:var(--rojo)}#ro .p small{display:block;font:700 15px/1.2 Barlow,sans-serif;color:var(--ink);margin-top:5px}
#ro .b{display:grid;grid-template-columns:1fr 1.25fr;gap:12px}#ro .b button{min-height:54px;border-radius:9px;font-size:18px;background:#fff;box-shadow:0 0 0 3px var(--ink)}#ro .b .ok{background:var(--rojo);color:#fff}#ro .b .ya{background:var(--rio);color:#fff}#ro .b .no{background:#c9c4b6;color:var(--ink)}#ro button:active{transform:translateY(3px)}
#rog{position:absolute;left:max(18px,var(--sl));bottom:max(14px,var(--sb));z-index:3;background:#1d2a3ae0;color:var(--crema);border-radius:8px;padding:6px 12px;font:700 15px/1.2 Barlow,sans-serif;pointer-events:none}
@container (max-height:430px){#ro{width:min(54%,470px);gap:6px;padding:9px 12px}#ro h2{font-size:21px}#ro .x{width:44px;height:44px}#ro .n b{font-size:20px}#ro .n p{margin-top:2px;font-size:15px;line-height:1.15}#ro .p{font-size:22px;display:flex;justify-content:center;gap:10px;align-items:center}#ro .p small{margin:0;font-size:14px}#ro .s{flex-wrap:nowrap}#ro .s button{padding:0 4px;font-size:14px}#ro .b button{min-height:46px;font-size:17px}#ro .c,#ro .c button{min-height:38px}#ro .c button{width:38px;height:38px}}
#esc.tienda #hud,#esc.tienda #joy,#esc.tienda #bts,#esc.tienda #teclas,#esc.tienda #ctx{visibility:hidden!important}#esc.tienda #hud *{visibility:hidden!important}#ropero{margin-top:8px;min-height:44px}`;document.head.append(st);
 const e=document.createElement('div');e.id='ro';e.hidden=true;e.setAttribute('role','dialog');const fl=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
 e.innerHTML=`<div class="h"><h2></h2><span class="pl"></span><button class="x" type="button" aria-label="Salir de la tienda">${fl('M5 5l14 14M19 5L5 19')}</button></div><div class="s" role="group" aria-label="Qué ver"></div><div class="m"><button class="v" type="button" aria-label="Anterior">${fl('M15 4l-8 8 8 8')}</button><div class="n" aria-live="polite"><img alt="" hidden><i></i><b></b><p></p></div><button class="v" type="button" aria-label="Siguiente">${fl('M9 4l8 8-8 8')}</button></div><div class="c" role="group" aria-label="Color"></div><div class="p"></div><div class="b"><button type="button"></button><button type="button"></button></div>`;$('esc').append(e);
 const g=document.createElement('div');g.id='rog';g.hidden=true;g.textContent='Arrastra para girar';$('esc').append(g);const q=s=>e.querySelector(s),[an,si]=e.querySelectorAll('.v'),[me,co]=e.querySelectorAll('.b button');return{e,g,t:q('h2'),pl:q('.pl'),x:q('.x'),s:q('.s'),an,si,im:q('.n img'),i:q('.n i'),n:q('.n b'),d:q('.n p'),c:q('.c'),p:q('.p'),me,co}})();
const ro_sec=()=>RO.D.secciones[RO.s],ro_it=()=>ro_sec().items[RO.i];
function abreTienda(D){if(RO.on||!jug||ESC||J.cae||typeof GIM!=='undefined'&&GIM.on||!D.secciones.length)return false;if(!J.pie&&Math.abs(J.v)>1.5){msg('Frena primero');return false}
 Object.assign(RO,{on:1,D,s:cl(D.sec||0,0,D.secciones.length-1),anda:0,t:0,fov:cam.fov,vel:.35,ar:null,cam:null});if(D.sitio&&J.pie){J.x=D.sitio.x;J.z=D.sitio.z;J.a=D.sitio.a;J.y=piso(J.x,J.z);SA.ok=0}J.v=0;golpeT=0;RO.a0=J.a;RO.fr=J.a;ro_lugar(!!D.sitio);
 CTRL.activo=false;CTRL.suelta();$('esc').classList.add('tienda');$('hud').inert=true;ROU.e.hidden=ROU.g.hidden=false;ROU.e.setAttribute('aria-label',D.titulo);ROU.t.textContent=D.titulo;audio();bip(620);
 ROU.s.textContent='';ROU.s.hidden=D.secciones.length<2;D.secciones.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s.n;b.onclick=()=>{ro_va(i)};ROU.s.append(b)});ro_va(RO.s);return true}
/* hacia donde se pone la camara: el lado mas despejado */
function ro_lugar(fijo){const li=an=>{let d=.7;for(;d<3.4;d+=.2){const x=J.x+Math.sin(an)*d,z=J.z+Math.cos(an)*d;if(cerca(x,z).some(b=>(b.w>.2||b.d>.2)&&dentro(b,x,z,.2)))break}return d-.2};let m=[J.a,li(J.a)];if(!fijo||m[1]<2)for(let i=1;i<16;i++){const a=J.a+i*PI/8,d=li(a);if(d>m[1]+.3)m=[a,d]}RO.ca=m[0];RO.dc=m[1]}
function ro_va(i){RO.s=i;const s=ro_sec();RO.i=Math.max(0,s.items.findIndex(q=>RO.D.puesto(i,q.id)));RO.c=RO.D.color?RO.D.color(i,s.items[RO.i].id):0;RO.foco=s.foco||'cuerpo';RO.giro=RO.foco==='atras'?2.5:RO.foco==='atras2'?2:.45;RO.anda=0;ro_pinta(1)}
function ro_mueve(d){const L=ro_sec().items;RO.i=(RO.i+d+L.length)%L.length;RO.c=0;if(RO.D.puesto(RO.s,L[RO.i].id)&&RO.D.color)RO.c=RO.D.color(RO.s,L[RO.i].id);bip(520+RO.i%7*30,.06);ro_pinta(1)}
function ro_pinta(pr){const D=RO.D,q=ro_it(),s=RO.s,L=ro_sec().items,ti=!q.precio||D.tiene(s,q.id),pu=D.puesto(s,q.id)&&(!D.color||D.color(s,q.id)===RO.c||(q.cols||[]).length<2);if(pr)D.prueba(s,q.id,RO.c);
 ROU.pl.textContent=cop(G.plata);[...ROU.s.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===s));ROU.i.textContent=`${RO.i+1} de ${L.length}`;ROU.n.textContent=q.n;ROU.d.textContent=q.d||'';ROU.im.hidden=!q.img;if(q.img&&ROU.im._s!==q.img)ROU.im.src=ROU.im._s=q.img;
 const C_=q.cols||[],k=q.id+C_.length+s;if(ROU.c._k!==k){ROU.c._k=k;ROU.c.textContent='';if(C_.length>1)C_.forEach((c,i)=>{const b=document.createElement('button'),L=Array.isArray(c)?c:[c];b.type='button';b.style.background=L.length>1?`linear-gradient(135deg,${L[0]} 58%,${L[1]} 58%)`:L[0];b.setAttribute('aria-label','Color '+(i+1));b.onclick=()=>{RO.c=i;bip(700,.06);ro_pinta(1)};ROU.c.append(b)})}[...ROU.c.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===RO.c));
 const fa=q.precio-G.plata;ROU.p.innerHTML=ti?(q.precio?'Ya es tuyo':'Gratis'):`${cop(q.precio)}${fa>0?`<small>Te faltan ${cop(fa)}</small>`:D.nota!==undefined?(D.nota?`<small>${D.nota}</small>`:''):C_.length>1?'<small>Trae todos los colores</small>':''}`;
 ROU.me.textContent=RO.anda?'Quieto':RO.foco==='pies'?'Medírmelos':'Caminar';ROU.co.textContent=pu?'Puesto':D.verbo||(ti?'Ponérmelo':'Comprar');ROU.co.className=pu?'ya':ti?'ok':fa>0?'no':'ok'}
function ro_compra(){const D=RO.D,q=ro_it(),s=RO.s,ti=!q.precio||D.tiene(s,q.id);if(!ti){if(G.plata<q.precio){bip(170,.2);aviso('Te faltan '+cop(q.precio-G.plata)+'. Corre en moto y vuelves','mal');D.falta&&D.falta();return}G.plata-=q.precio;D.pone(s,q.id,RO.c,1);guarda();bip(880);setTimeout(()=>bip(1180),110);const ex=D.exito===undefined?'¡Estrenaste!':D.exito;if(ex)aviso(ex,'bien')}else if(D.puesto(s,q.id)&&D.quita&&(!D.color||D.color(s,q.id)===RO.c)){D.quita(s,q.id);guarda()}else{D.pone(s,q.id,RO.c,0);guarda();bip(760)}if(RO.on)ro_pinta(0)}
function cierraTienda(){if(!RO.on)return;const D=RO.D;RO.on=0;RO.D=null;cam.clearViewOffset();cam.fov=RO.fov;cam.updateProjectionMatrix();$('esc').classList.remove('tienda');$('hud').inert=false;ROU.e.hidden=ROU.g.hidden=true;J.v=0;J.a=RO.a0;ca=J.a;SA.ok=0;CTRL.activo=true;if(CTRL.pc)CTRL.captura();if(D.cierra)D.cierra();if(document.activeElement)document.activeElement.blur()}
ROU.x.onclick=cierraTienda;ROU.an.onclick=()=>ro_mueve(-1);ROU.si.onclick=()=>ro_mueve(1);ROU.co.onclick=ro_compra;ROU.me.onclick=()=>{RO.anda^=1;ro_pinta(0)};
addEventListener('keydown',e=>{if(!RO.on||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.code,b=document.activeElement&&ROU.e.contains(document.activeElement);if(k==='Tab')return;if(RO.D.rej&&rj_tecla(e,b))return;if((k==='Enter'||k==='Space')&&b){e.stopImmediatePropagation();return}e.stopImmediatePropagation();e.preventDefault();if(k==='Escape'||k==='KeyP')cierraTienda();else if(k==='ArrowLeft'||k==='KeyA')ro_mueve(-1);else if(k==='ArrowRight'||k==='KeyD')ro_mueve(1);else if((k==='KeyE'||k==='Enter')&&!e.repeat&&RO.t>.4)ro_compra()},true);
/* arrastrar para girar */
{const E=$('esc');E.addEventListener('pointerdown',e=>{if(!RO.on||ROU.e.contains(e.target))return;RO.ar=[e.clientX,e.clientY];RO.vel=0},true);addEventListener('pointermove',e=>{if(!RO.on||!RO.ar)return;RO.giro+=(gira?e.clientY-RO.ar[1]:e.clientX-RO.ar[0])*.011;RO.ar=[e.clientX,e.clientY]});for(const k of['pointerup','pointercancel'])addEventListener(k,()=>{RO.ar=null})}
/* camara y pose: se corre justo antes de las matrices del cuadro */
const RO_F={pies:[.1,1.25,.62,34],cuerpo:[.98,3.1,1.2,42],cabeza:[1.55,1.35,1.62,34],atras:[1.55,1.35,1.72,34],atras2:[1.1,2.6,1.4,38]};
function ro_camara(){const F=(RO.anda||!J.pie)&&RO.foco==='pies'?[.42,2.1,.85,40]:RO_F[RO.foco]||RO_F.cuerpo,k=RO.cam?1-Math.exp(-RO.dt*7):1,c=RO.cam=RO.cam||F.slice();for(let i=0;i<4;i++)c[i]+=(F[i]-c[i])*k;const pie=J.pie,g=RO.giro;let dx=RO.ca;const d=Math.min(c[1]*(pie?1:1.25),Math.max(.9,RO.dc)),fo=2*Math.atan(Math.tan(c[3]*PI/360)*c[1]*(pie?1:1.25)*(RO.D.rej&&RO.foco!=='cuerpo'&&RO.foco!=='atras2'?1.4:1)/d)*180/PI;
 if(pie)yo.rotation.y=J.a=RO.ca+g;else dx=J.a+g;const o=pie?0:.1;cam.position.set(J.x+Math.sin(dx)*d,J.y+c[2]+o,J.z+Math.cos(dx)*d);cam.lookAt(J.x,J.y+c[0]+o,J.z);cam.fov=cl(fo,20,72);const w=RO.of||.23;cam.setViewOffset(1e3,1e3,w*1e3,0,1e3,1e3);flecha.visible=haz.visible=false}
function ro_paso(dt){RO.dt=dt;RO.t+=dt;if(J.cae||ESC)return cierraTienda();trafico(dt);gente(dt);pasoVida(dt);golpeT=0;if(!RO.ar)RO.giro+=RO.vel*dt*(RO.foco==='pies'?1:.6);if(J.pie){J.v=RO.anda?1.5:0;if(RO.anda)J.paso+=1.5*dt*2.4;J.y=piso(J.x,J.z)}else J.v=0;gi_anima(dt)}
{const f=matrices;matrices=function(){if(RO.on)ro_camara();f()};const p=paso;paso=function(dt){if(typeof jw_paso==='function')jw_paso(dt);if(RO.on)return ro_paso(dt);p(dt)}}
/* ---- la tienda de ropa y el ropero ---- */
function ro_abre(tit,{rop=0,sec='zap',sitio,ran,habla_}={}){const R_=RO_RAN.filter(r=>(!ran||ran.includes(r[0]))),de=r=>RO_CAT.filter(q=>q.r===r&&(!rop||ro_tiene(q.id))&&(rop||q.p>0||!q.id.startsWith('b_')||1)).map(q=>({id:q.id,n:q.n,d:q.d,precio:ro_tiene(q.id)&&!q.p?0:q.p,cols:q.cols})).sort((a,b)=>a.precio-b.precio),SE=R_.map(r=>({n:r[1],foco:r[2],items:de(r[0])})),ra=s=>R_[s][0];ro_pru={};
 const ok=abreTienda({titulo:tit,sitio,sec:Math.max(0,R_.findIndex(r=>r[0]===sec)),secciones:SE,tiene:(s,id)=>ro_tiene(id),puesto:(s,id)=>ro_puesto(ra(s))[0]===id,color:(s,id)=>{const p=ro_puesto(ra(s));return p[0]===id?p[1]:0},
  prueba(s,id,c){const v=ro_pru[ra(s)]||ro_puesto(ra(s)),pu=ro_puesto(ra(s));ro_pru={};if(!(pu[0]===id&&pu[1]===c))ro_pru[ra(s)]=[id,c];if(v[0]!==id||v[1]!==c||RO.ult!==ra(s))aplicaLook();RO.ult=ra(s)},
  pone(s,id,c,nuevo){const g=ro_g();if(nuevo)g.c[id]=1;g.p[ra(s)]=[id,c];ro_pru={};if(nuevo&&habla_)habla_('compra')},falta(){habla_&&habla_('falta')},cierra(){const h=ro_pru&&Object.keys(ro_pru).length;ro_pru=null;if(h)aplicaLook();habla_&&habla_('sale')}});if(!ok)ro_pru=null;return ok}
/* Pausa: Mi ropero, al lado de Tu cuerpo */
{const f=gi_panel;gi_panel=function(){f();const d=GIU.c.lastElementChild,b=document.createElement('button');b.id='ropero';b.type='button';b.className='sec';b.textContent='Mi ropero';b.onclick=()=>{if(!jug)return;if(ESC||GIM.on||J.cae||!J.pie&&Math.abs(J.v)>1.5){aviso('Ahora no: párate un momento','info');return}$('ajp').hidden=true;pausa=false;ro_abre('Mi ropero',{rop:1,sec:'sup'})};d.append(b)}}
/* ---- boutiques: se atiende en la puerta ---- */
const RO_T=[];
{const pto=(n,re,t)=>{const o=CASAS.find(o=>re.test(o.n||''));if(!o)return;const s=cr_sitio(o);if(!s)return;const F=pu_F(s.x,s.z,s.r,0),f=(o.f||[]).find(f=>f.k==='abierto')||{a:o.w/2-1,w:2},a=-o.w/2+f.a+f.w/2,p=F.w(a,(o.terraza?o.terraza.f:0)+.9);RO_T.push({n,t,x:p[0],z:p[1],a:s.r})};
 pto('Sumérgete',/^boutique Sum/);pto('Bulevar Lleras',/^Bulevar Lleras/);{const p=BT_L.w(-1.1,11.6),q=BT_L.w(4,11.6);RO_T.push({n:'El Líder',x:p[0],z:p[1],a:Math.atan2(p[0]-q[0],p[1]-q[1])})}}
/* quien atiende en cada una, y Nando en Juan White */
RO_T.forEach((q,i)=>{const s=Math.sin(q.a),c=Math.cos(q.a);GEV.push({x:q.x+c*1.5-s*.2,z:q.z-s*1.5-c*.2,a:q.a-.3,q:'atiende',i:3100+i,o:{mujer:i!==2,piel:i,camisa:['#ef4f7a','#17b8a2','#9c1736'][i%3],pantalon:'#23262a'}})});
{const F=pu_F(jw_O[0],jw_O[1],jw_R,0),p=F.w(1.6,-9.4);GEV.push({x:p[0],z:p[1],a:jw_R,q:'atiende',i:3110,o:{mujer:false,piel:3,camisa:'#3563b4',pantalon:'#23262a',prenda:'polo pantalon zapatos',gorra:'#f1efe8'}})}
/* en las tiendas de ropa no se come */for(let i=gi_pu.length;i--;){const g=gi_pu[i];if(Math.hypot(g.x-LUGAR.juanwhite[0],g.z-LUGAR.juanwhite[1])<18||RO_T.some(q=>Math.hypot(q.x-g.x,q.z-g.z)<3))gi_pu.splice(i,1)}
const ro_cerca=()=>J.pie&&!J.cae&&!SA.aire?typeof jw_en==='function'&&jw_en()?JW_T:RO_T.find(q=>Math.hypot(q.x-J.x,q.z-J.z)<2.3):null;
const ro_ocupado=()=>typeof miCerca==='function'&&miCerca()||typeof MI!=='undefined'&&MI.of||ESC||GIM.on;
{const f=gi_accion;gi_accion=()=>{const a=f();if(a)return a;const t=!act||!act.m.car?ro_cerca():null;return t&&!ro_ocupado()?t.b||'Ver ropa':''};
 const u=usar;usar=function(){if(RO.on)return;if(jug&&!pausa&&J.pie&&!cercaM()&&!ro_ocupado()&&cartonDe()<0){const t=!gi_maquina()&&ro_cerca();if(t)return t===JW_T?jw_atiende():ro_abre(t.n,{sec:'sup'})}u()}}
window.ropa={RO,RO_CAT,RO_Z,RO_T,ro_abre,ro_g,ro_puesto,ro_tiene,aplicaLook,cierraTienda,ro_mueve,ro_compra,ro_va,ro_pinta,set pru(v){ro_pru=v},get yo(){return yo},get yoM(){return yoM},ROU};
