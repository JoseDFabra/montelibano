/* ---- comprar de verdad (ti_): mercado en la Olimpica (24-olimpica.js) y drogueria La Rebaja por dentro ----
 TI.P = puntos {k,x,z,y,r}: donde se para quien usa. Se coge en el estante, se paga en la caja y ahi hace efecto. TI.carro = empujando carrito. */
const TI={P:[],L:[],carro:0,m:null,dentro:0,n:0,vez:0};
/* k: boton, nombre, precio, que hace, dichos del jugador (solo en globo) */
const TI_C={agua:['Agua','Agua fría',2000,()=>{calor=Math.max(0,calor-.6)},['¡Agua fría! Esto es media vida','Ni el San Jorge está tan sabroso']],
 jugo:['Jugo','Jugo de corozo',3000,()=>{calor=0},['¡Corozo helado! Se me peinó hasta el alma','Este jugo me puso a hablar en verso']],
 fruta:['Fruta','Fruta',2500,()=>{calor=Math.max(0,calor-.2);ti_fuerza(25);gi_suma(-.01,0)},['Papaya, pa que nadie me la dé','Hoy como sano. Mañana vemos']],
 pan:['Pan','Pan',1500,()=>{ti_fuerza(25);gi_suma(.02,0)},['Pan calientico, y yo sin queso','Este pan no llega vivo a la esquina']],
 mecato:['Mecato','Mecato',2000,()=>{ti_fuerza(12);gi_suma(.05,0)},['La bolsa trae más viento que diciembre','Esto es pa compartir… conmigo']],
 botiquin:['Botiquín','Botiquín',12000,()=>{vidas=Math.min(4,vidas+1);tCura=0;pintaVidas()},['Una curita y quedo nuevo de paquete','¡Ay! Ardió, pero con cariño']],
 flores:['Flores','Flores',8000,()=>{},['Pa doña Carmen, a ver si me rebaja la vuelta','Doña Carmen va a decir que qué hice ahora']]};
const TI_CAJA=['¿Efectivo o me va a cantar?','Gracias, mi amor. Saluda a tu mamá','¿Bolsa? Con esos brazos, ¡qué va!','Lleva poquito, pero lleva bueno'],TI_FIN=['¡Ey, eso se paga antes de salir!','¡Mi llave, la caja queda pa este lado!'];
const ti_fuerza=s=>{if(vidas<4)tCura+=s};
/* ---- La Rebaja: Calle 16 con Carrera 5. Toma el lote exacto de la casa que estaba en 23-casas-calle16-a.js ---- */
const RB=(()=>{const i=CASAS.findIndex(o=>/^La Rebaja Plus/.test(o.n||''));if(i<0)return null;const o=CASAS.splice(i,1)[0],s=cr_sitio(o);if(!s)return null;const P=pu_F(s.x,s.z,s.r,0),y=cr_nivel(s)[0]+.02,m=P.w(0,-3.4),e=o.w/2-.15;RESERVA.push([P.w(-e,-s.d+.1),P.w(e,-s.d+.1),P.w(e,-.1),P.w(-e,-.1)]);LUGAR.rebaja=P.w(0,.4);
 return{x:s.x,z:s.z,r:s.r,y,w:o.w,d:s.d,techo:null,caja:{x:m[0],z:m[1],w:o.w/2-.2,d:3.3,s:Math.sin(s.r),c:Math.cos(s.r)}}})();
const rb_F=()=>pu_F(RB.x,RB.z,RB.r,RB.y),rb_en=()=>{try{return dentro(RB.caja,J.x,J.z)}catch(e){return false}};
function rb_tienda(){const F=rb_F(),x=RB.w/2-.02,d=RB.d,H=3.6,b_=(c,a,y,b,sx,sy,sz,ti=LISO,g=0,rx=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,g,rx,ti),AM='#ffd21f',RO='#d3222a',BL='#f1f2f2';
 b_('#b9b2a4',0,-.4,-d/2,x*2,.8,d,CONC);F.q('#e6e4dc',[-x,.006,0],[x,.006,0],[x,.006,-6.7],[-x,.006,-6.7],TABL);{const q=F.w(0,-3.2);PISOS.push({x:q[0],z:q[1],w:x,d:3.4,s:Math.sin(F.r),c:Math.cos(F.r),y:F.y0+.01})}
 /* muros: puerta al centro y dos vitrinas */for(const e of[-1,1]){b_(BL,e*(x-.1),H/2,-d/2,.2,H,d,PANE);F.ch(e*(x-.1),-d/2,.2,d);b_(BL,e*(x+4)/2,H/2,-.1,x-4,H,.2,PANE);b_(BL,e*.95,H/2,-.1,.3,H,.2,PANE);b_(BL,e*2.55,.25,-.1,2.9,.5,.2,PANE);b_('#8fb9c4',e*2.55,1.5,-.1,2.86,2,.04,VIDR);for(const u of[-1.42,0,1.42])b_('#dfe2e0',e*2.55+u,1.5,-.08,.07,2,.1);F.ch(e*(x+.8)/2,-.1,x-.8,.2);b_('#dfe2e0',e*.8,1.25,-.1,.06,2.5,.24)}
 b_(BL,0,3.05,-.1,x*2,1.1,.2,PANE);b_(BL,0,H/2,-d+.1,x*2,H,.2,PANE);F.ch(0,-d+.1,x*2,.2);b_(BL,0,H/2,-6.75,x*2-.3,H,.12);F.ch(0,-6.75,x*2,.15);
 /* aviso en las dos fachadas y toldo */
 b_(AM,0,3.62,.08,x*2,1.05,.2);F.l('LA REBAJA PLUS',6.6,.82,AM,RO,0,3.66,.2);b_(RO,0,2.98,.1,x*2,.32,.2);F.l('MINIMARKET DROGUERÍA',4.6,.26,RO,'#ffffff',0,2.98,.21);
 {const L=F.w(-x,-3),D=F.w(x,-3),a=calleCerca(L[0],L[1]),da=a?a.d:99,c=calleCerca(D[0],D[1]),dc=c?c.d:99,e=da<dc?-1:1,G=cr_sub(F,e*x,-3.6,e*Math.PI/2);G.p(UNO,AM,0,3.62,.06,7,1.05,.16);G.l('LA REBAJA PLUS',5.6,.82,AM,RO,0,3.66,.16);G.p(UNO,RO,0,2.98,.08,7,.32,.16);G.p(UNO,'#1f8a4c',2.6,1.7,.04,.9,.3,.06);G.p(UNO,'#1f8a4c',2.6,1.7,.04,.3,.9,.06)}
 for(const e of[-1,1])F.q(RO,[e*2.55-1.5,2.45,.95],[e*2.55+1.5,2.45,.95],[e*2.55+1.5,2.8,.12],[e*2.55-1.5,2.8,.12],ROPA);
 /* adentro */for(const e of[-1,1]){b_('#f7f7f2',e*(x-.21),H/2,-3.4,.02,H,6.5);b_('#1f8a4c',e*(x-.225),2.9,-3.4,.02,.3,6.5)}b_('#f7f7f2',0,H/2,-6.68,x*2-.4,H,.02);
 b_('#eef2f2',0,.5,-4.4,6.4,1,.6);b_('#1f8a4c',0,.5,-4.09,6.4,.5,.02);b_('#bfe0e6',0,1.03,-4.4,6.5,.06,.7,VIDR);F.ch(0,-4.4,6.5,.66);F.l('DROGUERÍA',2.6,.4,'#1f8a4c','#ffffff',0,.5,-4.07);
 b_('#22262a',1.6,1.26,-4.45,.46,.34,.06);b_('#22262a',1.6,1.1,-4.4,.18,.12,.14);NV=2;for(let i=0;i<6;i++)b_(pic2(OL_C.salud),-2.6+i*.42,1.14,-4.4,.22,.16,.16);NV=0;
 for(const a of[-3.05,0,3.05])ol_est(cr_sub(F,a,-6.2,0),3,2.3,.42,5,'salud');b_('#1f8a4c',0,2.75,-6.5,6,.44,.1);F.l('MEDICAMENTOS',3,.36,'#1f8a4c','#ffffff',0,2.75,-6.44);
 for(const e of[-1,1]){ol_est(cr_sub(F,e*(x-.68),-2.2,-e*Math.PI/2),3,1.8,.42,4,e<0?'mecato':'aseo');F.ch(e*(x-.46),-2.2,.5,3.1)}
 for(const a of[-2,2]){b_('#8d9296',a,3.4,-2.6,.16,.05,3.4);b_('#fffef4',a,3.36,-2.6,.1,.03,3.2)}
 {const t=malla([[box(x*2,.18,d),'#c9cac8',0,H+.62,-d/2],[box(x*2-.4,.04,6.6),'#f3f4f0',0,H-.02,-3.4],...pu_placas(x*2-.5,6.5,H-.045,0,-3.4,1.7),...[-1,1].map(e=>[box(.14,.62,d),'#e2e3e1',e*(x-.07),H+.3,-d/2]),[box(x*2,.62,.14),'#e2e3e1',0,H+.3,-d+.07],[box(1.5,.8,1.1),'#dfe3e3',1.6,H+1.1,-7]]);t.position.set(RB.x,RB.y,RB.z);t.rotation.y=RB.r;S.add(t);RB.techo=t}}
if(RB){const q=rb_F().w(0,-4);OBRAS2.push([q[0],q[1],8,rb_tienda])}
/* ---- puntos y gente ---- */
{const K=ol_K(),p=(k,a,b,F=K,e={})=>{const q=F.w(a,b);TI.P.push(Object.assign({k,x:q[0],z:q[1],y:F.y0,t:F===K?'ol':'rb'},e))};
 for(const b of[-9.4,-11.8])p('agua',4.75,b);p('jugo',4.75,-14.2);p('fruta',-4.4,-8.6);p('fruta',-4.4,-11);p('pan',-4.1,-15);p('pan',-4.1,-17);p('mecato',.2,-6.9);p('botiquin',4.6,-5.4);p('flores',-4.35,-1.5);p('carro',3.1,-2);OL_CJ.forEach((a,i)=>p('caja',a-.7,-5,K,{i}));
 const g=(a,b,r,q,o,F=K,e={})=>{const w=F.w(a,b);const v=Object.assign({x:w[0],z:w[1],a:F.r+r,q,i:3000+TI.L.length,ti:1,o:Object.assign({azar:TI.L.length*13,piel:TI.L.length%4},o)},e);v.op=gvO(v);GEV.push(v);TI.L.push(v);return v},U={mujer:true,camisa:'#c8202a',pantalon:'#22262b',peinado:'cola'};
 OL_CJ.forEach((a,i)=>{if(!BAJO||i)g(a+.72,-5.15,-Math.PI/2,'atiende',U,K,{caja:i})});g(-5.5,-15,Math.PI/2,'atiende',{mujer:false,camisa:'#f7f5ef',pantalon:'#3d4450',gorra:'#f7f5ef'});
 const W=L=>L.map(([a,b])=>K.w(a,b)),va=(L,o)=>{const q=W(L),D=[0];q.forEach((v,i)=>i&&D.push(D[i-1]+Math.hypot(v[0]-q[i-1][0],v[1]-q[i-1][1])));const v=g(L[0][0],L[0][1],0,'merca',o);Object.assign(v,{L:q,D,s:D[D.length-1]*.4,l:1,pa:0})};
 va([[4.3,-8.5],[4.3,-19.9],[1.5,-20.2]],{mujer:true,camisa:'#4fb0a5',pantalon:'#2f4a6d'});va([[-1.1,-8.2],[-1.1,-13.5],[-3.75,-13.5],[-3.75,-19.8]],{mujer:false,camisa:'#ffc928',pantalon:'#5b4a3a',sombrero:true});if(!BAJO)va([[1.5,-19.6],[1.5,-8.3]],{mujer:true,camisa:'#ef9fb0',pantalon:'#22262b'});
 g(-3.6,-21.3,Math.PI,'conversa',{mujer:false,camisa:'#6aa7d8',pantalon:'#3d4450'});
 if(RB){const F=rb_F();p('botiquin',0,-3.6,F,{ya:1});p('agua',3.4,-3.3,F,{ya:1});g(0,-5.2,0,'atiende',{mujer:true,camisa:'#f7f9fa',pantalon:'#1f8a4c'},F,{rb:1})}}
/* ---- carrito que rueda ---- */
const ti_carroG=()=>{const L=[],e=(c,x,y,z,w,h,d)=>L.push([box(w,h,d),c,x,y,z]);for(const u of[-1,1]){for(const h of[.62,.78,.95])e('#b4babc',u*.25,h,0,.02,.02,.8);e('#b4babc',u*.25,.36,-.05,.025,.03,.72);for(const v of[-.38,.38])e('#b4babc',u*.25,v<0?.55:.7,v,.02,v<0?.95:.55,.02)}for(const v of[-.39,.39])for(const h of[.62,.78,.95])e('#b4babc',0,h,v,.5,.02,.02);e('#8d9396',0,.6,0,.5,.015,.78);e('#c8202a',0,1.04,-.44,.54,.05,.05);return une(L)};
function ti_carro(){if(!ti_carro.g){ti_carro.g=ti_carroG();ti_carro.r=une([[cyl(.065,.065,.04,9).rotateZ(Math.PI/2),'#23262a'],[box(.045,.1,.02),'#8d9296']])}const m=new T.Group(),k=new T.Mesh(ti_carro.g,mat);k.castShadow=true;m.add(k);m.ru=[];for(const u of[-1,1])for(const v of[-.32,.32]){const r=new T.Mesh(ti_carro.r,mat);r.position.set(u*.24,.07,v);m.add(r);m.ru.push(r)}m.lleva=n=>{while(m.children.length-5<n){const i=m.children.length-5,b=new T.Mesh(UNO_,new T.MeshLambertMaterial({color:['#e8712a','#3f8fd0','#5fb84a','#ffd21f','#d8342b','#f3f1ea'][i%6]}));b.scale.set(.16,.2,.18);b.position.set(-.13+(i%2)*.26,.71+(i>5?.18:0),-.24+(i>>1)%3*.24);m.add(b)}while(m.children.length-5>n)m.remove(m.children[m.children.length-1])};return m}
const UNO_=box(1,1,1);
const TI_b=[];/* lo que se lleva sin pagar */
const ti_dice=t=>globo('ti',t,'yo',yo,2.05),ti_cajera=(i,t)=>{const q=GE.filter(p=>p.g&&p.g.caja!==undefined&&p.m.visible).sort((a,b)=>Math.abs(a.g.caja-i)-Math.abs(b.g.caja-i))[0];if(q)globo('tic',t,'m',q.m,2)};
function ti_punto(){if(!J.pie||J.cae||SA.aire)return null;const c=RB&&Math.abs(J.x-RB.x)<14&&Math.abs(J.z-RB.z)<14;if(!TI.dentro&&!c)return null;let m=null,e=1.25;for(const p of TI.P){const d=Math.hypot(p.x-J.x,p.z-J.z);if(d<e&&Math.abs(p.y-J.y)<.8&&!(p.k==='caja'&&!TI_b.length)){e=d;m=p}}if(!m&&TI.carro)return{k:'carro'};return m}
const ti_boton=p=>!p?'':p.k==='caja'?'Pagar':p.k==='carro'?(TI.carro?'Soltar':'Carrito'):TI_C[p.k][0];
function ti_efecto(k){const c=TI_C[k];c[3]();return c[4][TI.vez++%2]}
function ti_usa(p){if(p.k==='carro')return ti_coge(!TI.carro);
 if(p.k==='caja'){let t=0;for(const k of TI_b)t+=TI_C[k][2];const fuera=[];while(t>G.plata&&TI_b.length){let i=0;TI_b.forEach((k,j)=>{if(TI_C[k][2]>TI_C[TI_b[i]][2])i=j});const k=TI_b.splice(i,1)[0];t-=TI_C[k][2];fuera.push(TI_C[k][1])}
  if(!TI_b.length){aviso('No te alcanza la plata','mal');ti_cajera(p.i,'Tranquilo, eso te espera aquí');bip(180);ti_llena();return}
  G.plata-=t;const L=TI_b.splice(0);let d='';for(const k of L)d=ti_efecto(k);guarda();ti_llena();bip(990);setTimeout(()=>bip(1240),120);aviso((fuera.length?'Dejaste '+fuera[0].toLowerCase()+'. ':'')+'Pagaste '+cop(t),'bien');ti_cajera(p.i,TI_CAJA[TI.vez%4]);setTimeout(()=>ti_dice(d),1500);return}
 const c=TI_C[p.k];if(p.k==='botiquin'&&(vidas+TI_b.filter(k=>k==='botiquin').length>=4)){aviso('Ya tienes los cuatro corazones','info');return}
 if(p.ya){if(G.plata<c[2]){aviso(c[1]+' vale '+cop(c[2])+'. No te alcanza','mal');bip(180);return}G.plata-=c[2];const d=ti_efecto(p.k);guarda();bip(990);aviso(c[1]+' por '+cop(c[2]),'bien');setTimeout(()=>ti_dice(d),700);return}
 if(TI_b.length>=6){aviso('Ya no te cabe más. Paga en la caja','info');return}
 TI_b.push(p.k);ti_llena();bip(700+TI_b.length*50);aviso(c[1]+', '+cop(c[2])+'. Paga en la caja','bien')}
const ti_llena=()=>{if(TI.m)TI.m.lleva(TI_b.length)};
function ti_coge(v){TI.carro=v?1:0;if(!TI.m){TI.m=ti_carro();S.add(TI.m)}TI.m.visible=!!v;ti_llena();bip(v?520:380)}
{const f=usar;usar=function(){if(jug&&!pausa&&!ESC&&!J.cae&&J.pie&&!GIM.on&&cartonDe()<0&&!cercaM()){const p=ti_punto();if(p)return ti_usa(p)}f()};
 const a=CTRL.ayudas;CTRL.ayudas=(p,t='Usar')=>a(p,p&&t==='Usar'?ti_boton(ti_punto())||t:t);
 const c=creaCosas;creaCosas=function(){c();for(const k of['anda','quieto']){const h=yo[k];yo[k]=(...q)=>{h(...q);if(TI.carro&&J.pie&&!J.cae&&!ESC)yo.manos([-.21,1.04,.36],[.21,1.04,.36],1,.1);return yo}}}}
/* clientes: van y vienen por el pasillo con su carrito, se paran a mirar y esperan si uno esta enfrente */
{const f=hace;hace=function(p,dt){const g=p.g,m=p.m;if(g.q!=='merca')return f(p,dt);if(!p.car){p.car=ti_carro();p.car.lleva(2+g.i%4);p.car.position.z=.78;m.add(p.car)}
  const X=J.x-p.x,Z=J.z-p.z,d=Math.hypot(X,Z),fr=d<1.9&&(X*Math.sin(p.a)+Z*Math.cos(p.a))>d*.35;let v=0;g.pa-=dt;if(g.pa<=0&&!fr){v=.85;g.s+=g.l*v*dt;const T_=g.D[g.D.length-1];if(g.s>T_||g.s<0){g.s=cl(g.s,0,T_);g.l*=-1;g.pa=2.5}else if((g.u=(g.u||0)+dt)>5){g.u=0;g.pa=2.2}}
  let i=1;while(i<g.D.length-1&&g.D[i]<g.s)i++;const a=g.L[i-1],b=g.L[i],k=(g.s-g.D[i-1])/(g.D[i]-g.D[i-1]);p.x=g.x=a[0]+(b[0]-a[0])*k;p.z=g.z=a[1]+(b[1]-a[1])*k;p.a+=angd(Math.atan2((b[0]-a[0])*g.l,(b[1]-a[1])*g.l),p.a)*Math.min(1,dt*3);m.position.set(p.x,m.position.y,p.z);m.rotation.y=p.a;p.f+=v*dt*2.4;v?m.anda(p.f,v):m.quieto(reloj+g.i);m.manos([-.21,1.04,.36],[.21,1.04,.36],1,.1);if(v)for(const r of p.car.ru)r.rotation.x+=v*dt/.065}}
/* cada cuadro: techos, carrito adelante y no salir sin pagar */
function ti_paso(dt){const en=ol_en();
 if(TI.dentro&&!en){const n=TI_b.length;if(TI.carro)ti_coge(0);if(n){TI_b.length=0;ti_llena();ti_cajera(2,TI_FIN[TI.vez++%2]);aviso('Devolviste el mercado: no lo pagaste','info')}}TI.dentro=en;
 if(!TI.carro)return;if(!J.pie||J.cae)return ti_coge(0);if(J.v>2.9)J.v=2.9;const s=Math.sin(J.a),c=Math.cos(J.a),P={x:J.x+s*.82,z:J.z+c*.82},x=P.x,z=P.z;empuja(P,.3,J.y);const X=P.x-x,Z=P.z-z;if(X||Z){J.x+=X;J.z+=Z;empuja(J,.28,J.y)}TI.m.position.set(J.x+s*.82,J.y,J.z+c*.82);TI.m.rotation.y=J.a;for(const r of TI.m.ru)r.rotation.x+=J.v*dt/.065}
{const f=paso;paso=function(dt){f(dt);if(!ESC&&!GIM.on)ti_paso(dt)}}
window.tiendas={TI,TI_b,TI_C,OL,RB,ti_punto,ti_usa,ti_boton,ol_en,rb_en,ti_coge,ol_K,rb_F,OL_CJ};
