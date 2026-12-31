/* ---- salto a pie, y objetos bajos a los que uno se puede subir ----
 Un colisionador puede llevar altura OPCIONAL: choca(...).alto=.5 (metros sobre el piso). Sin alto = pared infinita, como siempre.
 empuja(P,r,y) con y (altura de los pies) deja pasar por encima de lo bajo; sin y, todo bloquea igual que antes. */
const SA={ok:0,aire:0,vy:0,ag:0,buf:0,coy:0,salto:0,pico:0,tie:0,imp:0,x:0,z:0,g:0,w:0,lv:0,t:0,P:null,pol:[],llave:new Set()};
const sa_G1=13,sa_G2=17,sa_ALT=1;/* gravedad subiendo y bajando; altura del salto parado */
/* poligonos con relleno (jardineras): p puntos, h alto del borde, a alto de adentro; los dos sobre alt(x,z) */
function sa_pol(p,h,a){if(!PLAN)return;const k=p[0].map(v=>v.toFixed(1)).join();if(SA.llave.has(k))return;SA.llave.add(k);let x=0,z=0;for(const q of p){x+=q[0]/p.length;z+=q[1]/p.length}SA.pol.push({p,h,a,x,z,r:Math.max(...p.map(q=>Math.hypot(q[0]-x,q[1]-z)))+.6})}
const sa_en=(p,x,z)=>{let k=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])k=!k}return k};
const sa_filo=(p,x,z)=>{let m=9;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],ux=b[0]-a[0],uz=b[1]-a[1],t=cl(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz||1),0,1);m=Math.min(m,Math.hypot(x-a[0]-ux*t,z-a[1]-uz*t))}return m};
/* bancas y jardineras que ya existen: se envuelve a quien las dibuja para anotar la altura */
{const banca=(f,h)=>(F,...q)=>{const G=Object.create(F);G.ch=(...c)=>{const b=F.ch(...c);b.alto=h;return b};return f(G,...q)};
 if(typeof pz_banca==='function')pz_banca=banca(pz_banca,.5);
 if(typeof pq_banca==='function')pq_banca=banca(pq_banca,.47);
 if(typeof al_banca==='function')al_banca=banca(al_banca,.49);
 if(typeof pq_jardinera==='function'){const f=pq_jardinera;pq_jardinera=(F,a,b,w,d,ar)=>{const r=banca(f,.54)(F,a,b,w,d,ar);for(const[x,z]of ar||[])F.ch(a+x,b+z,.4,.4);return r}}
 if(typeof pz_pol==='function'){const f=pz_pol;pz_pol=(c,Q,h,ti)=>{if(c==='#647c3e')sa_pol(Q,HAND+.44,h);else if(c==='#6b5138')sa_pol(Q,HAND+.42,h);return f(c,Q,h,ti)}}
 if(typeof al_palma==='function'){const f=al_palma;al_palma=(F,a,b,...q)=>{const r=f(F,a,b,...q);F.ch(a,b,.34,.34);return r}}
 if(typeof al_jardin==='function'){const f=al_jardin;al_jardin=(F,P,h,...q)=>{const p=P.map(v=>F.w(v[0],v[1])),y=F.y0+h-alt(...p[0]);sa_pol(p,y+.07,y);return f(F,P,h,...q)}}}
/* altura de un colisionador sobre su piso (0 = infinita). Se averigua una sola vez */
function altoDe(b){if(b.alto!==undefined)return b.alto;let h=0;const w=Math.max(b.w,b.d),d=Math.min(b.w,b.d);
 if(Math.abs(b.w-.95)<1e-4&&Math.abs(b.d-.3)<1e-4)h=.5;/* bancas de concreto del parque */
 else for(const q of SA.pol){const l=Math.hypot(q.x-b.x,q.z-b.z);if(l>q.r)continue;const y=()=>alt(b.x,b.z)+q.h-piso(b.x,b.z);if(l<.1&&w===1&&d===1){h=y();/* el tronco sigue siendo pared */(CEL[Math.floor(b.x/24)+'_'+Math.floor(b.z/24)]||[]).push({x:b.x,z:b.z,w:.18,d:.18,s:0,c:1,alto:0});break}if(d<.31&&w>d*1.05&&sa_filo(q.p,b.x,b.z)<.4){h=y();break}}
 return b.alto=h}
const sa_tope=b=>b.tope===undefined?b.tope=(b.y0===undefined?piso(b.x,b.z):b.y0)+altoDe(b):b.tope;
const sa_tol=()=>SA.aire?.3:.2;/* lo que el pie perdona para montarse */
/* y0 opcional: base absoluta del colisionador (muebles de un segundo piso); por debajo se pasa. alta = no existe para lo que anda en la calle */
const salva=(b,y)=>altoDe(b)>0&&(y>=sa_tope(b)-sa_tol()||b.y0!==undefined&&y+1.75<b.y0);
/* ---- carros: malla de alturas de la carroceria, sacada una vez de su geometria ---- */
const sa_MC=new WeakMap(),SAX=23,SAZ=43;
function sa_malla(m){let g=null,n=0;for(const o of m.children)if(o.isMesh&&!o.isSkinnedMesh&&o.geometry.attributes.position.count>n){n=o.geometry.attributes.position.count;g=o.geometry}if(!g)return null;if(sa_MC.has(g))return sa_MC.get(g);
 const H=new Float32Array(SAX*SAZ),P=g.attributes.position,I=g.index,N=I?I.count:P.count,v=i=>{const k=I?I.getX(i):i;return[(P.getX(k)+1.1)*10,P.getY(k),(P.getZ(k)+2.625)*8]};
 for(let i=0;i<N;i+=3){const a=v(i),b=v(i+1),c=v(i+2),D=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);if(Math.abs(D)<1e-6)continue;const x0=Math.max(0,Math.ceil(Math.min(a[0],b[0],c[0]))),x1=Math.min(SAX-1,Math.floor(Math.max(a[0],b[0],c[0]))),z0=Math.max(0,Math.ceil(Math.min(a[2],b[2],c[2]))),z1=Math.min(SAZ-1,Math.floor(Math.max(a[2],b[2],c[2])));
  for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const p=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/D,q=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/D,r=1-p-q;if(p<-.001||q<-.001||r<-.001)continue;const y=p*a[1]+q*b[1]+r*c[1],k=x*SAZ+z;if(y>H[k])H[k]=y}}
 sa_MC.set(g,H);return H}
/* altura de la carroceria sobre el piso en (x,z); cerca: el punto mas proximo del carro. 0 = afuera */
function altoV(v,x,z,cerca){const H=sa_malla(v.m);if(!H)return 0;const s=Math.sin(v.a),c=Math.cos(v.a),dx=x-v.x,dz=z-v.z;let l=dx*c-dz*s,u=dx*s+dz*c;if(cerca){l=cl(l,-.62,.62);u=cl(u,-1.85,1.85)}l=(l+1.1)*10;u=(u+2.625)*8;if(l<0||u<0||l>SAX-1.01||u>SAZ-1.01)return 0;const i=l|0,j=u|0,p=l-i,q=u-j,h=(a,b)=>H[a*SAZ+b];if(Math.min(h(i,j),h(i+1,j),h(i,j+1),h(i+1,j+1))<.45)return 0;/* borde: ahi no se para nadie */return(h(i,j)*(1-q)+h(i,j+1)*q)*(1-p)+(h(i+1,j)*(1-q)+h(i+1,j+1)*q)*p}
/* piso bajo los pies contando lo bajo: solo cuenta lo que no quede mas alto que el pie */
function sueloPie(x,z,y){let g=pisoVisto(x,z,y,1);const t=y+sa_tol();for(const b of cerca(x,z))if(altoDe(b)>0&&dentro(b,x,z,.1)){const h=sa_tope(b);if(h>g&&h<=t)g=h}
 for(const q of SA.pol)if(Math.abs(q.x-x)<q.r&&Math.abs(q.z-z)<q.r){const h=alt(x,z)+q.a;if(h>g&&h<=t&&sa_en(q.p,x,z))g=h}
 for(const v of VEHS)if(v.tp==='carro'&&Math.abs(v.x-x)<3&&Math.abs(v.z-z)<3){const k=altoV(v,x,z);if(k<.45)continue;const h=piso(v.x,v.z)+k;if(h>g&&h<=t)g=h}
 return g}
/* a pie contra vehiculos sueltos: de lado estorban, por encima se pisan (carro) o se brincan (moto) */
function chocaVeh(dt){for(const v of VEHS)if(Math.abs(v.x-J.x)<3&&Math.abs(v.z-J.z)<3){const b=piso(v.x,v.z),h=v.tp==='carro'?altoV(v,J.x,J.z,1):v.tp==='moto'?(v.tum>.5?.45:.85):9;if(J.y>=b+h-(v.tp==='moto'?.15:sa_tol()))continue;
  if(v.tp==='carro'&&J.y>b+.5&&SA.ok&&altoV(v,SA.x,SA.z)>.45){J.x=SA.x;J.z=SA.z;J.v*=.5;continue}/* ya esta encima: no lo bota, lo frena */
  const r=DIM[v.tp].r+.22,mx=SA.aire&&SA.vy<0?dt*4:9;for(const p of puntos(v)){const dx=J.x-p[0],dz=J.z-p[1],d=Math.hypot(dx,dz)||.01;if(d<r){const k=Math.min(r-d,mx);J.x+=dx/d*k;J.z+=dz/d*k}}}}
/* ---- salto ---- */
function salta(){if(!jug||pausa||ESC||!J.pie||J.cae||MAPA.abierto)return;SA.buf=.16}
function sa_nada(){SA.ok=SA.aire=SA.vy=SA.ag=SA.buf=SA.coy=SA.tie=0}
function sa_sube(){SA.ag=SA.coy=SA.buf=0;SA.aire=SA.salto=1;SA.tie=0;SA.vy=Math.sqrt(2*sa_G1*sa_ALT)+.35*cl(J.v/6.6,0,1);SA.pico=J.y;bip(190,.05,'sine')}
/* altura del jugador a pie; reemplaza el seguimiento simple del piso */
function pisaSuelo(dt){if(!yo._sa)sa_viste(yo);const lej=!SA.ok||Math.hypot(J.x-SA.x,J.z-SA.z)>2.5;
 if(J.cae||lej){const g=pisoVisto(J.x,J.z,J.y,1);if(J.cae){J.y+=(g-J.y)*Math.min(1,dt*13);if(Math.abs(g-J.y)>4.6)J.y=g}else J.y=g;const b=SA.buf;sa_nada();SA.buf=J.cae?0:b;SA.ok=J.cae?0:1;SA.x=J.x;SA.z=J.z;SA.g=g;return}
 const ds=Math.hypot(J.x-SA.x,J.z-SA.z);SA.x=J.x;SA.z=J.z;SA.tie=Math.max(0,SA.tie-dt);SA.buf-=dt;SA.coy-=dt;
 if(SA.buf>0&&!SA.ag){if(!SA.aire)SA.ag=.08;else if(SA.coy>0&&!SA.salto)sa_sube()}
 if(SA.ag>0&&(SA.ag-=dt)<=0)sa_sube();
 const y0=J.y;if(SA.aire){SA.vy-=(SA.vy>0?sa_G1:sa_G2)*dt;J.y+=SA.vy*dt;SA.pico=Math.max(SA.pico,J.y)}
 const g0=SA.g,g=SA.g=sueloPie(J.x,J.z,y0);
 if(!SA.aire){if(J.y-g>(NIV.r?.8:.32)){SA.aire=1;SA.salto=0;SA.vy=0;SA.coy=SA.ag>0?0:.13;SA.pico=J.y;if(SA.ag>0)sa_sube()}else J.y=pv_sigue(J.y,g,g0,ds,dt);return}
 if(J.y>g)return;if(SA.vy>0){J.y+=(g-J.y)*Math.min(1,dt*18);return}
 /* aterriza */const cai=SA.pico-g,v=-SA.vy;SA.aire=0;SA.vy=0;SA.coy=0;SA.tie=.26;SA.imp=cl(v/6.5,.25,1.25);if(g-J.y<.05)J.y=g;
 if(cai>4){J.y=g;caer(Math.sin(J.a)*Math.max(J.v,2),Math.cos(J.a)*Math.max(J.v,2),8);return}
 bip(85,.05,'sine');if(cai>1.7){temb=Math.max(temb,.18);sacude(.25);J.v*=.7}}
/* ---- postura: se mezcla encima de caminar, correr o estar quieto ---- */
const SAP=(()=>{const f=o=>ge_pos(o);return{
 ag:f({c:[.24,0,0],t:[.3,0,0],h:[-.4,0,0],bd:[.65,.18],bi:[.65,.18],cd:.4,ci:.4,md:[-.98,.06],mi:[-.98,.06],rd:1.4,ri:1.4,plano:1}),
 im:f({c:[.06,0,0],t:[.02,0,0],h:[-.12,0,0],bd:[-1.75,.3],bi:[-1.75,.3],cd:.55,ci:.55,md:[.1,.04],mi:[-.3,.05],rd:.12,ri:.5}),
 en:f({c:[.12,0,0],t:[.16,0,0],h:[-.18,0,0],bd:[-.85,.75],bi:[-.85,.75],cd:.55,ci:.55,md:[-1,.08],mi:[-.72,.08],rd:1.35,ri:1.2}),
 co:f({c:[.1,-.12,0],t:[.1,.2,0],h:[-.12,0,0],bd:[.55,.4],bi:[-1.25,.35],cd:.8,ci:.8,md:[-1.2,.05],mi:[.35,.04],rd:.95,ri:1.05}),
 ba:f({c:[.06,0,0],t:[.12,0,0],h:[-.02,0,0],bd:[-.45,.85],bi:[-.45,.85],cd:.45,ci:.45,md:[-.42,.08],mi:[-.26,.08],rd:.5,ri:.38,plano:1}),
 fl:f({c:[.26,0,0],t:[.32,0,0],h:[-.38,0,0],bd:[-.4,.4],bi:[-.4,.4],cd:.6,ci:.6,md:[-1,.09],mi:[-.9,.09],rd:1.4,ri:1.3,plano:1})}})();
const sa_bajo=H=>{let m=9;for(const i of[0,1]){const a=H[0].rotation.x+H[7+i].rotation.x,b=a+H[9+i].rotation.x,f=b+H[11+i].rotation.x,y=-.035-.41*Math.cos(a)-.407*Math.cos(b);for(const z of[-.08,.15])m=Math.min(m,y-.077*Math.cos(f)-z*Math.sin(f))}return m};
function sa_viste(q){q._sa=1;const som=q.children[0],s0=som.scale.clone(),y0=som.position.y;let alza=false;for(const k of['anda','quieto']){const f=q[k];q[k]=(...a)=>{f(...a);q._pie=1;if(q===yo&&J.pie&&!ESC&&!J.cae)sa_posa(q);
  const h=q===yo&&SA.aire&&J.pie&&!ESC?Math.max(0,J.y-SA.g):0;if(h>.01||alza){som.position.y=y0-h;som.scale.copy(s0).multiplyScalar(1-.3*cl(h,0,1.6)/1.6);alza=h>.01}return q}}}
function sa_posa(q){const dt=cl(reloj-SA.t,0,.05);SA.t=reloj;let A=null,w=0,vel=20;const co=ss((J.v-3.8)/2);
 if(SA.ag>0){A=SAP.ag;w=1;vel=30}
 else if(SA.aire){w=1;vel=15;A=SA.salto&&SA.vy>3.2?SAP.im:SA.vy>-2.6?(co>.5?SAP.co:SAP.en):SAP.ba;if(!SA.salto&&SA.coy>0)w=.2}
 else if(SA.tie>0){A=SAP.fl;w=ss(SA.tie/.2)*SA.imp*(1-.45*co);vel=26}
 const k=1-Math.exp(-dt*vel);if(A){if(!SA.P||SA.w<.02)SA.P=Float32Array.from(A);else for(let i=0;i<42;i++)SA.P[i]+=(A[i]-SA.P[i])*k}
 SA.w+=(w-SA.w)*(1-Math.exp(-dt*(w>SA.w?26:18)));SA.lv+=((SA.aire?1:0)-SA.lv)*(1-Math.exp(-dt*(SA.aire?16:26)));if(SA.w<.01&&SA.lv<.01||!SA.P){SA.w=SA.lv=0;return}
 const H=q.huesos,P=SA.P,u=Math.min(1,SA.w),y=H[0].position.y,of=y+sa_bajo(H);for(let i=0;i<13;i++){const r=H[i].rotation;r.set(r.x+(P[i*3]-r.x)*u,r.y+(P[i*3+1]-r.y)*u,r.z+(P[i*3+2]-r.z)*u)}
 const m=sa_bajo(H);H[0].position.y=-m+of*(1-u)+SA.lv*Math.max(0,.93+m)}
/* ---- moto: despega de verdad en andenes, rampas y crestas. Devuelve true si va en el aire ---- */
function motoVuela(dt,V,g,esc,v){const mo=V.tp==='moto';if(J.y>g+.015){J.yv-=(mo?13:16)*dt;J.y+=J.yv*dt;J.air=(J.air||0)+dt;
  if(J.y<=g){const q=-J.yv;J.y=g;J.yv=0;if(q>1.6&&J.air>.12){temb=Math.max(temb,cl(q*.07,.12,.42));bip(68,.09,'square');if(mo){J.v*=1-cl(q*.012,0,.08);J.pit=(J.pit||0)+cl(q*.03,.04,.16);J.alz=-cl(q*.015,.02,.07);if(q>2.4)sacude(cl(q/9,.25,.7))}}J.air=0}}
 else{/* velocidad vertical real del suelo, y el golpe del borde si hay escalon */const r=J.gG===undefined?0:(g-J.gG)/dt;J.yv=esc&&v>5?Math.min(mo?3.7:2,v*(mo?.2:.1)):cl(r,-1,v*(mo?.16:.09));J.y=pv_sigue(J.y,g,J.gG,v*dt,dt,24);if(esc&&v>5&&J.yv>.8)J.y=Math.max(J.y,g+.02);J.air=0}
 J.gG=g;SA.ok=0;const a=mo&&J.air>.06;if(mo){J.alz=(J.alz||0)+((a?.09:0)-(J.alz||0))*Math.min(1,dt*9);yoM.position.y=(V.m.asiento||[0,0,0])[1]+J.alz}return a}
