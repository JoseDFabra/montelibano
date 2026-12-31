/* ---- La Central (ca_): pedir en la barra o en la mesa, tomar, refrescarse, el mareo, la mesera, la gente y la musica. El local: 24-lacentral.js ---- */
if(!IC2.cerveza)IC2.cerveza=['#e8a020','#1d2a3a',new Path2D('M5 7.500a3 3 0 0 1 3.200-3.300 3.600 3.600 0 0 1 6.300.300A2.700 2.700 0 0 1 17 8.500h2.500a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H17V21H5zM17 10.500v5h2.500v-5zM7.300 11v7.500h1.600V11zM10.200 11v7.500h1.600V11zM13.100 11v7.500h1.600V11z'),'evenodd'];
const CA={si:null,t:0,D:6.4,k:null,esp:0,pidio:null,n:0,u:-999,mar:0,vez:0,tv:0,g:{},mz:null,dic:3};
/* id, nombre, precio, cuanto calor quita, que hace, lo que dice */
const CA_ME=[['cerveza','Cerveza fría',4000,.75,'Sudando de lo helada. Te baja bastante el calor',['¡Uf! Esta sí estaba en el polo','Con este calor, esto es medicina']],['michelada','Michelada',6000,.9,'Con limón, sal y hielo. Te baja casi todo el calor',['¡Erda, qué limón tan bravo!','La sal me peinó el bigote']],['gaseosa','Gaseosa fría',3000,.6,'Dulce y helada, sin mareo',['¡Dulcecita y con burbujas!','Se me subió el gas a la nariz']],['agua','Agua',2000,1,'Te quita todo el calor y el mareo',['Agua es agua, mi llave','¡Volví a nacer!']],['tinto','Tinto',1500,0,'Despierta y quita el mareo. El calor no',['Tinto con este sol: soy valiente','Ya veo una sola calle']],['picada','Picada',18000,.1,'Chorizo, yuca, carne y limón. Recupera un corazón',['¡El chorizo es mío, no miren!','Esto era pa cuatro, pero ajá']]];
const CA_D={mesera:['¿Qué te sirvo, mi amor? Hay fría y más fría','Siéntate, que el sol no se va a ir','Aquí el que llega sudando sale cantando'],barra:['La nevera trabaja más que yo','Fiado no hay, pero cuento sí','¡Eche, cierren esa nevera que se resfría!'],domino:['¡Me acuesto con la blanca!','Ese no sabe ni barajar','Paso… pero con dignidad','¡Cerré! Cuenten y lloren'],toma:['¿Viste el partido? Yo tampoco','Una y me voy. Eso dije ayer','¡Eche, pásale el limón a esta mesa!','Este calor no lo aguanta ni el ventilador'],gol:['¡GOOOL! ¿De quién fue?','¡Gol, gol! ¡Y yo mirando el celular!'],trae:['Aquí va, bien friíta','Con cuidado, que resbala de lo helada'],falta:['Con eso te alcanza pa mirar la nevera, mi vale']};
const ca_yo=t=>globo('ca',t,'yo',yo,2.05),ca_u=k=>CA_D[k][CA.vez++%CA_D[k].length];
const ca_loc=()=>{const F=ca_F(),X=J.x-F.x,Z=J.z-F.z,s=Math.sin(F.r),c=Math.cos(F.r);return[X*c-Z*s,X*s+Z*c,J.y-F.y0-CA_Y]};
/* 2 adentro, 1 en la terraza, 0 afuera */
const ca_en=()=>{if(Math.abs(J.x-ca_F().x)>40)return 0;const[a,b,y]=ca_loc();return Math.abs(y)>1.2||a<-5.9?0:a<10.5&&b>-14.7&&b<-7.4?2:a<13.3&&b>-10.3&&b<-.5?1:0};
const ca_pt=(a,b,g=0)=>{const F=ca_F(),q=F.w(a,b);return{x:q[0],z:q[1],a:F.r+g,y:F.y0+CA_Y}};
const ca_libre=()=>jug&&!pausa&&!ESC&&!RO.on&&!GIM.on&&!SF.on&&J.pie&&!J.cae&&!SA.aire&&cartonDe()<0;
const ca_dice=(rol,k,al)=>{const p=GE.find(p=>p.g&&p.g.ca===rol&&p.m.visible);if(p)globo('ca'+p.g.i,ca_u(k),p.mu?'m':'h',p.m,al||2)};
/* ---- gente ---- */
const ca_ge=[];CA_G.forEach(([a,b,g,rol,o,al],i)=>{if(BAJO&&(i===4||i===7||i===9))return;const q=ca_pt(a,b,g),v={x:q.x,z:q.z,a:q.a,q:'lacentral',ca:rol,al,ny:q.y,i:3400+i,o:Object.assign({azar:i*13},o)};v.op=gvO(v);ca_ge.push(v)});GEV.unshift(...ca_ge);
/* si el cupo de gente esta lleno, quien este mas lejos le cede el puesto a la gente del bar */
let ca_n=0;function ca_turno(dt){if((ca_n-=dt)>0)return;ca_n=.5;if(!ca_ge.some(g=>!g.p)||GE.length<(BAJO?26:60))return;let m=null,e=24;for(const p of GE){if(!p.g||gv_si(p.g)||p.g.ca||p.g.p!==p)continue;const d=Math.hypot(p.x-J.x,p.z-J.z);if(d>e){e=d;m=p}}if(m){S.remove(m.m);GE.splice(GE.indexOf(m),1);m.g.p=null}}
/* asientos del jugador, por donde se para y el camino de la mesera */
const CA_AS=CA_SI.map(([a,b,g,sale,ca,me])=>{const s=ca_pt(a,b,g);s.sale=ca_pt(...sale);s.ca=ca.map(([u,v])=>{const p=ca_pt(u,v);return[p.x,p.z]});s.me=ca_pt(...me);return s});
/* ---- lo que se tiene en la mano: origen donde agarra, +y hacia el pico ---- */
function ca_trago(k){const V='#7a3d12',go=(L,r,y0,y1)=>{for(let i=0;i<11;i++){const g=i*2.4,y=y0+(y1-y0)*((i*7)%11)/10;L.push([box(.008,.012,.008),'#eaf7fb',Math.sin(g)*r,y,Math.cos(g)*r])}return L};
 if(k==='michelada')return une(go([[cyl(.05,.042,.17,12),'#e8982a',0,.01],[cyl(.054,.052,.022,12),'#c9281f',0,.105],[cyl(.05,.05,.03,12),'#fff3d6',0,.1],[cyl(.04,.04,.012,10).rotateX(1.4),'#7fb83a',.045,.135],[cyl(.006,.006,.16,5),'#f4f1ea',-.02,.15,0,.1,0,.2]],.05,-.06,.08));
 if(k==='tinto')return une([[cyl(.042,.03,.08,12),'#f4f1ea'],[cyl(.036,.036,.006,12),'#2a140a',0,.04],[box(.014,.045,.03),'#f4f1ea',.05]]);
 if(k==='picada'){const L=[[cyl(.15,.12,.025,14),'#f4f1ea']];for(let i=0;i<9;i++){const g=i*2.4,r=.03+.09*(i%3)/2;L.push([box(.05,.03,.035),['#8a3a1c','#f0dc9a','#6b3018'][i%3],Math.sin(g)*r,.028,Math.cos(g)*r,0,g])}L.push([cyl(.025,.025,.012,8),'#7fb83a',.02,.05]);return une(L)}
 const[c,e,t]=k==='agua'?['#a8dcef','#2f7fb0','#f4f1ea']:k==='gaseosa'?['#b8241c','#f4c23a','#f4f1ea']:[V,'#f4e6c0','#ffd23a'];return une(go([[cyl(.034,.034,.15,12),c,0,-.01],[cyl(.0355,.0355,.06,12),e,0,-.01],[cyl(.014,.034,.05,12),c,0,.09],[cyl(.013,.014,.055,10),c,0,.14],[cyl(.0155,.0155,.012,10),t,0,.168]],.0355,-.08,.06))}
const ca_mat=new T.MeshLambertMaterial({vertexColors:true});
const ca_vaso=(k,m)=>{const g=CA.g[k]||(CA.g[k]=ca_trago(k)),q=m._ca||(m._ca=new T.Mesh(g,ca_mat));q.geometry=g;q.visible=true;if(q.parent!==m.cuerpo)m.cuerpo.add(q);return q};
/* s: 0 en el pecho, 1 en la boca. sen: sentado */
function ca_mano(m,k,s,w,sen){const q=ca_vaso(k,m),d=sen?-.36:0,v=k==='michelada'||k==='tinto',x=-.12+.11*s,y=1.16+d+(v?.27:.31)*s,z=.33-(v?.15:.11)*s;if(k==='picada'){q.position.set(.13,1.06+d,.31);q.rotation.set(0,0,0);m.manos([-.02-.02*s,1.1+d+.33*s,.33-.15*s],[.15,1.02+d,.28],w,.06);return}q.position.set(x,y,z);q.rotation.set((v?-.75:-1.3)*s,0,.05);m.manos([x-.035,y-.03,z-.03],null,w,-.1*s)}
/* ---- pedir ---- */
const ca_barra=()=>{if(ca_en()!==2||CA.t>0||CA.esp>0||CA.si)return false;const[a,b]=ca_loc();return b<-10.9&&b>-12.5&&a>-3.7&&a<2.7},ca_silla=()=>CA.si||CA.t>0||!ca_en()?null:CA_AS.find(s=>Math.hypot(s.x-J.x,s.z-J.z)<1.45)||null;
function ca_pide(){const en=CA.si,l=cl(ca_loc()[0],-1.6,1),s=en||ca_pt(l,-11.8,Math.PI),no=()=>false;ca_dice('mesera','mesera');
 abreTienda({titulo:'La Central',sitio:{x:s.x,z:s.z,a:s.a},secciones:[{n:'Carta',foco:'cuerpo',items:CA_ME.map(q=>({id:q[0],n:q[1],d:q[4],precio:q[2]}))}],verbo:'Pedir',exito:'',nota:'',tiene:no,puesto:no,prueba(){},falta(){ca_dice('mesera','falta')},cierra(){},
  pone(_,id){const q=CA_ME.find(m=>m[0]===id);setTimeout(()=>{cierraTienda();aviso(q[1]+' por '+cop(q[2]),'bien');if(en){CA.pidio=q;CA.esp=9;CA.mz={s:en,i:0,v:1}}else ca_toma(q)},30)}})}
function ca_toma(q){CA.k=q;CA.t=CA.D;CA.c0=calor;if(q[0]==='tinto'||q[0]==='picada')bip(520,.08);else ca_son('abre')}
function ca_son(k){if(!A||mudo)return;const t=A.currentTime,n=k==='abre'?.22:.16,b=A.createBuffer(1,A.sampleRate*n|0,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**2;const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=b;f.type=k==='abre'?'highpass':'lowpass';f.frequency.value=k==='abre'?3200:420;g.gain.value=k==='abre'?.09:.16;s.connect(f);f.connect(g);g.connect(A.destination);s.start(t);if(k==='abre'){bip(2100,.05,'sine');setTimeout(()=>bip(2750,.09,'sine'),60)}else for(const u of[0,.13]){const o=A.createOscillator(),v=A.createGain();o.frequency.setValueAtTime(210,t+u);o.frequency.exponentialRampToValueAtTime(110,t+u+.1);v.gain.setValueAtTime(.12,t+u);v.gain.exponentialRampToValueAtTime(.001,t+u+.11);o.connect(v);v.connect(A.destination);o.start(t+u);o.stop(t+u+.12)}}
/* tres sorbos: fraccion en la boca */
const ca_sorbo=t=>{const u=((t-.9)%1.8+1.8)%1.8;return t<.9||t>6.2?0:ss(u/.35)*ss((1.35-u)/.35)};
function ca_bebe(dt){if(CA.t<=0)return;const a=CA.D-CA.t;CA.t-=dt;const b=CA.D-CA.t,q=CA.k;for(const s of[1.35,3.15,4.95])if(a<s&&b>=s){ca_son('traga');calor=Math.max(0,calor-q[3]/3);if(q[0]==='agua'&&s>4)calor=0;tCal=0}
 if(CA.t>0&&!J.cae&&J.pie&&!ESC)return;const listo=CA.t<=0;CA.t=0;if(yo._ca)yo._ca.visible=false;if(!listo)return;ca_yo(q[5][CA.vez++%q[5].length]);
 if(q[0]==='picada'){if(vidas<4){vidas++;tCura=0;pintaVidas()}gi_suma(.04,0)}else if(q[0]==='gaseosa')gi_suma(.01,0);
 if(q[0]==='agua'||q[0]==='tinto'){CA.n=0;if(CA.mar>0){CA.mar=0;aviso('Se te pasó el mareo','bien')}}
 else if(q[0]==='cerveza'||q[0]==='michelada'){if(reloj-CA.u>150)CA.n=0;CA.u=reloj;if(++CA.n>=3){CA.n=0;CA.mar=40;setTimeout(()=>{ca_yo('¡Erda! ¿Quién está moviendo el piso?');aviso('Tres seguidas: toma agua o un tinto','info')},1800)}}guarda()}
/* ---- sentarse ---- */
function ca_fija(){const s=CA.si;Object.assign(J,{x:s.x,z:s.z,a:s.a,y:s.y,v:0})}
function ca_sienta(s){CA.si=s;CA.sm=0;ca_fija();ca=J.a;bip(300,.06,'sine');ca_pide()}
function ca_para(){const s=CA.si;CA.si=null;if(CA.esp>0&&CA.pidio){G.plata+=CA.pidio[2];guarda();aviso('Te devolvieron la plata del pedido','info')}CA.esp=0;CA.pidio=null;CA.mz=CA.mz&&{...CA.mz,v:-1};if(s&&!J.cae&&J.pie){J.x=s.sale.x;J.z=s.sale.z;J.y=piso(J.x,J.z);J.v=0;SA.ok=0}}
LOOK_FN.push(q=>{if(q._cs)return;q._cs=1;const h=q.quieto;q.quieto=(...a)=>{h(...a);if(CA.si&&q===yo&&!J.cae){bb_sienta(q,.52);if(!(CA.t>0))q.manos([-.13,.86,.36],[.13,.86,.36],1,0)}return q}});
{const f=gi_accion;gi_accion=()=>!ca_libre()?f():CA.si?(CA.t>0||CA.esp>0?'':'Pedir'):ca_barra()?'Pedir':ca_silla()?'Sentarse':f();
 const u=usar;usar=function(){if(ca_libre()){if(CA.si){if(!(CA.t>0||CA.esp>0))ca_pide();return}if(!cercaM()){if(ca_barra())return ca_pide();const s=ca_silla();if(s)return ca_sienta(s)}}u()};
 const p=pega;pega=function(){if(CA.si||ca_en()===2){aviso('Aquí se viene a refrescarse, no a pelear','info');return}p()};const s=salta;salta=function(){if(CA.si){if(!(CA.t>0))ca_para();return}s()};
 /* con tragos no se maneja */const t=toma;toma=function(v){if(CA.mar>0){aviso('Con tragos no se maneja, mi llave','mal');ca_yo('Mejor espero… o me tomo un tinto');bip(170,.2);return}t(v)};
 const g=gz_cam;gz_cam=function(y){y=g(y);const e=J.pie?ca_en():0;return e===2?Math.min(y,ca_F().y0+CA_Y+2.75):e?Math.min(y,J.y+2.15):y}}
/* ---- mesera, tomadores y domino ---- */
{const f=hace;hace=function(p,dt){const g=p.g;if(!g.ca)return f(p,dt);const m=p.m,t=reloj+g.i*1.9,r=g.ca;
 if(r==='mesera'){let v=0;const M=CA.mz;if(M){const L=M.s.ca,d=L[M.i];if(d){const X=d[0]-p.x,Z=d[1]-p.z,D=Math.hypot(X,Z);if(D<.12)M.i+=M.v;else{v=Math.min(1.9,D/dt);p.x+=X/D*v*dt;p.z+=Z/D*v*dt;p.a+=angd(Math.atan2(X,Z),p.a)*Math.min(1,dt*8);m.position.x=p.x;m.position.z=p.z}}else if(M.v>0){p.a+=angd(Math.atan2(M.s.me.x-p.x,M.s.me.z-p.z),p.a)*Math.min(1,dt*8);if(CA.esp>0&&CA.pidio)ca_entrega();M.w=(M.w||0)+dt;if(M.w>1.3){M.v=-1;M.i=L.length-1}}else CA.mz=null}else p.a+=angd(g.a,p.a)*Math.min(1,dt*4);
  m.rotation.y=p.a;p.f+=v*dt*2.4;v?m.anda(p.f,v):m.quieto(t);const lle=M&&M.v>0&&CA.pidio;if(lle){const q=ca_vaso(CA.pidio[0],m);q.position.set(-.2,1.32,.38);q.rotation.set(0,0,0);m.manos([-.2,1.2,.34],null,1,0)}else{if(m._ca)m._ca.visible=false;if(!v){const k=.5+.5*Math.sin(t*1.7);m.manos([-.13-.06*k,1.06,.28],[.13,1.06+.03*k,.28],1,.05)}}}
 else{m.rotation.y=p.a;m.quieto(t);if(g.al)bb_sienta(m,g.al);if(r==='barra'){const k=.5+.5*Math.sin(t*2.6);m.manos([-.05-.08*k,1.16,.36],[.1,1.18,.34],1,.16)}
  else if(r==='toma')ca_mano(m,g.i%3===1?'michelada':'cerveza',ss(Math.sin(t*.55)*5-3.6),1,!!g.al&&g.al<.6?1:0);
  else{const k=ss(Math.sin(t*.8)*4-2.4);m.manos([-.1+.08*k,.84+.02*Math.sin(t*3),.38+.12*k],[.12,.84,.36],1,.14)}}
 if((p.dt=(p.dt===undefined?3+g.i%9*2.3:p.dt)-dt)<=0){p.dt=21+(g.i*7)%13;if(jug&&!pausa&&!ESC&&!RO.on&&ca_en()&&Math.hypot(p.x-J.x,p.z-J.z)<9&&!(r==='mesera'&&CA.mz))globo('ca'+g.i,ca_u(r),p.mu?'m':'h',m,g.al?1.65:2)}}}
function ca_entrega(){const q=CA.pidio;CA.esp=0;CA.pidio=null;ca_dice('mesera','trae');if(CA.si)ca_toma(q)}
/* ---- musica propia: un vals de cantina, bajo, guitarra y requinto; se oye bajito desde la calle ---- */
const CA_MU={g:null,t:0,i:0},CA_AC=[0,0,7,7,7,7,0,0,5,5,0,0,7,7,0,0],CA_ML=[24,28,31,33,0,31,29,28,26,28,0,0,23,26,29,32,0,29,28,26,23,24,0,0,29,33,36,38,0,36,36,33,31,28,0,0,26,28,29,32,31,29,28,23,26,24,0,0];
function ca_musica(){if(!A)return;const M=CA_MU,F=ca_F(),d=Math.hypot(J.x-F.x,J.z-F.z),e=ca_en(),de=d<34;if(!M.g){if(!de)return;M.g=A.createGain();M.g.gain.value=0;M.f=A.createBiquadFilter();M.f.type='lowpass';M.g.connect(M.f);M.f.connect(A.destination)}
 M.g.gain.setTargetAtTime(de&&!mudo&&!pausa&&!ESC?e===2?.17:e?.11:.055*cl(1-d/34,0,1):0,A.currentTime,.5);M.f.frequency.setTargetAtTime(e===2?2600:e?1700:700,A.currentTime,.4);if(!de){M.t=0;return}if(M.t<A.currentTime)M.t=A.currentTime+.06;
 const n=k=>110*Math.pow(2,k/12),no=(ty,f,v,d,t)=>{const o=A.createOscillator(),q=A.createGain();o.type=ty;o.frequency.value=f;q.gain.setValueAtTime(.0001,t);q.gain.linearRampToValueAtTime(v,t+.012);q.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(q);q.connect(M.g);o.start(t);o.stop(t+d+.03)};
 for(let z=0;M.t<A.currentTime+.18&&z<4;z++){const i=M.i++%48,c=CA_AC[i/3|0],q=i%3,t=M.t,v=(M.i/48|0)%2,m=CA_ML[i];if(!q)no('triangle',n((i/3|0)%2&&c!==5?c-5:c-(c>5?12:0)),.5,.5,t);else for(const k of c===7?[7,11,14]:c?[5,8,12]:[0,3,7])no('triangle',n(12+k),.1,.24,t+.012*(k%5));if(m){no('sawtooth',n(m+(v?0:12)),.07,.42,t);no('triangle',n(m+(v?3:15)-(m%12===11||m%12===8?0:0)),.05,.34,t)}M.t+=.3}}
/* ---- cada cuadro ---- */
{const f=paso;paso=function(dt){if(CA.si)ca_fija();f(dt);const F=ca_F(),d=Math.hypot(J.x-F.x,J.z-F.z);ca_musica();
 if(CA.mar>0&&!ESC&&!RO.on){const a=CA.mar;CA.mar-=dt;if(J.pie&&!CA.si&&J.v>.6)J.a+=Math.sin(reloj*1.7)*.35*dt;if(a>22&&CA.mar<=22)ca_yo('Yo no estoy mareado, el pueblo está bailando');if(CA.mar<=0){CA.mar=0;aviso('Ya se te pasó el mareo','bien')}}
 if(d<32)ca_turno(dt);if(d<26){if(CA_TV.m&&(CA.tv-=dt)<=0){const g=CA_TV.gol;ca_partido(Math.min(.2,.1-CA.tv));CA.tv=.1;if(CA_TV.gol>0&&!(g>0)&&ca_en())ca_dice('toma','gol',1.65)}}lb_cuadro(dt,d);
 if(RO.on)return;if(CA.si){if(J.cae||!J.pie||ESC)ca_para();else{CA.sm=!(CA.t>0)&&Math.hypot(CTRL.x,CTRL.y)>.4?CA.sm+dt:0;ca_fija();if(CA.sm>.18)ca_para()}}
 if(CA.esp>0&&(CA.esp-=dt)<=0){CA.esp=0;if(CA.pidio)ca_entrega()}ca_bebe(dt)};
 const m=matrices;matrices=function(){if(CA.t>0&&!RO.on&&!ESC&&J.pie){const a=CA.D-CA.t;ca_mano(yo,CA.k[0],ca_sorbo(a),ss(a*3)*ss(CA.t*3),!!CA.si)}
  if(CA.mar>0&&jug&&!pausa&&!RO.on&&!ESC&&!GIM.on){const k=ss(CA.mar/4)*ss((40-CA.mar)/2);cam.rotateZ(Math.sin(reloj*1.15)*.085*k);cam.rotateX(Math.sin(reloj*.83)*.022*k);cam.position.y+=Math.sin(reloj*1.6)*.05*k}m()}}
window.lacentral={CA,LC,CA_ME,CA_AS,CA_TV,ca_F,ca_en,ca_loc,ca_pt,ca_pide,ca_toma,ca_sienta,ca_para,ca_barra,ca_silla,yo:()=>yo};
