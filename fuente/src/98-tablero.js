/* ---- tableros de entrenamiento (tbm_ / TBM): un letrero clavado en cada gimnasio y parque con barras, con los duros de cada ejercicio.
   Se lee con Usar: abre el ranking por ejercicio, de la semana y global. Cuenta lo mas que se hizo en una sola serie entrenando (los retos no).
   Solo con la marca del servidor. La marca queda en RKG.E.mar hasta que se pueda mandar: sin nick o sin conexion no se pierde. Servidor: servidor/marcas.go ---- */
const TBM={L:null,li:{},t:0,va:0,np:0,vu:0,k:'dominadas',q:'semana',o:null,ce:null,tm:0,ks:[]};
/* nombre y unidad: mismos ejercicios que acepta el servidor */
const TBM_E={dominadas:['Dominadas','dominadas'],muscleup:['Muscle ups','muscle ups'],fondos:['Fondos','fondos'],abdominales:['Abdominales','abdominales'],flexiones:['Flexiones','flexiones'],pasamanos:['Pasamanos','agarres'],anillas:['Anillas','subidas'],australiana:['Barra baja','remos'],banca:['Press de banca','repeticiones'],sentadilla:['Sentadilla','repeticiones'],pesomuerto:['Peso muerto','repeticiones'],cajon:['Salto al cajón','saltos']};
{const s=document.createElement('style');s.textContent=`#rk2 form.tbm{width:min(100% - 18px,640px);max-height:calc(100cqh - 24px);grid-template-rows:auto auto auto minmax(0,1fr);gap:9px;padding:13px 18px 14px}
#rk2 .tbm header{display:flex;align-items:center;gap:9px;flex-wrap:wrap}#rk2 .tbm h2{flex:1 1 170px}#rk2 .tbm header button{flex:none;min-height:46px;padding:0 15px}#rk2 .tbm .tq{display:flex;border-radius:10px;box-shadow:0 0 0 3px var(--ink);overflow:hidden}#rk2 .tbm .tq button{box-shadow:none;border-radius:0}#rk2 .tbm .tq [aria-pressed=true]{background:var(--ink);color:var(--crema)}
#rk2 .tbm .te{display:flex;gap:9px;overflow-x:auto;overscroll-behavior:contain;touch-action:pan-x;margin:0 -18px;padding:4px 18px 6px;scrollbar-width:none}#rk2 .tbm .te::-webkit-scrollbar{display:none}#rk2 .tbm .te button{flex:none;min-height:44px;padding:0 15px;border-radius:99px;white-space:nowrap;touch-action:pan-x}#rk2 .tbm .te [aria-pressed=true]{background:var(--rojo);color:#fff}
#rk2 .tbm .ty{display:flex;align-items:center;gap:12px;background:var(--sol);border-radius:10px;padding:8px 13px;min-height:46px;box-sizing:border-box;line-height:1.3}#rk2 .tbm .ty div{flex:1;min-width:0;overflow-wrap:anywhere}#rk2 .tbm .ty button{flex:none;min-height:44px;background:var(--rojo);color:#fff}
#rk2 .tbm .tl{overflow:auto;overscroll-behavior:contain;touch-action:pan-y;min-height:92px;margin:0 -5px;padding:3px 5px;scrollbar-width:thin}#rk2 .tbm .tl:focus{outline:none}#rk2 .tbm ol{list-style:none;margin:0;padding:0;display:grid;gap:5px}#rk2 .tbm li{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:10px;align-items:center;min-height:42px;box-sizing:border-box;padding:3px 14px 3px 6px;background:#fff;border-radius:9px;box-shadow:inset 0 0 0 2px #1d2a3a2e;touch-action:pan-y}
#rk2 .tbm li i{font:400 18px/1 var(--num);text-align:center}#rk2 .tbm li span{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rk2 .tbm li b{font:400 21px/1 var(--num);font-variant-numeric:tabular-nums}#rk2 .tbm .un i{color:var(--rojo);font-size:23px}#rk2 .tbm .yo{background:var(--sol);box-shadow:inset 0 0 0 3px var(--ink)}#rk2 .tbm .tv{padding:16px 6px;text-align:center}#rk2 .tbm .tv button{margin-top:10px}
@container (max-height:430px){#rk2 form.tbm{padding:9px 14px 9px;gap:6px}#rk2 .tbm .te{margin:0 -14px;padding:3px 14px 4px}#rk2 .tbm .ty{padding:3px 12px}#rk2 .tbm header button{min-height:44px}}`;document.head.append(s)}
const tbm_ok=()=>!!document.querySelector('meta[name="montelibano-servidor"]');
/* ---- donde van ---- */
function tbm_sitios(){const R=[],lib=(x,z)=>mi_libre(x,z,.75)&&!mi_via(x,z,.4),ks=M=>[...new Set(M.map(m=>m.k))].filter(k=>TBM_E[k]);
 /* gimnasios: afuera, contra la fachada y a un lado de la puerta */for(const G of GZ.L){const K=ks(GZ.maq.filter(m=>m.G===G));if(!K.length)continue;const F=G.F(),L=LUGAR[G.n]||F.w(0,G.d/2+1.5),da=(L[0]-G.x)*Math.cos(G.r)-(L[1]-G.z)*Math.sin(G.r);let q=null;
  for(const b of[.45,.8,1.2,1.7])for(const e of[2.5,-2.5,3.2,-3.2,4,-4,5,-5]){if(q)break;const a=da+e;if(Math.abs(a)>G.w/2-.6)continue;const p=F.w(a,G.d/2+b);if(lib(p[0],p[1]))q=p}
  if(!q)q=F.w(da+(da>0?-2.6:2.6),G.d/2+.6);R.push({x:q[0],z:q[1],r:G.r,K})}
 /* al aire libre: las barras que estan juntas comparten tablero */const V=GZ.maq.filter(m=>m.afuera&&!m.G),ya=new Set();for(const m of V){if(ya.has(m))continue;const C=[m];ya.add(m);for(let i=0;i<C.length;i++)for(const n of V)if(!ya.has(n)&&Math.hypot(n.x-C[i].x,n.z-C[i].z)<9){ya.add(n);C.push(n)}const K=ks(C);if(!K.length)continue;
  /* los dos parques: en una esquina, pegado al borde y mirando hacia adentro, lejos de las barras y del paso */const es=C.some(n=>n.si)?[pk_IF(),-5.75,5.2]:C.some(n=>Math.hypot(n.x-pk_CF().x,n.z-pk_CF().z)<7)?[pk_CF(),4.3,2.95]:null;if(es){const p=es[0].w(es[1],es[2]);R.push({x:p[0],z:p[1],r:es[0].r+PI,K});continue}
  const cx=C.reduce((a,n)=>a+n.x,0)/C.length,cz=C.reduce((a,n)=>a+n.z,0)/C.length;let q=null,me=1e9;for(let d=1.5;d<9;d+=.75)for(let i=0;i<16;i++){const u=i*PI/8,x=cx+Math.sin(u)*d,z=cz+Math.cos(u)*d;if(d<me&&C.every(n=>Math.hypot(n.x-x,n.z-z)>2.1)&&lib(x,z)){me=d;q=[x,z,u+PI]}}
  if(q)R.push({x:q[0],z:q[1],r:q[2],K})}
 return R}
/* ---- el letrero ---- */
function tbm_pinta(b){const g=b.c.getContext('2d'),W=768,H=512,cabe=(t,x,y,w,al='left')=>{g.textAlign=al;let s=t;while(g.measureText(s).width>w&&s.length>2)s=s.slice(0,-2)+'…';g.fillText(s,x,y)};
 g.fillStyle='#fff1cf';g.fillRect(0,0,W,H);g.fillStyle='#d8342b';g.fillRect(0,0,W,92);g.fillStyle='#fff1cf';g.font='900 50px Barlow,"Arial Black",sans-serif';g.textBaseline='middle';cabe('LOS DUROS DE AQUÍ',W/2,49,W-40,'center');
 g.fillStyle='#1d2a3a';g.font='700 25px Barlow,sans-serif';cabe('Esta semana',262,122,230);cabe('Global',520,122,230);
 b.K.slice(0,6).forEach((k,i)=>{const y=172+i*51,L=TBM.li[k]||{};g.fillStyle=i%2?'#fff1cf':'#f6dfa6';g.fillRect(16,y-25,W-32,49);g.fillStyle='#1d2a3a';g.font='700 28px Barlow,sans-serif';cabe(TBM_E[k][0],28,y+1,222);
  [['semana',262],['total',520]].forEach(([q,x])=>{const l=L[q];g.fillStyle=l?'#1d2a3a':'#7a7364';g.font='700 27px Barlow,sans-serif';if(!l)return cabe('Nadie aún',x,y+1,220);cabe(l.n,x,y+1,166);g.fillStyle='#b3261e';g.font='900 31px Barlow,sans-serif';cabe(String(l.v),x+222,y+1,54,'right')})});
 g.fillStyle='#1d2a3a';g.font='700 23px Barlow,sans-serif';cabe('Acércate y lee la tabla completa',W/2,H-23,W-40,'center');b.tx.needsUpdate=true}
function tbm_clava(){TBM.L=tbm_sitios();const ma=new T.MeshLambertMaterial({color:'#5a4030'}),po=new T.BoxGeometry(.09,2.55,.09),ta=new T.BoxGeometry(2.22,1.52,.05),pl=new T.PlaneGeometry(2.1,1.4);
 for(const b of TBM.L){const c=b.c=document.createElement('canvas');c.width=768;c.height=512;b.tx=new T.CanvasTexture(c);b.tx.anisotropy=4;const g=b.g=new T.Group(),mt=new T.MeshBasicMaterial({map:b.tx});for(const e of[-.95,.95]){const p=new T.Mesh(po,ma);p.position.set(e,1.2,-.06);g.add(p)}const t=new T.Mesh(ta,ma);t.position.y=1.72;g.add(t);
  for(const s of[0,1]){const p=new T.Mesh(pl,mt);p.position.set(0,1.72,s?-.115:.03);p.rotation.y=s?PI:0;g.add(p)}
  g.position.set(b.x,piso(b.x,b.z),b.z);g.rotation.y=b.r;g.visible=false;S.add(g);tbm_pinta(b)}}
async function tbm_lideres(){TBM.t=Date.now();const r=await rk2_pide('/api/marcas');if(r.c===200&&r.d.lideres){TBM.li=r.d.lideres;for(const b of TBM.L)tbm_pinta(b)}}
function tbm_paso(dt){if(!TBM.L)tbm_clava();TBM.ce=null;let m=1e9;for(const b of TBM.L){const x=J.x-b.x,z=J.z-b.z,d=Math.hypot(x,z);b.g.visible=d<65;if(d<m)m=d;if(d<2.3&&J.pie)TBM.ce=b;
  /* que no lo atraviese caminando */if(J.pie&&!GIM.on&&d<1.6){const s=Math.sin(b.r),c=Math.cos(b.r),a=x*c-z*s,f=x*s+z*c;if(Math.abs(a)<1.15&&Math.abs(f)<.38){const k=(f<0?-.38:.38)-f;J.x+=s*k;J.z+=c*k}}}
 if(RKG.si&&m<45&&Date.now()-TBM.t>9e4)tbm_lideres();if((TBM.tm-=dt)<0){TBM.tm=2;tbm_manda()}}
const tbm_lee=()=>TBM.ce&&jug&&!pausa&&J.pie&&!J.cae&&!ESC&&!GIM.on&&!MI.of&&!RKG.c?TBM.ce:null;
/* ---- guardar y mandar la marca ---- */
function tbm_anota(k,n){n=Math.floor(n);if(!TBM_E[k]||!(n>0))return;const M=RKG.E.mar||(RKG.E.mar={});if(!M[k]||M[k].n<n)M[k]={n,t:Date.now()};rk2_guarda();TBM.np=0;TBM.tm=.5}
async function tbm_manda(){const M=RKG.E.mar;if(TBM.va||!M||!RKG.si||!RKG.E.ficha||Date.now()<TBM.np)return;const k=Object.keys(M)[0];if(!k)return;const q=M[k],fuera=()=>{const A_=RKG.E.mar;if(A_&&A_[k]===q){delete A_[k];rk2_guarda()}};if(Date.now()-q.t>6048e5)return fuera();TBM.va=1;
 try{const r=await rk2_pide('/api/marca',{k,n:q.n});if(r.c===200){fuera();TBM.t=0;if(r.d.record&&r.d.semana)aviso(`Tu récord: ${q.n} ${TBM_E[k][1]}. Vas de ${rk2_n(r.d.semana)} esta semana`,'bien');if(TBM.o&&RKG.c===TBM.o&&TBM.k===k)tbm_trae(TBM.o)}
  else if(r.c===401){await rk2_vuelve();TBM.np=Date.now()+2e4}else if(r.c===400)fuera();else TBM.np=Date.now()+3e4}finally{TBM.va=0}}
/* ---- la tabla ---- */
function tbm_abre(b){if(b)TBM.ks=b.K;const K=[...new Set([...TBM.ks,...Object.keys(TBM_E)])];if(b&&!b.K.includes(TBM.k))TBM.k=b.K[0];
 const o={},f=mp_el('form','tbm'),hd=mp_el('header'),h=mp_el('h2','','Los duros'),tq=mp_el('div','tq'),x=mp_el('button','','Cerrar'),te=mp_el('div','te');h.id='rk2h';o.y=mp_el('div','ty');o.l=mp_el('div','tl');o.l.tabIndex=-1;o.l.setAttribute('aria-live','polite');te.setAttribute('role','group');te.setAttribute('aria-label','Ejercicio');tq.setAttribute('role','group');tq.setAttribute('aria-label','Qué tabla ver');
 const marca=()=>{for(const q of tq.children)q.setAttribute('aria-pressed',q.dataset.q===TBM.q);for(const q of te.children)q.setAttribute('aria-pressed',q.dataset.k===TBM.k)};
 for(const[q,n]of[['semana','Semana'],['total','Global']]){const e=mp_el('button','',n);e.dataset.q=q;e.onclick=()=>{TBM.q=q;marca();tbm_trae(o)};tq.append(e)}
 for(const k of K){const e=mp_el('button','',TBM_E[k][0]);e.dataset.k=k;e.onclick=()=>{TBM.k=k;marca();e.scrollIntoView({block:'nearest',inline:'center'});tbm_trae(o)};te.append(e)}
 x.onclick=()=>rk2_cierra();f.onsubmit=v=>v.preventDefault();hd.append(h,tq,x);f.append(hd,te,o.y,o.l);if(!RKG.c)rk2_tapa();RKG.c=TBM.o=o;const e=RKU.e;e.textContent='';e.append(f);e.hidden=false;e.scrollTop=0;marca();const s=te.querySelector('[aria-pressed=true]');if(s)te.scrollLeft=s.offsetLeft-te.offsetLeft-60;x.focus({preventScroll:true});tbm_trae(o);tbm_manda()}
async function tbm_trae(o){const k=TBM.k,q=TBM.q,U=TBM_E[k][1],vivo=()=>RKG.c===o&&TBM.o===o&&TBM.k===k&&TBM.q===q,di=t=>{o.y.textContent='';o.y.append(mp_el('div','',t))},vac=(t,b)=>{o.l.textContent='';const p=mp_el('div','tv',t);if(b){p.append(mp_el('br'),b)}o.l.append(p)};
 di('Lo más que se hace en una sola serie');vac('Buscando la tabla');const r=await rk2_pide(`/api/marcas?k=${k}&que=${q}`);if(!vivo())return;
 if(r.c!==200||!Array.isArray(r.d.lista)){const b=mp_el('button','','Probar otra vez');b.onclick=()=>tbm_trae(o);vac('No se pudo traer la tabla. Tus marcas quedan guardadas y se mandan cuando haya conexión.',b);return}
 const y=r.d.yo,a=r.d.arriba,pe=(RKG.E.mar||{})[k];
 if(!RKG.E.ficha){di(pe?`Hiciste ${pe.n}. Ponte un nick para salir aquí.`:'Ponte un nick para salir en el tablero.');const b=mp_el('button','','Poner nick');b.onclick=()=>{TBM.vu=1;rk2_pideNick()};o.y.append(b)}
 else if(!y)di(`${q==='semana'?'Esta semana todavía no tienes marca':'Todavía no tienes marca'}. Entrena y sales aquí.`);
 else if(a)di(`Vas de ${rk2_n(y.p)} con ${y.v}. Haz ${a.v+1} y pasas a ${a.n}.`);else di(y.p===1?`Vas de primero con ${y.v}. Que no te la quiten.`:`Vas de ${rk2_n(y.p)}, empatado con ${y.v}. Haz ${y.v+1} y quedas de primero.`);
 if(!r.d.lista.length){vac(`${q==='semana'?'Esta semana nadie ha hecho':'Nadie ha hecho'} ${U}. Estrena la tabla.`);return}
 const l=mp_el('ol'),fi=q=>{const e=mp_el('li',(q.p<4?'un ':'')+(q.yo?'yo':''));if(q.yo)e.setAttribute('aria-current','true');e.append(mp_el('i','',q.p),mp_el('span','',q.n),mp_el('b','',q.v));l.append(e)};r.d.lista.forEach(fi);if(y&&y.p>r.d.lista.length)fi(y);o.l.textContent='';o.l.append(l);o.l.scrollTop=0}
if(tbm_ok()){
 /* al poner el nick desde el tablero se vuelve al tablero */{const f=rk2_cierra;rk2_cierra=function(){if(TBM.vu&&RKG.c){TBM.vu=0;tbm_abre();return}f();TBM.o=null}}
 {const f=gi_cobra;gi_cobra=function(){const k=GIM.M&&GIM.M.k,D=RIT.on&&RIT.D||EJ.on&&EJ.D,n=EJ.on&&EJ.P?EJ.P.n:GIM.n,ya=GIM.M&&GIM.M.afuera&&PC.hecho,a=f();if(!D&&!ya)tbm_anota(k,n);return a}}
 {const f=paso;paso=function(dt){f(dt);if(jug)tbm_paso(dt)}}
 {const a=gi_accion;gi_accion=()=>a()||(tbm_lee()?'Leer':'');const u=usar;usar=function(){const b=tbm_lee();if(b&&cartonDe()<0&&!cercaM()&&!miCerca()&&gi_accion()==='Leer')return tbm_abre(b);u()}}
 window.tablero={TBM,tbm_abre,tbm_anota,tbm_manda}}
