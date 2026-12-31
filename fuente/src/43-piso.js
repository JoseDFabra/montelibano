/* ---- pisar lo que se ve ----
 piso(x,z) es el piso logico (exacto); lo dibujado son triangulos. pisoVisto(x,z,y) da la altura real de lo que se ve ahi, siempre que quede cerca del piso logico
 (hasta 35 cm); si no hay nada dibujado, devuelve el logico. y = altura de los pies, para escaleras y segundos pisos (NIV).
 PV.C = triangulos casi horizontales de cada malla de trozo (los guarda sella() en 12-trozos.js antes de que la malla suba al chip grafico).
 PV.K = casillas de 8 m con los triangulos que la tocan: se arman solo cuando alguien pisa ahi y se botan cuando cambia un trozo encima.
 pisaTodo(dt) corre una vez por cuadro antes de matrices(): acomoda gente, carros y motos a menos de 40 m, los pies del jugador, la flecha y el aro de mision. */
const PV={C:new Set(),K:new Map(),n:0,ms:0,max:0,t:new Float32Array(9*4096),pie:[0,0],ba:0,sf:0,sr:0,q:0},PV_L=8,pv_k=(i,j)=>(i+4096)*8192+j+4096;
function pv_junta(c,s){const P=s.P,N=s.N,I=s.I;let T_=PV.t,n=0,x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;for(let i=0;i<s.i;i+=3){const a=I[i];if(N[a*4+1]<108)continue;const o=a*3,b=I[i+1]*3,d=I[i+2]*3,ax=P[o],ay=P[o+1],az=P[o+2],ux=P[b]-ax,uy=P[b+1]-ay,uz=P[b+2]-az,vx=P[d]-ax,vy=P[d+1]-ay,vz=P[d+2]-az,Y=uz*vx-ux*vz;if(Y<.03)continue;const X=uy*vz-uz*vy,Z=ux*vy-uy*vx;if(X*X+Z*Z>Y*Y*.36)continue;
  if(n+9>T_.length){const q=new Float32Array(T_.length*2);q.set(T_);T_=PV.t=q}T_[n]=ax;T_[n+1]=ay;T_[n+2]=az;T_[n+3]=ux;T_[n+4]=uy;T_[n+5]=uz;T_[n+6]=vx;T_[n+7]=vy;T_[n+8]=vz;n+=9;
  const l=Math.min(0,ux,vx)+ax,r=Math.max(0,ux,vx)+ax,e=Math.min(0,uz,vz)+az,f=Math.max(0,uz,vz)+az;if(l<x0)x0=l;if(r>x1)x1=r;if(e<z0)z0=e;if(f>z1)z1=f}
 if(!n)return;c.h={t:T_.slice(0,n),x0,z0,x1,z1};PV.C.add(c.h);pv_bota(c.h)}
function pv_suelta(c){if(c.h){PV.C.delete(c.h);pv_bota(c.h);c.h=null}}
/* botar las casillas que toca un trozo que llego o se fue */
function pv_bota(h){if(!PV.K.size)return;for(const[k,q]of PV.K)if(q.x<=h.x1&&q.x+PV_L>=h.x0&&q.z<=h.z1&&q.z+PV_L>=h.z0)PV.K.delete(k)}
/* indice de un trozo por casillas de 8 m: se hace una sola vez, la primera que alguien pisa encima */
function pv_indice(h){const t=h.t,X=Math.floor(h.x0/PV_L),Z=Math.floor(h.z0/PV_L),W=Math.floor(h.x1/PV_L)-X+1,n=W*(Math.floor(h.z1/PV_L)-Z+1),o=new Uint32Array(n+1),K=1/PV_L;let I=null;for(let v=0;v<2;v++){for(let a=0;a<t.length;a+=9){const x=t[a],u=t[a+3],w=t[a+6],z=t[a+2],p=t[a+5],q=t[a+8],i0=Math.floor((x+Math.min(0,u,w))*K)-X,i1=Math.floor((x+Math.max(0,u,w))*K)-X,j0=Math.floor((z+Math.min(0,p,q))*K)-Z,j1=Math.floor((z+Math.max(0,p,q))*K)-Z;for(let j=j0<0?0:j0;j<=j1;j++)for(let i=i0<0?0:i0;i<=i1&&i<W;i++){const c=j*W+i;if(c>=n)continue;v?I[--o[c]]=a:o[c]++}}if(!v){let e=0;for(let c=0;c<n;c++){e+=o[c];o[c]=e}o[n]=e;I=new Uint32Array(e)}}h.i={X,Z,W,o,I}}
/* cada triangulo queda listo para preguntar: esquina, dos lados, 1/area y como sube */
function pv_casa(i,j,k){const x=i*PV_L,z=j*PV_L,X=x+PV_L,Z=z+PV_L,B=PV.b||(PV.b=Array.from({length:16},()=>[]));let n=0;for(let c=0;c<16;c++)B[c].length=0;let g0=1e9,g1=-1e9;for(let a=0;a<9;a++){const g=piso(x+.1+(a%3)*3.9,z+.1+(a/3|0)*3.9);if(g<g0)g0=g;if(g>g1)g1=g}g0-=1;g1+=1;for(const b of NIV)if(Math.abs(b.x-x)<24&&Math.abs(b.z-z)<24){g1=Math.max(g1,b.y+3)}
 for(const h of PV.C){if(h.x0>X||h.x1<x||h.z0>Z||h.z1<z)continue;if(!h.i)pv_indice(h);const t=h.t,I=h.i,ca=(j-I.Z)*I.W+i-I.X;if(j<I.Z||i<I.X||i>=I.X+I.W)continue;for(let e=I.o[ca],f=I.o[ca+1];e<f;e++){const a=I.I[e],ay=t[a+1];if(ay>g1&&ay+t[a+4]>g1&&ay+t[a+7]>g1||ay<g0&&ay+t[a+4]<g0&&ay+t[a+7]<g0)continue;const ax=t[a],az=t[a+2],ux=t[a+3],uz=t[a+5],vx=t[a+6],vz=t[a+8];const w=1/(ux*vz-uz*vx),i0=Math.max(0,Math.floor((Math.min(ax,ax+ux,ax+vx)-x)/2)),i1=Math.min(3,Math.floor((Math.max(ax,ax+ux,ax+vx)-x)/2)),j0=Math.max(0,Math.floor((Math.min(az,az+uz,az+vz)-z)/2)),j1=Math.min(3,Math.floor((Math.max(az,az+uz,az+vz)-z)/2));for(let q=j0;q<=j1;q++)for(let p=i0;p<=i1;p++){B[q*4+p].push(ax,ay,az,ux,t[a+4],uz,vx,t[a+7],vz,w);n+=10}}}
 /* por dentro, 16 cuadritos de 2 m: o = donde empieza cada uno */const T_=new Float64Array(n),o=new Uint32Array(17);for(let c=0,e=0;c<16;c++){o[c]=e;T_.set(B[c],e);e+=B[c].length;o[c+1]=e}
 const q={x,z,t:T_,o};if(PV.K.size>160)for(const[c,o]of PV.K)if(Math.abs(o.x-J.x)+Math.abs(o.z-J.z)>70)PV.K.delete(c);PV.K.set(k,q);PV.n++;return q}
/* lo mas alto que se ve entre g-ba y g+su. fu: arma la casilla ya mismo (jugador); los demas esperan turno, dos por cuadro */
function pv_mira(x,z,g,ba,su,fu,sue){let m=-1e9;if(sue){const s=su_visto(x,z);if(s!==null&&s>=g-.9&&s<=g+.9)m=s}const te=m;
 const i=Math.floor(x/PV_L),j=Math.floor(z/PV_L),k=pv_k(i,j);let q=PV.K.get(k);if(!q){if(!fu&&PV.q<=0)return g;PV.q--;q=pv_casa(i,j,k)}const t=q.t,to=g+su,lo=g-ba,c=Math.min(3,Math.max(0,(z-q.z)/2|0))*4+Math.min(3,Math.max(0,(x-q.x)/2|0));
 for(let a=q.o[c],f=q.o[c+1];a<f;a+=10){const X=x-t[a],Z=z-t[a+2],w=t[a+9],u=(X*t[a+8]-Z*t[a+6])*w;if(u<-1e-4||u>1.0001)continue;const v=(Z*t[a+3]-X*t[a+5])*w;if(v<-1e-4||u+v>1.0001)continue;const y=t[a+1]+u*t[a+4]+v*t[a+7];if(y>m&&y<=to&&y>=lo)m=y}
 /* piso registrado en PISOS sin triangulos (su suelo es una malla suelta o aun no carga): el terreno tapado por debajo no es lo que se ve */
 return m>-1e8&&!(m===te&&m<g-.03&&pisoAlto(x,z)!==null)?m:g}
function pisoVisto(x,z,y,fu){const g=piso(x,z);if(y!==undefined){const n=nivel(x,z,y,g);if(n>g)return pv_mira(x,z,n,.22,.22,fu,0)}return pv_mira(x,z,g,.35,.35,fu,1)}
/* altura suave: si el suelo cambio como cambia una loma (ds = metros andados) se sigue exacto; si fue un escalon, se alcanza en ~80 ms */
const pv_sigue=(y,g,g0,ds,dt,r=13)=>g+(y-(g0!==undefined&&Math.abs(g-g0)<.3*ds+.004?g0:g))*Math.exp(-dt*r);
/* gente de la calle: solo los que estan parados en el piso logico. Quien los mueve sigue poniendo piso(x,z) y aqui se corrige */
function pv_gente(o,dt){const p=o.position,w=o._pv||(o._pv={x:1e9,z:0,g:0,h:0,y:0,T:NaN,B:0,q:null}),b=p.y===w.T?w.B:p.y,ce=PV.K.get(pv_k(Math.floor(p.x/PV_L),Math.floor(p.z/PV_L)));
 if(p.x===w.x&&p.z===w.z&&ce&&ce===w.q&&b===w.B){if(!w.ok)return;if(Math.abs(w.y-w.h)<.001){if(p.y!==w.y){p.y=w.T=w.y;o.quieta=false}return}w.y=w.h+(w.y-w.h)*Math.exp(-dt*13)}
 else{const g=piso(p.x,p.z);w.B=b;if(Math.abs(b-g)>.2){w.ok=0;w.x=p.x;w.z=p.z;w.q=ce;w.T=NaN;return}const h=pv_mira(p.x,p.z,g,.35,.35,0,1),ds=Math.hypot(p.x-w.x,p.z-w.z);w.y=!w.ok||ds>3?h:pv_sigue(w.y,h,w.h,ds,dt);w.ok=1;w.h=h;w.x=p.x;w.z=p.z;w.q=PV.K.get(pv_k(Math.floor(p.x/PV_L),Math.floor(p.z/PV_L)))}
 if(p.y!==w.y){p.y=w.y;o.quieta=false}w.T=p.y}
/* carros y motos: dos llantas o cuatro sobre lo que se ve */
function pv_llantas(o,x,z,a,fu){const D=o.D,s=Math.sin(a),c=Math.cos(a),R_=PV.r||(PV.r=[0,0,0]);if(!D.car&&!D.mc){const f=D.F[0],b=D.R[0],F_=pisoVisto(x+s*f,z+c*f,undefined,fu),B=pisoVisto(x+s*b,z+c*b,undefined,fu),k=(F_-B)/(f-b);R_[0]=B-b*k;R_[1]=-Math.atan(k);R_[2]=0;return R_}
 const f=D.car?D.z[0]:1.1,b=D.car?D.z[1]:-.8,l=D.car?D.x:.5,q=(k,e)=>pisoVisto(x+s*k+c*e,z+c*k-s*e,undefined,fu),A_=q(f,l),B=q(f,-l),C_=q(b,l),E=q(b,-l),k=(A_+B-C_-E)/2/(f-b);R_[0]=(C_+E)/2-b*k;R_[1]=-Math.atan(k);R_[2]=Math.atan((A_+C_-B-E)/4/l);return R_}
function pv_carro(o,dt){const p=o.position,r=o.rotation,w=o._pv||(o._pv={x:1e9,z:0,a:0,h:0,y:0,rx:0,rz:0,T:NaN,B:0,ZT:NaN,ZB:0,q:null,n:0});if(r.order!=='YXZ'||Math.abs(r.x)>.45)return;const b=p.y===w.T?w.B:p.y,zb=r.z===w.ZT?w.ZB:r.z,ig=p.x===w.x&&p.z===w.z&&r.y===w.a&&b===w.B;
 if(ig&&(!w.ok||w.n>0&&p.y===w.T&&r.z===w.ZT&&PV.K.get(w.k)===w.q&&r.x===w.rx))return;
 if(!ig){const g=piso(p.x,p.z);w.B=b;w.ZB=zb;if(Math.abs(b-g)>.25&&Math.abs(b-alt(p.x,p.z))>.25){w.ok=0;w.x=p.x;w.z=p.z;w.a=r.y;w.T=NaN;return}}
 const R_=pv_llantas(o,p.x,p.z,r.y,0),ds=Math.hypot(p.x-w.x,p.z-w.z),e=1-Math.exp(-dt*14);if(!w.ok||ds>4){w.y=R_[0];w.rx=R_[1];w.rz=R_[2]}else{w.y=pv_sigue(w.y,R_[0],w.h,ds,dt,16);w.rx+=(R_[1]-w.rx)*e;w.rz+=(R_[2]-w.rz)*e}
 w.n=ig&&Math.abs(w.y-R_[0])<.001&&Math.abs(w.rx-R_[1])<.001&&Math.abs(w.rz-R_[2])<.001?1:0;w.ok=1;w.h=R_[0];w.x=p.x;w.z=p.z;w.a=r.y;w.ZB=zb;w.k=pv_k(Math.floor(p.x/PV_L),Math.floor(p.z/PV_L));w.q=PV.K.get(w.k);p.y=w.y;r.x=w.rx;r.z=zb+w.rz;w.T=p.y;w.ZT=r.z;w.rx=r.x;o.quieta=false}
/* pies del jugador: baja la cadera hasta el pie mas hondo y dobla la rodilla del otro; la suela y la sombra se acuestan con la loma */
function pv_pies(dt){const H=yo.huesos,a=yo.aspecto,e=a.esc,s=Math.sin(J.a),c=Math.cos(J.a),M1=.41,M2=.407,k=1-Math.exp(-dt*18),V=(l,f)=>pisoVisto(J.x+l*c+f*s,J.z-l*s+f*c,J.y,1),R0=H[0].rotation,P0=H[0].position,di=(p,q,l)=>Math.abs(p-q)<.13?(p-q)/l:0;
 PV.sf+=(di(V(0,.28),V(0,-.28),.56)-PV.sf)*k;PV.sr+=(di(V(.22,0),V(-.22,0),.44)-PV.sr)*k;const som=yo.children[0];som.rotation.set(-Math.atan(PV.sf),0,Math.atan(PV.sr));
 for(let i=0;i<2;i++){const A_=R0.x+H[7+i].rotation.x,B=A_+H[9+i].rotation.x,z=P0.z-M1*Math.sin(A_)-M2*Math.sin(B),x=P0.x+(i?1:-1)*.09+.8*Math.sin(R0.z+H[7+i].rotation.z);let h=sueloPie(J.x+(x*c+z*s)*e,J.z+(z*c-x*s)*e,J.y+.1)-J.y;if(h>.22||h<-.22)h=0;PV.pie[i]+=(h-PV.pie[i])*k}
 const m=cl(Math.min(PV.pie[0],PV.pie[1]),-.14,.1);P0.y+=m/e;const pf=Math.atan(PV.sf),pr_=Math.atan(PV.sr);
 for(let i=0;i<2;i++){const hu=H[7+i].rotation,ro=H[9+i].rotation,to=H[11+i].rotation,A_=R0.x+hu.x,B=A_+ro.x,d=(PV.pie[i]-m)/e;let A2=A_,k2=ro.x;if(d>.002){const y=-M1*Math.cos(A_)-M2*Math.cos(B)+d,z=-M1*Math.sin(A_)-M2*Math.sin(B),L=cl(Math.hypot(y,z),.3,M1+M2-.002);k2=Math.acos(cl((L*L-M1*M1-M2*M2)/(2*M1*M2),-1,1));A2=Math.atan2(-z,-y)-Math.atan2(M2*Math.sin(k2),M1+M2*Math.cos(k2));hu.x+=A2-A_;ro.x=k2}to.x-=A2+k2-B+pf;to.z+=pr_}}
/* flecha y aro de mision acostados sobre lo que se ve */
function pv_marcas(){if(haz&&haz.visible){const p=haz.position,w=haz._pv||(haz._pv={});if(Math.hypot(p.x-J.x,p.z-J.z)<60){if(w.x!==p.x||w.z!==p.z||!(w.t>reloj)){w.x=p.x;w.z=p.z;w.t=reloj+.4;const q=(a,b)=>pisoVisto(p.x+a,p.z+b,undefined,1),r=1.65,A_=q(r,0),B=q(-r,0),C_=q(0,r),D=q(0,-r),m=(A_+B+C_+D)/4;w.y=Math.max(m,q(0,0));w.rx=-Math.atan((C_-D)/2/r);w.rz=Math.atan((A_-B)/2/r)}p.y=w.y;haz.rotation.set(w.rx,0,w.rz)}}
 if(flecha&&flecha.visible){const p=flecha.position,a=flecha.rotation.y,s=Math.sin(a)*.3,c=Math.cos(a)*.3,A_=pisoVisto(p.x+s,p.z+c,J.y,1),B=pisoVisto(p.x-s,p.z-c,J.y,1),d=Math.abs(A_-B)<.25?A_-B:0;p.y=Math.max(d?(A_+B)/2:Math.max(A_,B),J.pie?-1e9:J.y-.3)+.07;flecha.rotation.order='YXZ';flecha.rotation.x=-Math.atan(d/.6)}}
function pisaTodo(dt){const t0=performance.now(),C_=S.children,X=J.x,Z=J.z,mio=J.pie?null:J.veh&&J.veh.m;PV.q=1;
 for(let i=0;i<C_.length;i++){const o=C_[i];if(!o.visible||o===yo||o===mio)continue;const ge=o.huesos;if(!ge&&!o.D)continue;const p=o.position,x=p.x-X,z=p.z-Z;if(x*x+z*z>1600)continue;if(ge)pv_gente(o,dt);else if(o.rueda&&o.sus)pv_carro(o,dt)}
 if(mio&&mio.D&&!ESC){const D=mio.D;if(D.car||D.mc){const r=J.air>.06?0:pv_llantas(mio,X,Z,J.a,1)[2];J.rol=(J.rol||0)+(r-(J.rol||0))*(1-Math.exp(-dt*12));mio.rotation.z=J.lean+J.rol}}
 if(J.pie&&yo&&yo.visible&&yo._pie&&!ESC&&!J.cae&&!enGim()&&!SA.aire&&SA.lv<.05)pv_pies(dt);else PV.pie[0]=PV.pie[1]=0;if(yo)yo._pie=0;pv_marcas();
 const m=performance.now()-t0;PV.ms+=(m-PV.ms)*.02;if(m>PV.max)PV.max=m}
TRZ.pv=pisoVisto;TRZ.PV=PV;
