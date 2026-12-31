/* ---- cortarse el pelo y tatuarse (bb_): gente del local, panel, escena de cine y musica. Locales: 24-barberias.js. Peinados y tatuajes: 57-look.js ---- */
const BB_DI={
 entra:['¡Ajá, llegó el cliente! Siéntate, que esa cabeza está pidiendo auxilio','¡Eche! ¿Quién te hizo eso? No, no me digas','Dale, mi vale, que hoy la cuchilla amaneció inspirada','Siéntate, que en diez minutos sales con novia'],
 corta:['Quieto, quieto, que si estornudas sales calvo','Tú tranquilo, que yo aprendí con un coco','¡Uf! Aquí adentro había hasta un nido','No mires todavía, que falta el visaje'],
 fin:['¡Mírate, pues! Ni tu mamá te va a conocer','¡Quedaste pa’ la foto de la cédula!','Con ese corte ya no pagas entrada','¡Erda, me superé! Cuida eso'],
 falta:['Con esa plata te corto media cabeza','Haz una carrera y vuelve, que aquí te espero'],
 rato:['¿Viste el partido? Yo tampoco, pero opino','El que se corta solo tiene un tonto por barbero','Aquí se corta el pelo y se arregla el país','Hoy no fío, mañana sí'],
 cliente:['Un poquito más arriba… ¡ahí no!','¿Eso rojo es la capa o soy yo?','Yo solo dije las punticas']};
const BB_TA={
 entra:['Bienvenido. ¿Qué va a ser: valiente o con nombre?','Pasa, pasa. Lo que duele es la segunda vez que preguntas si duele','¿Primera vez? Piensa en algo bonito'],
 corta:['Respira, que ni siquiera he empezado','Eso que suena es la máquina. Bueno, y tú','Si lloras no le cuento a nadie. Mentira, sí cuento','Quietecito, que esto no trae borrador'],
 fin:['¡Listo! No lo rasques ni aunque te lo pida','¡Eso quedó pa’ museo!','Ahora sí: con sol, sombrero y juicio'],
 falta:['La tinta no fía, mi vale','Junta la platica y te lo aparto'],
 rato:['Una vez tatué «Mañana dejo de fumar». Ya va por el tercer retoque','El bocachico es el más pedido. Después, el arrepentimiento'],cliente:['Yo vine por una mariposa y voy por la segunda manga']};
const bb_d=(G,k)=>{const L=(G.tatu?BB_TA:BB_DI)[k],q=G.u=G.u||{};q[k]=((q[k]===undefined?G.x|0:q[k])+1)%L.length;return L[Math.abs(q[k])%L.length]};
/* ---- la gente del local ---- */
BQ.forEach((G,j)=>G.gen.forEach((q,i)=>{const g={x:q.x,z:q.z,a:q.a,q:'barberia',rol:q.rol,bq:G,i:3000+j*10+i,o:Object.assign({mujer:false,pantalon:'#2f4a6d',azar:j*7+i},q.o)};g.op=gvO(g);GEV.push(g)}));
const bb_sienta=(m,y)=>{const e=1/m.cuerpo.scale.x,H=gi_fija(m,{c:[-.06,0,0],t:[-.04,0,0],h:[.06,0,0],md:[-1.45,.13],mi:[-1.45,.13],rd:1.28,ri:1.28,bd:[-.42,.16],bi:[-.42,.16],cd:1.05,ci:1.05});H[0].position.set(0,y*e,-.02);return H};
const bb_maq=()=>new T.Mesh(gz_g('bqm',()=>[[box(.045,.15,.04),'#17181b'],[box(.05,.03,.045),'#e8b83a',0,-.03],[box(.05,.025,.018),'#c9ced1',0,-.09,.008]]),mat);
const bb_agu=()=>new T.Mesh(gz_g('bqa',()=>[[box(.03,.06,.05),'#c9ced1',0,.03],[cyl(.011,.014,.1,6),'#17181b',0,-.05],[cyl(.003,.003,.05,4),'#e8ecee',0,-.12],[box(.02,.02,.07),'#d8342b',0,.07]]),mat);
const bb_enMano=(m,p)=>{p.position.set(0,-.4,.045);p.rotation.set(-.9,0,0);m.huesos[5].add(p);return p};
{const f=hace;hace=function(p,dt){const g=p.g,G=g.bq;if(!G)return f(p,dt);const m=p.m,t=reloj+g.i*1.3;if(ESC&&ESC.lk&&ESC.c===m)return;m.rotation.y=p.a;
 if(g.rol==='cliente'||g.rol==='espera'){m.quieto(t);bb_sienta(m,g.rol==='cliente'?.69:.56);if(g.rol==='cliente'&&!p.capa){p.capa=bb_capa();m.cuerpo.add(p.capa)}m.huesos[2].rotation.y+=.12*Math.sin(t*.5)}
 else{const cer=Math.hypot(J.x-p.x,J.z-p.z)<3.6&&bq_en(G)&&!RO.on;p.a+=angd(g.rol!=='corta'&&cer?Math.atan2(J.x-p.x,J.z-p.z):g.a,p.a)*Math.min(1,dt*4);m.quieto(t);if(g.rol==='corta'){if(!p.pr)p.pr=bb_enMano(m,bb_maq());const u=Math.sin(t*2.1),v=Math.sin(t*.7);m.manos([-.02+.09*v,1.45+.05*u,.43],[.14,1.43,.4],1,.16)}}
 if(g.rol!=='espera'&&(p.dt=(p.dt===undefined?3+g.i%5:p.dt)-dt)<=0){p.dt=13+(g.i*7)%9;if(jug&&!pausa&&!ESC&&!RO.on&&bq_en(G)&&!G.calla)globo('bq'+g.i,bb_d(G,g.rol==='cliente'?'cliente':'rato'),p.mu?'m':'h',m,g.rol==='cliente'?1.72:2)}}}
/* ---- capa de barberia y pelo que cae ---- */
const bb_capa=()=>new T.Mesh(ge_geo('bqcapa',t=>{t.tono=(x,y,z)=>1+.1*Math.sin(Math.atan2(z-.12,x)*9);const c='#1f3f8a',R=[[1.235,-.012,.062,.058],[1.21,-.01,.1,.085],[1.15,.0,.215,.14],[1.02,.04,.265,.2],[.88,.1,.29,.27],[.8,.19,.3,.37],[.66,.24,.31,.38],[.5,.25,.33,.38]];t.tubo(R.map((r,i)=>[0,r[0],r[1],r[2],r[3],i===0?'#ffc928':i===7?'#ffc928':c]),{n:18,hor:-1,fijo:1,min:12,f:(p,an)=>{const k=1+.045*ss((1.05-p[1])/.3)*Math.sin(an*9);p[0]*=k;p[2]*=k;if(p[2]<-.16)p[2]=-.16}})}),bb_mc);
const bb_mc=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
const bb_pel=[];
/* ---- la silla mas cercana ---- */
let bb_s=null;
function bb_cerca(){bb_s=null;if(!J.pie||J.cae||SA.aire||ESC||GIM.on||RO.on||typeof miCerca==='function'&&miCerca())return null;for(const G of BQ)if(Math.abs(G.x-J.x)<9&&Math.abs(G.z-J.z)<9&&bq_en(G)&&Math.hypot(G.sil.x-J.x,G.sil.z-J.z)<2.4){bb_s=G;break}return bb_s}
{const f=gi_accion;gi_accion=()=>{const G=bb_cerca();return G?G.tatu?'Tatuarme':'Sentarme':f()};
 const u=usar;usar=function(){if(jug&&!pausa&&!ESC&&!RO.on&&cartonDe()<0&&bb_cerca())return bb_llega(bb_s);u()}}
const bb_jefe=G=>{const p=GE.find(p=>p.g&&p.g.bq===G&&(p.g.rol==='barbero'||p.g.rol==='tatuador'));if(p)return p.m;if(!G.yo2){const q=G.gen[0];G.yo2=gePersona(q.o);G.yo2.position.set(q.x,q.y,q.z);S.add(G.yo2)}G.yo2.visible=true;return G.yo2};
/* ---- escena: usa ESC (45: barras de cine, tocar para saltar) con lk:1 ---- */
const BB_Z={brazoD:[-.215,1.0,0,-1,-.25],brazoI:[.215,1.0,0,1,-.25],anteD:[-.21,.8,.19,-1,.25],anteI:[.21,.8,.19,1,.25],pecho:[0,1.09,.12,.12,1],espalda:[0,1.03,-.13,-.12,-1],cuello:[.05,1.25,-.05,.6,-.8],piernaD:[-.12,.4,.4,-1,-.35],piernaI:[.12,.4,.4,1,-.35]};
function bb_escena(k,G,dur,o,fin){const c=bb_jefe(G),s=G.sil;J.v=0;const E=ESC=Object.assign({lk:1,k,G,c,t:0,dur,fin,fov:cam.fov,ya:0,di:0,x:s.x,z:s.z,a:s.a,y:G.y,x0:J.x,z0:J.z,a0:J.a,cp:c.position.clone(),cr:c.rotation.y},o||{});J.x=s.x;J.z=s.z;J.a=s.a;J.y=G.y;SA.ok=0;yo.visible=true;yo.cuerpo.rotation.set(0,0,0);TURNO.cola.length=0;$('esc').classList.add('cine');CTRL.suelta();CTRL.activo=false;audio();
 if(!G.tatu){E.capa=bb_capa();yo.cuerpo.add(E.capa)}E.pr=bb_enMano(c,G.tatu?bb_agu():bb_maq());E.pr.visible=k!=='llega';return E}
/* rehacer al jugador en plena escena */
const bb_rehace=()=>{const E=ESC;ESC=null;aplicaLook();ESC=E;if(E&&E.capa)yo.cuerpo.add(E.capa);yo.visible=true;if(E){yo.position.set(E.x,E.y,E.z);yo.rotation.y=E.a}};
{const f=finEscena;finEscena=function(){const E=ESC;if(!E||!E.lk)return f();if(E.k==='hace'&&!E.ya)bb_cambia(E);ESC=null;if(E.capa&&E.capa.parent)E.capa.parent.remove(E.capa);if(E.pr.parent)E.pr.parent.remove(E.pr);for(const m of bb_pel)m.visible=false;bb_zum(0);E.c.position.copy(E.cp);E.c.rotation.y=E.cr;if(E.G.yo2&&E.c===E.G.yo2)E.c.visible=true;$('esc').classList.remove('cine');cam.fov=E.fov;cam.updateProjectionMatrix();const l=E.G.lib;Object.assign(J,{x:l.x,z:l.z,a:l.a,v:0});J.y=piso(J.x,J.z);SA.ok=0;ca=J.a;yo.quieto(reloj);vista();CTRL.activo=!pausa;if(CTRL.pc&&E.k==='hace')CTRL.captura();E.fin&&E.fin()};
 addEventListener('keydown',e=>{if(ESC&&ESC.lk&&!pausa&&!e.repeat&&['KeyE','Space','Enter','Escape'].includes(e.code)){e.preventDefault();e.stopImmediatePropagation();saltaEscena()}},true);
 const g=pasoEscena;pasoEscena=function(dt){ESC.lk?bb_paso(dt):g(dt)}}
LOOK_FN.push(q=>{if(q._bb)return;q._bb=1;const h=q.quieto;q.quieto=(...a)=>{h(...a);if(ESC&&ESC.lk&&q===yo)bb_posa(q);return q}});
function bb_posa(m){const E=ESC,H=bb_sienta(m,E.G.tatu?.72:.69);if(E.G.tatu)for(let i=3;i<5;i++){H[i].rotation.x=-.3;H[i+2].rotation.x=-.55}H[2].rotation.y=0;if(E.k==='hace'){if(E.G.tatu){const w=ss((E.t-1.2)/.4)*(1-E.w);H[2].rotation.x+=.05+.05*w*Math.sin(E.t*31);H[2].rotation.y=w*(E.zo[3]>0?.5:-.5)}else H[2].rotation.x+=.16*(1-E.w)}}
function bb_cambia(E){E.ya=1;E.w=1;if(E.hazlo)E.hazlo();bb_rehace()}
function bb_paso(dt){const E=ESC,t=E.t+=dt,G=E.G,c=E.c,s=Math.sin(E.a),o=Math.cos(E.a),W=(u,y,v)=>[E.x+u*o+v*s,E.y+y,E.z-u*s+v*o],r=(a,b)=>ss((t-a)/(b-a));E.w=E.ya?1:0;trafico(dt);gente(dt);pasoVida(dt);yo.visible=true;c.visible=true;let S_;
 const pone=(u,v,mu,mv,y=0)=>{const p=W(u,0,v);c.position.set(p[0],E.y+y,p[2]);const q=W(mu,0,mv);c.rotation.y=Math.atan2(q[0]-p[0],q[2]-p[2])};
 if(E.k==='llega'){pone(.62,-.5,0,.1);c.quieto(reloj);if(t>.35&&!E.di){E.di=1;habla([c.aspecto.mu?'m':'h',bb_d(G,'entra')],'',4)}c.saluda(cl((t-.5)/1.6,0,1));S_=[[0,9,[-.95,1.5,.98],[-.55,1.42,1.1],[.12,1.24,-.1],54]]}
 else if(!G.tatu){const cor=1-r(4.1,4.5),u=Math.sin(t*3.1),v=Math.sin(t*1.7);pone(.44-.5*r(1.7,2.3),-.44-.06*r(1.7,2.3),0,0);c.quieto(reloj);c.manos([-.06+.08*v,1.45+.07*u,.4],[.13,1.42,.38],cor,.18*cor);E.pr.visible=cor>.1;bb_zum(cor>.3?1:0,118+16*u);
  if(t>.8&&!E.di){E.di=1;habla([c.aspecto.mu?'m':'h',bb_d(G,'corta')],'',3)}if(!E.ya&&t>3.9)bb_cambia(E);if(t>4.7&&E.di<2){E.di=2;bip(880);setTimeout(()=>bip(1180),110);habla([c.aspecto.mu?'m':'h',bb_d(G,'fin')],'',3)}
  /* mechones */if(!bb_pel.length)for(let i=0;i<14;i++){const m=new T.Mesh(gz_g('bqp',()=>[[box(.022,.006,.012),'#1f1611']]),mat);m.visible=false;S.add(m);bb_pel.push(m)}bb_pel.forEach((m,i)=>{const k=((t*1.1+i*.37)%1),on=t>.9&&t<4.2;m.visible=on;if(on){const p=W(-.12+.035*(i%8)+.05*Math.sin(i*3+t),1.42-.9*k*k,-.13-.012*(i%6));m.position.set(...p);m.rotation.set(t*5+i,i,t*4)}});
  const an=PI*(1.12-1.0*r(4.3,6.9)),R=1.2;S_=[[0,1.7,[-1.0,1.5,.85],[-.75,1.45,.95],[0,1.32,-.1],44],[1.7,3.1,[-.75,1.62,-.95],[-.5,1.6,-1.1],[.02,1.38,0],30],[3.1,4.05,[-.95,1.36,.12],[-.95,1.42,-.25],[0,1.37,-.02],30],[4.05,99,[Math.sin(an)*-R,1.52,Math.cos(an)*R],[Math.sin(an)*-R,1.52,Math.cos(an)*R],[0,1.32,0],36]]}
 else{const z=E.zo,l=Math.hypot(z[3],z[4]),nx=z[3]/l,nz=z[4]/l,cor=1-r(4.2,4.6),D=.58;pone(z[0]+nx*D,z[2]+nz*D,z[0],z[2]);c.quieto(reloj);const H=gi_fija(c,{c:[.18,0,0],t:[.2,0,0],h:[.25,0,0],md:[-1.4,.3],mi:[-1.4,.3],rd:1.4,ri:1.4});H[0].position.set(0,.56/c.cuerpo.scale.x,-.12);const u=Math.sin(t*2.3)*.025;c.manos([-.015+u,z[1]+.1+.02*Math.sin(t*3.7),D-.16],[.12,z[1]+.03,D-.15],1,0);E.pr.visible=cor>.1;E.pr.rotation.x=-.7;bb_zum(t>1.1&&cor>.3?1:0,92+5*Math.sin(t*9));
  if(t>.7&&!E.di){E.di=1;habla([c.aspecto.mu?'m':'h',bb_d(G,'corta')],'',3)}if(!E.ya&&t>4)bb_cambia(E);if(t>4.6&&E.di<2){E.di=2;bip(880);setTimeout(()=>bip(1180),110);habla([c.aspecto.mu?'m':'h',bb_d(G,'fin')],'',3)}if(t>4.3)c.position.add(new T.Vector3(...W(0,0,0)).sub(new T.Vector3(...W(-nx*.5-nz*.5,0,-nz*.5+nx*.5))).setY(0).multiplyScalar(r(4.3,4.9)));
  const la=nx*.4>0?1:-1,q=(g,R,y)=>{const a=Math.atan2(nx,nz)+g;return[z[0]+Math.sin(a)*R,y,z[2]+Math.cos(a)*R]},P=[z[0],z[1],z[2]];S_=[[0,1.6,q(-.95*la,1.35,1.55),q(-.8*la,1.2,1.5),[0,1.05,.05],48],[1.6,4,q(-.85*la,.72,z[1]+.28),q(-.62*la,.62,z[1]+.24),P,34],[4,99,q(-.25*la,.6,z[1]+.05),q(.12*la,.95,z[1]+.1),P,36]]}
 const q=S_.find(q=>t<q[1])||S_[S_.length-1],e=ss((t-q[0])/(Math.min(q[1],E.dur)-q[0])),A_=W(...q[2]),B=W(...q[3]);cam.position.set(...A_.map((v,i)=>v+(B[i]-v)*e));cam.lookAt(...W(...q[4]));if(cam.fov!==q[5]){cam.fov=q[5];cam.updateProjectionMatrix()}flecha.visible=haz.visible=false;if(t>=E.dur)finEscena()}
/* zumbido de la maquina */
let bb_o=null;function bb_zum(on,f=118){if(!A)return;if(!bb_o){if(!on)return;const o=A.createOscillator(),g=A.createGain(),l=A.createBiquadFilter();o.type='sawtooth';l.type='lowpass';l.frequency.value=900;g.gain.value=0;o.connect(l);l.connect(g);g.connect(A.destination);o.start();bb_o={o,g}}bb_o.o.frequency.setTargetAtTime(f,A.currentTime,.04);bb_o.g.gain.setTargetAtTime(on&&!mudo&&!pausa?.035:0,A.currentTime,.03)}
/* ---- llegar, sentarse y escoger ---- */
function bb_llega(G){G.calla=1;bb_escena('llega',G,2.5,{},()=>G.tatu?bb_tatus(G):bb_cortes(G))}
const bb_sig=()=>JSON.stringify([lk_v(),LK.sin,LK.desn,ro_lleva('cab')]);let bb_ult='';
const bb_ve=()=>{const s=bb_sig();if(s!==bb_ult){bb_ult=s;aplicaLook()}else lk_tinta()};
const bb_cierra=G=>()=>{LK.pr=null;LK.sin=LK.desn=0;bb_ve();G.calla=0};
const bb_lib=G=>({x:G.lib.x,z:G.lib.z,a:G.lib.a});
function bb_cortes(G){const mu=G===G&&window.juego.G.s==='m',P=LK_PELO[mu?'m':'h'],b0=P[0][0],it=(L,k)=>L.map(q=>({id:q[0],n:q[1],d:q[2],precio:q[3],...(k==='cp'?{cols:[q[4]||q[0]]}:{})})),SE=[{n:'Corte',foco:'atras',k:'pelo',items:it(P)},{n:'Color',foco:'atras',k:'cp',items:it(LK_COL,'cp')}];if(!mu)SE.push({n:'Barba',foco:'cabeza',k:'barba',items:it(LK_BAR)});
 const ten=(s,id)=>{const v=lk_g()[SE[s].k];return(s?v:v||b0)===id};LK.sin=1;bb_ult='';let pe=null;
 abreTienda({rej:1,ico:['pelo','color','barba'],mini:(s,id)=>rm_look({[SE[s].k]:id===b0&&!s?'':id},SE[s].k),titulo:G.nom,sitio:bb_lib(G),secciones:SE,verbo:'Hacérmelo',exito:'',nota:'',tiene:ten,puesto:ten,prueba(s,id){LK.pr={[SE[s].k]:id===b0&&!s?'':id};bb_ve()},
  pone(s,id,c,nuevo){if(!nuevo)return;const v={[SE[s].k]:id===b0&&!s?'':id},som=yo&&(ro_g().p.cab?ro_g().p.cab[0]!=='nada':!mu);setTimeout(()=>{cierraTienda();LK.sin=1;bb_ve();bb_escena('hace',G,7,{hazlo(){Object.assign(lk_g(),v);if(som)ro_g().p.cab=['nada',0];guarda()}},()=>{LK.sin=0;G.calla=0;bb_ve();if(som)aviso(mu?'Lo de la cabeza quedó en Mi ropero':'El sombrero quedó en Mi ropero','info')})},30)},
  falta(){globo('bqj',bb_d(G,'falta'),'h',bb_jefe(G),2)},cierra:bb_cierra(G)})}
const BB_G=[['Brazo',['brazoD','brazoI'],'brazo'],['Antebrazo',['anteD','anteI'],'ante'],['Pecho',['pecho'],'pecho'],['Espalda',['espalda'],'espal'],['Cuello',['cuello'],'atras'],['Pierna',['piernaD','piernaI'],'pant']];
Object.assign(RO_F,{brazo:[1.2,1.25,1.35,32],ante:[1.0,1.25,1.2,32],pecho:[1.3,1.5,1.4,32],espal:[1.22,1.5,1.4,34],pant:[.32,1.35,.6,32]});
const BB_R={brazoD:1.95,brazoI:-1.95,anteD:1.8,anteI:-1.8,pecho:.12,espalda:PI-.15,cuello:-2.45,piernaD:2.1,piernaI:-2.1};
function bb_tatus(G){const zp=z=>LK_ZON.find(q=>q[0]===z),SE=BB_G.map(([n,zs,foco])=>({n,foco,items:zs.flatMap(z=>LK_TAT.map(q=>({id:z+':'+q[0],n:q[1],d:(zs.length>1?(/D$/.test(z)?'Lado derecho. ':'Lado izquierdo. '):'')+q[2],precio:zp(z)[2],img:lk_img(q[0])})))})),ten=(s,id)=>{const[z,d]=id.split(':');return lk_g().tatus[z]===d};LK.desn=1;LK.sin=0;bb_ult='';let zu='';
 const ok=abreTienda({rej:1,titulo:G.nom,sitio:bb_lib(G),secciones:SE,verbo:'Tatuármelo',exito:'',nota:'',tiene:ten,puesto:ten,prueba(s,id){const[z,d]=id.split(':');LK.pr={tatus:Object.assign({},lk_g().tatus,{[z]:d})};bb_ve();if(zu!==z){zu=z;RO.giro=BB_R[z]}RO.vel=0},
  pone(s,id,c,nuevo){if(!nuevo)return;const[z,d]=id.split(':');setTimeout(()=>{cierraTienda();LK.desn=1;bb_ve();bb_escena('hace',G,7.2,{zo:BB_Z[z],hazlo(){lk_g().tatus[z]=d;guarda()}},()=>{LK.desn=0;G.calla=0;bb_ve();aviso('Se ve con la ropa que deje la piel al aire','info')})},30)},
  quita(s,id){delete lk_g().tatus[id.split(':')[0]];LK.pr=null;bb_ve();aviso('Tatuaje borrado','info')},falta(){globo('bqj',bb_d(G,'falta'),'h',bb_jefe(G),2)},cierra(){ROU.s.classList.remove('dos');bb_cierra(G)()}});if(ok)ROU.s.classList.add('dos')}
{const st=document.createElement('style');st.textContent='#ro .s.dos{display:grid;grid-template-columns:repeat(3,1fr);flex-wrap:wrap}@container (max-height:430px){#ro .s.dos{grid-template-columns:repeat(6,auto)}#ro .s.dos button{min-height:38px;padding:0 2px;font-size:13px}}';document.head.append(st)}
/* ---- musica propia: guitarra de champeta en las barberias, bajo oscuro en el estudio ---- */
const BM={g:null,sig:0,i:0};
function bb_musica(){if(!A)return;const en=BQ.find(G=>Math.abs(G.x-J.x)<8&&bq_en(G));if(!BM.g){if(!en)return;BM.g=A.createGain();BM.g.gain.value=0;BM.g.connect(A.destination)}BM.g.gain.setTargetAtTime(en&&!mudo&&!pausa?(ESC?.12:.22):0,A.currentTime,.25);if(!en){BM.sig=0;return}if(BM.sig<A.currentTime)BM.sig=A.currentTime+.05;
 const nota=n=>110*Math.pow(2,n/12),oy=(tp,f,v,d,t,f1)=>{const o=A.createOscillator(),g=A.createGain();o.type=tp;o.frequency.setValueAtTime(f,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(BM.g);o.start(t);o.stop(t+d)};
 for(let z=0;BM.sig<A.currentTime+.14&&z<4;z++){const i=BM.i++,q=i%16,c=(i>>4)%4,t=BM.sig;if(en.tatu){const R=[-5,-5,-9,-7][c];if(q%4===0)oy('sine',110,.45,.18,t,40);if([0,3,6,10].includes(q))oy('sawtooth',nota(R-12),.12,.3,t);if(q%2)oy('triangle',nota(R+[12,15,19,22][(i>>1)%4]),.07,.35,t)}
  else{const R=[0,5,7,5][c],M=[0,4,7,12,7,4,9,7];if(q===0||q===6||q===8||q===14)oy('sine',125,.4,.14,t,48);if([0,3,6,8,11,14].includes(q))oy('triangle',nota(R-12+(q===11?7:0)),.28,.2,t);if(q%2===0||q===5||q===13)oy('square',nota(R+12+M[(i*3>>1)%8]),.045,.13,t);if(q===4||q===12)oy('square',2100,.03,.03,t)}BM.sig+=en.tatu?.17:.13}}
{const f=paso;paso=function(dt){bb_musica();f(dt)}}
window.barbero={BQ,bb_llega,bb_cerca,bb_escena,bb_tatus,bb_cortes,LK,BB_Z,RO,get ESC(){return ESC}};
