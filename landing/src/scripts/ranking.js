import { rankingSemana, pinta, numero } from './api.js';

const seccion = document.getElementById('ranking');

// Si la API no responde, la sección se queda escondida.
if (seccion) {
  rankingSemana().then((filas) => {
    pinta(document.getElementById('ranking-lista'), filas, (v) => `${numero(v)} ${v === 1 ? 'punto' : 'puntos'}`);
    document.getElementById('ranking-vacio').hidden = filas.length > 0;
    seccion.hidden = false;
    for (const a of document.querySelectorAll('[data-ranking]')) a.hidden = false;
  }).catch(() => {});
}
