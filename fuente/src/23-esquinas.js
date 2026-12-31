/* ---- segundos frentes VISTOS EN FOTO de las casas de esquina (campo g2, ver GUIA.md). Clave: 'Calle|lado|t' de la casa en su archivo.
 En l:1 (costado derecho) la esquina queda a la izquierda (a=0); en l:-1 la esquina queda a la derecha (a=fondo). Lo que no esta aqui sale 'supuesto' (cr_supuesto).
 Avisos de 2013 no se ponen. Fotos en casas/fotos-esquinas.json ---- */
Object.assign(ESQ_G2,{
 /* Calle 16 por Carrera 1A y 1B */
 'Calle 16|-1|8.82':{l:1,col:'#6fc4ac',zo:null,f:[],foto:'2013-02'},
 'Calle 16|-1|29':{l:-1,tex:'bloque',col:'#b39a7c',zo:null,f:[],foto:'2013-02'},
 'Calle 16|-1|83.3':{l:-1,col:'#4a8fd6',zo:null,f:[{k:'ventana',a:4.6,w:2.4,h:.9,y:1.2,reja:'#5a3f34',dis:0,col:'#5a3f34'},{k:'ventana',a:8.8,w:.9,h:1,y:1.2,reja:'#5a3f34',dis:0,col:'#5a3f34'}],foto:'2013-02'},
 /* Carrera 2: casa roja de teja y taller celeste */
 'Calle 16|1|211.14':{l:-1,f:[{k:'ventana',a:2.4,w:1.9,h:1.1,y:1,reja:'#3a2c28',dis:0,col:'#3a2c28'},{k:'puerta',a:6.6,w:1.3,h:2.1,tipo:'panel',col:'#2a2220'},{k:'ventana',a:9.6,w:1.3,h:1.1,y:1,reja:'#3a2c28',dis:0}],foto:'2013-02'},
 'Calle 16|-1|232.6':{l:-1,f:[{k:'puerta',a:2.6,w:1.5,h:2.1,tipo:'tabla',col:'#3f78b8'},{k:'calado',a:2.3,w:2.1,h:.35,y:2.4,col:'#5a90c0'},{k:'puerta',a:9,w:1.4,h:2.1,tipo:'tabla',col:'#3f78b8'},{k:'calado',a:8.7,w:2,h:.35,y:2.4,col:'#5a90c0'}],foto:'2013-02'},
 'Calle 16|1|232.6':{l:1,f:[{k:'ventana',a:1.6,w:1,h:1.1,y:.95,tipo:'madera',col:'#3f7a4f',reja:0}],foto:'2013-02'},
 /* Carrera 3: casa blanca de marcos terracota */
 'Calle 16|-1|338.86':{l:1,zo:'#b5593a',zh:.2,f:[{k:'ventana',a:1.6,w:1.3,h:1.15,y:.9,marco:'#b5593a',reja:'#3a2c28',dis:0},{k:'calado',a:1.6,w:1.3,h:.3,y:2.25,col:'#d8d4cc'},{k:'ventana',a:4,w:1.9,h:1.15,y:.9,marco:'#b5593a',reja:'#3a2c28',dis:0},{k:'calado',a:4,w:1.9,h:.3,y:2.25,col:'#d8d4cc'},{k:'puerta',a:7.8,w:1.7,h:2.2,tipo:'panel',col:'#23201f'}],foto:'2013-02'},
 /* Carrera 4: Tienda Leo, entrada por la carrera */
 'Calle 16|1|484.82':{l:-1,col:'#2f6f58',f:[{k:'puerta',a:1.3,w:1.2,h:2.1,tipo:'metal',col:'#26302c'}],le:[{t:'TIENDA LEO',a:1,w:3.6,h:.42,y:2.4,pintado:1,l:'#e9efe8'},{t:'Todo para la canasta familiar',a:2.9,w:2.4,h:.26,y:1.55,pintado:1,l:'#cfe0d6'}],foto:'2026-12'}
});
