/* ---- NOCHE, parte 1: luz (no_, NCH). La parte 2 (ciclo, reloj, vida y sonidos) esta en 79-noche.js ----
 Una sola cuenta para todo lo que recibe luz (Lambert): de dia un "si" que no entra; de noche tine la luz del sol y del cielo, y suma los postes, el faro y la sirena.
 Los postes NO son luces de Three: se pintan en un cuadro de 256x256 alrededor del jugador (NCH.tx: rgb = luz, a = altura del piso) y el sombreador lo lee una vez.
 no_foco(x,y,z,[r,g,b],radio,fuerza,k): anota un bombillo. k: 0 solo mancha de luz, 1 farol bajo, 2 poste alto (lleva haz), 3 lucecita (solo se ve el punto). Se puede llamar cuantas veces sea: no se repite.
 NCH.t: 0 = de dia, 1 = de noche cerrada. Solo la escena del pueblo (S) se oscurece: los minijuegos con escena propia quedan igual. */
const NCH={t:0,lz:0,SOD:[1,.56,.20],CAL:[1,.68,.34],LED:[1,.90,.74],L:[],K:new Set(),C:new Map(),ver:0,
 P:{x:0,y:.5,z:0,w:0},/* noche, corte de ventanas, fuerza de las luces, libre */
 R:{x:0,y:0,z:1/512,w:1/512},S:{x:1,y:1,z:1},I:{x:1,y:1,z:1},
 F:{x:0,y:0,z:0,w:0},D:{x:0,y:0,z:1},Z:{x:0,y:0,z:0,w:0},Zc:{x:1,y:0,z:0},
 B:{x:0,y:0,z:-1,w:-1},Bc:{x:0,y:1,z:0,w:0},
 ci:{n1:{value:new T.Color(.66,.79,.85)},n2:{value:new T.Color(.235,.475,.70)},n3:{value:new T.Color(.30,.19,.06)},n4:{value:new T.Color(1,.85,.6)},n5:{value:new T.Color(1,1,1)},nl:{value:new T.Vector3(-.5,.62,-.6).normalize()},ns:{value:0}}};
const NO_N=256,no_px=new Uint8Array(NO_N*NO_N*4),no_ac=new Float32Array(NO_N*NO_N*4);
NCH.tx=new T.DataTexture(no_px,NO_N,NO_N,T.RGBAFormat);NCH.tx.minFilter=NCH.tx.magFilter=T.LinearFilter;NCH.tx.needsUpdate=true;NCH.tx.clone=()=>NCH.tx;
{const L=T.ShaderLib.lambert,U=L.uniforms;for(const[k,v]of[['nP','P'],['nR','R'],['nS','S'],['nI','I'],['nF','F'],['nD','D'],['nZ','Z'],['nZc','Zc'],['nB','B'],['nBc','Bc'],['nM','tx']])U[k]={value:NCH[v]};
 L.vertexShader=L.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vNo;').replace('#include <project_vertex>',`#include <project_vertex>
 {vec4 q=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 q=instanceMatrix*q;
 #endif
 vNo=(modelMatrix*q).xyz;}`);
 L.fragmentShader=L.fragmentShader.replace('#include <common>',`#include <common>
 uniform vec4 nP,nR,nF,nZ,nB,nBc;uniform vec3 nS,nI,nD,nZc;uniform sampler2D nM;varying vec3 vNo;vec3 nE=vec3(0.),nCi=vec3(1.);float nV=0.;`)
 .replace('vec3 outgoingLight =',`if(nP.x>0.){
  vec2 b=vNo.xz-nB.xy;b=abs(vec2(b.x*nBc.y-b.y*nBc.x,b.x*nBc.x+b.y*nBc.y));
  float en=step(b.x,nB.z)*step(b.y,nB.w)*step(nBc.z,vNo.y)*step(vNo.y,nBc.w);
  if(en<.5){vec4 k=texture2D(nM,(vNo.xz-nR.xy)*nR.zw);float h=vNo.y-(k.a*50.-12.);
   vec3 lu=k.rgb*k.rgb;lu*=2.1*nP.z*(1.-smoothstep(3.5,8.5,h))/(1.+dot(lu,vec3(.55)));
   if(nF.w>0.){vec3 v=vNo-nF.xyz;float d=length(v)+.01,c=dot(v,nD)/d;lu+=vec3(1.,.93,.78)*(nF.w*smoothstep(.70,.985,c)*smoothstep(.4,3.,d)/(1.+d*d*.0045));}
   if(nZ.w>0.){vec3 v=vNo-nZ.xyz;float d=dot(v,v);lu+=nZc*(nZ.w/(1.+d*.05));}
   reflectedLight.directDiffuse=reflectedLight.directDiffuse*nS+diffuseColor.rgb*lu;
   reflectedLight.indirectDiffuse*=nI;
   #ifdef USE_SKINNING
   reflectedLight.indirectDiffuse*=1.+.85*nP.x;
   #endif
   #ifdef LETR
   nE=diffuseColor.rgb*.62*nP.z;
   #endif
   totalEmissiveRadiance+=nE;nCi=mix(vec3(1.),nI*.8,nP.x);
  }else if(nV>.5&&(b.x>nB.z-.6||b.y>nB.w-.6)){/* por dentro, la ventana da a la noche */reflectedLight.directDiffuse*=.10;reflectedLight.indirectDiffuse*=.14;}
 }
 vec3 outgoingLight =`)}
/* matH: sus avisos usan nE sin saber de la noche; el "if" de arriba decide */
/* la noche solo existe mientras se dibuja el pueblo */
S.onBeforeRender=()=>{NCH.P.x=NCH.t};S.onAfterRender=()=>{NCH.P.x=0};
/* ---- bombillos ---- */
function no_foco(x,y,z,c,r,f=1,k=1){const q=Math.round(x*2)+'_'+Math.round(z*2)+'_'+Math.round(y);if(NCH.K.has(q))return;NCH.K.add(q);const L={x,y,z,c,r,f,k,s:alt(x,z)};NCH.L.push(L);NCH.ver++;const e=(Math.floor(x/64)+500)*1000+Math.floor(z/64)+500,C_=NCH.C.get(e);C_?C_.push(L):NCH.C.set(e,[L])}
const no_focoF=(F,a,y,b,c,r,f,k)=>{const p=F.w(a,b);no_foco(p[0],F.y0+y,p[1],c,r,f,k)};
function no_cerca(x,z,R,fn){for(let i=Math.floor((x-R)/64);i<=Math.floor((x+R)/64);i++)for(let j=Math.floor((z-R)/64);j<=Math.floor((z+R)/64);j++){const L=NCH.C.get((i+500)*1000+j+500);if(L)for(let k=0;k<L.length;k++)fn(L[k])}}
/* pinta el cuadro de luces con centro en (x,z); u = metros por pixel */
const no_m={x:1e9,z:1e9,u:0,ver:-1};
function no_pinta(x,z,u){const N=NO_N,q=u*8;x=Math.round(x/q)*q;z=Math.round(z/q)*q;if(no_m.x===x&&no_m.z===z&&no_m.u===u&&no_m.ver===NCH.ver)return;Object.assign(no_m,{x,z,u,ver:NCH.ver});const x0=x-N*u/2,z0=z-N*u/2,A_=no_ac,D=no_px;A_.fill(0);
 no_cerca(x,z,N*u/2+20,L=>{if(L.k===3&&u<3)return;const R_=Math.max(L.r,u*2.2),f=L.f*(L.r<R_?L.r/R_:1),cx=(L.x-x0)/u-.5,cz=(L.z-z0)/u-.5,r=R_/u,i0=Math.max(1,Math.ceil(cx-r)),i1=Math.min(N-2,Math.floor(cx+r)),j0=Math.max(1,Math.ceil(cz-r)),j1=Math.min(N-2,Math.floor(cz+r)),c=L.c,s=L.s+12;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const dx=(i-cx)/r,dz=(j-cz)/r;let d=1-dx*dx-dz*dz;if(d<=0)continue;d*=d*f*.5;const e=(j*N+i)*4;A_[e]+=c[0]*d;A_[e+1]+=c[1]*d;A_[e+2]+=c[2]*d;A_[e+3]+=s*d}});
 for(let e=0;e<A_.length;e+=4){const r=A_[e],g=A_[e+1],b=A_[e+2],w=A_[e+3];if(w<=0){D[e]=D[e+1]=D[e+2]=0;continue}D[e]=r>1?255:Math.sqrt(r)*255;D[e+1]=g>1?255:Math.sqrt(g)*255;D[e+2]=b>1?255:Math.sqrt(b)*255;D[e+3]=0}
 /* altura del piso: promedio pesado; se corre un pixel hacia afuera para que el borde no invente alturas */
 no_cerca(x,z,N*u/2+20,L=>{if(L.k===3&&u<3)return;const r=Math.max(L.r,u*2.2)/u+1.5,cx=(L.x-x0)/u-.5,cz=(L.z-z0)/u-.5,h=cl((L.s+12)/50*255,0,255)|0,i0=Math.max(0,Math.ceil(cx-r)),i1=Math.min(N-1,Math.floor(cx+r)),j0=Math.max(0,Math.ceil(cz-r)),j1=Math.min(N-1,Math.floor(cz+r));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const e=(j*N+i)*4+3;if(D[e]<h)D[e]=h}});
 NCH.R.x=x0;NCH.R.y=z0;NCH.R.z=NCH.R.w=1/(N*u);NCH.tx.needsUpdate=true}
/* ---- lo que brilla en el aire: halos de los bombillos, luces de los vehiculos, haces y manchas del piso. Cuatro llamadas de dibujo, y solo de noche ---- */
let no_mp=null;const no_uf={fn:{value:1},ff:{value:2},k:{value:1},al:{value:400},mx:{value:60}};
const no_matP=()=>new T.ShaderMaterial({uniforms:no_uf,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:'attribute vec3 c;attribute float t;uniform float fn,ff,k,al,mx;varying vec3 v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float d=length(m.xyz);m.xyz*=1.-min(.35/d,.5);gl_Position=projectionMatrix*m;float s=t*al/max(d,1.);gl_PointSize=clamp(s,2.2,mx);v=c*k*(1.-smoothstep(fn,ff,d))*smoothstep(.6,3.,d)*min(1.,s/1.6+.12);}',
 fragmentShader:'varying vec3 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-d);gl_FragColor=vec4(v*(a*a*a*.75+smoothstep(.30,.12,d)*.9),1.);}'});
function no_puntos(n){const g=new T.BufferGeometry(),P=new T.BufferAttribute(new Float32Array(n*3),3),K_=new T.BufferAttribute(new Float32Array(n*3),3),t=new T.BufferAttribute(new Float32Array(n),1);P.usage=K_.usage=T.DynamicDrawUsage;g.setAttribute('position',P);g.setAttribute('c',K_);g.setAttribute('t',t);g.setDrawRange(0,0);const m=new T.Points(g,no_mp||(no_mp=no_matP()));m.frustumCulled=false;m.matrixAutoUpdate=false;m.renderOrder=12;m.visible=false;m.n=0;m.max=n;m.name='noche';
 m.pon=(x,y,z,r,g_,b,s)=>{if(m.n>=m.max)return;const i=m.n++,a=P.array,c=K_.array;a[i*3]=x;a[i*3+1]=y;a[i*3+2]=z;c[i*3]=r;c[i*3+1]=g_;c[i*3+2]=b;t.array[i]=s};m.sube=()=>{g.setDrawRange(0,m.n);P.needsUpdate=K_.needsUpdate=t.needsUpdate=true};S.add(m);return m}

