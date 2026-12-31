/* ---- Calle 18, acera nororiental frente al parque: Botica, Tigo, Cosechas, Innova Hogar, Pollon y Banco W ----
 marco propio: s = metros por la Calle 18 desde la esquina con Carrera 4, n = metros tierra adentro desde el eje (noreste) */
const lc_U=[.7812,.6243],lc_w=(s,n)=>[5+lc_U[0]*s+lc_U[1]*n,-64.7+lc_U[1]*s-lc_U[0]*n];
RESERVA.push([lc_w(5.95,5.15),lc_w(55.45,5.15),lc_w(55.45,27.3),lc_w(9.1,27.3)],[lc_w(68.2,5.4),lc_w(80.2,5.75),lc_w(80.2,24),lc_w(68.2,24)]);
const lc_NEG='#23262a',lc_GRI='#4d525d',lc_BLA='#efeee8',lc_CRE='#ded3b4',lc_BAR='#b9643f',lc_AMA='#d3a044';
/* cortina enrollable con cajon y guias */
function lc_cort(F,a,z,w,h,c='#c9c5b8'){pu_panel(F,c,a,h/2,z+.02,w,h,CORT,.6);F.p(UNO,'#8d8f8c',a,h+.1,z+.12,w+.1,.24,.24,0,0,LISO);for(const e of[-1,1])F.p(pu_MURO,'#8d8f8c',a+e*w/2,h/2,z+.05,.07,h,.1,0,0,LISO);F.p(UNO,'#6f716e',a,.06,z+.05,w,.1,.06,0,0,LISO);F.p(UNO,'#55585a',a,.75,z+.05,.3,.05,.05)}
/* vidriera: vidrio, perfiles y puerta con manijas */
function lc_vid(F,a,z,w,y0,y1,n=2,pu=true,k='#d9dcdc'){const h=y1-y0,y=(y0+y1)/2;pu_panel(F,'#64808a',a,y,z+.02,w,h,VIDR,.6);for(let i=0;i<=n;i++)F.p(pu_MURO,k,a-w/2+w*i/n,y,z+.05,.06,h,.09,0,0,LISO);for(const q of[y0+.04,y1-.04])F.p(UNO,k,a,q,z+.05,w,.08,.1,0,0,LISO);if(y1>2.6)F.p(UNO,k,a,2.25,z+.05,w,.05,.08,0,0,LISO);if(pu){const m=n>1?a-w/2+w*Math.round(n/2)/n:a+w/2-.1;for(const e of[-1,1])F.p(UNO,'#e8e8e4',m+e*.11,1.1,z+.12,.035,.6,.05,0,0,LISO)}}
/* afiche plano */
const lc_af=(F,c,a,y,z,w,h,c2)=>{F.p(pu_CARA,c,a,y,z+.035,w,h,1,0,0,LISO);if(c2){F.p(pu_CARA,c2,a,y+h*.28,z+.042,w*.8,h*.2,1,0,0,LISO);F.p(pu_CARA,c2,a,y-h*.22,z+.042,w*.6,h*.1,1,0,0,LISO)}};
/* ventana del segundo piso con reja salida */
function lc_reja(F,a,y,z,w,h,k='#25282b',marco='#cfc6ac'){pu_panel(F,'#1d2529',a,y,z+.015,w,h,VIDR,.4);pu_marco(F,a,y,z,w,h,.08,.06,marco,PANE);F.p(pu_CARA,'#a9a79c',a,y,z+.03,.05,h,1,0,0,LISO);
 const b=z+.24,n=Math.max(4,Math.round(w/(BAJO?.34:.17))),m=Math.max(2,Math.round(h/.4));for(let i=0;i<=n;i++)F.p(pu_CARA,k,a-w/2-.08+(w+.16)*i/n,y,b,.022,h+.2,1,0,0,LISO);for(let i=0;i<=m;i++)F.p(UNO,k,a,y-h/2-.1+(h+.2)*i/m,b,w+.18,.03,.03,0,0,LISO);for(const e of[-1,1])for(const g of[-1,1])F.p(UNO,k,a+e*(w/2+.08),y+g*(h/2+.1),z+.12,.03,.03,.24,0,0,LISO);
 F.p(UNO,'#c9c2b4',a,y-h/2-.16,z+.08,w+.3,.09,.18)}
function lc_aire(F,a,y,z){F.p(UNO,'#e4e4de',a,y,z+.2,.86,.6,.34,0,0,LISO);F.p(TUBO,'#7d8280',a-.12,y,z+.375,.48,.03,.48,0,Math.PI/2);F.p(TUBO,'#3a3d40',a-.12,y,z+.385,.16,.03,.16,0,Math.PI/2);for(const e of[-1,1])F.p(UNO,'#55585a',a+e*.3,y-.33,z+.18,.04,.04,.4);F.p(pu_PALO,'#d8d5c8',a+.36,y-1.1,z+.04,.035,1.7,.035)}
/* silla plastica; mira hacia +z girada rr */
function lc_silla(F,a,b,rr,c,y=0,pila=0){const s=Math.sin(rr),k=Math.cos(rr),p=(g,u,v,w,x,q,d,t=0)=>F.p(g,c,a+u*k+w*s,y+v,b-u*s+w*k,x,q,d,rr,t,LISO);if(!pila)for(const e of[-1,1])for(const f of[-1,1])p(pu_MURO,e*.18,.21,f*.18,.035,.42,.035);p(UNO,0,.44,0,.43,.04,.42);p(UNO,0,.68,-.21,.41,.4,.035,-.12);if(pila||!BAJO)for(const e of[-1,1])p(UNO,e*.215,.62,-.02,.035,.035,.38)}
function lc_mesa(F,a,b,rr,c1,c2){F.p(UNO,'#f2f1ec',a,.74,b,.78,.045,.78,rr,0,LISO);F.p(pu_PALO,'#3a3d40',a,.37,b,.07,.72,.07);F.p(UNO,'#3a3d40',a,.03,b,.5,.04,.08,rr);F.p(UNO,'#3a3d40',a,.03,b,.08,.04,.5,rr);let i=0;for(const g of[0,Math.PI]){const x=a-Math.sin(rr+g)*.62,z=b-Math.cos(rr+g)*.62;lc_silla(F,x,z,rr+g,i++?c2:c1)}for(const e of[-.2,.15])F.p(TUBO,e<0?'#d8342b':'#ffc928',a+e,.85,b+.1,.06,.17,.06);F.ch(a,b,.8,.8)}
/* arbol podado en cubo: caja oscura por dentro y hojas por fuera */
function lc_cubo(F,a,b,w,h,d,y){const V=[['#3f6330','#4d7538','#5b8541','#375729'],['#46692f','#557c38','#648d43','#3b5c2b']][r2()*2|0],lean=(r2()-.5)*.2;
 F.p(TRONCO,'#6d5a48',a+lean*.4,y*.27,b,.24,y*.56,.24,0,0,CORTEZA);for(let i=0;i<4;i++){const g=i*1.6+.5,q=y*.5;F.p(pu_PALO,'#6d5a48',a+lean*.5+Math.sin(g)*.38,y*.8,b+Math.cos(g)*.38,.11,y*.68,.11,g,.5,CORTEZA)}
 F.p(UNO,'#22351b',a,y+h/2,b,w*.6,h*.6,d*.58,0,0,LISO);const e=BAJO?.95:.6,q0=F.w(a,b),cy=F.y0+y+h/2,s=Math.sin(F.r),k=Math.cos(F.r);
 const car=(u,v,t,nx,ny,nz)=>{const j=()=>(r2()-.5)*.8,g=r2()*6.28,R=(BAJO?1.05:.72)*(.66+r2()*.2);let X=nx+j(),Y=ny+j()*.8,Z=nz+j(),l=Math.hypot(X,Y,Z);X/=l;Y/=l;Z/=l;let ax=Math.abs(Y)>.9?1:0,ux=ax?0:Z,uy=ax?Z:0,uz=ax?-Y:-X;l=Math.hypot(ux,uy,uz)||1;ux/=l;uy/=l;uz/=l;const vx=Y*uz-Z*uy,vy=Z*ux-X*uz,vz=X*uy-Y*ux,co=Math.cos(g)*R,si=Math.sin(g)*R,G=(x,z)=>[x*k+z*s,-x*s+z*k],P=G(u,t),U=G(ux*co+vx*si,uz*co+vz*si),W=G(vx*co-ux*si,vz*co-uz*si),N=G(nx*.8+u/w,nz*.8+t/d);
  carta(HOJ.hoja,ny<-.5?V[3]:pic2(ny>.5?[V[2],V[1]]:[V[0],V[1],V[1],V[2]]),q0[0]+P[0],cy+v,q0[1]+P[1],U[0],uy*co+vy*si,U[1],W[0],vy*co-uy*si,W[1],N[0],ny+.45+v/h*.5,N[1],.88)};
 const re=(A,B,f)=>{const n=Math.max(2,Math.round(A/e)),m=Math.max(2,Math.round(B/e));for(let i=0;i<n;i++)for(let j=0;j<m;j++)f(((i+.5)/n-.5)*A,((j+.5)/m-.5)*B)};const W=w*.84,H=h*.8,D=d*.84;
 re(W,H,(u,v)=>{car(u,v,D/2,0,0,1);car(u,v,-D/2,0,0,-1)});re(D,H,(u,v)=>{car(W/2,v,u,1,0,0);car(-W/2,v,u,-1,0,0)});re(W,D,(u,v)=>{car(u,H/2,v,0,1,0);if(r2()<.6)car(u,-H/2,v,0,-1,0)});
 F.p(pu_TAPA,'#8d877a',a,.02,b,.8,.05,.8,0,0,CONC);F.p(UNO,'#6a5238',a,.05,b,.6,.02,.6,0,0,TIER);F.ch(a,b,.3,.3);su_copas.push([q0[0],q0[1],w*.55,y+h*.7]);SOMBRAS.push([q0[0],q0[1],w*.6])}
/* piso plano propio con borde: s0..s1, n0..n1 (marco F) */
function lc_piso(F,c,s0,s1,n0,n1,y,t){F.q(c,[s0,y,-n0],[s1,y,-n0],[s1,y,-n1],[s0,y,-n1],t);const k='#a8a194';F.q(k,[s0,-.35,-n0],[s1,-.35,-n0],[s1,y,-n0],[s0,y,-n0],CONC);F.q(k,[s1,-.35,-n0],[s1,-.35,-n1],[s1,y,-n1],[s1,y,-n0],CONC);F.q(k,[s0,-.35,-n1],[s0,-.35,-n0],[s0,y,-n0],[s0,y,-n1],CONC)}
/* esquina redondeada del anden: C = cruce de los dos bordes de calzada, a y b = direcciones [s,n] que se alejan, la/lb largos, w ancho */
function lc_esq(F,C,a,b,la,lb,c,t,w=1.72,R=2){const y=.03,E=[],D=[],P=(u,v)=>[C[0]+a[0]*u+b[0]*v,C[1]+a[1]*u+b[1]*v];E.push(P(la,-.03));D.push(P(la,w));for(let i=0;i<=6;i++){const g=i/6*Math.PI/2;E.push(P(R-(R+.03)*Math.sin(g),R-(R+.03)*Math.cos(g)));D.push(P(w,w))}E.push(P(-.03,lb));D.push(P(w,lb));
 const q=p=>[p[0],y,-p[1]],k=p=>[p[0],-.4,-p[1]],m=(p,o)=>{const l=Math.hypot(o[0]-p[0],o[1]-p[1])||1;return[p[0]+(o[0]-p[0])*.2/l,p[1]+(o[1]-p[1])*.2/l]},g=a[0]*b[1]-a[1]*b[0]>0,Q=(c,A,B,G,H,t)=>g?F.q(c,A,B,G,H,t):F.q(c,B,A,H,G,t);
 {const p=(u,v)=>{const z=P(u,v);return[z[0],-.128,-z[1]]};Q('#97938c',p(-.3,-.3),p(3,-.3),p(3,3),p(-.3,3),ASFA)}
 for(let i=0;i<E.length-1;i++){const e=E[i],f=E[i+1],e1=m(e,D[i]),f1=m(f,D[i+1]);Q('#c4beb0',q(f),q(e),q(e1),q(f1),CONC);Q(c,q(f1),q(e1),q(D[i]),q(D[i+1]),t);Q('#a8a194',k(f),k(e),q(e),q(f),CONC)}}
/* caneca */
const lc_caneca=(F,a,b,c,h=.62)=>{F.p(TUBO,c,a,h/2,b,.42,h,.42);F.p(TUBO,c,a,h,b,.47,.05,.47);F.p(TUBO,'#1b1d1f',a,h+.03,b,.38,.01,.38)};

/* ---- edificio de dos pisos: Botica, Tigo, escalera, Cosechas, cortinas ---- */
function lc_botica(F){const z=-6.1,at=17,S0=n=>(5.4+.138*n)/.9905,s0=S0(6.1),s1=S0(at),H=6.7,C=lc_CRE,R='#d02a22',A='#f2b61e',q4=Math.atan2(-.6876,-.7262);
 const K=pu_F(5,-64.7,q4,F.y0),m=n=>(n-6.1)/.9905+6.1*.9905+s0*.138,m0=m(6.1),m1=m(at),zk=-5.4;/* fachada sobre la Carrera 4: x = -m, z = -distancia al eje */
 ALE=F.y0+H;
 F.q(C,[s0,2.8,z],[39,2.8,z],[39,H,z],[s0,H,z],PANE);F.q(lc_BLA,[s0,-.3,z],[21.5,-.3,z],[21.5,2.8,z],[s0,2.8,z],PANE);F.q('#dfddd6',[21.5,-.3,z],[39,-.3,z],[39,2.8,z],[21.5,2.8,z],PANE);
 K.q(C,[-m1,2.8,zk],[-m0,2.8,zk],[-m0,H,zk],[-m1,H,zk],PANE);K.q(lc_BLA,[-m1,-.3,zk],[-m0,-.3,zk],[-m0,2.8,zk],[-m1,2.8,zk],PANE);
 F.q('#8f8a7e',[39,-.3,z],[39,-.3,-at],[39,H,-at],[39,H,z],PANE);F.q('#c9bd9c',[39,-.3,-at],[s1,-.3,-at],[s1,H,-at],[39,H,-at],PANE);ALE=null;
 F.q('#a59a88',[s0,H-.45,z],[39,H-.45,z],[39,H-.45,-at],[s1,H-.45,-at],CONC);
 /* antepecho por dentro, cornisa y tubo */
 F.q(C,[39,H-.45,z-.14],[s0,H-.45,z-.14],[s0,H,z-.14],[39,H,z-.14],PANE);F.p(UNO,'#bfb596',(s0+39)/2,H+.03,z-.04,39-s0+.1,.1,.34);F.p(UNO,'#cabf9e',(s0+39)/2,H-.62,z+.05,39-s0,.14,.16);F.p(UNO,'#b4aa8d',39-.08,H+.03,-(6.1+at)/2,.24,.1,at-6.1);F.p(UNO,'#b4aa8d',(s1+39)/2,H+.03,-at+.08,39-s1,.1,.24);
 K.p(UNO,'#bfb596',-(m0+m1)/2,H+.03,zk-.04,m1-m0+.1,.1,.34);K.p(UNO,'#cabf9e',-(m0+m1)/2,H-.62,zk+.05,m1-m0,.14,.16);
 for(const x of[14.4,21.5,30.2])F.p(pu_PALO,'#b9b4a4',x,4.9,z+.06,.09,3.4,.09);
 for(let i=0;i<(BAJO?0:16);i++){const x=8+r2()*30.4,h=.5+r2()*1.3;F.p(pu_CARA,pic2(['#a59c82','#8e8770','#b5aa8a']),x,H-.7-h/2,z+.012,.12+r2()*.5,h,1,0,0,PANE)}
 F.p(UNO,'#cfc5a6',(21.5+39)/2,3.42,z+.06,17.5,.16,.16);
 /* ---- La Botica: frente a la 18 y a la Carrera 4 ---- */
 const fr=(G,x0,x1,zz,pu,ven)=>{const L=x1-x0,c=(x0+x1)/2,hu=[...pu].sort((a,b)=>a[0]-b[0]);let x=x0;const ban=(a,b)=>{if(b-a<.05)return;const w=b-a,q=(a+b)/2;G.p(pu_TAPA,R,q,.35,zz+.03,w,.75,.08,0,0,PANE);G.p(UNO,A,q,.80,zz+.03,w,.13,.07,0,0,PANE);G.p(UNO,R,q,.98,zz+.03,w,.2,.07,0,0,PANE);G.p(UNO,A,q,1.12,zz+.03,w,.05,.07,0,0,PANE)};
  for(const[a,w]of hu){ban(x,a-w/2-.08);x=a+w/2+.08;lc_vid(G,a,zz,w,0,2.45,2);lc_af(G,'#d8342b',a-w*.24,1.45,zz,.42,.6,'#ffd84a');lc_af(G,'#f3efe2',a+w*.27,1.6,zz,.34,.46,'#d8342b');G.p(UNO,'#8d8f8c',a,2.56,zz+.1,w+.16,.2,.2,0,0,LISO);G.p(UNO,'#b9b2a4',a,.02,zz+.16,w+.2,.08,.3)}ban(x,x1);
  G.p(UNO,R,c,3.25,zz+.12,L,.82,.2,0,0,LISO);G.p(UNO,A,c,2.83,zz+.13,L,.06,.22,0,0,LISO);
  /* marquesina curva metalica: arcos y dos tubos */
  const n=Math.round(L/1.05),pt=[[.12,2.98],[.5,2.93],[.82,2.78],[1.02,2.55]];for(let i=0;i<=n;i++){const a=x0+.1+(L-.2)*i/n;for(let j=0;j<3;j++){const[b0,y0]=pt[j],[b1,y1]=pt[j+1];G.p(UNO,'#dcdcd6',a,(y0+y1)/2,zz+(b0+b1)/2,.045,.045,Math.hypot(b1-b0,y1-y0)+.03,0,Math.atan2(y0-y1,b1-b0),LISO)}}
  G.p(UNO,'#e6e6e0',c,2.55,zz+1.02,L,.06,.06,0,0,LISO);G.p(UNO,'#e6e6e0',c,2.93,zz+.5,L,.04,.04,0,0,LISO);
  for(const[a,y,w,h]of ven)lc_reja(G,a,y,zz,w,h)};
 fr(F,s0,21.5,z,[[8.6,2.1],[13.4,2.5],[18,2.4]],[[8.5,4.85,3.1,1.5],[12.6,5.35,2.1,.6],[16.6,4.85,2.3,1.15],[20.2,4.75,1.9,1.6]]);
 fr(K,-m1,-m0,zk,[[-m0-2.2,2],[-m0-6.6,2.5]],[[-m0-2.4,4.85,2.6,1.5],[-m0-7,4.85,2.4,1.2]]);
 F.l('Droguería La Botica',6.6,.66,R,'#ffffff',14.6,3.26,z+.235);K.l('Droguería La Botica',6.2,.66,R,'#ffffff',-m0-4.4,3.26,zk+.235);
 F.l('Cuida tu salud',2.4,.34,R,'#ffe27a',8.9,3.2,z+.236);
 /* antena de plato en la pared, tanques azules */
 F.p(pu_PALO,'#8d8f8c',10.9,4.25,z+.25,.05,.5,.05,0,Math.PI/2);F.p(TUBO,'#d5d7d4',10.9,4.45,z+.55,.95,.05,.95,0,1.15);F.p(pu_PALO,'#8d8f8c',10.9,4.5,z+.8,.03,.5,.03,0,1.2);
 for(const[a,b]of[[18.6,-9],[20.3,-9.3]]){F.p(TUBO,'#2f6fb5',a,H+.45,b,1.35,1.35,1.35);F.p(CONO,'#2f6fb5',a,H+1.25,b,1.4,.3,1.4);for(const y of[.15,.75])F.p(TUBO,'#265c98',a,H+y,b,1.41,.07,1.41);F.p(UNO,'#8b8478',a,H-.32,b,1.5,.25,1.5,0,0,CONC)}
 pu_tanque_(F,33.5,H-.4,-11);
 /* ---- Tigo ---- */
 F.p(UNO,'#1b2f7c',25.75,3,z+.16,8.4,.82,.3,0,0,LISO);F.l('Tigo',3,.72,'#1b2f7c','#ffffff',26,3,z+.32);F.p(UNO,'#f4f4f0',25.75,2.5,z+.05,8.4,.18,.12,0,0,LISO);
 lc_vid(F,23.7,z,2.9,.35,2.4,2,false,'#f4f4f0');F.p(UNO,'#e9e9e4',23.7,.17,z+.06,3,.34,.14,0,0,LISO);F.p(UNO,'#38b4e8',24,1.45,z+.09,1.05,1.75,.06,0,0,LISO);F.l('20% DTO',.95,.3,'#38b4e8','#1b2f7c',24,1.9,z+.125);F.p(pu_CARA,'#e9f6fb',24,1.2,z+.125,.6,.16,1,0,0,LISO);F.p(pu_CARA,'#1b2f7c',24,.88,z+.125,.8,.08,1,0,0,LISO);
 lc_vid(F,26.35,z,1.9,0,2.4,2,true,'#f4f4f0');for(const[y,h]of[[.85,1.5],[2.02,.6]])for(const x of[27.98,29.18]){pu_panel(F,'#f1f1ec',x,y,z+.03,1.08,h,LISO,.9);pu_marco(F,x,y,z,1.04,h-.04,.06,.07,'#fbfbf7',LISO);if(!BAJO)for(let i=0;i<h/.1-1;i++)F.p(pu_CARA,'#c4c5c2',x,y-h/2+.1+i*.1,z+.045,.92,.03,1,0,0,LISO)}
 lc_reja(F,24.6,4.85,z,2.6,1.15);lc_reja(F,28.7,4.85,z,2,1.15);lc_aire(F,22.3,4.3,z);
 /* ---- escalera al segundo piso ---- */
 {const a=30.75,w=1.15;pu_panel(F,'#2a2420',a,1.2,z+.015,w,2.4,LISO,.4);for(let i=0;i<8;i++)F.p(UNO,i%2?'#8b7f70':'#978a7a',a,.1+i*.19,z+.24-i*.028,w-.06,.19,.06,0,0,CONC);pu_marco(F,a,1.2,z,w,2.4,.12,.32,'#cfcabc',PANE,false);F.p(UNO,'#5a4636',a+.45,1.5,z+.2,.05,.05,.3,0,.6)}
 /* ---- Cosechas ---- */
 {const M='#c2275f',N='#ee7a23';F.p(UNO,M,33.7,2.62,z+.12,4,.46,.22,0,0,LISO);F.l('Cosechas',2.4,.4,M,'#ffffff',33.5,2.63,z+.24);
  F.p(UNO,N,31.95,1.2,z+.06,.62,2.4,.12,0,0,LISO);F.p(UNO,'#e24d6e',34.75,1.2,z+.06,.62,2.4,.12,0,0,LISO);F.p(UNO,N,35.45,1.2,z+.06,.5,2.4,.12,0,0,LISO);for(const[x,c]of[[31.95,'#ffe08a'],[34.75,'#fbd6df']])for(const y of[.6,1.2,1.8])F.p(TUBO,c,x,y,z+.125,.3,.02,.3,0,Math.PI/2);
  lc_vid(F,33.35,z,2,0,2.36,2,true,'#6b2b3a');lc_af(F,'#f3c43a',32.9,1.6,z,.36,.5,'#c2275f');lc_af(F,'#ffffff',33.8,1.5,z,.4,.55,'#1f8a5b');
  /* mesa y sillas blancas, matera, pendon */
  lc_silla(F,34.3,-5.35,2.6,'#f4f4ef');lc_silla(F,33.2,-5.4,.6,'#f4f4ef');F.ch(34.3,-5.4,.45,.45);
  F.p(UNO,'#b5603c',36,.17,-5.45,.75,.34,.36,0,0,LADR);for(let i=0;i<(BAJO?4:9);i++)F.pa(35.75+r2()*.5,.3,-5.45+r2()*.1,.55+r2()*.4,'#5f8a3f');F.ch(36,-5.45,.75,.36);
  F.p(UNO,'#2c6b3a',37.3,1,-4.95,.72,1.7,.05,-.5,0,LISO);const q=F.w(37.3,-4.95);cartel('Jugos',.62,.3,'#2c6b3a','#ffffff',q[0]+Math.sin(F.r-.5)*.032,F.y0+1.6,q[1]+Math.cos(F.r-.5)*.032,F.r-.5);F.p(UNO,'#f0a63a',37.31,.95,-4.93,.3,.6,.05,-.5,0,LISO);F.p(UNO,'#23262a',37.3,.08,-4.95,.75,.06,.4,-.5);F.ch(37.3,-4.95,.6,.3)}
 /* ---- local con cortinas ---- */
 F.p(UNO,'#e8b71f',37.35,2.72,z+.1,3.1,.26,.2,0,0,LISO);for(const x of[35.88,37.4,38.86])F.p(pu_TAPA,'#2b2d30',x,1.3,z+.1,.26,2.62,.22,0,0,PANE);lc_cort(F,36.63,z,1.18,2.36,'#dcd8cb');lc_cort(F,38.13,z,1.14,2.36,'#d3cfc2');
 /* alero de lamina sobre Cosechas y cortinas, con parales */
 F.q('#7d8788',[30.9,2.98,z+1.75],[39.1,2.98,z+1.75],[39.1,3.4,z],[30.9,3.4,z],ZINC);F.q('#4a4038',[39.1,2.95,z+1.75],[30.9,2.95,z+1.75],[30.9,3.37,z],[39.1,3.37,z],LISO);F.p(UNO,'#2b2d30',35,2.96,z+1.75,8.2,.08,.05,0,0,LISO);for(const[x,c]of[[31.3,'#7a5638'],[34.9,'#2b2d30'],[38.9,'#2b2d30']]){F.p(pu_PALO,c,x,1.5,z+1.6,.1,2.95,.1);F.ch(x,z+1.6,.14,.14)}
 lc_reja(F,32.6,4.8,z,2,1.2);lc_reja(F,37.2,4.7,z,2.6,1.35);lc_aire(F,35,4.1,z);
 /* cable flojo pegado a la fachada */
 for(let i=0;i<22;i++){const a=22+i*.77,y=t=>3.78-.14*Math.sin(t*2.3)-.05*Math.sin(t*5);F.q('#1d1f21',[a,y(a),z+.05],[a+.77,y(a+.77),z+.05],[a+.77,y(a+.77)+.03,z+.05],[a,y(a)+.03,z+.05],LISO)}
 /* andenes propios */
 lc_piso(F,'#b4614a',s0-.35,21.5,5.18,6.12,.012,TABL);lc_piso(F,'#c3c5c3',21.5,30,5.18,6.12,.012,CONC);lc_piso(F,'#d9cdb4',30,39,5.18,6.12,.03,TABL);
 F.q('#b4614a',[s0-1,.011,-3.55],[21.5,.011,-3.55],[21.5,.011,-5.2],[s0-1,.011,-5.2],TABL);
 F.ch((s1+39)/2,-(6.1+at)/2,39-s1,at-6.1);F.ch((s0+s1)/2+.35,-9,.9,5.8);
 const o=F.w((s0+39)/2+.5,-(6.1+at)/2);pu_ocupa(o[0],o[1],F.r,38.6-s0,at-6.1,'botica').h=H}

/* ---- Innova Hogar: patio y local al fondo ---- */
function lc_innova(F,G){const z=-15,g=lc_GRI,H=5.3,X0=39,X1=47.4,c=(X0+X1)/2,w=X1-X0;
 lc_piso(F,'#b5b0a4',X0,X1,5.18,15,.01,CONC);if(!BAJO)for(const n of[7.6,10,12.4])F.p(UNO,'#8f8a7e',c,.012,-n,w,.012,.03,0,0,LISO);
 ALE=F.y0+H;F.q(g,[X0,-.3,z],[X1,-.3,z],[X1,H,z],[X0,H,z],PANE);
 F.q(g,[X0,-.3,-27],[X0,-.3,z],[X0,H,z],[X0,H,-27],PANE);F.q(g,[55.3,-.3,-27],[X0,-.3,-27],[X0,H,-27],[55.3,H,-27],PANE);F.q('#4a5570',[55.3,-.3,-19],[55.3,-.3,-27],[55.3,H,-27],[55.3,H,-19],PANE);F.q(g,[X1,-.3,-19],[55.3,-.3,-19],[55.3,H,-19],[X1,H,-19],PANE);F.q(g,[X1,2,z],[X1,2,-19],[X1,H,-19],[X1,H,z],PANE);ALE=null;
 F.q('#8d9698',[X0,H-.35,z-.1],[X1,H-.35,z-.1],[X1,H-.1,-27],[X0,H-.1,-27],ZINC);F.q('#8d9698',[X1,H-.3,-19.1],[55.2,H-.3,-19.1],[55.2,H-.1,-27],[X1,H-.1,-27],ZINC);
 F.p(UNO,'#5f6675',c,H+.02,z,w+.1,.1,.3);F.p(UNO,'#5f6675',55.3,H+.02,-23,.3,.1,8.1);F.p(UNO,'#5f6675',(X1+55.3)/2,H+.02,-19,8,.1,.24);
 /* letrero */
 F.p(UNO,'#38322f',c+.1,4.3,z+.14,w-.6,1.45,.26,0,0,LISO);F.l('INNOVA HOGAR',5.6,.86,'#38322f','#f4f2ea',c-.1,4.5,z+.28);F.p(UNO,'#efeee8',c-.1,3.83,z+.28,3.3,.32,.02,0,0,LISO);F.l('UN NUEVO AMBIENTE',3.2,.28,'#efeee8','#2a2624',c-.1,3.83,z+.295);
 /* vitrinas con reja blanca, puerta abierta, columna de ladrillo */
 for(const[a,v]of[[40.9,2.5],[46.1,1.9]]){pu_panel(F,'#d8ccb8',a,1.65,z+.02,v,2.7,ESTA,.45);const n=Math.round(v/.42);for(let i=0;i<=n;i++)F.p(UNO,'#f2f2ee',a-v/2+v*i/n,1.65,z+.08,.045,2.7,.05,0,0,LISO);for(const y of[.32,.95,1.6,2.25,2.98])F.p(UNO,'#f2f2ee',a,y,z+.08,v+.04,.045,.05,0,0,LISO)}
 pu_panel(F,'#1f1c1a',43.55,1.4,z+.018,2.4,2.8,LISO,.6);pu_panel(F,'#d8ccb8',43.1,1.35,z+.025,1.2,2.2,ESTA,.4);F.p(UNO,'#c9c2b0',44.2,2.55,z+.05,.9,.05,.05,0,0,LISO);pu_marco(F,43.55,1.4,z,2.4,2.8,.1,.12,'#2b2d30',LISO,false);F.p(pu_TAPA,'#a9573c',44.95,1.5,z+.1,.34,3,.26,0,0,LADR);for(const x of[42.32,44.75])F.p(UNO,'#1f1f21',x,1.9,z+.2,.22,2.1,.04,0,0,LISO);for(const x of[42.32,44.75])for(let i=0;i<9;i++)F.p(pu_CARA,'#f0c33a',x,1.05+i*.21,z+.225,.11,.1,1,0,0,LISO);
 /* polisombra negra templada con sus parales */
 const P=(a,t)=>[a,3.45-t*.55-.16*Math.sin(t*3.14)-.07*Math.sin(a*2.1)*Math.sin(t*3.14),z+.3+t*3.9],n=6;for(let i=0;i<n;i++)for(let j=0;j<3;j++){const a=X0+.1+(w-.2)*i/n,b=X0+.1+(w-.2)*(i+1)/n,t=j/3,u=(j+1)/3;F.q('#2a2b2e',P(a,u),P(b,u),P(b,t),P(a,t),LISO);F.q('#1c1d20',P(b,u),P(a,u),P(a,t),P(b,t),LISO)}F.p(UNO,'#2a2b2e',c,2.86,z+4.2,w,.1,.04,0,0,LISO);for(const x of[X0+.2,X1-.2]){F.p(pu_PALO,'#6d7075',x,1.45,z+4.2,.08,2.9,.08);F.ch(x,z+4.2,.12,.12)}
 /* pared de la derecha: gris, ladrillo y franja azul, con aviso */
 F.q(g,[X1-.02,-.3,-15],[X1-.02,-.3,-11],[X1-.02,3.3,-11],[X1-.02,3.3,-15],PANE);F.q('#a9573c',[X1-.02,3.3,-15],[X1-.02,3.3,-11],[X1-.02,4,-11],[X1-.02,4,-15],LADR);F.q('#3a649c',[X1-.02,4,-15],[X1-.02,4,-11],[X1-.02,5.1,-11],[X1-.02,5.1,-15],PANE);
 {const r=F.r-Math.PI/2,a=(t,an,al,f,k,y,b,d=.05)=>{const q=F.w(X1-d,b);cartel(t,an,al,f,k,q[0],F.y0+y,q[1],r)};a('INNOVA HOGAR',2.7,.46,'#4d525d','#f0c33a',2.05,-13);a('UN NUEVO AMBIENTE',1.7,.18,'#f0c33a','#2a2624',1.7,-13,.055);
  F.p(UNO,'#38322f',X1-.75,4.35,z+.75,1.9,1.35,.1,-.75,0,LISO);const q=F.w(X1-.75-.68*.07,z+.75+.73*.07);cartel('BIENVENIDOS',1.75,.42,'#38322f','#f0c33a',q[0],F.y0+4.15,q[1],F.r-.75);cartel('INNOVA HOGAR',1.6,.3,'#38322f','#f4f2ea',q[0],F.y0+4.65,q[1],F.r-.75)}
 F.p(pu_MURO,'#a9adad',X1-1.5,4.7,z-.3,.4,3.6,.4,0,0,LISO);F.p(UNO,'#a9adad',X1-1.5,6.5,z-.15,.45,.35,.7,0,0,LISO);lc_aire(F,45.9,3.15,z+.02);
 /* mercancia: sillas apiladas, canecas, canastas, materas, cono */
 for(let i=0;i<5;i++)for(let k=0;k<(BAJO?2:5);k++)lc_silla(F,41+i*.62,-12.9-k*.02,.1,'#f3f3ee',k*.1,k?1:0);F.ch(42.25,-12.9,3,.5);
 for(let i=0;i<6;i++)lc_caneca(F,41+i*.52,-12.1,i%3?'#5d6266':'#6d7276');F.ch(42.3,-12.1,3,.42);
 for(let i=0;i<3;i++)lc_silla(F,44.4+i*.1,-13.6+i*.05,-.3,'#c9302a',i*.1,i?1:0);F.ch(44.4,-13.6,.5,.5);lc_caneca(F,43.7,-13.9,'#2b5fb0',.5);
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){const c=(i+j)%3?'#d8327a':'#2b2d30';F.p(UNO,c,45+(i%4)*.5,.2+j*.36,-13.4+(i>>2)*.5,.44,.32,.42,0,0,LISO);F.p(UNO,'#1d1f21',45+(i%4)*.5,.2+j*.36,-13.18+(i>>2)*.5,.3,.12,.02,0,0,LISO)}F.ch(45.75,-13.15,2,.95);
 {const M=['#c06a42','#b55f3a','#cb764c'];for(let i=0;i<9;i++)for(let j=0;j<4;j++){if(BAJO&&(i+j)%2)continue;const a=44.3+i*.33,b=-10.6+j*.36,k=1+((i*3+j)%3);for(let q=0;q<k;q++)F.p(pu_PALO,M[(i+j+q)%3],a+r2()*.03,.09+q*.1,b,.3,.16,.3);F.p(TUBO,M[j%3],a,.07+k*.1,b,.34,.05,.34)}F.ch(45.6,-10.05,3,1.4)}
 F.p(TUBO,lc_BAR,46.6,.2,-8.7,.4,.4,.4);F.p(TUBO,lc_BAR,46.6,.42,-8.7,.52,.08,.52);F.p(TUBO,'#4a3626',46.6,.465,-8.7,.42,.01,.42);F.ch(46.6,-8.7,.5,.5);
 for(const[a,b]of[[44.6,-6.2],[46.4,-5.9]]){F.p(UNO,'#d9512c',a,.03,b,.36,.05,.36,.3,0,LISO);F.p(CONO,'#e8602f',a,.36,b,.3,.66,.3);F.p(TUBO,'#f3efe6',a,.36,b,.17,.08,.17);F.ch(a,b,.25,.25)}
 F.p(UNO,'#6d7276',39.4,.85,-12.6,.5,.05,1.4);for(const y of[.3,.85,1.4])for(const e of[0,1])F.p(UNO,'#2b2d30',39.25+e*.4,y,-12.6,.03,.04,1.4,0,0,LISO);for(let i=0;i<8;i++)F.p(pu_MURO,'#2b2d30',39.65,.75,-13.25+i*.19,.025,1.5,.025,0,0,LISO);F.ch(39.45,-12.6,.5,1.4);
 /* costado sobre la Carrera 5: cortina, puerta y canecas azules */
 G.p(UNO,'#38322f',23,3.75,55.4,6.2,.9,.2,0,0,LISO);G.l('INNOVA HOGAR',5.2,.72,'#38322f','#f4f2ea',23,3.75,55.515);lc_cort(G,21.3,55.3,2.8,2.7,'#8f979a');lc_vid(G,24.7,55.3,2.6,0,2.7,2);for(const x of[19.6,22.9])lc_caneca(G,x,55.62,'#2b5fb0',.75);
 F.ch(c,-21,w,12);F.ch((X1+55.3)/2,-23,55.3-X1,8);let o=F.w(c,-21);pu_ocupa(o[0],o[1],F.r,w,12,'innova').h=H;o=F.w((X1+55.3)/2,-23);pu_ocupa(o[0],o[1],F.r,55.3-X1,8,'innova').h=H}

/* ---- Asadero Pollon: esquina abierta. F mira a la 18, G mira a la Carrera 5 (x = n, z = s) ---- */
function lc_pollon(F,G){const X0=47.4,X1=53.9,n0=6.1,n1=19,V='#1d6b34',B='#f1efe8',T='#8a5a42',y1=3.75;
 lc_piso(F,'#c9b79c',X0,55.42,5.18,n1,.012,TABL);
 /* anden de tableta cafe: cuadros de tres tonos */
 {const K=['#8a5a42','#6d4636','#a87a5c','#7b5040'],q=BAJO?1.2:.6;for(let n=n0;n<n1-.05;n+=q)for(let s=X1;s<56.95;s+=q){const e=Math.min(q,56.98-s),h=Math.min(q,n1-n);F.q(K[(r2()*4)|0],[s,.024,-n],[s+e,.024,-n],[s+e,.024,-n-h],[s,.024,-n-h],TABL)}for(let s=X0;s<55.3;s+=q)F.q(K[(r2()*4)|0],[s,.024,-5.2],[s+q,.024,-5.2],[s+q,.024,-n0],[s,.024,-n0],TABL)}
 const col=(a,n,w,d,h=y1)=>{F.p(pu_MURO,B,a,h/2-.1,-n,w,h+.2,d,0,0,PANE);F.ch(a,-n,w,d)};
 col(X1-.5,n0+.5,1,1);col(X0+.2,n0+.2,.4,.4);col(X1-.2,12.7,.4,.5);col(X1-.2,16.5,.4,.5);
 /* cocina al fondo y tapia trasera */
 AOV=.75;F.q(B,[50,0,-10.9],[50,0,-n1],[50,y1,-n1],[50,y1,-10.9],PANE);F.q(B,[X0,0,-10.9],[50,0,-10.9],[50,y1,-10.9],[X0,y1,-10.9],PANE);F.q(B,[50,0,-n1+.02],[X1,0,-n1+.02],[X1,y1,-n1+.02],[50,y1,-n1+.02],PANE);AOV=1;
 F.q(B,[X1,-.3,-16.7],[X1,-.3,-n1],[X1,y1,-n1],[X1,y1,-16.7],PANE);lc_vid(G,17.85,X1,1.9,.9,2.7,2,false);
 F.ch(48.7,-14.95,2.6,8.1);F.ch(X1-.1,-17.85,.2,2.3);
 /* losa, cielo raso y dinteles con vidrio */
 AOV=.6;F.q('#d9d5c8',[X0,y1,-n1],[X1,y1,-n1],[X1,y1,-n0],[X0,y1,-n0],LISO);AOV=1;
 F.p(pu_TAPA,B,(X0+X1)/2,y1+.45,-(n0+n1)/2,X1-X0,.9,n1-n0,0,0,PANE);
 for(const[a,b]of[[7.2,12.4],[12.95,16.2]]){G.p(UNO,'#c9ccc9',(a+b)/2,2.78,X1-.1,b-a,.08,.12,0,0,LISO);G.p(pu_CARA,'#6f8791',(a+b)/2,3.25,X1-.1,b-a,.86,1,0,0,VIDR);for(let i=0;i<4;i++)G.p(UNO,'#c9ccc9',a+(b-a)*i/3,3.25,X1-.08,.05,.9,.06,0,0,LISO)}
 F.p(UNO,'#c9ccc9',50.4,2.78,-n0-.1,5.4,.08,.12,0,0,LISO);F.p(pu_CARA,'#6f8791',50.4,3.25,-n0-.1,5.4,.86,1,0,0,VIDR);for(let i=0;i<5;i++)F.p(UNO,'#c9ccc9',47.8+i*1.3,3.25,-n0-.08,.05,.9,.06,0,0,LISO);
 /* aleros de lamina con armadura negra a los dos lados */
 const al=(M,a,b,z,v)=>{const yo=3.16,W=b-a,m=Math.round(W/1.6);M.q('#8b9294',[a,yo,z+v],[b,yo,z+v],[b,y1,z],[a,y1,z],ZINC);M.q('#5f6466',[b,yo-.04,z+v],[a,yo-.04,z+v],[a,y1-.04,z],[b,y1-.04,z],ZINC);M.p(UNO,lc_NEG,(a+b)/2,yo-.05,z+v-.02,W,.09,.06,0,0,LISO);M.p(UNO,lc_NEG,(a+b)/2,(yo+y1)/2-.09,z+v/2,W,.06,.06,0,0,LISO);
  const t=Math.atan2(y1-yo,v),L=Math.hypot(v,y1-yo);for(let i=0;i<=m;i++){const x=a+.04+(W-.08)*i/m;M.p(UNO,lc_NEG,x,(yo+y1)/2-.08,z+v/2,.06,.08,L,0,t,LISO);M.p(UNO,lc_NEG,x,2.98,z+v*.36,.045,.045,v*.86,0,-.42,LISO);M.p(UNO,lc_NEG,x,3.0,z+.05,.05,.9,.05,0,0,LISO)}};
 al(G,n0-.9,n1,X1,2.3);al(F,X0,X1+.9,-n0,1.5);
 /* letrero verde largo */
 for(const[M,a,b,z]of[[G,n0-.1,n1,X1+.12],[F,X0,X1+.2,-n0+.12]]){M.p(UNO,V,(a+b)/2,y1+.92,z,b-a,1.6,.14,0,0,LISO);M.p(UNO,'#c9302a',(a+b)/2,y1+.16,z+.03,b-a,.12,.14,0,0,LISO);M.p(UNO,'#e8b71f',(a+b)/2,y1+1.7,z+.03,b-a,.07,.14,0,0,LISO)}
 G.l('POLLÓN',5.4,1.3,V,'#ffc93a',15.6,y1+.93,X1+.2);G.l('Asadero',3.4,.8,V,'#ffffff',10.6,y1+.98,X1+.2);G.l('Pollo asado y broaster',2.3,.32,V,'#ffe9a8',7.4,y1+.7,X1+.2);F.l('Asadero POLLÓN',5.6,1,V,'#ffc93a',50.7,y1+.93,-n0+.2);
 /* adentro: neveras, vitrina de acero, menus, televisor */
 for(const n of[11.8,12.7,13.6]){F.p(UNO,'#2b2d30',50.45,1,-n,.75,2,.82,0,0,LISO);const q=.835;G.p(pu_CARA,'#3d86a8',n,1.02,50+q,.66,1.5,1,0,0,VIDR);G.p(pu_CARA,'#c9302a',n,1.87,50+q,.7,.2,1,0,0,LISO);for(let i=0;i<4;i++)G.p(pu_CARA,['#d8342b','#ffc928','#58a65c','#e8712a'][i],n,.5+i*.33,50+q+.01,.56,.13,1,0,0,LISO)}F.ch(50.45,-12.7,.8,2.7);
 F.p(UNO,'#b9bdbd',49.2,.5,-8.4,2,1,.75,0,0,LISO);F.p(UNO,'#9fc0c4',49.2,1.22,-8.4,1.9,.42,.6,0,0,VIDR);F.p(UNO,'#c9cccc',49.2,1.46,-8.4,2.02,.05,.76,0,0,LISO);F.ch(49.2,-8.4,2,.75);for(let i=0;i<5;i++)F.p(BOL12,'#b5672c',48.5+i*.35,1.1,-8.02,0+.13,.1,.1);
 for(const[n,c]of[[14.8,'#e8a03a'],[15.7,'#2b2d30'],[17,'#c9302a']]){G.p(UNO,c,n,2.3,50.05,.8,.55,.06,0,0,LISO);G.p(pu_CARA,'#f4efe0',n,2.3,50.09,.6,.1,1,0,0,LISO)}F.p(pu_CARA,'#e8a03a',48.6,2.35,-10.87,1.8,.7,1,0,0,LISO);F.p(pu_CARA,'#f4efe0',48.6,2.45,-10.86,1.3,.12,1,0,0,LISO);
 G.p(pu_CARA,'#a8d65a',6.62,1.6,X1+.012,.62,.72,1,0,0,LISO);for(let i=0;i<4;i++)G.p(pu_CARA,'#2f4a2a',6.62,1.82-i*.14,X1+.018,.46,.035,1,0,0,LISO);
 /* mesas blancas con sillas rojas y verdes */
 const R='#dd3b26',E='#6bbf2f';[[8.5,54.55,R,R],[10.5,54.55,E,E],[12.6,54.55,E,R],[14.7,54.55,R,R],[16.8,54.55,E,E]].forEach(([n,s,a,b])=>lc_mesa(G,n,s,Math.PI/2,a,b));for(const[n,s,a,b]of[[8.4,52,R,E],[10.6,51.9,E,R],[15.2,52,R,R],[17.6,51.9,E,E]])lc_mesa(G,n,s,0,a,b);
 F.p(TUBO,'#2360b8',53.3,.2,-5.7,.62,.4,.62);F.p(TUBO,'#2360b8',53.3,.4,-5.7,.68,.05,.68);F.ch(53.3,-5.7,.5,.5);
 const o=F.w((X0+X1)/2,-(n0+n1)/2);pu_ocupa(o[0],o[1],F.r,X1-X0,n1-n0,'pollon').h=5.2}

/* ---- al otro lado de la Carrera 5: dos pisos blanco, balaustrada amarilla. H: x = -n, z = -s ---- */
function lc_bancow(F,H){const s0=68.35,s1=80,n0=5.95,n1=23.5,z=-s0,c=-(n0+n1)/2,L=n1-n0,h1=3.4,h2=6.5,W='#f0eee7',Y=lc_AMA,Y2='#bb8730';
 ALE=F.y0+h2;H.q(W,[-n1,-.3,z],[-n0,-.3,z],[-n0,h2,z],[-n1,h2,z],PANE);F.q(W,[s0,-.3,-n0],[s1,-.3,-n0],[s1,h2,-n0],[s0,h2,-n0],PANE);F.q('#d9d5c8',[s1,-.3,-n0],[s1,-.3,-n1],[s1,h2,-n1],[s1,h2,-n0],PANE);F.q('#d9d5c8',[s1,-.3,-n1],[s0,-.3,-n1],[s0,h2,-n1],[s1,h2,-n1],PANE);ALE=null;
 /* losa del techo con alero y borde amarillo, losa del balcon */
 H.p(UNO,W,c,h2+.1,-(s0-1.15+s1)/2,L+.3,.24,s1-s0+1.35);H.p(UNO,Y,c,h2-.08,-s0+1.2,L+.3,.16,.1);H.p(UNO,'#b9b2a4',c,h2+.26,-(s0+s1)/2,L-.4,.1,s1-s0-.4,0,0,CONC);
 H.p(UNO,W,c,h1,z+.55,L+.1,.3,1.12);H.p(UNO,'#d9d6cc',c,h1-.17,z+1.05,L+.1,.05,.08);
 /* balaustrada: base, pasamanos y balaustres panzones */
 const zb=z+.98;H.p(UNO,Y,c,h1+.22,zb,L,.12,.2);H.p(UNO,Y,c,h1+1.02,zb,L,.13,.24);const m=Math.round(L/(BAJO?.5:.27));for(let i=0;i<m;i++){const a=-n1+.13+(L-.26)*i/(m-1);H.p(pu_PALO,Y,a,h1+.62,zb,.11,.7,.11);if(!BAJO)H.p(pu_PALO,Y2,a,h1+.52,zb,.19,.26,.19)}
 for(const e of[-n1,-n0]){H.p(UNO,Y,e,h1+1.02,z+.5,.18,.13,1);H.p(UNO,Y,e,h1+.22,z+.5,.16,.12,1);for(let i=1;i<4;i++)H.p(pu_PALO,Y,e,h1+.62,z+i*.24,.09,.7,.09)}
 /* columnas amarillas torneadas con capitel */
 const cs=[-n0-.1,-10.4,-14.7,-19,-n1+.1];for(const a of cs){H.p(UNO,W,a,h1+.68,zb,.36,1,.34);const y0=h1+1.2,y1=h2-.32,n=BAJO?1:9;for(let i=0;i<n;i++)H.p(pu_PALO,i%2?Y2:Y,a,y0+(y1-y0)*(i+.5)/n,zb,i%2?.22:.27,(y1-y0)/n+.02,i%2?.22:.27,i*.5);H.p(UNO,Y,a,h2-.24,zb,.42,.16,.4);H.p(UNO,Y,a,y0-.02,zb,.38,.08,.36)}
 /* segundo piso: puertas y ventanas con reja blanca, calados amarillos */
 for(const[a,k]of[[-8.2,1],[-12.5,0],[-16.8,1],[-21.2,0]]){lc_reja(H,a+(k?.5:0),4.85,z,k?1.7:2,1.25,'#e9e7df',W);if(k){pu_panel(H,'#8a5a3a',a-1.05,h1+1.25,z+.012,.85,2.1,MADE,.6);pu_marco(H,a-1.05,h1+1.25,z,.85,2.1,.09,.08,Y,PANE,false)}
  H.p(UNO,Y,a+.4,5.95,z+.03,1.1,.36,.06);for(let i=0;i<4;i++)H.p(pu_CARA,'#4a3a22',a+.4-.39+i*.26,5.95,z+.065,.13,.2,1,.0,0,LISO)}
 /* primer piso: pilastras blancas */
 for(const a of[-n0-.17,-12.9,-17,-20.2,-n1+.17])H.p(pu_TAPA,W,a,1.55,z+.08,.34,3.3,.2,0,0,PANE);
 /* Banco W: vidriera y aviso naranja, solo letra */
 {const a=-9.5,w=6.3,N='#ee6a1c';lc_vid(H,a,z,w,.16,2.45,5,true,'#c9d0d0');H.p(UNO,'#8b8f8c',a,.05,z+.06,w,.22,.16,0,0,CONC);H.p(UNO,N,a,2.88,z+.17,w+.3,.86,.32,0,0,LISO);H.l('Banco W',3.4,.68,N,'#ffffff',a,2.88,z+.335);for(const x of[-2.2,-.8,1.9])H.p(pu_CARA,'#cfe3e0',a+x,1.75,z+.035,.95,.5,1,0,0,LISO);lc_af(H,'#f4f4f0',a-1.9,1.35,z,.6,.8,'#2b5fb0');lc_af(H,'#ee6a1c',a+1.2,1.5,z,.45,.6,'#ffffff');lc_af(H,'#f4f4f0',a+2.6,1.2,z,.4,.55,'#1f8a8a');H.p(UNO,'#23262a',a+.4,.5,z+.03,.6,.09,.02,0,0,LISO)}
 /* local con cortina, local negro, local rosado */
 lc_cort(H,-14.95,z,3.4,2.55,'#8fa3a0');H.p(UNO,'#4a4f52',-14.95,3,z+.06,.9,.2,.06);for(let i=0;i<5;i++)H.p(pu_CARA,'#3a332a',-16+i*.22,2.98,z+.012,.13,.2,1,0,0,LISO);
 H.p(UNO,'#24262a',-18.6,2.8,z+.1,2.9,.56,.18,0,0,LISO);H.l('Ropa y calzado',2.5,.42,'#24262a','#f2efe6',-18.6,2.8,z+.2);lc_vid(H,-18.6,z,2.5,.3,2.45,3,true,'#24262a');H.p(pu_TAPA,'#8b8478',-18.6,.12,z+.08,2.8,.36,.16,0,0,LADR);
 H.q('#e6a0b4',[-n1+.34,0,z+.014],[-20.37,0,z+.014],[-20.37,3.2,z+.014],[-n1+.34,3.2,z+.014],PANE);lc_vid(H,-21.75,z+.01,1.5,0,2.35,2,true,'#f4f4f0');
 /* costado de la Calle 18 */
 for(const a of[71.2,74.6,78]){lc_reja(F,a,4.85,-n0,1.7,1.2,'#e9e7df',W);F.p(UNO,Y,a,5.95,-n0+.03,1.1,.36,.06)}F.p(UNO,Y,(s0+s1)/2,h1,-n0+.05,s1-s0,.2,.14);lc_vid(F,70.9,-n0,3.6,.16,2.45,3,false,'#c9d0d0');F.p(UNO,'#ee6a1c',70.9,2.85,-n0+.12,3.9,.7,.22,0,0,LISO);F.l('Banco W',2.6,.55,'#ee6a1c','#ffffff',70.9,2.85,-n0+.24);lc_cort(F,75.8,-n0,3,2.5,'#b9b3a5');lc_aire(F,78.7,3.0,-n0);
 lc_piso(F,'#b9a08c',s0-.1,s1,5.4,n0,.012,TABL);
 pu_tanque_(H,-20,h2+.3,-75);pu_antena(H,-9,h2+.2,-74);
 F.ch((s0+s1)/2,-(n0+n1)/2,s1-s0,L);const o=F.w((s0+s1)/2,-(n0+n1)/2);pu_ocupa(o[0],o[1],F.r,s1-s0,L,'bancow').h=h2}

function ladoCl18(){const d=pu_det,e=pu_dr;pu_det=pu_dr=true;const y=HAND,F=pu_F(5,-64.7,Math.atan2(-lc_U[1],lc_U[0]),y),G=pu_F(5,-64.7,Math.atan2(lc_U[0],lc_U[1]),y),H=pu_F(5,-64.7,Math.atan2(-lc_U[0],-lc_U[1]),y);
 lc_botica(F);lc_innova(F,G);lc_pollon(F,G);lc_bancow(F,H);
 for(const a of[22,25.7,29.5,33.2,36.9])lc_cubo(F,a,-4.25,3.5+r2()*.3,2.5+r2()*.3,2.9,2.75+r2()*.15);
 lc_esq(F,[4.02,3.5],[1,0],[.138,.9905],5,5,'#b4614a',TABL);lc_esq(F,[57.08,3.5],[-1,0],[.0045,1],5.5,6,'#7b5040',TABL);lc_esq(F,[66.6,3.65],[.9995,.032],[.0045,1],6,6,'#b9a08c',TABL);
 pu_det=d;pu_dr=e}
