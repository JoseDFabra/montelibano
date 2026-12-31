# Guía del código del juego

El juego es un solo HTML: `armar.py` pega todos los `src/*.js` **por orden de nombre** dentro de un mismo bloque, con Three.js r128. Todos comparten alcance, así que un nombre global repetido apaga el juego entero: usa un prefijo propio y corre `node repetidos.js`.

- `00-base.js`, `10-calles.js`, `11-mapa.js`: lo primero que hay que leer.
- `23-casas-*.js`: las casas, calle por calle. `24-*.js`: sitios especiales.
- `30` a `59`: gente, control, física, tráfico, policía, música y minijuegos. `60` en adelante: interfaz, locales, misiones y trabajos.
- `casas/`: calles, lomas, semáforos y gente. `10-calles.js` no se edita a mano: cambia `casas/calles-*.json` y corre `python3 une-calles.py`.
- `46-solidos.js` y `aud.json` también son archivos generados: no los edites a mano.
- Escala real en metros. `x=(lon+75.42132)*110243`, `z=-(lat-7.98469)*110574`; x va al este y z al sur. Suelo: `alt(x,z)`.
- El mundo fijo se construye solo con `pon()`, `tri()`, `quad()`, `cartel()` y `choca()`. Nada de texturas grandes ni archivos externos. `BAJO` = celular débil: menos detalle.

## Datos: archivo `src/23-casas-<zona>.js` con `CASAS.push({...},{...})` (CASAS es global, lo define 19-casareal.js)
{c:'Calle 15', l:1, t:120, w:8.5,        // calle (con #2 si se repite), lado, inicio del frente en metros, ancho del frente
 d:12, ret:0,                             // fondo; retiro detras del anden (antejardin/terraza)
 p:1, h:3.2,                              // pisos y altura de cada piso
 col:'#e9c65c', zo:'#8d3a2f', zh:.9, tex:'panete|ladrillo|bloque|madera|enchape|concreto',
 cols:['#..','#..'],                      // opcional: color por piso
 techo:'zinc|eternit|teja|losa|palma', ct:'#7a4131', al:1.2, sub:1.6, caida:'frente|lados|dos',  // color, alero, altura de cumbrera, hacia donde cae
 f:[ {k:'puerta',a:1.2,w:1,h:2.2,y:0,col:'#5a3a24'}, ... ],   // a = metros desde la izquierda (mirando la fachada) hasta el borde del elemento; y = altura desde el piso; piso:1 para el segundo
   // k: puerta, ventana, cortina (metalica), abierto (local abierto con mercancia: m:'ropa|viveres|frutas|repuestos|comida|bebidas|ferreteria|papeleria'), vidrio, porton, reja, calado, balcon, arco, columna, nicho, mural(col)
 terraza:{f:2.5,al:.3,piso:'#b56a4c',reja:'#fff',rh:1,techo:'zinc',col:'#..',columnas:2,muro:.5},  // terraza o corredor delante
 le:[{t:'TEXTO REAL',a:.5,w:6,h:.9,y:2.9,f:'#fff',l:'#c8242a',piso:0}],   // avisos: texto real, letra simple, sin copiar logos
 ex:['tanque','antena','aire','cables','matera','mecedora','sillas','nevera','vitrina','moto?no','arbol','palma','ropa','toldo:#d8342b','bolsas','carreta','postes'],
 lote:'baldio|muro|jardin|parqueadero|cancha', // si no hay edificio
 foto:'2026-xx|2013-02', n:'nombre o seña' }
Lo que no quepa en estos datos (edificios especiales) se hace a mano en `src/24-<nombre>.js` con una funcion y `RESERVA.push(...)`; se registra con `OBRAS2.push([x,z,radio,fn])`.
Mapeo de textos: escribe SOLO lo que se lee en la foto. No inventes marcas. Personas, placas y caras no se registran.

## Aclaraciones de `casaReal` (19-casareal.js)
- `node calle.js "Calle 15" 120 1` da el punto. `t` crece desde el primer punto de la calle. OJO: `a` se mide desde la IZQUIERDA de quien mira la fachada: con `l:1` la izquierda es t+w (al reves de t); con `l:-1` la izquierda es t.
- Todos los colores van `#rrggbb`. `y` siempre es el borde de ABAJO (tambien en avisos). Alturas desde el piso de la casa (con terraza, desde el piso de la terraza).
- El fondo del lote es ret+d. Con `terraza`, el retiro minimo es terraza.f. Sin terraza y con `ret`: `pi:'pasto'|'tierra'|'#color'` (por defecto cemento).
- Techo: `caida:'dos'` (cumbrera paralela a la calle, normal), `'frente'` (una agua hacia la calle), `'atras'` (cae hacia el patio, con `para:1.2` = muro que tapa el techo), `'lados'` (el triangulo da a la calle). `cum:.5` posicion de la cumbrera. Losa: `para` alto del murito, `varillas:1`.
- `vuelo:.8` = el segundo piso sale sobre el anden. `cl:'#..'` muros laterales sin pintar (ladrillo). `cornisa:0` la quita. `medidor:0` lo quita.
- puerta `tipo:'tabla|panel|metal|vidrio'`, `reja:1|'#..'`. ventana `tipo:'vidrio|persiana|celosia|madera'`, `reja:0` sin reja, `reja:'#..'` color, `marco`, `alero:1`. Dibujo de reja `dis`: 0 recta, 1 rombos, 2 aros, 3 equis, 4 abanico. calado `dis` 0..2.
- cortina `ab:.6` = subida a medias, con mercancia `m`. abierto `m`, `pared:'#..'`. porton `tipo:'metal|madera'`. arco `col` = puerta dentro, `fo` fondo, `reja`. balcon `fo:.9`, `tipo:'reja|muro|balaustre'` (la puerta del balcon es otro elemento con piso:1). mural `cols:[..]`.
- terraza: `muro:.5` + `reja` encima, `dis`, `tipo:'balaustre'`, `redonda:1` columnas redondas, `cc` color de columnas, `techo`+`ct`. Se camina: la entrada queda frente a la primera puerta.
- avisos: `pintado:1` sin tablero, `bandera:1` perpendicular a la calle, `z:.3` lo saca de la pared. Con alero grande el aviso se cuelga solo del borde.
- Los sitios que hoy hace 20-pueblo.js (gasolinera, hotelplaza, buenprecio, hotelsf, tropico, rebaja, kyb, mercadoviejo, abastos, cancha, simonbolivar, colegio, inmaculada): si tu zona los hace de verdad, pon en tu archivo `PU_YA.push('gasolinera')` y `LUGAR.gasolinera=[x,z]`, y no saldra el viejo.
- Revisa siempre: `node valida-casas.js src/23-casas-x.js` (campos, traslapes, calles, anchos).
- OBRAS2.push([x,z,radio,fn]): fn puede correr mas de una vez (se construye al acercarse y se borra al alejarse). No guardes estado, no uses Math.random (usa r2()), no muevas LUGAR adentro. Lo que hagas con pon/quad/tri/cartel/choca/SOMBRAS/PISOS/S.add dentro de fn se maneja solo. Maximo ~15 mil vertices por obra: si es grande, parte en varias OBRAS2 (cada 30-60 m) para que no haya tirones.
- Nombres globales: usa un prefijo que nadie tenga (pz_, pu_, su_, cr_, ge_, ho_, h4_, c5_, lc_, k17_ y TZ* ya estan tomados). `node repetidos.js` dice si chocas; un repetido apaga el juego entero.
- El mundo ya va por trozos (12-trozos.js). Piezas: lo que mide menos de ~0,5 m o es muy delgado solo se ve a ~60 m; menos de ~2 m a ~115 m; lo grande hasta la niebla. Se clasifica solo.

## CASAS DE ESQUINA: `g2` = segundo frente (19-esquinas.js, 23-esquinas.js)
**Regla: toda casa de esquina se mira por las dos calles y desde el cruce. Prohibido dejar el segundo lado liso o inventado sin anotarlo.** Un negocio, un aviso o una vitrina en el segundo lado solo si se ve en la foto.
- En la casa: `g2:{l:1|-1, f:[...], col, zo, zh, cols, tex, le, ex, terraza, och, of, agua, foto}`. Lo que no se ponga se hereda del frente. `zo:null` = sin zocalo. `[g2,g2]` si da a tres calles.
  - `l`: 1 = costado derecho de quien mira el frente, -1 = izquierdo (si falta, el mas cercano a otra calle).
  - `f` lleva las mismas piezas de siempre. `a` se mide desde la izquierda mirando ESE costado, que mide el fondo `d` (menos `och`). Con l:1 la esquina queda a la izquierda (a=0); con l:-1 queda a la derecha.
  - `och:1.5` corta la esquina en chaflan (1,5 m por cada calle, muro de 2,1 m); `of:[...]` es lo que lleva el chaflan (la puerta de la tienda). Con dos pisos, el de arriba vuela sobre el corte. No pongas piezas del frente en esos 1,5 m.
  - `agua:1` techo a cuatro aguas del lado de la esquina (solo `caida:'dos'`). `terraza` = corredor lateral caminable; da la vuelta si el del frente es abierto.
  - `foto:'2026-xx|2013-02'` si se vio; `foto:'supuesto'` si no.
- Casas de otro archivo: `ESQ_G2['Calle|lado|t']={...}` en `src/23-esquinas.js` (manda el `g2` que traiga la casa).
- Si una esquina no tiene `g2`, sale sola una composicion sobria con el estilo del frente (ventana de reja, puerta, porton; nunca un negocio) y queda como `supuesto`. Tambien las casas de relleno. `lat:'liso'` la deja como estaba.
- El anden de la esquina se une solo (`cr_punta`). Los lotes de tapia dan la vuelta.

## PISAR LO QUE SE VE (43-piso.js)
- `piso(x,z)` = piso lógico; `pisoVisto(x,z,yPies)` = altura de lo dibujado. Quien mueve gente o carros sigue usando `piso`: `pisaTodo(dt)` los corrige cada cuadro a menos de 40 m.
- Si el suelo de un local es una malla suelta (nb_brilla, lamina propia, pista), `pisoVisto` no la ve: el alto que se le da a `PISOS`/`zr_piso` tiene que ser el de lo dibujado (baldosa +.012, pista de Latinos `LT_PY`), y lo mas alto se registra primero. Un piso registrado nunca se cambia por el terreno que quede tapado debajo.
- Pisos nuevos sin nada especial: si se dibujan en trozos (quad, pon, su_piso) se pisan solos. `sb_piso`, calle, andén y losa se parten donde el terreno dobla más de 4 cm.

# Trabajos del pueblo

## Interfaz real de 64-trabajos.js
- El turno corre en una escena aparte: `s.S` (T.Scene con luces) y `s.c` (camara, tuya: posicion y lookAt en abre/cuadro). El pueblo ni se mueve ni se dibuja. Lo que agregues a s.S se libera solo al cerrar (geometrias compartidas: `o.userData.comun=1`).
- `TRABAJOS.push({id,sitio(id de SITIOS),n,que(frase de la tarjeta),jefe:()=>({x,z,a,y?,n,o:opciones de gePersona,di:[frases],mudo?}),abre(s),cuadro(dt,s),cierra(s),toca(x,y,fase,s,ev),tecla(code,s),suelta(code,s),cliente(c,s)(tocaron la burbuja),puestos:[[x,z,giro]],entra:[x,z],sale?,pedido(s,car)->{pide:[{ico:url,n,sin?:url}],base,pac?},espera(c,s)(llego),posa(c,s,dt)->true si tu posas al cliente,mejoras:[{id,n,d,precio}],dur?(n),metas?(n)->5 topes de plata,junto?(n),pausa?(n),pac?,goza?,alto?,aire?,ancho?,tan?,vel?,fondo?,sorpresas:false?,sinCar:['sin',...],saluda:false?,extra?})`.
- toca: x,y en pixeles de #tr ya corregidos si el celular esta girado; fase 'ini'|'mueve'|'fin'. `trab_rayo(s,x,y)` da el Raycaster; `trab_xy(s,x,y,z)` proyecta a pixeles.
- Sin `pedido`, trae clientes a mano con `trab_cliente(s,{car,pide,base,pac,puesto})`. c={m(persona),x,z,a,est:'llega'|'espera'|'listo'|'sale',p,pac,q,fijo(1 = paciencia quieta mientras lo atiendes),e(burbuja)}.
- Cobro: `trab_cobra(s,c,{ac:0..1,rap?,base?})` suma y guarda la plata, racha, sonido y despedida. `trab_bravo(s,c)` se va. `trab_dice(c,texto)`, `trab_letra(texto grande)`, `trab_guia(x,y)`/`trab_guia(null)` flecha del primer cliente (s.nuevo), `trab_son(k)`, `trab_suma`.
- HTML propio: agregalo a `TJU.z` (se vacia al cerrar). Botones de herramienta: clase `es` con `<span>` adentro (`si` resaltado, `no` apagado, `va` rojo). Mejora comprada: `s.mej('id')`.
- `trab_fin(s)` muestra el resumen; el nucleo lo llama solo al acabarse s.dur. La cocina va en 65-trabajos-cocina.js; tatuar y motilar, en 66-trabajos-piel.js.
- Ajuste de plata: `k` en tu oficio multiplica todo el pago (cocina usa .31 a .48) y las metas por defecto del nivel 1 son 4.000, 8.000, 12.000, 16.500 y 20.000 (x1,28 por nivel).
- La Central: el turno de bartender tiene su propia escena (65-trabajos-cocina.js, TC_DECO.lacentral), no usa las medidas de 24/60-lacentral.js. Lo unico que toma del local es el puesto del jefe: `LC.jefe={a,b,g}` de 24-lacentral.js, en el marco de ca_pt.

## Turnos en el pueblo, sirena y vehiculos de servicio (74-patrulla.js)
- `sirena(v,true|false,{tono:'policia'|'ambulancia'})`, `sirena_on(v)`, `sirena_boton(v,tono)` (boton y tecla C mientras se maneja v; null lo quita). El trafico se orilla solo. Si el modelo trae m.sirena(on), usa esas luces.
- `servicio(k,()=>modelo,'carro'|'moto',{x,z,a})` crea/devuelve el vehiculo parqueado; `v.libre=1` en turno (sin eso, tomarlo = robo). `repone_servicio(k o v,{x,z,a} opcional)` lo devuelve a su puesto y baja al jugador.
- Oficio en el pueblo: `TRABAJOS.push({...,min:'5 minutos',metas:n=>[5 valores],mundo(){...;return true}})`; el nucleo muestra el jefe y la tarjeta y llama `mundo()` en vez de abrir escena. Usa `act={m:{id,n,meta:()=>[x,z]|null,...},...}` para bloquear otras misiones y tener ruta; envuelve mi_letra, dejar y falla para tu id (ver pt_).
