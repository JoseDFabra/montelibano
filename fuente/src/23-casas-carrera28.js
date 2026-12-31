/* ---- Carrera 16 (la que pasa por detras del Parque San Isidro; el dueño la llama "28"), de la Calle 23 a la Calle 24, casa por casa por los dos lados ----
 Fotos: casas/fotos-carrera28.json. Street View solo ofrece feb-2013 aqui (sin "Ver mas fechas"); techos y lotes nuevos: satelite 2026.
 a se mide desde la izquierda de quien mira la fachada. Fachadas con foto 'satelite 2026' son supuestas. */
if(cr_calle('Carrera 16#2')>=0){const V='2013, sin nueva',S='satelite 2026',N='#24282c',B='#f1f0ea',C='Carrera 16#2',
 v=(a,w=1.4,o={})=>({k:'ventana',a,w,h:1.25,y:.9,reja:B,...o}),p=(a,col='#4a3324',o={})=>({k:'puerta',a,w:.98,h:2.15,col,...o}),L={techo:'losa',para:.75},Z={techo:'zinc',ct:'#9aa3a6',al:.8,sub:1.1,caida:'frente'},E={techo:'eternit',ct:'#8d8a83',al:.9,sub:1.2,caida:'frente'};
for(const[l,t,w,o]of[
/* desde t 343 la Avenida La Candelaria desemboca de frente: las dos casas de esa esquina miran a la Calle 24 (abajo). La esquina norte ya esta en 23-casas-atrasbloque.js */
/* acera sur: la que da la espalda al parque */
[1,209,8.2,{...E,col:'#b9643c',tex:'panete',d:9,f:[p(1.1,'#3a5a44'),{k:'abierto',a:2.9,w:3.6,m:'comida'}],terraza:{f:3.2,al:.12,piso:'#a99f8e',techo:'eternit',ct:'#7f7a72',columnas:4,cc:'#5f4632'},ex:['sillas','arbol'],n:'corredor de palos y techo bajo de la esquina'}],
[1,217.3,8.1,{techo:'zinc',ct:'#2f62c4',caida:'atras',para:.7,al:.2,col:'#5c9ccf',zo:'#3d78ad',f:[v(.9,1.6,{reja:N}),p(3.5,'#23272b'),v(5.6,1.6,{reja:N})],terraza:{f:3,al:.15,piso:'#a8482f',reja:'#9aa3a8',rh:1.1},ex:['antena','matera'],n:'casa azul de cornisa ondulada'}],
[1,225.6,5.6,{...E,col:'#b5a489',f:[v(.7,1.5),p(3.1)],terraza:{f:3,al:.12,piso:'#a8482f'},ex:['arbol','arbol','mecedora'],n:'casa detrás de los dos árboles'}],
[1,231.4,6.4,{techo:'losa',para:.7,col:'#e7e6da',zo:'#2f6b45',f:[v(.7,1.6,{reja:N}),p(3.6,'#2f6b45')],terraza:{f:3,al:.12,piso:'#b9b2a4',reja:'#6a5038',techo:'zinc',ct:'#e2e4e2',columnas:2},ex:['matera'],n:'casa de cornisa verde'}],
[1,238,7.6,{techo:'losa',para:.6,col:'#3f7fb8',f:[v(.7,1.5,{reja:'#6a5038'}),p(3,'#23272b'),v(5,1.6,{reja:'#6a5038'})],terraza:{f:4,al:.1,piso:'#a9a59b',reja:N,rh:1.25,techo:'zinc',ct:'#e4e6e4',columnas:3},n:'casa azul de reja negra y garaje'}],
[1,245.8,7.4,{...E,col:'#8f9093',tex:'bloque',f:[v(.8,1.2,{reja:'#a9a0cf'}),p(3,'#2b2622'),v(4.8,1.7)],terraza:{f:2.8,al:.45,piso:'#c2a45c',techo:'zinc',ct:'#77807f',columnas:2,cc:'#77746c'},ex:['matera','palma','arbol'],n:'casa de bloque con corredor'}],
[1,253.4,6,{techo:'losa',para:.8,col:'#a9cfe0',zo:'#24439a',f:[v(.7,1.4,{reja:N}),p(3.3,'#24439a',{tipo:'panel'})],terraza:{f:2.6,al:.3,piso:'#c9c4b8',columnas:2,cc:'#24439a'},ex:['palma'],n:'esquina celeste de cornisa azul'}],
[1,269.6,8.2,{...Z,ct:'#8a7a6c',col:'#eceff0',cl:'#5d9159',f:[p(2.4,'#8a7352',{tipo:'tabla'}),v(4.9,1.3,{reja:0,tipo:'madera'})],terraza:{f:2.2,al:.6,piso:'#a39d92'},g2:{col:'#5d9159',zo:'#e9ecec',f:[v(1.2,1.4,{reja:0,tipo:'madera'}),p(4,'#8a7352',{tipo:'tabla'}),v(6,1.2,{reja:0,tipo:'madera'})],foto:V},n:'casa blanca y verde sobre andén alto'}],
[1,277.9,6,{...Z,ct:'#8f8b84',col:'#a19a8f',tex:'bloque',f:[p(4,'#8a7352',{tipo:'tabla'}),{k:'calado',a:1.2,w:1.4,h:.5,y:1.7}],terraza:{f:2.2,al:.5,piso:'#a39d92'},n:'pieza de bloque pegada a la esquina'}],
[1,284.1,7.4,{techo:'palma',ct:'#8b7a5c',al:.9,sub:1.8,caida:'dos',d:7,ret:2.4,pi:'#8a6a48',col:'#8a6242',tex:'madera',f:[{k:'abierto',a:1.2,w:3.2,m:'bebidas',pared:'#7a5638'},p(5.4,'#5a4030',{tipo:'tabla'})],ex:['arbol'],n:'ranchito de palma'}],
[1,291.7,7.6,{...Z,col:'#b8aea0',tex:'bloque',foto:S,f:[v(.8),p(3.2,B,{tipo:'metal'}),v(5.2)],ret:2.2,pi:'#a07a52',ex:['matera'],n:'casa de zinc (solo se ve desde arriba)'}],
[1,299.6,15.6,{lote:'baldio',d:14,ex:['palma','palma','arbol'],n:'lote con palmas de coco y plátano'}],
[1,315.5,7.8,{techo:'losa',para:.4,varillas:1,col:'#dedbd2',tex:'concreto',foto:S,d:14,f:[{k:'porton',a:.9,w:2.7,h:2.4,col:'#8f979b'},v(4.8,1.6,{reja:0})],n:'obra blanca en construcción'}],
[1,323.4,7.4,{techo:'losa',para:.4,varillas:1,col:'#cfcbc1',tex:'bloque',foto:S,d:14,f:[p(1.2,'#8f979b',{tipo:'metal'}),v(3.8,1.8,{reja:0})],n:'segunda parte de la obra'}],
[1,331.1,11.4,{lote:'baldio',d:12,ex:['arbol','arbol'],n:'solar con monte'}],
/* acera norte */
[-1,215.4,7.2,{...L,col:'#f1deb0',zo:'#e3c98d',f:[{k:'porton',a:.4,w:3.2,h:2.5,col:'#33302d',tipo:'metal'},{k:'columna',a:3.8,w:.32,col:'#e0715a'},p(4.4,'#33302d',{reja:1}),v(5.7,1.3,{reja:N})],terraza:{f:2.6,al:.2,piso:'#b5503c',reja:N},n:'casa crema de columnas salmón y garaje negro'}],
[-1,222.6,6.6,{...L,col:'#d8ae4a',zo:'#c2983a',f:[v(.7,1.7),p(3.2,'#3f86b0'),v(4.7,1.4)],terraza:{f:2.6,al:.15,piso:'#c9c0ad',reja:B,rh:1.9},ex:['postes'],n:'casa amarilla de reja blanca'}],
[-1,229.4,9.4,{...Z,ct:'#8aa0ae',col:'#b9b3a8',tex:'concreto',f:[v(1,1.9),p(4.1,'#23211f'),v(5.5,1.4,{reja:N}),{k:'porton',a:7.2,w:1.9,h:2.25,col:'#8fa9bd'}],ret:3,pi:'#b3ac9e',ex:['matera'],n:'casa gris de portón azul'}],
[-1,239,8.6,{...L,col:'#ecd8a6',zo:'#a8584c',f:[v(1,1.7,{reja:N}),p(3.6,'#4a3324'),v(5.6,1.7,{reja:N})],terraza:{f:2.6,al:.2,piso:'#b5503c',columnas:3,cc:B},ex:['arbol','arbol'],n:'casa crema de franja roja y columnas blancas'}],
[-1,247.8,3,{lote:'muro',h:2.2,col:'#a39d92',tex:'bloque',d:8,n:'paredilla de bloque'}],
[-1,251,8.2,{techo:'teja',ct:'#a5473a',al:.8,sub:1.3,caida:'lados',col:'#efbf7c',f:[v(1,1.9,{reja:N}),p(4,'#4a3324'),v(5.8,1.5,{reja:N})],ret:3,pi:'pasto',ex:['matera','arbol'],n:'casa durazno de techo rojo y corales'}],
[-1,270.9,13.9,{...E,ct:'#a5a8a8',col:'#c1cbd6',f:[v(1.2,1.8,{reja:N}),v(4.4,1.8,{reja:N}),p(7.4,'#5f6f80',{tipo:'panel'}),v(9.6,1.8,{reja:N}),v(12,1.5,{reja:N})],terraza:{f:3.6,al:.35,piso:'#b9b2a4',muro:.7,reja:N,col:'#cbc8bf'},ex:['arbol','arbol','arbol'],n:'casa gris azulada de reja, muro y árboles'}],
[-1,285,11.8,{...L,para:.5,col:'#d3cec3',tex:'concreto',f:[v(1,1.5,{reja:N}),p(3.7,'#4a3324'),v(6,1.8,{reja:N}),v(9,1.6,{reja:N})],terraza:{f:3,al:.25,piso:'#b5503c'},ex:['matera','matera'],n:'casa de placa gris y entrada de baldosa roja'}],
[-1,310.4,5.4,{...Z,col:'#a19b90',tex:'bloque',f:[v(.7,1.4,{reja:N}),p(3.2,'#6a4a30')],ret:2.8,pi:'#8f7a5a',ex:['arbol','matera'],n:'esquina de bloque bajo el árbol grande'}],
[-1,315.9,6.4,{...L,para:.7,col:'#bd3f8e',zo:'#9c2f74',f:[v(.8,1.5),p(3.4,B,{reja:1}),v(4.9,1.2)],terraza:{f:3,al:.15,piso:'#a9a096',muro:.55,reja:'#8f3f3a',col:'#c9635c'},ex:['matera'],n:'casa fucsia de cornisa blanca'}],
[-1,322.4,8.4,{...Z,ct:'#4a86d0',col:'#eef0ef',f:[v(1.5,1.8,{reja:N}),p(4.6,'#b5362c'),v(6.5,1.4,{reja:N})],ret:2.8,pi:'#a07a52',ex:['arbol','postes'],n:'casa blanca de puerta roja, techo azul en 2026'}]
])CASAS.push({c:C,l,t,w,d:10,h:2.95,foto:V,...o})
/* cornisas onduladas de las dos casas azules */
for(const[t,w,y,al,cs]of[[217.3,8.1,3.55,.15,['#5c9ccf','#5c9ccf','#5c9ccf']],[253.4,6,3.65,.3,['#24439a','#2f52b0','#24439a']]]){const s=cr_sitio({c:C,l:1,t,w,d:10,terraza:{f:t<220?3:2.6}});OBRAS2.push([s.x,s.z,5,()=>{const F=pu_F(s.x,s.z,s.r,cr_nivel(s)[0]+al);cs.forEach((c,i)=>{const r=i===1?.95:.75;F.p(TUBO,c,(i-1)*w*.33,y,-.09,r*2,.17,r*2,0,1.5708,PANE);})}])}
/* Calle 23 norte, acera occidental, frente a la pared del parque (Street View feb-2013; techo azul y comidas rapidas: Maps 2026) */
for(const[t,w,o]of[[38.6,10.2,{tex:'bloque',col:'#a39d92',techo:'losa',para:.4,varillas:1,f:[p(1.2,'#8f979b',{tipo:'metal'}),v(3.4,1.7,{reja:0}),v(6.6,1.7,{reja:0})],n:'obra en bloque gris'}],
 [48.9,10,{...E,col:'#7a2f38',zo:'#5c222a',f:[v(1,1.7),p(3.8,'#4a3324'),v(6,1.7)],terraza:{f:2.4,al:.2,piso:'#b5503c'},ex:['arbol','matera'],n:'casa vino tinto con árbol'}],
 [59.2,15.6,{...Z,ct:'#2f62c4',col:'#e9e6dc',foto:S,f:[{k:'abierto',a:1,w:4,m:'comida'},{k:'cortina',a:6.2,w:2.8},p(10,B,{tipo:'metal'}),v(12.2,1.8)],terraza:{f:2.8,al:.12,piso:'#a99f8e',techo:'zinc',ct:'#2f62c4',columnas:4},ex:['sillas'],n:'local de comidas de techo azul'}]])CASAS.push({c:'Calle 23 norte',l:1,t,w,d:7.5,h:2.95,foto:V,...o})/* esquina de la Calle 24, acera occidental */
for(const[t,w,o]of[[11.6,8.6,{...Z,ct:'#c9cecd',col:'#93cbd2',zo:'#5a9aa6',f:[v(1),p(3.6,B),v(5.8)],terraza:{f:2.4,al:.2,piso:'#b9b2a4'},ex:['cables'],n:'esquina celeste de techo claro'}],
 [20.3,11,{...Z,ct:'#8a4a40',col:'#9d9a92',tex:'bloque',f:[v(1.2,1.4,{reja:N}),p(4,'#5a3a24'),v(6.2,1.4,{reja:N}),{k:'porton',a:8.3,w:2.2,h:2.3,col:'#8f979b'}],ret:2,pi:'#a07a52',ex:['ropa'],n:'casa larga de bloque'}]])CASAS.push({c:'Calle 24 norte',l:1,t,w,d:9,h:2.95,foto:V,...o})}
