/* node calle.js                       -> lista de calles con largo
   node calle.js "Calle 15" 120 1      -> punto, y enlace de Street View mirando de frente a la fachada del lado 1
   node calle.js "Calle 15" 0 1 14     -> todos los puntos cada 14 m de ese lado
   node calle.js donde LAT LON RUMBO   -> en que calle, lado y t cae lo que se ve de frente desde ahi
   t = metros desde el primer punto de la calle. Con nombre repetido: "Calle 17#2". lado 1/-1 = normal (-uz*l, ux*l) */
const fs=require('fs');const CALLES=new Function(fs.readFileSync(__dirname+'/src/10-calles.js','utf8')+';return CALLES')();
const cuenta={},C=CALLES.map(([n,w,q])=>{cuenta[n]=(cuenta[n]||0)+1;let L=0;const S=[];for(let i=0;i<q.length-1;i++){const[a,b]=[q[i],q[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);S.push({a,b,l,t0:L,ux:(b[0]-a[0])/l,uz:(b[1]-a[1])/l});L+=l}return{n:n+(cuenta[n]>1?'#'+cuenta[n]:''),w,S,L}});
const url=(x,z,dx,dz)=>`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${(7.98469-z/110574).toFixed(6)},${(-75.42132+x/110243).toFixed(6)}&heading=${Math.round((Math.atan2(dx,-dz)*180/Math.PI+360)%360)}&pitch=3&fov=90`;
const [,,a,b,c,d]=process.argv;
if(!a)for(const k of C)console.log(k.n,'largo',k.L|0,'ancho',k.w,'de',k.S[0].a,'a',k.S[k.S.length-1].b);
else if(a==='donde'){const z=-(b-7.98469)*110574,x=(+c+75.42132)*110243,h=d*Math.PI/180,dx=Math.sin(h),dz=-Math.cos(h);let m=null,e=1e9;for(const k of C)for(const s of k.S){const t=Math.max(0,Math.min(s.l,(x-s.a[0])*s.ux+(z-s.a[1])*s.uz)),D=Math.hypot(x-s.a[0]-s.ux*t,z-s.a[1]-s.uz*t);if(D<e){e=D;m=[k,s,t]}}const[k,s,t]=m,l=(-s.uz*dx+s.ux*dz)>0?1:-1,co=Math.abs(-s.uz*dx+s.ux*dz),si=dx*s.ux+dz*s.uz;console.log(k.n,'lado',l,'t del punto',(s.t0+t).toFixed(1),'t en la fachada',(s.t0+t+si/co*(k.w/2+1.7)).toFixed(1),'x,z',x.toFixed(1),z.toFixed(1),'a',e.toFixed(1),'m del eje')}
else{const k=C.find(k=>k.n===a),l=+(c||1);for(let t=+b;t<=(d?k.L:+b);t+=+(d||1)){const s=k.S.find(s=>t<=s.t0+s.l)||k.S[k.S.length-1],q=t-s.t0,x=s.a[0]+s.ux*q,z=s.a[1]+s.uz*q;console.log('t',t,'x,z',x.toFixed(1),z.toFixed(1),url(x,z,-s.uz*l,s.ux*l));if(!d)break}}
