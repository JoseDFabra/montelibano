/* ---- trepar escaleras altas (tr_). Los datos de cada escalera van en ESCALERAS (24-tanque.js) ----
 Un boton (Usar, Saltar o clic) y la palanca. TR_.on: 0 nada, 1 en la escalera, 2 cayendo. TR_.arr: arriba, a pie. TR_.mi: mirador */
const TR_={on:0,E:null,h:0,ag:100,t:0,bal:0,fl:null,V:null,vt:3,sa:null,sl:null,an:null,pas:{},gr:0,qt:0,arr:0,mi:0,zo:1,gi:0,al:0,lej:0,far:0,py:0,sop:0,caeV:0,h0:0,n:0,tip:'',tg:0};
const tr_mu=()=>gi_mu();/* el musculo ayuda un poco: gasta menos y da mas margen */
const tr_tol=()=>.165+.045*tr_mu(),TR_ARO=.95;
const tr_W=(E,b,y)=>[E.x+Math.sin(E.giro)*b,E.y0+y,E.z+Math.cos(E.giro)*b];
function tr_cerca(){if(!J.pie||J.cae||SA.aire||TR_.on||TR_.arr)return null;for(const E of ESCALERAS){const p=tr_W(E,.5,0);if(Math.abs(p[1]-J.y)<1.2&&Math.hypot(p[0]-J.x,p[2]-J.z)<1.25)return E}return null}
/* ---- panel ---- */
const TRU=(()=>{const st=document.createElement('style');st.textContent=`#trp{position:absolute;left:0;right:0;margin:auto;bottom:max(14px,var(--sb));width:min(400px,46%);z-index:4;font-family:Barlow,sans-serif;font-weight:700;color:var(--ink);pointer-events:none;user-select:none;-webkit-user-select:none}
#trp .c{background:var(--crema);border-radius:14px;box-shadow:0 0 0 3px var(--ink),0 5px 0 3px var(--ink);padding:9px 14px 11px}#trp .t{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:16px}#trp .t b{font:400 21px/1 var(--num);color:var(--rojo);font-variant-numeric:tabular-nums}
#trp .p{position:relative;height:20px;margin-top:7px;border-radius:10px;background:var(--ink);overflow:hidden}#trp .p i{position:absolute;inset:3px auto 3px 3px;width:calc(100% - 6px);transform-origin:0 50%;border-radius:7px;background:var(--sol)}#trp .p.poco i{background:var(--rojo)}
#trp .p u,#trp .p s{position:absolute;top:0;bottom:0;display:none}#trp.sal .p{height:34px;border-radius:17px}#trp.sal .p i{display:none}#trp.sal .p u{display:block;background:#5fd08a}#trp.sal .p s{display:block;width:8px;margin-left:-4px;background:#fff;border-radius:4px}
#trp .e{font-size:14px;margin-top:6px;text-align:center}
#trg{position:absolute;left:0;right:0;top:27%;z-index:4;text-align:center;font:400 clamp(24px,3.6cqw,38px)/1.1 var(--letra);color:var(--sol);-webkit-text-stroke:.22em var(--ink);paint-order:stroke fill;pointer-events:none}
#tra{position:absolute;left:50%;top:54%;width:74px;height:74px;margin:-37px 0 0 90px;z-index:4;border-radius:50%;border:7px solid #fff;box-sizing:border-box;box-shadow:0 0 0 3px var(--ink),inset 0 0 0 3px var(--ink);pointer-events:none}#tra i{position:absolute;inset:-7px;border-radius:50%;border:7px solid var(--sol);box-sizing:border-box}
#trv{position:absolute;top:44%;left:50%;width:120px;height:70px;margin:-35px 0 0 -60px;z-index:4;pointer-events:none}#trv svg{width:100%;height:100%;display:block}
#trm{position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 2px var(--ink),inset 0 0 0 2px var(--ink);box-sizing:border-box;z-index:3;pointer-events:none}
#esc.trepa #teclas,#esc.trepa #ctx,#esc.trepa #calle,#esc.trepa #gas,#esc.trepa #fre,#esc.trepa #pit,#esc.trepa #msg,#esc.trepa #globos,#esc.mira #teclas,#esc.mira #gas,#esc.mira #fre,#esc.mira #pit,#esc.mira #calle{visibility:hidden!important}
#esc.tac.trepa #bts #baj{bottom:6px;right:0;width:118px;height:118px;border-radius:50%;opacity:1;animation:none;background:var(--rojo);color:#fff;font-size:19px}
#esc.tac #trp{width:min(400px,calc(100% - 330px));left:14px}`;document.head.append(st);
 const m=(id,h)=>{const e=document.createElement('div');e.id=id;e.hidden=true;e.innerHTML=h;$('esc').append(e);return e};
 const p=m('trp','<div class="c"><div class="t"><span></span><b></b></div><div class="p" role="img" aria-label="Aguante"><i></i><u></u><s></s></div><div class="e"></div></div>'),g=m('trg',''),a=m('tra','<i></i>'),v=m('trv','<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M8 24H66V8L112 35L66 62V46H8Z" fill="#fff6df" stroke="#1d2a3a" stroke-width="6" stroke-linejoin="round"/></svg>'),c=m('trm','');g.setAttribute('role','status');const q=s=>p.querySelector(s);return{p,g,a,v,c,ar:a.firstElementChild,vf:v.querySelector('path'),n:q('.t span'),r:q('.t b'),b:q('.p'),i:q('.p i'),u:q('.p u'),s:q('.p s'),e:q('.e')}})();
const TR_Z=[.64,.86],TR_G=[9.4,4.2,50,34];/* gasto por segundo abajo, lo que aumenta arriba, y hasta donde se recupera uno colgado, con jaula y sin ella (en los descansos, 100) *//* zona verde del salto */
const tr_letra=(t,s=1)=>{TRU.g.textContent=t;TRU.g.hidden=!t;TR_.tg=s};
const tr_tip=t=>{if(TR_.tip!==t)TRU.e.textContent=TR_.tip=t};
const tr_hora=s=>(s/60|0)+':'+(s%60<10?'0':'')+(s%60).toFixed(1).replace('.',',');
/* ---- entrar y salir ---- */
function tr_limpia(){Object.assign(TR_,{bal:0,fl:null,V:null,vt:2.4,sa:null,sl:null,an:null,gr:0,qt:0});tr_letra('')}
function tr_clase(){const e=$('esc');e.classList.toggle('trepa',!!TR_.on);e.classList.toggle('mira',!!TR_.mi);TRU.p.hidden=TR_.on!==1;TRU.c.hidden=!TR_.mi;if(!TR_.on){TRU.a.hidden=TRU.v.hidden=true;tr_letra('')}if(yo&&yo.children[0])yo.children[0].visible=!TR_.on}
function tr_empieza(E){tr_limpia();Object.assign(TR_,{on:1,E,h:0,ag:100,t:0,pas:{},baj:0,h0:0,sube:1,gi:0,al:0});TR_.n++;J.v=0;J.lean=0;yo.cuerpo.rotation.set(0,0,0);GIP.rx=GIP.rz=0;golpeT=0;audio();bip(420);TRU.n.textContent=E.n;tr_clase();TR_.tip='';tr_tip(CTRL.pc?'W sube, S baja. E o espacio: agarrarte':'Palanca: subir y bajar. Botón: agarrarte')}
function tr_sale(){const E=TR_.E,p=tr_W(E,.75,0);TR_.on=0;J.x=p[0];J.z=p[2];J.y=piso(p[0],p[2]);J.v=0;J.a=E.giro+PI;SA.ok=0;ca=J.a;tr_clase();CTRL.captura()}
function tr_llega(){const E=TR_.E,ya=TR_.sube,a=E.giro+1.05,r=(E.R[0]+E.R[1])/2;TR_.on=0;TR_.arr=1;J.x=E.centro[0]+Math.sin(a)*r;J.z=E.centro[1]+Math.cos(a)*r;J.y=E.y0+E.H;J.a=ca=a;cp=.2;J.v=0;Object.assign(SA,{ok:1,aire:0,vy:0,ag:0,buf:0,coy:0,x:J.x,z:J.z,g:J.y});tr_limpia();tr_clase();
 if(ya){const Q=G.tq||(G.tq={}),q=Q[E.id]||(Q[E.id]={n:0,t:0}),t=Math.round(TR_.t*10)/10,pri=!q.n,rec=!pri&&t<q.t;q.n++;if(pri||rec)q.t=t;
  if(pri){G.plata+=50000;msg('¡Rey del tanque! +'+cop(50000));aviso('Logro: Rey del tanque, en '+tr_hora(t),'bien')}else{msg(rec?'¡Nuevo récord! '+tr_hora(t):'¡Arriba! '+tr_hora(t));aviso('Tu mejor tiempo: '+tr_hora(q.t),rec?'bien':'info')}
  guarda();bip(880);setTimeout(()=>bip(1180),130);setTimeout(()=>{if(TR_.arr)globo('tr',pri?'¡Erda, hasta aquí me llega el olor a pescao frito!':['¡Ajá, y el Everest pa cuándo!','¡Eche, qué brisa tan sabrosa!','Desde aquí no me cobra ni el del diario'][q.n%3],'yo',yo,2.05)},900)}
 try{typeof alCoronar==='function'&&alCoronar()}catch(e){console.error('alCoronar',e)}CTRL.captura()}
function tr_deja(){/* ya no esta arriba */if(!TR_.arr)return;if(TR_.mi)tr_mirador(false);TR_.arr=0;try{typeof alBajarTanque==='function'&&alBajarTanque()}catch(e){console.error('alBajarTanque',e)}}
function tr_baja(){const E=TR_.E;tr_deja();tr_limpia();Object.assign(TR_,{on:1,h:E.H,ag:100,baj:1,sube:0,gi:0,al:0});J.v=0;yo.cuerpo.rotation.set(0,0,0);GIP.rx=GIP.rz=0;TR_.an={t:1.15,d:-1};TRU.n.textContent=E.n;tr_clase();TR_.tip='';tr_tip(CTRL.pc?'S o flecha abajo para bajar':'Palanca abajo para bajar')}
/* ---- boton ---- */
function tr_toca(){const T_=TR_,E=T_.E;if(T_.on!==1||T_.an||T_.sl)return;
 if(T_.fl){const d=Math.abs(T_.fl.t-TR_ARO);if(T_.fl.t<.12)return;/* el dedo que ya venia apretando */d<tr_tol()?tr_pasa():tr_resbala(1.5,24,T_.fl.t<TR_ARO?'¡Muy pronto!':'¡Muy tarde!');return}
 if(T_.sa){if(T_.sa.t<.35)return;const m=tr_marca(),k=.02*tr_mu();if(m>TR_Z[0]-k&&m<TR_Z[1]+k){T_.sa=null;T_.V=null;T_.an={t:0,d:1};tr_letra('¡Eso!',.8);bip(720)}else tr_resbala(2.4,30,m<TR_Z[0]?'¡Corto!':'¡Te pasaste!');return}
 if(T_.gr<=0&&T_.ag>6){T_.gr=1.6;T_.ag-=8*(1-.2*tr_mu());bip(150,.07,'square')}}
const tr_marca=()=>.5-.5*Math.cos(TR_.sa.t*2*PI/1.8);
function tr_pasa(){const T_=TR_;T_.pas[T_.fl.f]=1;T_.fl=null;T_.sl={a:T_.h+.7,v:3.4};T_.ag-=3;bip(700);tr_letra('¡Eso!',.6);TRU.a.hidden=true}
function tr_resbala(m,ag,t){const T_=TR_;T_.sl={a:Math.max(.05,T_.h-m),v:-4.6};T_.ag-=ag*(1-.15*tr_mu());T_.fl=T_.sa=T_.V=null;T_.vt=1.8;T_.bal=0;T_.gr=0;TRU.a.hidden=true;tr_letra(t,1.1);bip(95,.2,'square');tr_crujido(.5);sacude(.45)}
/* ---- reglas, sin dibujo ---- */
function tr_fis(dt){const T_=TR_,E=T_.E,k=T_.h/E.H,m=tr_mu(),x=CTRL.x;let u=cl(-CTRL.y,-1,1);if(Math.abs(u)<.2)u=0;if(T_.sube&&(T_.t>0||u>0))T_.t+=dt;T_.gr-=dt;if((T_.tg-=dt)<=0&&T_.tg>-9){tr_letra('');T_.tg=-10}
 if(T_.an){const a=T_.an;a.t+=dt*a.d;if(a.d>0&&a.t>=1.15)return tr_llega();if(a.d<0&&a.t<=0){T_.an=null;T_.h=(E.salto||E.H-1.3)-.1}return}
 if(T_.sl){const s=T_.sl;T_.h+=s.v*dt;if(s.v>0?T_.h>=s.a:T_.h<=s.a){T_.h=s.a;T_.sl=null}if(T_.ag<=0)tr_cae();return}
 if(T_.ag<=0)return tr_cae();
 if(u<0)T_.baj=1;else if(u>0)T_.baj=0;
 const des=E.desc.some(d=>Math.abs(T_.h-d)<.32);T_.des=des;
 /* peldaño flojo: el aro se cierra y hay que apretar justo cuando toca */
 if(T_.fl){T_.fl.t+=dt;if(T_.fl.t>TR_ARO+tr_tol())tr_resbala(1.5,24,'¡Se soltó!');return}
 /* salto: la escalera se acaba antes de la plataforma */
 if(T_.sa){T_.sa.t+=dt;T_.ag-=4.5*(1-.2*m)*dt;if(u<0){T_.sa=null;T_.h-=.05;T_.V=null}else return}
 /* viento */
 if(!T_.V&&E.viento&&!T_.baj&&!des&&T_.h>E.viento[0]&&T_.h<E.viento[1]&&(T_.vt-=dt)<=0){const d=Math.random()<.5?-1:1;T_.V={d,t:-.95,n:T_.h>E.doble?2:1}}
 if(T_.V){const V=T_.V;V.t+=dt;if(V.t>1.5){if(--V.n>0){V.d=-V.d;V.t=-.55}else{T_.V=null;T_.vt=1.8+Math.random()*2.2}}}
 const V=T_.V,sop=V&&V.t>0?1:0;T_.sop+=((sop?1:V?.4:0)-T_.sop)*Math.min(1,dt*5);
 if(T_.gr>0)T_.bal*=1-Math.min(1,dt*5);else if(sop)T_.bal+=(V.d*1.3+x*1.55)*dt;else T_.bal+=(x*.9*(k>.4?1:.4)-T_.bal*2.2)*dt;
 if(Math.abs(T_.bal)>=1)return tr_resbala(1.3,30,'¡Te soltó el viento!');
 /* subir gasta; quieto se recupera, y mas en los descansos */
 let v=0;if(T_.gr<=0){if(u>0)v=u*(sop?.45:1)*(1.45+.12*m);else if(u<0)v=u*3}
 if(v>0){T_.ag-=(TR_G[0]+TR_G[1]*k)*u*(1-.2*m)*dt;T_.qt=0}else if(v<0){T_.ag-=.8*dt;T_.qt=0}else if((T_.qt+=dt)>.35&&!sop&&T_.gr<=0){if(des)T_.ag+=42*dt;else{const al=E.doble&&T_.h>E.doble,to=al?TR_G[3]:TR_G[2];if(T_.ag<to)T_.ag=Math.min(to,T_.ag+(al?6:10)*dt)}}if(sop&&T_.gr<=0)T_.ag-=3*dt;T_.ag=Math.min(100,T_.ag);
 T_.h+=v*dt;const f=v>0&&E.flojos.find(f=>!T_.pas[f]&&T_.h>=f&&T_.h<f+.6);if(f){T_.h=f;T_.fl={f,t:0};T_.V=null;T_.vt=2;tr_letra('¡Peldaño flojo!',1.2);tr_crujido(.8);bip(240,.12,'square')}
 const tope=E.salto||E.H-1.3;if(T_.h>=tope){T_.h=tope;if(E.salto){T_.sa={t:0};T_.V=null;tr_letra('Salta a la plataforma',1.3)}else T_.an={t:.45,d:1}}
 if(T_.h<=0){T_.h=0;if(u<0)return tr_sale()}}
/* ---- caida larga ---- */
function tr_cae(){const T_=TR_;T_.on=2;T_.caeV=0;T_.h0=T_.h;T_.ct=0;T_.V=T_.fl=T_.sa=T_.sl=null;tr_clase();TRU.p.hidden=true;tr_letra(T_.h>6?'¡Ayyyy!':'¡Te caíste!',1.2);sacude(.6);if(!yo)return;const p=T_.E;T_.cx=0}
function tr_aterriza(){const T_=TR_,E=T_.E,h=T_.h0,b=.4+T_.cx,p=tr_W(E,b,0);T_.on=0;J.x=p[0];J.z=p[2];J.y=piso(p[0],p[2]);SA.ok=0;J.a=E.giro;tr_clase();if(h<2.2){aviso('Te quedaste sin aguante','info');J.v=0;return}
 if(h>13)vidas=Math.min(vidas,1);else if(h>6)vidas=Math.max(1,vidas-1);caer(Math.sin(E.giro)*1.6,Math.cos(E.giro)*1.6,9);if(J.cae){J.cae.t=.76;J.cae.alto=.3}aviso(h>13?'Caíste de '+Math.round(h)+' metros':'Sin aguante te sueltas: descansa quieto','mal');setTimeout(()=>{if(h>4&&jug)yoDigo('h')},700)}
/* ---- postura: manos y pies fijos a sus peldaños ---- */
const tr_pie=(H,i,y,z)=>{const L1=.41,L2=.407,hy=H[0].position.y-.035,dy=hy-y,dz=z-H[0].position.z,d=cl(Math.hypot(dy,dz),.2,.812),f=Math.atan2(dz,dy),a=-(f+Math.acos(cl((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1))),b=-(f-Math.acos(cl((L2*L2+d*d-L1*L1)/(2*L2*d),-1,1))),c=H[0].rotation.x;H[7+i].rotation.set(a-c,0,(i?1:-1)*.05);H[9+i].rotation.set(b-a,0,0);H[11+i].rotation.set(-b+.12,0,0)};
function tr_posa(dt){const T_=TR_,E=T_.E,e=1/yo.cuerpo.scale.x,h=T_.h,b=-T_.bal/* +x del cuerpo es la izquierda de la pantalla */,t=reloj;let y=h,dz=.36,H;
 if(T_.on===2){const w=T_.ct*9;H=gi_fija(yo,{c:[-.25-.35*Math.min(1,T_.ct),0,.12*Math.sin(w*.7)],p:[0,.93,0],t:[.15,.2*Math.sin(w*.5),0],h:[.35,0,0],bd:[-2.2+.7*Math.sin(w),.7],bi:[-2.2-.7*Math.sin(w+.6),.7],cd:.5,ci:.5,md:[-.7+.5*Math.sin(w+1),.15],mi:[-.7-.5*Math.sin(w+1),.15],rd:.9,ri:.9});const p=tr_W(E,dz+T_.cx,h);J.x=p[0];J.y=p[1];J.z=p[2];return}
 if(T_.an){/* 0-.3 se impulsa, .3-.6 cuelga del borde, .6-1.15 se encarama */const a=T_.an.t,s0=(E.salto||E.H-1.3),y1=E.H-2.05,q=ss(a/.3),r=ss((a-.6)/.5);y=s0+(y1-s0)*q+(E.H-y1)*r+.12*Math.sin(cl(a/.3,0,1)*PI);dz=.36+.12*Math.sin(cl(a/.6,0,1)*PI)-1.0*ss((a-.82)/.33);
  H=gi_fija(yo,{c:[.1+.5*Math.sin(r*PI),0,0],p:[0,.93,0],t:[.1+.4*Math.sin(r*PI),0,0],h:[-.45,0,0],md:[-.35-1.3*Math.sin(r*PI),.08],mi:[-.1-.5*Math.sin(r*PI),.08],rd:.5+1.2*Math.sin(r*PI),ri:.7});const by=E.H-y,o=.1;if(r<.75){const yb=q<1?h+(E.H-h)*q-y+(1-q)*1.6:by;yo.manos([-.3*e,(yb+o)*e,(dz-.02)*e],[.3*e,(yb+o)*e,(dz-.02)*e])}const p=tr_W(E,dz,y);J.x=p[0];J.y=p[1];J.z=p[2];J.a=E.giro+PI;return}
 const p=h/.6,g=Math.floor(p),fr=p-g,A=g+ss(fr*2),B=g+ss(fr*2-1),mv=[Math.sin(cl(fr*2,0,1)*PI),Math.sin(cl(fr*2-1,0,1)*PI)],ya=.6*A-h,yb=.6*B+.3-h,can=T_.ag<25?1:0,te=can*.012*Math.sin(t*38)+(T_.fl?.02*Math.sin(t*46):0),ap=T_.gr>0?1:0;T_.apr=(T_.apr||0)+(ap-(T_.apr||0))*Math.min(1,dt*10);const c=T_.apr;
 H=gi_fija(yo,{c:[.05+.1*c,0,-b*.32],p:[b*.2+.03*Math.sin(p*PI),.93-.05*c,-.03+.1*c],t:[.02+.12*c,.05*Math.sin(p*PI),-b*.28],h:[-.28+.35*c+(T_.baj?.5:0),(T_.V?T_.V.d*.35:0),0]});
 for(const[i,q,s]of[[1,ya,mv[0]],[0,yb,mv[1]]])tr_pie(H,i,(q+.095)*e,(.36-.13-.09*s)*e);
 /* agarrado: abraza la escalera; manos por debajo del siguiente peldaño */const ma=(q,s,l)=>[(l*(.17+.06*c))*e,(q+1.5-.3*c+te)*e,(.335-.1*s)*e];yo.manos(ma(ya,mv[0],-1),ma(yb,mv[1],1));
 if(Math.abs(b)>.75){const l=b>0?-1:1,w=(Math.abs(b)-.75)*4;const o=[l*.5*e,(1.5+.1*Math.sin(t*14))*e,-.05];l<0?yo.manos(o,null,w):yo.manos(null,o,w)}
 const q=tr_W(E,dz,y);J.x=q[0];J.y=q[1];J.z=q[2];J.a=E.giro+PI}
/* ---- cada cuadro ---- */
function tr_paso(dt){const T_=TR_,E=T_.E;golpeT=0;temb=0;SA.ok=0;J.v=0;const h=T_.h;trafico(dt);gente(dt);pasoVida(dt);
 if(T_.on===2){T_.ct+=dt;T_.caeV+=15*dt;T_.h-=T_.caeV*dt;T_.cx=Math.min(1.1,T_.cx+dt*1.6);if(T_.h<=0){T_.h=0;return tr_aterriza()}}else{tr_fis(dt);if(T_.on!==1)return;/* suena cada peldaño */if(Math.floor(T_.h/.3)!==Math.floor(h/.3)&&!T_.an)tr_tac()}
 tr_posa(dt);gi_anima(dt);if(T_.on===1)tr_pinta()}
let tr_nh='';function tr_pinta(){const T_=TR_,U=TRU,E=T_.E,s=T_.h.toFixed(0)+' de '+E.H+' m';if(s!==tr_nh)U.r.textContent=tr_nh=s;U.p.classList.toggle('sal',!!T_.sa);
 if(T_.sa){U.u.style.left=TR_Z[0]*100+'%';U.u.style.width=(TR_Z[1]-TR_Z[0])*100+'%';U.s.style.left=tr_marca()*100+'%';tr_tip('Aprieta cuando la raya esté en lo verde')}else{U.i.style.transform=`scaleX(${cl(T_.ag/100,0,1)})`;U.b.classList.toggle('poco',T_.ag<25);
  tr_tip(T_.fl?'Aprieta cuando el aro toque el círculo':T_.V?(CTRL.pc?'Inclínate contra el viento, o agárrate':'Palanca contra el viento, o agárrate'):T_.ag<25?'Quieto recuperas un poco; en los descansos, todo':T_.des&&T_.ag<99?'Descanso: suelta y recupera':T_.t<6&&T_.sube?(CTRL.pc?'W sube, S baja. E o espacio: agarrarte':'Palanca: subir y bajar. Botón: agarrarte'):T_.baj?'Baja tranquilo':'Aguante')}
 U.a.hidden=!T_.fl;if(T_.fl)U.ar.style.transform=`scale(${1+Math.max(-.25,(TR_ARO-T_.fl.t)*2.1)})`;const V=T_.V;U.v.hidden=!V;if(V){const so=V.t>0,x=V.d*(TR_.lado||1);U.v.style.transform=`translate(${x*-150}px,0) scale(${x*(so?1.15:.85+.1*Math.sin(reloj*18))},${so?1.15:.95})`;U.vf.setAttribute('fill',so?'#d8342b':'#fff6df');if(!T_.sl&&V.t<0&&T_.tg<0)tr_letra('¡Viene brisa!',.3)}}
function tr_sobre(dt){const T_=TR_,E=T_.E,X=J.x-E.centro[0],Z=J.z-E.centro[1],d=Math.hypot(X,Z)||.01;if(!J.pie||J.cae||d>E.R[1]+2.5||J.y<E.y0+E.H-1.5)return tr_deja();const r=cl(d,E.R[0],E.R[1]);if(r!==d){J.x=E.centro[0]+X/d*r;J.z=E.centro[1]+Z/d*r;if(J.v>1.5&&!SA.aire)J.v*=1-dt*4}SA.x=J.x;SA.z=J.z}
const tr_junto=()=>{const E=TR_.E;return Math.abs(angd(Math.atan2(J.x-E.centro[0],J.z-E.centro[1]),E.giro))<.5};
{const f=paso;paso=function(dt){const T_=TR_;if(T_.on&&!ESC){if(J.cae||!J.pie){T_.on=0;tr_clase()}else{tr_paso(dt);tr_lejos(dt);tr_brisa(dt);return}}
  if(T_.mi){const x=CTRL.x,y=CTRL.y;CTRL.x=CTRL.y=0;J.v=0;try{f(dt)}finally{CTRL.x=x;CTRL.y=y}}else f(dt);if(T_.arr)tr_sobre(dt);tr_lejos(dt);tr_brisa(dt)}
 const s=sueloPie;sueloPie=function(x,z,y){const T_=TR_,E=T_.E;if(T_.arr&&Math.hypot(x-E.centro[0],z-E.centro[1])<E.R[1]+.5)return E.y0+E.H;return s(x,z,y)};
 const u=usar;usar=function(){if(!jug||pausa)return;const T_=TR_;if(!ESC){if(T_.on)return tr_toca();if(T_.mi)return tr_mirador(false);if(T_.arr&&J.pie&&!J.cae)return tr_junto()?tr_baja():tr_mirador(true);if(!GIM.on&&!cercaM()&&cartonDe()<0){const E=tr_cerca();if(E)return tr_empieza(E)}}u()};
 const p=pega;pega=function(){if(TR_.on)return jug&&!pausa&&tr_toca();if(!TR_.mi)p()};const j=salta;salta=function(){if(TR_.on)return jug&&!pausa&&tr_toca();if(!TR_.mi)j()};
 const a=CTRL.ayudas;CTRL.ayudas=(q,t='Usar')=>{const T_=TR_;if(q&&T_.on)t=T_.fl?'¡Ya!':T_.sa?'¡Salta!':'Agárrate';else if(q&&T_.mi)t=t==='Usar'?'Volver':t;else if(q&&T_.arr)t=tr_junto()?'Bajar':'Mirar';else if(q&&t==='Usar'&&tr_cerca())t='Trepar';a(q,t)};
 const c=creaCosas;creaCosas=function(){if(TR_.arr)tr_deja();TR_.on=0;c();tr_clase()}}
/* ---- mirador: ojos en la baranda, gira con la mirada; palanca o rueda acercan ---- */
function tr_mirador(v){v=!!v;if(v&&!TR_.arr||v===!!TR_.mi)return;TR_.mi=v?1:0;TR_.zo=1;TR_.zr=1;J.v=0;if(v){ca=J.a;cp=.16;aviso(CTRL.pc?'W o la rueda acerca. E para volver':'Palanca arriba acerca. Botón para volver','info')}else{cam.fov=TR_.fov||cam.fov;cam.updateProjectionMatrix();J.a=ca;cp=.2}tr_clase()}
addEventListener('wheel',e=>{if(TR_.mi)TR_.zr=cl(TR_.zr*Math.exp(-e.deltaY*.0015),1,5)},{passive:true});
/* punto del mundo que queda bajo la mira (sin contar casas): {x,z,y,d} o null si apunta al cielo */
const tr_dir=new T.Vector3();function tr_apunta(max=1600){cam.getWorldDirection(tr_dir);const o=cam.position;let a=0;for(let d=2;d<max;d+=Math.max(1.5,d*.02)){const y=o.y+tr_dir.y*d;if(y<=alt(o.x+tr_dir.x*d,o.z+tr_dir.z*d)){let b=d;for(let i=0;i<8;i++){const m=(a+b)/2;o.y+tr_dir.y*m<=alt(o.x+tr_dir.x*m,o.z+tr_dir.z*m)?b=m:a=m}return{x:o.x+tr_dir.x*b,z:o.z+tr_dir.z*b,y:o.y+tr_dir.y*b,d:b}}a=d}return null}
const mirador=v=>tr_mirador(v);
const TANQUE={get x(){return TQ_.x},get z(){return TQ_.z},get y(){return ESCALERAS[0].y0+TQ_.H},get base(){const p=tr_W(ESCALERAS[0],.75,0);return[p[0],p[2]]},get arriba(){return!!TR_.arr&&TR_.E===ESCALERAS[0]},mirador,get enMirador(){return!!TR_.mi},apunta:tr_apunta,get zoom(){return TR_.zo}};
/* ---- camara: true si la maneja esto. 70-inicio.js la llama antes que la suya ---- */
const tr_fov=f=>{if(Math.abs(cam.fov-f)>.02){cam.fov=f;cam.updateProjectionMatrix()}};
function tr_camara(dt){const T_=TR_;if(ESC||!T_.on&&!T_.arr){if(T_.fc){T_.fc=0;tr_fov(T_.fov)}return false}
 if(!T_.fc){T_.fc=1;T_.fov=cam.fov}const E=T_.E,[mx,my]=CTRL.lee();
 if(T_.on){T_.gi=cl(T_.gi-mx,-2.4,2.4);T_.al=cl(T_.al+my,-.7,.9);const k=ss(T_.h/E.H),an=E.giro-.25-.4*k+T_.gi,d=3.3+4.6*k,s=Math.sin(an),c=Math.cos(an);T_.lado=1;
  const x=J.x+s*d,z=J.z+c*d,te=T_.sop*.03*Math.sin(reloj*23)+(T_.ag<25&&T_.on===1?.012*Math.sin(reloj*31):0),y=Math.max(J.y+1.35+.9*k+T_.al*d,alt(x,z)+.5);cam.position.set(x,y+te,z);cam.lookAt(J.x-Math.sin(E.giro)*.5*k,J.y+1.15-.25*k,J.z-Math.cos(E.giro)*.5*k);if(T_.on===1)cam.rotateZ(-T_.bal*.05);tr_fov(T_.fov+13*k);return true}
 const g=T_.mi?1/T_.zo:1;ca-=mx*g;cp=cl(cp+my*g,-.5,1.15);const s=Math.sin(ca),c=Math.cos(ca);
 if(T_.mi){if(Math.abs(CTRL.y)>.2)T_.zr=cl(T_.zr*Math.exp(-CTRL.y*dt*1.3),1,5);if(!CTRL.pc&&Math.abs(CTRL.x)>.35)ca-=CTRL.x*dt*.9*g;T_.zo+=(T_.zr-T_.zo)*Math.min(1,dt*6);J.a=ca;yo.visible=false;const r=E.R[1]+.32,x=E.centro[0]+s*r,z=E.centro[1]+c*r,y=E.y0+E.H+1.72;cam.position.set(x,y,z);cam.lookAt(x+s*Math.cos(cp),y-Math.sin(cp),z+c*Math.cos(cp));tr_fov(2*Math.atan(Math.tan(T_.fov*PI/360)/T_.zo)*180/PI);return true}
 /* a pie arriba: la de siempre, sin meterse en el tanque */
 if(!CTRL.pc&&Math.abs(CTRL.x)>.15)ca-=CTRL.x*dt*1.1;/* si el tanque tapa, la camara se corre de lado hasta tener campo */const L=4.2,lib=a=>{let q=.1;const u=Math.sin(a),w=Math.cos(a);for(;q<1;q+=.05)if(Math.hypot(J.x-u*L*q-E.centro[0],J.z-w*L*q-E.centro[1])<E.R[0]-.1)break;return q-.05};let of=0,me=lib(ca);if(me<.7)for(const o of[.4,-.4,.8,-.8,1.15,-1.15,1.5,-1.5]){const q=lib(ca+o)-(Math.sign(o)===Math.sign(T_.of||0)?0:.04);if(q>me+.02){me=q;of=o}if(me>=.7)break}T_.of=(T_.of||0)+(of-(T_.of||0))*Math.min(1,dt*5);const a=ca+T_.of,q=Math.max(.2,lib(a));cam.position.set(J.x-Math.sin(a)*L*q,J.y+1.75+Math.sin(cp)*L*q,J.z-Math.cos(a)*L*q);const k=1-.55*Math.min(1,Math.abs(T_.of));cam.lookAt(J.x+s*3*k,J.y+1.35-Math.sin(cp)*1.6,J.z+c*3*k);tr_fov(T_.fov+6);return true}
/* ---- arriba se ve mas lejos: las casas lejanas van en su version gruesa (12-trozos.js), sin tocar nada mas ---- */
function tr_lejos(dt){const T_=TR_,t=T_.arr?1:T_.on?ss((T_.h/T_.E.H-.15)/.8):0;if(!t&&!T_.lej)return;T_.lej=Math.abs(t-T_.lej)<.01?t:T_.lej+cl(t-T_.lej,-dt*.7,dt*.35);const b=Q==='baja'?[150,420]:Q==='media'?[250,800]:[340,1000],F_=Math.round((b[0]+(b[1]-b[0])*T_.lej)/10)*10;if(!T_.lej){FAR=b[0]}else if(F_===T_.far&&FAR===F_)return;else FAR=F_;T_.far=FAR;S.fog.near=FAR*(.45+.1*T_.lej);S.fog.far=FAR}
/* ---- viento y peldaños ---- */
let tr_au=null;function tr_ruido(){if(tr_au||!A)return tr_au;const n=A.sampleRate*2,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=300;f.Q.value=.8;g.gain.value=0;s.connect(f);f.connect(g);g.connect(A.destination);s.start();return tr_au={b,f,g}}
function tr_brisa(dt){const T_=TR_;if(!T_.on&&!T_.arr){if(tr_au&&T_.vv){T_.vv=0;tr_au.g.gain.setTargetAtTime(0,A.currentTime,.3)}return}const R_=tr_ruido();if(!R_)return;T_.vv=1;if(!T_.on)T_.sop=0;const k=T_.arr?1:T_.h/T_.E.H,o=.75+.25*Math.sin(reloj*.9)+.12*Math.sin(reloj*2.3),v=T_.on===2?.3:(.012+.05*k)*o+.17*T_.sop;R_.g.gain.setTargetAtTime(mudo||pausa?0:v,A.currentTime,.09);R_.f.frequency.setTargetAtTime(260+260*k*o+520*T_.sop+(T_.on===2?500:0),A.currentTime,.12)}
function tr_golpecito(f0,q,v,d,r=1){if(!A||mudo)return;const R_=tr_ruido(),s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime;s.buffer=R_.b;s.playbackRate.value=r;f.type='bandpass';f.frequency.value=f0;f.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(A.destination);s.start(t,Math.random());s.stop(t+d)}
const tr_tac=()=>{tr_golpecito(1500+Math.random()*500,14,.5,.11);tr_golpecito(520,6,.18,.06)},tr_crujido=d=>{for(let i=0;i<4;i++)setTimeout(()=>tr_golpecito(700-i*90,22,.9,.16,.6),i*d*90)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&tr_au)tr_au.g.gain.value=0});
window.trepar={TR_,TANQUE,ESCALERAS,tr_fis,tr_toca,tr_empieza,tr_baja,tr_marca,tr_tol,TR_ARO,TR_Z,tr_cerca,TRU,get yo(){return yo},gi_suma};
