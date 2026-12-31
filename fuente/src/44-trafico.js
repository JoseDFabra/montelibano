/* ---- trafico con cuerpo (tf_): cada vehiculo es una caja del tamano real y NUNCA entra en el puesto de otro.
 La posicion manda: el vehiculo rueda y gira hacia su carril (no resbala de lado). Antes de moverse mira por donde va a pasar y frena segun la distancia y la velocidad del de adelante.
 Campos del vehiculo: e tramo, t metros en el tramo, l lado (+ derecha), s velocidad (negativa en reversa), ol lado que busca, esp segundos trancado, pa segundos quieto por lo que sea, rz por que esta parado (1 cruce o semaforo, 2 estorbo), nf no cabe por ningun lado,
 vt vuelta en varias maniobras, at metros de reversa, gk golpeado, cai caido, nd cruce que tiene pedido ---- */
const TF={O:[],n:0,H:new Int16Array(1024).fill(-1),L:[],m:0,pit:0,fra:0,nac:0,gap:0,blk:null,sol:0,rel:0};
const tf_FR=['¡Muévete, que la calle no es tuya!','¡Eche, mi llave, quita eso de ahí!','¡Ajá, y este trancón qué!','¡Hazte pa un lado, compa!','¡Erda, me va a coger la noche aquí!','¡Dale, dale, que voy tarde!','¡Quién dejó eso atravesado, no joda!','¡Nombe, por aquí no se puede pasar!'],
 tf_GO=['¡Ey, mira cómo me dejaste el carro!','¡Eche, me chocaste, mi vale!','¡Y quién me paga ese golpe!','¡Compa, frena, que eso cuesta!'],tf_CA=['¡Ay, mi rodilla! ¡Fíjate, hombe!','¡Me tumbaste la moto, eche!','¡Ajá, y tú no ves o qué!','¡Casi me matas, mi vale!'];
const tf_de=a=>a[Math.random()*a.length|0];
/* media caja: [medio largo, medio ancho, corrimiento hacia adelante] */
function tf_caja(q){const m=q.m;if(m&&m._cj)return m._cj;const D=m&&m.D,k=!D?q.tp==='moto'?[.95,.37,0]:q.tp==='motocarro'?[1.4,.72,0]:[2.1,.85,0]:D.car?[D.L+.04,vh_dim(D).r+.02,0]:D.mc?[1.4,.72,0]:[(D.F[0]+D.F[1]-D.R[0]+D.R[1])/2,.37,(D.F[0]+D.F[1]+D.R[0]-D.R[1])/2];if(m)m._cj=k;return k}
const tf_masa=q=>q.tp==='moto'?200:q.tp==='motocarro'?450:q.m&&q.m.D&&q.m.D.L>2.7?3200:1150;
const tf_ce=(i,j)=>(i*73+j*179)&1023;
/* anota un estorbo en la rejilla. k: 0 trafico, 1 suelto, 2 jugador montado, 3 a pie, 4 persona en el piso, 5 policia o corredor */
function tf_mete(q,k,x,z,a,hl,hw,ad,v){const o=TF.O[TF.n]||(TF.O[TF.n]={i:TF.n,sg:-1}),s=Math.sin(a),c=Math.cos(a);o.q=q;o.k=k;o.x=x+s*ad;o.z=z+c*ad;o.s=s;o.c=c;o.hl=hl;o.hw=hw;o.ad=ad;o.v=v;o.R=Math.hypot(hl,hw);
 const h=tf_ce(Math.floor(o.x/16),Math.floor(o.z/16));o.sg=TF.H[h];TF.H[h]=TF.n++;return o}
/* lo tumbado ocupa hacia un lado */
function tf_suelto(v){const b=tf_caja(v),f=v.tum||0;if(f>.4)return tf_mete(v,1,v.x+Math.cos(v.a)*.45,v.z-Math.sin(v.a)*.45,v.a,b[0],.62,b[2],0);return tf_mete(v,1,v.x,v.z,v.a,b[0],b[1],b[2],0)}
function tf_arma(){TF.H.fill(-1);TF.n=0;for(const c of TR)if(c.m&&c.e&&c.n!==0){const b=tf_caja(c);c.ob=c.cai?tf_mete(c,0,c.x+Math.cos(c.a)*.45,c.z-Math.sin(c.a)*.45,c.a,b[0],.62,b[2],0):tf_mete(c,0,c.x,c.z,c.a,b[0],b[1],b[2],c.s)}else c.ob=null;
 const mon=J.veh&&!J.pie;for(const v of VEHS)if(!(v===J.veh&&mon))v.ob=tf_suelto(v);
 if(jug){if(mon){const b=tf_caja(J.veh);TF.yo=tf_mete(J.veh,2,J.x,J.z,J.a,b[0],b[1],b[2],J.v)}else if(J.y<piso(J.x,J.z)+1.3){TF.yo=tf_mete(J,3,J.x,J.z,J.a,.34,.34,0,0);TF.qt=Math.hypot(J.x-(TF.jx||0),J.z-(TF.jz||0))<.02?(TF.qt||0)+1:0;TF.jx=J.x;TF.jz=J.z}}
 for(const p of GE)if(p.ko>0){const q=p.m.position;tf_mete(p,4,q.x,q.z,0,.45,.45,0,0)}
 if(bus)for(const p of PO)if(p.m.visible)tf_mete(p,5,p.x,p.z,p.a,.95,.37,0,8);if(CARR.on)for(const r of CARR.R)tf_mete(r,5,r.x,r.z,r.a,.95,.37,0,r.cae?0:r.v)}
/* vecinos a menos de r metros, en TF.L */
function tf_cerca(x,z,r,yo){const L=TF.L;let m=0;const i1=Math.floor((x+r+1)/16),j0=Math.floor((z-r-1)/16),j1=Math.floor((z+r+1)/16);for(let i=Math.floor((x-r-1)/16);i<=i1;i++)for(let j=j0;j<=j1;j++)for(let k=TF.H[tf_ce(i,j)];k>=0;k=TF.O[k].sg){const o=TF.O[k];if(o===yo||o.R<=0)continue;const dx=o.x-x,dz=o.z-z,q=r+o.R;if(dx*dx+dz*dz<q*q)L[m++]=o}TF.m=m;return m}
/* se tocan dos cajas? mg: aire a los lados */
function tf_toca(x,z,s,c,hl,hw,B,mg){const dx=B.x-x,dz=B.z-z,k=Math.abs(s*B.s+c*B.c),q=Math.abs(c*B.s-s*B.c);return Math.abs(dx*s+dz*c)<hl+B.hl*k+B.hw*q&&Math.abs(dx*c-dz*s)<hw+mg+B.hl*q+B.hw*k&&Math.abs(dx*B.s+dz*B.c)<B.hl+mg*q+hl*k+hw*q&&Math.abs(dx*B.c-dz*B.s)<B.hw+mg*k+hl*q+hw*k}
/* cuanto se meten y hacia donde sale A (el primero); null si no se tocan */
function tf_mete2(x,z,s,c,hl,hw,B){const dx=x-B.x,dz=z-B.z,k=Math.abs(s*B.s+c*B.c),q=Math.abs(c*B.s-s*B.c);let m=1e9,X=0,Z=0;const pr=(ax,az,R)=>{const d=dx*ax+dz*az,p=R-Math.abs(d);if(p<m){m=p;const g=d<0?-1:1;X=ax*g;Z=az*g}};
 pr(s,c,hl+B.hl*k+B.hw*q);if(m<=0)return null;pr(c,-s,hw+B.hl*q+B.hw*k);if(m<=0)return null;pr(B.s,B.c,B.hl+hl*k+hw*q);if(m<=0)return null;pr(B.c,-B.s,B.hw+hl*q+hw*k);return m<=0?null:{k:m,x:X,z:Z}}
/* esta ocupado ese puesto? (para sueltos y golpeados) */
function tf_ocupa(q,x,z,a,yo){const b=tf_caja(q),s=Math.sin(a),c=Math.cos(a),X=x+s*b[2],Z=z+c*b[2];tf_cerca(X,Z,b[0]+b[1],yo);for(let i=0;i<TF.m;i++){const o=TF.L[i];if(o.k!==3&&o.k!==4&&o.q!==q&&tf_toca(X,Z,s,c,b[0],b[1],o,0))return o}return null}
/* fuera de lo que muestra la camara */
function tf_oculto(x,z,R=6){const e=cam.matrixWorld.elements,dx=x-cam.position.x,dz=z-cam.position.z,f=-dx*e[8]-dz*e[10],l=Math.abs(dx*e[0]+dz*e[2]),n=Math.hypot(e[8],e[10])||1;return f/n<-R||l>f/n*(cam.aspect||1.8)*.75+R*1.2||Math.hypot(dx,dz)>FAR+12}
/* ancho del cruce visto desde un tramo que llega a el: hasta donde hay que parar */
function tf_cruce(e){if(e.cr===undefined){const ux=(e.n.x-e.a.x)/e.L,uz=(e.n.z-e.a.z)/e.L;let m=0;for(const k of e.n.v)if(k!==e.r){const q=Math.abs((k.n.x-k.a.x)/k.L*uz-(k.n.z-k.a.z)/k.L*ux);if(q>.4)m=Math.max(m,k.w/2)}e.cr=m||1;e.cz=e.n.v.length>2&&m>0}return e.cr}
/* cabe el giro de e hacia g? se rueda una vez en la imaginacion con ese tamano (0 moto, 1 carro o motocarro, 2 largo) contra lo que no se mueve, y se guarda la respuesta */
const TF_TAM=[[.97,.4,.62],[2.15,.9,.37],[3,1.02,.27]],tf_cj={x:0,z:0,s:0,c:1,hl:0,hw:0},tf_fz={};
function tf_estorba(x,z,s,c,hl,hw){const L=cerca(x,z),B=tf_cj;for(let i=0;i<L.length;i++){const b=L[i];if(b.alta||b.y0!==undefined||b.suelta)continue;const dx=b.x-x,dz=b.z-z,r=hl+hw+b.w+b.d;if(dx>r||dx<-r||dz>r||dz<-r)continue;B.x=b.x;B.z=b.z;B.s=b.s;B.c=b.c;B.hl=b.d;B.hw=b.w;if(tf_toca(x,z,s,c,hl,hw,B,0))return b}return null}
function tf_cabe(c,g){const e=c.e,k=c.moto?0:c.largo?2:1,Q=e.cb||(e.cb=new Map()),y=Q.get(g)||0;if(y&1<<k*2)return!(y&2<<k*2);const[hl,hw,km]=TF_TAM[k],f=tf_fz;f.e=e;f.moto=c.moto;f.largo=c.largo;f.km=km;f.s=3.4;f.sg=g;tf_eje2(f);tf_esq(f);f.ol=carril(e.w);f.ls=carril(g.w);
 const t0=Math.max(0,f.tf-14),st=tf_st;let x=e.a.x+f.ux*t0-f.uz*f.ol,z=e.a.z+f.uz*t0+f.ux*f.ol,a=Math.atan2(f.ux,f.uz),mal=0;tf_st=0;for(let d=0;d<30&&!mal;d+=.4){a+=tf_giro(f,x,z,Math.sin(a),Math.cos(a),tf_mira(f))*.4;const s=Math.sin(a),o=Math.cos(a);x+=s*.4;z+=o*.4;if(tf_estorba(x,z,s,o,hl,hw))mal=1;if(tf_st&&(x-g.a.x)*(g.n.x-g.a.x)+(z-g.a.z)*(g.n.z-g.a.z)>g.L*Math.min(g.L-1,12))break}
 tf_st=st;Q.set(g,y|(1|mal<<1)<<k*2);return!mal}
const tf_eje2=c=>{const e=c.e;c.ux=(e.n.x-e.a.x)/e.L;c.uz=(e.n.z-e.a.z)/e.L};
/* por donde sigue: evita calles trancadas y sin salida */
function tf_sigue(c,no){const e=c.e,V=e.n.v;let g=null;for(let p=0;p<4&&!g;p++){const L=V.filter(q=>q!==e.r&&q!==no&&(p>2||(p>1||!c.largo||q.w>6.9)&&tf_cabe(c,q))&&(p>1||!(q.tap>reloj))&&(p>0||q.n.v.length>1));if(L.length)g=L[Math.random()*L.length|0]}c.sg=g||e.r;tf_esq(c)}
/* donde se cruzan los dos carriles: tf metros de este tramo, t0 metros del que sigue, q angulo del giro */
function tf_esq(c){const e=c.e,g=c.sg,ux=(e.n.x-e.a.x)/e.L,uz=(e.n.z-e.a.z)/e.L,vx=(g.n.x-g.a.x)/g.L,vz=(g.n.z-g.a.z)/g.L,k=uz*vx-ux*vz,co=ux*vx+uz*vz,o1=carril(e.w),o2=carril(g.w);c.q=Math.atan2(k,co);c.tf=e.L;c.t0=0;
 if(g===e.r){c.q=3;c.tf=Math.max(e.L*.5,e.L-2.5);c.t0=e.L-c.tf}else if(Math.abs(k)>.25){c.tf=e.L+cl((o2-o1*co)/k,-13,9);c.t0=cl((o2*co-o1)/k,-9,13)}}
/* rumbo en un tramo */
function tf_eje(c){const e=c.e;c.ux=(e.n.x-e.a.x)/e.L;c.uz=(e.n.z-e.a.z)/e.L;c.t=(c.x-e.a.x)*c.ux+(c.z-e.a.z)*c.uz;c.l=(c.z-e.a.z)*c.ux-(c.x-e.a.x)*c.uz}
/* curvatura para ir del punto (x,z) mirando a (s,c) hacia su carril; st 1 = ya va por el tramo siguiente */
let tf_st=0;
/* ya paso la esquina? se mira el plano que parte el angulo entre los dos carriles: quien corta la curva tambien pasa (con t>=tf solo, se quedaba dando vueltas) */
function tf_ya(c,x,z,t){const g=c.sg;if(!g||g===c.e.r)return t>=c.tf;return t-c.tf+((x-g.a.x)*(g.n.x-g.a.x)+(z-g.a.z)*(g.n.z-g.a.z))/g.L-c.t0>=0}
function tf_giro(c,x,z,s,co,Ld){const e=c.e,g=c.sg;let X,Z;if(!tf_st){const t=(x-e.a.x)*c.ux+(z-e.a.z)*c.uz;if(tf_ya(c,x,z,t))tf_st=1;else{const tt=t+Ld;if(tt<=c.tf){X=e.a.x+c.ux*tt-c.uz*c.ol;Z=e.a.z+c.uz*tt+c.ux*c.ol}else{const u=c.t0+tt-c.tf,vx=(g.n.x-g.a.x)/g.L,vz=(g.n.z-g.a.z)/g.L;X=g.a.x+vx*u-vz*c.ls;Z=g.a.z+vz*u+vx*c.ls}}}
 if(tf_st){const vx=(g.n.x-g.a.x)/g.L,vz=(g.n.z-g.a.z)/g.L,u=(x-g.a.x)*vx+(z-g.a.z)*vz+Ld;X=g.a.x+vx*u-vz*c.ls;Z=g.a.z+vz*u+vx*c.ls}
 const dx=X-x,dz=Z-z,f=dx*s+dz*co,l=dx*co-dz*s;if(f<=0)return l<0?-c.km:c.km;return cl(2*l/(dx*dx+dz*dz),-c.km,c.km)}
const tf_mira=c=>(c.moto?1.7:c.largo?3.5:2.5)+Math.abs(c.s)*.32;
/* rueda en la imaginacion hasta H metros: TF.gap = metros libres, TF.blk = con quien */
function tf_rueda(c,H){TF.gap=1e9;TF.blk=null;const m=TF.m,L=TF.L,o=c.ob;if(!m)return;const b=tf_caja(c),mg=c.ja>4?.04:c.moto?.1:.12,h=Math.abs(c.s)<2?.45:.9,Ld=tf_mira(c);let x=c.x,z=c.z,a=c.a,s=o.s,co=o.c,n=0;
 const V=tf_rueda.V;for(let i=0;i<m;i++){const B=L[i];if(B.k===3&&c.dis&&TF.qt<90&&Math.hypot(B.x-x,B.z-z)>3.2+b[0])continue;
  /* si ya estan pegados solo estorba lo que queda hacia adelante */const j=tf_toca(o.x,o.z,s,co,b[0],b[1],B,mg);V[n]=B;tf_rueda.M[n++]=j?(tf_toca(o.x,o.z,s,co,b[0],b[1],B,0)?-1:0):mg}
 tf_st=0;for(let d=0;d<H;d+=h){const k=tf_giro(c,x,z,s,co,Ld);a+=k*h;const x0=x,z0=z,s0=s,c0=co;s=Math.sin(a);co=Math.cos(a);x+=s*h;z+=co*h;const X=x+s*b[2],Z=z+co*b[2];
  for(let i=0;i<n;i++){const B=V[i],g=tf_rueda.M[i];if(g<0){if(d<h&&(B.x-o.x)*o.s+(B.z-o.z)*o.c>.3){TF.gap=0;TF.blk=B;return}continue}const dx=B.x-X,dz=B.z-Z,r=B.R+o.R+.2;if(dx*dx+dz*dz<r*r&&tf_toca(X,Z,s,co,b[0],b[1],B,g)){let u=0,w=1;for(let q=0;q<4;q++){const f=(u+w)/2,S=s0+(s-s0)*f,C=c0+(co-c0)*f;tf_toca(x0+(x-x0)*f+S*b[2],z0+(z-z0)*f+C*b[2],S,C,b[0],b[1],B,g)?w=f:u=f}TF.gap=d+u*h;TF.blk=B;return}}}}
tf_rueda.V=[];tf_rueda.M=[];
/* viene alguien por el otro carril? P metros que hay que recorrer */
function tf_viene(c,P,lo,v){const T=P/v;tf_cerca(c.x,c.z,Math.min(60,P+T*9),c.ob);for(let i=0;i<TF.m;i++){const o=TF.L[i];if(o.k===1||o.k===3||o.k===4)continue;const vu=(o.s*c.ux+o.c*c.uz)*o.v,ad=(o.x-c.x)*c.ux+(o.z-c.z)*c.uz,la=(o.z-c.z)*c.ux-(o.x-c.x)*c.uz+c.l;if(Math.abs(la)>c.e.w/2+1||la-(o.hw+.35)>carril(c.e.w)-.6||la+o.hw+.3<lo-tf_caja(c)[1]&&vu>-.3)continue;if(la>.3&&vu>-.3)continue;if(ad>-4&&ad<P+2+Math.max(0,-vu)*T)return true}return false}
/* escoge el lado por donde pasa lo que esta quieto */
const tf_I=[];
function tf_plan(c){const e=c.e,b=tf_caja(c),av=e.w>15,ba=c.orT>reloj?Math.max(carril(e.w),e.w/2-b[1]-.12):carril(e.w)/* sirena atras: se orilla (74-patrulla.js) */,ap=c.ja>4,mg=ap?.07:c.moto?.17:.2,lo=av?1.05+b[1]:-e.w/2+b[1]+.06,hi=Math.max(ba,e.w/2-b[1]-.05+(av&&c.ja>10?.55:0)),W=Math.min(12+c.s*2.4,Math.max(3,c.tf-c.t+(Math.abs(c.q)<.35?18:-.5)));let n=0,lej=0;
 for(let i=0;i<TF.m;i++){const o=TF.L[i],q=o.q;let est=o.k===1||o.k===3&&c.esp>1.5||o.k===4||o.k===2&&Math.abs(o.v)<.8;if(o.k===0&&Math.abs(o.v)<.5&&!q.vt)est=!!(q.cai||q.gk>0||c.moto&&c.esp>.4||c.moto&&c.pasa);if(!est)continue;
  const dx=o.x-c.x,dz=o.z-c.z,k=Math.abs(o.s*c.ux+o.c*c.uz),r=Math.abs(o.c*c.ux-o.s*c.uz),ad=dx*c.ux+dz*c.uz,la=dz*c.ux-dx*c.uz+c.l,eA=o.hl*k+o.hw*r,eL=o.hl*r+o.hw*k;if(ad+eA<-(b[0]+.5)||ad-eA>W)continue;const I=tf_I[n]||(tf_I[n]=[0,0,0,0]);n++;I[0]=la-eL;I[1]=la+eL;I[2]=ad+eA;I[3]=ad-eA-b[0]}
 const lib=l=>{for(let i=0;i<n;i++)if(l+b[1]+mg-.02>tf_I[i][0]&&l-b[1]-mg+.02<tf_I[i][1])return false;return true};
 c.nf=0;c.qu=0;let ol=ba;if(n&&!lib(ba)){let m=1e9,B=null;const pru=l=>{if(l<lo-.12||l>hi+.12)return;l=cl(l,lo,hi);if(!lib(l)&&!lib(l-.06)&&!lib(l+.06))return;const inv=l-b[1]<-(ba-1),k=Math.abs(l-ba)+.7*Math.abs(l-c.ol)+(inv?2.5:0);if(k<m){m=k;B=l}};for(let i=0;i<n;i++){pru(tf_I[i][0]-b[1]-mg);pru(tf_I[i][1]+b[1]+mg);lej=Math.max(lej,tf_I[i][2])}
  /* no hay un solo lado que sirva de aqui hasta alla: va hasta donde pueda y alla vuelve a mirar */
  if(B===null){const hasta=l=>{let d=W;for(let i=0;i<n;i++)if(l+b[1]+mg-.02>tf_I[i][0]&&l-b[1]-mg+.02<tf_I[i][1])d=Math.min(d,Math.max(0,tf_I[i][3]));return d};let D=hasta(ba)+1.5;const ve=l=>{if(l<lo-.12||l>hi+.12)return;l=cl(l,lo,hi);const d=hasta(l);if(d>D||d>D-1&&B!==null&&Math.abs(l-c.ol)<Math.abs(B-c.ol)){D=d;B=l}};for(let i=0;i<n;i++){ve(tf_I[i][0]-b[1]-mg);ve(tf_I[i][1]+b[1]+mg)}ve(c.ol);if(B!==null)lej=Math.min(lej,D)}
  if(B===null)c.nf=1;else if(!av&&B-b[1]<-(ba-1)&&!(c.inv&&Math.abs(c.ol-B)<1.2)){/* se mete al otro carril: espera un momento, mira y sale */if((c.moto||c.esp>2.8)&&!tf_viene(c,lej+b[0]*2+5,B,c.moto?5.5:3.8))ol=B;else c.qu=1;tf_cerca(c.x,c.z,c.rv_,c.ob)}else ol=B}
 c.inv=ol-b[1]<-(ba-1)?1:0;c.pasa=Math.abs(ol-ba)>.25?1:0;c.ol=ol;c.ls=Math.abs(c.q)<.35?carril(c.sg.w)+ol-ba:carril(c.sg.w)}
/* turno para entrar al cruce: solo si no hay con quien chocar y si hay puesto al otro lado */
function tf_turno(c){const n=c.e.n;if(c.nd===n)return true;const L=n.oc||(n.oc=[]);let k=0;for(let i=0;i<L.length;i++){const h=L[i];if(h!==c&&h.nd===n&&h.m&&h.e&&reloj-h.vu<1)L[k++]=h}L.length=k;
 const ix=c.ux,iz=c.uz;for(const h of L){if(h.nin===c.e||h.pa>3)continue;const o=h.nin,p=((o.n.x-o.a.x)*ix+(o.n.z-o.a.z)*iz)/o.L;if(p<-.8&&h.nq<.4&&c.q<.4)continue;return false}
 const g=c.sg,m=tf_cruce(g.r)+tf_caja(c)[0]*2+1.4;for(const k of TR)if(k!==c&&k.m&&k.e===g&&Math.abs(k.s)<.8&&k.t-tf_caja(k)[0]<m&&k.t>-3&&k.l>0){c.lle=(c.lle||0)+1;return c.pa>14&&c.moto}
 c.nd=n;c.nin=c.e;c.nq=c.q;L.push(c);return true}
/* pone un vehiculo en su carril, si el puesto esta libre */
function tf_pone(c){const e=c.e;c.ux=(e.n.x-e.a.x)/e.L;c.uz=(e.n.z-e.a.z)/e.L;const o=carril(e.w);c.x=e.a.x+c.ux*c.t-c.uz*o;c.z=e.a.z+c.uz*c.t+c.ux*o;c.a=Math.atan2(c.ux,c.uz);c.l=c.ol=c.ls=o;Object.assign(c,{n:1,sg:null,nd:null,esp:0,pa:0,rz:0,nf:0,ja:0,jx:c.x,jz:c.z,vt:null,at:0,gk:0,kx:0,kz:0,kw:0,asu:0,pl:0,inv:0,pasa:0,qu:0,lib:0,ve:0,gi_:0,di_:0,mu:c.muC,largo:!c.moto&&tf_caja(c)[0]>2.5,km:c.moto?.62:c.tp==='motocarro'?.45:tf_caja(c)[0]>2.5?.27:.37})}
function tf_nace(c){if(c.i>=Math.ceil(TR.length*gt_zona(J.x,J.z)))return false;/* en zonas con poca gente circulan menos */for(let k=0;k<5;k++){const q=tramoCerca(arr?20:62,Math.min(arr?200:235,FAR+25)*(1.05-.35*gt_zona(J.x,J.z)));if(!q)return false;const e=q[0];if(e.tap>reloj||c.largo&&e.w<6.9)continue;c.e=e;c.t=e.L>24?cl(q[1],9,e.L-11):e.L*.5;tf_pone(c);const b=tf_caja(c),s=Math.sin(c.a),o=Math.cos(c.a);tf_cerca(c.x,c.z,b[0]+4,null);let y=1;for(let i=0;i<TF.m&&y;i++)if(TF.L[i].q!==c&&tf_toca(c.x,c.z,s,o,b[0]+2.6,b[1]+.12,TF.L[i],0))y=0;if(!y||tf_estorba(c.x+s*b[2],c.z+o*b[2],s,o,b[0],b[1]))continue;c.dis=Math.random()<.35;c.s=c.vm*.6;c.ac=1;c.ob=tf_mete(c,0,c.x,c.z,c.a,b[0],b[1],b[2],c.s);return true}return false}
function tf_quita(c){c.e=null;c.nd=null;if(c.cai)tf_sube(c);if(c.ob){c.ob.R=0;c.ob.hl=c.ob.hw=-9}c.ob=null;if(c.m)c.m.visible=false}
/* anota el puesto nuevo */
function tf_anota(c){const o=c.ob,b=tf_caja(c);o.s=Math.sin(c.a);o.c=Math.cos(c.a);o.x=c.x+o.s*b[2];o.z=c.z+o.c*b[2];o.v=c.s}
/* intenta dejarlo en (x,z,a): si alguien esta ahi, no se mueve */
const TF_FIJO={k:9,q:{},v:0,s:0,c:0};/* pared, poste o arbol */
function tf_mueve(c,x,z,a){const b=tf_caja(c),s=Math.sin(a),co=Math.cos(a),X=x+s*b[2],Z=z+co*b[2],o=c.ob;/* fuera de su carril (adelanta, retrocede, da la vuelta, va golpeado) tambien mira lo que no se mueve */if((c.vt||c.at>0||c.gk>0||c.cai||c.pasa||c.inv||Math.abs(c.l-c.ol)>.7)&&tf_estorba(X,Z,s,co,b[0]-.03,b[1]-.03)&&!tf_estorba(o.x,o.z,o.s,o.c,b[0]-.03,b[1]-.03))return TF_FIJO;for(let i=0;i<TF.m;i++){const B=TF.L[i],dx=B.x-X,dz=B.z-Z,r=B.R+o.R;if(B.k===3||dx*dx+dz*dz>r*r)continue;const m=tf_mete2(X,Z,s,co,b[0],b[1],B);if(!m)continue;const y=tf_mete2(o.x,o.z,o.s,o.c,b[0],b[1],B);if(y&&m.k<=y.k+1e-4)continue;return B}
 c.x=x;c.z=z;c.a=a;o.x=X;o.z=Z;o.s=s;o.c=co;o.v=c.s;return null}
/* pitos y frases, con descanso */
function tf_queja(c,d0){if(TF.pit<=0&&!(c.pit>reloj)&&d0<38){c.pit=reloj+5+Math.random()*6;TF.pit=1.3+Math.random()*1.4;if(!ocupado()){const f=c.moto?610:c.largo?290:430;bip(f,.16,'square');setTimeout(()=>bip(f*1.02,.24,'square'),230)}}
 if(TF.fra<=0&&!(c.fra>reloj)&&d0<22&&c.esp>4){c.fra=reloj+25;TF.fra=6+Math.random()*4;c.calla=0;dice(c,'m',tf_de(tf_FR))}}
/* devolverse: adelante y atras girando siempre pal mismo lado, hasta quedar mirando al reves */
function tf_vuelta(c,dt){const V=c.vt,e=c.e,b=tf_caja(c),ob=Math.atan2(-c.ux,-c.uz),v=1.7,R=c.moto?1.3:c.largo?3.7:2.5;let D=angd(ob,c.a);if(D<-.6)D+=PI*2;V.t+=dt;if((V.w-=dt)>0){c.s=0;return}
 if(D<.4){c.e=e.r;if(!V.fin)e.tap=reloj+22;c.vt=null;c.esp=c.pa=c.ja=0;c.sg=null;c.nd=null;TF.vo=(TF.vo||0)+1;tf_eje(c);c.ol=carril(e.w);c.s=Math.max(0,c.s);c.pl=0;return}
 const cabe=(d)=>{const a=c.a+Math.abs(d)/R,s=Math.sin(a),co=Math.cos(a),x=c.x+s*d,z=c.z+co*d,w=e.w/2+(c.ja>30?1.1:.45);if(tf_estorba(x+s*b[2],z+co*b[2],s,co,b[0]-.03,b[1]-.03)&&!tf_estorba(c.ob.x,c.ob.z,c.ob.s,c.ob.c,b[0]-.03,b[1]-.03))return false;for(const f of[-1,1])for(const h of[-1,1]){const X=x+s*f*b[0]+co*h*b[1]-e.a.x,Z=z+co*f*b[0]-s*h*b[1]-e.a.z,l=Math.abs(Z*c.ux-X*c.uz);if(l>w&&f===Math.sign(d)){const X0=c.x+c.ob.s*f*b[0]+c.ob.c*h*b[1]-e.a.x,Z0=c.z+c.ob.c*f*b[0]-c.ob.s*h*b[1]-e.a.z;if(l>Math.abs(Z0*c.ux-X0*c.uz))return false}}for(let i=0;i<TF.m;i++)if(tf_toca(x+s*b[2],z+co*b[2],s,co,b[0],b[1],TF.L[i],tf_toca(c.ob.x,c.ob.z,c.ob.s,c.ob.c,b[0]+.2,b[1],TF.L[i],.1)?-.03:.05)){const y=tf_mete2(c.ob.x,c.ob.z,c.ob.s,c.ob.c,b[0],b[1],TF.L[i]);if(!y||(TF.L[i].x-c.x)*s*d+(TF.L[i].z-c.z)*co*d>0)return false}return true};
 if(!cabe(V.f*(v*dt+(c.ja>14?.13:.22)))){V.f=-V.f;V.w=.3;c.s=0;V.n++;if(!V.mo)V.ma=(V.ma||0)+1;else V.ma=0;V.mo=0;if(V.ma>2||V.n>26||V.t>13){c.vt=null;TF.vf=(TF.vf||0)+1;c.ve=reloj+3+Math.random()*4;c.pl=0;c.at=4;c.atl=1}return}
 const d=v*dt*V.f,a=c.a+Math.abs(d)/R;c.s=v*V.f;if(!tf_mueve(c,c.x+Math.sin(a)*d,c.z+Math.cos(a)*d,a))V.mo+=Math.abs(d);else c.s=0}
/* reversa corta, buscando su carril */
function tf_atras(c,dt){const b=tf_caja(c),d=Math.min(c.at,1.8*dt),ba=c.atl?carril(c.e.w):c.ol,w=cl((ba-c.l)*.3,-.45,.45),ob=Math.atan2(c.ux,c.uz)+w,a=c.a+cl(angd(ob,c.a),-d*c.km,d*c.km),s=Math.sin(a),co=Math.cos(a),x=c.x-s*(d+.5),z=c.z-co*(d+.5);let y=0;for(let i=0;i<TF.m&&!y;i++)if((TF.L[i].x-c.x)*s+(TF.L[i].z-c.z)*co<0&&!tf_toca(c.ob.x,c.ob.z,c.ob.s,c.ob.c,b[0],b[1],TF.L[i],.12)&&tf_toca(x+s*b[2],z+co*b[2],s,co,b[0],b[1],TF.L[i],.03))y=1;
 if(y){c.at=0;c.s=0;c.ve=reloj+3;return}c.s=-1.8;if(tf_mueve(c,c.x-s*d,c.z-co*d,a)&&tf_mueve(c,c.x-c.ob.s*d,c.z-c.ob.c*d,c.a)){c.at=0;c.s=0}else if((c.at-=d)<=.01){c.at=0;c.s=0;c.pl=0}}
/* ---- golpes ---- */
/* empujon: velocidad (vx,vz) y giro */
function tf_golpe(c,vx,vz,w){c.kx=(c.gk>0?c.kx:Math.sin(c.a)*c.s*.6)+vx;c.kz=(c.gk>0?c.kz:Math.cos(c.a)*c.s*.6)+vz;c.kw=cl((c.gk>0?c.kw:0)+w,-2.2,2.2);c.gk=1.1;c.s=0;c.vt=null;c.at=0}
function tf_resbala(c,dt){const v=Math.hypot(c.kx,c.kz);c.s=0;if(v>.05||Math.abs(c.kw)>.03){const P={x:c.x+c.kx*dt,z:c.z+c.kz*dt},b=tf_caja(c),x=P.x,z=P.z;empuja(P,b[1]);if(Math.hypot(P.x-x,P.z-z)>.001){c.kx*=.4;c.kz*=.4}const B=tf_mueve(c,P.x,P.z,c.a+c.kw*dt);if(B){if(B.k===0&&v>.8&&!B.q.cai){const m=tf_masa(c),n=m/(m+tf_masa(B.q));tf_golpe(B.q,c.kx*n*.8,c.kz*n*.8,c.kw*.3)}else if(B.k===1&&v>.8){B.q.vx+=c.kx*.4;B.q.vz+=c.kz*.4}c.kx*=.2;c.kz*=.2;c.kw*=.2}const f=Math.max(0,1-5.5*dt/Math.max(v,.01));c.kx*=f;c.kz*=f;c.kw*=Math.exp(-3.4*dt)}
 else if((c.gk-=dt)<=0){c.gk=0;c.pl=0;c.sg=null;if(Math.hypot(c.x-c.e.a.x,c.z-c.e.a.z)>c.e.L+25)tf_quita(c)}}
/* la moto se acuesta con su gente; se paran, reclaman y se vuelven a montar */
function tf_cae(c,vx,vz,q){if(c.cai)return;const P=[];for(const p of[c.pil,c.par2])if(p){c.m.remove(p);p.sentado(false);p.visible=true;S.add(p);const g=P.length,k=1-g*.25;p.position.set(c.x-Math.sin(c.a)*g*.7,piso(c.x,c.z),c.z-Math.cos(c.a)*g*.7);const l=Math.atan2(vx,vz)+g*.5;p.rotation.set(0,l,0);P.push({p,vx:Math.sin(l)*cl(q*.6,1.5,8)*k,vz:Math.cos(l)*cl(q*.6,1.5,8)*k,l})}
 c.cai={t:0,P,al:cl(q*.06,.25,1)};c.kx=vx*.5;c.kz=vz*.5;c.s=0;c.gk=0;c.vt=null;c.at=0;c.nd=null}
function tf_sube(c){const K=c.cai;c.cai=null;if(!K||!c.m)return;for(const{p}of K.P)if(p.parent===S){S.remove(p);p.cae(0);p.visible=true;p.sentado(p===c.pil?true:'atras');p.rotation.set(0,0,0);if(p===c.pil)p.position.set(...(c.m.asiento||[0,0,0]));c.m.add(p)}c.m.tumba&&c.m.tumba(0)}
function tf_caida(c,dt){const K=c.cai,t=K.t+=dt;c.s=0;const v=Math.hypot(c.kx,c.kz);if(v>.05){const P={x:c.x+c.kx*dt,z:c.z+c.kz*dt};empuja(P,.4);if(tf_mueve(c,P.x,P.z,c.a))c.kx=c.kz=0;const f=Math.max(0,1-6*dt/v);c.kx*=f;c.kz*=f}
 c.m.tumba(t<4.3?cl(t*2.8,0,1):cl((4.9-t)*2,0,1));if(t>1.9&&!K.d){K.d=1;c.calla=0;const m=c.m;c.m=K.P[0]?K.P[0].p:m;dice(c,'a',tf_de(tf_CA));c.m=m}
 for(let i=0;i<K.P.length;i++){const q=K.P[i],p=q.p,o=p.position;if(p.parent!==S)continue;p.visible=c.m.visible;if(t<2.9){const P={x:o.x+q.vx*dt,z:o.z+q.vz*dt},k=Math.exp(-dt*(t<.7?.6:5));empuja(P,.3);o.set(P.x,piso(P.x,P.z),P.z);q.vx*=k;q.vz*=k;t<.95?p.vuela(t/.95,K.al):t<1.7?p.vuela(1,K.al):p.levanta(cl((t-1.7)/1.1,0,1))}
  else{if(!q.y){q.y=1;p.cae(0)}const X=c.x-Math.cos(c.a)*.7-Math.sin(c.a)*i*.7,Z=c.z+Math.sin(c.a)*.7-Math.cos(c.a)*i*.7,dx=X-o.x,dz=Z-o.z,d=Math.hypot(dx,dz),w=Math.max(1.6,d/Math.max(.2,4.7-t));if(d>.12){const m=Math.min(d,w*dt);o.set(o.x+dx/d*m,piso(o.x,o.z),o.z+dz/d*m);p.rotation.y=Math.atan2(dx,dz);q.f=(q.f||0)+m*2.6;p.anda(q.f,w)}else{p.rotation.y=c.a;p.quieto(reloj)}}}
 if(t>=4.95){tf_sube(c);c.n=4;c.pl=0;c.sg=null;c.asu=.6}}
/* choque del jugador montado con B: tr = del trafico. true si el jugador se cayo */
function tf_choque(V,B,tr){const o=B.ob;if(!o||o.R<=0||Math.abs(o.x-J.x)>6||Math.abs(o.z-J.z)>6)return false;const b=tf_caja(V),s=Math.sin(J.a),co=Math.cos(J.a),X=J.x+s*b[2],Z=J.z+co*b[2],m=tf_mete2(X,Z,s,co,b[0],b[1],o);if(!m)return false;
 J.x+=m.x*(m.k+.005);J.z+=m.z*(m.k+.005);const vb=tr?B.s:0,bx=tr&&B.gk>0?B.kx:o.s*vb,bz=tr&&B.gk>0?B.kz:o.c*vb,rx=s*J.v-bx,rz=co*J.v-bz,q=-(rx*m.x+rz*m.z);if(q<=.25)return false;
 const mA=tf_masa(V),mB=tf_masa(B),j=1.2*q/(mA+mB),dB=j*mA,dA=j*mB,cx=J.x-m.x*b[1]-o.x,cz=J.z-m.z*b[1]-o.z,w=cl((cz*-m.x-cx*-m.z)*dB/(o.hl*o.hl+1)*1.1,-1.8,1.8);
 if(B.cai){J.v*=.6}else if(B.tp==='moto'&&q>4){const f=Math.min(dB,q)*.9;if(tr)tf_cae(B,-m.x*f,-m.z*f,q);else{B.tumT=1;B.vx=-m.x*f*.6;B.vz=-m.z*f*.6;B.va=w;B.sucio=1}}
 else if(tr){tf_golpe(B,-m.x*dB,-m.z*dB,w);if(q>1.6&&!(B.recl>reloj)){B.recl=reloj+6;B.calla=0;dice(B,'m',tf_de(tf_GO))}}else{B.vx=-m.x*dB*1.1;B.vz=-m.z*dB*1.1;B.va=w;B.sucio=1}
 if(V.tp==='moto'&&q>(B.tp==='moto'?8.5:7)){caer(rx*.5+m.x*q*.35,rz*.5+m.z*q*.35,q);return true}
 if(q>2)golpe(q+1);J.v+=(s*m.x+co*m.z)*dA;return false}
/* la policia no atraviesa los carros: se corre a un lado */
function tf_poli(p){const o=TF.O;empuja(p,.4);tf_cerca(p.x,p.z,1.1,null);for(let i=0;i<TF.m;i++){const B=TF.L[i];if(B.k>1)continue;const m=tf_mete2(p.x,p.z,Math.sin(p.a),Math.cos(p.a),.95,.37,B);if(m){p.x+=m.x*Math.min(m.k,.35);p.z+=m.z*Math.min(m.k,.35)}}}
/* ---- cada cuadro ---- */
function trafico(real_){TF.pit-=real_;TF.fra-=real_;TF.nac-=real_;tf_arma();let nac=0;
 for(const c of TR){let dt=real_;if(!c.m){c.cai=null;c.nd=null;if((c.falta=(c.falta||0)+dt)<7)continue;c.falta=0;creaTR(c,c.i)}c.vu=reloj;
  let d0=c.e?Math.hypot(c.x-J.x,c.z-J.z):1e9;if(c.e&&c.n===0){tf_pone(c);if(!c.ob){const b=tf_caja(c);c.ob=tf_mete(c,0,c.x,c.z,c.a,b[0],b[1],b[2],0)}d0=Math.hypot(c.x-J.x,c.z-J.z)}
  if(d0>Math.min(260,FAR+45)){if(c.e||c.cai)tf_quita(c);c.m.visible=false;if(!arr&&(TF.nac>0||nac>2))continue;nac++;if(!tf_nace(c)){c.e=null;continue}d0=Math.hypot(c.x-J.x,c.z-J.z)}
  c.m.visible=d0<FAR+14;if(!c.ob){const b=tf_caja(c);c.ob=tf_mete(c,0,c.x,c.z,c.a,b[0],b[1],b[2],c.s)}
  /* entre calculo y calculo sigue por su curva (antes seguia derecho y de lejos se abria hasta meterse en las casas), sin pasarse de lo que sabe que esta libre ni entrar en el puesto de otro */
  c.ac=(c.ac||0)+dt;if(c.n>3&&d0>22&&!c.cai&&!(c.gk>0)&&c.ac<ritmo(d0,c.x,c.z)){const q=Math.abs(c.s)<.05;c.m.quieta=q;if(!q){const m=c.s>0?Math.min(c.s*dt,c.lib):0;if(m>0){c.lib-=m;tf_cerca(c.x,c.z,c.ob.R+1,c.ob);tf_st=0;const a=c.sg&&c.sg.a===c.e.n?c.a+tf_giro(c,c.x,c.z,c.ob.s,c.ob.c,tf_mira(c))*m:c.a;if(tf_mueve(c,c.x+Math.sin(a)*m,c.z+Math.cos(a)*m,a))c.lib=0;else{c.m.position.x=c.x;c.m.position.z=c.z;c.m.rotation.y=a}}}continue}
  c.m.quieta=false;if(c.n>3)dt=Math.min(.2,c.ac);c.ac=0;c.n++;const a0=c.a,x0=c.x,z0=c.z;tf_paso(c,dt,d0,c.n>4?real_:dt);if(!c.e)continue;
  if(c.x!==x0||c.z!==z0||c.a!==a0||c.n<6||c.m.position.x!==x0||c.m.position.z!==z0)poner(c.m,c.x,c.z,c.a);if(c.m.rueda&&c.s)c.m.rueda(c.w+=c.s*dt*3);if(!c.cai){vh_vive(c,dt,a0);if(jug)meArrollan(c)}}
 if(nac)TF.nac=.12;if(bus)for(const p of PO)if(p.m.visible)tf_poli(p)}
/* dt: tiempo desde el calculo pasado; d1: el de este cuadro, que es lo que rueda */
function tf_paso(c,dt,d0,d1){
 tf_eje(c);if(!c.sg||c.sg.a!==c.e.n)tf_sigue(c);
 for(let k=0;k<3&&tf_ya(c,c.x,c.z,c.t)&&!c.vt&&(c.sg!==c.e.r||c.e.w>15);k++){const g=c.sg,rec=Math.abs(c.q)<.35;c.e=g;tf_eje(c);c.ol=rec?c.ls:carril(g.w);c.pl=0;tf_sigue(c);c.ls=carril(c.sg.w);c.lle=0;if(Math.random()<.3)c.dis=Math.random()<.35}
 /* calle sin salida: se devuelve en varias maniobras, sin montarse en las casas */if(c.sg===c.e.r&&!c.vt&&c.e.w<15&&c.t>=c.tf-3&&!(c.ve>reloj)){c.vt={f:1,t:0,w:.2,n:0,mo:0,ma:0,fin:1}}
 if(c.nd){const A=c.nd===c.e.a;if(A?c.t>tf_cruce(c.e.r)+c.ob.hl+.6:c.nd!==c.e.n)c.nd=null}
 const H=cl(c.s*c.s*.17+c.s*1.3+6,8,30);c.rv_=H+4;tf_cerca(c.x,c.z,H+4,c.ob);
 if(c.cai)return tf_caida(c,dt);if(c.gk>0)return tf_resbala(c,dt);
 if(Math.abs(c.l)>c.e.w/2+7||c.t<-24){const q=tramoDe(c.x,c.z);if(q[0]!==c.e&&q[0].r!==c.e){c.e=Math.sin(c.a)*(q[0].n.x-q[0].a.x)+Math.cos(c.a)*(q[0].n.z-q[0].a.z)>0?q[0]:q[0].r;c.sg=null;c.ol=carril(c.e.w);tf_eje(c);tf_sigue(c)}else if(tf_oculto(c.x,c.z))return tf_quita(c)}
 const b=tf_caja(c);
 /* si quedo montado con otro (lo empujaron o le pusieron algo encima) sale suave */
 for(let i=0;i<TF.m;i++){const B=TF.L[i];if(B.k===3||B.k===5)continue;const r=B.R+c.ob.R,dx=B.x-c.ob.x,dz=B.z-c.ob.z;if(dx*dx+dz*dz>r*r)continue;const m=tf_mete2(c.ob.x,c.ob.z,c.ob.s,c.ob.c,b[0],b[1],B);if(m&&m.k>.004){TF.sol++;const k=Math.min(m.k+.01,1.6*dt);tf_mueve(c,c.x+m.x*k,c.z+m.z*k,c.a)}}
 /* ja: cuanto lleva sin avanzar de verdad, aunque se mueva un poquito */
 if(Math.hypot(c.x-c.jx,c.z-c.jz)>10){c.jx=c.x;c.jz=c.z;c.ja=0}else if(c.rz!==1&&c.s<1.8)c.ja+=dt;
 if((c.ja>25&&d0>14||c.ja>45)&&tf_oculto(c.x,c.z,c.ja>45?b[0]+.4:6)){TF.rel++;return tf_quita(c)}
 if(c.asu>0){c.asu-=dt;c.s=0;return}
 /* direccional */
 const cer=c.t>c.tf-20;c.gi_=c.vt?1:c.pasa&&Math.abs(c.ol-c.l)>.7?(c.ol<c.l?1:-1):cer&&Math.abs(c.q)>.6?Math.sign(c.q):0;
 if(c.vt){tf_vuelta(c,dt);c.ac=0;c.lib=0;return}if(c.at>0){tf_atras(c,dt);c.lib=0;return}
 if((c.pl-=dt)<=0||c.pl>1){c.pl=.22+Math.random()*.12;tf_plan(c)}
 /* velocidad que quiere */
 let v0=c.orT>reloj?Math.min(c.vm,c.orV):c.vm;const gir=Math.abs(c.q),dq=c.tf-c.t;if(gir>.5){const vt=c.moto?4.6:c.largo?2.8:3.6;v0=Math.min(v0,Math.sqrt(vt*vt+5*Math.max(0,dq-3)))}
 {const h=Math.abs(angd(Math.atan2(c.ux,c.uz),c.a));if(h>.35)v0=Math.min(v0,c.moto?4.4:c.largo?2.6:3.4)}if(c.pasa&&(c.inv||Math.abs(c.ol-carril(c.e.w))>1||Math.abs(c.l-c.ol)>.6))v0=Math.min(v0,c.ja>4?2.2:c.moto?6:4);
 tf_rueda(c,H);const g=TF.gap,B=TF.blk,A=c.moto?2.6:c.largo?1.3:1.9,T_=c.moto?.6:.9;let ac=A*(1-(c.s/v0)*(c.s/v0)),rz=0,tope=1e9;c.bl=null;if(ac<-4)ac=-4;
 if(B){const q=B.q,est=B.k===1||B.k===3||B.k===2&&Math.abs(B.v)<.8,vl=Math.max(-3,(B.s*c.ob.s+B.c*c.ob.c)*B.v),jam=B.k===0&&(q.vt||q.at>0||(q.nf||q.pasa)&&q.ja>(q.nf?5:3)&&!c.moto),s0=jam?(c.moto?2.6:5.5):c.pasa&&!c.qu?.35:est?(c.moto?1.7:c.nf?2.4:3.1):c.moto?1.15:1.8,ss=s0+Math.max(0,c.s*T_+c.s*(c.s-vl)/(2*Math.sqrt(A*3)));ac-=A*(ss/Math.max(g,.05))**2;tope=g-.04;if(c.s<.05&&g<s0+(c.pasa?.05:.35))ac=-1;
  if(g<s0+3){rz=2;if(B.k===0){c.bl=q;let u=q,k=0;for(;k<7&&u&&u!==c&&u.bl;k++)u=u.bl;rz=u===c||k>6?3:u.rz||0;if(rz===3&&!c.vt)rz=3}if(B.k===0&&q.nf)c.nf=2;else if(c.nf===2)c.nf=0}
  if(B.k===3&&c.s>4&&g<6&&!c.grita){c.grita=1;c.calla=0;dice(c,'m')}}
 if(d0>9)c.grita=0;
 /* semaforo y cruce: la trompa para antes de la cebra */
 const e=c.e,cr=tf_cruce(e);if(e.cz||e.n.sem){const L=Math.max(Math.min(e.L*.45,e.L-b[0]),e.L-cr-1.5-b[0]-b[2]),gl=L-c.t,fre=c.s*c.s/5.5+2.5+c.s*.4;if(gl>-1.3&&gl<fre&&c.nd!==e.n){let al=0;if(e.n.sem){const q=e.n.sem.calles||[e.n.v[0].s.n],f=fase(e.s.n===q[0]?0:1);al=f==='r'||f==='a'&&gl>c.s*c.s/9?2:0}
   if(!al&&!tf_turno(c)){al=1;if(c.pa>7&&c.lle>10&&e.n.v.length>2){c.lle=0;const no=c.sg;if(!(c.nd))tf_sigue(c,no)}}
   if(al){const G=Math.max(gl,.02);ac=Math.min(ac,A*(1-((.12+Math.max(0,c.s*.35+c.s*c.s/(2*Math.sqrt(A*3))))/G)**2));if(c.s<.05&&gl<.5)ac=-1;if(gl<g){rz=1;c.bl=null;tope=Math.min(tope,Math.max(gl,0))}}}}
 c.rz=rz;
 ac=Math.max(ac,-9);c.s=cl(c.s+ac*dt,0,c.vm*1.1);if(tope<1e8)c.s=Math.min(c.s,Math.sqrt(16*Math.max(0,tope)));if(c.s<.04&&ac<=0)c.s=0;
 /* rueda de a pedacitos, y nunca encima de otro */
 let ds=Math.min(c.s*d1,Math.max(0,tope));c.lib=Math.max(0,Math.min(H,tope)-ds-.05);if(ds>0){const n=Math.ceil(ds/.45),h=ds/n,Ld=tf_mira(c);tf_st=0;for(let i=0;i<n;i++){const a=c.a+tf_giro(c,c.x,c.z,c.ob.s,c.ob.c,Ld)*h;if(tf_mueve(c,c.x+Math.sin(a)*h,c.z+Math.cos(a)*h,a)){c.s=0;c.lib=0;break}}}
 /* trancado */
 if(c.s<.3){c.pa+=dt;if(rz!==1&&(B&&g<5||c.s===0))c.esp+=dt}else{c.pa=0;if(c.s>1)c.esp=Math.max(0,c.esp-dt*3)}
 if(c.esp>2.6)tf_queja(c,d0);
 if(c.pa>(rz===1?40:25)&&d0>25&&tf_oculto(c.x,c.z)){TF.rel++;return tf_quita(c)}
 if(c.esp>1&&!(c.ve>reloj)&&c.s<.1){
  /* no le da el giro para salir, o quedo de frente con otro: un poquito de reversa */
  if(c.pasa&&g<.7&&c.esp>1.6){c.atl=0;c.at=(c.moto?1.2:2.6)+Math.min(9,c.ja*.2);c.ve=reloj+3;if(B&&B.k===0&&c.inv&&B.s*c.ob.s+B.c*c.ob.c<-.4&&c.esp>3){c.at=7;c.atl=1}return}
  /* se estorban en circulo: retrocede el que tenga puesto atras */
  if(rz===3&&c.esp>1.5+(c.i%5)*.7){c.atl=0;c.at=c.moto?2:3.2;c.ve=reloj+3+Math.random()*3;return}
  }
 if(!(c.ve>reloj)&&c.s<.3&&rz!==1&&e.w<15&&!cer&&c.t>b[0]+1){const w=e.tap>reloj&&c.nf?2.5+c.i%5*.5:5+(c.i*7%10)*.8;if(c.ja>w&&(c.nf||c.ja>w+9)){e.tap=Math.max(e.tap||0,reloj+14);const oc=tf_viene(c,b[0]*2+3,-1,3);tf_cerca(c.x,c.z,H+4,c.ob);const R=c.moto?1.8:c.largo?5:3.8;
  /* primero coge distancia del estorbo; si lleva mucho, retrocede mas y vuelve a mirar */if(g<R&&!c.ret||c.ja>14&&Math.random()<.4){c.ret=1;c.at=c.ja>14?7:R+.6-Math.max(0,g);c.atl=1;c.ve=reloj+c.at/1.8+.4;return}c.ret=0;if(!oc)c.vt={f:g<1.2?-1:1,t:0,w:.3,n:0,mo:0,ma:0};else c.ve=reloj+1.2}}}
