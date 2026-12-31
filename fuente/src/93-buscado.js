/* ---- te buscan: estrellas de 1 a 5 (bsc_) ----
 alerta(k) sube el nivel BSC.n: 0 robo (deja minimo 1), 1 golpe o atropello a un civil (+1, hasta 3), 2 policia, patrulla o ambulancia (minimo 3 y +1, hasta 5). Entre subida y subida pasan 2,5 s: un golpe no suma dos veces.
 Cada estrella trae otra moto (maximo 3 en celular debil). PO solo tiene las que estan en la calle (siempre queda PO[0], que tambien usa 74-patrulla); las demas esperan en BSC.P.
 vel: metros por segundo; dur: cuanto dura la busqueda; esp: segundos lejos de todas (o sea, parpadeando) para perderlas. La persecucion sigue en policia() de 40-juego.js; la regla de las iglesias, en 59-respeto.js. No se guarda en la partida. */
const BSC={n:0,k:0,t:0,h:false,v:0,P:[],vel:15.5,dur:60,esp:4,V:[15.5,15.5,16.5,17.7,19],D:[60,60,75,90,110],E:[4,6,8,10,12],max:BAJO?3:5,ic:[]};
BSC.P.push(PO.pop());
{const f=$('busca');f.innerHTML='<svg class="ic no" aria-hidden="true"><use href="#i-estre"/></svg>'.repeat(5);BSC.ic=[...f.children]}
function bsc_sube(){const k=BSC.k,a=BSC.n,ya=!a||reloj>=BSC.t;let n=a;if(k===2)n=Math.min(5,Math.max(3,ya?a+1:a));else if(k===1)n=ya?Math.max(a,Math.min(3,a+1)):a;else n=Math.max(1,a);
 if(n>a){BSC.n=n;BSC.t=reloj+2.5;BSC.vel=BSC.V[n-1];BSC.dur=BSC.D[n-1];BSC.esp=BSC.E[n-1];if(!bus)PO.forEach(bsc_pone);const u=Math.min(n,BSC.max);while(PO.length<u){const p=BSC.P.pop()||creaPO();bsc_pone(p);PO.push(p)}
  if(n===5)msg('¡Mandaron a todo el mundo!');else if(a<3&&n>2)msg('¡Ahora sí la embarraste!');else if(!a)msg('¡Te buscan! Piérdete');bip(660,.09,'square');setTimeout(()=>bip(990,.14,'square'),90)}
 bus=BSC.dur;lejosT=cercaT=0;BSC.h=false;bsc_pinta()}
/* sale en una esquina a mas de 55 m, de las que no se estan viendo y sin otra moto al lado */
function bsc_pone(p){let b=null,e=1e9;for(const n of ND){if(!n.ok)continue;const d=Math.hypot(n.x-J.x,n.z-J.z);if(d<=55)continue;let c=d+Math.random()*20+(tf_oculto(n.x,n.z)?0:300);for(const q of PO)if(q!==p&&q.m.visible&&Math.hypot(q.x-n.x,q.z-n.z)<14)c+=150;if(c<e){e=c;b=n}}p.n=b;p.q=null;p.x=b.x;p.z=b.z;p.a=Math.atan2(J.x-b.x,J.z-b.z);p.ko=0;p.m.tumba(0);p.m.visible=true;poner(p.m,p.x,p.z,p.a)}
/* al policia que se baja de un puño se le cae la moto un momentico */
function bsc_tumbado(p,dt){p.ko-=dt;p.m.tumba(p.ko>0?Math.min(1,p.ko*2,(3-p.ko)*5):0);poner(p.m,p.x,p.z,p.a)}
CTRL.on('golpear',()=>{if(!bus||!jug||pausa||ESC||!J.pie||J.cae||RE.z||golpeT<.44)return;for(const p of PO){const x=p.x-J.x,z=p.z-J.z,d=Math.hypot(x,z);if(p.ko>0||d>2.6||x*Math.sin(J.a)+z*Math.cos(J.a)<d*.2)continue;p.ko=3;bip(70,.2,'square');alerta(2);return}});
/* solo toca la pantalla cuando cambia el nivel o empieza a parpadear */
function bsc_pinta(){const f=$('busca'),n=BSC.n;if(n!==BSC.v){for(let i=0;i<5;i++){const c=BSC.ic[i].classList;c.toggle('no',i>=n);c.toggle('sube',i>=BSC.v&&i<n)}BSC.v=n;f.setAttribute('aria-label',`Te buscan: ${n} de 5 estrellas`);f.hidden=!n}f.classList.toggle('huye',BSC.h)}
{const al=alerta;alerta=function(k=0){BSC.k=k;al();BSC.k=0};
 const ca_=calma;calma=function(t){ca_(t);BSC.n=0;BSC.h=false;for(const p of PO)if(p.ko>0){p.ko=0;p.m.tumba(0)}while(PO.length>1)BSC.P.push(PO.pop());bsc_pinta()};
 const po=policia;policia=function(dt){po(dt);if(!bus)return;/* que no se monten una encima de otra */for(let i=1;i<PO.length;i++)for(let j=0;j<i;j++){const p=PO[i],q=PO[j],x=p.x-q.x,z=p.z-q.z,d=Math.hypot(x,z);if(d<1.5){const k=(1.5-d)*Math.min(.5,dt*5),u=d>.01?x/d:Math.cos(i),v=d>.01?z/d:Math.sin(i);p.x+=u*k;p.z+=v*k;q.x-=u*k;q.z-=v*k}}
  const h=lejosT>0;if(h!==BSC.h){BSC.h=h;bsc_pinta()}}}
