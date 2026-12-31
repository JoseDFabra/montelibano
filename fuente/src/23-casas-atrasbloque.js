/* ---- Atras de El Bloque: Avenida La Candelaria (doble calzada pavimentada, dato del dueno dic-2026) y sus transversales, casa por casa ----
 Fotos: Street View jul-2026 (Calle 25 y esquina de la Cra 13C), jul-2019 (Cra 13 y arranque de la avenida), feb-2013 (lo demas: sin nueva) y satelite 2026.
 'sat 2026' = se ve el techo y el lote; la fachada es inventada, sobria. Trazado en casas/calles-zbloque.json. */
const ab_AV='Avenida La Candelaria',ab_N='2013, sin nueva',ab_S='sat 2026, fachada inventada';
/* fachadas comunes: p puerta, v ventana, g porton, V ventanal, c calado; se reparten en el ancho */
const ab_f=(w,s,p='#5a3a24',r='#2b2f31',dis=0)=>{const A={p:1,v:1.4,g:2.6,V:2.2,c:.8},L=[...s],T=L.reduce((a,k)=>a+A[k],0),g=(w-T)/(L.length+1);let a=g;return L.map(k=>{const q=+a.toFixed(2);a+=A[k]+g;return k==='p'?{k:'puerta',a:q,w:1,h:2.15,col:p,tipo:'panel'}:k==='g'?{k:'porton',a:q,w:2.6,h:2.3,col:r}:k==='c'?{k:'calado',a:q,w:.8,h:.6,y:1.9}:{k:'ventana',a:q,w:A[k],h:1.2,y:.95,reja:r,dis}})};
{const S=(l,L)=>L.forEach(([t,w,o])=>{const q={...o},{f,fp,fr,fd}=q;q.f=typeof f==='string'?ab_f(w,f,fp,fr,fd):f||[];delete q.fp;delete q.fr;delete q.fd;CASAS.push({c:S.c,l,t,w,d:10,h:3,...(q.lote?{}:{techo:'zinc',ct:'#8d9092',al:.8,sub:1.1}),...q})});
 const piso2=(w,o)=>o.map(e=>({...e,piso:1}));
 S.c=ab_AV;
 /* lado oriente: de la Cra 13 a la Cra 13C */
 S(-1,[[15,15,{d:14,p:3,h:3,col:'#f1f0ec',zo:'#c8202a',zh:.5,techo:'losa',para:.6,n:'esquina blanca de tres pisos con base roja',foto:'2019-07',ex:['palma','cables'],
   f:[...[.5,4.2,7.9,11.6].map(a=>({k:'cortina',a,w:2.9,h:2.35,col:'#e6e6e2'})),...[0,3.7,7.4,11.1,14.6].map(a=>({k:'columna',a,w:.4,col:'#c8202a'})),...[1,2].flatMap(piso=>[{k:'ventana',a:1.2,w:1.2,h:1.3,y:.9,piso},{k:'puerta',a:5.4,w:1,h:2.1,piso,col:'#3a2a22'},{k:'ventana',a:8.6,w:1.2,h:1.3,y:.9,piso},{k:'ventana',a:12.2,w:1.2,h:1.3,y:.9,piso},{k:'balcon',a:3.6,w:4.6,piso,fo:.9,tipo:'balaustre',col:'#f1f0ec'}])],le:[{t:'The Diner',a:4.6,w:3.4,h:.5,y:2.44,f:'#c8202a',l:'#ffffff'}]}],
  [32.4,10.2,{d:13,col:'#efeeea',zo:'#c8202a',zh:.35,techo:'losa',para:.5,n:'blanca baja de franja roja',foto:'2019-07',f:'vpvg',fr:'#d9dad6',terraza:{f:2.4,al:.12,piso:'#b9b3a6',techo:'losa',columnas:3},ex:['arbol']}],
  [42.8,17,{d:14,col:'#eceae4',techo:'losa',para:.6,n:'blanca de reja blanca y palmas',foto:ab_N,f:'VpVcg',fr:'#f2f2ee',terraza:{f:3,al:.2,piso:'#c9c3b6',reja:'#f4f4f0',rh:1.1,columnas:3,techo:'losa'},ex:['palma','matera']}],
  [60.2,13,{d:14,col:'#dfe0dc',techo:'losa',para:.4,n:'casa de reja negra y murito',foto:ab_N,f:'VpV',terraza:{f:2.8,al:.15,piso:'#a4513c',reja:'#1f2224',rh:.8,muro:.5,columnas:3,techo:'losa'},ex:['matera','arbol']}],
  [73.6,12,{d:14,col:'#e6dfd0',ct:'#7d8184',n:'casa del patio de almendros',foto:ab_S,f:'vpg',ex:['arbol']}],
  [86,8.6,{d:11,col:'#d9d6cc',ct:'#dfe3e4',n:'casa de techo claro antes del humedal',foto:ab_S,f:'vpv',ex:['arbol']}],
  /* frente al humedal: los techos azules y blancos que se ven en el satelite */
  [209,9,{d:9,lote:'muro',h:2.2,col:'#a9a69e',tex:'bloque',n:'muro de bloque con mangos',foto:ab_N,f:[{k:'porton',a:3,w:3,h:2.1,col:'#5f6b70'}]}],
  [218.6,15,{d:14,col:'#e9ece9',ct:'#9db4c6',sub:1.8,n:'casa grande de techo azul claro',foto:ab_S,f:'vgpv',ex:['arbol']}],
  [266,13,{d:13,col:'#eceae2',ct:'#dfe5e8',sub:1.6,n:'casa de techo blanco en la curva',foto:ab_S,f:'vpvg'}],
  [279.6,12,{d:13,col:'#dde4e6',ct:'#a9bccb',sub:1.6,n:'casa de techo azulado en la curva',foto:ab_S,f:'gpv',ex:['arbol']}]]);
 /* lado occidente */
 S(1,[[52,20,{d:9,lote:'baldio',n:'lote enmontado de la Cra 13B',foto:ab_S,ex:['arbol']}],
  [73,12.5,{d:12,col:'#eeeeea',n:'blanca de reja azul detrás del mango',foto:ab_N,f:'vpv',fr:'#3f6fa5',terraza:{f:2.2,al:.12,piso:'#b5afa2',techo:'zinc',columnas:3},ex:['arbol']}],
  [86,13,{d:11,h:3.2,col:'#f0efea',techo:'losa',para:.7,varillas:1,n:'blanca de ventanal cuadriculado, plancha para segundo piso',foto:ab_N,f:'Vpv',fr:'#f4f4f0',ex:['tanque','matera']}],
  [100.8,9.8,{d:9.5,col:'#a39f96',tex:'bloque',caida:'frente',n:'bloque gris sin pañetar con zinc',foto:ab_N,f:'vpv'}],
  [110.8,14,{d:14,col:'#d6d3ca',ct:'#aeb6ba',n:'casa ancha de techo claro',foto:ab_S,f:'vpvg',ex:['arbol']}],
  [125.2,13,{d:14,col:'#cfd4d3',ct:'#9aa6ad',n:'casa de dos aguas y antejardín',foto:ab_S,f:'gpv',ex:['matera']}],
  [138.6,9.5,{d:9,lote:'jardin',n:'patio con matas de la esquina de la 23B',foto:ab_S}],
  [168.6,22,{d:14,h:3,col:'#eeede6',zo:'#8b8d8c',zh:.5,ct:'#9c5f45',sub:2.2,caida:'lados',n:'casa larga de culata calada, corredor y malla',foto:ab_N,f:[{k:'ventana',a:3,w:1.4,h:1.2,y:.95},{k:'puerta',a:7,w:1,h:2.15,col:'#7a4a2c'},{k:'ventana',a:10.4,w:1.4,h:1.2,y:.95},{k:'puerta',a:14,w:1,h:2.15,col:'#7a4a2c'},{k:'ventana',a:17.6,w:1.4,h:1.2,y:.95}],terraza:{f:2.6,al:.12,piso:'#a8a39a',techo:'zinc',ct:'#9c5f45',columnas:5,cc:'#6d6a62'},ex:['arbol']}],
  [252.6,14.6,{d:13,ret:3,col:'#eef0ee',zo:'#2f7f8f',zh:.8,techo:'losa',para:.6,n:'centro de salud Soluciones Especializadas',foto:ab_S,f:[{k:'ventana',a:1.2,w:2,h:1.2,y:1,reja:0},{k:'vidrio',a:5.6,w:3.6,h:2.4},{k:'ventana',a:11.4,w:2,h:1.2,y:1,reja:0}],le:[{t:'SOLUCIONES ESPECIALIZADAS',a:3.6,w:7.6,h:.42,y:2.5,f:'#ffffff',l:'#1f6f80'}],ex:['aire','matera']}],
  [270.6,13,{d:12,lote:'muro',h:2.2,col:'#b0603c',tex:'ladrillo',n:'patio de tierra con carpa',foto:ab_S,f:[{k:'porton',a:4.5,w:3.4,h:2.1,col:'#4a5560'}]}],
  [284.4,10,{d:13,col:'#efeeea',zo:'#8d8f90',techo:'losa',para:.7,n:'blanca de remate rojo',foto:ab_N,cornisa:0,f:'vpv'}],
  [296.4,8.6,{d:12,col:'#c9c6bc',n:'gris de dos aguas',foto:ab_S,f:'vpg'}],
  [305.2,10,{d:12,col:'#b9b5aa',tex:'bloque',n:'bloque con trinitaria en la entrada',foto:ab_N,f:'pvv',ex:['arbol']}],
  [316.2,13,{d:8,lote:'baldio',n:'esquina de tierra de la Cra 14',foto:ab_N,ex:['arbol']}],
  [357.6,8,{d:9.5,col:'#b9bccf',n:'lila bajo los almendros',foto:ab_N,f:'vpv',ex:['arbol']}],
  [366,9.6,{d:12,col:'#c9b8a4',ct:'#9a4a3a',n:'reja roja con trinitaria',foto:ab_N,f:'vpv',terraza:{f:3,al:.15,piso:'#a4513c',reja:'#a02a24',rh:2,dis:1,techo:'zinc',ct:'#9a4a3a',columnas:3,cc:'#a02a24'},ex:['matera']}],
  [376,9,{d:12,col:'#d4cdb8',n:'crema de zinc',foto:ab_S,f:'vpv'}],
  [385.4,9,{d:12,col:'#a9c3cf',ct:'#4f7fb0',n:'casa de techo azul',foto:ab_S,f:'pvg'}],
  [394.8,9,{d:12,col:'#cbc6ba',tex:'bloque',n:'bloque con seto',foto:ab_S,f:'vpv',ex:['arbol']}],
  [404.2,9.6,{d:12,col:'#d9c999',ct:'#6f665c',n:'beige de baranda con la ropa colgada',foto:ab_N,f:'Vpv',terraza:{f:2.4,al:.2,piso:'#a9a499',reja:'#8a4a30',rh:.9,techo:'zinc',ct:'#6f665c',columnas:3},ex:['ropa','postes']}],
  [414.2,9.8,{d:12,h:3.2,col:'#efeeea',techo:'losa',para:.5,n:'blanca de portón de reja',foto:ab_N,f:'pvg',fr:'#e6e6e0',terraza:{f:2.6,al:.12,piso:'#c4beb0',reja:'#e6e6e0',rh:1.4,techo:'losa',columnas:2}}],
  [424.4,9.4,{d:12,col:'#e6e2d6',tex:'panete',n:'blanca con muro de matas',foto:ab_N,f:'vpv',ex:['matera']}],
  [434.2,9,{d:12,ret:2.4,pi:'tierra',col:'#9a5a44',n:'casa alta detrás del jardín, con rampa',foto:ab_N,f:'vpv',ex:['arbol']}],
  [443.6,8,{d:12,col:'#d9732f',n:'naranja de materas de escalón',foto:ab_N,f:'pvv',ex:['matera'],terraza:{f:2,al:.35,piso:'#8d8a82',techo:'zinc',columnas:2}}],
  [452.6,8,{d:12,col:'#2f62a8',n:'azul de puerta clara',foto:ab_N,f:'vpv',fp:'#e6e2d6'}],
  [461,8.6,{d:12,col:'#b8b3a8',tex:'bloque',n:'bloque a la vista',foto:ab_S,f:'vpv'}],
  [474.6,9,{d:12,col:'#a9aaa8',ct:'#7b756c',al:1.3,caida:'lados',n:'gris pañetada de alero largo',foto:ab_N,f:'vpv',fd:1,ex:['arbol']}],
  [484,8,{d:12,col:'#efede8',zo:'#a3382e',zh:.5,techo:'losa',para:.8,n:'blanca de remate y baranda roja',foto:ab_N,f:'vpv',fr:'#a3382e',terraza:{f:2.2,al:.15,piso:'#a4513c',reja:'#a3382e',rh:.9,techo:'losa',columnas:2}}],
  [492.4,8.2,{d:9,col:'#d8d4c8',n:'esquina de la Carrera 16',foto:ab_S,f:'pvv'}]]);
 /* Carrera 13 al oriente (jul-2019) */
 S.c='Carrera 13 oriente';
 S(-1,[[31,10,{d:11,col:'#dfe0dd',techo:'losa',para:.4,n:'gris claro de reja negra',foto:'2019-07',f:'VpV',terraza:{f:2.4,al:.12,piso:'#8f8c85',reja:'#1f2224',rh:1.3,columnas:3,techo:'losa'}}],
  [41.4,8,{d:11,lote:'muro',h:2.6,col:'#c4c5c2',n:'muro de portón negro',foto:'2019-07',f:[{k:'porton',a:2.4,w:3.6,h:2.4,col:'#25282b'}]}],
  [49.8,27,{d:18,lote:'baldio',n:'lote de pasto de la esquina de la 25',foto:'2019-07'}]]);
 S(1,[[39,10,{d:10,col:'#a9573c',tex:'ladrillo',ct:'#8d9092',n:'ladrillo bajo junto a la palma',foto:'2019-07',f:'vpv',ex:['palma']}],
  [49.4,13,{d:11,col:'#e9eae6',zo:'#8a8d8c',zh:.6,caida:'frente',n:'blanca de zinc y ventanas oxidadas',foto:'2019-07',f:'vVpv',fr:'#6a4030',ex:['arbol']}]]);
 /* Calle 25 (jul-2026) */
 S.c='Calle 25 norte';
 S(1,[[7,14,{d:12,p:2,h:2.9,col:'#ece6d8',techo:'teja',ct:'#a4553c',n:'dos pisos de teja y reja negra',foto:'2026-07',f:[...ab_f(14,'gpV','#5a3a24','#1f2224'),...piso2(14,ab_f(14,'vVv'))],terraza:{f:2.8,al:.15,piso:'#c9b8a0',reja:'#1f2224',rh:1.2,muro:.5,columnas:3,techo:'losa'},ex:['arbol']}],
  [21.4,13,{d:12,p:2,h:2.8,col:'#efeeea',techo:'teja',ct:'#9a5a44',n:'blanca de dos pisos, entrada enchapada',foto:'2026-07',f:[...ab_f(13,'vpg','#5a3a24','#e6e6e0'),...piso2(13,ab_f(13,'vv'))],ret:2.4,pi:'#d9b9a4',ex:['arbol']}],[35.2,9,{d:9,ret:2,pi:'pasto',col:'#f0eeea',techo:'losa',para:.4,n:'blanca del prado y el murito, esquina de la 13C',foto:'2026-07',f:'vpv',ex:['arbol']}]]);
 S(-1,[[8,14,{d:12,ret:1.8,pi:'#b0604c',col:'#f0efeb',techo:'losa',para:.6,n:'blanca del óvalo calado, andén rojo',foto:'2026-07',f:[{k:'calado',a:3.4,w:1.8,h:1,y:1.3},{k:'puerta',a:8,w:1.1,h:2.15,col:'#6a4630'},{k:'ventana',a:10.6,w:1.6,h:1.2,y:.95}],ex:['arbol']}],
  [22.4,13,{d:12,ret:2,col:'#eeece6',techo:'losa',para:.5,n:'blanca de jardín de crotos',foto:'2026-07',f:'gpv',fr:'#dfe0da',ex:['arbol','matera']}],
  [36,13,{d:12,col:'#e2ddd0',ct:'#a59a90',n:'crema de reja blanca',foto:'2026-07',f:'vpv',fr:'#f0f0ec',terraza:{f:2.2,al:.12,piso:'#b9b3a6',techo:'zinc',columnas:3},ex:['arbol']}],[49.6,10,{d:10,lote:'jardin',n:'jardín del fondo de la 25',foto:'2026-07',ex:['arbol']}]]);
 /* Carrera 13C: edificio amarillo de dos pisos de bloque, anden de losas (2013); esquina con prado y murito (2026) */
 S.c='Carrera 13C';
 S(-1,[[43.6,22,{d:9,p:2,h:3.1,col:'#dfa032',tex:'bloque',ct:'#a9542f',caida:'frente',al:1,n:'edificio amarillo de bloque, dos pisos de ventanas de celosía',foto:'2026-07 y 2013',f:[...[1,4.4,7.8,13.2,16.6,19.6].map(a=>({k:'ventana',a,w:1.6,h:1.1,y:1.1,tipo:'celosia',reja:'#f0efe8'})),{k:'puerta',a:11.2,w:1.1,h:2.15,col:'#eceae2',tipo:'metal'},...[1,4.4,7.8,11,14.2,17.4,19.9].map(a=>({k:'ventana',a,w:1.6,h:1.1,y:1.1,tipo:'celosia',reja:'#f0efe8',piso:1}))]}],
  [27,14,{d:5,lote:'muro',h:2.4,col:'#b5b0a4',tex:'bloque',n:'muro de los patios de la avenida',foto:ab_N,ex:['arbol']}]]);
 /* Carrera 13B */
 S.c='Carrera 13B';
 S(1,[[20,12.4,{d:4,lote:'jardin',n:'antejardín de la esquina',foto:ab_N,ex:['arbol']}],[33,12,{d:8,h:3.1,col:'#f2f1ec',techo:'losa',para:.8,n:'blanca moderna de columnas naranja inclinadas',foto:ab_N,f:'VpV',terraza:{f:2.4,al:.12,piso:'#b9b3a6',techo:'losa',columnas:3,cc:'#e07a4a'},ex:['matera']}],
  [45.4,10,{d:10,p:2,h:2.9,col:'#a9573c',cols:['#dfe3c0','#a9573c'],tex:'ladrillo',n:'dos pisos de ladrillo con balcón verde claro',foto:ab_N,f:[...ab_f(10,'vpv'),...piso2(10,ab_f(10,'vp')),{k:'balcon',a:1,w:8,piso:1,fo:.9,tipo:'muro',col:'#c9d79a'}],ex:['arbol']}],
  [55.8,11,{d:9,lote:'baldio',n:'solar con mesas y materas bajo los palos',foto:ab_N,ex:['arbol','sillas']}],
  [67.2,14,{d:11,col:'#8f8d87',tex:'bloque',caida:'frente',n:'bloque gris con techo de zinc',foto:ab_N,f:'vp',ex:['arbol']}],
  [81.6,12,{d:10,col:'#d9d4c6',n:'casa de zinc claro',foto:ab_S,f:'vpv'}],[94,12,{d:10,col:'#cfd4d3',ct:'#a9b4ba',n:'casa de dos aguas gris',foto:ab_S,f:'pvg'}]]);
 S(-1,[[17,14,{d:4,lote:'baldio',n:'seto de mangos del lote de la esquina',foto:ab_N,ex:['arbol']}],[32,18,{d:6,lote:'baldio',n:'lote de mangos',foto:ab_N,ex:['arbol']}],[52,13,{d:10,col:'#eceae4',techo:'losa',para:.4,n:'blanca de palmas y almendros recortados',foto:ab_N,f:'vpg',ex:['arbol','palma']}],
  [65.4,14,{d:10,col:'#f0eeea',ct:'#8d9092',n:'blanca de ventanas de madera y coralitos',foto:ab_N,f:'vpv',fp:'#7a3a2a',fr:'#7a3a2a',terraza:{f:2.2,al:.15,piso:'#b9b3a6',techo:'zinc',columnas:4,cc:'#f0eeea'},ex:['arbol']}]]);
 /* Calle 23B, del recodo a la avenida */
 S.c='Calle 23B';
 S(1,[[42,13,{d:10,col:'#c4bfb3',n:'gris de portones blancos',foto:ab_N,f:'gpv',fr:'#e9e9e4'}],[55.4,13,{d:10,col:'#a8a499',tex:'bloque',ct:'#9a8a7c',caida:'frente',al:1.4,n:'gris de puertas de madera y corredor',foto:ab_N,f:'pvp',fp:'#8a4a2c',terraza:{f:2.2,al:.12,piso:'#8f8c85',techo:'zinc',ct:'#9a8a7c',columnas:4,cc:'#8a5a3a'}}],
  [68.8,12,{d:10,col:'#aaa69c',tex:'bloque',ct:'#9a8a7c',n:'bloque a medio pañetar',foto:ab_N,f:'pv',fp:'#8a4a2c'}],[81.2,13,{d:8,lote:'muro',h:2,col:'#a7a49b',tex:'bloque',n:'muro de bloque con almendro',foto:ab_N,ex:['arbol']}],[94.6,12,{d:8,lote:'baldio',n:'pasto de la esquina',foto:ab_N}]]);
 S(-1,[[50.8,10.6,{d:9,col:'#7f8588',p:2,h:2.8,techo:'losa',n:'gris de dos pisos con tanque',foto:ab_N,f:[...ab_f(10.6,'vpg'),...piso2(10,ab_f(10.6,'vv'))],ex:['tanque']}],[62,13,{d:7,lote:'muro',h:2.1,col:'#d6d3ca',n:'tapia blanca entre árboles',foto:ab_N,ex:['arbol']}],[76,13,{d:6,lote:'baldio',n:'solar cercado',foto:ab_N,ex:['arbol']}]]);
 /* Carrera 14 */
 S.c='Carrera 14 norte';
 S(1,[[15,10,{d:8,lote:'baldio',n:'escombros de la esquina',foto:ab_N}],[25.4,16,{d:10,col:'#9a978f',tex:'bloque',caida:'atras',para:.6,n:'bloque gris de portón blanco',foto:ab_N,f:'gv',fr:'#e6e6e0',ex:['matera']}],
  [41.8,11,{d:10,col:'#eceae6',zo:'#4a4f9a',zh:.7,n:'blanca de zócalo azul',foto:ab_N,f:'vpv',fr:'#f0f0ec',ex:['arbol']}],[53.2,11,{d:10,col:'#3fa9ac',n:'turquesa de rejas negras',foto:ab_N,f:'vpv',ex:['arbol']}],[64.6,12,{d:10,col:'#d9d2c0',n:'crema bajo los almendros',foto:ab_N,f:'vpg',ex:['arbol']}]]);
 S(-1,[[22.6,12,{d:9,col:'#7fae3c',n:'verde limón de los almendros',foto:ab_N,f:'vpv',fr:'#d9d4c8',ex:['arbol']}],
  [49.8,9.8,{d:8,col:'#e6e1d2',ct:'#a5553c',n:'crema de reja negra y materas',foto:ab_N,f:'vpv',terraza:{f:2.4,al:.12,piso:'#a4513c',reja:'#2b2724',rh:1.6,techo:'zinc',ct:'#a5553c',columnas:3},ex:['matera']}],
  [60,12,{d:8,col:'#e0a94a',techo:'losa',para:.5,n:'amarilla de terraza gris y materas de barro',foto:ab_N,f:'pVv',terraza:{f:2.4,al:.35,piso:'#a9a8a4',techo:'losa',columnas:2},ex:['matera','arbol']}]]);
 /* Calle 23B entre 14 y 16 */
 S.c='Calle 23B sur';
 S(1,[[18.6,7.4,{d:8,col:'#e2dccb',n:'crema de esquina',foto:ab_S,f:'pvv'}],[26.4,9.4,{d:10,col:'#c9b0c6',ct:'#8a6a50',caida:'lados',al:1.2,n:'lila de baranda negra',foto:ab_N,f:'Vpv',terraza:{f:1.8,al:.35,piso:'#b9b3a6',reja:'#2b2f31',rh:.9}}],
  [36.2,8.6,{d:10,col:'#efeeea',techo:'losa',para:.7,n:'blanca de terraza clara',foto:ab_N,f:'pv',terraza:{f:1.8,al:.35,piso:'#d9d6cc',columnas:2,techo:'losa'}}],[45.2,9.4,{d:10,col:'#a5a29a',ct:'#7d6a58',n:'gris de ventana de rombos',foto:ab_N,f:'Vp',fr:'#6a4632',fd:1}],[55,8.6,{d:10,col:'#c98a94',n:'rosada tras el almendro',foto:ab_N,f:'vp',ex:['arbol']}]]);
 S(-1,[[26,10,{d:9,col:'#3f94a8',ct:'#5f6466',n:'azul petróleo de reja blanca',foto:ab_N,f:'vp',terraza:{f:1.8,al:.12,piso:'#a9a499',reja:'#f0f0ec',rh:1}}],[36.4,14,{d:8,lote:'muro',h:1.8,col:'#5f7a3c',n:'cerca viva recortada',foto:ab_N,ex:['arbol']}]]);
 /* Calle 23A entre 14 y 16 */
 S.c='Calle 23A norte';
 S(1,[[13,13,{d:10,col:'#e3cf97',zo:'#9a4a34',zh:.3,ct:'#9a5a44',caida:'frente',al:1.2,ret:2.2,pi:'pasto',n:'crema de zócalo terracota y techo oxidado',foto:ab_N,f:'vpV',fp:'#2b2724'}],[26.4,10,{d:9,lote:'jardin',n:'solar de plátanos',foto:ab_N,ex:['arbol']}],
  [36.8,12,{d:10,p:2,h:2.8,cols:['#e6c3c8','#b06a78'],col:'#e6c3c8',ct:'#8d9092',n:'rosada de dos pisos con balcón calado',foto:ab_N,f:[...ab_f(12,'pvg'),...piso2(12,ab_f(12,'vpv')),{k:'balcon',a:.4,w:11.2,piso:1,fo:1,col:'#efeae6'}]}]]);
 S(-1,[[15.6,9.4,{d:9,col:'#a9573c',tex:'ladrillo',n:'ladrillo de porche con seto',foto:ab_N,f:'vpv',terraza:{f:2.2,al:.12,piso:'#a9a499',techo:'zinc',columnas:3},ex:['arbol']}],[25.4,11,{d:10,col:'#b9b5aa',n:'gris de ventana de hierro',foto:ab_N,f:'Vp',fr:'#6a4030',fd:1,ex:['arbol']}],[36.8,11,{d:10,col:'#8a4a34',tex:'ladrillo',n:'ladrillo de reja oscura',foto:ab_N,f:'gpv',ex:['arbol']}]])}
/* ===== punto sobre la avenida: t metros desde la Cra 13, l metros a la derecha (occidente +) ===== */
const ab_S_=(()=>{let T=0;return SEG.filter(s=>s.n===ab_AV).map(s=>{const q={s,t:T};T+=s.L;return q})})();
const ab_P=(t,l=0)=>{let q=ab_S_[0];for(const o of ab_S_)if(t>=o.t)q=o;const s=q.s,d=t-q.t;return[s.a[0]+s.ux*d-s.uz*l,s.a[1]+s.uz*d+s.ux*l]};
/* humedal La Candelaria y monte: sin casas de relleno */
{const f=(t0,t1,l0,l1)=>{for(let t=t0;t<t1-1;t+=24){const b=Math.min(t+24,t1);RESERVA.push([ab_P(t,l0),ab_P(b,l0),ab_P(b,l1),ab_P(t,l1)])}};f(113,208,-9.6,-40);f(235,265,-9.6,-34);f(293,498,-9.6,-46);f(192,248,9.6,36);
 RESERVA.push([[1004,35.5],[1026,23.5],[1048,8],[1056,20],[1030,60],[1004,60]])}
/* ===== separador: sardinel, tierra y pasto, ixoras rojizas y crotos; un arbolito redondo a ratos (asi se ve en el satelite 2026) ===== */
function ab_separador(s,pt,f0,f1){const N=Math.ceil(s.L/3),R=Math.atan2(s.ux,s.uz),V=['#4f7a34','#5d8a3c','#41682c'],O=['#7a4a28','#8a4428','#93382a','#66752e'];
 for(let i=Math.round(N*f0);i<Math.round(N*f1);i++){const c=su_sep(s,i);if(!c.ok)continue;const L=s.L/N,m=pt(s.L*i/N+L/2,0),y=m[1]-.045-s.ci*.0009,x=m[0],z=m[2],h=su_h(i*3+2,s.i+91),g=su_h(i+4,s.i*7+3);
  for(const e of[-1,1])pon(UNO,'#cfcabd',x-s.uz*e*.82,y+.1,z+s.ux*e*.82,R,.17,.28,L+.03,0,CONC);pon(UNO,g<.35?'#93755a':'#7f9446',x,y+.09,z,R,1.5,.24,L,0,g<.35?TIER:PAST);
  for(const e of[-1,1])if(!su_sep(s,i+e).ok)pon(UNO,'#d9b13c',x+s.ux*e*(L/2-.08),y+.1,z+s.uz*e*(L/2-.08),R,1.7,.28,.17,0,CONC);
  if(h>.9){pon(TRONCO,'#efece2',x,y+.7,z,h*7,.2,1.3,.2,0,CONC);su_lobo(x,y+2.1,z,1.15,1,V[i%3],BAJO?4:7)}
  else if(h>.2)for(const a of BAJO?[0]:[-.75,.75])su_mata(x+s.ux*a,y+.2+.36,z+s.uz*a,.36+g*.16,g<.55?O[(i+(a>0))%4]:V[i%3],BAJO?3:4)}}
/* ===== bordes verdes ===== */
function ab_verde(t0,t1,l,malla){const g=Math.sign(l),n=Math.round((t1-t0)/(BAJO?14:9));
 if(malla){const p=ab_P(t0,l),q=ab_P(t1,l);en_malla(p,q,{h:1.8,den:3,brazo:0})}
 for(let i=0;i<n;i++){const p=ab_P(t0+(i+.2+r2()*.6)*(t1-t0)/n,l+g*(2.4+r2()*3)),k=.95+r2()*.5;su_arbol(p[0],p[1],k,pick(su_VER));SOMBRAS.push([p[0],p[1],3*k]);choca(p[0],p[1],.6,.6)}
 /* fondo tupido: masas de hojas a varias alturas */for(let i=0,m=Math.round((t1-t0)/(BAJO?7:4.6));i<m;i++){const p=ab_P(t0+(i+r2())*(t1-t0)/m,l+g*(9+r2()*15)),y=alt(...p),q=2.6+r2()*1.8;su_lobo(p[0],y+1.4+r2()*3.2,p[1],q,q*.85,pick(['#3f5f2e','#4a6b36','#37562b','#567638']),BAJO?4:5)}
 for(let i=0,m=Math.round((t1-t0)/(BAJO?9:5));i<m;i++){const p=ab_P(t0+r2()*(t1-t0),l+g*(1+r2()*13));su_mata(p[0],alt(...p)+.5,p[1],.8+r2()*.8,pick(su_VER),BAJO?3:4)}
 for(let i=0,m=(t1-t0)*(BAJO?.4:.9);i<m;i++){const p=ab_P(t0+r2()*(t1-t0),l+g*r2()*9);su_pasto(p[0],alt(...p),p[1],.5+r2()*.7)}}
for(const[a,b,l,m]of[[113,144,-10.2,0],[144,176,-10.2,0],[176,207,-10.2,1],[236,264,-10.2,0],[294,326,-10.2,1],[326,340,-10.2,0],[340,372,-10.2,0],[372,404,-10.2,0],[404,436,-10.2,0],[436,468,-10.2,0],[468,497,-10.2,0],[193,220,10.2,0],[220,247,10.2,0]]){const c=ab_P((a+b)/2,l*1.5);OBRAS2.push([c[0],c[1],(b-a)/2+8,()=>ab_verde(a,b,l,m)])}
/* tela turquesa que cierra el humedal en la Cra 13C y el fondo de la Calle 25 (jul-2026) */
OBRAS2.push([1032,20,24,()=>{const L=[[1004,34.6],[1026,22.2],[1047.5,7.6],[1051.5,1],[1050.5,-7]];for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/3);for(let j=0;j<n;j++){const p=k=>{const x=a[0]+(b[0]-a[0])*k/n,z=a[1]+(b[1]-a[1])*k/n;return[x,alt(x,z),z]},A=p(j),B=p(j+1),u=(q,h)=>[q[0],q[1]+h,q[2]],c=j&1?'#2fa7ae':'#38b3b8';pon(TUBO,'#7d5f3f',A[0],A[1]+.6,A[2],0,.08,1.3,.08);quad(c,u(A,.05),u(B,.05),u(B,1.05),u(A,1.05),LISO);quad(c,u(B,.05),u(A,.05),u(A,1.05),u(B,1.05),LISO)}choca((a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(b[0]-a[0],b[1]-a[1]),.25,Math.atan2(-(b[1]-a[1]),b[0]-a[0]))}
 for(const[x,z,k]of[[1012,41,1.3],[1027,33,1.2],[1040,26,1.35],[1052,14,1.1],[1022,48,1.4]]){su_arbol(x,z,k,pick(su_VER));SOMBRAS.push([x,z,3*k]);choca(x,z,.6,.6)}}]);
