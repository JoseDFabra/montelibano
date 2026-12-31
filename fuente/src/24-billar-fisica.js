/* ---- billar (bf_): fisica, reglas y maquina de El Cacique. No toca la pantalla: se prueba sola en node (prueba-BI/fis.js). El juego en pantalla: 62-billar.js ----
 Mesa en metros: x a lo largo, y a lo ancho, centro 0,0. Quien saca queda en x negativo y mira hacia x positivo. */
const BF={L:2.24,W:1.12,R:.028575,g:9.81,ms:.2,mr:.0155,mz:9,eb:.95,ec:.78,mc:.17,DT:1/240,VM:6.8,VS:6.25,META:61,
 /* bocas: BC = corte de la banda en la esquina, BM = media boca del centro */BC:.1,BM:.08};
/* SALIDA (regla de la casa; cambiala aqui): [bola, banda, diamante]. banda: 'f' enfrente (diamantes -1,0,1), 'd' lateral derecha y 'i' izquierda de quien saca (diamantes de -3 a 3 sin 0, 3 = al fondo). Todas pegadas a la banda */
const BF_SALIDA=[[1,'f',-1],[2,'f',0],[3,'f',1],[4,'d',3],[5,'d',2],[6,'d',1],[7,'d',-1],[8,'d',-2],[9,'d',-3],[10,'i',-3],[11,'i',-2],[12,'i',-1],[13,'i',1],[14,'i',2],[15,'i',3]];
const BF_BO=[],BF_SE=[],BF_PU=[];
{const{L,W,BC,BM}=BF,X=L/2,Y=W/2,se=(ax,ay,bx,by,nx,ny,k)=>{const l=Math.hypot(bx-ax,by-ay);BF_SE.push({ax,ay,bx,by,ux:(bx-ax)/l,uy:(by-ay)/l,l,nx,ny,k})};
 for(const sx of[-1,1])for(const sy of[-1,1]){BF_BO.push({x:sx*(X+.02),y:sy*(Y+.02),r:.05,ax:sx*(X-.006),ay:sy*(Y-.006),e:1});const c=Math.cos(.66),s=Math.sin(.66),q=.075;
  /* media banda larga y sus dos quijadas */se(sx*BM,sy*Y,sx*(X-BC),sy*Y,0,-sy,0);BF_PU.push([sx*BM,sy*Y],[sx*(X-BC),sy*Y]);se(sx*(X-BC),sy*Y,sx*(X-BC+c*q),sy*(Y+s*q),sx*s,-sy*c,1);
  const c2=Math.cos(1.3),s2=Math.sin(1.3);se(sx*BM,sy*Y,sx*(BM-c2*q),sy*(Y+s2*q),-sx*s2,-sy*c2,1);
  /* esquina, lado corto */BF_PU.push([sx*X,sy*(Y-BC)]);se(sx*X,sy*(Y-BC),sx*(X+s*q),sy*(Y-BC+c*q),-sx*c,sy*s,1)}
 for(const sx of[-1,1])se(sx*X,-(Y-BC),sx*X,Y-BC,-sx,0,0);for(const sy of[-1,1])BF_BO.push({x:0,y:sy*(Y+.036),r:.047,ax:0,ay:sy*(Y+.004),e:0})}
const bf_nueva=()=>{const z=()=>new Float64Array(16);return{x:z(),y:z(),vx:z(),vy:z(),wx:z(),wy:z(),wz:z(),on:new Uint8Array(16),mo:new Uint8Array(16)}};
function bf_copia(a,b=bf_nueva()){for(const k in a)b[k].set(a[k]);return b}
const bf_sale=()=>{const s=bf_nueva(),{L,W,R}=BF;s.on.fill(1);for(const[n,b,d]of BF_SALIDA){if(b==='f'){s.x[n]=L/2-R;s.y[n]=d*W/4}else{s.x[n]=d*L/8;s.y[n]=(b==='d'?1:-1)*(W/2-R)}}s.x[0]=-L/4;s.y[0]=0;return s};
const bf_ev=()=>({pri:0,met:[],sal:[],ban:0,n:0,son:null});
/* golpe de taco: an direccion, v m/s, ex lado (+ derecha de quien tira), ey alto (+ arriba); en radios, hasta .5 */
function bf_tiro(s,an,v,ex=0,ey=0){const c=Math.cos(an),q=Math.sin(an),k=2.5*v/BF.R;s.vx[0]=c*v;s.vy[0]=q*v;s.wx[0]=-q*k*ey;s.wy[0]=c*k*ey;s.wz[0]=-k*ex;s.mo[0]=1}
/* roce: resbala hasta rodar, luego frena suave. Exacto dentro del paso */
function bf_roce(s,i,dt){const{R,g,ms,mr,mz}=BF;let vx=s.vx[i],vy=s.vy[i];const ux=vx-R*s.wy[i],uy=vy+R*s.wx[i],u=Math.hypot(ux,uy);let t=dt;
 if(u>1e-9){const tr=u/(3.5*ms*g);if(tr>t){const d=ms*g*t/u;s.vx[i]=vx-=ux*d;s.vy[i]=vy-=uy*d;s.wx[i]-=2.5/R*uy*d;s.wy[i]+=2.5/R*ux*d;t=0}else{vx-=ux*2/7;vy-=uy*2/7;t-=tr}}
 if(t>0){const v=Math.hypot(vx,vy),d=mr*g*t;if(v<=d){vx=vy=0;s.mo[i]=0}else{vx-=vx/v*d;vy-=vy/v*d}s.vx[i]=vx;s.vy[i]=vy;s.wx[i]=-vy/R;s.wy[i]=vx/R}
 const z=s.wz[i],d=mz*dt;s.wz[i]=Math.abs(z)<=d?0:z-Math.sign(z)*d}
/* rebote contra banda, quijada o punta. n = normal hacia la mesa */
function bf_banda(s,i,nx,ny,ev,k){const{R,ec,mc}=BF,vn=s.vx[i]*nx+s.vy[i]*ny;if(vn>=0)return;const tx=-ny,ty=nx,vt=s.vx[i]*tx+s.vy[i]*ty,e=ec-.03*Math.min(6,-vn),q=vt-R*s.wz[i],j=-Math.sign(q)*Math.min(mc*(1+e)*-vn,Math.abs(q)*2/7);
 s.vx[i]=-e*vn*nx+(vt+j)*tx;s.vy[i]=-e*vn*ny+(vt+j)*ty;s.wz[i]-=2.5/R*j;
 /* el giro de rodar contra la banda se pierde y vuelve en parte */const rn=s.wy[i]*nx-s.wx[i]*ny,ro=-.3*rn;s.wy[i]+=(ro-rn)*nx;s.wx[i]-=(ro-rn)*ny;s.mo[i]=1;
 if(ev){if(!k)ev.ban++;if(ev.son)ev.son('b',-vn,s.x[i],i);if(-vn>BF.VS&&!k){s.on[i]=0;s.mo[i]=0;ev.sal.push(i);if(ev.son)ev.son('s',-vn,s.x[i],i)}}}
function bf_choque(s,i,j,ev){const dx=s.x[j]-s.x[i],dy=s.y[j]-s.y[i],d=Math.hypot(dx,dy),nx=dx/d,ny=dy/d,v=(s.vx[i]-s.vx[j])*nx+(s.vy[i]-s.vy[j])*ny;if(v<=0)return;const p=v*(1+BF.eb)/2;s.vx[i]-=p*nx;s.vy[i]-=p*ny;s.vx[j]+=p*nx;s.vy[j]+=p*ny;s.mo[i]=s.mo[j]=1;if(ev){ev.n++;if(!ev.pri&&(!i||!j))ev.pri=i+j;if(ev.son)ev.son('c',v,s.x[i],j)}}
/* un paso: roce, y luego los contactos en su instante exacto (nadie atraviesa a nadie) */
function bf_paso(s,dt,ev){const{L,W,R}=BF,D2=4*R*R,{x,y,vx,vy,on,mo}=s;let hay=0;for(let i=0;i<16;i++)if(on[i]&&mo[i]){bf_roce(s,i,dt);hay=1}if(!hay)return 0;let re=dt;
 for(let it=0;it<60&&re>1e-12;it++){let te=re,a=-1,b=-1,sn=null,pu=null;
  for(let i=0;i<16;i++){if(!on[i]||!vx[i]&&!vy[i])continue;const xi=x[i],yi=y[i],ui=vx[i],wi=vy[i];
   for(let j=0;j<16;j++){if(j===i||!on[j]||j<i&&(vx[j]||vy[j]))continue;const dx=xi-x[j],dy=yi-y[j],rx=ui-vx[j],ry=wi-vy[j],B=dx*rx+dy*ry;if(B>=0)continue;const A=rx*rx+ry*ry,C=dx*dx+dy*dy-D2;if(C>0&&C>-2*B*te)continue;const q=B*B-A*C;if(q<0)continue;const t=Math.max(0,(-B-Math.sqrt(q))/A);if(t<te){te=t;a=i;b=j;sn=pu=null}}
   if(Math.abs(xi+ui*te)<L/2-R&&Math.abs(yi+wi*te)<W/2-R)continue;
   for(const g of BF_SE){const v=ui*g.nx+wi*g.ny;if(v>=0)continue;const px=xi-g.ax,py=yi-g.ay,h=px*g.nx+py*g.ny-R;if(h<-R)continue;const t=Math.max(0,-h/v);if(t>=te)continue;const l=(px+ui*t)*g.ux+(py+wi*t)*g.uy;if(l<0||l>g.l)continue;te=t;a=i;b=-1;sn=g;pu=null}
   for(const p of BF_PU){const dx=xi-p[0],dy=yi-p[1],B=dx*ui+dy*wi;if(B>=0)continue;const A=ui*ui+wi*wi,q=B*B-A*(dx*dx+dy*dy-R*R);if(q<0)continue;const t=Math.max(0,(-B-Math.sqrt(q))/A);if(t<te){te=t;a=i;b=-1;pu=p;sn=null}}}
  for(let i=0;i<16;i++)if(on[i]){x[i]+=vx[i]*te;y[i]+=vy[i]*te}re-=te;if(a<0)break;
  if(b>=0)bf_choque(s,a,b,ev);else if(sn)bf_banda(s,a,sn.nx,sn.ny,ev,sn.k);else{const dx=x[a]-pu[0],dy=y[a]-pu[1],d=Math.hypot(dx,dy);bf_banda(s,a,dx/d,dy/d,ev,1)}}
 /* troneras */for(let i=0;i<16;i++)if(on[i]&&(Math.abs(x[i])>L/2-R||Math.abs(y[i])>W/2-R)){let m=null,e=1e9;for(const p of BF_BO){const d=Math.hypot(x[i]-p.x,y[i]-p.y);if(d<e){e=d;m=p}}if(e<m.r||Math.abs(x[i])>L/2+.05||Math.abs(y[i])>W/2+.05){on[i]=0;mo[i]=0;if(ev){ev.met.push(i);if(ev.son)ev.son('t',Math.hypot(vx[i],vy[i]),x[i],i,m)}vx[i]=vy[i]=0}}
 return 1}
function bf_corre(s,ev,tm=16,dt=BF.DT){let t=0;while(t<tm&&bf_paso(s,dt,ev))t+=dt;for(let i=0;i<16;i++){s.vx[i]=s.vy[i]=s.wx[i]=s.wy[i]=s.wz[i]=0;s.mo[i]=0}return t}
/* ---- reglas ---- */
const bf_sig=s=>{for(let i=1;i<16;i++)if(s.on[i])return i;return 0},bf_queda=s=>{let q=0;for(let i=1;i<16;i++)if(s.on[i])q+=i;return q};
/* cabe la bola n en x,y? */
const bf_cabe=(s,n,x,y)=>{const{L,W,R}=BF;if(Math.abs(x)>L/2-R||Math.abs(y)>W/2-R)return false;for(let i=0;i<16;i++)if(i!==n&&s.on[i]&&Math.hypot(s.x[i]-x,s.y[i]-y)<2*R+1e-6)return false;return true};
/* repone una bola en el punto (o en la linea, detras y luego delante) */
function bf_repone(s,n){const x0=BF.L/4;for(let k=0;k<200;k++)for(const e of[1,-1]){const x=x0+e*k*.01;if(bf_cabe(s,n,x,0)){s.x[n]=x;s.y[n]=0;s.on[n]=1;s.vx[n]=s.vy[n]=s.wx[n]=s.wy[n]=s.wz[n]=0;s.mo[n]=0;return}}}
/* que paso en el tiro. sig = la que tocaba. Devuelve {d: puntos, sigue, mano, repone:[], t: aviso, f: falta} */
function bf_juzga(ev,sig){const me=ev.met.filter(n=>n),bl=ev.met.includes(0)||ev.sal.includes(0),sa=ev.sal.filter(n=>n);
 const mal=!ev.pri?sig:ev.pri!==sig?ev.pri:0;if(mal||bl){const r=bl?Math.max(mal,sig):mal,q=bl?(ev.sal.includes(0)?'Se voló la blanca':'Metiste la blanca'):!ev.pri?'No le pegaste a ninguna':'Le pegaste a la '+ev.pri;return{d:-r,sigue:false,mano:bl,repone:[...me,...sa],t:q+': −'+r,f:bl?'blanca':!ev.pri?'nada':'otra',me}}
 const p=me.reduce((a,b)=>a+b,0);return{d:p,sigue:p>0,mano:false,repone:sa,f:'',me,t:p?(me.length>1?'¡Metiste la '+me.slice(0,-1).join(', la ')+' y la '+me[me.length-1]+': +'+p+'!':'¡Metiste la '+me[0]+': +'+p+'!'):sa.length?'Se voló la '+sa[0]+': vuelve al punto':'Nada entró'}}
function bf_aplica(s,j){for(const n of j.repone.slice().sort((a,b)=>a-b))bf_repone(s,n);if(j.mano)s.on[0]=0}
/* termino? 0 = sigue, 1/2 = gana ese, 3 = empate */
function bf_fin(p,s){if(p[0]>=BF.META)return 1;if(p[1]>=BF.META)return 2;const q=bf_queda(s),d=p[0]-p[1];if(!q)return d>0?1:d<0?2:3;return d>q?1:-d>q?2:0}
/* ---- la maquina: calcula angulos, imagina el tiro con la misma fisica y luego tira con error de humano ----
 er error del angulo (rad), ev error de la fuerza, pos cuanto le importa donde queda la blanca, ima cuantas veces se imagina cada tiro, def juega a esconder */
const BF_NIV={m:{er:.0243,ev:.07,pos:.8,ima:4,vel:[1.4,2.2],ef:[0],top:5,def:1,nf:13},d:{er:.0102,ev:.05,pos:.35,ima:2,vel:[1.2,2.1],ef:[0,-.35],top:4,def:.12,nf:5},
 /* humano de prueba, solo para medir */h:{er:.0175,ev:.13,pos:0,ima:0,vel:[2],ef:[0],top:1,def:0,nf:5}};
const bf_gau=r=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(6.2831853*r());
const bf_via=(s,ax,ay,bx,by,no,no2)=>{const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy)||1e-9,ux=dx/l,uy=dy/l,D=2*BF.R-.0005;for(let i=1;i<16;i++){if(!s.on[i]||i===no||i===no2)continue;const px=s.x[i]-ax,py=s.y[i]-ay,t=px*ux+py*uy;if(t<-D||t>l+D)continue;const q=t<0?0:t>l?l:t;if(Math.hypot(px-ux*q,py-uy*q)<D)return false}return true};
/* tiros directos a tronera desde (cx,cy): [{an,du dureza 0..1 (1 = facil),dc,db,co}] */
function bf_directos(s,n,cx,cy){const{R,L,W}=BF,o=[],x=s.x[n],y=s.y[n];for(const p of BF_BO){const dx=p.ax-x,dy=p.ay-y,l=Math.hypot(dx,dy);if(l<1e-6)continue;const ux=dx/l,uy=dy/l;if(!p.e&&Math.abs(uy)<.5)continue;const gx=x-ux*2*R,gy=y-uy*2*R;if(Math.abs(gx)>L/2-R+.0005||Math.abs(gy)>W/2-R+.0005)continue;const ax=gx-cx,ay=gy-cy,d=Math.hypot(ax,ay)||1e-6,co=(ax*ux+ay*uy)/d;if(co<.22)continue;if(!bf_via(s,cx,cy,gx,gy,n)||!bf_via(s,x,y,p.ax,p.ay,n))continue;
  /* cuanto margen de angulo hay */const an=(p.e?.05:.045)*(p.e?1:Math.abs(uy))/l,ma=an*2*R*co/d;o.push({an:Math.atan2(ay,ax),ma,dc:d,db:l,co,du:ma/(ma+.014)})}return o.sort((a,b)=>b.ma-a.ma)}
const bf_facil=(s,n)=>{if(!n)return 1;const o=bf_directos(s,n,s.x[0],s.y[0]);return o.length?o[0].du:0};
/* valor de como quedo un tiro imaginado, para quien tira */
function bf_vale(q,ev,sig,N){const j=bf_juzga(ev,sig);if(j.f)return j.d-5-(j.mano?7:0);const n=bf_sig(q);if(j.sigue)return j.d+7+N.pos*8*bf_facil(q,n);return-(1+9*N.def)*bf_facil(q,n)-1}
const bf_q=bf_nueva();
function bf_ima(s,t,sig,N,a=0,b=1){bf_copia(s,bf_q);bf_tiro(bf_q,t.an+a,t.v*b,t.ex||0,t.ey||0);const ev=bf_ev();bf_corre(bf_q,ev,12,1/110);return bf_vale(bf_q,ev,sig,N)}
/* generador: piensa por pedacitos (un yield por tiro imaginado) y devuelve {an,v,ex,ey} YA con el error humano. r = azar */
function*bf_piensa(s,niv,r){const N=BF_NIV[niv],n=bf_sig(s),C=[],cx=s.x[0],cy=s.y[0],Di=bf_directos(s,n,cx,cy),me=t=>({...t,an:t.an+bf_gau(r)*N.er,v:Math.min(BF.VM,t.v*(1+bf_gau(r)*N.ev))});
 const fu=(d,v)=>Math.min(5,v*(.62+.33*(d.dc+d.db/Math.max(.35,d.co))));
 if(niv==='h'){if(Di.length&&Di[0].du>.12)return me({an:Di[0].an,v:fu(Di[0],2)})}
 for(const d of Di.slice(0,4))for(const v of N.vel)for(const ey of N.ef)for(const ex of N.la||[0])C.push({an:d.an,v:fu(d,v),ex,ey,di:d});
 /* abanico por todo lo que se ve de la bola: carambolas, combinadas y defensas */const X=s.x[n]-cx,Y=s.y[n]-cy,D=Math.hypot(X,Y),a0=Math.atan2(Y,X),ab=Math.asin(Math.min(1,2*BF.R/D))*.96,nf=N.nf;for(let i=0;i<nf;i++){const a=a0+ab*(i/(nf-1)*2-1),t=Math.min(1,D);if(!bf_via(s,cx,cy,cx+Math.cos(a)*(D-2*BF.R),cy+Math.sin(a)*(D-2*BF.R),n))continue;for(const v of N.def?[1,2.4]:[2])C.push({an:a,v:v*(.7+.3*t),ex:0,ey:0})}
 /* a una banda (solo los del torneo): espejo de cada tronera; si no entra al imaginarla, se descarta sola */if(N.ba&&!(Di.length&&Di[0].du>.4)){const Bx=BF.L-2*BF.R,By=BF.W-2*BF.R;for(const p of BF_BO)for(const[mx,my]of[[Bx-p.ax,p.ay],[-Bx-p.ax,p.ay],[p.ax,By-p.ay],[p.ax,-By-p.ay]]){const dx=mx-s.x[n],dy=my-s.y[n],l=Math.hypot(dx,dy),gx=s.x[n]-dx/l*2*BF.R,gy=s.y[n]-dy/l*2*BF.R,ax=gx-cx,ay=gy-cy,d=Math.hypot(ax,ay)||1e-6;if((ax*dx+ay*dy)/d/l<.45||!bf_via(s,cx,cy,gx,gy,n))continue;const a=Math.atan2(ay,ax);for(const e of[-.012,0,.012])C.push({an:a+e,v:Math.min(4.6,1.5+.7*(d+l)),ex:0,ey:0})}}
 let M=[];const ve=function*(L){for(const t of L){t.p=bf_ima(s,t,n,N);M.push(t);yield}};yield*ve(C);
 /* escondida: busca por banda */if(!M.some(t=>t.p>-6)){const L=[],k=niv==='d'?150:N.kb||80;for(let i=0;i<k;i++)L.push({an:a0+i/k*6.2831853,v:2.6,ex:0,ey:0});yield*ve(L)}
 M.sort((a,b)=>b.p-a.p);M=M.slice(0,N.top);if(N.ima)for(const t of M){let q=0;for(let i=0;i<N.ima;i++){q+=bf_ima(s,t,n,N,bf_gau(r)*N.er,1+bf_gau(r)*N.ev);yield}t.p=(t.p*.6+q)/(N.ima+.6)}
 M.sort((a,b)=>b.p-a.p);return me(M[0]||{an:a0,v:2})}
/* bola en mano: escoge desde donde tirar */
function bf_pone(s,niv,r){const N_=BF_NIV[niv],n=bf_sig(s),{L,W,R}=BF;let m=null,e=-1;for(const p of BF_BO){const dx=p.ax-s.x[n],dy=p.ay-s.y[n],a=Math.atan2(dy,dx);for(const g of[0,.2,-.2,.5,-.5,.85,-.85])for(const d of[.2,.34,.5]){const x=s.x[n]-Math.cos(a)*2*R-Math.cos(a+g)*d,y=s.y[n]-Math.sin(a)*2*R-Math.sin(a+g)*d;if(!bf_cabe(s,0,x,y))continue;const o=bf_directos(s,n,x,y),v=o.length?o[0].du*(niv==='d'||N_.kb?1:.75+.5*r()):0;if(v>e){e=v;m=[x,y]}}}
 if(!m||e<=0)for(let i=0;i<200;i++){const x=(r()-.5)*(L-.3),y=(r()-.5)*(W-.3);if(bf_cabe(s,0,x,y)){m=[x,y];if(bf_via(s,x,y,s.x[n],s.y[n],n))break}}
 s.on[0]=1;[s.x[0],s.y[0]]=m;s.vx[0]=s.vy[0]=s.wx[0]=s.wy[0]=s.wz[0]=0;s.mo[0]=0;return m}
