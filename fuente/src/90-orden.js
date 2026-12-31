/* ---- ORDEN (or_): primero cartones, mototaxi y cobradiario; al terminar las tres se abren los retos de fuerza (orden del dueño, 30-dic-2026).
 Las demas misiones siguen libres. Lo que ya se gano en una partida vieja sigue abierto. ---- */
const OR_P=['cartones','moto','cobro'],or_m=id=>MIS.find(m=>m.id===id),or_g=id=>{const i=MIS.findIndex(m=>m.id===id);return MI.g.find(g=>g.L.includes(i))},or_n=id=>{const q=MP_M.find(q=>q[0]===id);return q?q[2]:or_m(id).n},
 or_sig=()=>OR_P.find(id=>!G.h[id])||null,or_van=()=>OR_P.filter(id=>G.h[id]).length,or_falta=id=>PIT.libre||pb_gano(id)||pb_gano('flaco')?null:or_sig(),
 or_ir=id=>{const g=or_g(id);if(g){destinoEn(g.x,g.z,or_n(id));bip(760);aviso('Ruta marcada: '+or_n(id),'bien')}};
/* ---- una vez al dia: cada mision vuelve 24 horas despues, por el reloj del computador o celular. G.hr = {id: cuando se hizo}. Los turnos, carreras, revanchas y mesas no esperan ---- */
const OR_DIA=864e5,or_hr=()=>{if(!G.hr){G.hr={};for(const k in G.h||{})if(G.h[k])G.hr[k]=Date.now()}return G.hr},or_esp=id=>{const t=or_hr()[id];if(!t||!G.h[id])return 0;const d=t+OR_DIA-Date.now();return d>OR_DIA?(G.hr[id]=Date.now(),OR_DIA):Math.max(0,d)},
 or_txt=ms=>{const m=Math.max(1,Math.ceil(ms/6e4)),h=Math.floor(m/60);return h?h+' h'+(m%60?' '+m%60+' min':''):m+' min'},or_tiene=g=>mi_favores(g).length>0,OR_TI={};
{const f=mi_favores;mi_favores=function(g){return f(g).filter(q=>!q.m||!(or_esp(q.m.id)>0))}}
{const f=hablar;hablar=function(g){if(or_tiene(g))return f(g);const e=Math.min(...g.L.map(k=>mi_m(k)).filter(Boolean).map(m=>or_esp(m.id)).filter(t=>t>0));globo('fav'+g.i,'Por hoy ya me ayudaste. Vuelve mañana',g.o.mujer?'m':'h',g.m,g.nino?1.45:2.05);aviso('Vuelve en '+or_txt(e),'info')}}
{const f=paso;paso=function(dt){f(dt);for(const g of MI.g)if(g.s&&g.s.visible&&!or_tiene(g))g.s.visible=false}}
/* las que se ofrecen por su cuenta */
{for(const[m,id]of[[typeof DRM==='undefined'?0:DRM,'derrite'],[MIR,'mirador'],[COM,'cometa'],[{n:'El queso de la vecina'},'queso']])if(m)OR_TI[m.n]=id;let u=-9;const f=ofrece;ofrece=function(o){const id=OR_TI[o.t],e=id?or_esp(id):0;if(!(e>0))return f(o);if(id!=='mirador'&&reloj-u>8){u=reloj;aviso(o.t+': vuelve en '+or_txt(e),'info')}}}
/* en la calle: el rival no juega todavia y te manda a la que falta */
{const f=pb_ofrece;pb_ofrece=function(id,...r){const q=or_falta(id);if(!q)return f(id,...r);const p=pb_np(id),n=RT_RI[id].n;ofrece({t:'Todavía no',n,l:`Primero que te conozcan en el pueblo. Te falta: ${or_n(q)}. Después vienes y nos medimos.`,ya:`Llevas ${or_van()} de ${OR_P.length} para abrir los retos`,si:'Llévame a esa',no:'Ahora no',p:p?[p.x,p.z]:[J.x,J.z],r:5,ok(){or_ir(q)}})}}
{const f=pb_reta;pb_reta=function(id,...r){return or_falta(id)?pb_ofrece(id):f(id,...r)}}
/* a quien ya le ganaste: siempre dos caminos, seguir con lo que falta o la revancha */
{const f=pb_mas;pb_mas=function(id){if(!pb_gano(id)||PIT.libre)return false;if(f(id))return true;const p=pb_np(id);if(!p)return false;
 const r=PB_NI.find(q=>!pb_gano(q)&&q!==id),se=r==='pitbull'&&!G.pbv,q=r?null:or_sig();if(!r&&!q)return false;
 const t=q?`Todavía tienes por hacer: ${or_n(q)}`:se?'En el LEGION, arriba, hay alguien que no se rinde':`Te falta ganarle ${PB_DO[r]?PB_DO[r][0]+', '+PB_DO[r][1]:'a Pitbull, en el LEGION'}`,
  va=()=>{if(q)return or_ir(q);if(se){const G_=pb_sitio('pitbull').G;destinoEn(G_.x,G_.z,'Alguien te espera en el LEGION');bip(760);return}pb_ruta(r)},re=()=>pb_ofrece(id,1),n=RT_RI[id].n;
 if(cara_habla({persona:p.g?{m:p.m,x:p.x,z:p.z,y:p.g.ny===undefined?p.m.position.y:p.g.ny,a:p.a}:p,n,mu:id==='yuli'?1:0,lineas:[{t,q:'¿Sigues o quieres la revancha?'}],op:[{t:q?'Seguir la misión':'Seguir los retos',ok:va},{t:'Revancha',ok:re},{t:'Ahora no'}]}))return true;
 ofrece({t:n,n,l:t+'. ¿Sigues o quieres la revancha?',si:'Seguir',otroN:'Revancha',otro:re,no:'Ahora no',p:[p.x,p.z],r:9,ok:va});return true}}
/* al terminar una de las tres: la siguiente, y con la ultima se abren los retos */
const OR={t:0};
{const f=fin;fin=function(ok,t){const id=ok&&act&&!act.m.lib?act.m.id:null,nu=id&&OR_P.includes(id)&&!G.h[id];if(id)or_hr()[id]=Date.now();f(ok,t);if(nu)OR.t=3.2}}
function or_paso(dt){or_hr();if(!(OR.t>0))return;if(act||MI.of||CF.pri||cf_on()||ESC||RO.on||GIM.on||RIT.on||J.cae||pausa)return;if((OR.t-=dt)>0)return;const q=or_sig(),p=[J.x,J.z];
 if(q)ofrece({t:`Van ${or_van()} de ${OR_P.length}`,l:`Sigue: ${or_n(q)}. Al terminar las tres se abren los retos.`,si:'Llévame',no:'Después',p,r:14,ok(){or_ir(q)}});
 else{[660,880,1100,1320].forEach((h,i)=>setTimeout(()=>bip(h,.14),i*110));msg('¡Se abrieron los retos!');if(!pb_gano('flaco'))ofrece({t:'¡Se abrieron los retos!',l:'Ya te conocen en el pueblo. El Flaco Barras te espera en el Parque San Isidro, a ver quién hace más dominadas.',si:'Llévame donde el Flaco',no:'Después',p,r:14,ok(){pb_ruta('flaco')}})}}
{const f=vidaCalle;vidaCalle=function(dt){or_paso(dt);return f(dt)}}
/* en la tabla: las tres van arriba y numeradas; los retos salen grises hasta terminarlas */
{const f=MP_SEC[0];MP_SEC[0]=()=>{const s=f(),A=OR_P.map(id=>s.L.find(q=>q&&q.k==='m_'+id)).filter(Boolean),d=Math.min(...A.map(q=>q.ds||0));A.forEach((q,i)=>{q.n=(i+1)+'. '+q.n;q.or=i+1;q.ba=or_sig()?'Empieza por estas tres':'Las primeras tres';q.bd=d});const R=s.L.filter(q=>!A.includes(q));s.L=or_sig()?[...A,...R]:[...R,...A];return s}}
MP_SEC.forEach((f,i)=>{MP_SEC[i]=()=>{const s=f();if(s&&s.id==='ret')for(const q of s.L){if(!q||!/^rt_/.test(q.k))continue;const id=q.k.slice(3),w=or_falta(id);if(w)q.no='Primero: '+or_n(w);else if(!q.no&&!q.ya&&id!=='mono')q.or=9;if(q.ya&&!q.no)q.b='Revancha'}return s}});
Object.assign(window.pitbull,{pb_ofrece,pb_reta});Object.assign(window.juego,{hablar});
MP_SEC.forEach((f,i)=>{MP_SEC[i]=()=>{const s=f();if(s)for(const q of s.L){if(!q)continue;const id=/^m_/.test(q.k)?q.k.slice(2):/^rc_/.test(q.k)&&!(rc_g()[q.k.slice(3)]|0)?q.k:null,e=id?or_esp(id):0;if(e>0)q.esp='Vuelve en '+or_txt(e)}return s}});
/* el rival que sigue lleva el mismo letrero de las misiones, para verlo de lejos */
{let sp=null;const f=paso;paso=function(dt){f(dt);const id=['flaco','yuli','olimpo'].find(q=>!pb_gano(q)),p=id&&!or_falta(id)?pb_np(id):null,d=p?Math.hypot(p.x-J.x,p.z-J.z):99,v=!!p&&p.g&&p.g.p===p&&p.m.visible&&d<70&&!act&&!MI.of&&!ESC&&!GIM.on&&jug;
 if(!sp){if(!v||!MI.tx1)return;sp=new T.Sprite(new T.SpriteMaterial({map:MI.tx1,fog:false,transparent:true}));sp.scale.setScalar(.55);S.add(sp)}
 sp.visible=v;if(v)sp.position.set(p.x,p.m.position.y+2.35+Math.sin(reloj*2.4)*.05,p.z)}}
window.orden={or_esp,or_txt,or_tiene,get fin(){return fin},OR_P,or_sig,or_falta,or_van,OR};
