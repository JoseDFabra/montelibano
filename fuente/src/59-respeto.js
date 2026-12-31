/* ---- zona de respeto: iglesias por dentro ----
 SAGRADO=[{id,n,k,p:[[x,z],..],y0,y1,af:[x,z],g}]: poligono del mundo, alturas absolutas, n nombre, k ambiente ('cat','mis'), af punto de la calle mas cercana a la puerta (ahi espera la policia), g interior de 24-iglesias.js (opcional).
 enSagrado(x,z,y) devuelve la zona o null; sin datos usa al jugador. Para otra zona basta otro SAGRADO.push.
 Adentro: sin puño, salto, carrera, voces, globos, pitos ni vehiculos. La calle se apaga suave (todo lo que va a A.destination pasa por RE.calle) y queda el ambiente propio. */
const SAGRADO=[];
{const F=pz_W,y=alt(...pz_W(25,8));SAGRADO.push({id:'catedral',n:'Catedral de La Santa Cruz',k:'cat',p:[[10.3,20.7],[17.2,12.9],[31.1,7.1],[45.6,5.7],[30.8,43.3],[24.9,42.9],[18.7,42.3],[12.8,41.7]].map(q=>F(...q)),y0:y-1.5,y1:y+7.5,af:cll(...F(5,9)),g:IG.cat});
 const M=ig_M();SAGRADO.push({id:'misionero',n:'Centro Misionero Cristiano',k:'mis',p:[[-23.3,-21.8],[23.3,-21.8],[23.3,21.8],[-23.3,21.8]].map(q=>M.w(...q)),y0:M.y0-1.5,y1:M.y0+11,af:cll(...sb_P(609,0)),g:IG.mis});
 if(typeof RS_C!=='undefined'){const R_=rs_F();SAGRADO.push({id:'rosario',n:'Parroquia Nuestra Señora del Rosario',k:'cat',p:[0,1,2,3,4,5,6,7].map(i=>{const q=rs_p((i-.5)*Math.PI/4,RS_V-.35,0);return R_.w(q[0],q[2])}),y0:R_.y0-1,y1:R_.y0+8,af:cll(...R_.w(0,19))})}
 for(const s of SAGRADO){s.x=s.p.reduce((a,q)=>a+q[0],0)/s.p.length;s.z=s.p.reduce((a,q)=>a+q[1],0)/s.p.length;s.r=Math.max(...s.p.map(q=>Math.hypot(q[0]-s.x,q[1]-s.z)))}}
function enSagrado(x=J.x,z=J.z,y=J.y){for(const s of SAGRADO)if(Math.abs(x-s.x)<s.r&&Math.abs(z-s.z)<s.r&&y>s.y0&&y<s.y1&&sa_en(s.p,x,z))return s;return null}
/* RE.z zona donde esta el jugador; RE.s asiento {a,b,x,z,r,vx,vz}; RE.k 0..1 cuanto se apago la calle */
const RE={z:null,s:null,calle:null,A:null,k:0,vel:4,sig:0,i:0,cam:0,gi:0,al:0,pas:0,tS:0};
const re_en=()=>jug&&!!RE.z;
{const no=f=>function(...a){if(re_en())return false;return f.apply(this,a)};
 pega=no(pega);salta=no(salta);dice=no(dice);yoDigo=no(yoDigo);habla=no(habla);habTurno=no(habTurno);globo=no(globo);bip=no(bip);testigos=no(testigos);toma=no(toma);
 const p=gi_pie;gi_pie=function(dt,st){if(!RE.z)return p(dt,st);if(RE.s){J.v=0;return}const c=CTRL.correr;CTRL.correr=0;try{p(dt,st)}finally{CTRL.correr=c}};
 /* en moto o carro no se entra: se queda en la puerta */const m=maneja;maneja=function(dt,st){const x=J.x,z=J.z;m(dt,st);if(J.pie)return;const k=(J.v<0?-1:1)*(DIM[J.veh.tp].o[0]+.2);if(enSagrado(J.x+Math.sin(J.a)*k,J.z+Math.cos(J.a)*k)){J.x=J.veh.x=x;J.z=J.veh.z=z;J.v=0;if(reloj>RE.tS){RE.tS=reloj+4;aviso('Bájate en la puerta para entrar','info')}}};
 /* la policia no persigue adentro ni se rinde: va a la puerta y espera */const q=policia;policia=function(dt){if(!bus||!RE.z)return q(dt);const b=bus,x=J.x,z=J.z,v=J.v;[J.x,J.z]=RE.z.af;cercaT=lejosT=0;J.v=99;try{q(dt)}finally{J.x=x;J.z=z;J.v=v}if(bus)bus=b;cercaT=lejosT=0};
 const al=alerta;alerta=function(){if(!re_en())al()};
 const a=gi_accion;gi_accion=()=>{if(!RE.z)return a();return RE.s?'Levantarse':re_velas()?'Prender vela':re_banca()?'Sentarse':''};
 const u=usar;usar=function(){if(!jug||pausa||!RE.z||ESC||J.cae)return u();if(RE.s)return re_para();if(re_velas())return re_prende();const s=re_banca();if(s)re_sienta(s)};
 const ay=CTRL.ayudas;CTRL.ayudas=(p,t='Usar')=>{ay(p,t);const v=!!RE.z;if(!v&&!RE.oc)return;RE.oc=v;for(const e of document.querySelectorAll('#teclas span,#teclas2 span'))e.hidden=v&&/(Correr|Saltar|Golpear)$/.test(e.textContent)};
 const cc=creaCosas;creaCosas=function(){RE.s=null;cc()};
 const f=paso;paso=function(dt){const z=J.pie&&!J.cae?enSagrado():null;if(z!==RE.z)re_cruza(z);if(RE.s&&(!RE.z||J.cae))RE.s=null;f(dt);ig_paso(dt)};
 const c=tr_camara;tr_camara=function(dt){re_sonido(dt);if(RE.s&&!ESC){re_camara(dt);return true}if(RE.z)cp=Math.min(cp,.45);if(RE.fov){RE.fov=0;tam()}return c(dt)}}
function re_cruza(z){const a=RE.z;RE.z=z;$('esc').classList.toggle('sagrado',!!z);if(z){J.v=Math.min(J.v,3.6);TURNO.cola.length=0;SA.buf=0;golpeT=0;$('sub').classList.remove('v');$('globos').textContent='';if(!a){$('msg').textContent=z.n;$('msg').classList.add('v');tMsg=2.8}RE.sig=0}else{RE.s=null;cercaT=-1.2}}
{const st=document.createElement('style');st.textContent='#esc.sagrado #gas,#esc.sagrado #pit,#esc.sagrado #fre,#esc.sagrado #globos{visibility:hidden;pointer-events:none}';document.head.append(st)}
/* ---- banca y velas ---- */
const re_loc=g=>{const F=g.F(),x=J.x-F.x,z=J.z-F.z,s=Math.sin(F.r),c=Math.cos(F.r);return[x*c-z*s,x*s+z*c]};
function re_banca(){const g=RE.z&&RE.z.g;return g&&!SA.aire?ig_asiento(g,...re_loc(g)):null}
function re_velas(){const g=RE.z&&RE.z.g;if(!g||g.k!=='cat'||!g.o||g.vel>=12)return false;const[a,b]=re_loc(g);return Math.hypot(a-cl(a,13,14.6),b-34.7)<1&&b<35}
function re_prende(){const g=RE.z.g;ig_vela(g,g.vel++);aviso('Prendiste una vela','info')}
function re_sienta(s){const g=RE.z.g,F=g.F(),p=F.w(...s);RE.s={vx:J.x,vz:J.z,x:p[0],z:p[1],r:F.r+g.ro};Object.assign(J,{x:p[0],z:p[1],a:RE.s.r,v:0});J.y=F.y0+g.y;SA.ok=0;RE.gi=RE.al=0;RE.cam=0;RE.c0=cam.position.clone()}
function re_para(){const s=RE.s;RE.s=null;J.x=s.vx;J.z=s.vz;J.y=piso(J.x,J.z);J.v=0;SA.ok=0;ca=s.r;cp=.2}
/* sentado: camara tranquila por encima del hombro, se mira alrededor con el dedo o el mouse */
function re_camara(dt){const s=RE.s,[mx,my]=CTRL.lee();if(!pausa){RE.gi=cl(RE.gi-mx,-2.2,2.2);RE.al=cl(RE.al+my,-.7,.45);RE.cam=Math.min(1,RE.cam+dt/1.4)}yo.postura(IG_POS);yo.position.set(s.x,RE.z.g.F().y0+RE.z.g.y,s.z);yo.rotation.y=s.r;const a=s.r+RE.gi+Math.sin(reloj*.11)*.03,S_=Math.sin(a),C=Math.cos(a),k=ss(RE.cam),y=yo.position.y+1.55+Math.sin(reloj*.23)*.015;
 const x=s.x-S_*1.25+C*-.45,z=s.z-C*1.25+S_*.45,c=RE.c0;cam.position.set(c.x+(x-c.x)*k,c.y+(y+Math.max(0,RE.al)*.8-c.y)*k,c.z+(z-c.z)*k);cam.lookAt(s.x+S_*8,y+.25-Math.sin(RE.al)*8,s.z+C*8);ca=a}
/* ---- sonido: la calle pasa por una perilla; adentro, eco, ventiladores, campana lejana y organo muy suave ---- */
{const f=audio;audio=function(){const h=!A;f();if(!A||!h)return;try{const d=A.destination,g=A.createGain();g.connect(d);if(mg){mg.disconnect();mg.connect(g)}Object.defineProperty(A,'destination',{configurable:true,value:g});RE.calle=g;re_monta(d)}catch(e){RE.calle=null;RE.A=null}}}
function re_monta(d){const r=A.sampleRate,ir=(s,p)=>{const n=r*s|0,b=A.createBuffer(2,n,r);for(let c=0;c<2;c++){const q=b.getChannelData(c);for(let i=0;i<n;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/n,p)}const v=A.createConvolver();v.buffer=b;return v},sal=A.createGain(),eco=A.createGain(),dir=A.createGain(),L={cat:ir(2.6,2.6),mis:ir(1.1,3)},E={};sal.gain.value=0;sal.connect(d);dir.connect(sal);
 for(const k in L){E[k]=A.createGain();E[k].gain.value=0;eco.connect(E[k]);E[k].connect(L[k]);L[k].connect(sal)}
 /* aire de los ventiladores */const n=r*2|0,b=A.createBuffer(1,n,r),q=b.getChannelData(0);let u=0;for(let i=0;i<n;i++)q[i]=u=u*.97+(Math.random()*2-1)*.03;const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain(),o=A.createOscillator(),og=A.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=520;g.gain.value=.16;o.frequency.value=2.4;og.gain.value=.035;o.connect(og);og.connect(g.gain);s.connect(f);f.connect(g);g.connect(dir);s.start();o.start();RE.A={sal,eco,dir,E,b,on:0}}
function re_tono(fr,v,at,d,re,t,tp='sine'){const o=A.createOscillator(),g=A.createGain();o.type=tp;o.frequency.value=fr;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.setValueAtTime(v,t+Math.max(at,d-re));g.gain.linearRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(RE.A.eco);o.start(t);o.stop(t+d+.05)}
function re_campana(t){[[1,.05,6],[2.01,.03,4.5],[2.4,.022,3.6],[3.02,.014,2.6],[4.1,.008,1.6]].forEach(([m,v,d])=>{const o=A.createOscillator(),g=A.createGain();o.frequency.value=196*m;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0002,t+d);o.connect(g);g.connect(RE.A.eco);o.start(t);o.stop(t+d)})}
function re_pisada(){const t=A.currentTime,s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=RE.A.b;s.playbackRate.value=2.2+Math.random()*.5;f.type='bandpass';f.frequency.value=520+Math.random()*160;f.Q.value=1.1;g.gain.setValueAtTime(1.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);s.connect(f);f.connect(g);g.connect(RE.A.eco);g.connect(RE.A.dir);s.start(t,Math.random());s.stop(t+.1)}
/* acordes propios, lentos: [bajo y voces en semitonos desde la] */
const RE_AC=[[-24,-5,0,4],[-19,-3,0,5],[-22,-5,2,7],[-24,-8,0,4],[-27,-3,0,6],[-19,-7,-3,2],[-17,-5,-1,2],[-24,-5,0,4]];
function re_sonido(dt){if(!A||!RE.A)return;const Z=RE.z,t=A.currentTime,m=mudo||pausa||!jug;
 if(RE.zs!==Z||RE.ms!==m){RE.zs=Z;RE.ms=m;RE.calle.gain.setTargetAtTime(Z?0:1,t,Z?.45:.7);RE.A.sal.gain.setTargetAtTime(Z&&!m?1:0,t,Z?.7:.25);for(const k in RE.A.E)RE.A.E[k].gain.setTargetAtTime(Z&&Z.k===k?.9:0,t,.2)}
 if(!Z||m){RE.sig=0;return}
 const n=Math.floor(J.paso/PI);if(n!==RE.pas){RE.pas=n;if(J.v>.6&&!RE.s)re_pisada()}
 if(!RE.sig){RE.sig=t+1.5;RE.cp=t+7}if(RE.sig<t+.3){const a=RE_AC[RE.i++%RE_AC.length],d=6.4,s=RE.sig;a.forEach((q,i)=>{const f=220*Math.pow(2,q/12);if(Z.k==='cat'){re_tono(f,.011,1.1,d+1.2,1.6,s);re_tono(f*2,.005,1.3,d+1,1.6,s);if(i)re_tono(f*3,.0018,1.5,d+.8,1.5,s)}else{re_tono(f,.010,1.6,d+1.4,2.2,s,'triangle');if(i)re_tono(f*2.003,.004,2,d+1,2,s)}});RE.sig+=d}
 if(Z.k==='cat'&&RE.cp<t){re_campana(t);RE.cp=t+34+Math.random()*20}}
window.respeto={SAGRADO,enSagrado,RE,IG,re_banca,re_velas,ig_asiento,CTRL,get A(){return A},pisoPie,get bus(){return bus},alerta:()=>alerta(),get PO(){return PO},get TURNO(){return TURNO}};
