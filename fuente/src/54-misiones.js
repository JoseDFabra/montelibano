/* ---- mundo abierto: gente que ofrece favores, tarjeta de oferta, cuaderno, mototaxi, El mirador y la cometa ----
 Nada empieza solo. Todo favor pasa por ofrece({...}) y uno decide. MI.of = oferta abierta (o null).
 hizo('clave') marca algo en el cuaderno. falla(t) guarda la mision para reintentar desde el ultimo punto; dejar() la suelta sin castigo.
 El tanque (53-trepar.js) llama alCoronar() al llegar arriba y alBajarTanque() al dejarlo; da TANQUE={x,z,y,base,arriba,mirador(v),enMirador}. */
const MI={of:null,rein:null,g:[],tx:null,txT:25,sT:0,escT:-1e9,aire:0,salT:0,mir:null,no:{}};
const PMOTO=90000,mi_tanque=()=>typeof TANQUE!=='undefined'&&TANQUE&&isFinite(TANQUE.x)?TANQUE:null,mi_ocup=()=>typeof CARR!=='undefined'&&!!CARR.on;
const mi_trepa=()=>typeof TR_!=='undefined'&&TR_.on>0;/* trepando, el boton es de la escalera */
const mi_hechas=()=>MIS.filter(m=>G.h[m.id]).length;
function hizo(k){if(!G.cu||G.cu[k])return;G.cu[k]=1;guarda();const q=mi_lista().find(q=>q.k===k);if(q)setTimeout(()=>aviso('Al cuaderno: '+q.t,'bien'),2400)}
/* favores que no salen de MIS */
const MIR={id:'mirador',n:'El mirador',q:'El mirador',pay:12000,mira:1,fin:'¡Ya conoces tu pueblo!'};
const COM={id:'cometa',n:'La cometa',q:'El pelao del parque',v:['h','¡Ey! ¡Mi cometa se quedó enredada en el tanque! ¿Me la bajas?'],pay:8000,com:1,fin:'¡Volvió a volar!',meta:()=>act.i?[MI.nino.x,MI.nino.z]:mi_tanque().base};
/* ---- la gente en su puesto ---- */
const mi_libre=(x,z,r=.45)=>!cerca(x,z).some(b=>dentro(b,x,z,r));
/* un puesto en el anden: del lado y a la altura de la calle que quede mas cerca del punto pedido, sin nada encima y nunca sobre la calzada de OTRA calle (en las esquinas el anden de una cae en medio de la que cruza) */
const mi_via=(x,z,m=.5)=>{const c=calleCerca(x,z);return!!c&&c.d<m};
function mi_sitio(x,z){const q=enCalle(x,z),s=q[2];let m=null,e=1e9;for(let t=-14;t<=14;t+=2)for(const l of[1,-1]){const o=s.w/2+ANDEN*.62,X=q[0]+s.ux*t-s.uz*l*o,Z=q[1]+s.uz*t+s.ux*l*o,d=Math.hypot(X-x,Z-z)+(mi_libre(X,Z)?0:60)+(mi_via(X,Z)?120:0);if(d<e){e=d;m=[X,Z,Math.atan2(s.uz*l,-s.ux*l)]}}return m}
const mi_gente=()=>[
 {n:'Don Rafa',p:[-27,-2],L:[0,1],o:{piel:2,camisa:'#e9ecee',pantalon:'#5b4a3a',sombrero:true}},
 {n:'Doña Carmen',p:[-355,523],L:[5,3],o:{mujer:true,piel:2,camisa:'#c94f8a',falda:'#6a3b7a'}},
 {n:'La vendedora',p:[180,-238],L:[4],o:{mujer:true,piel:0,camisa:'#4fb0a5',falda:'#8b3f6b'}},
 {n:'El DJ',p:[290,262],L:[6],o:{piel:3,camisa:'#1d2a3a',pantalon:'#2f4a6d',gorra:'#ffc928'}},
 {n:'Los del taller',p:[560,350],L:[7],o:{piel:1,camisa:'#2b6f8a',pantalon:'#3d4450',gorra:'#d8342b'}},
 {n:'El pelao del parque',p:[800,590],L:['cometa'],nino:1,o:{piel:2,camisa:'#1f9bd1',pantalon:'#d8342b',prenda:'bermuda'}},
 {n:'El del cobro',p:[-420,240],L:[2],o:{piel:1,camisa:'#9ccb6b',pantalon:'#3d4450',gorra:'#1d2a3a'}},
 {n:'El mototaxista',p:[172,-175],L:[8],o:{piel:3,camisa:'#ffc928',pantalon:'#2f4a6d'}}];/* los demas barrios: 86-misiones-barrios.js */
const mi_m=k=>k==='cometa'?COM:typeof k==='object'?k:MIS[k];
function mi_letrero(t,f){const k=document.createElement('canvas');k.width=k.height=64;const g=k.getContext('2d');g.fillStyle=f;g.strokeStyle='#1d2a3a';g.lineWidth=5;g.lineJoin='round';g.beginPath();g.moveTo(27,48);g.lineTo(32,60);g.lineTo(38,48);g.arc(32,28,21,1.25,1.95+6.28,false);g.closePath();g.stroke();g.fill();g.fillStyle='#1d2a3a';g.font='900 33px "Arial Black",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,32,29);return new T.CanvasTexture(k)}
function creaFavores(){MI.tx1=mi_letrero('!','#ffc928');MI.tx2=mi_letrero('!','#e9e2cc');
 MI.g=mi_gente().map((g,i)=>{const[x,z,a]=mi_sitio(...g.p),m=gePersona(g.o),s=new T.Sprite(new T.SpriteMaterial({map:MI.tx1,fog:false,transparent:true}));if(g.nino)m.scale.setScalar(.68);m.visible=false;s.scale.setScalar(.55);s.visible=false;S.add(m,s);return Object.assign(g,{i,m,s,x,z,a,a0:a,k:0})});
 MI.nino=MI.g[5];MI.pas=gePersona({mujer:true,piel:2,camisa:'#c94f8a',falda:'#6a3b7a'});MI.pas.visible=false;S.add(MI.pas);
 const c=MI.com=new T.Group(),f=(p,k)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p.flat(),3));g.computeVertexNormals();c.add(new T.Mesh(g,new T.MeshBasicMaterial({color:k,side:T.DoubleSide})))};f([[0,.5,0],[-.36,.1,0],[0,.1,0]],'#d8342b');f([[0,.5,0],[0,.1,0],[.36,.1,0]],'#ffc928');f([[0,.1,0],[-.36,.1,0],[0,-.5,0]],'#1f9bd1');f([[0,.1,0],[0,-.5,0],[.36,.1,0]],'#2f9a4a');for(let i=0;i<4;i++)f([[-.07,-.58-i*.17,0],[.07,-.66-i*.17,0],[-.05,-.72-i*.17,0]],i%2?'#d8342b':'#ffc928');c.visible=false;S.add(c)}
/* la gente que sale en los mapas */
const mi_hay=g=>!g.nino||!!(mi_tanque()&&G.cu&&G.cu.tanque);
let mi_puntos=()=>MI.g.filter(mi_hay).map(g=>[g.x,g.z,g.n,'fav'+g.i]);
/* favores de esa persona: primero los que no se han hecho, en el orden de la historia */
function mi_favores(g){const L=g.L.map(k=>({m:mi_m(k)}));if(g.i===0&&!G.propia)L.push({moto:1});return[...L.filter(q=>q.m&&!G.h[q.m.id]),...L.filter(q=>q.moto),...L.filter(q=>q.m&&G.h[q.m.id])]}
function miCerca(){if(!jug||act||MI.of||MI.rein||!J.pie||J.cae||ESC||mi_trepa()||mi_ocup())return null;let b=null,e=2.4;for(const g of MI.g){if(!g.m.visible)continue;const d=Math.hypot(g.x-J.x,g.z-J.z);if(d<e){e=d;b=g}}return b}
function hablar(g){const L=mi_favores(g),q=L[g.k%L.length],m=q.m,o={g,n:g.n,p:[g.x,g.z],r:5.5,otro:L.length>1?()=>{g.k++;hablar(g)}:null};if(q.moto)Object.assign(o,{t:'Tu propia moto',l:`Te vendo la azul, bien cuidada. ${G.plata<PMOTO?'Cuando tengas la plata, vienes.':'¿Cerramos el trato?'}`,pay:-PMOTO,si:G.plata<PMOTO?'Después vengo':'Comprar',ok:mi_compra});
 else Object.assign(o,{t:m.n,l:m.v[1],pay:m.pay,ya:G.h[m.id]?'Ya se lo hiciste una vez. ¿Lo repites?':mi_dato(g,m)||'¿Le haces el favor?',ok:()=>inicia(m)});
 ofrece(o);const a=m&&AUD[m.v[0]+'|'+m.v[1]];if(a&&!mudo&&!TURNO.on)habTurno(a,{de:{x:g.x,z:g.z}})}
/* el hilo de la historia solo cambia lo que dicen */
const mi_dato=(g,m)=>m.id==='cobro'&&G.h.moto?'Doña Carmen habló bien de ti. ¿Le haces el favor?':m.id==='maqueta'&&G.h.moto?'Se acuerda de que la llevaste al puerto. ¿Le haces el favor?':m.id==='pico'&&mi_hechas()>3?'Ya todos te conocen. ¿Le haces el favor?':'';
function mi_compra(){if(G.plata<PMOTO)return;G.plata-=PMOTO;G.propia=1;guarda();creaCosas();vista();msg('¡Moto propia!');bip(880);setTimeout(()=>bip(1180),130);hizo('propia')}
/* ---- tarjeta de oferta: el mundo sigue andando mientras decides ---- */
{const s=document.createElement('style');s.textContent=`
#of{position:absolute;left:0;right:0;margin:auto;bottom:var(--b);width:min(480px,calc(100% - 40px));background:var(--crema);border-radius:14px;box-shadow:0 0 0 3px var(--ink),0 0 0 6px var(--sol);padding:11px 15px 13px;pointer-events:auto;z-index:4;animation:entra .18s}
#of header{display:flex;gap:10px;align-items:baseline;justify-content:space-between}#of h3{margin:0;font:400 20px/1.1 var(--letra);color:var(--rojo)}#of header b{font:400 16px/1 var(--num);white-space:nowrap}
#of p{margin:4px 0 0;font-size:16px;line-height:1.27;font-weight:500;text-wrap:pretty}#of p b{font-weight:700}#of .y{font-weight:700;margin-top:5px}#of .y:empty{display:none}
#of div{display:flex;gap:9px;margin-top:10px}#of button{flex:1 1 0;min-height:52px;border-radius:10px;padding:4px 8px;font-size:17px;box-shadow:0 0 0 2.5px var(--ink);display:flex;align-items:center;justify-content:center;gap:8px}#of button:active{transform:translateY(3px)}
#ofs{background:var(--sol);flex-grow:1.35!important}#ofn{background:#fff}#ofo{background:#ecdcb4;flex-grow:.8!important}.tac #of kbd,.tac #dej kbd{display:none}#of kbd{font-size:13px;padding:0 6px}
.tac #of{left:calc(max(18px,var(--sl)) + 142px);right:calc(max(16px,var(--sr)) + 206px);bottom:max(10px,var(--sb));margin:0 auto;width:auto;max-width:480px;padding:8px 12px 11px}.tac #of h3{font-size:18px}.tac #of p{font-size:15px}
#hud:has(#of:not([hidden])) #sub,#hud:has(#of:not([hidden])) #ctx,#hud:has(#of:not([hidden])) #teclas{visibility:hidden}
.cine #of,.cine #dej,.cine #mira{display:none!important}
#dej{pointer-events:auto;margin-top:7px;min-height:44px;padding:0 13px;border-radius:9px;background:var(--crema);font-size:15px;display:flex;align-items:center;gap:7px;width:max-content}#dej:active{transform:translateY(3px)}#dej kbd{font-size:13px;padding:0 6px}
#mira{position:absolute;left:50%;top:50%;width:92px;height:92px;margin:-46px;pointer-events:none}#mira svg{width:100%;height:100%;fill:none;overflow:visible}
`;document.head.append(s);
 const e=document.createElement('section');e.id='of';e.hidden=true;e.setAttribute('role','dialog');e.setAttribute('aria-labelledby','oft');e.innerHTML='<header><h3 id="oft"></h3><b id="ofp"></b></header><p id="ofl"></p><p class="y" id="ofy"></p><div><button id="ofs" type="button"><kbd>E</kbd><span></span></button><button id="ofo" type="button"><kbd>Q</kbd><span>Otro</span></button><button id="ofn" type="button"><kbd>Esc</kbd><span></span></button></div>';$('hud').append(e);
 const d=document.createElement('button');d.id='dej';d.type='button';d.hidden=true;d.innerHTML='<kbd>X</kbd><span>Dejar misión</span>';$('obj').append(d);
 const r=document.createElement('div');r.id='mira';r.hidden=true;r.innerHTML='<svg viewBox="0 0 92 92" aria-hidden="true"><circle cx="46" cy="46" r="34" stroke="#1d2a3a" stroke-width="9" opacity=".75"/><circle cx="46" cy="46" r="34" stroke="#fff6df" stroke-width="4"/><circle id="mirp" cx="46" cy="46" r="34" stroke="#ffc928" stroke-width="8" pathLength="100" stroke-dasharray="0 200" transform="rotate(-90 46 46)"/><circle cx="46" cy="46" r="3.500" fill="#ffc928" stroke="#1d2a3a" stroke-width="2"/></svg>';$('hud').append(r);
 const cl_=(i,f)=>{$(i).addEventListener('click',q=>{q.stopPropagation();f();$(i).blur();if(CTRL.pc&&jug&&!pausa)CTRL.captura()})};cl_('ofs',()=>acepta());cl_('ofn',()=>cierraOferta());cl_('ofo',()=>MI.of&&MI.of.otro&&MI.of.otro());cl_('dej',()=>dejar());
 addEventListener('keydown',q=>{if(!jug||pausa||q.repeat||q.ctrlKey||q.metaKey||q.altKey)return;const k=q.code;if(MI.of&&k==='Escape'){MI.escT=performance.now();cierraOferta()}else if(MI.of&&MI.of.otro&&k==='KeyQ')MI.of.otro();else if(MI.of&&k==='Enter'&&q.target.closest&&q.target.closest('#of'));else if(act&&!MI.of&&k==='KeyX')dejar();else return;q.stopImmediatePropagation();if(k!=='Enter')q.preventDefault()},true)}
/* {t titulo, n quien, l lo que dice, pay, ya pregunta, si, no, ok, nok, otro, p:[x,z] y r: se cierra sola si uno se aleja, dur: segundos} */
function ofrece(o){MI.of=Object.assign({t0:reloj,ms:performance.now()},o);txt('oft',o.t);txt('ofp',o.pay?(o.pay>0?'+':'')+cop(Math.abs(o.pay)):'');const l=$('ofl');l.textContent='';if(o.n){const b=document.createElement('b');b.textContent=o.n+': ';l.append(b)}l.append(o.l);txt('ofy',o.ya||'');$('ofs').lastElementChild.textContent=o.si||'Aceptar';$('ofn').lastElementChild.textContent=o.no||'Ahora no';$('ofo').hidden=!o.otro;$('of').hidden=false;bip(560,.09)}
function mi_tapa(){MI.of=null;$('of').hidden=true}
function acepta(){const o=MI.of;if(!o||performance.now()-o.ms<250)return;mi_tapa();if(o.ok)o.ok()}
function cierraOferta(){const o=MI.of;if(!o)return;mi_tapa();if(o.g)o.g.k=0;if(o.nok)o.nok();bip(320,.08)}
/* la oferta y el Hablar van antes que cualquier otro uso del boton (70-inicio.js lo llama primero) */
function mi_usar(){if(!jug||pausa||ESC)return false;if(MI.of){acepta();return true}const g=cartonDe()<0&&miCerca();if(g)hablar(g);return!!g}
{const f=usar;usar=function(){mi_usar()||f()}}
/* ---- dejar, fallar y volver a intentar ---- */
function mi_limpia(){for(const g of[yo.cuerpo,yoM.cuerpo])if(MI.com&&MI.com.parent===g)g.remove(MI.com);if(MI.com&&!MI.vuela)MI.com.visible=false}
function dejar(){if(!act)return;const m=act.m;act=null;MI.rein=null;ruta=null;if(m.car)cartones.forEach(c=>c.visible=true);mi_limpia();mira();prox();aviso(m.mira?'Listo. Arriba te espera cuando quieras':'La dejaste. Todo bien, el pueblo es tuyo','info');bip(420,.1)}
/* lo delicado (pico, maqueta, piñata) solo cuenta golpes de verdad: ni roces, ni que a uno lo choquen casi quieto, ni dos en 2 segundos. f = fuerza, v = a cuanto iba uno */
function mi_golpe(f,v){if(!act||!act.m.gol||!(act.i>0)||f<7.5||v<5||reloj<(act.gt||0))return;act.gt=reloj+2;act.g++;if(act.g>=act.m.gol)fin(false,act.m.rom);else msg('¡Cuidado! Golpe '+act.g+' de '+act.m.gol)}
/* la voz del DJ se corta antes de los "tres golpes": ahora aguanta seis */
{const v='h|Hay verbena en la loma. Ese picó tiene que llegar entero',a=AUD[v+': tres golpes y se daña'];if(a&&!AUD[v])AUD[v]=[a[0],Math.round(a[1]*15/22/120)*120]}
function falla(t){if(!act)return;MI.rein={a:act,t:3};act=null;ruta=null;mira();prox();if(t)msg(t);bip(180)}
function mi_otra(a){act=a;a.g=0;if(a.m.com&&a.i===1)mi_lleva();if(a.m.com){mira();ruta=null;return}const c=a.cp,q=cll(c.x,c.z),e=enCalle(...q)[2];if(a.m.jun){if(!J.pie){J.v=0;baja()}J.x=c.x;J.z=c.z;J.v=0}
 else{if(!VM)creaCosas();if(J.pie||J.veh!==VM){if(!J.pie)Object.assign(J.veh,{x:J.x,z:J.z,a:J.a,sucio:1});J.v=0}let l=Math.atan2(e.ux,e.uz);if(Math.cos(l-c.a)<0)l+=PI;VM.x=q[0];VM.z=q[1];VM.a=l;monta(VM)}
 ca=J.a;J.y=piso(J.x,J.z);J.cae=null;SA.ok=0;ruta=null;vista();mira()}
/* al empezar: si no hay moto a la mano, te la acercan */
function mi_arrima(){const v=J.veh||VM;if(!J.pie||v&&Math.hypot(v.x-J.x,v.z-J.z)<35)return;if(!VM)creaCosas();const q=mi_orilla(J.x,J.z);Object.assign(VM,{x:q[0],z:q[1],a:q[2],tum:0,tumT:0,sucio:1});if(VM.m.tumba)VM.m.tumba(0);J.veh=VM;ponCargas(VM);aviso('Te acercaron la moto','info')}
/* un cupo libre al borde de la calle */
function mi_orilla(x,z){const q=enCalle(x,z),s=q[2];let m=null,e=1e9;for(let t=-16;t<=16;t+=2)for(const l of[1,-1]){const o=s.w/2-.7,X=q[0]+s.ux*t-s.uz*l*o,Z=q[1]+s.uz*t+s.ux*l*o,d=Math.hypot(X-x,Z-z)+(VEHS.some(v=>v!==VM&&Math.hypot(v.x-X,v.z-Z)<2.3)||!mi_libre(X,Z,.6)?80:0)+(Math.hypot(X-x,Z-z)<1.6?20:0)+(MI.g.some(g=>Math.hypot(g.x-X,g.z-Z)<3.4)?40:0);if(d<e){e=d;m=[X,Z,Math.atan2(s.ux*l,s.uz*l)]}}return m}
/* ---- letrero de arriba: en paseo libre queda vacio ---- */
function mi_letra(M){let a='',b='',r='';if(act){const m=act.m;
  if(m.mira){const q=MI.mir&&MI.mir.L[act.i];a=q?`Busca y apunta: ${q.n}`:'';b=`${act.i} de 5. `+(MI.pista||'')}
  else if(m.com){a=act.i?'Llévale la cometa al pelao del parque':'Sube al tanque por la cometa';b=M&&!(act.i===0&&mi_tanque().arriba)?'a '+metros(faltan(Math.hypot(M[0]-J.x,M[1]-J.z))):''}
  else{a=act.vu?'Vuelve donde Don Rafa por tu plata':m.jun?`${m.o} (${act.f.filter(x=>!x).length}/${act.f.length})`:J.pie?'Súbete a tu moto o a la que encuentres':m.ps[act.i].o;b=M?'a '+metros(destino?Math.round(Math.hypot(M[0]-J.x,M[1]-J.z)):faltan(Math.hypot(M[0]-J.x,M[1]-J.z))):''}
  if(m.tope){const t=Math.min(act.t,599);r=(t/60|0)+':'+String(t%60|0).padStart(2,'0')}}
 else if(destino){a='Vas para '+(destino.n||destino.c||'el punto marcado');b='a '+metros(faltan(0))}
 txt('o1',a);txt('o2',b);txt('reloj',r);const d=$('dej');if(d.hidden===!!act)d.hidden=!act}
/* ---- mototaxi: alguien levanta la mano; paras o sigues ---- */
function mi_taxi(dt){const x=MI.tx,p=MI.pas;if(x){const d=Math.hypot(x.x-J.x,x.z-J.z);x.t+=dt;p.quieta=false;p.visible=true;p.position.set(x.x,piso(x.x,x.z),x.z);p.rotation.y+=angd(Math.atan2(J.x-x.x,J.z-x.z),p.rotation.y)*Math.min(1,dt*5);p.quieto(reloj);if(x.st==='fin'?x.t<3.4:!x.no&&!MI.of&&d<60)p.saluda((x.t%1.7)/1.7);
   if(!x.st&&!x.no&&d<26&&!x.dijo&&!ocupado()){x.dijo=1;globo('taxi','¡Ey, moto!','m',p,2)}
   if(x.st==='fin'?x.t>12&&d>14||d>60:d>140||x.no&&d>35||act&&!MI.of){p.visible=false;MI.tx=null;MI.txT=45+Math.random()*50;return}
   if(!x.st&&!x.no&&!act&&!MI.of&&!J.pie&&J.veh.tp==='moto'&&d<7&&Math.abs(J.v)<1.8)ofrece({t:'Mototaxi',n:'Una pasajera',l:`¿Me llevas ${x.b[0]}?`,pay:x.pay,p:[x.x,x.z],r:9,nok(){x.no=1},ok(){p.visible=false;MI.tx=null;MI.txT=40+Math.random()*40;inicia({id:'taxi',n:'Mototaxi',lib:1,pay:x.pay,rap:x.L/8+25,ps:[{o:'Lleva a la pasajera '+x.b[0],p:x.b[1],c:'persona'}],fin:'¡Llegamos!'})}});return}
 if(act||MI.of||J.pie||!J.veh||J.veh.tp!=='moto'||bus||J.cae||J.v<4)return;if((MI.txT-=dt)>0)return;MI.txT=3;
 const D=60+J.v*1.6,q=enCalle(J.x+Math.sin(J.a)*D,J.z+Math.cos(J.a)*D),s=q[2];if(Math.hypot(q[0]-J.x,q[1]-J.z)<42)return;const l=Math.cos(J.a)*s.uz+Math.sin(J.a)*s.ux>0?1:-1,o=s.w/2+.55,X=q[0]-s.uz*l*o,Z=q[1]+s.ux*l*o;if(!mi_libre(X,Z)||MI.g.some(g=>Math.hypot(g.x-X,g.z-Z)<14))return;
 const L=LUG.filter(b=>{const d=Math.hypot(b[1][0]-X,b[1][1]-Z);return d>150&&d<620});if(!L.length)return;const b=L[Math.random()*L.length|0],lon=dist(...b[1]).get(nodoDe(X,Z))||400;MI.tx={x:X,z:Z,t:0,b,L:lon,pay:Math.max(3000,Math.round(lon/60)*500)};p.rotation.y=Math.atan2(J.x-X,J.z-Z)}
/* ---- premios que no interrumpen ---- */
const MI_VIS=['plaza','catedral','alcaldia','mercadoviejo','olimpica','hospital','policia','hotelplaza','gasolinera','colegio','cancha','terminal','cementerio','gim_bestial','gim_legion','monare','cosechero','parquevillamatoso','parqueospina','parquesanbernardo','bloque'];
const mi_sit=()=>sitiosMapa().filter(q=>MI_VIS.includes(q.id)),mi_nsi=()=>Object.keys(G.si||{}).length;
/* lo que las misiones ponen en el mapa grande: quien ofrece favores y lo que se encendio desde el mirador */
let mi_mapa=()=>[...(act?[]:MI.g.filter(mi_hay).map(g=>({id:'fav'+g.i,tipo:'mision',n:g.n,entrar:false,hace:'Tiene un favor pa ti, si quieres',x:g.x,z:g.z,o:0}))),...sitiosMapa().filter(q=>G.mk[q.id]).map(q=>({...q,tipo:'vista',o:0}))];
function mi_premios(dt){MI.salT-=dt;if(!J.pie&&J.veh.tp==='moto'){if(J.air>.05)MI.aire=Math.max(MI.aire,J.air);else{if(MI.aire>.55&&MI.salT<=0){MI.salT=20;G.plata+=500;guarda();aviso('¡Tremendo salto! +$500','bien');hizo('salto')}MI.aire=0}}else MI.aire=0;
 if((MI.sT-=dt)>0)return;MI.sT=.6;
 if(!act&&!MI.of&&!J.cae)for(const{id:k,n,x,z}of mi_sit())if(!G.si[k]&&Math.hypot(x-J.x,z-J.z)<26){G.si[k]=1;if(reloj>4){G.plata+=500;aviso('Conociste: '+n+'. +$500','bien')}guarda();if(mi_nsi()>=8)hizo('sitios');break}
 if(typeof GIM!=='undefined'&&GIM.on&&GIM.fin)hizo('entrenar');
 if(typeof AVI!=='undefined')for(const a of AVI.L)if(a.est==='llega'&&a.h<1&&a.g.visible&&a.d<600)hizo('avion')}
/* ---- cuaderno: la lista. La pantalla (Misiones, en Pausa) esta en 72-misiones-pausa.js ---- */
function mi_lista(){const L=MIS.map((m,i)=>{const g=MI.g.find(g=>g.L.includes(i));return{k:'m_'+m.id,t:m.n,d:m.q,ya:!!G.h[m.id],p:g&&[g.x,g.z,g.n]}}),t=mi_tanque(),c=k=>!!G.cu[k],R=MI.g[0],gm=Object.keys(LUGAR).find(k=>k.startsWith('gim_'));
 if(t){const p=[...t.base,'el tanque elevado'];L.push({k:'tanque',t:'Trepar el tanque',d:'Arriba hay sorpresa',ya:c('tanque'),p});if(c('tanque'))L.push({k:'m_mirador',t:'El mirador',d:'Desde arriba del tanque',ya:!!G.h.mirador,p},{k:'m_cometa',t:'La cometa',d:'El pelao del parque',ya:!!G.h.cometa,p:[MI.nino.x,MI.nino.z,MI.nino.n]})}
 L.push({k:'propia',t:'Tener moto propia',d:cop(PMOTO)+', con Don Rafa',ya:!!G.propia,p:R&&[R.x,R.z,R.n]},{k:'taxi',t:'Llevar una pasajera',d:'Para si alguien levanta la mano',ya:c('taxi')},{k:'entrenar',t:'Entrenar',d:'En un gimnasio o en el Parque San Isidro',ya:c('entrenar'),p:gm&&[LUGAR[gm][0],LUGAR[gm][1],'el gimnasio']},{k:'sitios',t:'Conocer 8 sitios del pueblo',d:`Vas en ${mi_nsi()}`,ya:c('sitios')},{k:'avion',t:'Ver aterrizar un avión',d:'En El Pindo',ya:c('avion'),p:LUGAR.pindo&&[LUGAR.pindo[0],LUGAR.pindo[1],'El Pindo']},{k:'gallera',t:'Apostarle a un gallo',d:'En la Gallera Canta Níquel, en diagonal a La Central',ya:c('gallera'),p:LUGAR.gallera&&LUGAR.gallera.slice(0,3)},{k:'salto',t:'Un salto bien alto en moto',d:'Busca una rampa y dale',ya:c('salto')});if(typeof carreraGanada==='function')L.push({k:'carrera',t:'Ganar una carrera',d:'Contra los del barrio',ya:c('carrera')||carreraGanada()>0});return L}
/* ---- el mirador ---- */
const MIRL=['catedral','gim_bestial','glorieta','olimpica','terminal','alcaldia','hospital','mercadoviejo','cancha','colegio','cementerio','hotelplaza','gasolinera','parquesanbernardo'];
function mi_escoge(){const t=mi_tanque(),H=sitiosMapa().filter(q=>MIRL.includes(q.id)).map(q=>({k:q.id,n:q.n,x:q.x,z:q.z,d:Math.hypot(q.x-t.x,q.z-t.z),a:Math.atan2(q.x-t.x,q.z-t.z)})).filter(q=>q.d>70),L=[];baraja(H);for(const s of[.3,.16,.05,0])for(const q of H)if(L.length<5&&!L.includes(q)&&L.every(o=>Math.abs(angd(o.a,q.a))>s))L.push(q);return L}
function mi_rotulo(n){const k=document.createElement('canvas');k.width=512;k.height=160;const g=k.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='700 50px Barlow,sans-serif';g.lineJoin='round';g.lineWidth=13;g.strokeStyle='#1d2a3a';g.strokeText(n,256,46);g.fillStyle='#ffc928';g.fillText(n,256,46);const d=g.createRadialGradient(256,118,3,256,118,38);d.addColorStop(0,'#fff');d.addColorStop(.3,'#ffe27a');d.addColorStop(1,'#ffc92800');g.fillStyle=d;g.fillRect(200,80,112,80);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(k),fog:false,transparent:true,depthTest:false,depthWrite:false}));s.renderOrder=9;s.center.set(.5,.25);S.add(s);return s}
const mi_V=new T.Vector3(),mi_D=new T.Vector3();
function alCoronar(){MI.arriba=1;hizo('tanque');MI.ofT=6}
function alBajarTanque(){MI.arriba=0;MI.ofT=0;if(MI.of&&MI.of.alto)cierraOferta();if(act&&act.m.mira)dejar();mi_luces(0)}
const mi_luces=v=>{if(MI.mir&&!v){for(const q of MI.mir.L)if(q.s){S.remove(q.s);q.s.material.map.dispose();q.s.material.dispose()}MI.mir=null}};
function mi_arriba(dt){const t=mi_tanque();if(!t)return;
 if(MI.ofT>0&&!act&&!MI.of&&(MI.ofT-=dt)<=0){const p=[t.x,t.z],b={p,r:12,alto:1};if(!G.h.mirador||G.h.cometa)ofrece({...b,t:MIR.n,l:'Desde aquí se ve todo Montelíbano. Encuentra cinco sitios con la mira.',pay:MIR.pay,ya:G.h.mirador?'¿Otra vuelta, con otros sitios?':'Nuevo. Sin reloj y sin afán.',ok:()=>inicia(MIR)});else mi_ofCom(b)}
 if(act&&act.m.mira){const M=MI.mir;MI.mirando=1;const on=!!t.enMirador;$('mira').hidden=!on;if(!M){return}const q=M.L[act.i];if(!on){MI.pista='Toca Mirar para seguir';M.w=0}
  else{mi_V.set(q.x-cam.position.x,(q.y===undefined?q.y=alt(q.x,q.z)+5:q.y)-cam.position.y,q.z-cam.position.z);const d=mi_V.length();mi_V.divideScalar(d);mi_D.set(0,0,-1).applyQuaternion(cam.quaternion);const an=mi_V.angleTo(mi_D),h=angd(Math.atan2(mi_V.x,mi_V.z),Math.atan2(mi_D.x,mi_D.z)),si=an<.085;
   M.w=cl(M.w+(si?dt/1.5:-dt*.8),0,1);MI.pista=si?'Ahí está, quieto ahí':Math.abs(h)>.1?(Math.abs(h)>1.2?'Mucho más':'Un poquito más')+' a la '+(h>0?'izquierda':'derecha'):mi_V.y>mi_D.y?'Un poquito más arriba':'Un poquito más abajo';
   if(M.w>=1){M.w=0;q.s=mi_rotulo(q.n);G.mk[q.k]=1;guarda();bip(700+act.i*70);act.i++;if(act.i>=5){fin(true);aviso('Quedaron en tu mapa con "Llévame"','bien');MI.ofT=4.5}else aviso(q.n+', lista','bien')}}
  $('mirp').setAttribute('stroke-dasharray',M.w*100+' 200')}
 else if(MI.mirando){MI.mirando=0;$('mira').hidden=true}
 if(MI.mir)for(const q of MI.mir.L)if(q.s){mi_V.set(q.x-cam.position.x,(q.y||0)-cam.position.y,q.z-cam.position.z);const d=mi_V.length();q.s.position.copy(cam.position).addScaledVector(mi_V,Math.min(1,60/d));q.s.scale.set(15,4.7,1)}}
const mi_ofCom=b=>ofrece({...b,t:COM.n,n:COM.q,l:'¡Ey, el de arriba! Mi cometa se quedó enredada ahí. ¿Me la traes al parque?',pay:COM.pay,ok:()=>inicia(COM)});
/* ---- la cometa ---- */
function mi_lleva(){const c=MI.com;MI.vuela=0;c.visible=true;c.scale.setScalar(.85);c.position.set(0,1.18,-.24);c.rotation.set(.12,0,.25);(J.pie?yo:yoM).cuerpo.add(c)}
function mi_cometa(dt){const c=MI.com,t=mi_tanque();if(!c)return;
 if(act&&act.m.com&&t){if(!act.i){if(c.parent!==S)S.add(c);MI.vuela=0;c.visible=true;c.scale.setScalar(1.2);const E=typeof ESCALERAS!=='undefined'?ESCALERAS[0]:null,an=E?E.giro+2.1:0,r=E?E.R[1]+.15:0;c.position.set(t.x+Math.sin(an)*r,t.y+1.3,t.z+Math.cos(an)*r);c.rotation.set(0,reloj*.5,.3*Math.sin(reloj*3));if(t.arriba){act.i=1;act.cp={x:J.x,z:J.z,a:J.a};ruta=null;mi_lleva();bip(760);aviso('Tienes la cometa. Baja con calma','bien')}}
  else{const q=(J.pie?yo:yoM).cuerpo;if(c.parent!==q)mi_lleva();const n=MI.nino;if(Math.hypot(n.x-J.x,n.z-J.z)<(J.pie?2.6:4.5)&&Math.abs(J.v)<7){S.add(c);MI.vuela=90;c.scale.setScalar(1.5);globo('fav5','¡Gracias! ¡Mira cómo vuela!','h',n.m,1.4);fin(true)}}}
 else if(MI.vuela>0){MI.vuela-=dt;const n=MI.nino,a=reloj*.7;c.visible=Math.hypot(n.x-J.x,n.z-J.z)<130;c.position.set(n.x+3+Math.sin(a)*1.6,piso(n.x,n.z)+9+Math.sin(a*1.7)*1.1,n.z+3+Math.cos(a*.8)*1.6);c.rotation.set(-.4,Math.sin(a)*.6,Math.sin(a*2)*.3);if(MI.vuela<=0)c.visible=false}}
/* ---- cada cuadro ---- */
function pasoFavores(dt){const o=MI.of;
 if(o&&(o.p&&Math.hypot(o.p[0]-J.x,o.p[1]-J.z)>o.r||o.dur&&reloj-o.t0>o.dur||J.cae||mi_trepa()||mi_ocup()))cierraOferta();
 if(MI.rein&&!J.cae&&!ESC&&!mi_trepa()&&!bus&&!MI.of&&(MI.rein.t-=dt)<=0){const a=MI.rein.a;MI.rein=null;ofrece({t:a.m.n,l:'No pasa nada. ¿La retomas desde el último punto?',si:'Reintentar',no:'Dejarla',dur:25,ok:()=>mi_otra(a),nok(){mi_limpia()}})}
 for(const g of MI.g){const d=Math.hypot(g.x-J.x,g.z-J.z),v=d<90&&mi_hay(g)&&!(g.i===1&&act&&act.m.id==='moto');g.m.visible=v;g.s.visible=v&&!act&&!MI.of&&d<70;if(!v||g.nv)continue;
  if(!g.y||d<45&&!g.v){if(d<45){g.v=1;[g.x,g.z,g.a0]=mi_sitio(...g.p)}g.y=piso(g.x,g.z)}
  if(d<40){g.m.quieta=false;const h=MI.of&&MI.of.g===g;g.a+=angd(d<4.5?Math.atan2(J.x-g.x,J.z-g.z):g.a0,g.a)*Math.min(1,dt*5);if(g.an)g.an(dt,d);else g.m.quieto(reloj+g.i*2);if(h)g.m.manos([-.26-.05*Math.sin(reloj*4),1.12+.06*Math.sin(reloj*5),.24],null,1,0);else if(g.nino&&MI.vuela>0)g.m.manos([-.1,1.5,.3],[.1,1.45,.3],1,-.3)}
  g.m.position.set(g.x,g.y,g.z);g.m.rotation.y=g.a;const nu=mi_favores(g).some(q=>q.m&&!G.h[q.m.id]);g.s.material.map=nu&&!g.no?MI.tx1:MI.tx2;g.s.position.set(g.x,g.y+(g.nino?1.75:2.35)+Math.sin(reloj*2.4+g.i)*.05,g.z)}
 if(!mi_ocup())mi_taxi(dt);mi_premios(dt);mi_arriba(dt);mi_cometa(dt)}
{const f=paso;paso=function(dt){f(dt);if(!ESC&&jug)pasoFavores(dt)}}
