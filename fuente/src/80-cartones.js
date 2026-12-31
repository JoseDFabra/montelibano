/* ---- cartones: flechas encima de las motos que faltan, motos que no se mueven, y Don Rafa vuelve a llamar cada dia del juego (24 min) ---- */
const FL={g:null,u:0};
{const s=new T.Shape();s.moveTo(0,0);s.lineTo(.42,.5);s.lineTo(.17,.5);s.lineTo(.17,1.05);s.lineTo(-.17,1.05);s.lineTo(-.17,.5);s.lineTo(-.42,.5);s.closePath();
 const g=new T.ShapeGeometry(s),o=g.clone();o.scale(1.24,1.16,1);o.translate(0,-.1,-.02);
 const mat=c=>new T.MeshBasicMaterial({color:c,side:T.DoubleSide,fog:false,depthTest:false,transparent:true}),A=mat('#1d2a3a'),B=mat('#ffc928');
 FL.g=PM.slice(0,4).map(()=>{const G_=new T.Group(),a=new T.Mesh(o,A),b=new T.Mesh(g,B);a.renderOrder=60;b.renderOrder=61;G_.add(a,b);G_.visible=false;S.add(G_);return G_})}
function fl_motos(){const on=!!(act&&act.m.car);
 if(on)for(let i=0;i<act.m.jun.length;i++){const m=cartones[i].moto;let v=VEHS.find(q=>q.pm===i);if(!v){const p=PM[i];v={m,tp:'moto',x:p[0],z:p[1],a:p[2]+.25,v:0,w:0,tum:0,tumT:0,vx:0,vz:0,sucio:1,pm:i};VEHS.push(v)}
  if(v!==J.veh){const p=PM[i];if(Math.hypot(v.x-p[0],v.z-p[1])>.03||v.tum||v.v||v.vx||v.vz){v.x=p[0];v.z=p[1];v.a=p[2]+.25;v.v=v.w=v.vx=v.vz=v.tum=v.tumT=0;if(m.tumba)m.tumba(0);v.sucio=1}}}
 for(let i=0;i<4;i++){const f=FL.g[i],si=on&&act.f[i]&&!ESC&&!pausa;f.visible=si;if(!si)continue;const p=PM[i],d=Math.hypot(p[0]-cam.position.x,p[1]-cam.position.z),k=Math.max(.8,d/17);f.position.set(p[0],piso(p[0],p[1])+1.75+Math.abs(Math.sin(reloj*3.4+i))*.35*k,p[1]);f.scale.setScalar(k);f.rotation.y=Math.atan2(cam.position.x-p[0],cam.position.z-p[1])}}
{const p=paso;paso=function(dt){p(dt);fl_motos();
 if(jug&&!pausa&&G.h&&G.h.cartones){if(act&&act.m.car){G.cfd=0;return}G.cfd=(G.cfd||0)+dt;
  if((FL.u-=dt)<0){FL.u=1;const g=MI.g[0];if(G.cfd>=60&&!(or_esp('cartones')>0)&&!act&&!ESC&&!MI.of&&J.pie&&!CF.pri&&Math.hypot(g.x-J.x,g.z-J.z)<16){G.cfd=0;g.no=0;CF.pri=1;CF.t=CF.f=CF.qui=CF.di=0;g.an=cf_camina;guarda()}}}}}
window.flechas={FL,fl_motos};
