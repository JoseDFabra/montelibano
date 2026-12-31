/* ---- manejando en el computador: W A S D conduce, el mouse voltea, y las flechas miran. Izquierda y derecha: a los lados. Abajo: en moto la pica (caballito); en carro mira atras ----
 PI_: a angulo (0..1.3 rad), w velocidad, t cuanto lleva, d metros. Se sostiene a toques: si se deja oprimida se pasa y uno se va de espaldas. */
const PI_={a:0,w:0,t:0,d:0,u:-99,mir:0,r:.64,re:0};
const pi_tecla=k=>CTRL.pc&&CTRL.solo&&CTRL.K[k]?1:0;
function pi_paso(dt){const man=jug&&!J.pie&&!!J.veh&&!ESC&&!J.cae&&!(typeof VU!=='undefined'&&VU.on);
 if(CTRL.solo!==man){CTRL.solo=man;CTRL.junta()}CTRL.moto=man&&J.veh.tp==='moto';
 const mo=man&&J.veh.tp==='moto',ab=pi_tecla('ArrowDown'),la=man?pi_tecla('ArrowRight')-pi_tecla('ArrowLeft'):0,me=man&&!mo&&ab?PI:-la*1.35;
 PI_.mir+=(me-PI_.mir)*Math.min(1,dt*(Math.abs(me)>.1?9:7));if(Math.abs(PI_.mir)<.002)PI_.mir=0;
 if(!man||!mo){PI_.a=PI_.w=PI_.t=PI_.d=0;return}
 const v=J.v,piso_=!(J.air>.06);
 /* a pasitos fijos: igual de facil en un equipo lento. Oprimida, se va de espaldas a los 2,2 s; a toques se sostiene */
 for(let n=Math.max(1,Math.min(12,Math.round(dt*60))),h=dt/n,i=0;i<n;i++){if(ab&&piso_&&(PI_.a>.05||v>2.2))PI_.w+=(PI_.a<.25?5.4:3.5)*h;PI_.w-=(2.9*Math.cos(Math.min(1.5,PI_.a))+(v<2?2.5:0)+(CTRL.freno&&PI_.a>0?6:0))*h+PI_.w*2*h;PI_.a+=PI_.w*h;if(PI_.a<=0||PI_.a>1.3)break}
 if(PI_.a<=0){const q=-PI_.w;PI_.a=0;PI_.w=0;if(PI_.t>.5){if(q>.6){bip(72,.09,'square');temb=Math.max(temb,cl(q*.12,.08,.28))}pi_cuenta()}PI_.t=PI_.d=0;return}
 PI_.t+=dt;PI_.d+=Math.max(0,v)*dt;
 if(PI_.a>1.3){const d=PI_.d;PI_.a=PI_.w=PI_.t=PI_.d=0;caer(Math.sin(J.a)*v*.7,Math.cos(J.a)*v*.7,Math.max(5,v*.8));aviso('Se te fue de espaldas: suéltala a tiempo','mal')}}
function pi_cuenta(){const d=Math.round(PI_.d);if(PI_.t<1.4||d<8)return;const re=G.pic||0,nu=d>re;if(nu){G.pic=d}
 if(reloj-PI_.u>18){PI_.u=reloj;const p=Math.min(1500,Math.floor(d/10)*100);G.plata+=p;aviso(`${nu&&re?'¡Récord! ':''}La picaste ${d} metros${p?'. +'+cop(p):''}`,'bien');if(typeof feliz==='function')feliz(3,'picar')}else aviso(`La picaste ${d} metros`,'bien');guarda()}
{const p=paso;paso=function(dt){p(dt);pi_paso(dt)};
 /* se levanta sobre la rueda de atras: el eje trasero queda quieto y sube el frente */
 const m=matrices;matrices=function(){if(PI_.a>0&&!J.pie&&J.veh){const V=J.veh.m,h=-PI_.a,r=.3,z=-PI_.r,c=Math.cos(h),s=Math.sin(h),dy=r-(r*c-z*s),dz=z-(r*s+z*c);V.rotation.order='YXZ';V.rotation.x+=h;V.position.y+=dy;V.position.x+=Math.sin(J.a)*dz;V.position.z+=Math.cos(J.a)*dz}m()}}
window.picar={PI_,pi_paso};
