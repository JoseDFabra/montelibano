import re,glob,os,sys
# uso: python3 armar.py [salida.html]
SAL=sys.argv[1] if len(sys.argv)>1 else 'montelibano.html'
rd=lambda f:open(f,encoding='utf8').read() if os.path.exists(f) else ''
css=rd('src/60-control.css') # toda la interfaz
ctl=rd('src/60-control.html')
# Entre archivos (y entre las obras pesadas de 70-inicio) se cede el paso para que la barra de carga avance de verdad
OBRAS={'construyeSuelo':(.42,'Echando las calles'),'construyePueblo':(.58,'Pintando las casas'),'cierraMundo':(.74,'Abriendo la plaza'),'creaMundo':(.84,'Llamando a la gente')}
def obras(m):
    l=m.group(0)
    for f,(p,t) in OBRAS.items(): l=re.sub(r'(?<![\w.$])'+f+r'\(\);',f"await MTL.va({p},'{t}');{f}();",l,count=1)
    return l
js='';fs=sorted(glob.glob('src/*.js'))
for i,f in enumerate(fs):
    s=rd(f)
    if f.endswith('00-base.js'): s+="\nconst BAJO=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=3;\n"
    if f.endswith('70-inicio.js'): s=re.sub(r'^const T0=.*$',obras,s,count=1,flags=re.M)
    js+='\n/* ===== '+os.path.basename(f)+' ===== */\n'+s
import json
DI={v:[[q[0],q[2]] for q in L] for v,L in json.load(open('dichos.json')).items()}
V={'gente':[],'rutas':[],'sem':[]}
def L_(f):
    try: return json.load(open(f))
    except Exception as e: print('salto',f,e); return []
for f in sorted(glob.glob('casas/semaforos*.json')):
    for q in L_(f):
        if not any(abs(q['x']-w['x'])+abs(q['z']-w['z'])<14 for w in V['sem']): V['sem'].append(q)
for f in sorted(glob.glob('casas/vida*.json')):
    d=L_(f)
    if d: V['gente']+=d.get('gente',[]);V['rutas']+=d.get('rutas',[])
js=re.sub(r'/\*VIDA\*/.*?/\*FINVIDA\*/',lambda _:json.dumps(V,ensure_ascii=False),js,flags=re.S)
js=js.replace('/*DIC*/{}/*FINDIC*/',json.dumps(DI,ensure_ascii=False),1)
if os.path.exists('aud.json'): js=re.sub(r'/\*AUD\*/.*?/\*FIN\*/',lambda _:'/*AUD*/'+rd('aud.json')+'/*FIN*/',js,flags=re.S)
svg=lambda n,d:f'<symbol id="i-{n}" viewBox="0 0 24 24">{d}</symbol>'
iconos='<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+''.join([
 svg('puno','<path d="M5 11V8a2 2 0 0 1 4 0V6a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v1a2 2 0 0 1 3 2v4c0 4-3 7-7 7h-1c-4 0-7-2-7-6v-2c0-2 1-2 3-2h4a2 2 0 0 1 0 4H9"/>'),
 svg('correr','<circle cx="15" cy="4" r="2"/><path d="M6 9l4-2 4 2-3 5 4 3-1 5M11 14l-2 4H4M14 9l2 3h4"/>'),
 svg('gas','<path d="M5 12l7-7 7 7M5 19l7-7 7 7"/>'),
 svg('atras','<path d="M5 5l7 7 7-7M5 12l7 7 7-7"/>'),
 svg('freno','<circle cx="12" cy="12" r="6.5"/><path d="M12 8.5v4M12 15.4v.1M3.5 6a11 11 0 0 0 0 12M20.500 6a11 11 0 0 1 0 12"/>'),
 svg('moto','<circle cx="5" cy="16.500" r="3.500"/><circle cx="19" cy="16.500" r="3.500"/><path d="M5 16.500l4-5h6l4 5M9 11.500L7 9H4M15 11.500L13.500 6H17M9 16.500h4l2-5"/>'),
 svg('bajar','<path d="M12 3v11M7 10l5 5 5-5M4 20h16"/>'),
 svg('mano','<path d="M8 12V5.500a1.500 1.500 0 0 1 3 0V11V4.500a1.500 1.500 0 0 1 3 0V11V6.500a1.500 1.500 0 0 1 3 0V15c0 4-2 6-5 6s-4-1-6-4l-2-3.500c-.8-1.500 1-2.500 2-1.500l2 2"/>'),
 svg('vaso','<path d="M6 8h12l-1.500 13h-9zM6.800 13h10.400M12 8l2-5h3"/>'),
 svg('carton','<path d="M3 8l9-4 9 4-9 4zM3 8v8l9 4 9-4V8M12 12v8"/>'),
 svg('pito','<path d="M4 10v4h3l7 5V5L7 10zM17.500 9a4 4 0 0 1 0 6M20 6a8 8 0 0 1 0 12"/>'),
 svg('pausa','<path d="M8 5v14M16 5v14" stroke-width="4"/>'),
 svg('sol','<circle cx="12" cy="12" r="4.500" fill="currentColor"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600L19 19M5 19l1.400-1.400M17.600 6.400L19 5"/>'),
 svg('estre','<path d="M10.8 2.3L14.5 7.9L21.2 8.1L17.1 13.4L19.0 19.9L12.6 17.6L7.1 21.3L7.3 14.6L2.0 10.5L8.5 8.6z"/>'),
 svg('vida','<path d="M12 21C5 15.500 2.500 12 2.500 8.300A4.800 4.800 0 0 1 12 6.500a4.800 4.800 0 0 1 9.500 1.800C21.500 12 19 15.500 12 21z" fill="currentColor" stroke="#1d2a3a"/>'),svg('bien','<path d="M4 13l5 5L20 6"/>'),svg('mal','<path d="M12 3L2 21h20zM12 10v5M12 18v.1"/>'),svg('info','<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.1"/>')])+'</svg>'
import math
rayo=''.join(f'<path d="M320 170L{320+520*math.cos(a):.0f} {170+520*math.sin(a):.0f}L{320+520*math.cos(a+.13):.0f} {170+520*math.sin(a+.13):.0f}z"/>' for a in [i*math.pi/12 for i in range(24)])
rizo='<path d="M34 84c0-34 18-50 52-50M34 84c10-2 16-9 14-17s-13-6-12 1M86 34c-2 10-9 16-17 14s-6-13 1-12"/><circle cx="50" cy="50" r="4" fill="#ffc928"/>'
def capas(t,x,y,s,w,fill,sombra,b):
    a=f'x="{x}" y="{y}" font-size="{s}" textLength="{w}" lengthAdjust="spacingAndGlyphs" text-anchor="middle"'
    return f'<text {a} transform="translate({b} {b*1.3:.0f})" fill="#1d2a3a" stroke="#1d2a3a" stroke-width="16">{t}</text><text {a} transform="translate({b*.55:.0f} {b*.7:.0f})" fill="{sombra}" stroke="{sombra}" stroke-width="11">{t}</text><text {a} fill="{fill}" stroke="#1d2a3a" stroke-width="5" paint-order="stroke">{t}</text>'
letrero=f'''<h1 aria-label="Montelíbano a toda"><svg viewBox="0 0 640 320" aria-hidden="true"><defs><clipPath id="tb"><path id="tbp" d="M16 24L622 12L630 292L22 306Z"/></clipPath><linearGradient id="am" x2="0" y2="1"><stop offset=".48" stop-color="#ffe27a"/><stop offset=".5" stop-color="#ffc928"/><stop offset=".78" stop-color="#ffc928"/><stop offset=".8" stop-color="#f39a1c"/></linearGradient><filter id="br" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></defs>
<g filter="url(#br)"><path d="M16 24L622 12L630 292L22 306Z" transform="translate(6 11)" fill="#1d2a3a"/><g clip-path="url(#tb)"><path d="M0 0H640V320H0z" fill="#2b8a7c"/><g fill="#23776b">{rayo}</g></g><path d="M16 24L622 12L630 292L22 306Z" fill="none" stroke="#1d2a3a" stroke-width="5"/><path d="M28 35L611 24L618 281L33 294Z" fill="none" stroke="#fff6df" stroke-width="5"/>
<g fill="none" stroke="#fff6df" stroke-width="4" stroke-linecap="round"><g transform="translate(8 8)">{rizo}</g><g transform="translate(636 -2) scale(-1 1)">{rizo}</g><g transform="translate(12 322) scale(1 -1)">{rizo}</g><g transform="translate(642 310) scale(-1 -1)">{rizo}</g></g>
<g transform="rotate(-3 320 160)" font-family="Shrikhand,'Bowlby One',serif" stroke-linejoin="round">{capas('Montelíbano',322,160,106,560,'url(#am)','#d8342b',11)}{capas('a toda',330,240,84,250,'#fff6df','#d8342b',8)}</g></g></svg></h1>'''
o='stroke="#1d2a3a" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"'
cara='<path d="M38 52c0-22 44-22 44 0v14c0 26-44 26-44 0z" style="fill:var(--pl,#9a5f3c)"/>'
rostro=f'<path d="M46 56q4-4 8 0M66 56q4-4 8 0" fill="none"/><circle cx="50.500" cy="61" r="2" fill="#1d2a3a" stroke-width="1"/><circle cx="69.500" cy="61" r="2" fill="#1d2a3a" stroke-width="1"/><path d="M60 62l-2.500 7h5" fill="none" stroke-width="2.500"/>'
boca='<path d="M50 73q10 11 20 0q-10 3-20 0z" fill="#fff"/>'
halo=''.join(f'<path d="M60 60L{60+130*math.cos(a):.0f} {60+130*math.sin(a):.0f}L{60+130*math.cos(a+.2):.0f} {60+130*math.sin(a+.2):.0f}z"/>' for a in [i*math.pi/8 for i in range(16)])
juan=f'<svg viewBox="0 0 120 118" aria-hidden="true"><g fill="#ffffff24">{halo}</g><g {o}><path d="M52 78h16v18h-16z" style="fill:var(--pl2,#82492c)"/><path d="M12 124c0-24 16-32 38-34l10 11 10-11c22 2 38 10 38 34z" fill="#fff6df"/><path d="M50 90l10 14 10-14M60 104v16" fill="none"/>{cara}<path d="M38 52v10M82 52v10" stroke-width="6"/>{rostro}<path d="M53 77q7 6 14 0" fill="none" stroke-width="2.500"/><path d="M60 70c-4-1-9 0-11 5 5 0 8-1 11-2 3 1 6 2 11 2-2-5-7-6-11-5z" fill="#2b1a15" stroke-width="1.500"/><path d="M8 44c20 12 84 12 104 0c-8-8-20-9-28-9l-5-21c-8-5-12 2-19 0s-12-5-19 0l-5 21c-8 0-20 1-28 9z" fill="#f3e2b4"/><path d="M37 34c14 6 32 6 46 0" fill="none" stroke-width="7"/><path d="M22 44l5-4 5 6 5-5M83 41l5 5 5-6 5 4M42 24l5-5 5 5 5-5 6 5 5-5 5 5 5-4" fill="none" stroke-width="2.500"/></g></svg>'
juana=f'<svg viewBox="0 0 120 118" aria-hidden="true"><g fill="#ffffff24">{halo}</g><g {o}><path d="M60 12c-34 0-36 30-36 48 0 20-6 30-8 40h88c-2-10-8-20-8-40 0-18-2-48-36-48z" fill="#2b1a15"/><path d="M52 78h16v18h-16z" style="fill:var(--pl2,#82492c)"/><path d="M14 124c0-24 14-31 34-34q12 14 24 0c20 3 34 10 34 34z" fill="#ffc928"/>{cara}{rostro}{boca}<path d="M37 62c0-20 10-27 26-30 6 12 14 14 20 28 4-30-8-42-23-42S33 30 37 62z" fill="#2b1a15"/><circle cx="37" cy="73" r="3.500" fill="#ffc928" stroke-width="2"/><circle cx="83" cy="73" r="3.500" fill="#ffc928" stroke-width="2"/></g><g fill="#fff6df" stroke="#1d2a3a" stroke-width="2"><circle cx="84" cy="24" r="6"/><circle cx="93" cy="31" r="6"/><circle cx="89" cy="41" r="6"/><circle cx="78" cy="38" r="6"/><circle cx="75" cy="28" r="6"/><circle cx="84" cy="32" r="4.500" fill="#ffc928"/></g></svg>'
tonos=''.join(f'<button type="button" data-p="{i}" data-c="{a},{b}" aria-label="{n}" title="{n}" aria-pressed="{"true" if i==2 else "false"}" style="background:{a}"></button>' for i,(n,a,b) in enumerate([('Claro','#e0ae86','#c48f68'),('Trigueño','#b97f56','#9a6440'),('Moreno','#9a5f3c','#82492c'),('Negro','#6b4230','#54301f')]))
gr='<div class="fila"><span>Gráficas</span><div class="gr"><button data-q="auto">Auto</button><button data-q="baja">Baja</button><button data-q="media">Media</button><button data-q="alta">Alta</button></div></div>'
h=f'''<title>Montelíbano a toda</title>
<meta name="claude:search" content="Videojuego 3D de mundo abierto en el navegador, ambientado en Montelíbano, Córdoba, con las calles reales del centro, la plaza, el bocachico, la catedral y el río San Jorge. Se elige hombre o mujer, se camina, se maneja cualquier moto o carro que uno encuentre y se sigue una historia con misiones, policía, cuatro vidas y hospital. Se juega con mouse y teclado o en el celular en horizontal. Juego de manejo tipo sandbox, low poly.">
<meta name="claude:viewport-fit-sides" content="cover">
<link href="https://fonts.googleapis.com/css2?family=Bowlby+One&family=Shrikhand&family=Barlow:wght@500;700&display=swap" rel="stylesheet">
<style>{css}</style>
{iconos}
<div id="esc">
<canvas id="c" aria-label="Vista 3D de Montelíbano"></canvas>
<div id="globos" aria-hidden="true"></div>
<div id="rojo" aria-hidden="true"></div>
<div id="cine" aria-hidden="true"><i></i><i></i><span>Toca para saltar</span></div>
<div id="hud" hidden>
 <div id="top"><canvas id="map" width="208" height="208" aria-label="Minimapa"></canvas><div id="obj"><b id="o1"></b><span id="o2"></span></div>
 <div id="right"><div id="caja"><span id="plata" class="oculto">$0</span><div id="platav" aria-hidden="true">$0</div><button id="aj" aria-label="Pausa y ajustes"><svg class="ic" aria-hidden="true"><use href="#i-pausa"/></svg><span>Pausa</span></button></div><div id="cyb"><div id="busca" role="img" hidden></div><div id="calor"><svg class="ic" aria-hidden="true"><use href="#i-sol"/></svg><div id="cal" title="Calor"><i></i></div><span id="calt">Fresco</span></div></div><div id="vidas" role="img" aria-label="4 de 4 vidas"></div><div id="reloj"></div></div></div>
 <div id="calle"></div>
 <div id="avisos" role="status"></div>
 <div id="sub" role="status"><span><b></b><i style="font-style:normal"></i></span></div><div id="msg" role="status"></div>
 {ctl}
 <div id="velw" hidden><svg viewBox="0 0 128 98" aria-hidden="true"><path class="f" d="M21 88A50 50 0 1 1 107 88"/><path class="v" pathLength="100" d="M21 88A50 50 0 1 1 107 88"/></svg><div id="vel"></div></div>
</div>
<div id="ini"><div id="rayos"></div><div id="izq">{letrero}<p id="ip">Llegaste a Montelíbano sin un peso. El pueblo es tuyo: pasea, rebúscate y haz favores solo si quieres.</p><div id="car" role="status"><span id="cart">Prendiendo el motor</span><i></i></div></div>
<div class="quien" id="qn"><p>¿Quién eres?</p><button class="pj" id="juh">{juan}<span>Soy Juan</span></button><button class="pj" id="jum">{juana}<span>Soy Juana</span></button><div class="tn" role="group" aria-label="Tono de piel"><span>Tu tono de piel</span>{tonos}</div></div><div id="sg" hidden><button class="go" id="jugar">Seguir jugando<small id="sgi"></small></button><button class="sec" id="cero">Empezar de cero</button></div></div>
<div id="ajp" hidden role="dialog" aria-modal="true" aria-labelledby="ajh"><section><h2 id="ajh">Pausa</h2>{gr}<div class="fila"><span>Sonido</span><button class="sec" id="son">Sonido: sí</button></div><div class="fila"><span>Flecha de guía</span><button class="sec" id="gui">Sí</button></div><div class="fila"><label for="volv">Voces</label><div class="vo"><input id="volv" type="range" min="0" max="1" step="0.05" value="1"><output id="volvt" for="volv">100%</output></div></div><button class="go" id="vol">Continuar</button><div id="teclas2" class="lista"></div><small>Calles: © colaboradores de OpenStreetMap</small></section></div>
</div>
<script>
/* antes del motor: gira la pantalla vertical, mueve la barra y recuerda a quien se eligio mientras carga */
const MTL=(()=>{{const $=i=>document.getElementById(i),e=$('esc'),fino=matchMedia('(hover:hover) and (pointer:fine)').matches;let pre=[],listo=false;e.classList.add(fino?'pc':'tac');
const gira=()=>{{if(listo)return;let w=innerWidth,h=innerHeight;const g=h>w&&(w<700||matchMedia('(pointer:coarse)').matches);e.classList.toggle('gira',g);e.style.cssText=g?`width:${{h}}px;height:${{w}}px;transform:translateX(${{w}}px) rotate(90deg)`:''}};gira();addEventListener('resize',gira);
try{{const s=JSON.parse(localStorage.getItem('mtl3')||'{{}}');if(s.s&&(s.m||s.plata||(s.cu&&s.cu.tanque))){{$('qn').hidden=true;$('sg').hidden=false}}}}catch(_){{}}
$('ini').addEventListener('click',v=>{{const b=v.target.closest('button');if(b&&b.dataset.p){{const c=b.dataset.c.split(','),q=$('qn');MTL.tono=+b.dataset.p;q.style.setProperty('--pl',c[0]);q.style.setProperty('--pl2',c[1]);for(const o of b.parentNode.querySelectorAll('button'))o.setAttribute('aria-pressed',o===b);return}}if(listo||!b)return;if(b.id==='cero'){{pre=['cero'];$('sg').hidden=true;$('qn').hidden=false;return}}pre=[...pre.filter(x=>x==='cero'),b.id];for(const q of $('ini').querySelectorAll('button'))q.classList.toggle('elegido',q===b)}});
const barra=(p,t,s)=>{{const c=$('car');c.style.setProperty('--t',s+'s');c.style.setProperty('--p',p);if(t)$('cart').textContent=t}};
requestAnimationFrame(()=>barra(.25,'',5));
return{{va(p,t){{barra(p,t,.45);return new Promise(ok=>{{let y=0;const f=()=>{{if(!y){{y=1;ok()}}}};requestAnimationFrame(()=>setTimeout(f,0));setTimeout(f,120)}})}},
falla(t){{listo=true;$('ip').textContent=t;$('car').hidden=$('qn').hidden=$('sg').hidden=true}},
fin(){{listo=true;removeEventListener('resize',gira);e.classList.add('listo');for(const i of pre)$(i).click()}}}}}})();
</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
if(!window.THREE)MTL.falla('No cargó el motor 3D. Revisa la conexión y vuelve a abrir la página.');
else MTL.va(.34,'Trayendo las motos').then(async()=>{{{js}
MTL.fin();
}}).catch(e=>{{console.error(e);MTL.falla('Este navegador no pudo abrir el juego. Prueba con Chrome o Safari actualizados.')}});
</script>
'''
open(SAL,'w',encoding='utf8').write(h);print(len(h)//1024,'KB')
