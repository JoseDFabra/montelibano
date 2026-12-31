/* ---- gente, motos y carros (todo lo que se mueve). Pies en y=0, frente a +z ---- */
const ge_cache={},ge_sm=new T.MeshBasicMaterial({color:0x1a1420,transparent:true,opacity:.3,depthWrite:false}),ge_sg=new T.CircleGeometry(1,16).rotateX(-Math.PI/2);
const ge_mat=new T.MeshLambertMaterial({vertexColors:true}),ge_mp=new T.MeshLambertMaterial({vertexColors:true,skinning:true});
const ge_sombra=(w,d)=>{const m=new T.Mesh(ge_sg,ge_sm);m.scale.set(w,1,d);m.position.y=.04;m.renderOrder=1;return m};
const ge_bajo=typeof BAJO!=='undefined'&&BAJO,PI=Math.PI;
const ge_n=(n,m=4)=>Math.max(m,Math.round(n*(ge_bajo?.5:1)));
const ge_bola=(x,y=x,z=x,a=8,b=6)=>new T.SphereGeometry(1,ge_n(a),ge_n(b,3)).scale(x,y,z);
const ge_caja=(w,h,d)=>new T.BoxGeometry(w,h,d);
/* taller de mallas: junta tubos de anillos, cascaras y piezas sueltas en UNA geometria indexada y compacta */
class GeTaller{
 constructor(piel){this.P=[];this.N=[];this.K=[];this.I=[];this.B=piel?[]:null;this.D=piel?[]:null;this.W=[];this.tono=null}
 v(x,y,z,c,w){const i=this.P.length/3;this.P.push(x,y,z);C.set(c);let t=this.tono?this.tono(x,y,z,c):1;if(typeof t==='string'){C.set(t);t=1}this.K.push(Math.min(1,C.r*t),Math.min(1,C.g*t),Math.min(1,C.b*t));
  if(this.B){this.D.push(c===this.cp?1:c===this.cs?2:0);if(this.V)this.V.push(this.vue?Math.round(255*cl(this.vue(x,y,z),0,1)):0);if(typeof w==='function')w=w(x,y,z);if(!Array.isArray(w))w=[w||0,1];for(let k=0;k<4;k++){this.B.push(w[k*2]||0);this.W.push(Math.round((w[k*2+1]||0)*255))}}return i}
 /* normales suaves de lo agregado desde el vertice v0 / indice i0 (une por posicion) */
 suave(v0,i0){const P=this.P,I=this.I,M={},key=i=>(P[i*3]*4e3|0)+','+(P[i*3+1]*4e3|0)+','+(P[i*3+2]*4e3|0);for(let i=i0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],X=uy*vz-uz*vy,Y=uz*vx-ux*vz,Z=ux*vy-uy*vx;for(const q of[a,b,c]){const m=M[key(q/3)]||(M[key(q/3)]=[0,0,0]);m[0]+=X;m[1]+=Y;m[2]+=Z}}
  for(let i=v0;i<P.length/3;i++){const m=M[key(i)]||[0,1,0],l=Math.hypot(...m)||1;this.N.push(m[0]/l,m[1]/l,m[2]/l)}}
 malla(g,n,ce){/* g: filas de indices */for(let i=0;i<g.length-1;i++)if(g[i].t!==0)for(let j=0;j<n;j++){const k=ce?(j+1)%n:j+1,a=g[i][j],b=g[i][k],c=g[i+1][k],d=g[i+1][j],P=this.P,ig=(p,q)=>Math.abs(P[p*3]-P[q*3])+Math.abs(P[p*3+1]-P[q*3+1])+Math.abs(P[p*3+2]-P[q*3+2])<1e-6;const F=(x,y,z)=>this.esp?this.I.push(x,z,y):this.I.push(x,y,z);if(!ig(a,b))F(a,b,c);if(!ig(c,d))F(a,c,d)}}
 /* tubo de anillos [x,y,z,ru,rw,color,peso]. o: n lados, hor anillos horizontales, e exponente (2 redondo, 4 caja suave), arc, f(p,ang,i), ref */
 tubo(R,o={}){const v0=this.P.length/3,i0=this.I.length;let c=null;if(o.tapa){const z=(r,k)=>{r=r.slice();r[3]=r[4]=.0005;if(k)r[5]=r[5]||null;return r};R=[z(R[0]),...R,z(R[R.length-1],1)]}R=R.map(r=>{r=r.slice();r[5]=c=r[5]||c;return r});if(ge_bajo&&R.length>4&&!o.fijo)R=R.filter((r,i)=>i%2===0||i===R.length-1||r[5]!==R[i-1][5]||(R[i+1]&&R[i+1][5]!==r[5]));
  const n=o.arc?o.n||3:ge_n(o.n||8,o.min||4),e=o.e||2,ce=!o.arc,V=a=>new T.Vector3(a[0],a[1],a[2]),L=R.length,D=V(R[L-1]).sub(V(R[0]));let ref=o.ref;if(!ref&&o.hor)ref=[0,0,1];if(!ref){const a=[Math.abs(D.x),Math.abs(D.y),Math.abs(D.z)];ref=a[2]>a[1]&&a[2]>a[0]?[0,1,0]:[0,0,1]}ref=V(ref);const G=[];
  for(let i=0;i<L;i++){const r=R[i],t=o.hor?new T.Vector3(0,o.hor,0):o.tan?V(o.tan):V(R[Math.min(L-1,i+1)]).sub(V(R[Math.max(0,i-1)])).normalize(),w=ref.clone().addScaledVector(t,-ref.dot(t)).normalize(),u=w.clone().cross(t);const pone=c=>{const F=[];for(let j=0;j<(ce?n:n+1);j++){const a=o.arc?o.arc[0]+(o.arc[1]-o.arc[0])*j/n:j/n*PI*2+(o.g||0),co=Math.cos(a),si=Math.sin(a),q=e===2?1:1/Math.pow(Math.pow(Math.abs(co),e)+Math.pow(Math.abs(si),e),1/e),p=[r[0]+u.x*co*q*r[3]+w.x*si*q*r[4],r[1]+u.y*co*q*r[3]+w.y*si*q*r[4],r[2]+u.z*co*q*r[3]+w.z*si*q*r[4]];if(o.f)o.f(p,a,i);F.push(this.v(this.esp?-p[0]:p[0],p[1],p[2],c,this.pe(r[6])))}return F};
   if(i&&r[5]!==R[i-1][5]){const f=pone(R[i-1][5]);f.t=0;G.push(f)}G.push(pone(r[5]))}
  this.malla(G,n,ce);this.suave(v0,i0);return this}
 /* peso reflejado: huesos pares (lado +x) pasan al impar (lado -x) */
 pe(w){if(!this.esp||w===undefined)return w;if(typeof w==='function')return w;const m=b=>b>=3?b-1:b;return Array.isArray(w)?w.map((q,i)=>i%2?q:m(q)):m(w)}
 /* cascara: filas f(i,j)->[x,y,z] vista desde afuera con j hacia +x e i hacia abajo */
 cas(ni,nj,f,c,w,ce){const v0=this.P.length/3,i0=this.I.length,G=[];for(let i=0;i<=ni;i++){const F=[];for(let j=0;j<(ce?nj:nj+1);j++){const p=f(i/ni,j/nj);F.push(this.v(this.esp?-p[0]:p[0],p[1],p[2],typeof c==='function'?c(...p,i/ni,j/nj):c,this.pe(w)))}G.push(F)}
  const s=this.esp;this.esp=!s;this.malla(G,nj,ce);this.esp=s;this.suave(v0,i0);return this}
 /* pieza suelta de three */
 pon(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,plano=0,w){const q=plano&&g.index?g.toNonIndexed():g;if(plano)q.computeVertexNormals();O.position.set(x,y,z);O.rotation.set(rx,ry,rz);O.scale.set(1,1,1);O.updateMatrix();const n3=new T.Matrix3().getNormalMatrix(O.matrix),p=q.attributes.position,n=q.attributes.normal,v0=this.P.length/3,a=new T.Vector3(),s=this.esp?-1:1;
  for(let i=0;i<p.count;i++){a.fromBufferAttribute(p,i).applyMatrix4(O.matrix);this.v(a.x*s,a.y,a.z,c,this.pe(w));a.fromBufferAttribute(n,i).applyMatrix3(n3).normalize();this.N.push(a.x*s,a.y,a.z)}
  const ix=q.index?q.index.array:null,m=ix?ix.length:p.count;for(let i=0;i<m;i+=3){const t=ix?[ix[i],ix[i+1],ix[i+2]]:[i,i+1,i+2];if(this.esp)t.reverse();this.I.push(v0+t[0],v0+t[1],v0+t[2])}return this}
 lista(ps){for(const p of ps)this.pon(...p);return this}
 /* los dos lados: f(taller) dibuja el lado +x y se refleja */
 par(f){for(const e of[false,true]){this.esp=e;f(this,e?-1:1)}this.esp=false;return this}
 fin(){const g=new T.BufferGeometry(),A=(n,a,t,k,z)=>g.setAttribute(n,new T.BufferAttribute(new t(a),k,z));A('position',this.P,Float32Array,3);const N=new Int8Array(this.P.length/3*4),K=new Uint8Array(N.length);for(let i=0;i<N.length/4;i++)for(let k=0;k<3;k++){N[i*4+k]=Math.round(this.N[i*3+k]*127);K[i*4+k]=Math.round(this.K[i*3+k]*255)}g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('color',new T.BufferAttribute(K,4,true));g.setIndex(this.I);
  if(this.B){A('skinIndex',this.B,Uint8Array,4);A('skinWeight',this.W,Uint8Array,4,true);g.userData.den=new Uint8Array(this.D);if(this.V)g.setAttribute('lkv',new T.BufferAttribute(new Float32Array(this.V.map(v=>v/255)),1));g.boundingSphere=new T.Sphere(new T.Vector3(0,.95,0),1.9)}else g.computeBoundingSphere();return g}}
const ge_geo=(k,f)=>ge_cache[k]||(ge_cache[k]=(t=>{f(t);return t.fin()})(new GeTaller())),ge_m=(k,f)=>new T.Mesh(ge_geo(k,f),ge_mat);
const ge_mez=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString();
/* ---- personas: una sola malla con 13 huesos (codos y rodillas doblan de verdad) ---- */
const GE_PEINA={};/* peinados con malla propia: los llena 57-look.js */
const GE_PIEL=['#a06b49','#744a32','#bd835c','#d3a07a'],GE_PELO='#1f1611';
/* 0 cadera 1 torso 2 cabeza 3/4 brazo 5/6 antebrazo 7/8 muslo 9/10 pierna 11/12 pie (impar = lado -x, su derecha) */
const GE_PADRE=[-1,0,1,1,1,3,4,0,0,7,8,9,10];
const ge_hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);h^=h>>>13;h=Math.imul(h,0x5bd1e995);return(h^h>>>15)>>>0};
const ge_ga=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
/* superficie de la cabeza: th desde la coronilla, ph desde el frente. gr = grosor extra (pelo, gorra) */
function ge_cabeza(th,ph,gr=0){const s=Math.sin(th),x=s*Math.sin(ph),y=Math.cos(th),z=s*Math.cos(ph),t=Math.max(0,-y);let X=.075*x,Y=(y>0?.1:.123)*y,Z=(z>0?.094:.1)*z;X*=1-.3*Math.pow(t,1.7);if(z<0)Z*=1-.48*Math.pow(t,1.4);else Z*=1-.1*t*t;
 if(z>0&&!gr){const a=Math.abs(X);Z-=.009*ge_ga(a,.031,.017)*ge_ga(Y,-.002,.013);Z+=.004*ge_ga(a,.043,.02)*ge_ga(Y,-.036,.018);Z+=.007*ge_ga(X,0,.028)*ge_ga(Y,-.072,.02);Z+=.01*ge_ga(X,0,.022)*ge_ga(Y,-.112,.016)}
 return[X+x*gr,1.592+Y+y*gr,.012+Z+z*gr]}
/* punto de la cara en (X,Y) relativo al centro de la cabeza */
function ge_cara(X,Y,d=.002){let y=cl(Y/(Y>0?.1:.123),-.97,.97),th=Math.acos(y),ph=Math.asin(cl(X/.075/Math.max(.2,Math.sin(th)),-.98,.98));for(let i=0;i<4;i++){const p=ge_cabeza(th,ph);ph+=(X-p[0])/.08;th-=(Y-(p[1]-1.592))/.11}const p=ge_cabeza(th,ph);return[p[0],p[1],p[2]+d]}
const GE_BORDE={h:[[0,.93],[.2,.98],[.32,1.12],[.4,1.6],[.47,1.66],[.54,1.35],[.66,1.85],[.8,2.12],[1,2.16]],m:[[0,.86],[.2,.95],[.34,1.2],[.45,1.45],[.6,1.75],[.8,2.2],[1,2.3]]};
const ge_borde=(t,a)=>{for(let i=1;i<t.length;i++)if(a<=t[i][0]){const p=t[i-1],q=t[i];return p[1]+(q[1]-p[1])*ss((a-p[0])/(q[0]-p[0]))}return t[t.length-1][1]};
const ge_ph=t=>PI*t-.4*Math.sin(PI*t);
function ge_pelo(t,tipo,lim,gr,col,ni=6,nj=14,rizo=0){t.cas(ni,ge_n(nj,9),(i,j)=>{const ph=ge_ph(j*2-1),L=typeof lim==='number'?lim:ge_borde(lim,Math.abs(ph)/PI),th=Math.max(.0001,L*Math.pow(i,.85)),q=ss((L-th)/.45),r=rizo?rizo*(Math.sin(th*17+ph*9)*Math.cos(ph*13-th*7)+.3)*q:0;return ge_cabeza(th,ph,.0035+(typeof gr==='function'?gr(th,ph):gr)*q+r)},col,2)}
/* aspecto: lo que no se pide sale de un sorteo fijo (mismas opciones = misma persona) */
function ge_aspecto(o){const u=o.uniforme||'',mu=!!o.mujer,h=o.pro||ge_hash([mu,o.piel,o.camisa,o.pantalon,o.falda,o.gorra,o.sombrero,u,o.azar].join()),pro=!!o.pro||!u&&(o.piel===1&&o.pantalon==='#2f4a6d'&&(mu&&o.camisa==='#ffc928'||o.sombrero&&o.camisa==='#fff6df')),s=(n,k)=>pro?0:(h>>>k)%n,ped=(o.prenda||'').split(/[\s,]+/).filter(Boolean),tiene=x=>ped.includes(x);
 const edad=o.edad||(!u&&!pro&&!o.falda&&!s(9,3)?'mayor':u==='estudiante'?'joven':'adulto'),nino=edad==='nino',may=edad==='mayor';
 const cuerpo=o.cuerpo||(nino||u==='estudiante'?'flaco':['normal','normal','gordito','flaco','normal','gordito'][s(6,5)]).replace('flaca','flaco');
 const g=/gord/.test(cuerpo)?1:/flac/.test(cuerpo)?-.6:may?.4:0;
 let parte=ped.find(x=>['camiseta','camisa','abierta','esqueleto','polo','vestido','sin','top'].includes(x));if(!parte)parte=u==='policia'?'camisa':u?'polo':mu?['camiseta','esqueleto','camiseta','camiseta'][s(4,8)]:o.sombrero||may?'camisa':['camiseta','abierta','camiseta','polo'][s(4,8)];if(parte==='vestido'&&!mu||ge_bajo&&parte==='abierta')parte='camiseta';
 let abajo=o.falda||tiene('falda')||parte==='vestido'||u==='estudiante'&&mu?'falda':tiene('bermuda')?'bermuda':tiene('pantalon')||u||o.sombrero||may||mu?'pantalon':['pantalon','bermuda','pantalon'][s(3,11)];
 let est=ped.find(x=>['rayas','flores','franja','liso','futbol','guayabera','blusa'].includes(x))||(u||o.sombrero||parte==='sin'||parte==='top'?'liso':parte==='abierta'?['flores','liso'][s(2,14)]:['liso','rayas','liso','franja','liso','flores'][s(6,14)]);
 const pie=tiene('chancletas')?'chancletas':tiene('zapatos')?'zapatos':u||abajo==='pantalon'&&!mu?'zapatos':['chancletas','zapatos'][s(2,17)];
 let pelo=o.peinado||(u==='policia'?'corto':mu?['cola','largo','trenzas','rizado','mono','cola'][s(6,19)]:may&&!o.sombrero?['calvo','corto'][s(2,19)]:['corto','rizado','rapado','corto'][s(4,19)]);
 const P=typeof o.piel==='string'?o.piel:GE_PIEL[(o.piel||0)%4];if(!o.peinado&&!u&&!may&&!pro&&!ge_bajo&&!s(3,7))pelo=(mu?['monas','bob','pegadasm','afro']:['bajo','afrocorto','cresta','pegadas'])[s(4,13)];
 return{u,mu,edad,nino,may,g,barba:o.barba||undefined,cej:o.ceja,marca:o.marca?1:undefined,parte,abajo,est,pie,pelo,piel:P,/* 0 sin mangas, 1 corta, 2 larga */man:parte==='sin'||parte==='top'?0:o.manga!==undefined?o.manga:parte==='esqueleto'?0:parte==='camisa'&&(may||o.sombrero&&!u||u==='policia')?2:1,/* ropa comprada: 55-ropa.js */calz:o.calzado,lic:o.licra?1:undefined,col2:o.color2,gaf:o.gafas,moc:o.mochila,somF:o.sombrero==='fino'?1:undefined,alz:o.alza,cana:o.cana,ro:o.pro?1:undefined,cPelo:o.pelo||(may?'#b9b4ab':['#1f1611','#2a1a12','#17110f'][s(3,22)]),
  camisa:u==='policia'?'#4a6b41':u?'#f3f3ee':o.camisa||'#efe6d0',pant:u==='policia'?'#33472f':u?'#2c4468':o.pantalon||'#3b5472',falda:o.falda||(u?'#2c4468':o.camisa||'#8b3f6b'),
  gorra:u==='policia'?'#2c4429':o.gorra||'',som:!!o.sombrero&&!u,casco:o.casco||'',morral:o.morral?(typeof o.morral==='string'?o.morral:'#b23a30'):'',zap:u?'#1e1c1c':o.zapatos||(pie==='chancletas'?['#2c5f8a','#a8433a','#2b2b2d'][s(3,25)]:mu?['#d9d4ca','#a8584f'][s(2,25)]:['#4a3527','#e4e0d6','#2a2a2d'][s(3,25)]),
  /* medidas */esc:nino?.68:may?.965:mu?.955:1,cab:nino?1.32:1,ax:(mu?.163:.183)+(g>0?.012*g:.006*g),hx:.09,semilla:h}}
/* tejido y sombra propia: pliegues, axilas, cuello */
const ge_tela=a=>(x,y,z)=>{const p=1+.05*Math.sin(x*37+y*23)*Math.sin(z*41-y*31)-.09*ss((Math.sin(y*46+Math.abs(x)*38+z*9)-.35)*1.5)*(ge_ga(y,1.02,.1)+.6*ge_ga(y,1.2,.07)),ax=1-.2*ge_ga(Math.abs(x),a.ax-.03,.035)*ge_ga(y,1.27,.09)*(Math.abs(z)<.09?1:.4),b=y<1.02&&y>.84?.95:1;return p*ax*b};
const ge_cuero=(x,y,z)=>{let k=1;if(y<1.5&&Math.abs(x)<.07&&y>1.4)k=.86;if(y>1.44&&z>.06)k*=1+.05*ge_ga(Math.abs(x),.045,.02)*ge_ga(y,1.556,.02)-.1*ge_ga(Math.abs(x),.03,.018)*ge_ga(y,1.595,.012);return k*(1+.02*Math.sin(x*60+y*47))};
function ge_cuerpo(t,a){t.cp=a.pant;t.cs=a.piel;const{mu,g,piel,ax,hx}=a,gg=Math.max(0,g),fl=1+Math.min(0,g)*.13,ab=a.abajo,ves=a.parte==='vestido',tela=ge_tela(a),B=ge_bajo&&!a.ro;
 /* ---- torso ---- */
 const tab=mu?[[.872,.17,.12,0],[.94,.163,.114,.002],[1.03,.138,.098,.004],[1.1,.137,.098,.006],[1.18,.15,.108,.012],[1.25,.158,.108,.014],[1.32,.157,.098,.002],[1.375,.14,.082,-.012],[1.41,.108,.068,-.016],[1.436,.072,.058,-.012]]:[[.862,.172,.12,0],[.94,.166,.116,.002],[1.03,.157,.108,.004],[1.11,.162,.112,.007],[1.2,.177,.119,.009],[1.28,.184,.117,.004],[1.345,.176,.102,-.006],[1.39,.148,.084,-.013],[1.42,.108,.069,-.015],[1.44,.074,.06,-.012]];
 const cor=([y,x,z,o])=>{const b=ge_ga(y,1.02,.17),e=fl+(1-fl)*0;return[y,x*e+gg*.04*b+gg*.012,z*e+gg*.052*b+gg*.008,o+gg*.03*b]};
 const des=a.parte==='sin'||a.parte==='top',met=a.u||des||a.parte==='camisa'&&!mu&&a.som===false&&a.semilla%2,desde=met?.945:ab==='falda'?.92:.86;let filas=tab.map(cor).filter(r=>r[0]>=desde-.02);
 const en=y=>{const T0=tab.map(cor);for(let i=1;i<T0.length;i++)if(y<=T0[i][0]){const p=T0[i-1],q=T0[i],k=(y-p[0])/(q[0]-p[0]);return p.map((v,j)=>v+(q[j]-v)*k)}return T0[T0.length-1]};
 const pw=y=>{const k=ss((y-.93)/.16);if(y<.9&&!met)return(x,_,z)=>{const l=.5+cl(x/.14,-.5,.5),m=.36*ss((z+.02)/.08);return[0,1-m,8,m*l,7,m*(1-l)]};return k<=0?0:k>=1?1:[0,1-k,1,k]},cam=a.parte==='sin'?piel:ves?a.falda:a.camisa,clara=ge_mez(cam,'#ffffff',.55),osc=ge_mez(cam,'#1a1420',.45);
  const tt=tela;
 const pecho=mu?(p=>{if(p[2]>0)p[2]+=.026*ge_ga(Math.abs(p[0]),.068,.045)*ge_ga(p[1],1.225,.055)}):p=>{if(p[2]>0&&g<=0)p[2]+=.006*ge_ga(Math.abs(p[0]),.075,.05)*ge_ga(p[1],1.27,.05)};
 const pli=(p,an)=>{pecho(p);if(p[1]<1){const k=(1-p[1])*.05;p[0]*=1+k*Math.sin(an*5+1);p[2]*=1+k*Math.sin(an*7)}};
 const fila=(r,c,d=0)=>[0,r[0],r[3],r[1]+d,r[2]+d,c,pw(r[0])];
 let col=()=>cam;if(a.est==='rayas'&&!B){const y0=filas[0][0],n=7;filas=[];for(let i=0;i<=n;i++)filas.push(en(y0+(1.345-y0)*i/n));filas.push(...tab.map(cor).filter(r=>r[0]>1.36));col=(r,i)=>r[0]<1.36&&i%2?clara:cam}else if(a.est==='franja')col=r=>r[0]>1.17&&r[0]<1.24?clara:cam;
 if(a.u==='policia')col=r=>r[0]<1.4&&r[0]>.96?(r[0]>1.09&&r[0]<1.15||r[0]>1.26&&r[0]<1.3?'#e8ece4':'#c3d63a'):cam;
 if(a.parte==='top')col=r=>r[0]>1.17&&r[0]<1.3?cam:piel;const nT=14;t.tono=des?ge_cuero:tt;
 if(a.parte==='abierta'){const ba='#e9e4d8';t.tono=tela;t.tubo(tab.map(cor).map(r=>fila(r,ba)),{n:4,hor:1,arc:[PI/2-.55,PI/2+.55],f:pli});t.tono=tt;t.tubo(tab.map(cor).slice(0,-1).map((r,i)=>fila(r,col(r,i),i?.013:.02)),{n:12,hor:1,arc:[PI/2+.36,PI*2.5-.36],f:(p,an)=>{pecho(p)}})}
 else{if(des&&a.marca&&typeof rp_torso==='function')rp_torso(t,a,{en,pw,pecho});else t.tubo(filas.map((r,i)=>fila(r,col(r,i),met||ab==='falda'?0:r[0]<.95?.012:.003)),{n:nT,hor:1,f:pli});if(met)t.tubo([[.925,.0],[.965,.0]].map(([y])=>{const r=des?en(y):cor(en(y));return[0,y,r[3],r[1]*.985+.003,r[2]*.985+.003,des&&a.marca&&ab!=='pantalon'||a.lic?ge_mez(ab==='falda'?a.falda:a.pant,'#ffffff',.16):'#231c18',0]}),{n:nT,hor:1})}
 if(a.est==='flores'&&!B){t.tono=null;for(let i=0;i<26;i++){const y=.9+(i*.414%1)*.4,an=i*2.4,r=en(y),e=a.parte==='abierta'?.021:.012,c=Math.cos(an),s=Math.sin(an),rx=r[1]+e,rz=r[2]+e;if(a.parte==='abierta'&&s>.85)continue;const P0=[c*rx,y,r[3]+s*rz],h=.021+.008*(i%3);pecho(P0);const l=Math.hypot(rz*c,rx*s),tx=-s*rx/l,tz=c*rz/l,co=i%3?clara:['#e8b53a','#f3efe6','#3f8f6b'][i%9/3|0];t.cas(1,1,(u,v)=>{const q=[[0,1],[1,0],[-1,0],[0,-1]][u*2+v];return[P0[0]-tx*q[0]*h,y+q[1]*h,P0[2]-tz*q[0]*h]},co,pw(y))}}
 t.tono=tela;
 /* cuello de la camisa, botones, corbata */
 if(['camisa','abierta','polo'].includes(a.parte)&&!B){const cc=ge_mez(cam,'#ffffff',.18);t.tubo([[0,1.412,-.014,.112,.082,cc,1],[0,1.424,-.012,.096,.08,cc,1],[0,1.458,-.008,.069,.066,cc,1]],{n:10,hor:1,arc:[PI/2+.32,PI*2.5-.32],fijo:1});
  if(a.parte==='camisa'||a.parte==='polo'){const y0=a.parte==='polo'?1.28:desde+.02,R=[];for(let i=0;i<6;i++){const r=en(y0+(1.42-y0)*i/5);R.push([0,r[0],r[3],r[1]+.01,r[2]+.009,a.u==='estudiante'?'#2c4468':ge_mez(cam,'#2a2018',.22),pw(r[0])])}t.tubo(R,{hor:1,arc:[PI/2-(a.u==='estudiante'?.13:.05),PI/2+(a.u==='estudiante'?.13:.05)],n:1,f:pecho,fijo:1})}}
 /* pelvis */
 if(ab!=='falda'){t.tono=null;const p=a.pant;t.tubo([[.795,.02,.02],[.815,.1,.075],[.86,.155,.103],[.93,met?.163:.15,met?.112:.1],[1,.13,.085]].map(r=>{const c=cor([r[0],r[1],r[2],0]);return[0,r[0],c[3]*.6,c[1]*.985,c[2]*.985,p,0]}),{n:10,hor:1})}
 else{const F=a.falda,largo=ves?.55:a.u?.5:a.may?.36:.5,w=(x,y)=>{const m=cl((.92-y)/.2,0,.94),l=.5+cl(x/.16,-.5,.5);return[0,1-m,8,m*l,7,m*(1-l)]};t.tono=(x,y,z)=>tela(x,y,z)*(1-.12*(Math.sin(Math.atan2(z,x)*8)>.2?1:0)*ss((.9-y)/.2));
  t.tubo([[1,.14,.098],[.94,.16,.112],[.86,.18,.135],[.74,.192,.158],[.62,.204,.178],[largo,.216,.194]].map(r=>{const c=cor([r[0],r[1],r[2],0]);return[0,r[0],c[3],c[1]+.013,c[2]+.013,F,w]}),{n:16,hor:-1,f:(p,an)=>{const k=1+.055*ss((.9-p[1])/.35)*Math.sin(an*8);p[0]*=k;p[2]*=k},fijo:1})}
 /* ---- cuello y cabeza ---- */
 t.tono=ge_cuero;const tapa=a.gorra||a.som||a.casco,nuca=mu?.046:.055,cw=[1,.4,2,.6];t.tubo([[0,1.405,-.014,.1,.066,piel,1],[0,1.438,-.012,nuca+.016,nuca+.006,piel,1],[0,1.468,-.007,nuca,nuca,piel,cw],[0,1.53,.002,nuca*.96,nuca,piel,2]],{n:10,hor:1,fijo:1});
 {const a0=tapa?.85:.0001;t.cas(tapa?ge_n(9,6):ge_n(11,7),ge_n(14,9),(i,j)=>ge_cabeza(a0+(PI*.9999-a0)*(tapa?i:i+.045*Math.sin(2*PI*i)),ge_ph(j*2-1)),piel,2)};
 /* cara */
 const tira=(A,B2,c,d)=>{t.tono=null;const n=A.length-1;t.cas(1,n,(i,j)=>{const k=Math.round(j*n),q=(i?B2:A)[k];return ge_cara(q[0],q[1],d)},c,2)};
 const labio=ge_mez(piel,mu?'#a8323c':'#7a3330',mu?.55:.35),cej=a.may?'#8f8a82':a.cej||a.cPelo;
 t.tono=ge_cuero;t.tubo([[0,1.598,.094,.0075,.004,piel,2],[0,1.578,.1,.0095,.009,ge_mez(piel,'#ffffff',.05),2],[0,1.562,.104,.0165,.0135,ge_mez(piel,'#c0533a',.07),2],[0,1.552,.099,.012,.004,ge_mez(piel,'#3a1a12',.25),2]],{n:6,ref:[0,0,1],fijo:1});
 for(const s of[-1,1]){const X=(l)=>s>0?l:l.map(([x,y])=>[-x,y]).reverse();
  if(!B){tira(X([[.0175,-.0035],[.025,.0035],[.034,.0042],[.0435,-.001]]),X([[.0175,-.0045],[.025,-.0085],[.034,-.0085],[.0435,-.003]]),'#ece4da',.0025);
   tira(X([[.0255,.0015],[.0305,.0038],[.0355,.0015]]),X([[.0255,-.0055],[.0305,-.0088],[.0355,-.0055]]),'#22140d',.0036);
   tira(X([[.0155,-.002],[.0245,.0078],[.0345,.0085],[.046,.0015]]),X([[.0165,-.004],[.025,.0028],[.034,.0034],[.0455,-.002]]),mu?'#17100d':ge_mez(piel,'#1a0f0a',.7),.0042)}
  else tira(X([[.02,.0035],[.031,.005],[.043,.002]]),X([[.02,-.006],[.031,-.0085],[.043,-.004]]),'#21150f',.004);
  tira(X([[.013,.0185],[.029,.0235],[.05,.0165]]),X([[.013,.0135],[.029,.0185],[.05,.0145]]),cej,.0025);
  t.esp=s<0;t.tono=null;t.pon(ge_bola(.009,.029,.018,5,4),ge_mez(piel,'#7a2a1a',.1),.076,1.586,-.004,.18,-.35,0,0,2);if(mu&&!B)t.pon(ge_bola(.0045,.006,.0045,5,4),'#e0b040',.079,1.556,.004,0,0,0,0,2);t.esp=false}
 tira([[-.026,-.069],[-.009,-.0655],[0,-.067],[.009,-.0655],[.026,-.069]],[[-.025,-.0705],[-.009,-.073],[0,-.0735],[.009,-.073],[.025,-.0705]],ge_mez(labio,'#2a0f0c',.18),.0028);tira([[-.023,-.072],[-.009,-.0738],[0,-.0742],[.009,-.0738],[.023,-.072]],[[-.02,-.0735],[-.009,-.083],[0,-.084],[.009,-.083],[.02,-.0735]],labio,.0032);
 if(a.may&&!mu&&!B&&a.semilla%3)tira([[-.028,-.057],[0,-.052],[.028,-.057]],[[-.03,-.065],[0,-.0635],[.03,-.065]],a.cPelo,.006);
 /* ---- pelo ---- */
 const cp=a.cPelo,luz=ge_mez(cp,'#8a6a50',.16);t.tono=(x,y,z)=>.92+.16*Math.sin(x*140+z*50)*Math.sin(y*60)+(y>1.67?.12:0);const L=GE_BORDE[mu?'m':'h'],pe=a.pelo;
 if(GE_PEINA[pe])GE_PEINA[pe](t,a,{L,cp,luz,tapa,piel,mu,B});else if(pe==='calvo'&&!tapa)t.cas(3,ge_n(14,8),(i,j)=>{const ph=ge_ph(.46+j*1.08),q=Math.abs(angd(ph,0));return ge_cabeza(1.24+i*(q>2?.85:.4),ph,.001+.011*Math.sin(i*PI)*Math.sin(cl(j,.08,.92)*PI))},cp,2);
 else if(pe==='rapado')ge_pelo(t,pe,L,(th)=>.004+.008*ss((1.1-th)/.4),(x,y)=>y>1.655?cp:ge_mez(cp,piel,cl((1.655-y)/.11,0,.6)),6,14);
 else if(pe==='rizado')ge_pelo(t,pe,L,tapa?.006:mu?(th,ph)=>.05+.02*ss(th-1):.022,luz,tapa?3:7,14,tapa?0:mu?.007:.004);
 else ge_pelo(t,pe,L,tapa?.007:mu?.012:(th,ph)=>.013+.007*Math.cos(ph),cp,tapa?3:6,14);
 if(mu&&pe==='rizado'&&tapa)t.tubo([[0,1.6,-.07,.07,.035,luz,2],[0,1.53,-.1,.1,.05,luz,2],[0,1.46,-.1,.09,.045,luz,2],[0,1.43,-.09,.03,.02,luz,2]],{n:9,hor:-1});
 const caw=[2,.45,1,.55];
 if(pe==='largo')t.tubo([[0,1.63,-.055,.074,.045,cp,2],[0,1.55,-.068,.082,.046,cp,2],[0,1.46,-.09,.086,.04,cp,[2,.75,1,.25]],[0,1.37,-.118,.082,.03,luz,caw],[0,1.28,-.132,.07,.022,luz,1],[0,1.225,-.134,.04,.012,cp,1]],{n:12,hor:-1,f:(p,an)=>{p[0]*=1+.05*Math.sin(an*9+p[1]*30);p[2]+=.004*Math.sin(p[0]*150)}});
 if(pe==='cola'){t.pon(ge_bola(.021,.021,.018,7,5),'#c4473f',0,1.63,-.1,0,0,0,0,2);t.tubo([[0,1.632,-.1,.016,.016,cp,2],[0,1.625,-.135,.032,.028,cp,2],[0,1.55,-.158,.036,.03,luz,2],[0,1.44,-.152,.03,.024,cp,[2,.8,1,.2]],[0,1.34,-.145,.008,.008,cp,[2,.6,1,.4]]],{n:8,ref:[0,0,1]})}
 if(pe==='mono')t.pon(ge_bola(.046,.042,.042,9,7),luz,0,1.685,-.075,0,0,0,0,2);
 if(pe==='trenzas')t.par(q=>{const R=[],n=B?3:6;for(let i=0;i<=n;i++){const k=i/n,r=(.02-.008*k)*(i%2?.74:1);R.push([.05+.028*Math.sin(k*2),1.575-.32*k,-.075-.045*Math.sin(k*1.7),r,r,i%2?cp:luz,k<.35?2:k<.7?[2,.5,1,.5]:1])}R.forEach((r,i)=>r[5]=cp);q.tubo(R,{n:5,hor:-1,fijo:1});q.pon(ge_bola(.012,.012,.012,5,4),'#e0b040',.05+.028*Math.sin(2),1.25,-.12,0,0,0,0,1)});
 t.vue=null;if(a.barba&&GE_PEINA.barba)GE_PEINA.barba(t,a,{cp:a.cej||cp,piel,B});
 /* ---- cabeza cubierta ---- */
 t.tono=null;if(a.gorra||a.casco){const c=a.casco||a.gorra,k=!!a.casco,cl2=ge_mez(c,'#ffffff',.18);ge_pelo(t,'g',k?[[0,1.02],[.3,1.15],[.5,2.0],[1,2.15]]:[[0,1.13],[.4,1.22],[1,1.5]],k?(()=>.03):(th,ph)=>.016+.006*Math.cos(th),(x,y)=>y>1.69?cl2:c,6,16);
  if(k)t.cas(2,8,(i,j)=>ge_cabeza(1.02+i*.5,(j-.5)*2,.022),'#2a3038',2);
  else{const vis=(i,j)=>{const x=(j-.5)*2,b=ge_cabeza(1.14,x*1.02,.012);return[b[0]*(1+.06*i),b[1]-.004-.016*i-.014*x*x*i,b[2]+i*.075*Math.sqrt(Math.max(0,1-x*x*.85))]};const vc=ge_mez(c,'#000000',.2);t.cas(1,8,vis,vc,2);t.esp=true;t.cas(1,8,(i,j)=>{const p=vis(i,j);p[0]*=-1;p[1]-=.006;return[p[0],p[1],p[2]]},ge_mez(c,'#000000',.45),2);t.esp=false;if(a.u==='policia')t.pon(ge_bola(.013,.015,.005,6,4),'#e0b040',0,1.665,.113,-.25,0,0,0,2)}}
 if(a.som){const cr='#e6d6ae',ne='#2a1f18',y=1.652,Q=a.somF?[[.08,y+.002,cr],[.13,y+.002,ne],[.148,y+.003,cr],[.166,y+.006,ne],[.178,y+.012,cr],[.2,y+.022,ne],[.207,y+.031,ne],[.196,y+.028,cr],[.18,y+.021,ne],[.164,y+.015,cr],[.148,y+.011,ne],[.12,y+.011,cr],[.09,y+.012,ne],[.088,y+.03,cr],[.086,y+.046,ne],[.083,y+.06,cr],[.079,y+.09,ne],[.06,y+.107,cr],[.001,y+.096,cr]]:[[.08,y+.002,cr],[.15,y+.003,cr],[.2,y+.022,cr],[.204,y+.03,'#b9a578'],[.19,y+.026,cr],[.168,y+.017,ne],[.152,y+.012,cr],[.088,y+.012,ne],[.086,y+.044,cr],[.078,y+.092,cr],[.058,y+.107,cr],[.001,y+.096,cr]];t.tubo(Q.map(([r,yy,c])=>[0,yy,.006,r,r*(r<.1?1.18:1.04),c,2]),{n:14,hor:1,fijo:1,min:9,f:p=>{const r=Math.abs(p[0]);if(r>.11)p[1]+=(r-.11)*.28}})}
 /* ---- brazos ---- */
 const man=a.man,ft=(mu?.86:1)*(1+gg*.12)*(fl<1?.92:1);
 t.par((q,s)=>{const W2=[1,.45,4,.55],cw2=[4,.5,6,.5];
  if(man===1||man===2){q.tono=tt;const c=a.est==='futbol'&&a.col2||cam;const R=[[ax-.085,1.36,-.012,.04,.045,c,1],[ax-.036,1.362,-.01,.044*ft,.053*ft,c,W2],[ax-.006,1.338,-.005,.045*ft,.056*ft,c,[1,.15,4,.85]],[ax+.002,1.285,0,.045*ft,.055*ft,c,4]];
   if(man===1)R.push([ax+.006,1.23,0,.049*ft,.057*ft,c,4],[ax+.01,1.165,0,.053*ft,.06*ft,c,4],[ax+.008,1.168,0,.03,.03,osc,4]);
   else R.push([ax+.004,1.2,0,.043*ft,.05*ft,c,4],[ax+.004,1.13,0,.043*ft,.046*ft,c,[4,.8,6,.2]],[ax+.004,1.09,.002,.042*ft,.045*ft,c,[4,.25,6,.75]],[ax,1.02,.004,.041*ft,.043*ft,c,6],[ax,.9,.004,.033*ft,.035*ft,c,6],[ax,.885,.004,.02,.02,osc,6]);q.tubo(R,{n:8,min:5,f:p=>{if(man===1&&p[1]<1.25)p[0]+=.002*Math.sin(p[2]*90)}})}
  q.tono=ge_cuero;const pi=[];if(!man)pi.push([ax-.08,1.355,-.012,.038,.042,piel,1],[ax-.034,1.358,-.01,.041*ft,.05*ft,piel,W2],[ax-.006,1.335,-.004,.042*ft,.052*ft,piel,[1,.15,4,.85]],[ax+.002,1.285,0,.041*ft,.05*ft,piel,4]);
  if(man<2)pi.push([ax+.002,1.215,0,.039*ft,.046*ft,piel,4],[ax+.002,1.15,-.002,.037*ft,.042*ft,piel,[4,.88,6,.12]],[ax,1.11,-.002,.035*ft,.04*ft,piel,cw2],[ax,1.07,.002,.038*ft,.042*ft,piel,[4,.12,6,.88]],[ax,.98,.004,.033*ft,.036*ft,piel,6]);
  pi.push([ax,.895,.004,.022*ft,.027*ft,piel,6],[ax,.86,.004,.02*ft,.028*ft,piel,6]);
  /* mano: palma hacia el muslo, dedos algo doblados */const pal=ge_mez(piel,'#e8b090',.12);pi.push([ax,.825,.006,.019,.039,piel,6],[ax-.002,.785,.01,.018,.042,piel,6]);if(B)pi.push([ax-.012,.73,.012,.014,.036,piel,6],[ax-.03,.7,.012,.006,.02,piel,6]);else pi.push([ax-.003,.772,.01,.008,.036,piel,6]);
  q.tubo(pi,{n:7,min:4});
  if(!B)for(let i=0;i<4;i++){const z=.038-i*.0188,l=[.058,.066,.062,.048][i];q.tubo([[ax-.002,.782,z,.0095,.0098,piel,6],[ax-.007,.782-l*.55,z,.0088,.0088,piel,6],[ax-.022,.782-l,z,.006,.0065,pal,6]],{n:3,min:3,g:PI/6,ref:[0,0,1]})}
  q.tubo([[ax-.004,.83,.036,.011,.013,piel,6],[ax-.012,.795,.06,.0105,.011,piel,6],[ax-.02,.762,.064,.006,.006,pal,6]],{n:4,ref:[1,0,0],fijo:!B});
  if(!B&&s<0&&!a.nino&&a.semilla%2)q.tubo([[ax,.885,.004,.0285*ft,.0325*ft,'#3a3f45',6],[ax,.868,.004,.0285*ft,.0325*ft,'#3a3f45',6]],{n:8});
  /* ---- piernas ---- */
  const gz=1+gg*.12+Math.min(0,g)*.12,HM=[0,.45,8,.55],K1=[8,.85,10,.15],K2=[8,.5,10,.5],K3=[8,.15,10,.85],TB=[10,.5,12,.5];
  if(ab!=='falda'){const p=a.pant,cu=mu&&ab==='pantalon'?.9:1;q.tono=(x,y,z)=>1+.05*Math.sin(y*70+x*20)*(ge_ga(y,.47,.08)+ge_ga(y,.1,.07))+(z>.03&&ab==='pantalon'?.05*ge_ga(y,.66,.12):0)-(x<.045?.12*ge_ga(y,.76,.1):0);
   const R=[[hx-.004,.92,0,.06,.07,p,0],[hx-.004,.86,-.002,.076*gz,.092*gz,p,HM],[hx+.002,.78,-.002,.084*gz,.094*gz,p,[0,.1,8,.9]],[hx,.67,.003,.073*gz,.082*gz,p,8]];
   if(ab==='bermuda')R.push([hx,.56,.004,.075*gz,.082*gz,p,[8,.95,10,.05]],[hx,.475,.002,.078*gz,.086*gz,p,K2],[hx,.478,.002,.045,.05,ge_mez(p,'#000000',.5),K2]);
   else R.push([hx,.57,.004,.061*gz*cu,.07*gz*cu,p,K1],[hx,.485,.006,.056*cu,.064*cu,p,K2],[hx,.41,-.003,.055*cu,.063*cu,p,[8,.1,10,.9]],[hx,.24,-.007,.052*cu,.058*cu,p,10],[hx,.05,0,.053*cu,.062*cu,p,[10,.8,12,.2]],[hx,.056,0,.03,.035,'#1c1a1a',12]);
   if(a.lic){/* licra: pegada a la pierna, hasta el tobillo */R.length=0;R.push([hx-.004,.92,0,.06,.07,p,0],[hx-.004,.86,-.002,.074*gz,.09*gz,p,HM],[hx+.001,.78,-.002,.079*gz,.089*gz,p,[0,.1,8,.9]],[hx,.67,.002,.068*gz,.076*gz,p,8],[hx,.57,.003,.055*gz,.061*gz,p,K1],[hx,.485,.006,.049,.055,p,K2],[hx,.44,-.002,.047,.053,p,[8,.2,10,.8]],[hx,.36,-.014,.052*gz,.058*gz,p,10],[hx,.27,-.011,.046*gz,.051*gz,p,10],[hx,.14,-.004,.032,.036,p,10],[hx,.06,0,.032,.037,p,TB])}
   else if(a.cana&&ab==='pantalon'){/* pantalon por dentro de la bota */const h=a.cana,k=R.filter(r=>r[1]>h+.04);k.push([hx,h+.012,-.006,.052*cu,.058*cu,p,10],[hx,h-.03,-.006,.034,.04,p,10]);R.length=0;R.push(...k)}
   q.tubo(R,{n:9,min:a.ro?8:5,fijo:B&&ab!=='pantalon'||a.ro})}
  if(ab!=='pantalon'){q.tono=ge_cuero;const R=ab==='falda'?[[hx,.84,0,.05,.055,piel,HM],[hx,.72,0,.074*gz,.08*gz,piel,8],[hx,.58,.002,.056*gz,.062*gz,piel,K1]]:[[hx,.55,.002,.045,.05,piel,K1]];R.push([hx,.52,.005,.05*gz,.055*gz,piel,[8,.65,10,.35]],[hx,.485,.006,.047,.053,piel,K2],[hx,.44,-.002,.045,.051,piel,[8,.2,10,.8]],[hx,.36,-.014,.05*gz,.056*gz,piel,10],[hx,.27,-.011,.044*gz,.049*gz,piel,10],[hx,.14,-.004,.03,.034,piel,10],[hx,.085,0,.031,.037,piel,TB],[hx,.05,.0,.03,.036,piel,12]);q.tubo(R,{n:8,min:5,fijo:1})}
  /* pie plano */if(a.calz&&typeof ro_calza==='function')return ro_calza(q,a,hx);const ch=a.pie==='chancletas',zc=ch?piel:a.zap,k=ch?.9:1,sue=ch?.016:0,clz=ge_mez(a.zap,'#ffffff',.6);q.tono=ch?ge_cuero:(x,y,z)=>y<.006&&Math.abs(z-.05)<.12&&!a.u?clz:1;
  q.tubo([[hx,.036,-.082,.012,.014],[hx,.05,-.066,.032*k,.048],[hx,.054,-.01,.037*k,.055],[hx+.002,.043,.055,.04*k,.044],[hx+.004,.032,.115,.044*k,.032],[hx+.003,.024,.168,.03*k,.022],[hx,.02,.183,.01,.008]].map((r,i,l)=>[...r,zc,12]).map((r,i,l)=>i&&i<l.length-1?r:(r[3]=r[4]=.001,r)),{n:6,min:5,g:PI/6,fijo:!B,e:2.4,f:p=>{p[1]=Math.max(sue,p[1]+(ch?.008:0))}});
  if(ch){q.tono=null;const S2=[[-.088,.018],[-.06,.035],[.02,.036],[.1,.046],[.155,.04],[.19,.016]].map(([z,w])=>[hx+.002,.008,z,w,.0095,a.zap,12]);q.tubo(S2,{n:6,min:5,e:6,fijo:1});q.cas(1,4,(i,j)=>{const x=(j-.5)*2;return[hx+x*.043,.03+.036*Math.sqrt(1-x*x*.98),.062+i*.03-Math.abs(x)*.02]},a.zap,12)}});
 t.tono=null;if(typeof ro_extra==='function')ro_extra(t,a,{en,pw,pecho,osc,clara});
 if(a.morral){const m=a.morral,m2=ge_mez(m,'#000000',.25);t.tubo([[0,1.0,-.17,.09,.03,m,1],[0,1.02,-.185,.125,.062,m,1],[0,1.17,-.185,.128,.068,m,1],[0,1.31,-.17,.11,.055,m,1],[0,1.36,-.155,.04,.02,m,1]],{n:10,hor:1,e:3});t.tubo([[0,1.04,-.24,.07,.018,m2,1],[0,1.14,-.245,.08,.022,m2,1],[0,1.16,-.235,.05,.01,m2,1]],{n:8,hor:1,e:3});t.par(q=>q.tubo([[ax-.075,1.33,-.13,.02,.006,m2,1],[ax-.075,1.425,-.03,.02,.006,m2,1],[ax-.08,1.34,.095,.02,.006,m2,1],[ax-.075,1.2,.122,.02,.006,m2,1],[ax-.045,1.08,.09,.02,.006,m2,1]],{n:4,ref:[1,0,0],fijo:1}))}
}
/* ---- posturas. A: 13 huesos x (rx,ry,rz) + desplazamiento de cadera (x,y,z) ---- */
const ge_q=[0,1,2,3,4,5,6].map(()=>new T.Quaternion()),ge_w=[0,1,2,3,4,5,6,7].map(()=>new T.Vector3()),ge_e=new T.Euler(),ge_M=new T.Matrix4();
const ge_cic=(u,c,w)=>{let d=Math.abs(u-c);d=Math.min(d,1-d);return Math.exp(-((d/w)**2))};
/* postura suelta: c cadera [rx,ry,rz], p [x,y absoluta,z], t torso, h cabeza, bd/bi brazo derecho/izquierdo [rx,abre,gira], cd/ci codo, md/mi muslo, rd/ri rodilla, plano: pies al ras */
function ge_pos(o){const A=new Float32Array(42),f=(b,v,s=1)=>{if(v===undefined)return;if(!Array.isArray(v))v=[v];A[b*3]=v[0]||0;A[b*3+1]=(v[2]||0)*s;A[b*3+2]=(v[1]||0)*s};if(o.c)A.set(o.c,0);if(o.t)A.set(o.t,3);if(o.h)A.set(o.h,6);f(3,o.bd,-1);f(4,o.bi);f(5,[-(o.cd||0)]);f(6,[-(o.ci||0)]);f(7,o.md,-1);f(8,o.mi);f(9,[o.rd||0]);f(10,[o.ri||0]);for(const[i,m,r]of[[11,7,9],[12,8,10]])A[i*3]=o.plano?-(A[0]+A[m*3]+A[r*3]):.45;const p=o.p||[0,.93,0];A[39]=p[0];A[40]=p[1]-.93;A[41]=p[2];return A}
const GE_PIE={bd:[0,.1],bi:[0,.1],cd:.15,ci:.15,plano:1},GE_SUP={c:[-1.55,0,0],p:[0,.125,-.42],t:[.05,.05,0],h:[.12,.35,0],bd:[-.12,1.25],bi:[.05,.65],cd:.7,ci:1,md:[-.06,.2],mi:[-.72,.2],rd:.14,ri:1.42};
const GE_CAE=[[0,GE_PIE],[.28,{c:[-.25,.15,0],p:[0,.8,-.1],t:[.4,-.1,0],h:[.3,0,0],bd:[-1.3,.7],bi:[-1,.9],cd:.8,ci:.6,md:-.55,mi:-.25,rd:.9,ri:.5,plano:1}],[.6,{c:[-.8,.1,0],p:[0,.24,-.36],t:[.5,0,0],h:[.35,0,0],bd:[.5,.9],bi:[.55,.8],cd:.4,ci:.5,md:-1.25,mi:-1.0,rd:1,ri:.6}],[.82,{c:[-1.5,0,0],p:[0,.13,-.42],t:[0,0,0],h:[-.1,0,0],bd:[-.6,1.3],bi:[-.5,1.1],cd:.6,ci:.7,md:[-.75,.1],mi:[-.95,.15],rd:.6,ri:.9}],[1,GE_SUP]].map(q=>[q[0],ge_pos(q[1])]);
const GE_LEV=[[0,GE_SUP],[.24,{c:[-.75,0,0],p:[0,.13,-.4],t:[.75,.1,0],h:[.2,.1,0],bd:[.75,.35],bi:[-.3,.2],cd:.15,ci:.5,md:[-.7,.12],mi:[-1.25,.15],rd:.7,ri:1.7}],[.5,{c:[.3,.1,0],p:[0,.5,-.24],t:[.45,0,0],h:[.1,0,0],bd:[-.75,.15],bi:[-.9,.1],cd:.15,ci:.7,md:[-.25,.08],mi:[-1.75,.1],rd:1.75,ri:1.5}],[.76,{c:[.4,0,0],p:[0,.72,-.12],t:[.4,0,0],h:[-.2,0,0],bd:[-.75,.1],bi:[-.8,.12],cd:.3,ci:.35,md:[-1.05,.06],mi:[-1.2,.08],rd:1.2,ri:1.35,plano:1}],[1,GE_PIE]].map(q=>[q[0],ge_pos(q[1])]);
const GE_VUE=[[0,{p:[0,.93,0],t:[.12,0,0],bd:[-1.1,.2],bi:[-1.1,.2],cd:.5,ci:.5,md:[-1.15,.3],mi:[-1.15,.3],rd:1.25,ri:1.25}],[.16,{c:[.55,.1,.1],p:[0,1.2,0],t:[.2,0,0],h:[-.5,0,0],bd:[-2.2,.5],bi:[-1.9,.7],cd:.4,ci:.6,md:[-.3,.2],mi:[-.8,.35],rd:.6,ri:1.1}],[.4,{c:[2,.45,.2],p:[0,1.75,-.1],t:[-.1,.2,0],h:[-.35,.2,0],bd:[-2.5,.7],bi:[-1.2,1.3],cd:.2,ci:.9,md:[.35,.25],mi:[-.6,.4],rd:.9,ri:.35}],[.62,{c:[3.7,.3,.1],p:[0,1.1,-.25],t:[.4,-.1,0],h:[.4,0,0],bd:[-1.2,1.3],bi:[-2.3,.8],cd:.9,ci:.3,md:[-.7,.3],mi:[-.1,.3],rd:.5,ri:1.1}],[.76,{c:[4.6,0,0],p:[0,.15,-.4],t:[.1,0,0],h:[.35,0,0],bd:[-.5,1.4],bi:[-.8,1.1],cd:.3,ci:.8,md:[-1.1,.25],mi:[-.8,.3],rd:.7,ri:.5}],[.86,{c:[4.68,.05,.05],p:[0,.25,-.42],t:[.05,0,0],h:[-.1,.1,0],bd:[-.4,1.2],bi:[-.4,.9],cd:.8,ci:.9,md:[-.35,.25],mi:[-.7,.25],rd:.3,ri:1.1}],[1,{...GE_SUP,c:[2*PI-1.55,0,0]}]].map(q=>[q[0],ge_pos(q[1])]);
function ge_clave(K,k,A){k=cl(k,0,1);let i=1;while(i<K.length-1&&k>K[i][0])i++;const[p,a]=K[i-1],[q,b]=K[i],t=(k-p)/(q-p),e=K===GE_VUE&&i<4?t:ss(t);for(let j=0;j<42;j++)A[j]=a[j]+(b[j]-a[j])*e}
function gePersona(o={}){
 const a=ge_aspecto(o),{ax,hx,mu,may,esc}=a,g=new T.Group(),d=new T.Group(),som=ge_sombra(.34*esc,.3*esc);g.add(som,d);d.scale.setScalar(esc);
 const REP=[[0,.93,0],[0,1.02,0],[0,1.475,-.004],[-ax,1.33,-.004],[ax,1.33,-.004],[-ax,1.11,0],[ax,1.11,0],[-hx,.895,0],[hx,.895,0],[-hx,.485,0],[hx,.485,0],[-hx,.078,0],[hx,.078,0]],L1=.22,L2=.25,M1=.41,M2=.407;
 const {semilla:_s,...llave}=a,geo=ge_geoP(JSON.stringify(llave)+(a.semilla%6),a);
 const H=REP.map((r,i)=>{const b=new T.Bone(),p=GE_PADRE[i];b.position.set(...(p<0?r:r.map((v,k)=>v-REP[p][k])));return b});H.forEach((b,i)=>GE_PADRE[i]<0?d.add(b):H[GE_PADRE[i]].add(b));H[2].scale.setScalar(a.cab);
 const malla=new T.SkinnedMesh(geo,ge_mp);malla.bind(new T.Skeleton(H,REP.map(r=>new T.Matrix4().makeTranslation(-r[0],-r[1],-r[2]))),new T.Matrix4());d.add(malla);
 const A=new Float32Array(42),B=new Float32Array(42);let listo=false,tu=0,sen=false,fase=0,fu=null;const sem=(a.semilla%628)/100,lado=a.semilla&8?1:-1;
 /* aplica A; suave: se acerca en ~0,1 s para que caminar, parar y correr se enlacen */
 const pinta=suave=>{let k=1;if(suave){const n=performance.now(),dt=(n-tu)/1000;tu=n;k=listo&&dt<.25?1-Math.exp(-dt*13):1;listo=true}else listo=false;for(let i=0;i<42;i++)B[i]+=(A[i]-B[i])*k;for(let i=0;i<13;i++)H[i].rotation.set(B[i*3],B[i*3+1],B[i*3+2]);H[0].position.set(B[39],.93+B[40],B[41]);return g};
 const eu=(q,X,b)=>q.setFromEuler(ge_e.set(X[b*3],X[b*3+1],X[b*3+2],'XYZ'));
 /* cinematica inversa: mano o pie (i: 0 = derecha -x, 1 = izquierda +x) hacia un punto del cuerpo, con el codo/rodilla hacia "polo" */
 const alcanza=(X,pierna,i,t,polo,pr=0,py=0)=>{const b=(pierna?7:3)+i,c=b+2,l1=pierna?M1:L1,l2=pierna?M2:L2,[qp,qt,q1,q2]=ge_q,[P,V,D,U,Z,Y,Xv]=ge_w;eu(qp,X,0);P.set(X[39],.93+X[40],X[41]);if(!pierna){V.set(REP[1][0]-REP[0][0],REP[1][1]-REP[0][1],0).applyQuaternion(qp);P.add(V);qp.multiply(eu(qt,X,1))}const p0=REP[pierna?0:1];V.set(REP[b][0]-p0[0],REP[b][1]-p0[1],REP[b][2]-p0[2]).applyQuaternion(qp);P.add(V);
  D.set(t[0]-P.x,t[1]-P.y,t[2]-P.z);const L=cl(D.length(),.08,l1+l2-.002);D.normalize();V.set(...polo);V.addScaledVector(D,-V.dot(D)).normalize();const ca=(l1*l1+L*L-l2*l2)/(2*l1*L),sa=Math.sqrt(Math.max(0,1-ca*ca));U.copy(D).multiplyScalar(ca).addScaledVector(V,sa);Z.copy(V).multiplyScalar(ca).addScaledVector(D,-sa);if(!pierna)Z.negate();Y.copy(U).negate();Xv.crossVectors(Y,Z);ge_M.makeBasis(Xv,Y,Z);q1.setFromRotationMatrix(ge_M);const fx=PI-Math.acos(cl((l1*l1+l2*l2-L*L)/(2*l1*l2),-1,1));
  q2.copy(qp).invert().multiply(q1);ge_e.setFromQuaternion(q2,'XYZ');X[b*3]=ge_e.x;X[b*3+1]=ge_e.y;X[b*3+2]=ge_e.z;X[c*3]=pierna?fx:-fx;X[c*3+1]=X[c*3+2]=0;
  if(pierna){q2.setFromEuler(ge_e.set(fx,0,0,'XYZ'));q1.multiply(q2);q1.invert().multiply(q2.setFromEuler(ge_e.set(pr,py,0,'YXZ')));ge_e.setFromQuaternion(q1,'XYZ');X[(c+2)*3]=ge_e.x;X[(c+2)*3+1]=ge_e.y;X[(c+2)*3+2]=ge_e.z}};
 /* que nada atraviese el piso: sube la cadera lo necesario */
 const apoya=(exacto)=>{let m=9;const Q=[],V=[];for(let i=0;i<13;i++){const p=GE_PADRE[i],q=new T.Quaternion();eu(q,A,i);const v=new T.Vector3();if(p<0)v.set(A[39],.93+A[40],A[41]);else{v.set(...REP[i].map((x,k)=>x-REP[p][k])).applyQuaternion(Q[p]).add(V[p]);q.premultiply(Q[p])}Q[i]=q;V[i]=v;const pt=(x,y,z,r)=>{m=Math.min(m,v.y+ge_w[7].set(x,y,z).applyQuaternion(q).y-r)};if(i===0)pt(0,-.02,-.02,.1);else if(i===1)pt(0,.24,-.03,.09);else if(i===2)pt(0,.12,-.01,.1);else if(i===5||i===6){pt(0,0,0,.04);pt(0,-.38,0,.025)}else if(i===9||i===10)pt(0,0,0,.055);else if(i>10){pt(0,-.077,-.08,0);pt(0,-.077,.16,0)}}if(m<0||exacto)A[40]-=m};
 const base=()=>{A.fill(0);A[11]=-.1;A[14]=.1;A[15]=A[18]=-.16};
 g.cuerpo=d;g.brazos=[H[3],H[4]];g.piernas=[H[7],H[8]];g.cabeza=H[2];g.huesos=H;g.aspecto=a;
 g.anda=(f,v=1)=>{if(sen)return g;if(v<.06)return g.quieto(f);const r=ss((v-2.2)/2.6),df=fu===null?0:f-fu,st=(1.05+.35*v)*esc;if(fu===null||df<0||df>1.6)fase=f;else fase+=df*2*PI/st/2.5;fu=f;base();
  const am=cl(.55+.4*v,.55,1),L=(x,y)=>x+(y-x)*r;let mn=9;const cL=Math.cos(fase+PI),sL=Math.sin(fase+PI),lean=L(.02+(may?.06:0),.12);
  A[0]=lean;A[1]=-.11*cL*am;A[2]=.045*sL*(mu?1.7:1);A[39]=.018*sL*(1-r);A[3]=L(.03+(may?.16:0),.12);A[4]=L(.21,.36)*cL*am;A[5]=-A[2]*1.15;A[6]=-(A[0]+A[3])*.8;A[7]=-(A[1]+A[4])*.85;A[8]=-(A[2]+A[5])*.5;
  for(let i=0;i<2;i++){const ph=fase+(i?PI:0),c=Math.cos(ph),u=(ph/(2*PI)%1+1)%1,h=L(.08+.39*am*c,.3+.66*c),k=L(.07+.2*ge_cic(u,.13,.08)+.98*am*ge_cic(u,.74,.12),.32+.2*ge_cic(u,.14,.1)+1.5*ge_cic(u,.74,.15)),F=L(.62*am*ge_cic(u,.63,.08)-.2*ge_cic(u,.98,.05),.85*ge_cic(u,.6,.14)-.05);
   A[21+i*3]=-h-lean*.5;A[21+i*3+1]=-A[1]*.7;A[21+i*3+2]=-A[2]+(i?1:-1)*.012;A[27+i*3]=k;const ta=lean-h-lean*.5;A[33+i*3]=F-(ta+k);const y=-.035-M1*Math.cos(ta)-M2*Math.cos(ta+k);for(const z of[-.08,.14])mn=Math.min(mn,y-.077*Math.cos(F)-z*Math.sin(F));
   const s=i?1:-1;A[9+i*3]=L(.4*am,.85)*c+L(.02,.12);A[9+i*3+2]=s*L(.1+(a.g>0?.06:0),.13);A[9+i*3+1]=s*L(0,-.25);A[15+i*3]=-L(.2+.17*(1-c)*am,1.5-.25*c)}
  A[40]=-mn-.93+r*.05*(.5+.5*Math.cos(2*fase+.9));return pinta(1)};
 g.quieto=(t=0)=>{if(sen)return g;fu=null;base();const q=Math.sin(t*.21+sem),w=lado*cl(q*3.2,-1,1),re=Math.sin(t*1.5+sem),hw=Math.abs(w);A[39]=.032*w;A[2]=.055*w;A[1]=.08*w;A[40]=-.014-(may?.012:0);A[3]=.02+.012*re+(may?.17:0);A[5]=-.07*w;A[4]=-.05*w;A[0]=may?.05:-.01;const mi=Math.sin(t*.33+sem*3);A[6]=-(A[0]+A[3])*.8+.03*Math.sin(t*.5+sem);A[7]=.32*mi*mi*mi;A[8]=.02*w;
  for(let i=0;i<2;i++){const s=i?1:-1,libre=ss(-s*w);alcanza(A,1,i,[s*(.092+.035*libre),.078,.055*libre-.012],[s*(.22+.25*libre),0,1],0,s*(.12+.22*libre));A[9+i*3]=.03-.012*re;A[9+i*3+2]=s*(.105+.014*re+(a.g>0?.07:0))-A[5]*.6;A[15+i*3]=-.2-.04*Math.sin(t*.7+i*2+sem)}
  if(a.semilla%3===1){const i=lado>0?1:0,s=i?1:-1;alcanza(A,0,i,[s*(.175+Math.max(0,a.g)*.05)+A[39],1.0,-.035],[s,0,-.55])}return pinta(1)};
 /* encima de la postura actual: mezcla angulos en los huesos */
 const mez=(b,x,y,z,w)=>{const r=H[b].rotation;r.set(r.x+(x-r.x)*w,r.y+(y-r.y)*w,r.z+(z-r.z)*w)};
 g.golpe=k=>{k=cl(k,0,1);const w=ss(k/.15)*ss((1-k)/.3),e=ge_ga(k,.42,.15);if(!w)return g;mez(3,-.6-.98*e,0,-.12+.2*e,w);mez(5,-2.05*(1-e)-.05,0,0,w);mez(4,-.75,0,.15,w);mez(6,-1.9,0,0,w);H[1].rotation.y+=w*(.62*e-.25);H[1].rotation.x+=.12*w*e;H[2].rotation.y-=w*(.55*e-.2);return g};
 g.saluda=k=>{k=cl(k,0,1);const w=ss(k*5)*ss((1-k)*5);if(!w)return g;mez(3,-.35,0,-2.15,w);mez(5,-.5,0,-.6+.38*Math.sin(k*20),w);H[2].rotation.z-=.08*w;H[2].rotation.x-=.05*w;return g};
 g.grita=(k,donde='boca')=>{k=cl(k,0,1);const w=ss(k*6)*ss((1-k)*5);if(!w)return g;const X=new Float32Array(42);for(let i=0;i<13;i++){const r=H[i].rotation;X[i*3]=r.x;X[i*3+1]=r.y;X[i*3+2]=r.z}X[39]=H[0].position.x;X[40]=H[0].position.y-.93;X[41]=H[0].position.z;const ca=donde==='cabeza',z0=X[41]+Math.sin(X[0]+X[3])*.4,y0=X[40];
  for(let i=0;i<2;i++){const s=i?1:-1;alcanza(X,0,i,ca?[s*.135,1.585+y0,.03+z0]:[s*.1,1.475+y0,.13+z0],ca?[s,-.1,.35]:[s*.75,-1,.15]);const b=3+i;mez(b,X[b*3],X[b*3+1],X[b*3+2],w);mez(b+2,X[(b+2)*3],0,0,w)}H[1].rotation.x+=w*(ca?.1:-.06+.04*Math.sin(k*30));H[2].rotation.x+=w*(ca?.12:-.12);return g};
 g.postura=o=>{const P=ge_pos(o);A.set(P);if(o.p)A[40]=P[40];apoya(true);fu=null;return pinta(0)};
 /* manos a puntos del cuerpo (muñeca): d derecha (-x), i izquierda (+x), o null; w peso; cab baja la cabeza */
 g.manos=(d,i,w=1,cab=0)=>{const X=new Float32Array(42);for(let k=0;k<13;k++){const r=H[k].rotation;X[k*3]=r.x;X[k*3+1]=r.y;X[k*3+2]=r.z}X[39]=H[0].position.x;X[40]=H[0].position.y-.93;X[41]=H[0].position.z;[d,i].forEach((t,k)=>{if(!t)return;const s=k?1:-1;alcanza(X,0,k,t,[s*.55,-1,-.25]);const b=3+k;mez(b,X[b*3],X[b*3+1],X[b*3+2],w);mez(b+2,X[(b+2)*3],0,0,w)});H[2].rotation.x+=cab*w;return g};
 /* en moto: true = maneja, 'atras' = parrillero */
 let po=null;/* postura segun la moto (29-vehiculos-modelos.js): manos, pies e inclinacion respecto al asiento */
 const montado=(gi=0)=>{base();const at=sen==='atras',e=1/esc,p=po||{},T_=p.t===undefined?.17:p.t,pi=p.pie||[.165,.45,at?.02:.13],ma=p.mano||[.285,1.1,.35],ej=p.eje||.52;A[0]=at?.02:.02+T_*.24;A[3]=at?.06:T_+(may?.05:0);A[6]=-(A[0]+A[3])*.7;A[40]=(.93-(1-esc)*.13)*e-.93;A[41]=-.05;for(let i=0;i<2;i++){const s=i?1:-1;alcanza(A,1,i,[s*pi[0]*e,pi[1]*e,pi[2]*e],[s*(p.ro||.42),.35,1],.02,s*.12);if(at)alcanza(A,0,i,[s*.2*e,1.0*e,.3*e],[s,-.25,-.5]);else{const c=Math.cos(gi),n=Math.sin(gi),x=s*ma[0],z=ma[2]-ej;alcanza(A,0,i,[(x*c+z*n)*e,ma[1]*e,(ej+z*c-x*n)*e],[s*.8,-.45,-.45])}}return pinta(0)};
 if(a.alz)d.position.y=a.alz;
 g.monta=p=>{po=p||null;if(sen)montado();return g};
 g.sentado=q=>{sen=q||false;g.modo=sen;if(!q)po=null;som.visible=!q;if(a.alz)d.position.y=q?0:a.alz;if(q)return montado();base();return pinta(0)};
 g.manubrio=x=>{if(sen===true||sen&&sen!=='atras')montado(x);return g};
 const tira=(K,k,ex)=>{som.visible=true;ge_clave(K,k,A);apoya(ex);const l=Math.abs(Math.sin(A[0]));som.scale.set((.34+.12*l)*esc,1,(.3+.5*l)*esc);som.position.z=-.35*l*esc;fu=null;return pinta(0)};
 g.cae=k=>{if(k<=0){som.scale.set(.34*esc,1,.3*esc);som.position.z=0}return tira(GE_CAE,k)};
 g.vuela=(k,alto=.7)=>{ge_clave(GE_VUE,k,A);const u=cl(k/.76,0,1);A[40]+=(alto-.7)*4*u*(1-u);const f=A[40];tira(GE_VUE,k);A[40]=f;apoya();return pinta(0)};
 g.levanta=k=>{tira(GE_LEV,k,true);if(k>=1){som.scale.set(.34*esc,1,.3*esc);som.position.z=0}return g};
 base();pinta(0);return g}
const ge_geoP=(k,a)=>ge_cache[k]||(ge_cache[k]=(t=>{if(a.marca)t.V=[];ge_cuerpo(t,a);return t.fin()})(new GeTaller(true)));
/* cuerpo listo sin armar la persona: hacer la malla de uno nuevo tarda, y en plena marcha se siente. ge_listo dice si ya esta */
const ge_llave=o=>{const a=ge_aspecto(o),{semilla:_s,...l}=a;return[JSON.stringify(l)+(a.semilla%6),a]},ge_listo=o=>!!ge_cache[ge_llave(o)[0]],ge_prep=o=>{const q=ge_llave(o);if(ge_cache[q[0]])return false;ge_geoP(q[0],q[1]);return true};
/* ---- motos y carros: los modelos viven en 29-vehiculos-modelos.js ---- */
function geMoto(color,o){return vh_moto(color,o)}
function geCarro(t,color,o){return vh_carro(t,color,o)}
/* ---- objetos ---- */
const ge_ml=(k,f)=>ge_m(k,t=>t.lista(f()));
function ge_tb(a,b,r0,r1=r0,n=6){const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),g=new T.CylinderGeometry(r1,r0,L,ge_n(n,4),1);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())));g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);return g}
const geCarton=()=>new T.Group().add(ge_ml('carton',()=>[[box(.42,.02,.78),'#c79c62',0,0,0,0,0,0,1],[box(.13,.02,.76),'#b98c52',.26,-.045,0,0,0,-.6,1],[box(.13,.02,.76),'#b98c52',-.26,-.045,0,0,0,.6,1],[box(.44,.006,.07),'#e6cb98',0,.013,0,0,0,0,1]]));
const geCaja=()=>new T.Group().add(ge_ml('caja',()=>[[box(.46,.34,.4),'#2f7fa8',0,.17,0,0,0,0,1],[box(.5,.07,.44),'#ffffff',0,.375,0,0,0,0,1],[box(.16,.04,.05),'#d8342b',0,.42,0,0,0,0,1],[box(.47,.05,.41),'#ffffff',0,.1,0,0,0,0,1]]));
const gePico=()=>new T.Group().add(ge_ml('pico',()=>[[box(.95,1.5,.55),'#d8342b',0,.75,0,0,0,0,1],[box(.99,.06,.59),'#ffc928',0,1.5,0,0,0,0,1],[box(.99,.06,.59),'#ffc928',0,.03,0,0,0,0,1],...[-1,1].flatMap(s=>[[cyl(.35,.35,.04,16).rotateX(Math.PI/2),'#1d2a3a',0,.47,s*.28],[cyl(.25,.18,.05,14).rotateX(s*Math.PI/2),'#4a5058',0,.47,s*.295],[ge_bola(.09,.09,.05,8,5),'#c4cace',0,.47,s*.31],[box(.7,.2,.03),'#ffc928',0,1.3,s*.28,0,0,0,1],[cyl(.13,.13,.04,12).rotateX(Math.PI/2),'#1d2a3a',-.24,1.02,s*.28],[cyl(.13,.13,.04,12).rotateX(Math.PI/2),'#1d2a3a',.24,1.02,s*.28],[ge_bola(.05,.05,.03,6,4),'#c4cace',-.24,1.02,s*.305],[ge_bola(.05,.05,.03,6,4),'#c4cace',.24,1.02,s*.305]])]));
const geMango=()=>new T.Group().add(ge_ml('mango',()=>[[ge_bola(.13,.17,.12,10,8),'#f6a21e',0,.17,0,0,0,.25],[ge_bola(.1,.11,.1,8,6),'#e4572e',.045,.2,.03,0,0,.25],[cyl(.012,.012,.06,5),'#5a3d22',-.04,.35,0],[ge_bola(.09,.012,.035,7,4),'#3f8f45',.05,.36,0,0,.3,.3]]));
const geCarrito=()=>new T.Group().add(ge_sombra(1,.75),ge_ml('carrito',()=>{const p=[[box(1.5,.62,.75),'#ffffff',0,.78,0,0,0,0,1],[box(1.54,.2,.79),'#d8342b',0,.62,0,0,0,0,1],[box(1.66,.06,.9),'#c4cace',0,1.12,0,0,0,0,1],[box(.9,.2,.02),'#ffc928',0,.86,.39,0,0,0,1],[cyl(.025,.025,1.35,6),'#9aa3a6',-.55,1.75,0]];for(let i=0;i<8;i++)p.push([new T.ConeGeometry(1.15,.42,2,1,true,i*Math.PI/4,Math.PI/4),i%2?'#ffffff':'#d8342b',-.0,2.42,0,0,0,0,1]);p.push([ge_tb([-.55,2.3,0],[0,2.5,0],.02,.02),'#9aa3a6']);
 [['#8e1f4f',-.35],['#f08a2c',0],['#f3d14e',.35]].forEach(([c,x])=>p.push([cyl(.13,.12,.34,10),c,x,1.32,-.08],[cyl(.135,.135,.05,10),'#ffffff',x,1.51,-.08]));for(let i=0;i<4;i++)p.push([cyl(.05,.038,.12,8),['#8e1f4f','#f08a2c','#ffffff','#f3d14e'][i],-.3+i*.15,1.21,.28]);
 for(const s of[-1,1])p.push([new T.TorusGeometry(.27,.035,5,14).rotateY(Math.PI/2),'#1b1c1f',s*.78,.3,0],[box(.02,.5,.03),'#c4cace',s*.78,.3,0,0,0,0,1],[box(.02,.03,.5),'#c4cace',s*.78,.3,0,0,0,0,1]);p.push([ge_tb([.75,.95,-.3],[1.1,1.05,-.3],.02,.02),'#26282c'],[ge_tb([.75,.95,.3],[1.1,1.05,.3],.02,.02),'#26282c'],[ge_tb([1.1,1.05,-.32],[1.1,1.05,.32],.024,.024),'#26282c']);return p}));
