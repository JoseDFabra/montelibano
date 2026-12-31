// Me gusta, compartir y comentarios. Usa la misma memoria del juego ('mtlrk'), así el nick y el me gusta son los mismos en los dos lados.
// Lo que escribe la gente se pone siempre con textContent.
import { pide, numero, lee, guarda } from './api.js';

const todos = (s) => [...document.querySelectorAll(s)];
const $ = (id) => document.getElementById(id);
const el = (t, clase, texto) => {
  const e = document.createElement(t);
  if (clase) e.className = clase;
  if (texto !== undefined) e.textContent = texto;
  return e;
};
const cuenta = () => {
  try { return JSON.parse(lee('mtlrk')) || {}; } catch { return {}; }
};
const cambia = (f) => {
  const c = cuenta();
  if (!Array.isArray(c.cola)) c.cola = [];
  f(c);
  guarda('mtlrk', JSON.stringify(c));
  return c;
};
let suelto; // por si el navegador no guarda nada
const quien = () => {
  const c = cuenta();
  if (c.quien) return c.quien;
  suelto ||= [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, '0')).join('');
  cambia((k) => { k.quien = suelto; });
  return suelto;
};
const entra = (d) => cambia((c) => { Object.assign(c, { ficha: d.ficha, cod: d.codigo, nick: d.nick }); delete c.no; });

function manda(ruta, cuerpo) {
  const c = cuenta();
  const h = {};
  if (cuerpo) h['Content-Type'] = 'application/json';
  if (c.ficha) h.Authorization = `Bearer ${c.ficha}`;
  if (c.quien) h['X-Quien'] = c.quien;
  return pide(ruta, cuerpo ? { method: 'POST', headers: h, body: JSON.stringify(cuerpo) } : { headers: h });
}
/** Si la ficha ya no vale, la recupera con el código y prueba otra vez. */
async function va(ruta, cuerpo) {
  try {
    return await manda(ruta, cuerpo);
  } catch (e) {
    const { ficha, cod } = cuenta();
    if (e.estado !== 401 || !ficha) throw e;
    try {
      if (!cod) throw Object.assign(new Error('404'), { estado: 404 });
      entra(await pide('/api/seguir', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ codigo: cod }) }));
    } catch (x) {
      if (x.estado !== 404) throw x;
      cambia((c) => { delete c.ficha; delete c.cod; delete c.nick; });
      throw e;
    }
    return manda(ruta, cuerpo);
  }
}
const motivo = (e) => e.txt || (e.estado ? 'No se pudo. Prueba en un rato' : 'No hay conexión. Prueba en un rato');

/* ---- los números de los botones ---- */
const S = { gusta: 0, di: false, hay: 0, dif: 0 };
function pinta() {
  for (const b of todos('[data-gusta]')) {
    b.setAttribute('aria-pressed', String(S.di));
    b.querySelector('b').textContent = S.gusta ? numero(S.gusta) : '';
  }
  for (const b of todos('[data-hay]')) b.textContent = S.hay ? numero(S.hay) : '';
}
function toma(d) {
  Object.assign(S, { gusta: +d.gusta || 0, di: d.di === true, hay: +d.hay || 0, dif: (+d.ahora || Date.now()) - Date.now() });
  for (const e of todos('[data-social]')) e.hidden = false;
  pinta();
}
const letrero = (b, t) => {
  const s = b.querySelector('span');
  b.dataset.n ||= s.textContent;
  s.textContent = t;
  clearTimeout(b.t);
  b.t = setTimeout(() => { s.textContent = b.dataset.n; }, 2600);
};

let dando = false;
for (const b of todos('[data-gusta]')) {
  b.addEventListener('click', async () => {
    if (dando) return;
    dando = true;
    const antes = { ...S };
    const si = !S.di;
    if (!cuenta().ficha) quien();
    S.di = si;
    S.gusta = Math.max(0, S.gusta + (si ? 1 : -1));
    pinta();
    try {
      const d = await va('/api/gusta', { si });
      S.gusta = d.gusta;
      S.di = d.di;
    } catch (e) {
      Object.assign(S, antes);
      letrero(b, e.estado === 429 ? 'Espera un poco' : e.estado ? 'No se pudo' : 'Sin conexión');
    }
    dando = false;
    pinta();
  });
}
for (const b of todos('[data-comparte]')) {
  b.addEventListener('click', async () => {
    const url = `${location.origin}/jugar/`;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try {
        await navigator.share({ title: 'Montelíbano a toda', text: 'Mira este juego: es Montelíbano, calle por calle', url });
        return;
      } catch (e) {
        if (e.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      letrero(b, 'Enlace copiado');
    } catch {
      letrero(b, 'No se pudo copiar');
    }
  });
}

/* ---- comentarios ---- */
const seccion = $('comentarios');
if (!seccion) va('/api/comentarios?resumen=1').then(toma).catch(() => {});
else {
  const forma = $('comenta');
  const txt = $('com-txt');
  const nick = $('com-nick');
  const cod = $('com-cod');
  const aviso = $('com-aviso');
  const ok = forma.querySelector('[type=submit]');
  let L = [];
  let antes = 0;
  let conCodigo = false;

  const dice = (t, mal) => { aviso.textContent = t || ''; aviso.classList.toggle('mal', !!mal); };
  const pon = () => {
    const c = cuenta();
    const tiene = !!c.ficha;
    $('com-cuenta').hidden = tiene;
    $('com-soy').hidden = !tiene;
    $('com-soy').querySelector('b').textContent = c.nick || '';
    $('caja-nick').hidden = conCodigo;
    $('caja-cod').hidden = !conCodigo;
    nick.disabled = tiene || conCodigo;
    cod.disabled = tiene || !conCodigo;
    $('com-cambia').textContent = conCodigo ? 'No tengo código, quiero un nick nuevo' : 'Ya tengo nick en el juego, en otro equipo';
  };
  const largo = () => { $('com-largo').textContent = `${[...txt.value.trim()].length}/200`; };
  const plural = (n, u, p) => `hace ${n} ${n === 1 ? u : p}`;
  const hace = (t) => {
    const s = Math.max(0, (Date.now() + S.dif - t) / 1000);
    if (s < 60) return 'ahora';
    if (s < 3600) return `hace ${Math.floor(s / 60)} min`;
    if (s < 86400) return `hace ${Math.floor(s / 3600)} h`;
    if (s < 2592e3) return plural(Math.floor(s / 86400), 'día', 'días');
    if (s < 31536e3) return plural(Math.floor(s / 2592e3), 'mes', 'meses');
    return plural(Math.floor(s / 31536e3), 'año', 'años');
  };

  function fila(q) {
    const li = el('li', q.mio ? 'mio' : '');
    const d = el('div');
    const accion = q.mio ? 'Borrar' : 'Reportar';
    const boton = (t, f) => { const b = el('button', '', t); b.type = 'button'; b.addEventListener('click', f); return b; };
    const foco = (...n) => { const f = d.contains(document.activeElement); d.replaceChildren(...n); if (f) d.querySelector('button')?.focus(); };
    const base = () => {
      const n = [el('b', '', q.n), el('small', '', hace(q.t) + (q.revision ? ', en revisión' : ''))];
      if (q.reportado) n.push(el('small', '', 'Reportado'));
      else {
        const b = boton(accion, pregunta);
        b.setAttribute('aria-label', `${accion} el comentario de ${q.n}`);
        n.push(b);
      }
      foco(...n);
    };
    const pregunta = () => {
      const si = boton(`Sí, ${accion.toLowerCase()}`, async () => {
        si.disabled = true;
        if (!q.mio && !cuenta().ficha) quien();
        try {
          await va(`/api/comentario/${q.id}/${accion.toLowerCase()}`, {});
        } catch (e) {
          if (!(e.estado === 404 && q.mio)) { base(); dice(motivo(e), 1); return; }
        }
        if (q.mio) {
          L = L.filter((x) => x !== q);
          if (!q.revision) S.hay = Math.max(0, S.hay - 1);
          pinta();
          lista();
          dice('Comentario borrado');
        } else {
          q.reportado = true;
          base();
          dice('Gracias por avisar. Con varios reportes se oculta y lo revisamos.');
        }
      });
      foco(el('b', '', q.mio ? '¿Borrar este comentario?' : '¿Reportar este comentario?'), el('small'), boton('No', base), si);
    };
    base();
    li.append(d, el('p', '', q.txt));
    return li;
  }
  function lista() {
    $('com-lista').replaceChildren(...L.map(fila));
    $('com-vacio').hidden = L.length > 0;
    $('com-mas').hidden = !antes;
  }
  async function trae(mas) {
    const d = await va(`/api/comentarios${mas ? `?antes=${antes}` : ''}`);
    if (!Array.isArray(d.lista)) throw new Error('respuesta inesperada');
    toma(d);
    const ya = new Set(L.map((q) => q.id));
    L.push(...d.lista.filter((q) => !ya.has(q.id)));
    antes = +d.antes || 0;
    lista();
  }

  txt.addEventListener('input', () => { largo(); if (aviso.classList.contains('mal')) dice(); });
  $('com-cambia').addEventListener('click', () => { conCodigo = !conCodigo; dice(); pon(); (conCodigo ? cod : nick).focus(); });
  $('com-mas').addEventListener('click', async (e) => {
    const b = e.currentTarget;
    b.disabled = true;
    try { await trae(true); } catch (x) { dice(motivo(x), 1); }
    b.disabled = false;
  });
  forma.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (ok.disabled) return;
    if ([...txt.value.trim()].length < 2) { dice('Escribe algo primero', 1); txt.focus(); return; }
    ok.disabled = true;
    try {
      if (!cuenta().ficha) {
        const r = conCodigo ? ['/api/seguir', { codigo: cod.value }] : ['/api/entrar', { nick: nick.value }];
        entra(await pide(r[0], { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(r[1]) }));
        if (!conCodigo) {
          $('com-codigo').querySelector('b').textContent = cuenta().cod || '';
          $('com-codigo').hidden = false;
        }
      }
      const d = await va('/api/comentario', { txt: txt.value });
      txt.value = '';
      largo();
      L.unshift(d.comentario);
      S.hay += 1;
      pinta();
      lista();
      dice('Listo, ya salió');
    } catch (x) {
      dice(x.estado === 401 ? 'Tu nick ya no está en este equipo. Ponte uno otra vez' : motivo(x), 1);
    }
    ok.disabled = false;
    pon();
  });

  pon();
  largo();
  // Sin servidor la sección no sale, como el ranking.
  trae().then(() => {
    seccion.hidden = false;
    if (location.hash === '#comentarios') seccion.scrollIntoView();
  }).catch(() => {});
}
