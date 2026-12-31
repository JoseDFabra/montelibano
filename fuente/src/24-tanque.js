/* ---- Tanque elevado Muchajagua (tq_), cerca del rio, entre la Calle 16 y la Calle 18. Google Maps lo marca como "lugar de interes historico" (pin 7.98542,-75.42519).
 Fotos: satelite 2026 (sitio) y Street View feb-2013 desde Cra. 4 y Cl. 18 (forma); no hay foto de calle mas nueva. Medido con dos fotos: unos 44 m de alto, tanque de unos 6 m, caja a media altura, patas inclinadas.
 ESCALERAS: escaleras que se trepan (53-trepar.js). x,z = la escalera; giro = hacia donde da la espalda quien sube (sin, cos); y0 piso; H alto; centro y R = [radio de adentro, radio de afuera] de la plataforma redonda.
   desc: alturas para descansar; flojos: peldaños malos; viento:[desde,hasta]; doble: desde aqui la rafaga cambia de lado; salto: hasta aqui llegan los peldaños (sin el, se llega arriba escalando) */
const ESCALERAS=[];
const TQ_={x:-429,z:-98,r:-1.125,H:38,zl:4.65};
{const L=7.4,s=Math.sin(TQ_.r),c=Math.cos(TQ_.r),w=(a,b)=>[TQ_.x+a*c+b*s,TQ_.z-a*s+b*c],P=[[-L,-L],[L,-L],[L,L],[-L,L]].map(p=>w(...p));RESERVA.push(P);gp_plano(P,TQ_.y=alt(TQ_.x,TQ_.z),3);LUGAR.tanque=[TQ_.x,TQ_.z,'Tanque Muchajagua'];
 const p=w(0,TQ_.zl);ESCALERAS.push({id:'tanque',n:'Tanque Muchajagua',x:p[0],z:p[1],giro:TQ_.r,y0:TQ_.y+.05,H:TQ_.H,centro:[TQ_.x,TQ_.z],R:[3.5,4.16],desc:[13,26],flojos:[6,9.9,18,22.2,30.6,33.6],viento:[14.5,35.4],doble:26.5,salto:36.3})}
const tq_F=()=>pu_F(TQ_.x,TQ_.z,TQ_.r,TQ_.y+.05),TQC={f:'#4b4644',c:'#5d5551',o:'#7d4527',t:'#3d3b3c',g:'#77706a'};
const tq_l=y=>4.8-2.4*y/TQ_.H;/* medio ancho de la torre a esa altura */
function tq_gr(n,f){const v=NV;NV=n;f();NV=v}
/* lo que se ve de lejos: patas, tubo, tanque */
function tq_torre(){const F=tq_F(),H=TQ_.H,Y=[0,7.6,15.2,22.8,30.4,H-.2];
 tq_gr(-1,()=>{for(const i of[-1,1])for(const j of[-1,1]){const a=tq_l(0),b=tq_l(H);gp_tubo(F,[i*a,0,j*a],[i*b,H,j*b],.42,i*j>0?TQC.f:TQC.c)}
  for(let k=1;k<6;k++){const y=Y[k],a=tq_l(y);for(const s of[-1,1]){F.p(UNO,TQC.f,0,y,s*a,a*2,.26,.2);F.p(UNO,TQC.f,s*a,y,0,.2,.26,a*2)}}
  F.p(TUBO,TQC.g,0,H/2,0,.6,H,.6);
  /* caja de llaves a media altura */F.p(UNO,'#565049',0,24.6,0,3.2,3.4,3.2,0,0,ZINC);
  F.p(TUBO,TQC.f,0,H-.08,0,9,.16,9);
  /* tanque de laminas, con oxido, y su tapa de cono */const n=18,R=3.05,y0=H+.35,y1=H+5.5,q=i=>[Math.sin(i/n*2*PI)*R,Math.cos(i/n*2*PI)*R];
  for(let i=0;i<n;i++){const a=q(i),b=q(i+1);F.q(i%4===1?'#57443a':i%3?TQC.t:'#474345',[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],ZINC);F.t(i&1?'#4d4a49':'#565150',[a[0]*1.07,y1,a[1]*1.07],[b[0]*1.07,y1,b[1]*1.07],[0,y1+.95,0],LISO)}
  F.p(TUBO,TQC.f,0,H+.17,0,5.9,.35,5.9);for(const y of[y0+.05,y0+1.7,y0+3.4,y1-.05])F.p(TUBO,'#35322f',0,y,0,R*2+.12,.1,R*2+.12)});
 for(let k=0;k<5;k++){const y=Y[k]+(k?.08:.2),z=Y[k+1]-.08,a=tq_l(y),b=tq_l(z);tq_gr(k?-1:2,()=>{for(const s of[-1,1])for(const e of[-1,1]){gp_tubo(F,[-e*a,y,s*a],[e*b,z,s*b],.11,TQC.c);gp_tubo(F,[s*a,y,-e*a],[s*b,z,e*b],.11,TQC.c)}})}
 /* chorreones de oxido */for(let i=0;i<14;i++){const a=i*.45+.2,h=.6+r2()*3;F.p(UNO,pic2(['#7d4527','#6b3a22','#8a5230']),Math.sin(a)*3.06,H+5.4-h/2,Math.cos(a)*3.06,.1+r2()*.16,h,.02,a,0,LISO)}
 for(const i of[-1,1])for(const j of[-1,1]){const a=tq_l(0);F.p(UNO,'#a8a196',i*a,.25,j*a,1.3,.7,1.3,0,0,CONC);F.ch(i*a,j*a,1.2,1.2).alto=3}F.ch(0,0,.9,.9).alto=6;SOMBRAS.push([TQ_.x,TQ_.z,4.5])}
/* escalera marinera con jaula, descansos y baranda de arriba */
function tq_escalera(){const F=tq_F(),H=TQ_.H,E=ESCALERAS[0],z=TQ_.zl,top=E.salto+.35;for(const s of[-1,1])gp_tubo(F,[s*.24,0,z],[s*.24,top,z],.06,TQC.g);
 for(let k=1;k*.3<=E.salto+.05;k++){const y=k*.3,fl=E.flojos.some(f=>Math.abs(f+1.5-y)<.16);F.p(pu_PALO,fl?'#c4642c':k%5===2?TQC.o:'#8b837b',0,y,z,.036,.48,.036,0,0,LISO);if(fl)F.p(UNO,'#c4642c',.2,y-.05,z+.03,.05,.12,.05)}
 for(const y of[.6,4,7.6,11.4,15.2,19,22.8,27,30.4,34,36.2]){const l=tq_l(y);for(const s of[-1,1])gp_tubo(F,[s*.24,y,z],[s*Math.min(l,.9),y,l],.05,TQC.c)}
 /* restos doblados donde faltan peldaños, y agarradera del borde */gp_tubo(F,[-.24,top,z],[-.36,top+.42,z+.14],.05,TQC.o);gp_tubo(F,[.24,top,z],[.2,top+.2,z+.2],.05,TQC.o);F.p(UNO,'#c9a02c',0,H-.06,4.5,1.1,.14,.08);
 /* jaula: aros y varillas; de 26 m a la plataforma no hay */const aro=y=>{const n=7,p=i=>{const a=-1.75+3.5*i/n;return[Math.sin(a)*.42,y,z+.4+Math.cos(a)*.42]};for(let i=0;i<n;i++)gp_tubo(F,p(i),p(i+1),.035,TQC.g);for(const s of[-1,1])gp_tubo(F,[s*.24,y,z],[s*.41,y,z+.33],.035,TQC.g)};
 for(const[a,b]of[[2.7,12.6],[14.9,25.6]]){const n=Math.round((b-a)/1.1);for(let i=0;i<=n;i++)aro(a+(b-a)*i/n);for(let i=0;i<5;i++){const t=-1.3+2.6*i/4;gp_tubo(F,[Math.sin(t)*.42,a,z+.4+Math.cos(t)*.42],[Math.sin(t)*.42,b,z+.4+Math.cos(t)*.42],.028,TQC.g)}}
 /* descansos: balcon de rejilla al lado */for(const y of E.desc){F.p(UNO,'#6d665f',.86,y-.04,z+.1,1.0,.07,1.3,0,0,ZINC);for(const b of[z-.5,z+.7])gp_tubo(F,[1.32,y,b],[1.32,y+1,b],.045,'#c9a02c');gp_tubo(F,[1.32,y+1,z-.5],[1.32,y+1,z+.7],.045,'#c9a02c');gp_tubo(F,[.5,y+1,z+.7],[1.32,y+1,z+.7],.045,'#c9a02c');gp_tubo(F,[.5,y,z+.7],[.5,y+1,z+.7],.045,'#c9a02c');const l=tq_l(y);gp_tubo(F,[1.1,y-.08,z-.4],[Math.min(l,1.1),y-.9,l],.07,TQC.c);gp_tubo(F,[.5,y-.08,z-.4],[.5,y-.08,l],.07,TQC.c)}
 /* baranda redonda, abierta en la escalera */const n=26,R=4.42,p=(i,y)=>{const a=i/n*2*PI;return[Math.sin(a)*R,y,Math.cos(a)*R]};for(let i=1;i<n;i++){gp_tubo(F,p(i,H),p(i,H+1.05),.05,i%5?TQC.g:TQC.o);if(i<n-1)for(const y of[.55,1.05])gp_tubo(F,p(i,H+y),p(i+1,H+y),y>1?.055:.035,TQC.g)}}
/* lote: placa, cerca de alambre con el porton abierto, avisos y monte */
function tq_lote(){const F=tq_F(),L=7.1,al=(a,b)=>{const q=F.w(a,b);return alt(...q)-F.y0-.06};F.p(UNO,'#a59d90',0,-.07,0,2.4,.22,2.4,0,0,CONC);F.p(UNO,'#a59d90',0,-.07,4.9,1.8,.22,1.7,0,0,CONC);
 const lado=(a0,b0,a1,b1)=>{const l=Math.hypot(a1-a0,b1-b0),n=Math.max(1,Math.round(l/2.3)),P=i=>[a0+(a1-a0)*i/n,b0+(b1-b0)*i/n];for(let i=0;i<=n;i++){const[a,b]=P(i),y=al(a,b);F.p(UNO,i%3?'#2f2a27':'#5b4a3c',a,y+.85,b,.13,1.7+r2()*.4,.13,r2(),(r2()-.5)*.08,MADE);if(i<n){const[c,d]=P(i+1),Y=al(c,d);for(const h of[.35,.75,1.15,1.6])gp_tubo(F,[a,y+h,b],[c,Y+h,d],.018,'#8d8880');if(i%2)gp_tubo(F,[a,y+.35,b],[(a+c)/2,y+1.1,(b+d)/2],.018,'#8d8880')}}
  F.ch((a0+a1)/2,(b0+b1)/2,Math.max(.16,Math.abs(a1-a0)),Math.max(.16,Math.abs(b1-b0))).alto=1.75};
 lado(-L,-L,L,-L);lado(-L,-L,-L,L);lado(L,-L,L,L);lado(-L,L,-1.5,L);lado(1.5,L,L,L);
 /* porton de tubo, abierto hacia adentro */{const y=al(1.5,L),X=1.62,q=(b0,y0,b1,y1)=>gp_tubo(F,[X,y+y0,b0],[X,y+y1,b1],.06,'#7f8a90');q(L-.1,.15,L-2.6,.15);q(L-.1,1.6,L-2.6,1.6);q(L-.1,.15,L-.1,1.6);q(L-2.6,.15,L-2.6,1.6);q(L-.1,.15,L-2.6,1.6)}
 F.p(UNO,'#e9e4d4',-3,al(-3,L)+1.2,L+.09,1.5,.8,.03);F.l('PELIGRO',1.4,.34,'#e9e4d4','#b3261e',-3,al(-3,L)+1.38,L+.115);F.l('NO SUBIR',1.4,.3,'#e9e4d4','#22262b',-3,al(-3,L)+1.03,L+.115);
 
 for(let i=0;i<(BAJO?14:34);i++){const a=r2()*2*PI,d=4.5+r2()*2.6,x=Math.sin(a)*d,b=Math.cos(a)*d;if(Math.abs(x)<1.6&&b>0)continue;F.pa(x,al(x,b),b,.25+r2()*.4)}}
/* entrada de tierra desde la Calle 16, con almendros, piedras y llantas medio enterradas (foto) */
function tq_trocha(){const F=tq_F(),q=F.w(0,7.2),P=[[-436.5,-80.2],[-438,-86],[-438,-91],q],y=(x,z)=>alt(x,z)+.055;for(let i=0;i<P.length-1;i++){const[a,b]=P[i],[c,d]=P[i+1],l=Math.hypot(c-a,d-b),n=Math.ceil(l/2),nx=-(d-b)/l*1.3,nz=(c-a)/l*1.3;for(let k=0;k<n;k++){const u=k/n,v=(k+1)/n,p=(t,s)=>{const x=a+(c-a)*t+nx*s,z=b+(d-b)*t+nz*s;return[x,y(x,z),z]};quad('#a08763',p(u,1),p(v,1),p(v,-1),p(u,-1),TIER)}}
 for(const[x,z,k]of[[-431.4,-85.4,.85],[-444.5,-92,.8]]){su_arbol(x,z,k,['#4f7a34','#6a8a3c','#41682c'],1);choca(x,z,.6,.6);SOMBRAS.push([x,z,2.6*k]);for(let i=0;i<8;i++){const a=i*.8+r2()*.3;pon(BOL12,pic2(['#cfc8ba','#b7afa0','#ddd8cc']),x+Math.sin(a)*1.2,alt(x,z)+.1,z+Math.cos(a)*1.2,r2()*3,.2+r2()*.1,.14,.16)}}
 for(let i=0;i<5;i++){const x=-433.8+i*.62,z=-88.2-i*.22;pon(TUBO,i%2?'#26282a':'#c9a02c',x,alt(x,z)+.08,z,1.9,.6,.16,.6,PI/2)}
 const x=-434.4,z=-82.6,G=pu_F(x,z,-.45,alt(x,z));G.p(UNO,'#6b5138',0,.9,0,.1,1.8,.08,0,0,MADE);G.p(UNO,'#8a6a45',0,1.55,.05,1.5,.36,.04,0,0,MADE);G.l('AL TANQUE',1.4,.28,'#8a6a45','#f7f0dc',0,1.55,.075)}
OBRAS2.push([TQ_.x,TQ_.z,8,tq_torre],[TQ_.x,TQ_.z,8,tq_escalera],[TQ_.x,TQ_.z,11,tq_lote],[-438,-87,14,tq_trocha]);
