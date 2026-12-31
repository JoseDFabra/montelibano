/* ---- BASQUET en la cancha del Parque San Isidro (bk_) ----
 Cuatro muchachos juegan en el aro del sur: driblan, pasan, saltan y lanzan; la mayoria entra y la red se mueve, otras pegan en el aro y salen.
 El balon es fisica de verdad (gravedad, aro, tablero, piso y malla). En el aro del norte lanza quien juega: Usar, mantener y soltar en lo verde, cinco tiros.
 Marco de la cancha: pk_BF() en 24-parques.js (a = ancho, b = largo; +b sur). Tejido de la malla: PK_TE. G.bq = {r: record, ya: premio cobrado}. */
const BK={on:0,F:null,y:0,red:{},q:[],b:null,b2:null,e:'lleva',t:0,h:0,d:1,p:0,n:0,vo:0,tj:null},BK_G=9.8,BK_AB=10.95,BK_AY=3.05,BK_R=.12;
const bk_F=()=>BK.F||(BK.y=pk_BF().y0-.05,BK.F=pk_BF()),bk_w=(a,b)=>bk_F().w(a,b),bk_l=(x,z)=>{const F=bk_F(),u=x-F.x,v=z-F.z,s=Math.sin(F.r),c=Math.cos(F.r);return[u*c-v*s,u*s+v*c]};
const bk_an=(da,db)=>{const r=bk_F().r;return Math.atan2(da*Math.cos(r)+db*Math.sin(r),-da*Math.sin(r)+db*Math.cos(r))},bk_aro=s=>{const p=bk_w(0,s*BK_AB);return[p[0],BK.F.y0+BK_AY,p[1]]};
/* ---- tejido, redes y balones: nacen una vez, al acercarse ---- */
function bk_tela(n,g,c){const e=document.createElement('canvas');e.width=e.height=128;const k=e.getContext('2d'),s=128/n;k.strokeStyle=c;k.lineWidth=g;for(let i=-n;i<=n*2;i++){k.beginPath();k.moveTo(i*s-8,-8);k.lineTo(i*s+136,136);k.moveTo(i*s+8,-8);k.lineTo(i*s-136,136);k.stroke()}const t=new T.CanvasTexture(e);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
function bk_crea(){if(BK.b)return;const F=bk_F(),P=[],U=[],N=[],I=[];
 PK_TE.forEach(([a0,b0,a1,b1,y0,y1])=>{const A=F.w(a0,b0),B=F.w(a1,b1),L=Math.hypot(a1-a0,b1-b0)/.5,n=P.length/3,nx=-(B[1]-A[1])*2/L,nz=(B[0]-A[0])*2/L;P.push(A[0],F.y0+y0,A[1],B[0],F.y0+y0,B[1],B[0],F.y0+y1,B[1],A[0],F.y0+y1,A[1]);U.push(0,y0*2,L,y0*2,L,y1*2,0,y1*2);for(let i=0;i<4;i++)N.push(nx*.3,.95,nz*.3);I.push(n,n+1,n+2,n,n+2,n+3)});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);
 BK.tj=new T.Mesh(g,new T.MeshLambertMaterial({map:bk_tela(5,2.6,'#e4e9e9'),transparent:true,depthWrite:false,side:T.DoubleSide}));BK.tj.renderOrder=1;
 const rg=new T.CylinderGeometry(.215,.125,.46,12,3,true).translate(0,-.23,0),rm=new T.MeshLambertMaterial({map:(()=>{const t=bk_tela(3,9,'#ffffff');t.repeat.set(3,1);return t})(),transparent:true,side:T.DoubleSide,alphaTest:.25});
 for(const s of[-1,1]){const m=new T.Mesh(rg,rm),p=bk_aro(s);m.position.set(...p);m.k=0;m.t=0;BK.red[s]=m}
 const bg=une([[new T.SphereGeometry(BK_R,14,10),'#d9702a',0,0,0],...[0,1.5708].map(r=>[new T.TorusGeometry(BK_R*.985,.006,4,18).rotateY(r),'#2b1a12',0,0,0]),[new T.TorusGeometry(BK_R*.985,.006,4,18).rotateX(1.5708),'#2b1a12',0,0,0]]);
 for(const k of['b','b2']){const m=new T.Mesh(bg,mat);m.castShadow=true;m.v=[0,0,0];m.visible=false;BK[k]=m}
 BK.b.s=1;BK.b2.s=-1;S.add(BK.tj,BK.red[-1],BK.red[1],BK.b,BK.b2)}
/* ---- fisica: o = balon con v, s (de que aro), su (rebota en el aro y entra), ya: 1 entro, -1 salio ---- */
const bk_cerca=d=>Math.hypot(J.x-BK.F.x,J.z-BK.F.z)<d;
function bk_lanza(o,de,a,alto){const H=Math.max(de[1],a[1])+alto,vy=Math.sqrt(2*BK_G*(H-de[1])),t=vy/BK_G+Math.sqrt(2*(H-a[1])/BK_G);o.position.set(...de);o.v=[(a[0]-de[0])/t,vy,(a[2]-de[2])/t];o.ya=0;o.su=0;o.bo=0;return t}
function bk_vuela(o,dt){const s=o.s,R=bk_aro(s),p=o.position,v=o.v,F=BK.F,n=Math.max(1,Math.ceil(dt/.01)),h=dt/n,sr=Math.sin(F.r),cr=Math.cos(F.r);
 for(let i=0;i<n;i++){v[1]-=BK_G*h;p.x+=v[0]*h;p.y+=v[1]*h;p.z+=v[2]*h;
  const dx=p.x-R[0],dz=p.z-R[2],d=Math.hypot(dx,dz);
  if(!o.ya&&v[1]<0&&p.y<R[1]+.02&&p.y>R[1]-.2){if(d<.13||o.su===2&&d<.2){o.ya=1;v[0]*=.1;v[2]*=.1;v[1]*=.5;const q=BK.red[s];q.k=1;q.t=0;if(bk_cerca(26)){bip(1500,.05,'sine');setTimeout(()=>bip(700,.09,'sine'),50)}}
   else if(d<.4){if(bk_cerca(26))bip(330,.09,'square');if(o.su===1){o.su=2;v[1]=2.3;const t=.45;v[0]=-dx/t;v[2]=-dz/t}else{o.ya=-1;v[1]=2.1+d;const k=d>.05?1.5/d:0;v[0]=dx*k;v[2]=dz*k}}}
  let[a,b]=bk_l(p.x,p.z),va=v[0]*cr-v[2]*sr,vb=v[0]*sr+v[2]*cr,m=0;
  if(b*s>11.25-.13&&b*s<11.6&&vb*s>0&&Math.abs(a)<.95&&p.y>F.y0+2.86&&p.y<F.y0+4.05){vb*=-.45;b=s*(11.25-.13);m=1;if(bk_cerca(26))bip(190,.08,'triangle')}
  if(Math.abs(a)>PK_CA-.2){a=Math.sign(a)*(PK_CA-.2);va*=-.35;m=1}if(Math.abs(b)>PK_CB-.2){b=Math.sign(b)*(PK_CB-.2);vb*=-.35;m=1}
  if(m){const q=F.w(a,b);p.x=q[0];p.z=q[1];v[0]=va*cr+vb*sr;v[2]=-va*sr+vb*cr}
  if(p.y<BK.y+BK_R){p.y=BK.y+BK_R;if(v[1]<-.7){v[1]*=-.7;o.bo++;if(bk_cerca(20))bip(105,.06,'triangle')}else v[1]=0;v[0]*=v[1]?.86:.985;v[2]*=v[1]?.86:.985}}
 o.rotation.x+=v[2]*dt*4;o.rotation.z-=v[0]*dt*4}
function bk_redes(dt){for(const s of[-1,1]){const m=BK.red[s];if(m.k>0){m.t+=dt;m.k=Math.max(0,1-m.t/1.1);const w=Math.sin(m.t*17)*m.k;m.scale.set(1-.22*w,1+.34*w,1-.22*w);m.rotation.z=.1*w}else if(m.scale.y!==1){m.scale.set(1,1,1);m.rotation.z=0}}}
/* ---- los que juegan ---- */
const BK_S=[[-4.4,7.2],[4.5,7.4],[0,4.6],[-2.7,8.4],[2.6,6.3],[-4.9,4],[4.9,3.6],[1.6,8.2]],BK_VA=['¡Limpiecita!','¡Ahí fue, mi llave!','¡Eche, qué mano!','¡De lejitos, papá!','¡Cógela que va caliente!','¡Pa’ que respeten!'],BK_FA=['¡Uy, el aro!','¡Casi, casi!','¡Rebote, rebote!','¡Le faltó arepa!'];
{let i=2700;const o=[{piel:3,camisa:'#d8342b',pantalon:'#22262b',prenda:'esqueleto bermuda zapatos'},{piel:2,camisa:'#1f6fd1',pantalon:'#e9e6dc',prenda:'esqueleto bermuda zapatos',gorra:'#22262b'},{piel:3,camisa:'#f1f0ea',pantalon:'#1f9bd1',prenda:'esqueleto bermuda zapatos'},{piel:1,camisa:'#ffcf1f',pantalon:'#22262b',prenda:'esqueleto bermuda zapatos'}];
 for(let k=0;k<4;k++){const u=BK_S[k],w=pk_BF().w(...u),g={x:w[0],z:w[1],a:0,q:'bk',i:i++,k,u:u.slice(),va:u.slice(),v:0,f:k,ny:null,o:{azar:i*5+k,...o[k]}};BK.q.push(g)}GEV.unshift(...BK.q)}
const bk_vivo=k=>{const g=BK.q[k];return g&&g.p&&!(g.p.ko>0)&&g.p.m.visible},bk_dec=(g,t)=>{if(!bk_cerca(24)||!g||!g.p||reloj-BK.vo<3.4)return;BK.vo=reloj;globo('bk',t,'h',g.p.m,2)};
const bk_az=n=>Math.random()*n|0;
function bk_mueve(g,dt,V){const da=g.va[0]-g.u[0],db=g.va[1]-g.u[1],d=Math.hypot(da,db);if(d>.12){g.v+=(Math.min(V,d*3)-g.v)*Math.min(1,dt*6);const k=Math.min(d,g.v*dt)/d;g.u[0]+=da*k;g.u[1]+=db*k;g.ha=bk_an(da,db)}else g.v*=Math.max(0,1-dt*10);
 /* no se montan: ni entre ellos ni con quien juega */
 for(const o of BK.q)if(o!==g){const x=g.u[0]-o.u[0],y=g.u[1]-o.u[1],e=Math.hypot(x,y);if(e<.85&&e>.01){g.u[0]+=x/e*(.85-e)*.5;g.u[1]+=y/e*(.85-e)*.5}}
 const j=bk_l(J.x,J.z),x=g.u[0]-j[0],y=g.u[1]-j[1],e=Math.hypot(x,y);if(e<.8&&e>.01){g.u[0]+=x/e*(.8-e);g.u[1]+=y/e*(.8-e)}
 g.u[0]=cl(g.u[0],-6.9,6.9);g.u[1]=cl(g.u[1],.8,12.1);const w=bk_w(...g.u);g.f+=g.v*dt*2.6;if(g.p&&!(g.p.ko>0)){g.p.x=g.x=w[0];g.p.z=g.z=w[1]}g.ny=BK.y;
 const mi=g.mi?Math.atan2(g.mi[0]-w[0],g.mi[1]-w[1]):g.ha;if(g.p&&mi!==undefined){g.p.a+=angd(mi,g.p.a)*Math.min(1,dt*9);g.a=g.p.a}}
/* punto del cuerpo de g en el mundo: der a su derecha, ade adelante, y desde el piso */
const bk_pt=(g,der,ade,y)=>{const a=g.p?g.p.a:g.a,s=Math.sin(a),c=Math.cos(a);return[g.x-c*der+s*ade,BK.y+y,g.z+s*der+c*ade]};
const BK_DR=.62,bk_bote=t=>.14+.74*Math.abs(Math.cos(PI*t/BK_DR)),bk_ju=t=>t<.34||t>.98?0:Math.sin((t-.34)/.64*PI)*.42;/* salto del tiro; suelta en .6 */
function bk_juega(dt){const Q=BK.q,b=BK.b,vi=[0,1,2,3].filter(bk_vivo);if(vi.length<2){b.visible=false;for(const g of Q)if(g.p){g.va=g.u.slice();g.ac=0;bk_mueve(g,dt,1)}return}
 b.visible=true;BK.t+=dt;if(!vi.includes(BK.h)&&BK.e!=='aire'){BK.h=vi[0];bk_nueva()}const H=Q[BK.h],t=BK.t,R=bk_aro(1);if(!vi.includes(BK.d)||BK.d===BK.h)BK.d=vi.find(k=>k!==BK.h&&k!==BK.a);const D=Q[BK.d];
 for(const g of Q){g.mi=null;g.V=2.6}
 for(const k of vi)if(k!==BK.h&&k!==BK.d)Q[k].mi=[b.position.x,b.position.z];
 if(D&&BK.e!=='aire'){const x=-H.u[0],y=BK_AB-H.u[1],l=Math.hypot(x,y)||1;D.va=[H.u[0]+x/l*1.25,H.u[1]+y/l*1.25];D.mi=[H.x,H.z];D.V=3.1}
 if(BK.e==='lleva'){H.ac='dribla';const q=bk_pt(H,.34,.42,bk_bote(t));b.position.set(...q);b.rotation.x+=dt*5;if(t%BK_DR<dt+.0001&&t>BK_DR/2&&bk_cerca(18))bip(105,.05,'triangle');
  const ll=Math.hypot(H.va[0]-H.u[0],H.va[1]-H.u[1])<.3;if(ll)H.mi=[R[0],R[2]];if(t>1.1&&ll||t>3.6){if(BK.p<1&&vi.length>2||BK.p<3&&Math.random()<.35&&vi.length>2){const L=vi.filter(k=>k!==BK.h&&k!==BK.d);BK.a=L[bk_az(L.length)];BK.e='pase';BK.t=0;BK.p++;H.ac='pasa';BK.de=null}else{BK.e='tira';BK.t=0;H.ac='tira';H.at=0;H.va=H.u.slice()}}}
 else if(BK.e==='pase'){const A=Q[BK.a];if(!vi.includes(BK.a)){BK.e='lleva';BK.t=0}else{A.va=A.u.slice();H.va=H.u.slice();H.mi=[A.x,A.z];A.mi=[H.x,H.z];A.ac='recibe';const k=(t-.28)/.5;if(k<0)b.position.set(...bk_pt(H,0,.36,1.2));else{if(!BK.de)BK.de=bk_pt(H,0,.42,1.25);const e=bk_pt(A,0,.36,1.2),u=Math.min(1,k);b.position.set(BK.de[0]+(e[0]-BK.de[0])*u,BK.de[1]+(e[1]-BK.de[1])*u+1.1*u*(1-u),BK.de[2]+(e[2]-BK.de[2])*u);if(k>=1){H.ac=0;A.ac=0;BK.h=BK.a;BK.a=-1;bk_nueva(1)}}}}
 else if(BK.e==='tira'){H.at=t;H.mi=[R[0],R[2]];D&&(D.ac='tapa');const k=ss(t/.34);if(t<.6)b.position.set(...bk_pt(H,.06,.3-.12*k,1.05+.95*k+bk_ju(t)));else{const de=bk_pt(H,.06,.24,2.12+bk_ju(.6)),r=Math.random();let a=R;const an=bk_az(628)/100;
    if(r>=.62&&r<.76)a=[R[0]+Math.sin(an)*.2,R[1],R[2]+Math.cos(an)*.2];else if(r>=.76)a=[R[0]+Math.sin(an)*.29,R[1],R[2]+Math.cos(an)*.29];bk_lanza(b,de,a,1+Math.random()*.5);b.su=r>=.62&&r<.76?1:0;BK.e='aire';BK.t=0;BK.di=0;H.t2=.6}}
 else{bk_vuela(b,dt);if(H.ac==='tira'){H.at=.6+t;H.mi=[R[0],R[2]];if(H.at>1.15&&b.ya!==1)H.ac=0}
  if(b.ya&&!BK.di){BK.di=1;if(b.ya>0){H.ac='feliz';H.at=0;for(const k of vi)if(k!==BK.h&&Math.random()<.6){Q[k].ac='feliz';Q[k].at=0}bk_dec(H,BK_VA[bk_az(BK_VA.length)])}else{for(const g of Q)g.ac=0;bk_dec(D||H,BK_FA[bk_az(BK_FA.length)])}}
  if(b.bo>0||t>4){const[a,c]=bk_l(b.position.x,b.position.z);let m=vi[0],e=1e9;for(const k of vi){const d=Math.hypot(Q[k].u[0]-a,Q[k].u[1]-c)+(k===BK.r?-.8:0);if(d<e){e=d;m=k}}BK.r=m;const g=Q[m];if(g.ac!=='feliz'||t>2.4){g.ac=0;g.va=[a,Math.max(1,c)];g.V=3.8;g.mi=null;if(Math.hypot(g.u[0]-a,g.u[1]-c)<.75&&b.position.y<BK.y+1.5||t>8){for(const q of Q)q.ac=0;BK.h=m;BK.r=-1;BK.p=0;BK.n++;bk_nueva()}}}}
 for(const g of Q){if(g.ac==='feliz'&&(g.at+=dt)>1.7)g.ac=0;bk_mueve(g,dt,g.V)}}
/* jugada nueva: quien lleva busca un puesto y los demas se abren */
function bk_nueva(cerca){BK.e='lleva';BK.t=0;const L=BK_S.slice(),H=BK.q[BK.h];const toma=f=>{const i=L.map((s,j)=>[f(s),j]).sort((a,b)=>a[0]-b[0])[0][1];return L.splice(i,1)[0]};H.va=toma(s=>(cerca?Math.hypot(s[0]-H.u[0],s[1]-H.u[1]):0)+Math.random()*(cerca?3:9)).slice();BK.d=(BK.h+1+bk_az(3))%4;for(const g of BK.q)if(g!==H)g.va=toma(s=>Math.hypot(s[0]-g.u[0],s[1]-g.u[1])*.5+Math.random()*5).slice()}
/* posturas */
function bk_pose(m,ac,t,ju){m.cuerpo.position.y=(m._bky===undefined?m._bky=m.cuerpo.position.y:m._bky)+(ju||0);
 if(ac==='tira'){const k=ss(t/.34),f=ss((t-.52)/.14);if(t<.34){m.huesos[0].position.y-=.0}m.manos([-.1+.02*f,1.12+.78*k+.08*f,.32-.12*k+.14*f],[.12,1.1+.72*k-.35*f,.3-.1*k],1,-.12)}
 else if(ac==='feliz'){const s=Math.sin(t*13)*.05;m.manos([-.26,1.9+s,.06],[.26,1.9-s,.06],ss(t*6)*ss((1.7-t)*5),-.1)}}
{const f=hace;hace=function(p,dt){const g=p.g;if(!g||g.q!=='bk')return f(p,dt);const m=p.m;if(!BK.b){m.quieto(reloj+g.i);return}g.v>.25?m.anda(g.f,g.v):m.quieto(reloj+g.i);const t=g.at||0;let ju=0;
 if(g.ac==='tira')ju=bk_ju(t);else if(g.ac==='feliz')ju=Math.max(0,Math.sin(t*9))*.16*(t<1.1?1:0);bk_pose(m,g.ac,t,ju);
 if(g.ac==='dribla'){const h=bk_bote(BK.t);m.huesos[1].rotation.x+=.14;m.manos([-.33,Math.max(.72,h+.12),.4],null,1,.05)}
 else if(g.ac==='pasa'){const k=ss((BK.t-.2)/.14);m.manos([-.12,1.2,.24+.24*k],[.12,1.2,.24+.24*k],1,0)}
 else if(g.ac==='recibe')m.manos([-.13,1.22,.36],[.13,1.22,.36],1,0);
 else if(g.ac==='tapa')m.manos([-.16,1.85,.2],[.2,1.8,.16],1,-.1);
 else if(!g.ac&&BK.q[BK.d]===g&&BK.e==='lleva'){m.huesos[1].rotation.x+=.12;m.manos([-.5,1.12,.26],[.5,1.12,.26],1,0)}}}
/* ================= cinco tiros ================= */
const BK_P=[[0,-6.6],[-2.6,-7.4],[2.6,-7.4],[-3.9,-6],[0,-4.4]],BKU=(()=>{const s=document.createElement('style');s.textContent=`#bk{position:absolute;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:min(300px,38vw);display:grid;gap:7px;padding:10px 12px;background:#1d2a3ae8;border-radius:12px;color:#fff;font:700 15px/1.2 Barlow,sans-serif;z-index:4;pointer-events:none;touch-action:none}#bk[hidden]{display:none}#bk .c{display:flex;align-items:center;justify-content:space-between;gap:8px}#bk .p{display:flex;gap:5px}#bk .p i{flex:none;width:15px;height:15px;border-radius:50%;box-shadow:inset 0 0 0 2px #fff8}#bk .p i.si{background:#ff8a2a;box-shadow:none}#bk .p i.no{background:#0007;box-shadow:inset 0 0 0 2px #fff3}#bk .f{position:relative;height:20px;border-radius:6px;background:#0008;overflow:hidden}#bk .f b{position:absolute;top:0;bottom:0;background:#e8b43a}#bk .f u{position:absolute;top:0;bottom:0;background:#37c46a}#bk .f i{position:absolute;top:0;bottom:0;left:0;width:5px;margin-left:-2px;background:#fff;border-radius:3px;box-shadow:0 0 0 2px #1d2a3a}#bk button{pointer-events:auto;min-width:64px;min-height:44px;margin:-6px -6px -4px 0;border:0;border-radius:9px;background:#fff3d6;color:#1d2a3a;font:inherit}`;document.head.append(s);
 const d=document.createElement('div');d.id='bk';d.hidden=true;d.innerHTML='<div class="c"><span></span><div class="p">'+'<i></i>'.repeat(5)+'</div><button type="button">Salir</button></div><div class="f"><b></b><u></u><i></i></div>';$('hud').append(d);return{d,t:d.querySelector('span'),p:[...d.querySelectorAll('.p i')],a:d.querySelector('.f b'),v:d.querySelector('.f u'),m:d.querySelector('.f i'),x:d.querySelector('button')}})();
const bk_ideal=()=>{const p=BK_P[BK.i];return .44+Math.hypot(p[0],p[1]+BK_AB)*.055},BK_V=.045,BK_A=.1;
const bk_puede=()=>{if(BK.on||!jug||!J.pie||J.cae||SA.aire||ESC||GIM.on||SF.on||RO.on||bus>0||!BK.F||!bk_cerca(18))return false;const[a,b]=bk_l(J.x,J.z);return Math.abs(a)<7&&b<-1.6&&b>-12.6};
function bk_pinta(){const o=bk_ideal(),z=(e,w)=>{e.style.left=(o-w)*100+'%';e.style.width=w*200+'%'};z(BKU.a,BK_A);z(BKU.v,BK_V);BKU.p.forEach((e,i)=>e.className=BK.r5[i]===undefined?'':BK.r5[i]?'si':'no');BKU.t.textContent=BK.i<1&&!BK.r5.length?'Suelta en verde':`Tiro ${Math.min(5,BK.i+1)} de 5`}
function bk_puesto(){const p=BK_P[BK.i],w=bk_w(...p);J.x=w[0];J.z=w[1];J.y=BK.y;J.a=ca=bk_an(-p[0],-BK_AB-p[1]);J.v=0;SA.ok=0;Object.assign(BK,{fa:'lista',ft:0,fz:0});BK.b2.visible=true;BK.b2.ya=0;bk_pinta()}
function bk_empieza(){bk_crea();Object.assign(BK,{on:1,i:0,r5:[],px:J.x,pz:J.z,fov:cam.fov,sal:0,cx:null});audio();bip(620);BKU.d.hidden=false;bk_puesto()}
function bk_aprieta(){if(BK.on&&BK.fa==='lista'&&BK.ft>.15){BK.fa='carga';BK.ft=0;BK.fz=0}}
function bk_suelta(){if(BK.on&&BK.fa==='carga'){if(BK.fz<.06){BK.fa='lista';BK.ft=.2;return}BK.fa='salta';BK.ft=.3;BK.er=BK.fz-bk_ideal()}}
function bk_tiro(dt){const b=BK.b2,g={x:J.x,z:J.z,a:J.a,p:{a:J.a}};BK.ft+=dt;trafico(dt);gente(dt);pasoVida(dt);bk_juega(dt);bk_redes(dt);golpeT=0;J.v=0;gi_anima(dt);if(J.cae||ESC||!J.pie)return bk_sale();
 if(Math.abs(CTRL.y)>.8&&BK.fa==='lista')BK.sal+=dt;else BK.sal=0;if(BK.sal>.4)return bk_sale();
 if(BK.fa==='lista')b.position.set(...bk_pt(g,0,.34,1.02));
 else if(BK.fa==='carga'){const u=BK.ft/1.15;BK.fz=1-Math.abs(1-u%2);b.position.set(...bk_pt(g,.03,.34-.1*Math.min(1,u*3),1.02+.32*Math.min(1,u*3)))}
 else if(BK.fa==='salta'){if(BK.ft<.6)b.position.set(...bk_pt(g,.06,.3-.12*ss(BK.ft/.34),1.05+.95*ss(BK.ft/.34)+bk_ju(BK.ft)));else{const R=bk_aro(-1),de=bk_pt(g,.06,.24,2.12+bk_ju(.6)),e=BK.er,m=Math.abs(e),s=Math.sin(J.a),c=Math.cos(J.a),k=m<BK_V?0:m<BK_A?Math.sign(e)*.2:Math.sign(e)*(.27+(m-BK_A)*7);bk_lanza(b,de,[R[0]+s*k,R[1],R[2]+c*k],1.25);b.su=m>=BK_V&&m<BK_A?1:0;BK.fa='vuela';BK.ft=0;BK.di2=0}}
 else{bk_vuela(b,dt);if(!BK.di2&&(b.ya||b.bo)){BK.di2=1;const si=b.ya>0;BK.r5[BK.i]=si?1:0;bk_pinta();aviso(si?(b.su?'¡Entró rebotada!':'¡Limpiecita!'):BK.er<0?'Corta: dale más':'Larga: dale menos',si?'bien':'info');if(si)bip(880)}
  if(BK.di2&&BK.ft>1.9&&(b.bo||BK.ft>4)){BK.i++;if(BK.i>4)return bk_fin();bk_puesto()}}
 BKU.m.style.left=BK.fz*100+'%'}
function bk_fin(){const n=BK.r5.filter(Boolean).length,q=G.bq||(G.bq={r:0}),nu=n>q.r;q.r=Math.max(q.r,n);let t=`Metiste ${n} de 5`;if(n>=3&&!q.ya){q.ya=1;G.plata+=3000;t+='. Ganaste '+cop(3000)}else if(nu)t+=', tu mejor marca';else if(!q.ya)t+='. Con 3 hay premio';if(typeof feliz==='function')feliz(n>2?6:3,'basquet');guarda();aviso(t,n>2?'bien':'info');const g=BK.q.find(g=>g.p&&!(g.p.ko>0));BK.vo=0;bk_dec(g,n>3?'¡Eche, tú sí juegas!':n>1?'¡Bien ahí, vuelve otra vez!':'¡Eso es pura práctica!');bk_sale()}
function bk_sale(){if(!BK.on)return;BK.on=0;BKU.d.hidden=true;BK.b2.visible=false;cam.fov=BK.fov;cam.updateProjectionMatrix();if(yo._bky!==undefined)yo.cuerpo.position.y=yo._bky;J.v=0;SA.ok=0;ca=J.a}
{const f=gi_accion;gi_accion=()=>BK.on?(CTRL.pc?'':'Lanzar'):bk_puede()?'Lanzar':f();
 const u=usar;usar=function(){if(BK.on)return;if(jug&&!pausa&&!ESC&&!cercaM()&&cartonDe()<0&&bk_puede())return bk_empieza();u()};
 const s=salta;salta=function(){if(!BK.on)s()};const g=pega;pega=function(){if(!BK.on)g()};
 const p=paso;paso=function(dt){if(BK.on)return bk_tiro(dt);p(dt);if(ESC)return;const F=bk_F(),d=Math.hypot(J.x-F.x,J.z-F.z),ce=d<130;if(ce&&!BK.b)bk_crea();if(!BK.b)return;BK.tj.visible=ce;BK.red[1].visible=BK.red[-1].visible=d<90;if(d<82){bk_juega(Math.min(dt,.1));bk_redes(dt)}else BK.b.visible=false};
 const m=matrices;matrices=function(){if(BK.on){const t=BK.ft,fa=BK.fa,b=BK.b2.position;yo.quieto(reloj);if(fa==='salta'||fa==='vuela'){const k=fa==='salta'?t:.6+t;bk_pose(yo,k<1.3?'tira':0,k,bk_ju(k))}else{const k=fa==='carga'?Math.min(1,t*2.6):0;bk_pose(yo,0,0,0);yo.manos([-.12,1.02+.32*k,.3-.1*k],[.13,1+.3*k,.3-.1*k],1,-.06)}
   const R=bk_aro(-1),s=Math.sin(J.a),c=Math.cos(J.a),P=[J.x-s*3.7-c*1.15,BK.y+2.3,J.z-c*3.7+s*1.15];cam.position.set(...P);const v=fa==='vuela'?Math.min(1,t*3):0,q=BK.cx||(BK.cx=[R[0],BK.y+1.75,R[2]]),w=[R[0]+(b.x-R[0])*.35*v,BK.y+1.75+(Math.max(BK.y+1.4,b.y)-BK.y-1.75)*.5*v,R[2]+(b.z-R[2])*.35*v];for(let i=0;i<3;i++)q[i]+=(w[i]-q[i])*.18;cam.lookAt(...q);if(cam.fov!==52){cam.fov=52;cam.updateProjectionMatrix()}flecha.visible=haz.visible=false}m()}}
BKU.x.addEventListener('click',e=>{e.stopPropagation();bk_sale()});
$('esc').addEventListener('pointerdown',e=>{if(!BK.on||pausa||e.target.closest('#aj')||e.target===BKU.x)return;e.stopPropagation();e.preventDefault();if(!e.target.closest('#joy'))bk_aprieta()},true);
for(const k of['pointerup','pointercancel'])addEventListener(k,()=>bk_suelta(),true);
addEventListener('keydown',e=>{if(!BK.on||pausa)return;if(e.code==='Escape'){e.stopImmediatePropagation();e.preventDefault();bk_sale()}else if(/^(KeyE|Space|Enter)$/.test(e.code)){e.stopImmediatePropagation();e.preventDefault();if(!e.repeat)bk_aprieta()}},true);
addEventListener('keyup',e=>{if(BK.on&&/^(KeyE|Space|Enter)$/.test(e.code))bk_suelta()},true);addEventListener('blur',()=>bk_suelta());
window.basquet={BK,bk_empieza,bk_aprieta,bk_suelta,bk_sale,bk_w,bk_l};
