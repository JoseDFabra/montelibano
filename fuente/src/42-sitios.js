/* ---- SITIOS: la unica tabla de lo que sale en el mapa (41-ruta.js la lee al dibujar) ----
 [id, tipo, nombre, entrar, que se hace, donde, adentro, llegada]
 tipo: ver IC2 en 41-ruta.js. entrar: true SOLO si se llega caminando de la calle hasta 'adentro' (se prueba con prueba-OL/camina.js).
 donde: clave de LUGAR (si falta, el id) o funcion que da [x,z]. adentro: funcion que da un punto de adentro.
 llegada (opcional): punto de la calle donde termina la ruta, si la puerta no es lo mas cercano.
 Lo que este en LUGAR con nombre y no este aqui sale como punto sencillo. */
const si_zr=(T,l,a,b)=>()=>zr_F(T,l).w(a,b),si_gz=n=>()=>{const q=GZ.L.find(g=>g.n===n);return[q.x,q.z]};
const SITIOS=[
['gim_bestial','gimnasio','Bestial Training',true,'Pesas y, atrás, zona de pierna, anillas y clase de zumba','bestial',si_gz('bestial')],
['gim_legion','gimnasio','LEGION GYM',true,'Entrena, pelea en el ring y deja la moto en su parqueadero','legion',()=>{const q=GZ.L.find(g=>g.n==='legion');return q.F().w(-3,q.d/2-4.5)}],
['gim_olimpo','gimnasio','Gimnasio Olimpo',true,'Tarima de fuerza abajo, máquinas en el segundo piso y terraza arriba. Aquí es el tercer reto','olimpo',si_gz('olimpo')],
['parqueospina','barras','Parque San Isidro',true,'Calistenia gratis: barras, pasamanos, abdominales y retos. También canchas y juegos',,()=>pk_IF().w(-1,1.6),[877.2,544.6]],
['parquevillamatoso','parque','Parque Villamatoso',true,'Cancha techada, juegos y unas barras sencillas',,()=>pk_CF().w(-1,.2),[837.2,590.8]],
['olimpica','super','Olímpica',true,'Haz mercado: agua, jugo, fruta, pan, mecato, flores y botiquín',()=>[OL.x,OL.z],()=>ol_K().w(1.5,-13.5)],
['rebaja','drogueria','La Rebaja',true,'Compra un botiquín y recupera un corazón',,()=>rb_F().w(0,-3.2)],
['hospital','hospital','Hospital',true,'Urgencias: aquí te curan los cuatro corazones',,()=>[HOSP.x,HOSP.z]],
['policia','policia','Estación de policía',true,'Entra con calma y sin pelear',,()=>[EST.x,EST.z]],
['hotelplaza','hotel','Montelíbano Plaza Hotel',true,'Recorre la recepción, el patio y las piscinas',,()=>hp_w(20.5,-22.5)],
['monare','hotel','Hotel Monaré',true,'Recepción, corredor y patio con piscina',,()=>mo_w(-1.5,-18)],
['cosechero','mercado','El Cosechero',true,'Come y mira los puestos de frutas y carnes',,()=>ec_w(-1,-14)],
['mercadoviejo','mercado','Mercado viejo',true,'Camina entre los puestos y come algo',,()=>mv_P(38,13)],
['bloque','comida','El Bloque',true,'Plazoleta de comidas entre contenedores',,()=>eb_w(-4.5,-8.5)],
['cafetin','comida','El Cafetín',true,'Entra a la sombra, frente al parque',()=>c5_F('cafe',4.8).w(1.6,6),()=>c5_F('cafe',4.8).w(1.5,2.8)],
['salvajada','rumba','La Gran Salvajada',true,'Mesas, barra y música en la Zona Rosa',si_zr(34.6,-1,3,0),si_zr(34.6,-1,3,-6)],
['lacentral','cerveza','La Central',true,'Pide una cerveza bien fría y mira el partido',,()=>ca_F().w(2.3,-9.2)],
['nebular','bebida','Nebular Licor Spot',true,'Pide un granizado y juega BLOQUES en el televisor',,()=>nb_F().w(0,-5)],
['latinos','rumba','Latinos Club',true,'Baila en la pista y pide algo en la barra',,()=>lt_F().w(0,-3)],
['cacique','billar','Billar El Cacique',true,'Apuesta al billar contra Toño Tiza o La Zurda Meche',si_zr(19.6,-1,3.35,0),si_zr(19.6,-1,2.6,-7.7)],
['rancho','rumba','El rancho de palma',true,'Pista, barra y techo de palma',si_zr(52.4,-1,0,0),si_zr(52.4,-1,0,-8)],
['burbujas','rumba','Las Burbujas',true,'Terraza de la Zona Rosa',si_zr(84.9,-1,0,0),si_zr(84.9,-1,0,-5)],
['cervecero','rumba','El Cervecero',true,'Terraza para sentarse un rato',si_zr(104.4,-1,0,0),si_zr(104.4,-1,0,-5)],
['mama','rumba','Mamá',true,'Tarima y mesas de la Zona Rosa',si_zr(59,1,2.5,0),si_zr(59,1,2.5,-6)],
['carreta','comida','La Carreta',true,'Comidas en la terraza',si_zr(78,1,-2.4,0),si_zr(78,1,-2.4,-4)],
['fritos','comida','Fritos de la Zona Rosa',true,'Párate en la terraza a ver pasar gente',si_zr(94,1,-.5,0),si_zr(94,1,-.5,-3)],
['guepaje','rumba','Güepaje Nojoda',true,'Música y mesas en la Zona Rosa',si_zr(105.6,1,-4,0),si_zr(105.6,1,-4,-5)],
['gallera','gallera','Gallera Canta Níquel',true,'En diagonal a La Central. Apuesta a un gallo, juega billar por plata y pide un chuzo en la entrada',,()=>gl_F().w(0,4.6)],
['jugui','bebida','Jugui Frutty',true,'Pide un jugo y refréscate',,()=>[JG_P.x,JG_P.z]],
['chaparral','rumba','El Gran Chaparral',true,'Entra a las mesas del bar',,()=>sb_P(214,-17)],
['eden','rumba','El Edén Night Club',false,'Solo por fuera'],['d1sanbernardo','super','Tiendas D1 de la 16',false,'Solo por fuera'],['arasanbernardo','super','Ara de la 16',false,'Solo por fuera'],['apache','tienda','Apache Store',false,'Solo por fuera'],['alacorrida','comida','El Ala Corrida',false,'Solo por fuera'],
['juanwhite','tienda','Juan White',true,'Mira los zapatos y la ropa',()=>jw_F().w(4,-3),()=>jw_F().w(4,-11)],
['bq_visaje','barberia','Visaje’s Barbería',true,'Cambia de peinado, color y barba',,()=>{const q=BQ.find(g=>g.n==='visaje');return[q.lib.x,q.lib.z]}],
['bq_adinael','tatuaje','Adinael Tattoo Studio',true,'Escoge entre doce tatuajes',,()=>{const q=BQ.find(g=>g.n==='adinael');return[q.lib.x,q.lib.z]}],
['bq_rios','barberia','Ríos Barber',true,'Cambia de peinado, color y barba',,()=>{const q=BQ.find(g=>g.n==='rios');return[q.lib.x,q.lib.z]}],
['bq_barba','barberia','Barbería El Filo Costeño',true,'Cambia de peinado, color y barba',,()=>{const q=BQ.find(g=>g.n==='barba');return[q.lib.x,q.lib.z]}],
['bq_maibel','barberia','Barbería Maibel',true,'Cambia de peinado, color y barba',,()=>{const q=BQ.find(g=>g.n==='maibel');return[q.lib.x,q.lib.z]}],
['cementerio','iglesia','Cementerio',true,'Camina entre las tumbas, con respeto',()=>[CE.x,CE.z],()=>[CE.x-20*Math.sin(CE.r),CE.z-20*Math.cos(CE.r)]],
['samac','colegio','Colegio SAMAC',true,'Entra al patio y a la cancha',()=>sm_P(-2,0),()=>sm_P(-2,-20)],['parquesamac','parque','Parque La Candelaria',true,'Juegos, jardineras y sombra, en diagonal al SAMAC',,()=>lcd_P(23,-6)],
['terminal','aeropuerto','Aeropuerto El Pindo',true,'Súbete al avión de pasajero o pilotea la avioneta','pindo',()=>[-1163,979]],
['catedral','iglesia','Catedral de La Santa Cruz',true,'Entra en silencio: siéntate en una banca o prende una vela',()=>pz_W(38,3.6),()=>pz_W(21.2,34.6)],
['ermita','iglesia','La ermita',false,'Solo por fuera'],
['iglesiapinalito','iglesia','Iglesia de Piñalito',false,'Solo por fuera',()=>pq_ig().w(0,2)],
['misionero','iglesia','Centro Misionero Cristiano',true,'Entra en silencio y siéntate un rato',,()=>ig_M().w(6,10)],
['rosario','iglesia','Parroquia Nuestra Señora del Rosario',true,'Entra en silencio y mira el altar',,()=>rs_F().w(0,4)],
['economia','drogueria','Droguería La Economía',false,'Solo por fuera'],
['paris','drogueria','Droguería París',false,'Solo por fuera',()=>c5_F('paris',4).w(0,6)],
['buenprecio','super','El Buen Precio',false,'Solo por fuera'],['coomatoso','super','Supermercado Coomatoso',false,'Solo por fuera'],['ara','super','Ara',false,'Parquea la moto o el carro'],['abastos','mercado','Central de Abastos',false,'Solo por fuera'],
['jugos','bebida','Jugos del mercado viejo',false,'Puestos de jugo en la calle'],['cremhelado','helado','Crem Helado Roca Helados',true,'Pide un cono, una paleta o un vaso y refréscate en la terraza de la esquina',,()=>rh_F().w(-9.7,-6.6)],['tropico','comida','Trópico Restaurante',true,'Sube la escalera y come mirando la plaza',,()=>tp_F().w(0,-3)],['casino','casino','Casino',true,'Juegos de mesa con plata del juego. Mayores de edad',,()=>cs_F().w(0,0)],['castillopan','comida','El Castillo del Pan',false,'Solo por fuera'],
['betocca','hotel','Hotel Betocca',false,'Solo por fuera'],['loscoches','comida','Restaurante Los Coches',true,'Pide bocachico y cómetelo mirando al río',,()=>lo_w(3,-72)],['hotelsf','hotel','Hotel San Francisco',false,'Solo por fuera'],
['gasolinera','gas','Gasolinera del Río',false,'Llega en moto y date una vuelta'],['bombasanbernardo','gas','Gasolinera de San Bernardo',false,'Solo por fuera'],
['plaza','parque','La plaza',false,'Camina por el parque del bocachico'],['parquesanbernardo','parque','Parque San Bernardo',false,'Un parque para caminar'],['sanjose','parque','Parque San José',false,'Barras para hacer dominadas'],['ancizar','parque','Parque Ancízar Flórez',false,'Un parque para caminar'],
['cancha','cancha','Cancha Teresa Sierra',false,'La cancha de la verbena'],['laureles','parque','Parque Los Laureles',true,'Bosque con trillos y cancha de tierra para jugar',,()=>[LAU_T[0],LAU_T[1]]],['canchalaureles','cancha','Cancha de Laureles',false,'Cancha grande de grama con tribunas'],['fedimon','colegio','FEDIMON El Rosario',false,'Solo por fuera'],['iesanbernardo','colegio','I.E. San Bernardo, sede central',false,'Solo por fuera'],['crem','colegio','CREM, Centro de Recursos Educativos',false,'Solo por fuera. Al lado hay multicancha y pista de patinaje'],['tiendasanisidro','tienda','Tienda',true,'Queso costeño, bollo, gaseosa, pan y mecato',,()=>lau_TF().w(2,-3)],
['canchasanbernardo','cancha','Estadio de Sóftbol Eloy Alcalá',true,'Entra al campo y batea',,()=>[SF_H[0]+3,SF_H[1]+3]],
['simonbolivar','colegio','I.E. Simón Bolívar',false,'Solo por fuera'],['colegio','colegio','El colegio',false,'Solo por fuera'],['inmaculada','colegio','María Inmaculada',false,'Solo por fuera'],['fem','colegio','Colegio FEM',false,'Solo por fuera'],['sanbernardo','colegio','Colegio San Bernardo (La Urbana)',false,'Solo por fuera'],
['elcanario','tienda','Tienda El Canario',true,'La tienda amarilla de Piñalito: pan, gaseosa, mecato y fruta',,()=>cn_F().w(0,-4.6)],['bolaeburro','billar','Billar Bola e’ Burro',true,'Cuatro mesas, barra y dominó en Piñalito',,()=>bb_F().w(0,-9.6)],
].map(([id,tipo,n,entrar,hace_,p,adentro,ir])=>({id,tipo,n,entrar,hace:hace_,p,adentro,ir}));
/* donde queda cada uno; se averigua una vez, cuando el pueblo ya esta hecho. Lo suelto de LUGAR va al final */
let si_L=null;
function sitiosMapa(){if(si_L)return si_L;const L=[],ya=new Set(),pr={barras:1,gimnasio:1,barberia:1,tatuaje:1,super:1,hospital:1,policia:1,drogueria:1};for(const s of SITIOS){ya.add(s.id);if(typeof s.p==='string')ya.add(s.p);try{const q=typeof s.p==='function'?s.p():LUGAR[s.p||s.id];/* si lo de adentro aun no existe, no se promete entrada */let en=s.entrar;if(en)try{en=isFinite(s.adentro()[0])}catch(e){en=false}if(q&&isFinite(q[0])&&isFinite(q[1]))L.push({...s,entrar:en,hace:s.entrar&&!en?'Solo por fuera':s.hace,tipo:mapaTipo[s.id]||s.tipo,x:q[0],z:q[1],o:(s.tipo==='barras'?-1:en?0:2)+(pr[s.tipo]?0:1)})}catch(e){}}
 for(const k in LUGAR){const q=LUGAR[k],n=q[2]||NOMB[k];if(!ya.has(k)&&n){const t=mapaTipo[k];L.push({id:k,tipo:t||'lugar',n,entrar:false,hace:t==='carrera'?'Habla con quien organiza y corre':'Solo por fuera',x:q[0],z:q[1],o:t?2:5})}}
 L.sort((a,b)=>a.o-b.o);if(jug)si_L=L;return L}
window.sitios={SITIOS,get L(){return sitiosMapa()}};
