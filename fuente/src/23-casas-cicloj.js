/* ---- Esquina de la Calle 15 (Vía Montelíbano sur) con la Carrera 13 (Avenida de los Estudiantes): vecinos. La heladería va a mano en 24-cicloj.js.
 Las casas de las dos calles ya estaban una por una en 23-casas-calle15-b.js (oct-2026) y 23-casas-avenida-b.js; ahi mismo se corrigieron las esquinas que se ven en la 360 de oct-2026:
 oriental (blanca de aviso negro, muro alto y baranda) y sur (casa de toldo azul detras de la mata). Aqui solo lo que faltaba. Ciclo J queda en la Calle 16, a 107 m: no es de este cruce ---- */
/* mata tupida de la esquina sur: arboles podados sobre un murito (oct-2026) */
{const F=pq_F('Avenida de los Estudiantes',-1,725.2,0);RESERVA.push([[-3.3,-.2],[3.6,-.2],[3.6,-6.5],[-3.3,-6.5]].map(q=>F.w(...q)));const c=F.w(0,-3);
 OBRAS2.push([c[0],c[1],8,()=>{const F=pq_F('Avenida de los Estudiantes',-1,725.2),L=[-3.2,3.5];ALE=null;zr_B(F,'#a9a294',...L,-1,.45,-.45,-.2,CONC);zr_ch(F,...L,-.45,-.2);zr_B(F,'#a9a294',L[0],L[0]+.25,-1,.45,-6.4,-.45,CONC);zr_ch(F,L[0],L[0]+.25,-6.4,-.45);zr_B(F,'#7a6a4a',L[0],L[1],-1,.3,-6.4,-.4,TIER);
  for(let i=0;i<(BAJO?3:5);i++){const a=-2.4+i*(BAJO?2.5:1.25),b=-1.9-(i%2)*2;F.p(TRONCO,'#75614a',a,1.1,b,.22,2,.22,0,0,CORTEZA);F.ma(a,2.7,b,1.75,['#3f6330','#4a6b36','#456a2f'][i%3],BAJO?4:7)}}])}
