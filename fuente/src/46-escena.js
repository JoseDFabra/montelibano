/* ---- escena de cine: el cobro del cobradiario (cuaderno, lapiz y billetes) ---- */
let ESC=null,CUAD=null;
function utileria(){if(CUAD)return CUAD;const k=document.createElement('canvas');k.width=256;k.height=352;const tx=new T.CanvasTexture(k),bas=c=>new T.MeshBasicMaterial({color:c}),cu=new T.Group();
 cu.add(new T.Mesh(box(.155,.012,.215),new T.MeshLambertMaterial({color:'#b3261e'})));const h=new T.Mesh(new T.PlaneGeometry(.146,.204).rotateX(-PI/2).rotateY(PI),new T.MeshBasicMaterial({map:tx}));h.position.y=.0075;cu.add(h);
 for(let i=0;i<11;i++){const a=new T.Mesh(new T.TorusGeometry(.007,.0014,5,8).rotateY(PI/2),bas('#3a3f45'));a.position.set(-.065+i*.013,.004,.107);cu.add(a)}
 const la=new T.Group(),p=new T.Mesh(cyl(.0042,.0042,.13,6),new T.MeshLambertMaterial({color:'#f2b01e'}));p.position.y=.085;const q=new T.Mesh(new T.ConeGeometry(.0042,.02,6).rotateX(PI),new T.MeshLambertMaterial({color:'#e8c79a'}));q.position.y=.01;const r=new T.Mesh(cyl(.0044,.0044,.012,6),new T.MeshLambertMaterial({color:'#e58a94'}));r.position.y=.156;la.add(p,q,r);
 const bi=new T.Group();['#8a5fa8','#d98b3a','#4f86b8','#b8483f','#7f6fb0'].forEach((c,i)=>{const b=document.createElement('canvas');b.width=128;b.height=60;const g=b.getContext('2d');g.fillStyle=c;g.fillRect(0,0,128,60);g.fillStyle='#ffffff55';g.fillRect(6,6,116,48);g.fillStyle=c;g.beginPath();g.ellipse(92,30,15,19,0,0,7);g.fill();g.fillStyle='#fff';g.font='bold 20px sans-serif';g.fillText(['50','20','2','10','50'][i],14,37);const m=new T.Mesh(box(.145,.0012,.068),new T.MeshBasicMaterial({map:new T.CanvasTexture(b)}));m.position.set((i-2)*.007,i*.0022,(i-2)*.004);m.rotation.y=(i-2)*.13;bi.add(m)});
 return CUAD={cu,la,bi,k,tx}}
/* hoja: los clientes; el de ahora se va escribiendo con w de 0 a 1 */
function hoja(n,res,w){const{k,tx}=utileria(),g=k.getContext('2d');g.fillStyle='#fbf6e6';g.fillRect(0,0,256,352);g.strokeStyle='#9fc0dd';g.lineWidth=1;for(let y=74;y<350;y+=26){g.beginPath();g.moveTo(0,y);g.lineTo(256,y);g.stroke()}g.strokeStyle='#e08a8a';g.beginPath();g.moveTo(34,0);g.lineTo(34,352);g.stroke();g.fillStyle='#2b3a55';g.font='italic bold 27px "Segoe Print","Comic Sans MS",cursive';g.fillText('Cobros de hoy',42,44);
 g.font='italic 21px "Segoe Print","Comic Sans MS",cursive';act.m.ps.forEach((p,i)=>{const y=100+i*52;g.fillStyle='#2b3a55';g.fillText('Cliente '+(i+1),42,y);const pa=/paga/.test(p.di),a=i<n?1:i===n?w:0;if(!a)return;const t=pa?'$20.000':'mañana';g.fillText(t.slice(0,Math.ceil(t.length*cl(a*1.5,0,1))),142,y);if(a>.67){const u=cl((a-.67)*3,0,1);g.strokeStyle=pa?'#1f8a4c':'#c8242a';g.lineWidth=5;g.lineCap='round';g.beginPath();if(pa){g.moveTo(8,y-8);g.lineTo(8+8*Math.min(1,u*2),y-8+9*Math.min(1,u*2));if(u>.5)g.lineTo(16+14*(u*2-1),y+1-20*(u*2-1))}else{g.moveTo(9,y-16);g.lineTo(9+15*Math.min(1,u*2),y-16+15*Math.min(1,u*2));if(u>.5){g.moveTo(24,y-16);g.lineTo(24-15*(u*2-1),y-16+15*(u*2-1))}}g.stroke()}});tx.needsUpdate=true}
function cobro(q,sigue){const c=clis[q.cli],{cu,la,bi}=utileria(),P=c.position,a=c.rotation.y,D=.96,s=Math.sin(a),o=Math.cos(a),paga=/paga/.test(q.di);
 const E=ESC={t:0,q,c,a,paga,sigue,dur:paga?8.2:6.4,x:P.x+s*D,z:P.z+o*D,di:0,da:0,lado:1,ho:-1,fov:cam.fov,pl:act.i};E.y=Math.max(P.y,piso(E.x,E.z));E.mx=(P.x+E.x)/2;E.mz=(P.z+E.z)/2;E.y0=P.y;
 /* lado de la camara con menos estorbos */const est=l=>{let n=0;for(let r=.8;r<3.6;r+=.4)if(cerca(E.mx+o*l*r,E.mz-s*l*r).some(b=>dentro(b,E.mx+o*l*r,E.mz-s*l*r,.25)))n++;return n};if(est(-1)<est(1))E.lado=-1;
 /* la moto queda parqueada a un lado, fuera del cuadro */const V=J.veh;J.v=0;J.lean=0;if(Math.hypot(J.x-E.x,J.z-E.z)<3){const l=-E.lado,ux=o*l,uz=-s*l;J.x=E.x+ux*2.3+s*.9;J.z=E.z+uz*2.3+o*.9;J.a=Math.atan2(ux,uz)}V.x=J.x;V.z=J.z;J.y=piso(J.x,J.z);J.pit=0;
 yoM.visible=false;yo.visible=true;yo.position.set(E.x,E.y,E.z);yo.rotation.y=a+PI;yo.cuerpo.add(cu,la);c.cuerpo.add(bi);bi.visible=false;hoja(E.pl,paga,0);TURNO.cola.length=0;$('esc').classList.add('cine');CTRL.suelta()}
function finEscena(){const E=ESC;if(!E)return;ESC=null;const{cu,la,bi}=utileria();for(const o of[cu,la,bi])if(o.parent)o.parent.remove(o);$('esc').classList.remove('cine');cam.fov=E.fov;cam.updateProjectionMatrix();yo.quieto(reloj);J.pie=false;vista();ca=J.a;E.sigue()}
const saltaEscena=()=>{if(ESC&&ESC.t>.7)finEscena()};
function pasoEscena(dt){const E=ESC,{cu,la,bi}=utileria(),t=E.t+=dt,p=E.paga,c=E.c,r=(a,b)=>ss((t-a)/(b-a));
 trafico(dt);gente(dt);pasoVida(dt);
 if(!E.di&&t>1.5){E.di=1;const k=E.q.di==='ayer'&&G.s==='m'?'ayerM':E.q.di;habla(F[k],'',4)}
 /* jugador: cuaderno en la izquierda, lapiz en la derecha */
 yo.quieto(reloj);const ab=r(.1,.9),esc0=p?6:4.1,escr=r(esc0,esc0+.4),w=cl((t-esc0-.3)/1.5,0,1),toma=p?r(3.9,4.6)*(1-r(5.1,5.7)):0,j=escr*(w<1?1:0);
 const cx=.06,cy=1.12+.02*escr,cz=.3,lx=cx-.02+(-.05+.09*w)*escr*-1+Math.sin(t*31)*.006*j,lz=cz+.03+Math.sin(t*23)*.007*j;
 const md=[-.02*toma+(lx-.05)*(1-toma)-.09*(1-escr)*(1-toma),(cy+.075+.03*(1-escr))*(1-toma)+1.13*toma,(lz-.09)*(1-toma)+.36*toma];
 yo.manos(md,[cx+.07,cy-.035,cz-.1],ab,toma>.3?-.02:.12+.3*escr+.1*(1-r(1.2,1.8)));cu.visible=la.visible=ab>.5;cu.position.set(cx,cy,cz);cu.rotation.set(-.5,.12,0);
 if(toma>.25){la.position.set(cx+.05,cy+.012,cz-.02);la.rotation.set(1.2,0,1.3)}else{la.position.set(md[0]+.045,md[1]-.065,md[2]+.09);la.rotation.set(-.45,0,-.5)}
 if(w>0&&(w*24|0)!==E.ho){E.ho=w*24|0;hoja(E.pl,p,w)}
 /* cliente */
 c.quieto(reloj+3);if(p){const da=r(2.4,3.5),su=1-r(4.75,5.3),k=da*su;if(k>0)c.manos([-.03,1.13,.2+.17*da],null,k,.12*da);bi.visible=da>.25;const m=r(4.55,4.75);if(m<1){if(bi.parent!==c.cuerpo)c.cuerpo.add(bi);bi.position.set(-.03,1.15,.32+.17*da);bi.rotation.set(-.15,PI/2,0)}else{if(bi.parent!==yo.cuerpo){yo.cuerpo.add(bi);bip(990);setTimeout(()=>bip(1320),90)}bi.position.set(md[0],md[1]+.02,md[2]+.12);bi.rotation.set(-.15,PI/2,0);bi.visible=toma>.12}if(t>6.6)c.saluda(cl((t-6.6)/1.5,0,1))}
 else{const k=r(1.6,2.1)*(1-r(3.7,4.2));if(k>0){const u=Math.sin(t*5)*.025;c.manos([-.36,1.08+u,.2],[.36,1.08+u,.2],k,.05)}c.cabeza.rotation.y+=Math.sin(t*6)*.2*k;yo.cabeza.rotation.y+=Math.sin((t-3.2)*7)*.22*r(3.2,3.5)*(1-r(4.1,4.4))}
 /* camara: u = del jugador (-) al cliente (+), v = costado */
 const s=-Math.sin(E.a),o=-Math.cos(E.a),L=E.lado,W=(u,y,v)=>[E.mx+s*u+o*v*L,Math.max(E.y,E.y0)+y,E.mz+o*u-s*v*L];
 const S=p?[[0,1.5,[-.5,1.5,3.6],[.05,1.42,2.7],[0,1.22,0],40],[1.5,3.9,[-1.15,1.68,.5],[-1.02,1.62,.44],[.5,1.47,0],34],[3.9,5.6,[-.1,1.42,1.05],[0,1.34,.85],[0,1.14,0],32],[5.6,7.4,[-.72,1.86,.34],[-.62,1.76,.3],[-.17,1.12,0],34],[7.4,9,[-1.5,1.7,1.7],[-1.8,1.8,2.2],[.1,1.35,0],40]]
  :[[0,1.5,[-.5,1.5,3.6],[.05,1.42,2.7],[0,1.22,0],40],[1.5,3.3,[-1.15,1.68,.5],[-1.02,1.62,.44],[.5,1.47,0],34],[3.3,4.4,[.42,1.55,.5],[.34,1.55,.44],[-.48,1.5,0],34],[4.4,9,[-.72,1.86,.34],[-.62,1.76,.3],[-.17,1.12,0],34]];
 const q=S.find(q=>t<q[1])||S[S.length-1],e=ss((t-q[0])/(q[1]-q[0])),A=W(...q[2]),B=W(...q[3]),M=W(...q[4]);cam.position.set(A[0]+(B[0]-A[0])*e,A[1]+(B[1]-A[1])*e+Math.sin(reloj*1.3)*.006,A[2]+(B[2]-A[2])*e);cam.lookAt(...M);if(cam.fov!==q[5]){cam.fov=q[5];cam.updateProjectionMatrix()}
 if(t>=E.dur)finEscena()}
