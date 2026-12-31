/* ---- lado Carrera 5: cuadra suroriental del parque y acera oeste junto a la catedral (c5_) ---- */
/* t = metros por el eje desde la esquina con la Calle 17; d = metros desde el eje hacia los predios. lado 'E' cuadra del parque, 'O' acera de la catedral hacia el sur */
const c5_EJ={E:(()=>{const a=[5.6,29.1],b=[53.3,-26.1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L];return{a,u,n:[-u[1],u[0]],s:-1}})(),O:(()=>{const a=[5.6,29.1],b=[-25.6,76.5],L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L];return{a,u,n:[-u[1],u[0]],s:-1}})()};
tipos(ZINC,'#7a3530','#873c34','#70302b','#8f463a','#7a4230','#6d3a2c','#8a5038','#7c4632','#6f6a64','#75655a','#665f59','#7a6e64','#8d8a84','#84817b','#97938c','#a3998f','#8f6a5a','#a0786a','#dfe2df','#d4d8d5','#e6e8e5');
const c5_FA=4.75+ANDEN+.02;
const c5_pt=(l,t,d)=>{const e=c5_EJ[l];return[e.a[0]+e.u[0]*t+e.n[0]*d,e.a[1]+e.u[1]*t+e.n[1]*d]};
/* en el lado O la esquina con la 17 y el costado de Ara (hasta t=32.6) son de 22-lado-cl17.js */
const c5_LOT={paris:['E',7.7,17.6,10],cafe:['E',17.6,27,12],vieja:['E',27,43.6,13],bodega:['E',43.6,55.6,14],anor:['E',55.6,60,11],esq:['E',60,68,11],blanco:['E',27,51,10,14.3],elec:['O',32.75,39.3,10],rojo:['O',39.3,42.8,10],madera:['O',42.8,49,9]};
RESERVA.push(...Object.values(c5_LOT).map(([l,a,b,d,o=0])=>[c5_pt(l,a,c5_FA+o),c5_pt(l,b,c5_FA+o),c5_pt(l,b,c5_FA+o+d),c5_pt(l,a,c5_FA+o+d)]));
/* marco del lote: +x local = derecha de quien mira la fachada */
function c5_F(n,h){const[l,a,b,d,o=0]=c5_LOT[n],e=c5_EJ[l],p=c5_pt(l,(a+b)/2,c5_FA+o+d/2),r=Math.atan2(-e.n[0],-e.n[1]),f=c5_pt(l,(a+b)/2,c5_FA);pu_ocupa(p[0],p[1],r,b-a,d,'c5'+n).h=h;const F=pu_F(p[0],p[1],r,alt(f[0],f[1])+HAND);F.an=b-a-.03;F.fo=d;return F}
const c5_lado=(F,s)=>pu_F(F.x,F.z,F.r+s*Math.PI/2,F.y0);/* mismo centro, mirando al costado: ancho y fondo se cambian */
const c5_b=(F,c,a,y,b,sx,sy,sz,ti,rx=0,rr=0)=>F.p(UNO,c,a,y,b,sx,sy,sz,rr,rx,ti);
/* casa con fachada de verdad: muro con huecos y un cuarto detras. hue=[x0,x1,y0,y1,clase,color]; clase 'a' abierto, 'p' puerta, 'c' cortina, 'v' vidrio */
function c5_casa(F,h,c,hue,o={}){const w=F.an,d=F.fo,z=d/2,pr=o.pr||2.4,g=.18,ti=o.ti===undefined?PANE:o.ti,zi=z-pr;if(o.ale)ALE=F.y0+o.ale;
 F.p(pu_MURO,c,0,h/2-.3,-pr/2,w,h+.6,d-pr,0,0,ti);for(const e of[-1,1])c5_b(F,c,e*(w/2-.08),h/2-.3,z-pr/2,.16,h+.6,pr,ti);
 let x=-w/2;const S={n:hue.some(q=>q[4]==='a'&&q[2]===0)},caja=(a,b,y0,y1)=>{if(b-a>.01&&y1-y0>.01)c5_b(F,c,(a+b)/2,(y0+y1)/2,z-g/2,b-a,y1-y0,g,ti)};
 for(const q of hue){caja(x,q[0],-.6,h);if(q[2]===0)c5_b(F,'#a9a49a',(q[0]+q[1])/2,-.28,z-g/2,q[1]-q[0],.6,g,CONC);else caja(q[0],q[1],-.6,q[2]);caja(q[0],q[1],q[3],h);x=q[1]}
 caja(x,w/2,-.6,h);ALE=null;
 if(!BAJO||S.n){const A=AOV;AOV=.42;const zf=z-g-.01;F.q(o.int||'#cfc6b2',[-w/2+.16,0,zi+.02],[w/2-.16,0,zi+.02],[w/2-.16,h-.1,zi+.02],[-w/2+.16,h-.1,zi+.02],PANE);F.q(o.piso||'#a9a49a',[-w/2+.16,.02,z],[w/2-.16,.02,z],[w/2-.16,.02,zi],[-w/2+.16,.02,zi],TABL);F.q('#8a8274',[-w/2+.16,h-.1,zi],[w/2-.16,h-.1,zi],[w/2-.16,h-.1,zf],[-w/2+.16,h-.1,zf],LISO);AOV=A}
 c5_b(F,'#b9b2a4',0,h-.04,z-pr/2,w,.08,pr,CONC);
 for(const[a,b,y0,y1,k,col]of hue){const m=(a+b)/2,W=b-a,y=(y0+y1)/2,H=y1-y0,zz=z-.1;
  if(k==='c'){pu_panel(F,col||'#cfd2cf',m,y,zz,W,H,CORT,.6);c5_b(F,'#8d9290',m,y1-.1,z-.04,W,.2,.1,LISO);c5_b(F,'#5c5f5e',m,y0+.06,zz+.03,W,.07,.05,LISO);c5_b(F,'#3a3d3f',m,y0+.5,zz+.03,.16,.1,.05,LISO)}
  else if(k==='p'){const n=W>1.25?2:1;pu_panel(F,col||'#5a2a20',m,y,zz,W,H,MADE,.55);for(let i=0;i<n;i++){const q=a+W/n*(i+.5);for(const v of[.27,.72])c5_b(F,col||'#5a2a20',q,y0+H*v,zz+.02,W/n*.68,H*.36,.05,MADE)}c5_b(F,'#c9b070',m+W*.36,1.05,zz+.05,.05,.12,.06,LISO);pu_marco(F,m,y,z,W,H,.09,.05,o.ma||'#e4dcc9',PANE,false)}
  else if(k==='v'){pu_panel(F,PU_VID,m,y,zz,W,H,VIDR,.6);const n=Math.max(1,Math.round(W/.95));for(let i=0;i<=n;i++)c5_b(F,'#e6e8e6',a+W*i/n,y,zz+.03,.06,H,.06,LISO);for(const v of[y0+.05,y1-.04])c5_b(F,'#e6e8e6',m,v,zz+.03,W,.08,.06,LISO)}}
 /* choques: fondo, costados y tramos macizos */
 if(!S.n){F.ch(0,0,w,d);return F}F.ch(0,-pr/2,w,d-pr);for(const e of[-1,1])F.ch(e*(w/2-.08),z-pr/2,.16,pr);
 let q0=-w/2;for(const q of hue)if(q[4]==='a'&&q[2]===0){if(q[0]-q0>.05)F.ch((q0+q[0])/2,z-g/2,q[0]-q0,g);q0=q[1]}if(w/2-q0>.05)F.ch((q0+w/2)/2,z-g/2,w/2-q0,g);return F}
/* zocalo que respeta los huecos que llegan al piso */
function c5_zoc(F,hue,c,h,z=F.fo/2){let x=-F.an/2;const f=(a,b)=>{if(b-a>.03)F.p(pu_TAPA,c,(a+b)/2,h/2,z+.012,b-a,h,.03,0,0,PANE)};for(const q of hue)if(q[2]===0){f(x,q[0]);x=q[1]}f(x,F.an/2)}
const c5_cos=(F,s,c,y0,y1,a0=-F.fo/2,a1=F.fo/2)=>F.p(pu_CARA,c,s*(F.an/2+.015),(y0+y1)/2,(a0+a1)/2,a1-a0,y1-y0,1,s*Math.PI/2,0,PANE);
/* techo de un agua (tambien marquesinas): borde trasero zb a yb, borde delantero zf a yf */
function c5_agua(F,x0,x1,zb,yb,zf,yf,col,cie='#6a5e52'){const n=Math.max(1,Math.round((x1-x0)/1.6));for(let i=0;i<n;i++){const a=x0+(x1-x0)*i/n,b=x0+(x1-x0)*(i+1)/n,o=(r2()-.4)*.09,e=r2()*.03;F.q(col[(i+(r2()*2|0))%col.length],[a,yf+e,zf+o],[b,yf+e,zf+o],[b,yb+e,zb],[a,yb+e,zb]);}
 F.q('#5c5248',[x0,yb-.04,zb],[x1,yb-.04,zb],[x1,yf-.04,zf],[x0,yf-.04,zf],ZINC,[.5,.5,.85,.85]);c5_b(F,cie,(x0+x1)/2,yf-.07,zf-.05,x1-x0,.1,.05,MADE);
 for(const x of[x0,x1]){const m=[(yb+yf)/2-.05,(zb+zf)/2],L=Math.hypot(zf-zb,yf-yb);c5_b(F,cie,x,m[0],m[1],.05,.1,L,MADE,Math.atan2(yb-yf,zf-zb))}}
/* techo de cuatro aguas */
function c5_cuatro(F,w,d,h,sub,col,al,al2=.06){const W=w/2+al2,Z=d/2+al,ru=Math.min(W,Z),fx=x=>Math.min(1,(W-Math.abs(x))/ru),fz=z=>Math.min(1,(Z-Math.abs(z))/ru),P=[],Q=[];const cor=(L,q,n)=>{const S=new Set([-L,L,-(L-ru),L-ru]);for(let i=0;i<=n;i++)S.add(-L+2*L*i/n);q.push(...[...S].sort((a,b)=>a-b).filter((v,i,A)=>!i||v-A[i-1]>.02))};cor(W,P,12);cor(Z,Q,8);
 const k=i=>col[(i*7+(r2()*2|0))%col.length];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],A=fx(a),B=fx(b),e=r2()*.035;F.q(k(i),[a,h+e,Z],[b,h+e,Z],[b,h+sub*B+e,Z-ru*B],[a,h+sub*A+e,Z-ru*A]);F.q(k(i),[b,h,-Z],[a,h,-Z],[a,h+sub*A,-Z+ru*A],[b,h+sub*B,-Z+ru*B])}
 for(let i=0;i<Q.length-1;i++){const a=Q[i],b=Q[i+1],A=fz(a),B=fz(b);F.q(k(i),[W,h,b],[W,h,a],[W-ru*A,h+sub*A,a],[W-ru*B,h+sub*B,b]);F.q(k(i),[-W,h,a],[-W,h,b],[-W+ru*B,h+sub*B,b],[-W+ru*A,h+sub*A,a])}
 F.q('#4a4038',[-W,h-.03,d/2-.1],[W,h-.03,d/2-.1],[W,h-.03,Z],[-W,h-.03,Z],MADE,[.45,.45,.8,.8]);c5_b(F,'#5c524a',0,h-.05,Z-.03,W*2,.13,.05,MADE);if(W>ru)c5_b(F,'#6b3a2e',0,h+sub+.03,0,(W-ru)*2+.3,.12,.34,ZINC);
 const L=Math.hypot(ru*Math.SQRT2,sub);for(const sx of[-1,1]){const x=sx*(W-ru/2);F.p(UNO,'#6b3a2e',x,h+sub/2+.03,Z-ru/2,.26,.07,L,Math.atan2(sx,1),Math.atan2(sub,ru*Math.SQRT2),ZINC)}}
/* baranda: pilares de concreto y varillas */
function c5_bar(F,a0,a1,y,z,o={}){const n=Math.max(1,Math.round((a1-a0)/(o.paso||2))),pc=o.pc||'#cfc6b6',c=o.c||'#2f3436',al=o.al||.95;for(let i=0;i<=n;i++)c5_b(F,pc,a0+(a1-a0)*i/n,y+al/2+.03,z,.24,al+.06,.24,CONC);for(const v of[al-.1,.14])c5_b(F,o.pas||c,(a0+a1)/2,y+v,z,a1-a0,o.pas?.12:.045,o.pas?.16:.045,o.pas?PANE:LISO);const m=Math.round((a1-a0)/(o.va||(BAJO?.4:.17)));for(let i=1;i<m;i++)F.p(pu_TRON,c,a0+(a1-a0)*i/m,y+al/2,z,o.g||.026,al-.2,o.g||.026)}
function c5_aire(F,a,y,z){c5_b(F,'#e3e4de',a,y,z+.17,.82,.56,.32,LISO);F.p(TUBO,'#4a4f50',a-.12,y,z+.33,.42,.02,.42,0,Math.PI/2);F.p(TUBO,'#9da19c',a-.12,y,z+.34,.14,.03,.14,0,Math.PI/2);for(const e of[-.3,.3])c5_b(F,'#5a5d5c',a+e,y-.31,z+.16,.04,.05,.34);c5_b(F,'#d8d4c8',a+.44,y-.6,z+.03,.035,1.1,.035)}
function c5_helecho(F,a,y,b,l=.62){const[x,z]=F.w(a,b),Y=F.y0+y;F.p(TUBO,'#3a3128',a,y,b,.3,.2,.3);F.p(pu_PALO,'#55534e',a,y+.35,b,.015,.6,.015);const n=BAJO?7:20;for(let i=0;i<n;i++)su_penca(x,Y+.08,z,i*2.4,l*(.7+r2()*.4),.11,.1+r2()*.22,.4+r2()*.42,pic2(['#4a6f2c','#557c33','#41632a','#64883c']))}
const c5_mesa=(F,a,b,c='#f0c81e',ch=true)=>{c5_b(F,c,a,.72,b,.74,.05,.62);for(const i of[-1,1])for(const j of[-1,1])c5_b(F,c,a+i*.31,.36,b+j*.25,.05,.7,.05);if(ch)F.ch(a,b,.7,.6)};
/* letrero vertical, letra sobre letra */
const c5_tv={};function c5_vert(F,t,w,h,f,c,a,y,b){let m=c5_tv[t+f];if(!m){const k=document.createElement('canvas');k.width=64;k.height=512;const g=k.getContext('2d');g.fillStyle=f;g.fillRect(0,0,64,512);g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';const s=496/t.length;g.font=`900 ${Math.min(54,s*1.12)|0}px "Arial Black",Arial,sans-serif`;[...t].forEach((q,i)=>g.fillText(q,32,8+s*(i+.5)));const x=new T.CanvasTexture(k);x.minFilter=T.LinearFilter;x.generateMipmaps=false;m=c5_tv[t+f]=new T.MeshLambertMaterial({map:x})}const o=new T.Mesh(new T.PlaneGeometry(w,h),m),q=F.w(a,b);o.position.set(q[0],F.y0+y,q[1]);o.rotation.y=F.r;S.add(o);LEJOS.push({m:o,x:q[0],z:q[1]})}
const c5_churre=(F,a0,a1,y,z,n,l=.7)=>{if(!BAJO)for(let i=0;i<n;i++){const h=l*(.3+r2()*.7);const a=a0+.15+(a1-a0-.3)*r2(),q=.02+r2()*.045,Z=z+.008+i*.0006;F.t(pic2(['#87827a','#7a756c','#918b7f']),[a-q,y,Z],[a+(r2()-.5)*q,y-h,Z],[a+q,y,Z],CONC)}};
function ladoCra5(){const s0=sd,d0=pu_det,r0=pu_dr;pu_det=pu_dr=!BAJO;c5_paris();c5_cafe();c5_vieja();c5_bodega();c5_anor();c5_esq();c5_blanco();c5_elec();c5_rojo();c5_madera();ALE=null;AOV=1;sd=s0;pu_det=d0;pu_dr=r0}
/* Drogueria Paris: esquina del pasaje, dos fachadas */
function c5_paris(){const F=c5_F('paris',6.6),w=F.an,d=F.fo,z=d/2,A='#f0b71c',R='#b8301f',M='#6a2519',H=3.35,x0=-w/2,xl=x0+2.1;
 const hue=[[x0+.25,xl-.2,0,2.5,'v'],[xl+1.75,xl+4.3,0,2.7,'a'],[xl+6,xl+7.3,.95,2.6,'v']];c5_casa(F,H,A,hue,{int:'#e6d9b4',piso:'#c9b79c',pr:2.8});
 F.p(pu_CARA,'#efe9dd',(x0+xl)/2,2.95,z+.012,2.1,.8,1,0,0,PANE);F.p(pu_CARA,'#efe9dd',x0+.12,1.28,z+.012,.24,2.56,1,0,0,PANE);F.p(pu_CARA,'#efe9dd',xl-.09,1.28,z+.012,.2,2.56,1,0,0,PANE);
 for(let i=0;i<8;i++)F.p(pu_TRON,'#f1efe8',x0+.35+i*.2,1.25,z+.02,.025,2.4,.025);
 const fr=(G,a0,a1,h=1.35)=>{const n=Math.max(2,Math.round((a1-a0)/.3));for(let i=0;i<n;i++)G.p(pu_CARA,i%2?A:i%4?M:R,a0+(a1-a0)*(i+.5)/n,h/2,G.zf+.014,(a1-a0)/n,h,1,0,0,PANE)};F.zf=z;fr(F,xl+.1,xl+1.7);fr(F,xl+4.35,xl+5.95);
 /* mostrador y estantes */
 const vit=(G,a,b,an)=>{c5_b(G,'#d9dcd8',a,.25,b,an,.5,.5,LISO);c5_b(G,'#bcd0d4',a,.75,b,an-.04,.55,.46,VIDR);c5_b(G,'#eceeea',a,1.05,b,an,.05,.52,LISO);for(let i=0;i<an/.2;i++)c5_b(G,pic2(['#d8342b','#2f6fb0','#f2efe6','#3f9a5a','#f0c02a']),a-an/2+.12+i*.2,1.14,b,.12,.14,.12)};vit(F,xl+3,z-1.3,2.5);F.ch(xl+3,z-1.3,2.5,.5);AOV=.7;F.p(pu_CARA,'#d8ccb8',xl+3,1.55,z-2.77,4.4,2.6,1,0,0,ESTA);AOV=1;
 /* costado del pasaje */
 const G=c5_lado(F,1),gw=d,gz=w/2;G.zf=gz;const y0=-gw/2;pu_panel(G,'#e2d6c2',y0+2.55,1.35,gz+.02,3.7,2.6,ESTA,.45);pu_marco(G,y0+2.55,1.35,gz,3.7,2.6,.12,.12,A,PANE,false);vit(G,y0+1.75,gz+.27,1.9);G.ch(y0+1.75,gz+.27,1.9,.5);c5_b(G,'#e9ebe8',y0+3.65,.9,gz+.3,.75,1.8,.55,LISO);c5_b(G,'#c22a22',y0+3.65,1.65,gz+.58,.7,.26,.02,LISO);G.ch(y0+3.65,gz+.3,.75,.55);
 fr(G,y0+4.95,y0+6.75,1.75);fr(G,y0+7.4,y0+9.2,1.75);c5_b(G,'#8f8a7c',y0+7.05,2.1,gz+.05,.24,.3,.1,LISO);for(const a of[y0+4.8,y0+7.07,y0+9.4])c5_b(G,'#d99f16',a,1.65,gz+.03,.16,3.3,.08,PANE);
 c5_b(G,'#b06345',0,-.01,gz+.35,gw,.06,.7,TABL);
 /* aviso en las dos fachadas: banda amarilla y roja */
 const av=(K,a,an,zz)=>{c5_b(K,'#e8b21c',a,3.5,zz+.2,an,1.02,.38,LISO);K.l('DROGUERÍA',an*.55,.86,'#f3c21f','#b8241c',a-an*.215,3.5,zz+.4);K.l('PARÍS',an*.4,.86,'#c0281d','#ffd83a',a+an*.28,3.5,zz+.4);c5_b(K,'#c0281d',a,4.03,zz+.22,an+.04,.07,.44,LISO);c5_b(K,'#c0281d',a,2.97,zz+.22,an+.04,.07,.44,LISO)};av(F,(xl+w/2+.38)/2,w/2+.38-xl,z);av(G,-.29,gw+.18,gz);
 /* terraza con pilares, varillas y matas */
 c5_b(F,'#cfc6b6',.12,H+.1,.12,w+.5,.22,d+.5,CONC);const yt=H+.95;c5_b(F,'#e6cdbd',0,H+.55,z-.05,w,.8,.16,PANE);c5_b(F,'#e6cdbd',w/2-.05,H+.55,0,.16,.8,d,PANE);c5_bar(F,x0+.1,w/2-.05,yt-.05,z-.05,{al:.9});c5_bar(G,-gw/2+.1,gw/2-.1,yt-.05,gz-.05,{al:.9});
 for(let i=0;i<(BAJO?4:11);i++){const q=i<5;q?F.ma(w/2-.3-r2()*3,yt+.35+r2()*.3,z-.35,.34+r2()*.2,pic2(['#4f7a35','#5f8a3a','#3f6a30']),4):G.ma(-gw/2+.6+r2()*5.5,yt+.35+r2()*.3,gz-.35,.34+r2()*.24,pic2(['#4f7a35','#5f8a3a','#3f6a30']),4)}
 if(!BAJO)for(let i=0;i<9;i++){const q=G.w(-gw/2+.7+i*.65,gz+.02);su_penca(q[0],G.y0+yt+.3,q[1],G.r+(r2()-.5),.5,.16,.05,.6,pic2(['#5f8a35','#4f7a2f']))}
 /* segundo piso rosado, retirado */
 const c='#efcdbd',b=2.5,sw=w-1.7,sd_=d-1.7,cx=-.85,cz=-.85,yb=H+.2;F.p(pu_MURO,c,cx,yb+b/2,cz,sw,b,sd_,0,0,PANE);const zz=cz+sd_/2,xx=cx+sw/2;
 pu_panel(F,'#2a211c',cx-1.2,yb+1.15,zz+.02,3,2.3,LISO,.5);pu_marco(F,cx-1.2,yb+1.15,zz,3,2.3,.12,.1,'#f4e2d6',PANE,false);c5_b(F,c,cx-1.2,yb+1.15,zz+.05,.2,2.3,.12,PANE);pu_ventana(F,cx+2.6,yb+1.75,zz,1.6,.6,true);
 {const K=pu_F(...F.w(cx,cz),G.r,F.y0);pu_ventana(K,-1.8,yb+1.45,sw/2,1.3,1,true);pu_ventana(K,2.2,yb+1.45,sw/2,1.3,1,true);c5_aire(K,.2,yb+1.9,sw/2)}
 for(const q of[0,.5,1])F.ma(cx-3.7+q*.5,yb+.9+q*1.3,zz+.4,.55,'#4f7a35',5);
 const X0=cx-sw/2-.2,X1=xx+1,Zf=zz+1.15,Zb=cz-sd_/2-.3,yf=yb+b+.5,yr=yb+b+.02;c5_agua(F,X0,X1,Zb,yr,Zf,yf,['#8d8a84','#84817b','#97938c'],'#efe6da');for(const e of[1,-1]){const x=e>0?xx:cx-sw/2,p=[[x,yb+b,cz+sd_/2],[x,yb+b,cz-sd_/2],[x,yr,cz-sd_/2],[x,yf-.12,cz+sd_/2]];F.q(c,...(e>0?p:[p[1],p[0],p[3],p[2]]),PANE)}F.q(c,[cx-sw/2,yb+b,zz],[xx,yb+b,zz],[xx,yf-.1,zz],[cx-sw/2,yf-.1,zz],PANE);
 for(const x of[X0+.4,X1-.3])F.p(pu_PALO,'#efe6da',x,(yb+yf)/2,Zf-.2,.1,yf-yb-.1,.1);
 /* techito de zinc de la puerta blanca */
 c5_agua(F,x0-.05,xl+1.5,z,2.95,z+1.5,2.6,PU_ZINC,'#8d8f8c');for(const a of[x0+.1,xl+1.4]){F.p(pu_PALO,'#e6e8e6',a,1.28,z+1.42,.08,2.6,.08);F.ch(a,z+1.42,.12,.12)}}
/* Cafetin */
function c5_cafe(){const F=c5_F('cafe',4.8),w=F.an,d=F.fo,z=d/2,B='#eeeeea',Z='#1f4f9c',H=3.7,hue=[[-2.95,-.65,0,2.75,'a'],[.35,2.95,0,2.75,'a']];c5_casa(F,H,B,hue,{int:'#dfe2dc',piso:'#b9a78f',pr:3.6});c5_zoc(F,hue,Z,.95);
 for(const a of[-w/2+.12,-.15,w/2-.12])F.p(pu_TAPA,Z,a,H/2,z+.02,.2,H,.06,0,0,PANE);c5_cos(F,-1,B,3.4,H);
 F.l('RESTAURANTE EL CAFETÍN',2.5,.32,'#eeeeea','#b03a24',-1.8,3.02,z+.02);
 /* adentro: barra, nevera, mesas */
 AOV=.75;c5_b(F,'#dfe3e0',-1.6,.5,z-2.7,3,1,.55,LISO);c5_b(F,'#8a8f90',-1.6,1.03,z-2.7,3.1,.06,.62,LISO);F.ch(-1.6,z-2.7,3,.55);F.p(pu_CARA,'#d8ccb8',-1.8,1.9,z-3.57,3.6,1.7,1,0,0,ESTA);c5_b(F,'#c8cdd0',.75,.95,z-1.2,.7,1.9,.6,LISO);c5_b(F,'#6f8a94',.75,1.05,z-.89,.56,1.4,.03,VIDR);F.ch(.75,z-1.2,.7,.6);for(const[a,b]of[[2.4,-2.4],[3.4,-1.2]]){c5_mesa(F,a,z+b);pu_silla(F,a-.6,z+b,1.57,'#f0c81e',0);pu_silla(F,a+.6,z+b,-1.57,'#f0c81e',0)}AOV=1;
 /* refrigerador horizontal en la acera */
 c5_b(F,'#c9d4d8',3.45,.45,z+.36,1.15,.9,.6,LISO);c5_b(F,'#2f5d8a',3.45,.5,z+.67,1.05,.6,.02,LISO);c5_b(F,'#eef2f2',3.45,.93,z+.36,1.18,.06,.64,LISO);F.ch(3.45,z+.36,1.15,.6);
 for(const a of[-1.5,1.35]){c5_mesa(F,a,z+.34);for(const e of[-1,1])pu_silla(F,a+e*.66,z+.32,-e*1.57+(r2()-.5)*.4,'#f0c81e',0)}pu_silla(F,-3.4,z+.32,.2,'#f0c81e',0);
 /* marquesina, postes azules, helechos */
 c5_agua(F,-w/2+.05,w/2+.05,z,3.5,z+1.5,3.0,['#a3998f','#8f6a5a','#9b8f83','#a0786a'],'#7d766c');for(const a of[-w/2+.12,0,w/2-.1]){F.p(pu_PALO,Z,a,1.48,z+1.42,.09,2.96,.09);F.ch(a,z+1.42,.12,.12)}for(const a of[-3.55,-1.35,1.3,3.5])c5_helecho(F,a,2.3,z+1.12,.66);
 /* aviso morado */
 c5_b(F,'#5a2a72',-2.75,3.98,z+1.02,3.8,1.22,.12,LISO);F.l('Cafetería y Restaurante',2.5,.32,'#6a3488','#ffffff',-2.3,4.32,z+1.09);F.l('Cafetín',2.5,.72,'#6a3488','#ffffff',-2.3,3.82,z+1.09);F.p(TUBO,'#f2ead8',-4.05,3.86,z+1.08,.62,.03,.62,0,Math.PI/2);F.p(TUBO,'#5a3320',-4.05,3.86,z+1.1,.46,.03,.46,0,Math.PI/2);for(const a of[-4.4,-1.1])c5_b(F,'#6d6a64',a,3.6,z+.5,.05,.05,1,LISO);
 /* terraza: antepecho calado, baranda y tanque */
 F.p(pu_TAPA,'#bdb6a8',0,H+.08,0,w,.18,d,0,0,CONC);c5_b(F,'#a9a294',0,H+.32,z-.06,w,.46,.18,CONC);for(let i=0;i<(BAJO?10:30);i++)c5_b(F,'#55514a',-w/2+.3+i*(w-.6)/(BAJO?9:29),H+.34,z+.035,.17,.17,.02,LISO,0);c5_churre(F,-w/2,w/2,H+.5,z+.03,14,.45);c5_bar(F,-.8,w/2-.1,H+.5,z-.06,{al:.95});c5_b(F,'#d9d6cc',-w/2+.6,H+.85,z-1,1.1,1.5,.16,PANE);
 c5_b(F,'#8d8778',-.9,H+.75,z-3.4,1.5,1.3,1.5,LADR);F.p(TUBO,'#b9a98a',-.9,H+2.05,z-3.4,1.15,1.2,1.15);F.p(CONO,'#a89878',-.9,H+2.8,z-3.4,1.2,.3,1.2);F.p(TUBO,'#3f6fae',-2.3,H+.75,z-3.6,1,1,1);F.p(pu_PALO,'#6d6a64',-1.8,H+1.6,z-2.2,.06,3.2,.06);
 for(let i=0;i<(BAJO?2:6);i++)F.ma(-3.9+r2()*1.8,H+.8+r2()*.7,z-2+r2()*.8,.55+r2()*.3,pic2(['#4f7a35','#41602f']),5);for(const a of[1.2,2.7,4])pu_matera(pu_F(...F.w(a,z-.6),F.r,F.y0+H+.16),0,0,1.3)}
/* casa larga antigua: tablas crema, celosia, cuatro aguas */
function c5_vieja(){const F=c5_F('vieja',4.6),w=F.an,d=F.fo,z=d/2,c='#e2d3b8',H=3.55,o='#5b271f',hue=[[-8.05,-6.2,0,2.55,'a'],[-5.65,-4.55,0,2.55,'a'],[-3.55,-2.45,0,2.5,'a'],[-.6,.6,0,2.2,'p',o],[2.55,3.55,0,2.35,'p',o],[4.75,5.8,0,2.35,'p',o]];
 c5_casa(F,H,c,hue,{ale:H,int:'#b9ac92',piso:'#a59a88',pr:3,ma:'#b7a688'});
 /* junta de tablas */
 if(!BAJO){let x=-w/2;for(const q of[...hue,[w/2,w/2]]){for(let y=.35;y<2.9;y+=.3)if(q[0]-x>.1)F.p(pu_CARA,'#b8a88b',(x+q[0])/2,y,z+.012,q[0]-x,.022,1,0,0,LISO);x=q[1]}}
 c5_b(F,'#cfc1a4',0,2.92,z+.03,w,.12,.08,MADE);F.p(pu_CARA,'#2b231c',0,3.2,z+.012,w,.4,1,0,0,LISO);const n=BAJO?24:62;for(let i=0;i<=n;i++)c5_b(F,'#d8c8aa',-w/2+.05+i*(w-.1)/n,3.2,z+.03,.13,.42,.05,MADE);for(const y of[3.2])c5_b(F,'#d8c8aa',0,y,z+.045,w,.06,.03,MADE);
 F.p(pu_CARA,'#30271f',0,2.55,z+.02,1.15,.52,1,0,0,LISO);for(let i=0;i<6;i++)c5_b(F,'#e6d9bf',-.5+i*.2,2.55,z+.04,.05,.5,.04);for(let j=0;j<4;j++)c5_b(F,'#e6d9bf',0,2.35+j*.14,z+.045,1.15,.04,.03);
 /* negocio verde con toldo gris curvo */
 for(const[a,q]of[[-8.17,.2],[-5.92,.52]])F.p(pu_TAPA,'#1f6a4c',a,1.4,z+.02,q,2.8,.06,0,0,PANE);c5_vert(F,'BILLAR',.36,1.6,'#1f6a4c','#e8efe2',-5.92,1.22,z+.06);for(const[a,g]of[[-8,-1.2],[-6.25,1.2]])c5_b(F,'#1f6a4c',a+(g>0?-.1:.1),1.25,z-.45,.05,2.4,.75,MADE,0,g*.12);
 AOV=.7;for(const a of[-7.1,-4.9,-3]){c5_mesa(F,a,z-1.7,'#e9e6df',false);pu_silla(F,a-.6,z-1.6,1.4,'#e9e6df',0);pu_silla(F,a+.5,z-1.9,-1.4,'#c23a33',0)}AOV=1;
 const T0=-8.4,T1=-1.9,pt=[];for(let i=0;i<=5;i++){const g=i/5*1.35;pt.push([2.25+Math.cos(g)*.72,z+Math.sin(g)*1.45])}for(let i=0;i<5;i++){const[a,b]=pt[i],[e,f]=pt[i+1],q=['#59635f','#56605c','#525c58','#4d5753','#47514d'][i];F.q(q,[T0,e,f],[T1,e,f],[T1,a,b],[T0,a,b],LISO);F.q('#353c39',[T0,a-.02,b],[T1,a-.02,b],[T1,e-.02,f],[T0,e-.02,f],LISO);for(const[x,s]of[[T0,0],[T1,1]]){const A=[x,2.3,z],P=[x,a,b],Q=[x,e,f];s?F.t(q,A,P,Q,LISO)||F.t(q,A,Q,P,LISO):F.t(q,A,Q,P,LISO)||F.t(q,A,P,Q,LISO)}}
 F.q('#434c49',[T0,2.17,pt[5][1]],[T1,2.17,pt[5][1]],[T1,pt[5][0],pt[5][1]],[T0,pt[5][0],pt[5][1]],LISO);for(const a of[T0+.1,T1-.1])c5_b(F,'#6d7270',a,2.32,z+.7,.04,.04,1.4);
 /* contador, placa y anuncio pintado */
 c5_b(F,'#8f938c',-1.35,2.1,z+.08,.26,.36,.16,LISO);c5_b(F,'#d8d4c8',-1.35,2.6,z+.03,.04,.7,.04);c5_b(F,'#3a3f42',-.95,1.75,z+.03,.3,.16,.03,LISO);F.p(pu_CARA,'#e9e7e0',7.35,1.35,z+.02,1.6,2.5,1,0,0,PANE);F.l('MINUTOS',1.2,.32,'#e9e7e0','#8a9096',7.35,1.15,z+.03);c5_b(F,'#c9a878',7.1,2.15,z+.04,.7,.5,.03,MADE);
 pu_silla(F,1.5,z+.32,.1,'#2f5fa8',0);pu_silla(F,6.4,z+.32,-.2,'#e9e6df',0);
 c5_cuatro(F,w,d,H+.02,2.55,['#7a3530','#873c34','#70302b','#8f463a'],.8);if(!BAJO)for(let i=0;i<4;i++){const u=.25+r2()*.5,a=(r2()-.5)*8;F.p(UNO,pic2(['#9aa0a0','#5f2c26','#a08070']),a,H+2.55*u+.09,z+.8-(z+.8)*u,.9,.03,1.4,0,Math.atan2(2.55,z+.8),ZINC)}}
/* bodega amarilla */
function c5_bodega(){const F=c5_F('bodega',5.4),w=F.an,d=F.fo,z=d/2,A='#efaa12',Z='#1f4796',H=4.05,hue=[[-5.15,-2.4,0,2.75,'x']];c5_casa(F,H,A,hue,{int:'#8a7a58',piso:'#8f8a80',pr:2.6});F.p(UNO,'#2b2622',-3.78,1.37,z-.5,2.75,2.75,.02);c5_zoc(F,hue,Z,.88);
 /* reja blanca */
 for(let i=0;i<=17;i++)F.p(pu_PALO,'#e9e9e4',-5.1+i*2.65/17,1.36,z-.06,.045,2.7,.045);for(const y of[.12,1.35,2.65])c5_b(F,'#e9e9e4',-3.78,y,z-.06,2.75,.06,.05,LISO);for(const a of[-5.13,-3.78,-2.43])c5_b(F,'#dcdcd6',a,1.36,z-.05,.08,2.72,.08,LISO);
 /* calados */
 for(const[a,q]of[[-3.78,2.75],[-1,1],[.95,1]]){const y=a<-2?3.28:2.95;F.p(pu_CARA,'#231f1b',a,y,z+.012,q,.4,1,0,0,LISO);const n=Math.round(q/.17);for(let i=0;i<=n;i++)c5_b(F,'#55503f',a-q/2+i*q/n,y,z+.03,.035,.4,.04);c5_b(F,'#55503f',a,y,z+.03,q,.035,.04)}
 for(const a of[-5.75,-2.05,1.7,5.7])F.p(pu_TAPA,'#e39e0e',a,H/2+.44,z+.03,.36,H-.88,.08,0,0,PANE);F.l('CERVEZA FRÍA',3.3,.82,'#2f8fc8','#fff3b0',-.35,1.78,z+.03);c5_b(F,'#d9d6cc',-2.05,2.45,z+.1,.24,.34,.1,LISO);c5_b(F,'#9a9a92',1.55,2.35,z+.12,.3,.4,.16,LISO);c5_b(F,'#4a4a46',1.62,3.1,z+.1,.03,1.2,.03);c5_b(F,'#c9c4b6',5.1,.12,z+.35,1,.24,.6,CONC);
 /* cornisa de concreto manchada, tres cuerpos con panza inclinada */
 const co='#a9a598',cu=(a,b,p,y1)=>{const zf=z+p,y0=H-.02,ym=H+.42;F.q(co,[a,ym,zf],[b,ym,zf],[b,y1,zf],[a,y1,zf],CONC);F.q('#8f8b7f',[a,y0,z],[b,y0,z],[b,ym,zf],[a,ym,zf],CONC,[.55,.55,.9,.9]);F.q('#b9b5a8',[a,y1,zf],[b,y1,zf],[b,y1,z-.3],[a,y1,z-.3],CONC);for(const[x,s]of[[a,-1],[b,1]]){const P=[[x,y0,z],[x,ym,zf],[x,y1,zf],[x,y1,z-.3]];s>0?F.q(co,P[1],P[0],P[3],P[2],CONC):F.q(co,P[0],P[1],P[2],P[3],CONC)}c5_churre(F,a+.1,b-.1,y1-.02,zf,11,.95);c5_b(F,'#87837a',(a+b)/2,y1+.03,zf-.1,b-a+.06,.09,.26,CONC)};
 cu(-w/2,-2.1,1,H+1.3);cu(-2.1,1.75,.72,H+1.42);cu(1.75,w/2,1,H+1.3);for(const[q,k]of[[.82,'#77736a'],[.68,'#aaa699'],[.44,'#77736a'],[.32,'#aaa699']])F.p(TUBO,k,-.2,H+.95,z+.74+(.9-q)*.05,q,.04,q,0,Math.PI/2,CONC);
 F.p(pu_TAPA,'#a9a598',0,H+.7,-.15,w,.16,d-.3,0,0,CONC);F.p(pu_MURO,'#c9b98a',0,H+.3,-.15,w,.8,d-.3,0,0,PANE);
 /* aviso de lamina */
 c5_b(F,'#c79a2a',-.7,H+1.95,z+.25,7.4,1.06,.1,LISO);F.l('BODEGA',4.6,.86,'#d2a532','#6f6a58',-1.9,H+1.95,z+.31);F.l('Refrescos',2.1,.6,'#e0bb3e','#a8352a',1.7,H+1.95,z+.31);for(const a of[-4,-.7,2.6]){c5_b(F,'#5f5c55',a,H+1.65,z+.1,.06,1.6,.06);c5_b(F,'#5f5c55',a,H+1.7,z-.4,.05,.05,1.1,LISO,.6)}pu_antena(F,3.8,H+.75,-2);F.p(TUBO,'#2b2f33',2.6,H+1.45,-3.5,1.4,1.35,1.4)}
/* casa gris Anoranzas */
function c5_anor(){const F=c5_F('anor',4),w=F.an,d=F.fo,z=d/2,c='#c4c2ba',H=3.1,hue=[[-1.75,-.75,1.5,2.35,'v'],[.65,1.85,0,2.4,'c','#6b5144']];c5_casa(F,H,c,hue,{ti:CONC});
 pu_marco(F,-1.25,1.92,z,1,.85,.08,.07,'#a9a69c',CONC);for(let i=0;i<6;i++)F.p(pu_TRON,'#3a3d3e',-1.67+i*.17,1.92,z+.03,.022,.85,.022);
 c5_b(F,'#bdbab0',0,H+.5,z+.12,w,1.2,.3,CONC);c5_b(F,'#a3a096',0,H+1.13,z+.12,w+.02,.1,.42,CONC);c5_b(F,'#a3a096',0,H-.12,z+.16,w,.12,.42,CONC);F.l('AÑORANZAS',3.7,.62,'#bdbab0','#4d4d4a',0,H+.42,z+.28);c5_churre(F,-w/2+.1,w/2-.1,H+1.08,z+.275,9,.5);c5_churre(F,-w/2+.1,w/2-.1,H-.2,z+.012,8,1);c5_b(F,'#8d8f8c',-.1,1.3,z+.06,.22,.3,.1,LISO);c5_b(F,'#b5b1a5',1.25,.07,z+.3,1.6,.14,.55,CONC);
 F.p(pu_MURO,c,0,H+.4,-.1,w,.9,d-.3,0,0,CONC);c5_agua(F,-w/2,w/2,-d/2-.2,H+.35,z-.1,H+.95,PU_OXI)}
/* esquina con la Calle 18: abajo azul, arriba crema con balcon */
function c5_esq(){const F=c5_F('esq',7.2),w=F.an,d=F.fo,z=d/2,A='#2468ae',C='#ecdfbf',B='#9a4a3c',H=3.2,h2=3.1,hue=[[-3.1,-1.9,0,2.4,'c','#b9bcb8'],[-.9,.9,0,2.5,'v'],[1.9,3.1,0,2.4,'c','#b9bcb8']];
 c5_casa(F,H,A,hue,{ma:'#e8e2d0'});const G=c5_lado(F,-1),gw=d,gz=w/2;F.p(pu_MURO,C,0,H+h2/2,0,w,h2,d,0,0,PANE);
 for(const[a,k]of[[-3.6,0],[0,1],[3.6,0]]){if(k)pu_ventana(G,a,1.7,gz,1.5,1.2,true);else{pu_panel(G,'#b9bcb8',a,1.25,gz+.02,1.9,2.5,CORT,.6);pu_marco(G,a,1.25,gz,1.9,2.5,.1,.08,'#e8e2d0',PANE,false)}}
 const faja=(K,an,zz)=>{K.p(pu_TAPA,'#184a80',0,.3,zz+.015,an,.6,.03,0,0,PANE)};faja(G,gw,gz);c5_zoc(F,hue,'#184a80',.6);
 /* losa volada y barandas con balaustres rojizos, abajo y en la azotea */
 c5_b(F,'#e6dcc4',-.55,H+.05,.55,w+1.1,.22,d+1.1,CONC);const ba=(K,a0,a1,y,zz)=>c5_bar(K,a0,a1,y,zz,{c:B,pc:C,pas:B,g:.09,va:BAJO?.6:.27,paso:2.7,al:.95});ba(F,-w/2-1,w/2-.12,H+.14,z+.98);ba(G,-gw/2+.1,gw/2+1,H+.14,gz+.98);c5_b(F,'#e6dcc4',w/2-.1,H+.6,z+.5,.14,.95,1,PANE);c5_b(G,'#e6dcc4',-gw/2+.08,H+.6,gz+.5,.14,.95,1,PANE);
 const y=H+.16;for(const[K,an,zz]of[[F,w,z],[G,gw,gz]]){const p=an*.02;pu_panel(K,'#7a4a2c',p,y+1.1,zz+.015,1,2.2,MADE,.6);pu_marco(K,p,y+1.1,zz,1,2.2,.1,.08,'#f6efdc',PANE,false);for(const e of[-1,1])pu_ventana(K,p+e*an*.31,y+1.45,zz,1.4,1.15,true,'#f6efdc')}c5_aire(G,-1.7,y+2.3,gz);
 const yt=H+h2;c5_b(F,'#d9cfb6',-.35,yt+.1,.35,w+.8,.22,d+.8,CONC);c5_b(F,B,-.35,yt+.06,z+.76,w+.8,.1,.04,LISO);c5_b(G,B,.35,yt+.06,gz+.76,gw+.8,.1,.04,LISO);ba(F,-w/2-.6,w/2-.1,yt+.2,z+.6);ba(G,-gw/2+.1,gw/2+.6,yt+.2,gz+.6);c5_b(F,C,1.5,yt+1.2,-2.5,3,2.2,3.4,PANE);c5_b(F,'#cfc6b2',1.5,yt+2.35,-2.5,3.3,.14,3.7,CONC);F.p(TUBO,'#3f6fae',1.5,yt+3,-2.5,1.2,1.2,1.2);
 for(const a of[-2.6,1.4])pu_matera(pu_F(...F.w(a,z+.5),F.r,F.y0+H+.16),0,0,1.2)}
/* edificio blanco del fondo (se ve en el satelite) */
function c5_blanco(){const F=c5_F('blanco',7.4),w=F.an,d=F.fo,z=d/2,B='#f1f1ec',H=7.3;F.ch(0,0,w,d);F.p(pu_MURO,B,0,H/2-.3,0,w,H+.6,d,0,0,PANE);for(const y of[3.5,7.1])c5_b(F,'#dcdcd5',0,y,0,w+.12,.2,d+.12,CONC);for(let i=0;i<=6;i++)c5_b(F,'#e3e3dc',-w/2+.2+i*(w-.4)/6,H/2,z+.05,.35,H,.14,PANE);for(let i=0;i<6;i++){const a=-w/2+.2+(i+.5)*(w-.4)/6;pu_ventana(F,a,5.6,z,1.9,1.15,false,'#cfd4d4');const K=c5_lado(F,2);pu_ventana(K,a,5.4,z,1.6,1.2,false,'#cfd4d4');pu_ventana(K,a,1.8,z,1.6,1.2,true,'#cfd4d4')}for(const a of[-6,2])c5_aire(F,a+1.75,6.3,z);
 pu_techo(F,w,d,H+.1,1.1,['#dfe2df','#d4d8d5','#e6e8e5'],.6,.5);pu_hastial(F,w,d,H+.1,1.1,B,PANE)}
/* acera de la catedral hacia el sur: materiales electricos */
function c5_elec(){const F=c5_F('elec',4.6),w=F.an,d=F.fo,z=d/2,c='#3f7f80',N='#173f3a',H=3.75,P=w/2,hue=[];for(let i=0;i<2;i++)hue.push([-w/2+P*i+.48,-w/2+P*(i+1)-.48,0,2.65,'c','#d9dad5']);c5_casa(F,H,c,hue,{ale:H});c5_cos(F,1,'#5a8a88',-.3,H);
 for(let i=0;i<=2;i++){const a=-w/2+P*i+(i===0?.24:i===2?-.24:0),q=i%2?.62:.44;F.p(pu_TAPA,N,a,1.38,z+.03,q,2.76,.08,0,0,PANE);if(i)c5_vert(F,i<2?'ELÉCTRICOS':'MATERIALES',.4,2.3,'#173f3a','#dfe8dc',a,1.5,z+.075)}
 /* marco vacio del aviso viejo, contador y cable */
 const a0=-w/2+P*.55;c5_b(F,'#7d8f88',a0,3.2,z+.05,2.9,.62,.06,LISO);pu_marco(F,a0,3.2,z+.02,2.7,.5,.07,.12,'#a9b5ac',LISO);c5_b(F,'#a3a79f',.95,3.12,z+.12,.42,.55,.2,LISO);c5_b(F,'#2a2c2c',1.2,3.4,z+.05,.035,.7,.035);F.p(pu_CARA,'#2f6668',P*.55,3.15,z+.014,1.9,.5,1,0,0,PANE);c5_churre(F,-w/2,w/2,H-.1,z+.012,12,.6);
 pu_techo(F,w,d,H+.05,2.5,['#7a4230','#6d3a2c','#8a5038','#7c4632'],1.15,.4);pu_hastial(F,w,d,H+.05,2.5,'#6f8f8a',PANE);for(const a of[.1,1.6])F.q('#a9b4b4',[a,H-.12,z+1.25],[a+1.5,H-.15,z+1.25],[a+1.5,H+.5,z-.1],[a,H+.5,z-.1],ZINC);c5_b(F,'#b4614a',0,.01,z+.85,w,.03,1.65,TABL)}
/* local rojo y blanco de portal inclinado */
function c5_rojo(){const F=c5_F('rojo',4.6),w=F.an,d=F.fo,z=d/2,o=w/2-.6,p=w/2-.1,R='#c42a22',B='#f0efea',H=4.3,hue=[[-o,o,0,2.85,'a']];c5_casa(F,H,B,hue,{int:'#e3dfd6',piso:'#b9b2a4',pr:3.4});
 F.q(R,[-p,2.85,z+.32],[p,2.85,z+.32],[p,3.35,z+.2],[-p,3.35,z+.2],LISO);F.q('#8f1f19',[-p,2.85,z],[p,2.85,z],[p,2.85,z+.32],[-p,2.85,z+.32],LISO);F.q('#d8463a',[-p,3.35,z+.2],[p,3.35,z+.2],[p,3.38,z],[-p,3.38,z],LISO);
 for(const e of[-1,1]){const a=e*o,b=e*p,l=Math.min(a,b),r=Math.max(a,b);F.q(R,[l+(e<0?0:.3),0,z+.06],[r-(e<0?.3:0),0,z+.06],[r,2.9,z+.3],[l,2.9,z+.3],LISO);c5_b(F,'#9c211b',a,1.42,z+.1,.05,2.85,.3,LISO)}
 c5_b(F,'#dcdad2',0,H+.02,z+.08,w,.14,.3,CONC);F.p(pu_CARA,'#e9e8e2',0,3.85,z+.014,w-.5,.6,1,0,0,LISO);
 AOV=.75;c5_b(F,'#c42a22',-o*.4,.5,z-2.9,o,1,.5,LISO);F.ch(-o*.4,z-2.9,o,.5);F.p(pu_CARA,'#d8ccb8',0,1.8,z-3.37,w-.5,2,1,0,0,ESTA);for(const y of[2.55])c5_b(F,'#f6f6f0',0,y+.9,z-1.6,1.3,.06,.16,LISO);AOV=1;
 F.p(pu_MURO,B,0,H+.2,-.1,w,.7,d-.3,0,0,PANE);c5_agua(F,-w/2,w/2,-d/2-.2,H+.2,z-.15,H+.5,PU_ZINC);c5_b(F,'#b4614a',0,.01,z+.85,w,.03,1.65,TABL)}
/* dos pisos: abajo locales, arriba balcon de madera, costado de concreto crudo */
function c5_madera(){const F=c5_F('madera',6.6),w=F.an,d=F.fo,z=d/2,G='#9b978c',M='#7d3a26',H=3.1,h2=2.9,hue=[[-w/2+.5,-1.32,0,2.55,'c','#cfd2cf'],[-.88,.88,0,2.55,'a'],[1.32,w/2-.5,0,2.55,'c','#cfd2cf']];c5_casa(F,H,'#e6e4da',hue,{int:'#cfc6b2',pr:2.6});
 for(const a of[-w/2+.24,-1.1,1.1,w/2-.24])F.p(pu_TAPA,'#1f7a4e',a,1.3,z+.03,.44,2.6,.07,0,0,PANE);c5_vert(F,'ROPA',.36,1.5,'#1f7a4e','#f4f4ec',1.1,1.6,z+.07);c5_vert(F,'CALZADO',.36,2.1,'#1f7a4e','#f4f4ec',-1.1,1.5,z+.07);
 AOV=.75;F.p(pu_CARA,'#d8d0c8',0,1.4,z-2.57,3.6,2.3,1,0,0,ROPA);c5_b(F,'#8a5a3a',.3,.45,z-1.6,1.1,.9,.5,MADE);F.ch(.3,z-1.6,1.1,.5);AOV=1;
 /* segundo piso: cuarto retirado y corredor volado */
 const zr=z-1.2,y=H+.12;ALE=F.y0+H+h2;F.p(pu_MURO,'#8a5238',0,H+h2/2,-.6,w-.3,h2,d-1.2,0,0,MADE);ALE=null;for(const e of[-1,1])F.p(UNO,G,e*(w/2-.08),H+h2/2,0,.17,h2,d,0,0,CONC);c5_b(F,'#b3ad9f',0,H+.02,.45,w+.04,.22,d+.9,CONC);
 for(const[a,k]of[[-w*.36,0],[-w*.115,1],[w*.135,0],[w*.37,1]]){if(k){pu_panel(F,'#4a2a1c',a,y+1.05,zr+.015,.95,2.1,MADE,.5);pu_marco(F,a,y+1.05,zr,.95,2.1,.09,.07,'#5f3020',MADE,false)}else{pu_panel(F,'#2a2320',a,y+1.4,zr+.015,1.2,1.1,LISO,.5);pu_marco(F,a,y+1.4,zr,1.2,1.1,.09,.07,'#5f3020',MADE);for(let i=0;i<6;i++)c5_b(F,'#6b3a26',a,y+.95+i*.18,zr+.04,1.18,.05,.05,MADE,.5)}}
 const zb=z+.82;for(let i=0;i<=5;i++){const a=-w/2+.1+i*(w-.2)/5;c5_b(F,'#5f2c1e',a,y+1.2,zb,.13,2.4,.13,MADE)}const n=BAJO?18:38;for(let i=0;i<n;i++)c5_b(F,i%3?M:'#8a4530',-w/2+.15+(i+.5)*(w-.3)/n,y+.5,zb,(w-.3)/n-.03,.82,.04,MADE);for(const v of[.95,.1])c5_b(F,'#5f2c1e',0,y+v,zb,w-.1,.08,.12,MADE);for(const e of[-1,1]){c5_b(F,M,e*(w/2-.05),y+.5,z+.4,.05,.85,.85,MADE)}
 F.l('Almacén',2.2,.5,'#1f7a4e','#ffffff',w/2-1.3,2.88,z+.96);c5_b(F,'#17603c',w/2-1.3,2.88,z+.92,2.3,.58,.06,LISO);
 pu_techo(F,w,d,H+h2,1.5,['#6f6a64','#75655a','#665f59','#7a6e64'],1.15,.4);pu_hastial(F,w,d,H+h2,1.5,G,CONC);{const K=c5_lado(F,1);c5_churre(K,-d/2+.3,d/2-.4,H+h2,w/2,12,2);for(const v of[H,H+h2-.1])c5_b(K,'#858176',0,v,w/2+.01,d,.18,.05,CONC);for(let i=0;i<3;i++)c5_b(K,'#858176',-d/2+.1+i*(d-.2)/2,H+h2/2,w/2+.01,.2,h2,.05,CONC)}c5_b(F,'#b4614a',0,.01,z+.85,w,.03,1.65,TABL)}
/* costado del edificio de madera sobre la Calle 16: Mega Celular Technology */
function c5_mega(){const x=-30.5,z=64,r=Math.atan2(-.547,.837),F=pu_F(x-.547*.03,z+.837*.03,r,alt(x,z)+HAND);F.p(UNO,'#2a4fae',0,1.6,.04,8.6,3.3,.07,0,0,PANE);for(const a of[-2.85,0,2.85]){F.p(UNO,'#dfe2e0',a,1.28,.08,2.5,2.56,.06);pu_panel(F,'#b9c0c4',a,1.24,.125,2.3,2.44,CORT,.5)}F.p(UNO,'#23486f',0,3.12,.14,8.5,.94,.16);F.l('MEGA CELULAR TECHNOLOGY',8.2,.8,'#4fc3cf','#a81820',0,3.12,.235)}
OBRAS2.push([-30.5,64,7,c5_mega]);
