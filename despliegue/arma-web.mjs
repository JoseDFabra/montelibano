// Arma la carpeta que sirve Caddy: la landing en / y el juego en /jugar/.
// node despliegue/arma-web.mjs --juego index.html --voces voces.mp3 --fuentes landing/node_modules/@fontsource --landing landing/dist --salida /srv --csp csp.caddy
// - pone el esqueleto de pagina, la marca que enciende el ranking y el motor 3D y las letras propios (nada de otros sitios)
// - versiona voces.mp3, comprime de una vez (br y gz) y escribe la CSP con la huella de cada guion de la pagina
import fs from 'node:fs';import path from 'node:path';import zlib from 'node:zlib';import {createHash} from 'node:crypto';import {fileURLToPath} from 'node:url';
const A={};for(let i=2;i<process.argv.length;i+=2)A[process.argv[i].slice(2)]=process.argv[i+1];
const aqui=path.dirname(fileURLToPath(import.meta.url)),muere=t=>{console.error('ERROR: '+t);process.exit(1)};
for(const k of['juego','voces','fuentes','salida','csp'])if(!A[k])muere('falta --'+k);
const sello=b=>createHash('sha256').update(b).digest('hex').slice(0,12),J=path.join(A.salida,'jugar'),pon=(n,b)=>{const r=path.join(J,n);fs.mkdirSync(path.dirname(r),{recursive:true});fs.writeFileSync(r,b)};
fs.rmSync(A.salida,{recursive:true,force:true});fs.mkdirSync(path.join(J,'_'),{recursive:true});
if(A.landing){if(!fs.existsSync(path.join(A.landing,'index.html')))muere('la landing no tiene index.html');for(const n of['jugar','api','salud'])if(fs.existsSync(path.join(A.landing,n)))muere('la landing trae /'+n+', que es del juego');fs.cpSync(A.landing,A.salida,{recursive:true})}
let h=fs.readFileSync(A.juego,'utf8');const cambia=(a,b,q)=>{const n=h.split(a).length-1;if(n!==1)muere(`${q}: se esperaba 1 vez y sale ${n}. ¿Cambió armar.py?`);h=h.replace(a,()=>b)};
const three=fs.readFileSync(path.join(aqui,'incrustado/three.min.js')),nt=`_/three-${sello(three)}.js`;pon(nt,three);fs.copyFileSync(path.join(aqui,'incrustado/LICENCIA-three.txt'),path.join(J,'LICENCIA-three.txt'));
cambia('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',nt,'three.js');
let css='',lic='Letras del juego, con licencia SIL Open Font License 1.1\n';
for(const[d,f,w]of[['bowlby-one','Bowlby One',400],['shrikhand','Shrikhand',400],['barlow','Barlow',500],['barlow','Barlow',700]]){const b=fs.readFileSync(path.join(A.fuentes,d,'files',`${d}-latin-${w}-normal.woff2`)),n=`_/${d}-${w}-${sello(b)}.woff2`;pon(n,b);css+=`@font-face{font-family:"${f}";font-weight:${w};font-display:swap;src:url(${n}) format("woff2")}`;if(!lic.includes(`== ${f} ==`))lic+=`\n== ${f} ==\n`+fs.readFileSync(path.join(A.fuentes,d,'LICENSE'),'utf8')}
pon('LICENCIA-letras.txt',lic);
const m=h.match(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/g)||[];if(m.length!==1)muere('no encuentro el enlace de las letras');cambia(m[0],`<style>${css}</style>`,'letras');
const v=fs.readFileSync(A.voces);pon('voces.mp3',v);cambia("fetch('voces.mp3')",`fetch('voces.mp3?v=${sello(v)}')`,'voces.mp3');
h=`<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<link rel="manifest" href="/jugar/manifest.json">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Montelíbano">
<meta name="montelibano-servidor" content="1">
<meta name="theme-color" content="#1d2a3a">
<meta name="description" content="Montelíbano a toda: videojuego 3D de mundo abierto en Montelíbano, Córdoba. Se juega en el navegador. Versión beta.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Montelíbano a toda">
<meta property="og:title" content="Montelíbano a toda: el pueblo en un juego 3D">
<meta property="og:description" content="Coge la moto y rebúscate por las calles de verdad. Gratis, en el navegador y sin registro.">
<meta property="og:url" content="https://montelibano.fabrastudios.com/jugar/">
<meta property="og:image" content="https://montelibano.fabrastudios.com/compartir-2.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="es_CO">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="https://montelibano.fabrastudios.com/jugar/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<style>body{margin:0}[hidden]{display:none!important}</style>
</head><body>
${h}
</body></html>
`;pon('index.html',h);
/* puesto en la pantalla de inicio del celular abre sin barras */
pon('manifest.json',JSON.stringify({name:'Montelíbano a toda',short_name:'Montelíbano',lang:'es-CO',start_url:'/jugar/',scope:'/jugar/',display:'fullscreen',display_override:['fullscreen','standalone'],orientation:'landscape',background_color:'#0d0d1c',theme_color:'#0d0d1c',icons:[192,512].map(n=>({src:`/icono-${n}.png`,sizes:`${n}x${n}`,type:'image/png',purpose:'any'}))}));
/* huellas: sin 'unsafe-inline', un guion metido por otro no corre */
const huellas=t=>{const S=new Set();for(const q of t.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))if(q[2].trim()&&!/type="application\/(ld\+)?json"/.test(q[1]))S.add(`'sha256-${createHash('sha256').update(q[2].replace(/\r\n?/g,'\n')).digest('base64')}'`);return[...S].join(' ')};
const todos=(d,L=[])=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const r=path.join(d,e.name);e.isDirectory()?todos(r,L):L.push(r)}return L},T=todos(A.salida),pag=T.filter(f=>f.endsWith('.html')&&!f.startsWith(J+path.sep)).map(f=>fs.readFileSync(f,'utf8')).join('\n');
const csp=s=>`default-src 'none'; script-src 'self' ${s}; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; media-src 'self' data: blob:; connect-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'`.replace(/ ;/g,';');
fs.mkdirSync(path.dirname(path.resolve(A.csp)),{recursive:true});fs.writeFileSync(A.csp,`# lo escribe arma-web.mjs en cada construccion; no editar\n(csp) {\n\t@csp_juego path /jugar/*\n\t@csp_pagina not path /jugar/* /api/* /salud\n\theader @csp_juego Content-Security-Policy "${csp(huellas(h))}"\n\theader @csp_pagina Content-Security-Policy "${csp(huellas(pag))}"\n}\n\n(csp_error) {\n\theader Content-Security-Policy "${csp(huellas(pag))}"\n}\n`);
for(const f of T){if(!/\.(html|css|m?js|json|svg|xml|txt|webmanifest)$/.test(f))continue;const b=fs.readFileSync(f);if(b.length<1024)continue;fs.writeFileSync(f+'.gz',zlib.gzipSync(b,{level:9}));fs.writeFileSync(f+'.br',zlib.brotliCompressSync(b,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:11,[zlib.constants.BROTLI_PARAM_SIZE_HINT]:b.length}}))}
const kb=f=>Math.round(fs.statSync(path.join(J,f)).size/1024)+' KB';console.log(`juego ${kb('index.html')} (br ${kb('index.html.br')}, gz ${kb('index.html.gz')}), motor ${kb(nt+'.br')}, voces ${kb('voces.mp3')}`);
