/* ---- UN JUEGO DISTINTO POR EJERCICIO (ej_): reemplaza la lluvia de teclas de 50-ritmo.js en todo menos Pitbull (68-pitbull.js) y la zumba (69-zumba.js) ----
 EJN = nucleo puro (sin pantalla ni sonido; lo prueba prueba-EJ/simula.js). EJ = la partida. EJU = tarjeta de abajo, marcador y botones.
 Entra por rt_entra (50-ritmo.js) y usa GIM.on con RIT.on=0; RIT.P = la partida, para que el cobro, los premios y las escenas de los retos sirvan igual.
 Que juego le toca a cada aparato: EJ_K. Un aparato nuevo sin fila usa 'res'. Botones: 0 izquierda, 1 derecha, 2 cualquiera (espacio). ---- */
/*NUCLEO EJ*/
const EJN=(()=>{
 const c01=(v,a=0,b=1)=>v<a?a:v>b?b:v,PI2=6.28319,J={};
 const ev=(P,e,x)=>{P.ev.push(Object.assign({e},x))};
 /* p = perfecta, g = cuantas suma */
 /* pelea con el jefe: el aguante y la bestia vienen de la fase de teclas y siguen contando igual. bte = hasta cuando dura la bestia (en P.te) */
 const jefe=(P,p,g)=>{P.ag=Math.min(1,P.ag+(p?.07:.03)*(P.va>1?1.8:1));const b=P.te<P.bte;if(!b&&!P.una){P.be+=(p?.09:.04)*(P.va>1?1.7:1);if(P.be>=1){P.be=0;P.bte=P.te+5.5+3*P.mu;ev(P,'bestia')}}return g*(b?2:1)};
 const pierde=(P,v)=>{P.ag-=v*(1.2-.55*P.mu);P.be=Math.max(0,P.be-.06);if(P.ag<=0&&!P.una){P.ag=.4;P.be*=.5;P.can=2;ev(P,'cansado')}};
 const bien=(P,p,g=1,tx)=>{if(P.jf)g=jefe(P,p,g);P.co++;P.mx=Math.max(P.mx,P.co);p?P.per++:P.bien++;P.n+=g*P.va;P.pts+=(p?100:50)*g*Math.min(4,1+(P.co/6|0));P.cf=0;P.ur=P.t;P.pp=p?P.pp+1:0;if(P.sigue&&P.co%10===0&&P.vi<4){P.vi++;ev(P,'vida')}ev(P,'rep',{p,g:g*P.va,tx});if(P.pp>=P.cada){P.pp=0;ev(P,'racha')}};
 /* v = gasta un intento cuando se sigue hasta fallar */
 const mal=(P,tx,v=1)=>{if(P.jf)pierde(P,.15);P.co=P.pp=0;P.mal++;P.cf++;P.fa[tx]=(P.fa[tx]||0)+1;ev(P,'mal',{tx});if(v&&P.sigue&&!P.ac&&--P.vi<=0)P.ac=P.t+1.1};
 const D=P=>Math.min(1.2,P.dif+(P.sigue?.012*P.t:.14*P.t/P.T));
 /* o: j juego, T segundos (0 = hasta fallar), dif 0..1, mu musculo 0..1, w ventana mas ancha, una = cierra con "una mas", al azar */
 function nueva(o){const P={o,j:o.j,T:o.T||0,sigue:o.T?0:1,dif:o.dif||0,mu:o.mu||0,w:o.w||1,w0:o.w||1,una:0,cu:o.una?1:0,cada:o.cada||5,al:o.al||Math.random,va:1,vi:4,on:0,t:0,te:0,n:0,per:0,bien:0,mal:0,co:0,mx:0,pts:0,cf:0,pp:0,ur:0,fa:{},ev:[],fin:0,ac:0,esp:0,K:0,notas:[],reps:[],fases:[]};J[P.j].ini(P);return P}
 function cambia(P,j,T,va,esp){P.una=0;P.can=0;P.fa={};P.cf=0;P.j=j;P.T=T;P.t=0;P.K=0;P.va=va;P.esp=esp;P.fin=0;J[j].ini(P)}
 function paso(P,dt){if(P.fin||!P.on)return;if(P.esp>0){P.esp-=dt;return}/* hasta fallar: despues de medio minuto se va cerrando */if(P.sigue){P.w=P.w0*c01(1-.012*(P.t-28),.2,1);if(P.t-P.ur>9){P.ur=P.t;mal(P,'quieto')}}while(dt>0){const d=Math.min(dt,.02);dt-=d;P.t+=d;P.te+=d;if(P.can>0)P.can-=d;J[P.j].paso(P,d,D(P));if(P.ac){if(P.t>P.ac){P.fin=1;ev(P,'fin');return}}else if(!P.sigue&&P.t>=P.T&&!P.una){if(P.cu){P.una={t:0};P.h=0;ev(P,'una')}else{P.fin=1;ev(P,'fin');return}}if(P.fin){ev(P,'fin');return}}}
 const baja=(P,s)=>{if(P.fin||P.esp>0||P.ac||P.can>0)return;P.on=1;J[P.j].baja(P,s,D(P))},sube=(P,s)=>{if(P.fin||!P.on||P.esp>0)return;J[P.j].sube&&J[P.j].sube(P,s,D(P))};

 /* DOM dominadas: mantener sube, soltar arriba; el aire se gasta y se recobra colgado. Desde lo verde se sube suelto */
 J.dom={zv:d=>.42+.14*d,tope:P=>P.sigue?c01(1-.0125*(1-.4*P.mu)*Math.max(0,P.t-8),0,1):1,
  ini(P){Object.assign(P,{a:1,h:0,mk:0,q:1,tq:0,ar:0})},
  baja(P,s,d){if(P.tq>0||P.h)return;if(P.una){if(P.una.h)return;P.una.h=1;P.h=1;return}if(P.K<.15){P.q=P.a>=J.dom.zv(d);P.mk=0;P.ar=0}P.h=1},
  sube(P){if(!P.h||P.una)return;P.h=0;if(P.mk>=.9){bien(P,P.ar<.24&&P.q,1);P.mk=0}else if(P.mk>.12){mal(P,'corta',0);P.a=Math.max(.05,P.a-.05);P.mk=0}},
  paso(P,dt,d){const u=P.una,ca=1-.35*P.mu;if(P.ac){P.K=Math.max(0,P.K-dt*2);return}
   if(u){u.t+=dt;if(!u.h){P.K=Math.max(0,P.K-2*dt);P.a=Math.min(1,P.a+.3*dt);if(u.t>4){P.fin=1}return}if(u.ok||u.no){u.f+=dt;P.K=u.ok?1:Math.max(0,P.K-2.4*dt);if(u.f>1)P.fin=1;return}P.K+=dt/(2.1-.5*P.mu);P.a-=.37*ca*dt;if(P.K>=1){u.ok=1;u.f=0;bien(P,1,2,'¡Una más!')}else if(P.a<=0){u.no=1;u.f=0;mal(P,'aire',0)}return}
   if(P.tq>0){P.tq-=dt;P.K=Math.max(0,P.K-2.4*dt);P.a=Math.min(.5,P.a+.3*dt);return}
   const te=J.dom.tope(P);
   if(P.h){if(P.K<1){P.K=Math.min(1,P.K+dt/(P.q?.62:1.2));P.a-=(P.q?.24:.3)*ca*(1+.3*d)*dt}else{P.ar+=dt;P.a-=.5*ca*dt}P.mk=Math.max(P.mk,P.K);if(P.a<=0){P.a=0;P.h=0;P.tq=1.7;mal(P,'aire');P.mk=0;P.a=.1}}
   else if(P.K>0)P.K=Math.max(0,P.K-dt/.5);else P.a=Math.min(te,P.a+(.55+.2*P.mu)*(1-.25*d)*dt);if(P.a>te)P.a=te;if(P.sigue&&te<.16&&!P.ac){P.ac=P.t+1;ev(P,'mal',{tx:'aire'})}}};

 /* PEN pasamanos: pendulo; se cambia de mano cuando el cuerpo va adelante */
 J.pen={ini(P){Object.assign(P,{f:0,lado:1,tq:0,av:9,una_:0})},per:d=>1.62-.42*d,
  err(P,d){const T=J.pen.per(d);let x=(P.f-.25)%1;if(x>.5)x-=1;if(x<-.5)x+=1;return x*T},
  baja(P,s,d){if(P.tq>0||P.av<.3||s===2)return;const e=Math.abs(J.pen.err(P,d)),w=P.w;if(s===P.lado&&e<.23*w){const p=e<.11*w;bien(P,p,p?2:1);P.lado^=1;P.av=0;P.vu=0}else{mal(P,s===P.lado?'balanceo':'mano',0);P.tq=1.15;if(P.sigue&&P.cf>1){P.ac=P.t+1.1;P.solto=1}}},
  paso(P,dt,d){P.f+=dt/J.pen.per(d);P.av+=dt;if(P.tq>0)P.tq-=dt;P.vu=(P.vu||0)+dt/J.pen.per(d);if(P.vu>3.4&&!P.ac){P.vu=1.5;mal(P,'quieto',0);if(P.sigue&&P.cf>1){P.ac=P.t+1.1;P.solto=1}}P.K=Math.sin(P.f*PI2)}};

 /* EQU anillas: equilibrio */
 J.equ={ini(P){Object.assign(P,{x:0,v:0,h0:0,h1:0,u:0,ma:0,tq:0,r1:P.al()*6,et:0})},R:d=>1-.3*c01(d),
  baja(P,s){if(s===0||s===2)P.h0=1;if(s===1||s===2)P.h1=1},sube(P,s){if(s===0||s===2)P.h0=0;if(s===1||s===2)P.h1=0},
  paso(P,dt,d){if(P.ac){P.K=Math.max(0,P.K-dt*2);return}if(P.tq>0){P.tq-=dt;P.K=Math.max(0,P.K-dt*2);P.x*=1-4*dt;P.v=0;P.u=0;return}
   const e=P.t/11|0;if(e>P.et){P.et=e;ev(P,'etapa',{i:e+1})}const t=P.t+P.r1,R=J.equ.R(d),ru=(1.15+1.1*d)*(1-.3*P.mu)/Math.sqrt(P.w/P.w0)*(Math.sin(t*1.7)+.7*Math.sin(t*2.9+1)+.5*Math.sin(t*4.3+2));
   P.v+=(P.x*1.5+ru+(P.h1-P.h0)*3.3)*dt;P.v*=1-1.5*dt;P.x+=P.v*dt;P.ma=Math.max(P.ma,Math.abs(P.x)/R);P.u+=dt/2.2;P.K=c01(P.u/.32)*(1-.4*c01((P.u-.86)/.14));
   if(Math.abs(P.x)>R){mal(P,'circulo');P.tq=1.3;P.ma=0}else if(P.u>=1){bien(P,P.ma<.62);P.u=.3;P.ma=0}}};

 /* ZON sentadilla: mantener el lado alto baja y endereza; soltar en lo verde */
 J.zon={W:(P,d)=>(.125-.04*d)*P.w,ini(P){Object.assign(P,{h0:0,h1:0,i:0,di:1,tq:0,mk:0,bj:0,g:.78,su:.55,sl:0,cr:1})},
  otra(P,d){P.g=.68+.2*P.al();P.di=P.al()<.5?-1:1;P.i=P.di*(.2+.25*P.al()+.2*d);P.cr=.45+.5*d},
  baja(P,s,d){if(s!==1)P.h0=1;if(s!==0)P.h1=1;if(P.tq<=0&&!P.bj&&P.K<.12&&!P.sl){P.bj=1;P.sl=0}},
  sube(P,s,d){if(s!==1)P.h0=0;if(s!==0)P.h1=0;if(!P.bj||P.h0||P.h1)return;if(P.K<.16)return void(P.bj=0);P.bj=0;const w=J.zon.W(P,d),e=Math.abs(P.K-P.g);P.sl=1;if(P.K<P.g-w){P.su=.45;mal(P,'corta',0)}else if(P.K>P.g+w){P.su=.85;mal(P,'hondo')}else if(Math.abs(P.i)>.62){P.su=.9;mal(P,'barra')}else{P.su=.5;P.ok=e<w*.5&&Math.abs(P.i)<.38;bien(P,P.ok)}},
  paso(P,dt,d){if(P.tq>0)P.tq-=dt;if(P.bj){P.K+=dt/(1.25-.25*d)*(P.K>P.g+.1?.7:1);P.i+=(P.di*P.cr*(1-.3*P.mu)+(P.h1-P.h0)*1.35)*dt;if(P.al()<dt*.5)P.di*=-1;if(Math.abs(P.i)>1){P.bj=0;P.sl=1;P.su=.9;P.tq=1;mal(P,'barra')}else if(P.K>1.06){P.bj=0;P.sl=1;P.su=.95;mal(P,'hondo')}}
   else{P.K=Math.max(0,P.K-dt/P.su);P.i*=1-4*dt;if(P.sl&&P.K<=0){P.sl=0;J.zon.otra(P,d);if((P.h0||P.h1)&&P.tq<=0)P.bj=1}}}};

 /* SIM fondos: mira la serie y repitela; corta = 0, honda = 1 */
 J.sim={ini(P){Object.assign(P,{se:[],ve:1,i:0,u:0,la:-9,lk:0,pk:0,lv:0});for(let i=0;i<2;i++)P.se.push(P.al()<.5?0:1);if(P.se[0]===P.se[1])P.se[1]^=1;P.u=-.5},pv:d=>.66-.2*d,pt:d=>2.6-.9*d,
  baja(P,s,d){if(P.ve||P.tq>0)return;if(s===2)s=1;P.lk=s;P.la=P.t;if(s===P.se[P.i]){bien(P,P.u<.75);P.i++;P.u=0;if(P.i>=P.se.length){P.lv++;ev(P,'serie',{l:P.se.length});if(P.se.length>=7)P.se=P.se.slice(4);P.se.push(P.al()<.5?0:1);P.ve=1;P.i=0;P.u=-.75}}else{mal(P,'serie');P.ve=1;P.i=0;P.u=-1}},
  paso(P,dt,d){P.u+=dt;if(P.ve){const v=J.sim.pv(d),i=Math.floor(P.u/v);if(i>=0&&i>=P.i&&i<P.se.length){P.i=i+1;P.lk=P.se[i];P.la=P.t;ev(P,'ve',{s:P.se[i]})}if(i>=P.se.length){P.ve=0;P.i=0;P.u=0;ev(P,'tuya')}}else if(P.u>J.sim.pt(d)*P.w/P.w0){mal(P,'serie');P.ve=1;P.i=0;P.u=-1}
   const x=(P.t-P.la)/(P.lk?.58:.4);P.K=x<1?Math.sin(x*3.1416)*(P.lk?1:.48):0}};

 /* EXP muscle up: mantener cuando va atras, soltar adelante, y empujar a toques */
 J.exp={per:d=>1.95-.35*d,ini(P){Object.assign(P,{f:0,st:'bal',c:0,h:0,em:0,u:0,ne:5})},
  err(P,d){let x=(P.f-.25)%1;if(x>.5)x-=1;return x*J.exp.per(d)},
  baja(P,s,d){if(P.st==='bal'){P.h=1;P.c=0}else if(P.st==='emp'){P.em++;ev(P,'toque');if(P.em>=P.ne){P.st='arr';P.u=0;bien(P,P.lim&&P.te0<1.05)}}},
  sube(P,s,d){if(P.st!=='bal'||!P.h)return;P.h=0;const e=Math.abs(J.exp.err(P,d)),w=P.w;if(P.c<.5){if(P.c>.12)mal(P,'carga',0);P.c=0;return}if(e<.24*w){P.st='emp';P.lim=e<.11*w;P.em=0;P.u=0;P.te0=0;P.ne=Math.round((P.lim?4:6)+2*d-1.5*P.mu);ev(P,'explota',{p:P.lim})}else{mal(P,'explota');P.st='cae';P.u=0;P.c=0}},
  paso(P,dt,d){P.u+=dt;if(P.ac){P.K=Math.max(0,P.K-2*dt);return}if(P.st==='bal'){P.f+=dt/J.exp.per(d);P.K=.05;if(P.h){P.c+=dt/(J.exp.per(d)*.46);if(P.c>1.75){P.h=0;P.c=0;P.st='cae';P.u=0;mal(P,'pasado')}}}
   else if(P.st==='emp'){P.te0+=dt;const k=.5+.5*P.em/P.ne;P.K+=(k-P.K)*Math.min(1,dt*9);if(P.u>2.1){P.st='cae';P.u=0;mal(P,'empuje')}}
   else if(P.st==='arr'){P.K=P.u<.35?1:Math.max(0,1-(P.u-.35)/.45);if(P.u>.8){P.st='bal';P.f=.45;P.c=0;P.u=0;P.h=0}}
   else{P.K=Math.max(0,P.K-2.2*dt);if(P.u>.95){P.st='bal';P.f=.45;P.c=0;P.h=0}}}};

 /* ALT abdominales: alternar rapido sin pasarse de quemada */
 J.alt={ini(P){Object.assign(P,{lado:0,q:0,tq:0,m:0,sa:0,ps:10+P.al()*6})},
  baja(P,s,d){if(P.tq>0)return;if(s===2)s=P.lado;if(s!==P.lado){P.q+=.08;P.co=0;return}P.q+=.2*(1-.25*P.mu);P.m=s?0:1;P.lado^=1;if(s)bien(P,P.q>.5&&P.q<.92);if(P.q>=1){P.tq=2.2;P.sa=0;mal(P,'quemada',0)}},
  paso(P,dt,d){if(P.sa>0)P.sa-=dt;else if(P.t>P.ps&&P.tq<=0){P.sa=4;P.ps=P.t+14+P.al()*5;ev(P,'segundo')}if(P.tq>0){P.tq-=dt;P.q=Math.max(0,P.q-.45*dt);if(P.tq<=0){P.lado=0;P.m=0}}else P.q=Math.max(0,P.q-(P.sa>0?1:.48)*(1-.2*d)*dt);P.K+=((P.tq>0?.12:P.m)-P.K)*Math.min(1,dt*13)}};

 /* RES flexiones: seguir la respiracion con tu propio circulo */
 J.res={ini(P){Object.assign(P,{h:0,r:0,f:0,T1:2.7,er:0,ne:0,R:0,v:0,pa:0})},L:(P,d)=>(.235-.07*d)*P.w,
  baja(P){P.h=1},sube(P){P.h=0},
  paso(P,dt,d){if(P.ac){P.K=Math.max(0,P.K-dt);return}P.f+=dt/P.T1;const x=P.f<.42?P.f/.42:P.f<.42+P.pa?1:P.f<1?1-(P.f-.42-P.pa)/(.58-P.pa):0;P.R=.5-.5*Math.cos(x*3.14159);P.v+=((P.h?1:-1)*1.15-P.v)*Math.min(1,dt*8);P.r=c01(P.r+P.v*dt);if(P.r===0&&P.v<0||P.r===1&&P.v>0)P.v=0;P.er+=Math.abs(P.r-P.R)*dt;P.ne+=dt;P.K=P.r;
   if(P.f>=1){const e=P.er/P.ne,L=J.res.L(P,d);e<L?bien(P,e<L*.62):mal(P,'resp');P.f=0;P.er=P.ne=0;P.T1=(2.7-.8*d)*(.8+.4*P.al());P.pa=P.al()<.25+.3*d?.18:0}}};

 /* ESP remo, barra baja y polea: jala, aguanta y suelta cuando griten YA */
 J.esp={ini(P){Object.assign(P,{st:'li',u:0,h:0,tw:1,fk:0,ry:0})},V:(P,d)=>(.62-.22*d)*P.w,
  baja(P,s,d){if(P.st==='li'){P.st='ja';P.u=0;P.tw=.95+P.al()*(1.1+.5*d);P.fk=d>.22&&P.al()<.35?.45+(P.tw-.6)*.6*P.al():0;P.fd=0}},
  sube(P,s,d){if(P.st==='ja'){mal(P,'antes');P.st='su';P.u=0}else if(P.st==='ya'){P.ry=P.u;bien(P,P.u<.33);P.st='su';P.u=0}},
  paso(P,dt,d){P.u+=dt;if(P.st==='ja'){P.K=Math.min(1,P.K+dt/.4);if(P.fk&&!P.fd&&P.u>P.fk){P.fd=P.t;ev(P,'casi')}if(P.u>P.tw&&!(P.fd&&P.t-P.fd<.45)){P.st='ya';P.u=0;ev(P,'ya')}}else if(P.st==='ya'){P.K=1;if(P.u>J.esp.V(P,d)){mal(P,'tarde');P.st='su';P.u=0}}else{P.K=Math.max(0,P.K-dt/.42);if(P.st==='su'&&P.u>.5)P.st='li'}}};

 /* CAJ cajon y prensa: cargar justo lo que pide el cajon */
 J.caj={ini(P){Object.assign(P,{c:.5,p:0,h:0,tq:0,sa:0})},W:(P,d)=>(.1-.04*d)*P.w,
  baja(P){if(P.tq<=0&&!P.h){P.h=1;P.p=0}},
  sube(P,s,d){if(!P.h)return;P.h=0;if(P.p<.12)return void(P.p=0);const w=J.caj.W(P,d),e=P.p-P.c;P.tq=1.05;if(Math.abs(e)<w){P.sa=1;bien(P,Math.abs(e)<w*.42)}else{P.sa=0;mal(P,e<0?'poco':'mucho')}},
  paso(P,dt,d){if(P.tq>0){P.tq-=dt;P.K=P.sa?Math.sin(c01((1.05-P.tq)/1.05)*3.1416):Math.max(0,P.K-3*dt);if(P.tq<=0){P.p=0;let c;do c=.3+.62*P.al();while(Math.abs(c-P.c)<.12);P.c=c}}else if(P.h){P.p+=dt/(1.5-.45*d);P.K=.35*P.p;if(P.p>1.12){P.h=0;P.tq=1.05;P.sa=0;mal(P,'mucho')}}else P.K=0}};

 /* DUO banca y peso muerto: cada brazo por su lado; empuja el que va mas bajo */
 J.duo={ini(P){Object.assign(P,{L:[0,0],g:[.14,.18],ma:0,st:'su',u:0})},M:d=>.4-.1*d,
  baja(P,s,d){if(P.st!=='su')return;const q=(.2+.04*P.mu)*(1-.15*d);if(s===2){P.L[0]+=q*.5;P.L[1]+=q*.5}else P.L[s]+=q;P.L=P.L.map(v=>Math.min(v,1.04))},
  paso(P,dt,d){P.u+=dt;const L=P.L;if(P.st==='su'){for(const i of[0,1])if(L[i]<1)L[i]=Math.max(0,L[i]-P.g[i]*(L[i]>.45&&L[i]<.7?1.9:1)*dt);const e=Math.abs(L[0]-L[1]);P.ma=Math.max(P.ma,e);if(e>J.duo.M(d)){mal(P,'chueca');P.st='ca';P.u=0}else if(L[0]>=.98&&L[1]>=.98){bien(P,P.ma<J.duo.M(d)*.62);P.st='ba';P.u=0}}
   else{const v=P.st==='ba'?P.u<.25?0:1.5:1.3;for(const i of[0,1])L[i]=Math.max(0,L[i]-v*dt);if(P.u>(P.st==='ba'?.95:1.1)){P.st='su';P.ma=0;P.g=[0,1].map(()=>(.1+.16*P.al()*(1+d))/P.w*P.w0)}}P.K=Math.min(L[0],L[1])}};

 /* REF mancuernas: reflejos. Alza el brazo que se prende; si sale el alto, quieto */
 J.ref={ini(P){Object.assign(P,{q:null,u:0,ga:.7,la:-9,s:0})},V:(P,d)=>(1.05-.42*d)*P.w,
  baja(P,s,d){const q=P.q;if(!q||q.r)return;if(s===2)s=q.s;P.s=s;if(q.no){q.r=-1;mal(P,'alto')}else if(s!==q.s){q.r=-1;mal(P,'brazo')}else{q.r=1;P.la=P.t;bien(P,P.u<.42)}P.ga=.32;P.u=0},
  paso(P,dt,d){P.u+=dt;if(P.q&&!P.q.r){if(P.u>J.ref.V(P,d)*(P.q.no?.85:1)){if(P.q.no){P.q.r=1;P.co++}else{P.q.r=-1;mal(P,'tarde')}P.ga=.25;P.u=0}}else if(P.u>P.ga){P.q={s:P.al()<.5?0:1,no:P.t>5&&P.al()<.2,r:0};P.u=0;ev(P,'prende',{no:P.q.no,s:P.q.s})}const x=(P.t-P.la)/.55;P.K=x<1?Math.sin(x*3.1416):0}};

 /* BOX ring: cuando se abre, pega; cuando tira, esquiva */
 J.box={ini(P){Object.assign(P,{q:null,u:0,ga:.9,la:-9,z:0,go:0})},V:(P,d)=>(.95-.3*d)*P.w,
  baja(P,s,d){const q=P.q;if(!q||q.r||P.tq>0)return;if(s===2)s=1;if(q.z){if(s===0){q.r=1;P.z=1;P.la=P.t;bien(P,P.u<.45);P.ga=.5;P.u=0}else{q.r=-1;P.go=P.t;mal(P,'esquiva');P.ga=.7;P.u=0}}else if(s===1){P.la=P.t;P.z=0;q.c--;bien(P,P.u<.95);if(q.c<=0){q.r=1;P.ga=.45;P.u=0}}else{P.la=P.t;P.z=1;P.co=0}},
  paso(P,dt,d){P.u+=dt;if(P.q&&!P.q.r){const L=P.q.z?J.box.V(P,d):J.box.V(P,d)+.28*P.q.c0;if(P.u>L){if(P.q.z){P.go=P.t;mal(P,'esquiva')}else mal(P,'lento',0);P.q.r=-1;P.ga=.5;P.u=0}}else if(P.u>P.ga){const z=P.al()<.45,c=1+(P.al()*3|0);P.q={z,c,c0:c,r:0};P.u=0;ev(P,'prende',{z,v:J.box.V(P,d)})}const x=(P.t-P.la)/.42;P.K=x<1?Math.sin(x*3.1416):0}};

 /* SAC saco: va y vuelve; se le pega cuando llega al aro */
 J.sac={ini(P){Object.assign(P,{t0:-.2,tc:1.1,am:.5,la:-9})},
  baja(P,s,d){const e=P.t-P.tc;if(P.t-P.la<.2)return;if(Math.abs(e)<.2*P.w){const p=Math.abs(e)<.095*P.w;P.am=p?.75+.25*P.al():.45+.25*P.al();P.t0=P.t;P.tc=P.t+(.62+.75*P.am*(.7+.5*P.al()))*(1-.22*d);P.la=P.t;bien(P,p)}else if(e<-.2&&P.t-P.t0>.25){P.la=P.t;P.tc+=.0;mal(P,'antes');P.t0=P.t;P.tc=P.t+1;P.am=.35}},
  x(P){return Math.sin(3.14159*c01((P.t-P.t0)/(P.tc-P.t0),0,1.2))*P.am},
  paso(P,dt,d){if(P.t>P.tc+.2*P.w){mal(P,'tarde');P.t0=P.t;P.tc=P.t+1;P.am=.4}const x=(P.t-P.la)/.4;P.K=x<1?Math.sin(x*3.1416):0}};

 /* SEM soga: duro cuando griten duro, quieto cuando griten suave */
 J.sem={ini(P){Object.assign(P,{du:1,u:0,L:2.2,lado:-1,tq:0,im:0,m:0,li:1})},
  baja(P,s,d){if(P.tq>0)return;if(!P.du){if(P.u>.4*P.w){mal(P,'suave');P.tq=1;P.li=0}return}if(s===2)s=P.lado===0?1:0;if(s===P.lado)return;P.lado=s;P.im=Math.min(1,P.im+.3);P.gr=0;if(++P.m%2===0)bien(P,P.im>.75)},
  paso(P,dt,d){P.u+=dt;if(P.tq>0)P.tq-=dt;P.im=Math.max(0,P.im-(P.du?1.15:2.5)*dt);if(P.u>P.L){P.du^=1;P.u=0;P.lado=-1;P.L=P.du?1.4+1.9*P.al():.9+.8*P.al();ev(P,P.du?'duro':'suave')}P.K=P.im}};

 /* VEL trotadora y bici: paso parejo, con la aguja en lo verde, que se mueve */
 J.vel={ini(P){Object.assign(P,{s:.2,c:.45,c1:.45,lado:-1,u:0,pu:0,fu:0,cb:7})},W:(P,d)=>(.15-.05*d)*P.w,
  baja(P,s,d){if(s===2)s=P.lado===0?1:0;if(s===P.lado){P.s=Math.max(0,P.s-.03);return}P.lado=s;P.s=Math.min(1.05,P.s+.095)},
  paso(P,dt,d){P.s=Math.max(0,P.s-(.1+.3*P.s)*dt);if(P.t>P.cb){P.cb=P.t+5+3*P.al();let c;do c=.32+.5*P.al();while(Math.abs(c-P.c1)<.13);ev(P,'cambia',{m:c>P.c1});P.c1=c}P.c+=c01(P.c1-P.c,-.22*dt,.22*dt);const e=Math.abs(P.s-P.c),w=J.vel.W(P,d);if(e<w){P.u+=dt;P.fu=0;P.pu=Math.max(P.pu,e/w);if(P.u>1.4){bien(P,P.pu<.75);P.u=0;P.pu=0}}else{P.fu+=dt;if(P.fu>1.3&&P.t>4){P.fu=-.6;P.u=0;mal(P,P.s<P.c?'lento':'rapido')}}P.K=P.s}};

 /* REM remo: halar, soltar al pecho, volver y halar otra vez apenas llegue adelante */
 J.rem={ini(P){Object.assign(P,{st:'vu',u:0,s:0,m:0,ca:9,h:0})},
  baja(P){if(P.st!=='vu')return;if(P.K>.14){P.s*=.6;mal(P,'antes');P.u=-.4;return}P.st='ha';P.ca=P.u;P.u=0},
  sube(P){if(P.st!=='ha')return;P.st='vu';P.u=0;const w=P.w,k=P.kr;if(k>=1-.17*w&&k<=1+.19*w){P.s=Math.min(1.6,P.s+.6);bien(P,k>1-.09*w&&k<1+.1*w&&P.ca<.34);ev(P,'agua')}else{P.s*=.6;mal(P,k<1?'remo':'tarde')}},
  paso(P,dt,d){P.s=Math.max(0,P.s-(.18+.3*P.s)*dt);P.m+=P.s*dt;if(P.st==='ha'){P.kr=(P.K<.99&&P.kr<1?P.K:P.kr)+dt/(.8-.2*d);P.K=Math.min(1,P.kr);if(P.kr>1.45){P.st='vu';P.u=0;P.s*=.5;mal(P,'tarde')}}else if(P.K>0){P.kr=0;P.K=Math.max(0,P.K-dt/(.95-.2*d))}else{P.kr=0;P.u+=dt}}};

 /* PEC maquina de pecho: cerrar y contar en la mente; solo se oye el primer golpe */
 J.pec={ini(P){Object.assign(P,{st:'li',nc:2,u:0,s:.85,e:0,bi:0,dur:0})},V:(P,d)=>(.3-.1*d)*P.w,
  baja(P,s,d){if(P.st!=='li'||P.K>.1)return;P.st='ap';P.u=0;P.so=0;P.s=.88-.16*d*P.al()},
  sube(P,s,d){if(P.st!=='ap')return;const v=J.pec.V(P,d);P.dur=P.u;P.e=P.u-P.nc*P.s;P.st='su';P.u=0;P.bi=Math.abs(P.e)<v;P.bi?bien(P,Math.abs(P.e)<v*.45):mal(P,P.e<0?'conto':'contl')},
  paso(P,dt,d){P.u+=dt;if(P.st==='ap'){P.K=Math.min(1,P.K+dt/.35);if(!P.so&&P.u>=P.s){P.so=1;ev(P,'cuenta')}if(P.u>P.nc*P.s+1.1)J.pec.sube(P,2,d)}else{P.K=Math.max(0,P.K-dt/.5);if(P.st==='su'&&P.u>1){P.st='li';P.u=0;P.nc=2+(P.al()*(d>.25?3:2)|0)}}}};

 /* ---- EL JEFE. JPE pasamanos: el pendulo cambia de compas, hay cruce (dos veces la misma mano) y el jefe te sacude la barra ---- */
 J.jpe={per:(d,P)=>P.pr*(P.am>0?.8:1),SC:[[4.5,'compas',.8],[8.5,'cruce'],[13.5,'amenaza'],[16.5,'compas',1.14],[19,'cruce'],[24,'amenaza']],
  ini(P){Object.assign(P,{f:0,lado:1,tq:0,av:9,vu:0,pr:1.42,pb:1.42,cz:0,ce:0,am:0,si:0,avi:0})},
  err(P,d){let x=(P.f-.25)%1;if(x>.5)x-=1;if(x<-.5)x+=1;return x*J.jpe.per(d,P)},
  mano(P){if(P.cz>0){P.cz--;P.ce^=1;if(!P.ce)P.lado^=1;if(!P.cz){P.ce=0;ev(P,'suelto')}}else P.lado^=1},
  baja(P,s,d){if(P.tq>0||P.av<.28||s===2)return;const e=Math.abs(J.jpe.err(P,d)),w=P.w;if(s===P.lado&&e<.19*w){const p=e<.085*w;bien(P,p,p?2:1);J.jpe.mano(P);P.av=0;P.vu=0;if(P.am>0){P.am=0;P.ag=Math.min(1,P.ag+.08);ev(P,'firme')}}else{const a=P.am>0;mal(P,s===P.lado?'balanceo':'mano',0);P.tq=.95;if(a){P.am=0;pierde(P,.16);ev(P,'presion')}}},
  paso(P,dt,d){const q=J.jpe.SC[P.si],p=J.jpe.per(d,P);if(q&&P.t>q[0]-1.3&&!P.avi){P.avi=1;ev(P,'avisa',{q:q[1],m:q[2]})}if(q&&P.t>q[0]){P.si++;P.avi=0;if(q[1]==='compas')P.pr=P.pb*q[2];else if(q[1]==='cruce'){P.cz=6;P.ce=0}else{P.am=2.6;P.f+=.12;ev(P,'sacude')}}
   if(P.am>0){P.am-=dt;if(P.am<=0)P.am=0}P.f+=dt/p;P.av+=dt;if(P.tq>0)P.tq-=dt;P.vu+=dt/p;if(P.vu>2.4&&P.can<=0){P.vu=1;mal(P,'quieto',0)}if(P.can>0)P.vu=0;P.K=Math.sin(P.f*PI2)}};

 /* JEX muscle ups: el cansancio pide mas empuje y achica lo verde, se va la luz, y al final una mas que vale doble */
 J.jex={per:d=>J.exp.per(d),err:(P,d)=>J.exp.err(P,d),AP:[8.5,21],
  ini(P){J.exp.ini(P);Object.assign(P,{fat:0,os:0,ia:0,avi:0,w1:P.w,ult:0,uf:0,ho:0})},
  cansa(P,v){P.fat=c01(P.fat+v*(1.15-.45*P.mu));P.w=P.w1*(1-.28*P.fat)},
  baja(P,s,d){if(P.uf)return;const n=P.n;if(P.ult&&P.st==='emp'&&P.em+1>=P.ne){P.em=P.ne;P.st='arr';P.u=0;ev(P,'toque');bien(P,1,2,'¡Una más!');P.uf=.01;P.ok=1;return}J.exp.baja(P,s,d);if(P.n>n)J.jex.cansa(P,.2)},
  sube(P,s,d){const a=P.st;J.exp.sube(P,s,d);if(a==='bal'&&P.st==='emp')P.ne+=Math.round(2.6*P.fat)+(P.ult?1:0)},
  paso(P,dt,d){const m=P.mal;if(P.una&&!P.ult){P.ult=1;P.fat*=.5;P.w=P.w1*(1-.28*P.fat);P.os=0;if(P.st!=='bal'){P.st='bal';P.f=.45;P.c=0;P.h=0;P.u=0}}
   const q=J.jex.AP[P.ia];if(q&&!P.ult){if(P.t>q-1.4&&!P.avi){P.avi=1;ev(P,'avisa',{q:'apagon'})}if(P.t>q){P.ia++;P.avi=0;P.os=3.6;ev(P,'apagon')}}if(P.os>0)P.os-=dt;
   P.fat=Math.max(0,P.fat-(.035+.03*P.mu)*dt);P.w=P.w1*(1-.28*P.fat);const f0=P.f;J.exp.paso(P,dt,d);if(P.st==='bal'&&P.os>0){const a=(f0+.25)%.5,b=(P.f+.25)%.5;if(b<a)ev(P,'tic',{a:(P.f%1)<.5?1:0})}
   if(P.mal>m)J.jex.cansa(P,.12);if(P.ult){P.una.t+=dt;if(P.uf){P.uf+=dt;if(P.ok)P.K=1;if(P.uf>1.3)P.fin=1}else if(P.mal>m||P.una.t>9)P.uf=.01}}};

 /* ---- el rival de los retos: R {r repeticiones por segundo en cada fase, var, rub cuanto te persigue, fl cuanto afloja} ---- */
 const gau=al=>Math.sqrt(-2*Math.log(1-al()))*Math.cos(PI2*al());
 function rival(P,R){return{R,n:0,dia:c01(gau(P.al),-1.7,1.7),t0:0,sig:1.4,k:0,re:-1,pres:0,f:0,va:1,per:0,fn:{},be:-9,ag:1,ev:[]}}
 function rpaso(P,V,dt){if(!P.on||P.esp>0){V.un=0;V.t0=P.t;V.sig=P.t+.9;V.k=0;return}if(P.una){const u=P.una;if(!V.un){V.un=1;V.ok=P.al()<V.R.una;V.k=0}if(V.un===1&&u.t>.7){V.k=Math.min(V.ok?1:.72,V.k+dt/1.7);if(V.ok&&V.k>=1){V.un=2;V.n+=2*V.va;V.ev.push({e:'una'})}else if(!V.ok&&V.k>=.72)V.un=3}else if(V.un===3)V.k=Math.max(0,V.k-dt*2);return}
  const R=V.R,d=(P.n-V.n)/V.va,ra=R.r[V.f]*(1+V.dia*R.var)*(1+(d>0?R.rub*Math.min(1,d/5):R.fl*Math.max(-1,d/5)))*(P.te<V.re?1.45:1);if(R.re&&!V.rs&&V.f===R.re[0]&&P.t>R.re[1]){V.rs=1;V.re=P.te+R.re[2];V.ev.push({e:'resiliencia',i:1})}if(V.pres){V.pres=0;V.sig+=1.5;V.k0=1}const u=c01((P.t-V.t0)/(V.sig-V.t0));V.k=Math.sin(u*3.1416)**.8;if(P.t>=V.sig){if(V.k0)V.k0=0;V.n+=V.va;V.ev.push({e:'rep'});V.t0=P.t;V.sig=P.t+(.8+.4*P.al())/ra}}
 return{J,D,nueva,cambia,paso,baja,sube,rival,rpaso}})();
/* los rivales: que juegan, cuanto dura cada parte y que tan duros son */
const EJ_RI={flaco:{dif:.05,fs:[['dominadas','dom',40,1]],una:1,R:{r:[.379],var:.22,rub:.25,fl:.15,una:.45}},
 yuli:{dif:.35,fs:[['sentadilla','zon',45,1]],R:{r:[.525],var:.46,rub:.8,fl:.35,una:0}},
 /* fase 1 = teclas (50-ritmo.js); aqui van la 2 y la 3 */pitbull:{dif:.7,fs:[null,['pasamanos','jpe',28,1,2],['muscleup','jex',32,3]],una:1,R:{r:[0,.69,.525],var:.2,rub:.5,fl:.35,una:.6,re:[2,17,5]}},
 mono:{dif:.45,fs:[['dominadas','dom',24,1],['muscleup','exp',28,2]],R:{r:[.65,.286],var:.26,rub:.45,fl:.15,una:0}}};
/*FIN NUCLEO EJ*/
/* ---- que juego lleva cada aparato y cuantas son una buena serie en 40 s ---- */
const EJ_K={dominadas:'dom',pasamanos:'pen',anillas:'equ',sentadilla:'zon',fondos:'sim',muscleup:'exp',abdominales:'alt',flexiones:'res',extension:'res',remo:'rem',australiana:'esp',polea:'esp',pecho:'pec',cajon:'caj',prensa:'caj',banca:'duo',pesomuerto:'duo',mancuernas:'ref',boxeo:'box',saco:'sac',soga:'sem',trote:'vel',bici:'vel'};
/* q como se llama lo que cuenta; b botones [izquierda, derecha] (solo derecha = juego de un boton); c en el computador, t en el celular; au arranca solo */
const EJ_N={
 dom:{tot:18,q:'repeticiones',b:['','Sube'],c:'Mantén espacio o clic para subir. Suelta cuando pase la barbilla.',t:'Mantén para subir. Suelta cuando pase la barbilla.'},
 pen:{tot:40,q:'agarres',au:1,b:['Izquierda','Derecha'],c:'A mano izquierda, D mano derecha: una y una, cuando el cuerpo vaya adelante.',t:'Una mano y la otra, cuando el cuerpo vaya adelante.'},
 equ:{tot:15,q:'aguantes',au:1,b:['Izquierda','Derecha'],c:'Con A y D, que las anillas no se salgan del círculo.',t:'Que las anillas no se salgan del círculo.'},
 zon:{tot:18,q:'sentadillas',b:['Izquierda','Derecha'],c:'Mantén A o D, la del lado alto, para bajar. Suelta en lo verde.',t:'Mantén el lado alto para bajar. Suelta en lo verde.'},
 sim:{tot:22,q:'fondos',au:1,b:['Corta','Honda'],c:'Mira la serie y repítela: A corta, D honda.',t:'Mira la serie y repítela.'},
 exp:{tot:9,q:'subidas',au:2,b:['','Impulso'],c:'Mantén espacio atrás, suelta adelante y empuja a toques.',t:'Mantén atrás, suelta adelante y empuja a toques.'},
 alt:{tot:36,q:'abdominales',b:['Sube','Baja'],c:'A sube, D baja. Rápido, pero sin quemarte.',t:'Sube y baja rápido, pero sin quemarte.'},
 res:{tot:12,q:'respiraciones',au:1,b:['','Aire'],c:'Mantén espacio para inflar tu aro y suelta para vaciarlo. Sigue al azul.',t:'Mantén para inflar tu aro, suelta para vaciarlo. Sigue al azul.'},
 rem:{tot:14,q:'paladas',b:['','Hala'],c:'Mantén espacio para halar, suelta al final y vuelve a halar adelante.',t:'Mantén para halar, suelta al final y vuelve a halar adelante.'},
 pec:{tot:11,q:'apretones',b:['','Cierra'],c:'Mantén espacio y cuenta en tu mente. Suelta cuando se cumpla.',t:'Mantén y cuenta en tu mente. Suelta cuando se cumpla.'},
 esp:{tot:13,q:'jalones',b:['','Jala'],c:'Mantén espacio para jalar. Suelta apenas griten ¡ya!',t:'Mantén para jalar. Suelta apenas griten ¡ya!'},
 caj:{tot:14,q:'repeticiones',b:['','Carga'],c:'Mantén espacio para cargar y suelta en la marca.',t:'Mantén para cargar y suelta en la marca.'},
 duo:{tot:9,q:'alzadas',b:['Izquierdo','Derecho'],c:'A y D a toques: empuja el lado que va más bajo.',t:'A toques: empuja el lado que va más bajo.'},
 ref:{tot:34,q:'alzadas',au:1,b:['Izquierdo','Derecho'],c:'A o D: alza el brazo que se prenda. En rojo, quieto.',t:'Alza el brazo que se prenda. En rojo, quieto.'},
 box:{tot:46,q:'golpes y esquivadas',au:1,b:['Esquiva','Pega'],c:'Si abre la guardia, D pega. Si tira, A esquiva.',t:'Si abre la guardia, pega. Si tira, esquiva.'},
 sac:{tot:28,q:'golpes',au:1,b:['','Pega'],c:'Espacio o clic cuando el saco vuelva al aro.',t:'Pega cuando el saco vuelva al aro.'},
 sem:{tot:55,q:'olas',au:1,b:['Izquierda','Derecha'],c:'¡Duro!: A y D bien rápido. ¡Suave!: no toques nada.',t:'¡Duro!: alterna rápido. ¡Suave!: no toques nada.'},
 vel:{tot:18,q:'tramos',au:1,b:['Izquierda','Derecha'],c:'A y D, un pie y el otro. Deja la aguja en lo verde.',t:'Un pie y el otro. Deja la aguja en lo verde.'}};
EJ_N.jpe=Object.assign({},EJ_N.pen,{c:'A y D, una mano y la otra, adelante. En el cruce, dos veces la misma.',t:'Una mano y la otra, adelante. En el cruce, dos veces la misma.'});EJ_N.jex=Object.assign({},EJ_N.exp,{c:'Mantén espacio atrás, suelta adelante y empuja. Descansa si te cansas.',t:'Mantén atrás, suelta adelante y empuja. Descansa si te cansas.'});
/* la tarjeta de dos segundos antes de cada fase del jefe */
const EJ_FA=[null,['Fase 2 de 3: pasamanos','Una mano y la otra, cuando el cuerpo vaya adelante.','Ojo: cambia el compás, hay cruce y Pitbull sacude la barra.'],['Fase 3 de 3: muscle ups','Mantén atrás, suelta adelante y empuja a toques. Cada uno vale tres.','Ojo: el cansancio, el apagón y una más que vale doble.']];
/* lo que fallo: [letrero, consejo] */
const EJ_F={corta:['Muy corta','Llega hasta el final antes de soltar.'],aire:['Sin aire','Descansa un momentico antes de la siguiente.'],resp:['Perdiste el aire','Infla y vacía despacio, pegado al círculo azul.'],balanceo:['A destiempo','Espera a que el cuerpo vaya adelante y ahí cambia de mano.'],mano:['Esa mano no','Una mano y luego la otra, sin repetir.'],quieto:['¡Muévete!','No te quedes esperando, que el cuerpo se enfría.'],circulo:['Se te abrieron','Toques cortos a cada lado, sin quedarte pegado.'],hondo:['Muy abajo','Suelta apenas entres a lo verde.'],barra:['Se ladeó la barra','Mantén siempre el lado que esté más alto.'],serie:['No era esa','Repite la serie en voz baja mientras la ves.'],carga:['Faltó impulso','Aprieta desde bien atrás.'],explota:['A destiempo','Suelta justo cuando el cuerpo vaya adelante.'],pasado:['Te pasaste','No esperes otra vuelta: suelta adelante.'],empuje:['Faltó empuje','Después de soltar, toca seguido hasta quedar arriba.'],quemada:['¡Calambre!','Baja el paso cuando la quemada llegue a lo rojo.'],antes:['Te adelantaste','Aguanta un poquito más: vas muy rápido.'],tarde:['Tarde','Estate listo un poquito antes.'],poco:['Te quedaste corto','Carga hasta la marca verde.'],mucho:['Te pasaste','Suelta apenas toque la marca verde.'],chueca:['Se ladeó la barra','Mira el lado bajo y empuja ese.'],alto:['Era quieto','Cuando salga rojo, no toques.'],brazo:['El otro brazo','Mira de qué lado se prende.'],esquiva:['¡Te tocó!','Si se pone azul, esquiva de una.'],lento:['Más rápido','Sube el paso.'],rapido:['Muy rápido','Baja el paso.'],suave:['Era suave','Quieto apenas griten suave.'],remo:['Palada floja','Suelta cuando las manos lleguen al pecho.'],conto:['Contaste rápido','Cuenta más despacio: un bollo, dos bollos, tres bollos.'],contl:['Contaste lento','Sigue el golpecito del primer segundo y no lo sueltes.']};
const EJ={on:0,P:null,T:0,M:null,D:null,f:0,ap:{},ms:0,tb:0};
const EJU=(()=>{const s=document.createElement('style');s.textContent=`#ej{position:absolute;inset:0;z-index:3;font:700 17px/1.2 Barlow,sans-serif;color:var(--ink);touch-action:none;user-select:none;-webkit-user-select:none}#ej[hidden],#ej [hidden]{display:none!important}
#ej .m{position:absolute;left:50%;top:max(10px,var(--st));transform:translateX(-50%);display:grid;grid-template-columns:auto auto auto;gap:18px;align-items:center;background:var(--crema);border-radius:12px;box-shadow:0 0 0 3px var(--ink);padding:6px 16px 7px}#ej .m div{display:grid;gap:2px}#ej .m div:last-child{text-align:right}#ej .m b{font:400 32px/1 var(--num);color:var(--rojo);font-variant-numeric:tabular-nums}#ej .m div:last-child b{color:var(--ink)}#ej .m span{white-space:nowrap;font-size:16px}#ej .m .c{text-align:center;min-width:84px}#ej .m .c b{color:var(--ink);font-size:24px}#ej .m .c b.ap{color:var(--rojo)}
#ej .p{position:absolute;left:50%;bottom:max(14px,var(--sb));transform:translateX(-50%);width:min(600px,92%);background:var(--crema);border-radius:14px;box-shadow:0 0 0 3px var(--ink);padding:9px 16px 12px}#ej .p h3{margin:0;font:400 25px/1.1 var(--letra);color:var(--rojo);min-height:28px}#ej .p p{margin:2px 0 7px;font-weight:500}#ej canvas{display:block;width:100%;height:104px}
#ej .m .jf{grid-column:1/-1;min-width:330px;display:grid;grid-template-columns:auto 1fr auto 1fr;gap:5px 8px;align-items:center;text-align:left!important}#ej .m .jf span{font-size:14px}#ej .m .jf s{display:block;height:11px;border-radius:5px;background:#1d2a3a2e;overflow:hidden}#ej .m .jf s i{display:block;height:100%;background:#2f9a5a;transform-origin:0 0}#ej .m .jf s.be i{background:var(--sol)}#ej .m .jf s.po i{background:var(--rojo)}#ej .m .jf u{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr);gap:5px;text-decoration:none}#ej .m .jf u i{height:11px;border-radius:4px;box-shadow:0 0 0 2px var(--ink);background:linear-gradient(90deg,var(--rojo) calc(var(--v,1)*100%),var(--ink) 0)}
#ej .ta{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(520px,88%);background:var(--crema);border-radius:14px;box-shadow:0 0 0 4px var(--ink),0 0 0 8px var(--sol);padding:15px 24px 17px;text-align:center}#ej .ta h3{margin:0 0 5px;font:400 28px/1.1 var(--letra);color:var(--rojo)}#ej .ta p{margin:4px 0;font-weight:500;font-size:18px}#ej .ta p+p{font-weight:700}
#ej .j{position:absolute;left:0;right:0;bottom:calc(100% + 12px);text-align:center;font:400 38px/1 var(--letra);color:var(--sol);-webkit-text-stroke:8px var(--ink);paint-order:stroke fill;pointer-events:none;opacity:0}#ej .j.v{opacity:1;animation:ejj .22s}#ej .j.no{color:#ff9a8a}@keyframes ejj{0%{transform:scale(.7)}60%{transform:scale(1.12)}100%{transform:none}}@media(prefers-reduced-motion:reduce){#ej .j.v{animation:none}}
#ej .b{position:absolute;bottom:max(14px,var(--sb));width:124px;height:124px;border-radius:50%;background:var(--rio);color:#fff;box-shadow:0 0 0 4px var(--ink);font:700 18px/1.1 Barlow,sans-serif;padding:0 6px}#ej .b.i{left:max(14px,var(--sl))}#ej .b.d{right:max(14px,var(--sr));background:var(--rojo)}#ej .b.ya{box-shadow:0 0 0 4px var(--ink),0 0 0 10px var(--sol)}#ej .b.on{transform:scale(.93);filter:brightness(1.25)}
#esc:not(.tac) #ej .b,#esc.ejer #bts,#esc.ejer #msg,#esc.ejer #gim,#rt.ej>canvas,#rt.ej>.b,#rt.ej>.m{display:none!important}#esc.tac #ej .p{width:calc(100% - 310px);max-width:540px;padding:5px 13px 8px;bottom:max(8px,var(--sb))}#esc.tac #ej .p h3{font-size:20px;min-height:22px}#esc.tac #ej .p p{font-size:15px;margin:1px 0 4px}#esc.tac #ej canvas{height:76px}#esc.tac #ej .m{padding:4px 12px;gap:13px}#esc.tac #ej .m b{font-size:25px}#esc.tac #ej.je .m{left:max(10px,var(--sl));transform:none;gap:6px 11px}#esc.tac #ej.je .m b{font-size:21px}#esc.tac #ej .m .jf{min-width:228px;gap:4px 6px}#esc.tac #ej .m .jf span{font-size:13px}#esc.tac #ej .m .c b{font-size:20px}#esc.tac #ej .m span{font-size:14px}#esc.tac #ej .j{font-size:29px;bottom:calc(100% + 7px)}
#rt.ej .g{left:12px;right:12px;top:24%}.tac #rt.ej .g{left:12px;top:22%}#rt.ej .c .ejb{display:flex;gap:12px;justify-content:center;margin-top:12px}#rt.ej .c button{pointer-events:auto;min-height:64px;min-width:150px;padding:0 20px;border-radius:10px;background:#fff;box-shadow:0 0 0 3px var(--ink);font-size:18px}#rt.ej .c button:first-child{background:var(--rojo);color:#fff}#rt.ej .c button:disabled{opacity:.55}#rt.ej.listo{z-index:4}`;document.head.append(s);
 const e=document.createElement('div');e.id='ej';e.hidden=true;e.innerHTML='<div class="m"><div><span></span><b></b></div><div class="c"><b></b><span></span></div><div><span></span><b></b></div><div class="jf" hidden><span>Aguante</span><s><i></i></s><span></span><s class="be"><i></i></s><u role="img" aria-label="Vida del jefe, una barra por fase"><i></i><i></i><i></i></u></div></div><div class="ta" role="status" hidden><h3></h3><p></p><p></p></div><div class="p"><div class="j" role="status"></div><h3></h3><p></p><canvas></canvas></div><button class="b i" type="button"></button><button class="b d" type="button"></button>';$('esc').append(e);
 const q=x=>e.querySelector(x),[A_,C_,B_]=q('.m').children,cv=q('canvas');return{e,jf:q('.jf'),ja:q('.jf s i'),jb:q('.jf .be i'),jn:q('.jf').children[2],jv:[...e.querySelectorAll('.jf u i')],ta:q('.ta'),m:q('.m'),An:A_.children[0],Ab:A_.children[1],Cb:C_.children[0],Cn:C_.children[1],Bn:B_.children[0],Bb:B_.children[1],p:q('.p'),j:q('.j'),h:q('.p h3'),t:q('.p p'),cv,g:cv.getContext('2d'),b:[q('.b.i'),q('.b.d')],u:{}}})();
/* escribe solo si cambio, para no tocar la pagina en cada cuadro */
const ej_tx=(k,e,t)=>{if(EJU.u[k]!==t){EJU.u[k]=t;e.textContent=t}};
const ej_juicio=(t,no,d=.7)=>{const j=EJU.j;j.textContent=t;j.className='j';void j.offsetWidth;j.className='j v'+(no?' no':'');EJ.jt=EJ.T+d};
/* ---- entrar ---- */
function ej_entra(M,D){for(const i of GIU.p.querySelectorAll('i'))i.remove();RIT.pide=null;RIT.D=D;const Q=D&&EJ_RI[D.id],f0=Q&&D.jf?D.solo:0,j=Q?Q.fs[f0][1]:EJ_K[M.k]||'res',te=G.rt=G.rt||{},ve=te.ej=te.ej||{},n0=ve[M.k]||0;let mu=gi_mu(),w=CTRL.pc?1:1.15,bat=0;
 if(!D){ve[M.k]=Math.min(9,n0+1);mu=Math.min(1,mu+.3*(G.aguante||0));try{if(LG.bat){LG.bat=0;bat=1;mu=Math.min(1,mu+.3)}if(LG.caf>reloj)w+=.15}catch(e){}}
 const P=EJN.nueva(Q?{j,T:Q.fs[f0][2],dif:Q.dif,mu,w,una:D.jf?f0>1:Q.una,cada:6}:{j,T:!M.afuera||j==='alt'?40:0,dif:Math.max(0,[.04,.35,.68][rt_niv()]-(n0<2?.2:0)),mu,w});if(bat)P.bat=1;if(Q)P.V=EJN.rival(P,Q.R);if(D&&D.jf)ej_carga(P,Q,f0);
 Object.assign(RIT,{P,Z:rt_Z(),tr:[{t0:0,t1:1e9,b:.8}],t:0,gt:0,prio:0,apu:0,nosal:0,tf:1e9,est:D?D.R.est:'champeta'});Object.assign(EJ,{on:1,P,M,D,T:0,f:f0,pi:0,cam:0,t0:D?D.intro:0,ap:{},ad:0,cu:0,tb:0,ms:0,mi:0,jt:0,bt:0,ag:0,voz:3,z:0});EJU.u={};
 GIM.tot=D?18:EJ_N[j].tot;GIM.n=0;GIM.L=[];GIM.rep=null;GIU.e.hidden=true;const U=RTU;U.kk='';U.e.hidden=false;U.e.classList.remove('listo','n4','du');U.e.classList.add('ej');U.c.hidden=true;U.G.classList.remove('v');$('esc').classList.add('ejer');EJU.e.hidden=false;EJU.p.hidden=EJU.m.hidden=!!D;for(const b of EJU.b){b.classList.remove('on','ya');b.hidden=true}EJU.j.className='j';EJU.ta.hidden=true;EJU.jf.hidden=!(D&&D.jf);EJU.e.classList.toggle('je',!!(D&&D.jf));CTRL.activo=false;CTRL.suelta();if(!D)ej_abre()}
/* prende la tarjeta con las instrucciones del juego que toca */
function ej_abre(){const N=EJ_N[EJ.P.j],U=EJU;U.p.hidden=U.m.hidden=false;U.t.textContent=CTRL.pc?N.c:N.t;U.b.forEach((b,i)=>{b.hidden=!N.b[i];b.textContent=N.b[i];b.setAttribute('aria-label',N.b[i])});EJ.t0=EJ.T;U.u={};ej_nombres(EJ.D)}
function ej_nombres(D){const U=EJU;ej_tx('An',U.An,D?G.s==='m'?'Juana':'Juan':PC_N[EJ.M.k]?PC_N[EJ.M.k][0]:GI_J[EJ.M.k][0]);if(D)ej_tx('Bn',U.Bn,D.R.n.replace(/^El |^La /,''));else{const r=EJ.M.afuera&&pc_rec(EJ.M.k);ej_tx('Bn',U.Bn,EJ.M.afuera?'Tu récord':'Buena serie');ej_tx('Bb',U.Bb,EJ.M.afuera?r||'0':GIM.tot)}}
/* ---- el jefe: la fase 1 es de teclas (50-ritmo.js); al terminarla, 68-pitbull.js marca D.pasa y aqui siguen la 2 y la 3 con el mismo marcador, aguante, bestia y puntos ---- */
function ej_carga(P,Q,f){P.jf=1;P.ag=1;P.be=0;P.bte=-9;P.can=0;P.va=Q.fs[f][3];P.V.f=f;P.V.va=Q.fs[f][4]||P.va;P.V.rs=0;P.t0=0;P.b=.6;P.calT=0}
function ej_jefe(D){const A_=RIT.P,VA=A_.V,t=RIT.t,sol=RTN.bestia(A_,t)?A_.bt-t:0,Z=[RIT.Z,D.Z],apu=RIT.apu;D.pasa=0;D.fn=[[A_.n,VA.n]];D.tecla=ej_tecla(A_);rt_calla();if(rt_ha)for(const h of rt_ha)h.visible=false;for(let c=0;c<4;c++)RIT.ap[c]=0;for(const b of RTU.B)b.classList.remove('on');RIT.on=0;A_.fin=1;$('esc').classList.remove('ritmo');const s=D.solo,q=D.intro;D.solo=1;ej_entra(D.pu[1][0],D);D.solo=s;D.intro=q;const P=EJ.P;Object.assign(P,{n:A_.n,per:A_.per,bien:A_.bien,mal:A_.mal,mx:A_.mx,co:A_.co,pts:A_.pts,ag:Math.max(.5,A_.ag),be:A_.be,bte:sol});P.V.n=VA.n;P.ag0=P.ag;EJ.T=RIT.t=t;EJ.pi=1;RIT.apu=apu;GIM.M=EJ.M;D.k='pasamanos';ej_camina(D)}
/* la tecla que mas se fue, para el consejo */
const ej_tecla=P=>{const C=[0,0,0,0];for(const n of P.notas)if(!n.tr&&!n.cal&&(n.r<0||n.corta))C[n.c]++;const c=C.indexOf(Math.max(...C));return C[c]?CTRL.pc?`la ${'ASDF'[c]}`:`el botón ${['Sube','Aguanta','Baja','Explota'][c]}`:''};
/* van caminando al otro aparato mientras se lee la tarjeta */
function ej_camina(D){const U=EJU,F=EJ_FA[EJ.f],m=D.riv;EJ.cam=EJ.T;EJ.p0=[J.x,J.z,m.position.x,m.position.z];U.p.hidden=true;U.m.hidden=false;for(const b of U.b){b.hidden=true;b.classList.remove('on','ya')}EJ.ap={};U.ta.hidden=false;const[a,b,c]=U.ta.children;a.textContent=F[0];b.textContent=F[1];c.textContent=F[2];U.u={};ej_nombres(D);pc_cierra(0);pb_mano(m,0);yo.cuerpo.rotation.set(0,0,0);bip(520);if(EJ.f===1)pb_frase('pit1',1);else pb_dice('¡Ahora sí, lo bueno!');EJ.ms=EJ.mi=0;RIT.est=EJ.f===1?'rap2':'rap3'}
{const f=rt_entra;rt_entra=function(M){const D=RIT.pide;if(D&&(D.jf?!(D.solo>0):!EJ_RI[D.id])||M.k==='zumba')return f(M);ej_entra(M,D)}}
/* ---- que decir y que boton prender en cada momento: 0, 1, 2 el unico, 3 los dos, 9 ninguno ---- */
const ej_dos=P=>!!EJ_N[P.j].b[0];
const EJ_DI={
 dom:(P,d)=>P.una?P.una.h?['¡Vamos, vamos!',2]:P.a>.75?['¡Una más! Mantén',2]:['Respira… viene la última',9]:P.tq>0?['Coge aire',9]:P.h?P.K>=.9?['¡Suelta!',9]:['Sube…',2]:P.K>0?['Baja',9]:P.a>=EJN.J.dom.zv(d)?['¡Sube!',2]:['Respira…',9],
 pen:(P,d)=>P.tq>0?['Agárrate y acomódate',9]:[Math.abs(EJN.J.pen.err(P,d))<.2*P.w?'¡Ahora!':P.lado?'Sigue la derecha':'Sigue la izquierda',P.lado],
 equ:P=>P.tq>0?['Otra vez arriba',9]:P.x>.25?['Jala a la izquierda',0]:P.x<-.25?['Jala a la derecha',1]:['Ahí, quietico',9],
 zon:P=>P.sl?['Sube',9]:!P.bj?['Baja con el lado alto',P.i>0?0:1]:Math.abs(P.K-P.g)<.1?['¡Suelta!',9]:P.i>.3?['Se te va a la derecha',0]:P.i<-.3?['Se te va a la izquierda',1]:['Baja derechito',P.i>0?0:1],
 sim:P=>P.ve?['Mira…',9]:[`Te toca: ${P.i+1} de ${P.se.length}`,3],
 exp:(P,d)=>P.st==='emp'?['¡Empuja, empuja!',2]:P.st==='arr'?['¡Arriba!',9]:P.st==='cae'?['Acomódate',9]:P.h?Math.abs(EJN.J.exp.err(P,d))<.2&&P.c>.5?['¡Suelta!',9]:['Aguanta el impulso…',2]:Math.abs(((P.f-.75)%1+1)%1-.5)>.36?['¡Mantén ya!',2]:['Espera atrás',9],
 alt:P=>P.tq>0?['¡Calambre! Respira',9]:P.sa>0?['¡Segundo aire, a toda!',P.lado]:P.q>.85?['Suave, que te quemas',9]:[P.lado?'Baja':'Sube',P.lado],
 res:P=>P.R>P.r+.06?['Coge aire',2]:P.R<P.r-.06?['Bota el aire',9]:['Eso, así',P.h?2:9],
 rem:P=>P.st==='ha'?P.K>.85?['¡Suelta!',9]:['Hala…',2]:P.K>.12?['Vuelve suave…',9]:['¡Hala!',2],
 pec:P=>P.st==='li'?[`Cierra y cuenta ${P.nc}`,2]:P.st==='ap'?['Cuenta en tu mente…',2]:['Abre',9],
 esp:P=>P.st==='ya'?['¡YA! Suelta',9]:P.st==='ja'?[P.fd&&P.t-P.fd<.45?'Todavía…':'Aguanta…',2]:P.st==='li'?['¡Jala!',2]:['Suelta',9],
 caj:P=>P.tq>0?[P.sa?'¡Eso!':'Otra vez',9]:P.h?P.p>P.c-.05?['¡Suelta!',9]:['Carga…',2]:['Mantén para cargar',2],
 duo:P=>P.st==='su'?Math.abs(P.L[0]-P.L[1])<.07?['Parejo, sigue',3]:P.L[0]<P.L[1]?['Empuja el izquierdo',0]:['Empuja el derecho',1]:P.st==='ba'?['¡Arriba! Bájala',9]:['Acomódala',9],
 ref:P=>!P.q||P.q.r?['Atento…',9]:P.q.no?['¡Quieto!',9]:[P.q.s?'¡Derecho!':'¡Izquierdo!',P.q.s],
 box:P=>!P.q||P.q.r?['Guardia arriba…',9]:P.q.z?['¡Esquiva!',0]:[P.q.c>1?`¡Pega! Van ${P.q.c}`:'¡Pega!',1],
 sac:P=>P.tc-P.t<.12?['¡Pega!',2]:['Espéralo…',9],
 sem:P=>P.tq>0?['Suelta la soga',9]:P.du?['¡DURO, DURO!',P.lado?0:1]:['¡Suave! Quieto',9],
 vel:(P,d)=>Math.abs(P.s-P.c)<EJN.J.vel.W(P,d)?['Ese es el paso',P.lado?0:1]:P.s<P.c?['Más rápido',P.lado?0:1]:['Afloja',9]};
EJ_DI.jpe=(P,d)=>P.can>0?['Coge aire',9]:P.tq>0?['Agárrate y acomódate',9]:P.am>0?['¡Te sacude! Aguanta',P.lado]:P.cz>0?[(P.ce?'¡Otra vez ':'¡Cruce! Dos veces ')+(P.lado?'derecha':'izquierda'),P.lado]:[P.lado?'Sigue la derecha':'Sigue la izquierda',P.lado];
EJ_DI.jex=(P,d)=>P.can>0?['Coge aire',9]:P.uf?[P.ok?'¡Esa fue!':'Hasta ahí',9]:P.ult&&P.st==='bal'&&!P.h?['¡Una más! Vale doble',2]:P.st==='bal'&&!P.h&&P.fat>.7?['Estás cansado: cuelga una vuelta',9]:EJ_DI.exp(P,d);
/* ---- dibujos: cada juego el suyo ---- */
const EJ_I='#1d2a3a',EJ_CR='#d9cba6',EJ_VE='#2f9a5a',EJ_AM='#ffc928',EJ_RO='#d8342b',EJ_AZ='#2aa7e0',EJ_CL='#9fd8b0',EJ_SH="400 ZZpx 'Shrikhand','Bowlby One',serif";
function ej_letra(g,s,x,y,z,c=EJ_I,al='center',f='700 ZZpx Barlow,sans-serif'){g.font=f.replace('ZZ',z);g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)}
function ej_barra(g,x,y,w,h,L,v,c){g.fillStyle=EJ_CR;g.fillRect(x,y,w,h);for(const[a,b,k]of L){g.fillStyle=k;const p=cl(a,0,1),q=cl(b,0,1);g.fillRect(x+w*p,y,w*(q-p),h)}if(c){g.fillStyle=c;g.fillRect(x,y+h*.26,w*cl(v,0,1),h*.48)}g.lineWidth=3;g.strokeStyle=EJ_I;g.strokeRect(x,y,w,h)}
function ej_aguja(g,x,y,h){g.fillStyle=EJ_I;g.fillRect(x-2.5,y-6,5,h+8);g.beginPath();g.moveTo(x,y+h-3);g.lineTo(x-10,y+h+13);g.lineTo(x+10,y+h+13);g.closePath();g.fill()}
function ej_bola(g,x,y,r,c,l=3,b=EJ_I){g.beginPath();g.arc(x,y,Math.max(0,r),0,7);if(c){g.fillStyle=c;g.fill()}if(l){g.lineWidth=l;g.strokeStyle=b;g.stroke()}}
/* la barra con discos, ladeada: i de -1 a 1, positivo = baja la derecha */
function ej_pesa(g,x,y,a,i,r){g.save();g.translate(x,y);g.rotate(i*.42);g.fillStyle=EJ_I;g.fillRect(-a,-3,a*2,6);for(const s of[-1,1]){g.fillStyle=EJ_RO;g.fillRect(s*a*.82-6,-r,12,r*2);g.lineWidth=3;g.strokeStyle=EJ_I;g.strokeRect(s*a*.82-6,-r,12,r*2)}g.restore()}
/* pendulo: el arco con lo verde adelante (a la derecha) */
function ej_pend(g,x,y,R,k,w,c){const a0=1.05,an=u=>Math.PI/2-u*a0,ar=(p,q,l,b)=>{g.lineWidth=l;g.strokeStyle=b;g.beginPath();g.arc(x,y,R,an(p),an(q));g.stroke()};g.lineCap='butt';ar(1.04,-1.04,13,EJ_I);ar(1,-1,8,EJ_CR);ar(1,1-w,8,EJ_VE);const q=an(k),X=x+Math.cos(q)*R,Y=y+Math.sin(q)*R;g.lineCap='round';g.lineWidth=5;g.strokeStyle=EJ_I;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();ej_bola(g,x,y,5,EJ_I,0);ej_bola(g,X,Y,12,c)}
const EJ_DB={
 dom(g,w,h,P,d){const z=EJN.J.dom.zv(d),y=h*.3,al=h*.36,te=EJN.J.dom.tope(P);ej_letra(g,'Aire',2,h*.12,15,EJ_I,'left');ej_barra(g,2,y,w*.74,al,[[z,1,EJ_CL],[te,1,'#8a8f94']],P.a,P.a<.2?EJ_RO:P.a>=z?EJ_VE:EJ_AM);ej_letra(g,P.una?'Guarda todo el aire':'Desde lo verde subes suelto',2,h*.87,15,EJ_I,'left');
  const x=w*.89,a=h*.24,b=h*.86-(h*.58)*P.K;g.fillStyle=EJ_I;g.fillRect(x-34,a-3,68,6);ej_bola(g,x,b,12,P.K>=.9?EJ_VE:EJ_AM);g.lineWidth=4;g.strokeStyle=EJ_I;g.beginPath();g.moveTo(x-20,a);g.lineTo(x-14,b+13);g.moveTo(x+20,a);g.lineTo(x+14,b+13);g.stroke()},
 pen(g,w,h,P,d){ej_pend(g,w/2,h*.1,h*.74,P.K,1-Math.cos(.2*P.w/EJN.J.pen.per(d)*6.283),P.tq>0?EJ_RO:EJ_AM);for(const s of[0,1]){const x=w*(s?.84:.16),o=P.lado===s;ej_bola(g,x,h*.42,h*.27,o?s?EJ_RO:'#2b8a7c':EJ_CR);ej_letra(g,CTRL.pc?s?'D':'A':s?'Der':'Izq',x,h*.43,22,o?'#fff':'#6f664f');ej_letra(g,s?'derecha':'izquierda',x,h*.87,14)}},
 equ(g,w,h,P,d){const x=w/2,y=h/2,R=h*.46,r=EJN.J.equ.R(d);ej_bola(g,x,y,R,EJ_CR);ej_bola(g,x,y,R*.62,EJ_CL,2);g.lineCap='butt';g.lineWidth=6;g.strokeStyle=EJ_VE;g.beginPath();g.arc(x,y,R-4,-1.57,-1.57+6.283*cl(P.u,0,1));g.stroke();const X=x+cl(P.x/r,-1.15,1.15)*R*.86,Y=y+Math.sin(P.t*7)*3;ej_bola(g,X-7,Y,9,null,4,EJ_I);ej_bola(g,X+7,Y,9,null,4,EJ_RO);for(const s of[-1,1]){const o=P.x*s<-.12,q=x+s*(R+42);g.beginPath();g.moveTo(q+s*18,y);g.lineTo(q-s*10,y-19);g.lineTo(q-s*10,y+19);g.closePath();g.fillStyle=o?EJ_AM:EJ_CR;g.fill();g.lineWidth=3;g.strokeStyle=EJ_I;g.stroke()}ej_letra(g,'Aguanta',w*.04,h*.5,15,EJ_I,'left');ej_letra(g,Math.round(cl(P.u,0,1)*100)+' %',w*.96,h*.5,18,EJ_I,'right')},
 zon(g,w,h,P,d){const W=EJN.J.zon.W(P,d),y=h*.12,al=h*.42,l=w*.56;ej_barra(g,2,y,l,al,[[P.g-W,P.g+W,EJ_VE]],P.K,0);ej_aguja(g,2+l*cl(P.K,0,1),y,al);ej_letra(g,'De pie',4,h*.88,14,EJ_I,'left');ej_letra(g,'Al piso',l,h*.88,14,EJ_I,'right');ej_pesa(g,w*.8,h*.48,w*.14,P.i,h*.24);if(Math.abs(P.i)>.62)ej_letra(g,'¡Ojo!',w*.8,h*.1,16,EJ_RO)},
 sim(g,w,h,P){const n=P.se.length,s=Math.min(66,w/n),x0=w/2-s*(n-1)/2;P.se.forEach((v,i)=>{const x=x0+i*s,ah=P.ve&&i===P.i-1&&P.t-P.la<.4;if(i<P.i)ej_bola(g,x,h*.42,(v?h*.33:h*.18)*(ah?1.12:1),v?EJ_RO:'#2b8a7c',ah?6:3,ah?EJ_AM:EJ_I);else ej_bola(g,x,h*.42,h*.11,!P.ve&&i===P.i?EJ_AM:EJ_CR)});ej_letra(g,'Chico: corta. Grande: honda',w/2,h*.92,15)},
 exp(g,w,h,P,d){if(P.st==='emp'||P.st==='arr'){ej_barra(g,w*.1,h*.24,w*.8,h*.42,[],P.st==='arr'?1:P.em/P.ne,EJ_RO);ej_letra(g,'¡Toca seguido!',w/2,h*.86,17);return}ej_pend(g,w*.36,h*.1,h*.74,Math.sin(P.f*6.283),1-Math.cos(.2*P.w/EJN.J.exp.per(d)*6.283),P.h?EJ_RO:EJ_AM);ej_letra(g,'Mantén',w*.12,h*.5,15);ej_letra(g,'Suelta',w*.6,h*.5,15,EJ_VE);ej_barra(g,w*.72,h*.3,w*.26,h*.34,[[.5,1,EJ_CL]],P.c,P.c>1.3?EJ_RO:EJ_AM);ej_letra(g,'Impulso',w*.85,h*.84,15)},
 alt(g,w,h,P){ej_letra(g,'Quemada',2,h*.12,15,EJ_I,'left');ej_barra(g,2,h*.28,w-4,h*.4,[[.5,.88,EJ_CL],[.88,1,'#f0a197']],P.q,P.tq>0||P.q>.88?EJ_RO:P.sa>0?EJ_AZ:EJ_AM);ej_letra(g,P.sa>0?'Segundo aire: te refrescas rápido':'En lo verde rindes más',2,h*.88,15,EJ_I,'left')},
 res(g,w,h,P,d){const x=w/2,y=h/2,r=v=>h*(.12+.36*v),L=EJN.J.res.L(P,d),b=Math.abs(P.r-P.R)<L;ej_bola(g,x,y,r(P.R),'#8fd3f2',3);ej_bola(g,x,y,r(P.r),null,9,EJ_I);ej_bola(g,x,y,r(P.r),null,5,b?EJ_VE:EJ_RO);ej_letra(g,P.f<.42+P.pa?'Infla':'Vacía',w*.14,y,20);ej_barra(g,w*.76,y-9,w*.22,18,[[1-L/.4,1,EJ_CL]],1-(P.ne?P.er/P.ne:0)/.4,EJ_AM)},
 /* canalete por el San Jorge: la canoa corre segun la palada */rem(g,w,h,P){const y=h*.66;g.fillStyle='#8fc9d9';g.fillRect(2,y,w-4,h-y-2);g.lineWidth=3;g.strokeStyle='#fff';for(let i=0;i<9;i++){const x=w-((P.m*46+i*w/8)%(w+30)),q=y+9+i%2*10;if(x>4&&x<w-30){g.beginPath();g.moveTo(x,q);g.lineTo(x+22,q);g.stroke()}}const x=w*.74,b=y+Math.sin(P.t*3)*2;g.fillStyle='#8a5a34';g.beginPath();g.moveTo(x-52,b-9);g.quadraticCurveTo(x,b+19,x+52,b-11);g.closePath();g.fill();g.strokeStyle=EJ_I;g.stroke();const k=P.K;ej_bola(g,x-6-k*7,b-31,8,EJ_AM);g.lineWidth=6;g.beginPath();g.moveTo(x-4-k*4,b-22);g.lineTo(x,b-5);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(x+4-k*8,b-22);g.lineTo(x+30-k*56,b+12);g.stroke();ej_barra(g,2,h*.14,w*.52,h*.32,[[0,.12,EJ_AM],[.85,1,EJ_VE]],P.K,0);ej_aguja(g,2+w*.52*cl(P.K,0,1),h*.14,h*.26);ej_letra(g,'Hala',2+w*.03,h*.06,14,EJ_I,'left');ej_letra(g,'Suelta',2+w*.52,h*.06,14,EJ_VE,'right')},
 /* contar en la mente: el primer golpe se ve, los demas no */pec(g,w,h,P){const n=P.nc;for(let i=0;i<n;i++){const x=w*.5+(i-(n-1)/2)*h*.72,o=P.st==='ap'&&i===0&&P.u>=P.s,f=P.st==='su'&&P.bi;ej_bola(g,x,h*.44,h*.3,f?EJ_VE:o?EJ_AM:EJ_CR,4);ej_letra(g,P.st==='ap'&&i?'?':i+1,x,h*.46,h*.32,EJ_I,'center',EJ_SH)}if(P.st==='su'){ej_letra(g,P.e<0?'Rápido':'Lento',w*(P.e<0?.1:.9),h*.45,17,P.bi?'#6f664f':EJ_RO);ej_letra(g,`Contaste ${(P.dur/P.s).toFixed(1).replace('.',',')} de ${n}`,w/2,h*.92,16)}else ej_letra(g,'El primer golpe te da el paso',w/2,h*.92,15)},
 esp(g,w,h,P){const ya=P.st==='ya',ca=P.st==='ja'&&P.fd&&P.t-P.fd<.45;g.fillStyle=ya?EJ_VE:ca?EJ_AM:P.st==='ja'?EJ_RO:EJ_CR;g.fillRect(2,2,w-4,h-4);g.lineWidth=4;g.strokeStyle=EJ_I;g.strokeRect(2,2,w-4,h-4);ej_letra(g,ya?'¡YA!':ca?'Ya casi…':P.st==='ja'?'Aguanta':'Jala',w/2,h*.47,h*.52,ya||P.st==='ja'&&!ca?'#fff':EJ_I,'center',EJ_SH);g.fillStyle=EJ_I;g.fillRect(8,h-13,(w-16)*P.K,6)},
 caj(g,w,h,P,d){const W=EJN.J.caj.W(P,d),y=h*.62,al=h*.28,l=w-4,x=2+l*P.c,b=h*(.16+.4*P.c);if(EJ.M.k==='prensa')ej_pesa(g,x,y-h*.3,24,0,h*(.1+.14*P.c));else{g.fillStyle='#a9794a';g.fillRect(x-24,y-b,48,b-2);g.strokeStyle=EJ_I;g.lineWidth=3;g.strokeRect(x-24,y-b,48,b-2);g.lineWidth=2;g.beginPath();g.moveTo(x-24,y-b);g.lineTo(x+24,y-2);g.moveTo(x+24,y-b);g.lineTo(x-24,y-2);g.stroke()}ej_barra(g,2,y,l,al,[[P.c-W,P.c+W,EJ_VE]],P.p,P.p>P.c+W?EJ_RO:EJ_AM)},
 duo(g,w,h,P,d){const x=w/2,a=w*.2,Y=v=>h*.86-h*.66*cl(v,0,1),M=EJN.J.duo.M(d),e=P.L[0]-P.L[1],ma=Math.abs(e)>M*.62;g.setLineDash([8,6]);g.lineWidth=3;g.strokeStyle=EJ_VE;g.beginPath();g.moveTo(x-a-46,Y(1));g.lineTo(x+a+46,Y(1));g.stroke();g.setLineDash([]);for(const i of[0,1]){const X=x+(i?a:-a),b=P.L[i]<=P.L[1-i];g.fillStyle=ma&&b?EJ_RO:b?EJ_AM:EJ_CR;g.fillRect(X-15,Y(P.L[i]),30,h*.92-Y(P.L[i]));g.lineWidth=3;g.strokeStyle=EJ_I;g.strokeRect(X-15,Y(P.L[i]),30,h*.92-Y(P.L[i]));ej_letra(g,CTRL.pc?i?'D':'A':i?'Der':'Izq',x+(i?1:-1)*(a+48),h*.7,20)}g.lineWidth=8;g.beginPath();g.moveTo(x-a-34,Y(P.L[0]));g.lineTo(x+a+34,Y(P.L[1]));g.stroke()},
 ref(g,w,h,P,d){const q=P.q&&!P.q.r?P.q:null,V=EJN.J.ref.V(P,d);g.lineCap='butt';for(const s of[0,1]){const x=w*(s?.72:.28),o=q&&(q.no||q.s===s);ej_bola(g,x,h*.5,h*.34,o?q.no?EJ_RO:EJ_AM:EJ_CR);if(o){g.lineWidth=7;g.strokeStyle=EJ_I;g.beginPath();g.arc(x,h*.5,h*.42,-1.57,-1.57+6.283*Math.max(0,1-P.u/V));g.stroke()}ej_letra(g,o&&q.no?'Quieto':CTRL.pc?s?'D':'A':s?'Der':'Izq',x,h*.51,o&&q.no?17:26,o?q.no?'#fff':EJ_I:'#6f664f')}},
 box(g,w,h,P,d){const q=P.q&&!P.q.r?P.q:null,V=EJN.J.box.V(P,d)+(q&&!q.z?.28*q.c0:0);[['¡Esquiva!','A',EJ_AZ],['¡Pega!','D',EJ_RO]].forEach(([t,k,c],s)=>{const o=q&&q.z===!s,x=s?w/2+5:3,l=w/2-8;g.fillStyle=o?c:EJ_CR;g.fillRect(x,3,l,h-6);g.lineWidth=o?5:3;g.strokeStyle=EJ_I;g.strokeRect(x,3,l,h-6);ej_letra(g,t,x+l/2,h*.4,h*.27,o?'#fff':'#6f664f','center',EJ_SH);if(o){g.fillStyle='#fff';g.fillRect(x+12,h*.74,(l-24)*Math.max(0,1-P.u/V),9);if(s)for(let i=0;i<q.c;i++)ej_bola(g,x+l-18-i*22,18,8,EJ_AM,2)}else if(CTRL.pc)ej_letra(g,k,x+l/2,h*.76,20,'#6f664f')})},
 sac(g,w,h,P){const x0=w*.16,y=h*.5,R=h*.3,x=x0+EJN.J.sac.x(P)*w*.78,ce=Math.abs(P.t-P.tc)<.2*P.w;g.fillStyle=EJ_CR;g.fillRect(2,y-R-6,w-4,R*2+12);g.lineWidth=3;g.strokeStyle=EJ_I;g.strokeRect(2,y-R-6,w-4,R*2+12);ej_bola(g,x0,y,R+3,ce?EJ_CL:null,6,EJ_VE);ej_bola(g,x,y,R*.86,EJ_RO);ej_bola(g,x,y,R*.4,null,3)},
 sem(g,w,h,P){g.fillStyle=P.tq>0?'#6f757a':P.du?EJ_VE:EJ_RO;g.fillRect(2,2,w-4,h-4);g.lineWidth=4;g.strokeStyle=EJ_I;g.strokeRect(2,2,w-4,h-4);for(const f of[0,1.6]){g.beginPath();for(let i=0;i<=40;i++){const x=10+(w-20)*i/40,y=h*.7+Math.sin(i*.5-P.t*13+f)*h*.2*P.im*(1-i/60);i?g.lineTo(x,y):g.moveTo(x,y)}g.lineWidth=6;g.strokeStyle=EJ_I;g.stroke()}ej_letra(g,P.du?'¡DURO!':'¡SUAVE!',w/2,h*.27,h*.36,'#fff','center',EJ_SH)},
 vel(g,w,h,P,d){const x=w/2,y=h*.94,R=h*.78,W=EJN.J.vel.W(P,d),a=v=>Math.PI*(1+cl(v,0,1)),ar=(p,q,c,l)=>{g.lineWidth=l;g.strokeStyle=c;g.beginPath();g.arc(x,y,R,a(p),a(q));g.stroke()};g.lineCap='butt';ar(0,1,EJ_I,24);ar(.005,.995,EJ_CR,18);ar(P.c-W,P.c+W,EJ_VE,18);const q=a(P.s);g.lineCap='round';g.lineWidth=7;g.strokeStyle=EJ_RO;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(q)*R*.95,y+Math.sin(q)*R*.95);g.stroke();ej_bola(g,x,y,8,EJ_I,0);ej_letra(g,'Suave',x-R-22,h*.86,15,EJ_I,'right');ej_letra(g,'A toda',x+R+22,h*.86,15,EJ_I,'left');ej_barra(g,w*.8,h*.2,w*.18,14,[],P.u/1.4,EJ_VE)}};
EJ_DB.jpe=(g,w,h,P,d)=>{ej_pend(g,w/2,h*.1,h*.74,P.K,1-Math.cos(.17*P.w/EJN.J.jpe.per(d,P)*6.283),P.tq>0||P.am>0?EJ_RO:EJ_AM);for(const s of[0,1]){const x=w*(s?.84:.16),o=P.lado===s;ej_bola(g,x,h*.42,h*.27,o?s?EJ_RO:'#2b8a7c':EJ_CR);ej_letra(g,CTRL.pc?s?'D':'A':s?'Der':'Izq',x,h*.43,22,o?'#fff':'#6f664f');ej_letra(g,o&&P.cz>0?P.ce?'otra vez':'dos veces':s?'derecha':'izquierda',x,h*.87,14,o&&P.cz>0?EJ_RO:EJ_I)}};
EJ_DB.jex=(g,w,h,P,d)=>{EJ_DB.exp(g,w,h,P,d);const y=h*.06;if(P.st==='bal'){if(P.os>0&&!RIT.me){g.fillStyle='#0b1119';g.fillRect(0,0,w*.55,h);ej_letra(g,'Se fue la luz: guíate por el golpe',w*.275,h*.38,CTRL.pc?17:14,'#fff');ej_letra(g,'Agudo adelante, grave atrás',w*.275,h*.62,15,'#ffc928')}}g.fillStyle=EJ_CR;g.fillRect(w*.72,y,w*.26,10);g.fillStyle=P.fat>.7?EJ_RO:'#e58a2c';g.fillRect(w*.72,y,w*.26*P.fat,10);g.lineWidth=2;g.strokeStyle=EJ_I;g.strokeRect(w*.72,y,w*.26,10);ej_letra(g,'Cansancio',w*.71,y+6,14,EJ_I,'right')};
function ej_dibuja(){const c=EJU.cv,g=EJU.g,w=c.clientWidth,h=c.clientHeight,dp=Math.min(2,window.devicePixelRatio||1),P=EJ.P;if(!w)return;if(c.width!==(w*dp|0)||c.height!==(h*dp|0)){c.width=w*dp|0;c.height=h*dp|0}g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,w,h);g.lineJoin='round';EJ_DB[P.j](g,w,h,P,EJN.D(P))}
/* marcador, frase del momento y boton que toca */
function ej_marca(){const P=EJ.P,U=EJU,D=EJ.D,d=EJN.D(P);ej_tx('Ab',U.Ab,P.n);if(D)ej_tx('Bb',U.Bb,P.V.n);const q=P.T?Math.max(0,Math.ceil(P.T-P.t)):0;ej_tx('Cb',U.Cb,EJ.cam?'Ya casi':P.una?'¡Última!':P.T?q+' s':Math.max(0,P.vi));ej_tx('Cn',U.Cn,P.una?D.jf?'vale doble':'vale dos':P.T?D&&D.jf?`fase ${EJ.f+1} de 3`:D&&EJ_RI[D.id].fs.length>1?`parte ${EJ.f+1} de ${EJ_RI[D.id].fs.length}`:'te quedan':P.vi===1?'intento':'intentos');const ap=!!P.T&&q<=8;if(U.u.ap!==ap){U.u.ap=ap;U.Cb.classList.toggle('ap',ap)}
 if(D&&D.jf)ej_vidas(P,D);if(EJ.cam)return;
 const x=!P.on?['Empieza cuando quieras',9]:P.ac?['Hasta ahí llegaste',9]:P.esp>0?['Prepárate…',9]:EJ_DI[P.j](P,d);ej_tx('h',U.h,x[0]);const b=x[1];if(U.u.b!==b){U.u.b=b;U.b[0].classList.toggle('ya',b===0||b===3);U.b[1].classList.toggle('ya',b===1||b===2||b===3)}}
/* aguante, bestia y las tres barras de vida del jefe */
function ej_vidas(P,D){const U=EJU,be=P.te<P.bte,s=(k,e,v)=>{v=cl(v,0,1).toFixed(2);if(U.u[k]!==v){U.u[k]=v;e.style.transform=`scaleX(${v})`}};s('ja',U.ja,P.ag);s('jb',U.jb,be?(P.bte-P.te)/(5.5+3*P.mu):P.be);ej_tx('jn',U.jn,be?'¡Doble!':'Bestia');const po=P.ag<.3;if(U.u.po!==po){U.u.po=po;U.ja.parentNode.classList.toggle('po',po)}
 U.jv.forEach((e,i)=>{let v=1;if(D.fn&&i<D.fn.length)v=ej_vida(D.fn,i,1);else if(i===EJ.f){const L=D.fn&&D.fn[i-1]||[0,0],a=P.n-L[0],b=P.V.n-L[1];v=1-cl(P.t/P.T,0,1)*(a>=b?1:.8*a/Math.max(1,b))}v=cl(v,0,1).toFixed(2);if(U.u['v'+i]!==v){U.u['v'+i]=v;e.style.setProperty('--v',v)}})}
const ej_vida=(F,i)=>{const L=F[i-1]||[0,0],a=F[i][0]-L[0],b=F[i][1]-L[1];return a>=b?0:1-.8*a/Math.max(1,b)};
/* ---- lo que pasa en el nucleo se vuelve letra, sonido y cuerpo ---- */
const EJ_BI=['¡Bien!','¡Eso!','¡Dale!','¡Esa sí!'],EJ_PE=['¡Perfecta!','¡Qué técnica!','¡Limpiecita!','¡Bestial!'];
function ej_oye(){const P=EJ.P,Z=RIT.Z,t=EJ.T,k=EJ.M.k,D=EJ.D;for(const e of P.ev){
  if(D&&D.jf&&ej_avisa(e,P,D,t))continue;
  if(e.e==='rep'){GIM.n=P.n;EJ.z++;const cor=P.j==='sem'||P.j==='box'||P.j==='sim'||P.j==='alt';if(!cor||P.co%6===0)ej_juicio(e.tx||(e.p?EJ_PE:EJ_BI)[EJ.z%4]+(e.g>1?' +'+e.g:''),0);bip(e.p?860:640,.09);EJ.tb=Math.max(EJ.tb,e.p?.3:.12);if(P.j==='pen'||P.j==='jpe'){Z.n++;Z.rep={t,k:1}}else if(P.j==='ref'){Z.rep={t,k:1};Z.lado=P.s?0:1}else if(P.j==='box'){Z.lado^=1;Z.rep={t,k:1,z:P.z?1:0};if(!P.z){GIM.rep={t,k:1};bip(95,.12,'square')}}else if(P.j==='sac'){Z.lado^=1;Z.rep={t,k:1};bip(95,.13,'square')}else if(P.j==='caj'&&k==='cajon')Z.rep={t,k:1}}
  else if(e.e==='mal'){ej_juicio((EJ_F[e.tx]||['Casi'])[0],1,.9);bip(170,.16,'square');EJ.tb=.5;Z.tem=t;if(P.j==='box'&&e.tx==='esquiva')Z.rep={t,k:.7,g:1}}
  else if(e.e==='vida')ej_juicio('¡Un intento más!',0,1);
  else if(e.e==='racha'){rt_gente(.6);if(P.V&&!P.una&&!P.fin){P.V.pres=1;ej_juicio('¡Presión! '+D.R.n+' se descuadra',0,1.3)}else ej_juicio('¡Vas prendido!',0,1);ej_anima()}
  else if(e.e==='una'){rt_grito('¡Una más!',P.jf?'Un solo intento, y vale doble':'Respira, y mantén hasta pasar la barra',2.4);rt_gente(.8);bip(980,.3)}
  else if(e.e==='ya'){bip(1040,.2);bip(1560,.2)}else if(e.e==='casi')bip(420,.09);
  else if(e.e==='ve')bip(e.s?300:560,.16,'triangle');else if(e.e==='tuya')bip(760,.06);else if(e.e==='serie')ej_juicio('¡Serie de '+e.l+'!',0,.9);else if(e.e==='cuenta')bip(700,.1,'triangle');else if(e.e==='agua')bip(210,.12,'triangle');
  else if(e.e==='explota'){bip(240,.2,'sawtooth');EJ.tb=.6;ej_juicio(e.p?'¡Explota!':'¡Empuja!',0,.6)}else if(e.e==='toque')bip(420+P.em*55,.06);
  else if(e.e==='segundo'){ej_juicio('¡Segundo aire!',0,1.2);bip(660,.1);bip(990,.2)}else if(e.e==='etapa')ej_juicio('Etapa '+e.i+': más difícil',0,1.2);
  else if(e.e==='duro')bip(720,.18,'sawtooth');else if(e.e==='suave')bip(260,.25,'triangle');else if(e.e==='cambia'){bip(e.m?700:380,.1);ej_juicio(e.m?'Más rápido':'Más suave',0,.8)}
  else if(e.e==='prende'){if(P.j==='box'){if(e.z)GIM.L=[{t:t+e.v*.8,z:1}];bip(e.z?300:620,.07)}else bip(e.no?200:620,.07)}}P.ev.length=0}
/* lo propio del jefe: cada amenaza se avisa antes. Devuelve 1 si no hay mas que hacer */
function ej_avisa(e,P,D,t){const k=e.e;if(k==='avisa'){if(e.q==='compas')rt_grito(e.m<1?'¡Más rápido!':'Más despacio','Cambia el compás',1.4);else if(e.q==='cruce')rt_grito('¡Cruce!','Dos veces la misma mano',1.6);else if(e.q==='amenaza'){rt_grito('Viene la Presión','Pitbull va a sacudir la barra',1.4);D.tb=.6}else rt_grito('¡Se va la luz!','Guíate por el golpe',1.5);bip(300,.2,'sawtooth')}
 else if(k==='sacude'){D.tb=1;sacude(.5);bip(80,.3,'sawtooth');rt_gente(.5)}else if(k==='suelto')ej_juicio('Otra vez una y una',0,1);else if(k==='firme')ej_juicio('¡Firme!',0,1);else if(k==='presion'){D.tb=1;ej_juicio('¡Te descuadró!',1,1)}else if(k==='tic')bip(e.a?1180:360,.05);else if(k==='apagon')bip(220,.4,'sine');
 else if(k==='bestia'){rt_grito('¡Modo bestia!','Todo vale doble',1.5);rt_gente();D.tb=1}else if(k==='cansado')rt_grito('Coge aire','Ya sigues',1.8);
 else{if(k==='rep')D.fs=0;else if(k==='mal'){D.fs=(D.fs||0)+1;if(D.fs>=3&&t>(D.an||0)){D.an=t+11;D.fs=0;pb_frase(D.nf++%2?'pit3':'pit1',1)}}return 0}return 1}
/* la gente anima: habla el que este mas cerca */
function ej_anima(){let q=null,d=11;for(const p of GE){if(!p.m.visible||p.ko>0||!p.g)continue;const e=Math.hypot(p.m.position.x-J.x,p.m.position.z-J.z);if(e<d&&Math.abs(p.m.position.y-J.y)<2){d=e;q=p}}if(q)globo('rtg',RT_BE[(EJ.T*3|0)%5],q.mu?'m':'h',q.m,2)}
/* ---- maquinas del Olimpo que faltaban: remo y pecho (24-olimpo.js) ---- */
Object.assign(GI_J,{remo:['Remo',1.5,14,[0,.7,.2],.06,.035,[.2,3.1,1.35,56]],pecho:['Máquina de pecho',1.4,11,[0,.95,.1],.075,.02,[.7,2.8,1.45,56]]});
/* k: 0 brazos abiertos, 1 los mangos juntos al frente */
GIE.pecho=(m,k)=>{const H=gi_fija(m,{c:[-.06,0,0],p:[0,.6,0],t:[.02+.05*k,0,0],h:[-.04-.06*k,0,0],md:[-1.5,.16],mi:[-1.5,.16],rd:1.45,ri:1.45});H[0].position.set(0,.62,0);const a=1.12*(1-k)+.14*k;m.manos([-.56*Math.sin(a)-.03,1.2,.1+.44*Math.cos(a)],[.56*Math.sin(a)+.03,1.2,.1+.44*Math.cos(a)])};
let ej_ge=null,mat_ej=null;
/* nadie se atraviesa entre la camara y el que entrena */
{const f=hace;hace=function(p,dt){f(p,dt);if(EJ.on&&p.g&&p.g.q!=='spar'&&Math.hypot(p.m.position.x-cam.position.x,p.m.position.z-cam.position.z)<1.9&&Math.abs(p.m.position.y+1-cam.position.y)<1.6)p.m.visible=false}}
/* ---- cuerpo: lleva la cuenta del nucleo a la postura ---- */
function ej_posa(dt,t){const P=EJ.P,M=EJ.M,k=M.k,j=P.j,Z=RIT.Z;let K=P.K;if(!GIE[k]){yo.quieto(t);return[M.x,M.y,M.z,M.r]}
 if(RTN.tipo(k)==='fuerza'){if(k==='banca')K=1-K;else if(k==='prensa')K=P.j!=='caj'?K:P.h?Math.min(1,P.p):P.tq>0?Math.max(0,Math.min(1,P.p)*(1-(1.05-P.tq)/.4)):0;if(j==='dom'&&P.h&&(P.a<.25||P.una))K+=Math.sin(t*44)*.018;Z.a=Z.b=K;Z.t=-9}
 if((k==='remo'||k==='pecho')&&!EJ.ag){EJ.ag=1;const n=k==='remo'?1:2;for(let i=0;i<n;i++){const b=new T.Mesh(ej_ge||(ej_ge=cyl(.016,.016,1,7)),mat_ej||(mat_ej=new T.MeshLambertMaterial({color:'#c9ced1'})));b.scale.set(1/yo.cuerpo.scale.x,n>1?.2:.5,1/yo.cuerpo.scale.x);if(n<2)b.rotation.z=PI/2;yo.cuerpo.add(b);GIM.pr.push(b)}}
 if(j==='vel')Z.vel=P.s<.06?.9:1.5+4.8*P.s;else if(j==='sem')Z.rep={t,k:P.im};else if(j==='pen'||j==='jpe'){PC.ba=(P.on?.34:.12)*P.K+(P.am>0?Math.sin(t*30)*.05:0);PC.una=P.tq>0}
 let q=rt_posa(yo,M,Z,t,dt,GIM.pr);const H=yo.huesos,ba=GIM.pr&&GIM.pr.barra;PC.ba=undefined;PC.una=0;
 if(k==='cajon'&&P.h){const y=GIE.cajon(yo,0,null,0,t,.115*Math.min(1,P.p));q=[M.x,M.y+y[0],M.z,M.r]}
 if(j==='zon'){H[1].rotation.z+=P.i*.1;if(ba)ba.rotation.z=P.i*.16}
 else if(j==='duo'){const e=P.L[0]-P.L[1];if(ba)ba.rotation.z=e*.3;if(k==='banca'){const y=v=>.78+.25*cl(v,0,1),z=-.32-.1*P.K;yo.manos([-.33,y(P.L[1]),z],[.33,y(P.L[0]),z]);if(ba)ba.position.y=(y(P.L[0])+y(P.L[1]))/2+.075}else H[1].rotation.z+=e*.1}
 else if(j==='equ'){const s=P.x*.34+Math.sin(t*31)*.02*(1+2*Math.abs(P.x));H[7].rotation.z+=s;H[8].rotation.z+=s;H[2].rotation.z-=s*.5}
 else if((j==='exp'||j==='jex')&&P.st==='bal'){const s=Math.sin(P.f*6.283)*.32*(P.h?1.25:1);H[7].rotation.x-=s;H[8].rotation.x-=s;for(const i of[9,10])H[i].rotation.x+=Math.max(0,-s)*1.6;H[2].rotation.x+=s*.3}
 if(EJ.ag){const L=GIM.pr;if(k==='remo')L[L.length-1].position.set(0,.82+.13*K,.66-.62*K);else{const a=1.12*(1-K)+.14*K;[-1,1].forEach((s,i)=>L[L.length-2+i].position.set(s*(.56*Math.sin(a)+.03),1.2,.14+.44*Math.cos(a)))}}
 if(P.solto){const c=cl((P.t-(P.ac-1.1))/.34,0,1);q[1]=M.y+(q[1]-M.y)*(1-c*c);if(c>=1){yo.quieto(t);if(!EJ.pum){EJ.pum=1;bip(130,.14,'square')}}}else EJ.pum=0;return q}
/* ---- cada cuadro ---- */
function ej_paso(dt){const t=EJ.T+=dt,P=EJ.P,D=EJ.D,M=EJ.M;EJ.cu=performance.now();RIT.t=GIM.t=t;RIT.T0=rt_ya()-t;golpeT=0;temb=0;SA.ok=0;trafico(dt);gente(dt);pasoVida(dt);J.v=0;yo.visible=true;const en=D&&(t<D.intro||D.fin);
 if(!en&&!GIM.fin){if(D&&!D.di){D.di=1;RTU.G.classList.remove('v');RIT.gt=0;D.cam=null;ej_agarra();ej_abre()}const au=EJ_N[P.j].au;if(!P.on&&!EJ.cam&&t-EJ.t0>(au?au>1?3:1.4:D?2.4:5))P.on=1;const d=Math.max(0,dt-EJ.ad);EJ.ad=0;if(!EJ.cam){EJN.paso(P,d);if(D)EJN.rpaso(P,P.V,d);ej_oye()}}
 if(D)ej_duelo(D,dt,t);else{const q=ej_posa(dt,t);J.x=q[0];J.y=q[1];J.z=q[2];J.a=q[3];if(M.k==='pasamanos')PC.z=RIT.Z.z}
 const Z=RIT.Z;GB.bv+=((Z.ka||0)-Z.k0)*9*gi_f();Z.k0=Z.ka||0;gi_anima(dt);if(P.j==='sac'&&M.mv)M.mv.rotation.x=-.5*EJN.J.sac.x(P);yo.position.set(J.x,J.y,J.z);
 if(RIT.gt&&t>RIT.gt){RIT.gt=0;RTU.G.classList.remove('v')}if(EJ.jt&&t>EJ.jt){EJ.jt=0;EJU.j.className='j'}
 if(!D&&gi_coach&&M.G&&t>EJ.voz&&!GIM.fin&&gi_coach.g.gz===M.G){EJ.voz=t+5;globo('gz',(M.k==='boxeo'?GI_VOZB:GI_VOZ)[t*7%5|0],gi_coach.mu?'m':'h',gi_coach.m,2)}
 if(P.fin&&!GIM.fin&&!D)ej_final();else if(GIM.fin&&t>GIM.fin)return gi_sale();if(D&&D.ta&&!EJ.bt)ej_botones(D.prac?'Otra vez':D.res!==1?'Revancha':'');if(EJ.bt&&EJ.bt!==1&&t>EJ.bt){EJ.bt=1;for(const b of RTU.c.querySelectorAll('button'))b.disabled=false}
 if(!D){gi_camara(GI_J[M.k]);rt_encuadre(GIM.fin?0:1)}if(EJ.tb>.01){if(!RIT.me&&!RTU.quieto){cam.position.y+=Math.sin(t*61)*.014*EJ.tb;cam.rotation.z+=Math.sin(t*47)*.004*EJ.tb}EJ.tb*=.9}
 if(!M.G||D&&D.jf)ej_musica();if(!en&&!GIM.fin&&!P.fin){ej_marca();ej_dibuja()}}
/* en la calle suena la musica del compas, bajita; en los gimnasios, la de siempre */
function ej_musica(){if(!A||A.state!=='running'||!rt_mesa())return;const n=A.currentTime,jf=EJ.D&&EJ.D.jf,b=RIT.est==='rap3'?60/140:.6,st=b/4,F={e:RIT.est,b,t0:0,t1:1e9,i:0,n:0};RTM.g.gain.setTargetAtTime(mudo||GIM.fin?0:jf?n&&EJ.T<(RIT.dk||0)?.25:.5:.3,n,.12);if(!(EJ.ms>n-.2))EJ.ms=n+.05;const p=RIT.P;RIT.P={o:{duelo:1},N:3,bt:-1,trs:[],at:[],fases:null};try{while(EJ.ms<n+.2){rt_paso16(EJ.mi++,EJ.ms,F);EJ.ms+=st}}finally{RIT.P=p}}
/* corre el encuadre hacia arriba para que la tarjeta no tape el cuerpo */
{const f=rt_encuadre;rt_encuadre=function(k=1){if(!EJ.on)return f(k);const W=$('esc').clientWidth,H=$('esc').clientHeight,tac=!CTRL.pc,s=1+(tac?.3:.3)*k;cam.setViewOffset(W,H,(W-W*s)/2,(H-H*s)/2+H*(tac?EJ.D&&EJ.D.jf?.05:.095:.075)*k,W*s,H*s)}}
/* ---- los retos: la llegada, los puños y la tarjeta son los de 68-pitbull.js ---- */
function ej_agarra(){const D=EJ.D,tu=PC_TUBO[EJ.M.k];pc_cierra(tu);pb_mano(D.riv,tu);for(const p of[...GIM.pr,...(D.pr||[])])p.visible=true}
function ej_duelo(D,dt,t){const P=EJ.P,V=P.V,m=D.riv;m.visible=true;m.quieta=false;if(D.jf){P.bt=P.te<P.bte?1e9:-9;pb_ring(D,dt,t);pb_espera(D,t);const h=!D.fin&&!EJ.cam;rt_halo(yo,h&&P.bt>0);rt_halo(m,h&&P.te<V.re)}pb_globo(D,t);if(D.fin)return pb_fin(D,dt,t);if(t<D.intro)return pb_llega(D,dt,t);
 const[A_,B]=D.pu[EJ.pi];if(EJ.cam){/* camino al siguiente aparato */const u=t-EJ.cam,k=ss((u-.2)/2.3),L=[A_.x,A_.z,B.x,B.z],q=pb_lerp(EJ.p0,L,k);D.ps=(D.ps||0)+2.2*2.4*dt;[[yo,0],[m,2]].forEach(([b,i])=>{const a=k<.93?Math.atan2(L[i]-EJ.p0[i],L[i+1]-EJ.p0[i+1]):A_.r;b.anda(D.ps,k<.95?2.2:0);if(b===yo)Object.assign(J,{x:q[0],z:q[1],y:A_.y,a});else pb_pone(m,q[2],B.y,q[3],a)});yo.rotation.y=J.a;pb_camara(D,EJ.pi,t,Math.min(1,dt*2.6));if(u>2.7){EJ.cam=0;EJU.ta.hidden=true;RIT.Z=rt_Z();D.Z=rt_Z();ej_agarra();ej_abre()}return}
 let q=ej_posa(dt,t);J.x=q[0];J.y=q[1];J.z=q[2];J.a=q[3];D.Z.a=D.Z.b=B.k==='muscleup'?ss(V.k*1.15):V.k;D.Z.t=-9;if(B.k==='pasamanos')for(const e of V.ev)if(e.e==='rep'&&D.Z.n<RIT.Z.n+2){D.Z.n++;D.Z.rep={t,k:1}}if(B.k==='pasamanos'&&RIT.Z.n-D.Z.n>2){/* van a la par: ninguno se sale del cuadro */D.Z.n++;D.Z.rep={t,k:1}}q=rt_posa(m,B,D.Z,t,dt,D.pr);pb_pone(m,q[0],q[1],q[2],q[3]);for(const e of V.ev)if(e.e==='una')rt_grito(D.R.n,'Metió la última: +'+2*V.va,1.4);else if(e.e==='resiliencia'){rt_gente(.8);D.tb=1;pb_frase('pit2',1);rt_grito('¡Se levantó Pitbull!','Cinco segundos a toda: aguántale',1.6)}V.ev.length=0;
 if(t>D.fr+5&&!P.una){D.fr=t+4;const L=PB_D[D.id].va;pb_glo(D,L[PIT.f++%L.length])}pb_camara(D,EJ.pi,t,Math.min(1,dt*4));
 if(P.fin){const F=EJ_RI[D.id].fs,f=D.jf&&D.prac?9:++EJ.f;if(D.jf)(D.fn=D.fn||[]).push([P.n,V.n]);if(D.jf)(D.fa_=D.fa_||[]).push(P.fa);if(D.jf&&f<F.length){const q=F[f];EJ.pi=f;EJ.M=GIM.M=D.pu[f][0];D.k=q[0];V.f=f;V.va=q[4]||q[3];V.t0=0;V.sig=1.4;P.cu=1;EJN.cambia(P,q[1],q[2],q[3],0);P.on=0;ej_camina(D)}else if(f<F.length){const[k,j,T_,va]=F[f],c=D.pu[0][2];for(const M of[A_,B])M.k=k;D.k=k;D.pu[0][2]=[c[0],c[1]+.3,c[2]+.25,c[3]+.3,62];V.f=f;V.va=va;EJN.cambia(P,j,T_,va,1.8);RIT.Z=rt_Z();ej_agarra();ej_abre();rt_grito('Ahora, muscle ups','Cada uno vale dos',1.8);bip(520)}
  else{EJU.p.hidden=EJU.m.hidden=true;for(const b of EJU.b)b.hidden=true;pb_cierra(D,t)}}}
/* por que se perdio: musculo, o lo que mas fallo */
const ej_peor=P=>{let k=null;for(const x in P.fa)if(!k||P.fa[x]>P.fa[k])k=x;return k};
function ej_consejo(D){const F=EJ.P.fa,k=ej_peor(EJ.P);if(gi_mu()<.32&&(!k||F[k]<4)){const G_=GZ.L.slice().sort((a,b)=>Math.hypot(a.x-J.x,a.z-J.z)-Math.hypot(b.x-J.x,b.z-J.z))[0],n={legion:'LEGION',olimpo:'Gimnasio Olimpo'}[G_.n]||'Bestial Training';return{l:`Te faltó músculo. Entrena unos días en ${n} y vuelves.`,si:'Llévame al gimnasio',ok(){destinoEn(G_.x,G_.z,n);bip(760);aviso('Ruta marcada: '+n,'bien')}}}return{l:k?EJ_F[k][1]:EJ.P.V.n-EJ.P.n<5?'Estuvo cerca. Coge el paso un poquito más rápido.':'Te sacó ventaja. Practica primero sin apuesta y coge el paso.',si:'Practicar gratis',ok(){pb_reta(D.id,0,0)}}}
/* con el jefe: en que fase se perdio mas y por que */
function ej_flojo(D){const F=D.fn,d=F.map((q,i)=>q[0]-q[1]-(i?F[i-1][0]-F[i-1][1]:0)),f=d.indexOf(Math.min(...d)),k=f&&ej_peor({fa:D.fa_[f-1]});return{f,x:[],tip:f?k?EJ_F[k][1]:'':D.tecla?`Cuida ${D.tecla}.`:''}}
/* ---- final: tarjeta con otra vez o revancha ---- */
function ej_final(){const P=EJ.P,M=EJ.M;GIM.n=P.n;gi_premia();const a=P.n/Math.max(1,GIM.tot),k=ej_peor(P);RIT.tf=EJ.T;GIM.fin=EJ.T+25;EJU.p.hidden=EJU.m.hidden=true;for(const b of EJU.b)b.hidden=true;if(RTM.g&&A)RTM.g.gain.setTargetAtTime(0,A.currentTime,.1);if(a>.85)rt_gente(.7);
 rt_tarjeta(a>.85?'¡Quedaste duro!':a>.5?'¡Buena esa!':'¡Suave, ya le coges el paso!',[M.afuera?GIU.a.textContent:`${P.n} ${EJ_N[P.j].q}. Más músculo`,k&&P.mal>1?EJ_F[k][1]:''],rt_nums(P).slice(0,4));ej_botones(PIT.ru>=0?'':'Otra vez')}
function ej_botones(t){EJ.bt=EJ.T+.8;const d=document.createElement('div');d.className='ejb';const b=(x,f)=>{const q=document.createElement('button');q.type='button';q.textContent=x;q.disabled=true;q.onclick=f;d.append(q)};if(t)b(t,ej_otra);b(PIT.ru>=0&&!EJ.D?'Seguir la rutina':'Listo',()=>gi_sale());RTU.c.append(d)}
function ej_otra(){const D=EJ.D,M=EJ.M;if(!EJ.on)return;const ap=D&&!D.prac?Math.min(RT_RI[D.id].ap,Math.floor(G.plata/1000)*1000):0;gi_sale();if(D)pb_reta(D.id,ap,D.prac?D.solo:undefined);else gi_empieza(M)}
{const u=gi_musica;gi_musica=function(){if(!(EJ.on&&EJ.D&&EJ.D.jf))return u();if(GM.g&&A)GM.g.gain.setTargetAtTime(0,A.currentTime,.1);GM.sig=0};
 const p=gi_paso;gi_paso=function(dt){if(RIT.on&&RIT.D&&RIT.D.pasa)ej_jefe(RIT.D);EJ.on?ej_paso(dt):p(dt)};
 const c=gi_cobra;gi_cobra=function(){if(!EJ.on)return c();GIM.n=EJ.P.n;if(pc_q())return c();const n=GIM.n;GIM.n=Math.min(n,GIM.tot*1.15);const a=c();GIM.n=n;return a};
 const s=gi_sale;gi_sale=function(){if(!EJ.on)return s();const D=EJ.D,b=GIM.pr&&GIM.pr.barra;if(D&&D.sale)D.sale();if(b)b.rotation.z=0;CTRL.activo=!pausa;s();EJ.on=0;EJ.D=RIT.D=null;RTU.e.classList.remove('ej','listo');RTU.e.hidden=RTU.c.hidden=true;RTU.c.textContent='';if(rt_ha)for(const h of rt_ha)h.visible=false;EJU.e.hidden=true;$('esc').classList.remove('ejer');if(cam.view)cam.clearViewOffset();if(RTM.g&&A)RTM.g.gain.setTargetAtTime(0,A.currentTime,.06)}}
/* ---- teclas, mouse y dedos ---- */
const EJ_TE={KeyA:0,KeyJ:0,ArrowLeft:0,KeyD:1,KeyL:1,ArrowRight:1,Space:2,Enter:2,KeyE:2,KeyW:2,ArrowUp:2,KeyS:2,ArrowDown:2};
/* el toque cuenta a la hora en que se dio, aunque el cuadro llegue tarde */
const ej_ade=e=>{const l=e&&e.timeStamp&&EJ.cu&&EJ.P.on?cl((e.timeStamp-EJ.cu)/1000,0,.05)-EJ.ad:0;if(l>0){EJN.paso(EJ.P,l);EJ.ad+=l}};
function ej_da(id,s,e){if(pausa||!EJ.on||EJ.ap[id]!==undefined)return;const P=EJ.P,D=EJ.D;if(D&&EJ.T<D.intro){if(EJ.T>.5)D.intro=EJ.T;return}if(GIM.fin||EJ.cam)return;if(!ej_dos(P))s=2;EJ.ap[id]=s;if(s)EJU.b[1].classList.add('on');if(s!==1)EJU.b[0].classList.add('on');ej_ade(e);EJN.baja(P,s);ej_oye()}
function ej_deja(id,e){const s=EJ.ap[id];if(s===undefined)return;delete EJ.ap[id];if(!EJ.on||Object.values(EJ.ap).includes(s))return;if(s)EJU.b[1].classList.remove('on');if(s!==1)EJU.b[0].classList.remove('on');if(GIM.fin)return;if(!pausa)ej_ade(e);EJN.sube(EJ.P,s);ej_oye()}
addEventListener('keydown',e=>{if(!EJ.on||pausa||e.ctrlKey||e.metaKey||e.altKey)return;const s=EJ_TE[e.code];if(s===undefined)return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(GIM.fin){const L=[...RTU.c.querySelectorAll('button')].filter(b=>!b.disabled);if(L.length&&s===2)(L.includes(document.activeElement)?document.activeElement:L[0]).click();else if(L.length)L[Math.min(s,L.length-1)].focus();return}ej_da('k'+e.code,s,e)},true);
addEventListener('keyup',e=>ej_deja('k'+e.code,e),true);
/* de que mitad de la pantalla vino el dedo, aunque el juego este girado */
const ej_lado=e=>{const r=EJU.e.getBoundingClientRect();return $('esc').classList.contains('gira')?e.clientY<r.top+r.height/2?0:1:e.clientX<r.left+r.width/2?0:1};
addEventListener('pointerdown',e=>{if(!EJ.on||pausa||!e.target.closest||!e.target.closest('#esc')||e.target===GIU.x||e.target.closest('#aj,#rt .c button'))return;e.preventDefault();e.stopImmediatePropagation();const b=EJU.b.indexOf(e.target);ej_da('p'+e.pointerId,b>=0?b:e.pointerType==='mouse'?e.button===2?1:0:ej_lado(e),e)},true);
for(const k of['pointerup','pointercancel'])addEventListener(k,e=>ej_deja('p'+e.pointerId,e),true);
addEventListener('contextmenu',e=>{if(EJ.on)e.preventDefault()});
addEventListener('blur',()=>{for(const id in EJ.ap)ej_deja(id)});
window.variado={EJ,EJN,EJ_K,EJ_N,EJ_RI,EJU,ej_da,ej_deja,ej_otra,GI_J,GIE};
