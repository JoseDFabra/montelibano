/* ---- carreras de moto (car_): cinco circuitos opcionales por las calles del pueblo ----
 Se aceptan hablando con quien organiza (bandera de cuadros en el mapa). CARR.on = en carrera. carreraGanada() = cuantas se han ganado.
 Los rivales van por la misma red de calles (ND/ED), con tope de velocidad fijo: ni se teletransportan ni aceleran por ir atras. */
const CARR={on:0,C:null,R:[],t:0,cp:0,vuelta:0,sale:0,fuera:null,panel:0};
const CAR_L=[
 {id:'centro',n:'La vuelta al Centro',q:'Yiyo',m:0,vu:2,pr:[25000,14000,7000],vm:16.5,cierra:1,p:[[84,-140],[180,-60],[100,8],[200,75],[60,72],[-25,77],[-88,23],[-41,-22]],d:'Dos vueltas entre la plaza y la catedral. Las esquinas mandan'},
 {id:'avenida',n:'La Avenida',q:'La Mona',m:1,vu:1,pr:[32000,18000,9000],vm:20,cierra:1,p:[[620,228],[463,385],[330,705],[182,688],[314,560],[456,440],[594,459],[540,356]],d:'Recta larga, puño abierto y regreso por el barrio'},
 {id:'16',n:'La 16 de punta a punta',q:'Toño',m:0,vu:1,pr:[30000,17000,8000],vm:18.5,p:[[-560,-100],[-240,53],[80,185],[340,342],[668,704]],d:'De la Carrera 1 hasta el final, toda derechita… casi'},
 {id:'vianegra',n:'Vía negra a la glorieta',q:'Doña Nubia',m:1,vu:1,pr:[45000,25000,12000],vm:22,corta:14,p:[[1351,948],[1656,671],[2011,353],[2213,60],[2140,-240],[2283,-652]],d:'Velocidad de verdad: curvas abiertas hasta la glorieta'},
 {id:'pindo',n:'Piñalito a El Pindo',q:'El Mello',m:0,vu:1,pr:[35000,20000,10000],vm:18,p:[[-535,-163],[-592,70],[-470,190],[-365,300],[-470,593],[-1091,890],[-1196,945]],d:'Sale del río y termina en El Pindo'}];
const CAR_AP=[0,5000,10000,20000],CAR_PEN=['¡Eche, casi!','Perdiste con estilo','La moto está pensando en otra cosa'];
/* camino por la red entre dos nodos, sin devolverse */
function car_tramo(a,b){const D=dist(b.x,b.z),L=[a];let n=a,ant=null,g=0;while(n!==b&&g++<600){let m=null,e=1e9;for(const q of n.v){if(!D.has(q.n))continue;const d=D.get(q.n)+q.L+(q.n===ant?60:0);if(d<e){e=d;m=q}}if(!m)break;ant=n;n=m.n;L.push(n)}return L}
function car_arma(c){if(c.S)return c;const P=c.p.map(p=>nodoDe(...p));if(c.cierra)P.push(P[0]);const N=[P[0]];for(let i=1;i<P.length;i++)N.push(...car_tramo(P[i-1],P[i]).slice(1));
 /* quita idas y vueltas al mismo nodo */for(let i=1;i<N.length-1;i++)if(N[i-1]===N[i+1]){N.splice(i,2);i=Math.max(0,i-2)}
 const Q=[];for(let i=1;i<N.length;i++){const a=N[i-1],b=N[i],l=Math.hypot(b.x-a.x,b.z-a.z)||1,e=a.v.find(q=>q.n===b),w=e?e.w:7;for(let s=0;s<l;s+=3)Q.push([a.x+(b.x-a.x)*s/l,a.z+(b.z-a.z)*s/l,w])}const u=N[N.length-1];if(!c.cierra)Q.push([u.x,u.z,7]);if(c.corta)Q.splice(-c.corta);
 const n=Q.length,ix=i=>c.cierra?(i+n)%n:cl(i,0,n-1),S_=[];for(let i=0;i<n;i++){let x=0,z=0,k=0;for(let j=-2;j<=2;j++){const q=Q[ix(i+j)],w=3-Math.abs(j);x+=q[0]*w;z+=q[1]*w;k+=w}S_.push({x:x/k,z:z/k,w:Q[i][2]})}
 let L=0;for(let i=0;i<n;i++){S_[i].s=L;const q=S_[ix(i+1)];S_[i].l=Math.hypot(q.x-S_[i].x,q.z-S_[i].z);L+=S_[i].l}
 for(let i=0;i<n;i++){const a=S_[ix(i-1)],b=S_[ix(i+1)];S_[i].a=Math.atan2(b.x-a.x,b.z-a.z)}for(let i=0;i<n;i++){const k=Math.abs(angd(S_[ix(i+2)].a,S_[ix(i-2)].a))/Math.max(6,S_[ix(i-2)].l+S_[ix(i-1)].l+S_[i].l+S_[ix(i+1)].l);S_[i].k=k;S_[i].li=Math.min(30,Math.sqrt(6.2/Math.max(k,.004)))}
 for(let v=0;v<2;v++)for(let i=n-1;i>=0;i--){const q=S_[ix(i+1)];if(!c.cierra&&i===n-1)continue;S_[i].li=Math.min(S_[i].li,Math.sqrt(q.li*q.li+2*6.5*S_[i].l))}
 Object.assign(c,{S:S_,nS:n,L,tot:L*c.vu});/* puntos de control cada ~120 m; el ultimo es la meta */
 const K=Math.max(3,Math.round(L/120));c.CP=[];for(let i=1;i<=K;i++)c.CP.push(c.cierra&&i===K?L:Math.min(L-.5,L*i/K));return c}
/* punto a s metros (con vueltas) y o metros a la derecha */
function car_en(c,s,o=0){if(c.cierra)s=((s%c.L)+c.L)%c.L;else s=cl(s,0,c.L-.01);let i=Math.min(c.nS-1,Math.floor(s/c.L*c.nS));while(i>0&&c.S[i].s>s)i--;while(i<c.nS-1&&c.S[i+1].s<=s)i++;const p=c.S[i],q=c.S[c.cierra?(i+1)%c.nS:Math.min(c.nS-1,i+1)],k=cl((s-p.s)/(p.l||1),0,1),a=p.a+angd(q.a,p.a)*k;return{x:p.x+(q.x-p.x)*k-Math.cos(a)*o,z:p.z+(q.z-p.z)*k+Math.sin(a)*o,a,w:p.w,li:p.li+(q.li-p.li)*k}}
const car_g=()=>{if(!G.car||typeof G.car!=='object')G.car={};G.car.t=G.car.t||{};return G.car},carreraGanada=()=>car_g().g||0;
const car_t=t=>(t/60|0)+':'+String(Math.floor(t%60)).padStart(2,'0')+','+(t*10%10|0);
/* ---- sitios de salida ---- */
CAR_L.forEach((c,I)=>{car_arma(c);const p=car_en(c,2),o=p.w/2+1.15,q=car_en(c,2,o);Object.assign(c,{x:q.x,z:q.z,a:Math.atan2(p.x-q.x,p.z-q.z)});LUGAR['carr_'+c.id]=[p.x,p.z,c.n];mapaTipo['carr_'+c.id]='carrera';
 GEV.push({x:c.x,z:c.z,a:c.a,q:'conversa',i:3200+I,o:{mujer:!!c.m,piel:I%4,camisa:['#1d1d20','#d8342b','#ffc928'][I%3],pantalon:'#2f4a6d',gorra:c.m?'':'#f3efe6'}});
 OBRAS2.push([p.x,p.z,10,()=>{const F=pu_F(p.x,p.z,p.a,piso(p.x,p.z)),w=p.w/2-.3,n=Math.max(6,Math.round(w*2/.55));for(let i=0;i<n;i++)for(let j=0;j<2;j++)F.p(UNO,(i+j)%2?'#f4f4f0':'#1d1d20',-w+(i+.5)*2*w/n,.012,(j-.5)*.5,2*w/n,.02,.5,0,0,LISO);
  const B=pu_F(q.x,q.z,p.a,piso(q.x,q.z)),z=-1.1;if(fi_fuera(...B.w(0,z),.3)){B.p(TUBO,'#c9ced1',0,1.5,z,.06,3,.06);for(let i=0;i<4;i++)for(let j=0;j<3;j++)B.p(UNO,(i+j)%2?'#f4f4f0':'#1d1d20',.18+i*.3,2.85-j*.3,z,.3,.3,.03,0,0,LISO);B.ch(0,z,.2,.2)}}])});
if(!SITIOS.some(q=>q.id==='juanwhite'))mapaTipo.juanwhite='zapato';if(!IC2.carrera)IC2.carrera=['#fff','#1d2a3a',new Path2D('M5 21V3h2v1h12v10H7v7z M7 6h3v3h3V6h3v3h3v3h-3V9h-3v3h-3V9H7z'),'evenodd'];if(!IC2.zapato)IC2.zapato=['#3563b4','#fff',new Path2D('M3 7h4l2 3 4 1 6 2.500c1.500.6 2 1.500 2 3v1H3zM3 18.500h18v1.500H3z')];
/* en carrera, los rivales salen en el minimapa */
{const f=minimapa;minimapa=function(M){f(M);const g=mp,w=mini._w||120,c=w/2,e=c/miR,oy=J.pie?0:w*.13,a=ca+PI,co=Math.cos(a),se=Math.sin(a),pon=(x,z,t,r)=>{x=(x-J.x)*e;z=(z-J.z)*e;const X=x*co-z*se,Y=x*se+z*co+oy;if(Math.hypot(X,Y)>c-7)return;if(t)return icono(g,c+X,c+Y,t,r);g.beginPath();g.arc(c+X,c+Y,4.5,0,7);g.fillStyle=r;g.fill();g.lineWidth=2;g.strokeStyle='#1d2a3a';g.stroke()};
  if(CARR.on)for(const r of CARR.R)pon(r.x,r.z,null,r.col)}}
/* ---- interfaz ---- */
const CARU=(()=>{const st=document.createElement('style');st.textContent=`#carp{position:absolute;inset:0;margin:auto;width:min(580px,calc(100% - 28px));height:max-content;max-height:calc(100% - 20px);z-index:4;background:var(--crema);color:var(--ink);border-radius:14px;box-shadow:0 0 0 3px var(--ink),0 5px 0 3px var(--ink);padding:16px 20px;display:grid;gap:12px;font:500 17px/1.3 Barlow,sans-serif}
#carp h2{margin:0;font:400 28px/1.05 var(--letra);color:var(--rojo);text-wrap:balance}#carp p{margin:0}#carp .k{display:flex;flex-wrap:wrap;gap:4px 18px;font-weight:700}#carp .o{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-weight:700}#carp .o button{min-height:46px;padding:0 14px;border-radius:9px;background:#1d2a3a1c}#carp .o button[aria-pressed=true]{background:var(--ink);color:var(--crema)}#carp .o button:disabled{opacity:.4}
#carp .b{display:grid;grid-template-columns:1fr 1.5fr;gap:12px}#carp .b button{min-height:54px;border-radius:9px;font-size:19px;background:#fff;box-shadow:0 0 0 3px var(--ink)}#carp .b .ok{background:var(--rojo);color:#fff}
#carh{position:absolute;left:0;right:0;margin:auto;top:var(--a);width:max-content;display:flex;gap:14px;align-items:center;background:#1d2a3ae0;color:var(--crema);border-radius:14px;padding:7px 8px 7px 15px;font:700 16px/1.15 Barlow,sans-serif;font-variant-numeric:tabular-nums;pointer-events:auto}#carh b{font:400 27px/1 var(--num);color:var(--sol)}#carh span{display:grid}#carh button{min-height:44px;padding:0 13px;border-radius:9px;background:var(--crema)}
#carc{position:absolute;left:0;right:0;top:26%;text-align:center;font:400 clamp(70px,20cqh,130px)/1 var(--num);color:var(--sol);-webkit-text-stroke:.14em var(--ink);paint-order:stroke fill;pointer-events:none;z-index:3}#esc.carrera #obj,#esc.carrera #reloj{display:none}@container (max-height:430px){#carp{padding:11px 16px;gap:8px;font-size:16px}#carp h2{font-size:24px}#carp .b button{min-height:48px}#carh{gap:9px;font-size:14px;padding:4px 5px 4px 11px}#carh b{font-size:21px}#carh button{padding:0 9px}}`;document.head.append(st);
 const mk=(id,h,p)=>{const e=document.createElement('div');e.id=id;e.hidden=true;e.innerHTML=h;p.append(e);return e};const p=mk('carp','<h2></h2><p class="d"></p><div class="k"></div><div class="o" role="group" aria-label="Apuesta"></div><div class="b"><button type="button">Ahora no</button><button type="button" class="ok">Correr</button></div>',$('esc'));p.setAttribute('role','dialog');
 const h=mk('carh','<b></b><span><i style="font-style:normal"></i><u style="text-decoration:none"></u></span><button type="button">Dejar</button>',$('hud')),c=mk('carc','',$('esc'));return{p,h,c}})();
let car_ap=0;
function car_abre(c){if(CARR.on||CARR.panel||RO.on||act)return;CARR.panel=1;CARR.C=c;car_ap=0;const T_=car_g().t[c.id],p=CARU.p;p.children[0].textContent=c.n;p.children[1].textContent=`${c.q}: ${c.d}.`;
 p.children[2].innerHTML=`<span>${metros(c.tot)}</span><span>${c.vu>1?c.vu+' vueltas':'Una pasada'}</span><span>Primero: ${cop(c.pr[0])}</span><span>${T_?'Tu mejor tiempo: '+car_t(T_):'Sin tiempo todavía'}</span>`;
 const o=p.children[3];o.textContent='Apuesta: ';CAR_AP.forEach(v=>{const b=document.createElement('button');b.type='button';b.textContent=v?cop(v):'Nada';b.disabled=v>G.plata;b.setAttribute('aria-pressed',v===0);b.onclick=()=>{car_ap=v;o.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b))};o.append(b)});
 CTRL.activo=false;CTRL.suelta();J.v=0;p.hidden=false;const[no,si]=p.children[4].children;no.onclick=()=>car_cierra();si.onclick=()=>{car_cierra();car_empieza(c,car_ap)};si.focus({preventScroll:true});bip(620)}
function car_cierra(){CARR.panel=0;CARU.p.hidden=true;CTRL.activo=true;if(CTRL.pc)CTRL.captura();if(document.activeElement)document.activeElement.blur()}
addEventListener('keydown',e=>{if(CARR.panel){if(e.code==='Escape'||e.code==='KeyM'||e.code==='KeyP'){e.stopImmediatePropagation();e.preventDefault();car_cierra()}else if(e.code==='KeyE'&&!e.repeat){e.stopImmediatePropagation();CARU.p.querySelector('.ok').click()}}else if(CARR.on&&e.code==='KeyL'&&!pausa)car_deja()},true);
CARU.h.lastChild.onclick=()=>car_deja();
/* ---- arranque ---- */
const CAR_COL=['#1f9bd1','#8bd12f','#e24fa0','#ff8a1f'];
function car_empieza(c,ap=0){if(CARR.on||act||ESC||J.cae)return false;audio();const nR=c.vm>20?3:4;G.plata-=ap;guarda();
 /* moto: la que uno trae, la propia, o una prestada */
 let v=J.pie?null:J.veh.tp==='moto'?J.veh:null;if(!v){if(!J.pie){J.v=0;baja()}if(VM&&motoOk())v=VM;else{v=VEHS.find(q=>q.car);if(!v){const m=geMoto('#ffc928');S.add(m);v=suelto(m,'moto',c.x,c.z,0,{car:1})}}}
 const p=car_en(c,1,.9);Object.assign(v,{x:p.x,z:p.z,a:p.a,tum:0,tumT:0,vx:0,vz:0,sucio:1});if(J.pie||J.veh!==v)monta(v);J.x=p.x;J.z=p.z;J.a=ca=p.a;J.y=piso(p.x,p.z);J.v=0;
 /* menos trafico mientras tanto: los rivales ocupan esos cupos */
 CARR.fuera=TR.splice(-Math.min(nR,TR.length>>1));for(const q of CARR.fuera)if(q.m)q.m.visible=false;
 CARR.R=[];const an=c.S[0].w/2-.8;for(let i=0;i<nR;i++){const m=geMoto(CAR_COL[i]),mu=i%2===1,q=gePersona({mujer:mu,piel:i%4,camisa:CAR_COL[i],pantalon:'#23262a',casco:['#1d1d20','#f3efe6','#d8342b','#1c4fa0'][i],prenda:'camiseta pantalon zapatos',azar:70+i});q.sentado(true);q.position.set(...m.asiento);m.add(q);S.add(m);const o=cl([-2.1,-.6,-2,2][i],-an,an);CARR.R.push({m,q,mu,i,tp:'moto',col:CAR_COL[i],s:4+(i>>1)*2.6,o,ot:o,v:0,vm:c.vm*[1.07,1,.94,.87][i],hab:[1.08,1,.95,.9][i],ac:[8.4,8,7.8,7.4][i],lean:0,w:0,fin:0,cae:0,x:0,z:0,a:0,pen:0,vx:0,vz:0,oV:0})}
 Object.assign(CARR,{on:1,C:c,t:0,cp:0,vuelta:0,sale:3.6,ap,s:1,sP:1,ult:4,des:destino,caidas:0});for(const r of CARR.R)car_pone(r,0);CARU.h.hidden=false;$('esc').classList.add('carrera');car_meta();vista();car_hud(1);return true}
/* siguiente punto: la guia del mapa y el arco de cuadros */
let car_ar=null;
function car_arco(){if(car_ar)return car_ar;const g=new T.Group(),k=[],n=16;for(const s of[-1,1]){const p=new T.Mesh(cyl(.08,.1,3.9,8),new T.MeshBasicMaterial({color:'#ffc928'}));p.position.set(s,1.95,0);g.add(p)}for(let i=0;i<n;i++)for(let j=0;j<2;j++)k.push([box(1/n,.32,.05),(i+j)%2?'#f4f4f0':'#1d1d20',-.5+(i+.5)/n,3.75-j*.32,0]);const b=new T.Mesh(une(k),new T.MeshBasicMaterial({vertexColors:true}));g.add(b);g.b=b;g.visible=false;S.add(g);return car_ar=g}
function car_meta(){const c=CARR.C,s=c.CP[CARR.cp],p=car_en(c,s),g=car_arco(),w=p.w/2+.9;g.position.set(p.x,piso(p.x,p.z),p.z);g.rotation.y=p.a;g.children[0].position.x=-w;g.children[1].position.x=w;g.b.scale.x=2*w;g.visible=true;destino=[p.x,p.z];destino.n='Siguiente punto';destino.c='';ruta=null}
function car_limpia(){for(const r of CARR.R){S.remove(r.m);if(r.q.parent)r.q.parent.remove(r.q)}CARR.R=[];if(CARR.fuera){for(const q of CARR.fuera){q.e=null;TR.push(q)}CARR.fuera=null}CARR.on=0;CARR.C=null;if(car_ar)car_ar.visible=false;destino=CARR.des||null;ruta=null;CARU.h.hidden=CARU.c.hidden=true;$('esc').classList.remove('carrera')}
function car_deja(t){if(!CARR.on)return;car_limpia();msg(t||'Dejaste la carrera');bip(300)}
function car_final(){const c=CARR.C,pos=1+CARR.R.filter(r=>r.fin).length,g=car_g(),t=CARR.t,rec=!g.t[c.id]||t<g.t[c.id],pr=c.pr[pos-1]||2500,ap=pos===1?CARR.ap*2:0;if(rec)g.t[c.id]=Math.round(t*10)/10;if(pos===1)g.g=(g.g||0)+1;G.plata+=pr+ap;guarda();if(pos===1&&typeof hizo==='function')try{hizo('carrera')}catch(_){}
 msg((pos===1?'¡Ganaste!':pos+'.º puesto. '+CAR_PEN[pos%3])+' +'+cop(pr+ap));bip(880);setTimeout(()=>bip(pos===1?1320:1040),130);aviso((rec?'Tu mejor tiempo: ':'Tiempo: ')+car_t(t),rec?'bien':'info');CARR.res={pos,t,pr,ap,caidas:CARR.caidas,R:CARR.R.map(r=>+r.fin.toFixed(1)||'va en '+Math.round(r.s))};car_limpia()}
/* ---- rivales ---- */
function car_pone(r,dt){const p=car_en(CARR.C,r.s,r.o);r.x=p.x;r.z=p.z;const a=p.a-r.oV/Math.max(6,r.v)*.9;r.a=dt?r.a+angd(a,r.a)*Math.min(1,dt*9):p.a;r.m.visible=Math.hypot(r.x-J.x,r.z-J.z)<FAR+10;if(!r.m.visible)return;r.m.rotation.z=r.lean;poner(r.m,r.x,r.z,r.a,piso(r.x,r.z));r.m.rueda(r.w)}
function car_cae(r,vx=0,vz=0){if(r.cae||r.fin)return;CARR.caidas++;r.cae=.001;const p=r.q;r.m.remove(p);p.sentado(false);S.add(p);p.position.set(r.x,piso(r.x,r.z),r.z);r.ka=p.rotation.y=vx||vz?Math.atan2(vx,vz):r.a;const l=cl(Math.hypot(vx,vz)||r.v*.5,2,8);r.vx=Math.sin(r.ka)*l;r.vz=Math.cos(r.ka)*l;r.v=0;if(Math.hypot(r.x-J.x,r.z-J.z)<30){bip(75,.2,'square');globo('car'+r.i,['¡Ay, mi rodilla buena!','¡Eso no estaba en el mapa!','¡La moto primero, yo después!'][(CARR.caidas+r.i)%3],r.mu?'m':'h',p,2)}}
function car_caida(r,dt){const t=r.cae+=dt,p=r.q;r.m.tumba(cl(t*2.6,0,1)*(t>3?cl((3.5-t)*2,0,1):1));if(t<3.1){const k=Math.exp(-dt*(t<.7?.6:5)),P={x:p.position.x+r.vx*dt,z:p.position.z+r.vz*dt};empuja(P,.3);p.position.set(P.x,piso(P.x,P.z),P.z);r.vx*=k;r.vz*=k;p.visible=r.m.visible;if(p.visible){if(t<.95)p.vuela(t/.95,.5);else if(t<1.7)p.vuela(1,.5);else p.levanta(cl((t-1.7)/1.2,0,1))}}
 else if(p.parent===S){S.remove(p);p.cae(0);p.visible=true;p.sentado(true);p.position.set(...r.m.asiento);p.rotation.set(0,0,0);r.m.add(p)}if(t>=3.5){r.cae=0;r.m.tumba(0)}}
function car_rival(r,dt,OB){const c=CARR.C;if(r.cae)return car_caida(r,dt);const p=car_en(c,r.s,r.o),w=p.w/2-.95;let vt=r.fin?0:Math.min(r.vm,p.li*r.hab);
 /* que hay adelante, y por donde se pasa */r.pen-=dt;const ux=Math.sin(p.a),uz=Math.cos(p.a),me=6+r.v*1.05,L=[];for(const o of OB){if(o.q===r)continue;const X=o.x-p.x,Z=o.z-p.z,ad=X*ux+Z*uz;if(ad<-1.5||ad>me)continue;const la=Z*ux-X*uz+r.o;if(Math.abs(la)<p.w/2+1)L.push([ad,la,o.an,o.v])}
 const cho=o=>{let d=1e9,v=0;for(const q of L)if(Math.abs(q[1]-o)<q[2]&&q[0]>.2&&q[0]<d){d=q[0];v=q[3]}return[d,v]};if(r.pen<=0){r.pen=.25;let b=r.ot,e=-1e9;const cu=angd(car_en(c,r.s+16).a,p.a),ide=cl(-cu*5,-w,w)*.7+(r.i%2?.5:-.5);for(const o of[-w,-w*.5,0,w*.5,w]){const n=Math.min(cho(o)[0],me)-Math.abs(o-r.o)*.9-Math.abs(o-ide)*.6;if(n>e){e=n;b=o}}r.ot=b}
 {const[d,v]=cho(r.o+(r.ot-r.o)*.3);if(d<me)vt=Math.min(vt,Math.max(Math.sqrt(Math.max(0,v*Math.abs(v)+13*Math.max(0,d-2.3))),Math.abs(r.ot-r.o)>.6?2.2:0))}
 r.v+=vt>r.v?Math.min(vt-r.v,r.ac*(1-r.v/(r.vm+4))*dt):Math.max(vt-r.v,-(r.fin?6:10)*dt);if(r.v<0)r.v=0;const oV=cl((r.ot-r.o)*2.2,-3.6,3.6)*cl(r.v/6,0,1);r.oV+=(oV-r.oV)*Math.min(1,dt*6);r.o=cl(r.o+r.oV*dt,-w,w);r.s+=r.v*dt;r.w+=r.v*dt*3;const cu=angd(car_en(c,r.s+3).a,p.a);r.lean+=(cl(-cu*r.v*.13+r.oV*.05,-.55,.55)-r.lean)*Math.min(1,dt*7);
 /* de vez en cuando se pasan de confianza en una curva */const q=Math.floor(r.s/90);if(q!==r.tr){r.tr=q;r.sus=r.s>60&&Math.random()<.05}if(r.sus&&p.li<13&&r.v>5&&!r.fin){r.sus=0;return car_cae(r)}
 if(!r.fin&&r.s>=c.tot-1)r.fin=CARR.t;car_pone(r,dt)}
/* ---- cada cuadro ---- */
function car_paso(dt){const c=CARR.C;
 if(CARR.sale>0){CARR.sale-=dt;const p=car_en(c,1,.9);if(!J.pie){J.x=p.x;J.z=p.z;J.a=p.a;J.v=0}const n=Math.max(0,Math.ceil(CARR.sale-.6));CARU.c.hidden=false;if(n!==CARR.ult){CARR.ult=n;CARU.c.textContent=n>0?n:'¡Ya!';bip(n>0?520:1040,n>0?.18:.4,'square')}for(const r of CARR.R)car_pone(r,0);if(CARR.sale<=.6)CARR.sale=0;return}
 CARR.t+=dt;if(CARR.t>.8)CARU.c.hidden=true;
 const OB=[];for(const q of TR)if(q.m&&q.e)OB.push({x:q.x,z:q.z,an:q.moto?1.25:1.9,v:q.s});for(const q of VEHS)if(!(q===J.veh&&!J.pie)&&!q.par&&q.pm===undefined)OB.push({x:q.x,z:q.z,an:1.3,v:0});OB.push({x:J.x,z:J.z,an:1.15,v:J.pie?0:Math.max(0,J.v)});for(const r of CARR.R)if(!r.fin)OB.push({x:r.x,z:r.z,an:1.1,v:r.cae?0:r.v,q:r});for(const p of PO)if(p.m.visible)OB.push({x:p.x,z:p.z,an:1.3,v:8});
 for(const r of CARR.R)car_rival(r,dt,OB);
 /* roces y choques con el jugador */
 if(!J.pie&&!J.cae){for(const r of CARR.R){if(r.cae||Math.abs(r.x-J.x)>4||Math.abs(r.z-J.z)>4)continue;const m=pisa(J.veh,J.x,J.z,J.a,r);if(!m)continue;const s=Math.sin(J.a),o=Math.cos(J.a),rx=s*J.v-Math.sin(r.a)*r.v,rz=o*J.v-Math.cos(r.a)*r.v,q=-(rx*m.x+rz*m.z);J.x+=m.x*m.k*.7;J.z+=m.z*m.k*.7;const a=car_en(c,r.s).a;r.o+=(m.x*Math.cos(a)-m.z*Math.sin(a))*m.k*.6;if(q>5.5){car_cae(r,rx*.6,rz*.6);J.v*=.7;golpe(q);if(q>10){caer(rx*.5+m.x*3,rz*.5+m.z*3,q);break}}else if(q>.5)J.v*=1-dt*2}}
 else if(J.pie&&!J.cae)for(const r of CARR.R)if(!r.cae&&r.v>4&&Math.hypot(r.x-J.x,r.z-J.z)<.7){caer(Math.sin(r.a)*r.v,Math.cos(r.a)*r.v,r.v+3);car_cae(r);break}
 /* avance del jugador: solo busca cerca de donde iba */
 const K=c.nS,i0=Math.floor(((CARR.sP%c.L)+c.L)%c.L/c.L*K);let b=1e9,bj=0;for(let j=-12;j<=26;j++){const i=c.cierra?(i0+j+K)%K:cl(i0+j,0,K-1),q=c.S[i],d=(q.x-J.x)**2+(q.z-J.z)**2;if(d<b){b=d;bj=j}}const tope=CARR.vuelta*c.L+c.CP[CARR.cp];CARR.sP=cl(CARR.sP+bj*c.L/K,0,tope+4);CARR.s=CARR.sP;
 const m=car_en(c,c.CP[CARR.cp]),d=Math.hypot(m.x-J.x,m.z-J.z);if(d>420)return car_deja('Te fuiste lejos: se acabó la carrera');
 if(d<Math.max(13,m.w/2+6)&&!J.pie){CARR.sP=Math.max(CARR.sP,tope-8);CARR.cp++;bip(760,.08);if(CARR.cp>=c.CP.length){CARR.cp=0;CARR.vuelta++;if(CARR.vuelta>=c.vu)return car_final();msg('Vuelta '+(CARR.vuelta+1)+' de '+c.vu)}car_meta()}
 if(CARR.t>420)return car_deja('Ya recogieron la bandera');car_hud()}
let car_hT=0;function car_hud(ya){if(!ya&&(car_hT++%6))return;const c=CARR.C,pos=1+CARR.R.filter(r=>r.fin||r.s>CARR.s).length,h=CARU.h;txt2(h.children[0],pos+'.º');txt2(h.children[1].children[0],`de ${CARR.R.length+1}${c.vu>1?`, vuelta ${CARR.vuelta+1} de ${c.vu}`:''}`);txt2(h.children[1].children[1],`Punto ${CARR.cp+1} de ${c.CP.length}, ${car_t(CARR.t)}`);txt2(h.lastChild,CTRL.pc?'Dejar (L)':'Dejar')}
/* ---- enganches ---- */
const car_org=()=>{if(CARR.on||act||J.cae||SA.aire)return null;const r=J.pie?2.6:4.6;return Math.abs(J.v)<(J.pie?9:4)&&CAR_L.find(c=>Math.hypot(c.x-J.x,c.z-J.z)<r)||null};
{const f=gi_accion;gi_accion=()=>f()||(!ro_ocupado()&&car_org()?'Carrera':'');
 const u=usar;usar=function(){if(CARR.panel)return;if(jug&&!pausa&&!RO.on&&!ro_ocupado()&&!(J.pie&&cercaM())){const c=car_org();if(c&&!(J.pie&&(gi_maquina()||cartonDe()>=0)))return car_abre(c)}u()};
 const p=paso;paso=function(dt){if(CARR.panel){J.v=0;if(J.cae)car_cierra()}if(CARR.on)listo=false;p(dt);if(CARR.on&&!ESC&&!RO.on)car_paso(dt);else if(!CARR.on&&!J.pie&&!CARR.panel){const c=car_org();if(c&&CARR.av!==c){CARR.av=c;globo('caro',CTRL.pc?'¿Corres? Frena y dale a la E':'¿Corres? Frena y toca Bajar',c.q,c.x,piso(c.x,c.z)+2.1,c.z)}else if(!c)CARR.av=null}};
 const h=hospital;hospital=function(){if(CARR.on)car_deja('La carrera sigue sin ti');h()};const a=arresto;arresto=function(){if(CARR.on)car_deja('La policía paró la carrera');a()};const b=ubica;ubica=function(){if(CARR.on)car_limpia();b()}}
window.carreras={CARR,CAR_L,car_abre,car_cierra,car_empieza,car_deja,car_en,car_org};
