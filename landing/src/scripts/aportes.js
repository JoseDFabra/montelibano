import { aportes, nuevoAporte, pinta, pesos, lee, guarda } from './api.js';

const forma = document.getElementById('enlinea');
const seccion = document.getElementById('apoyan');
const uno = (s) => forma.querySelector(s);

/* ---- la lista de quienes apoyan ---- */
function pintaLista(d, que) {
  pinta(document.getElementById('apoyan-lista'), d.lista, pesos);
  document.getElementById('apoyan-vacio').hidden = d.cuantos > 0;
  const van = document.getElementById('apoyan-van');
  van.hidden = !d.cuantos;
  van.textContent = `${que === 'mes' ? 'Este mes van' : 'En total van'} ${pesos(d.recaudado)} en ${d.cuantos} ${d.cuantos === 1 ? 'aporte' : 'aportes'}.${d.anonimos ? ` De ahí, ${pesos(d.anonimos)} son de gente que prefirió no decir su nombre.` : ''}`;
  for (const b of seccion.querySelectorAll('[data-que]')) b.setAttribute('aria-pressed', String(b.dataset.que === que));
}

/* ---- el formulario ---- */
function juego() {
  try {
    const g = JSON.parse(lee('mtlrk') || '{}');
    return g.ficha && g.nick ? { ficha: String(g.ficha), nick: String(g.nick) } : null;
  } catch {
    return null;
  }
}

function prende(d) {
  const otro = document.getElementById('monto-otro');
  const nombre = document.getElementById('nombre-lista');
  const error = document.getElementById('enlinea-error');
  const boton = uno('button');
  const cuenta = juego();
  otro.min = d.min;
  otro.max = d.max;
  if (cuenta) {
    document.getElementById('mi-nick').textContent = cuenta.nick;
    document.getElementById('con-nick').hidden = false;
    uno('[name=salir][value=nick]').checked = true;
  }
  const acomoda = () => {
    const conOtro = uno('[name=monto]:checked').value === 'otro';
    const conNombre = uno('[name=salir]:checked').value === 'nombre';
    document.getElementById('caja-otro').hidden = !conOtro;
    otro.disabled = !conOtro;
    document.getElementById('caja-nombre').hidden = !conNombre;
    nombre.disabled = !conNombre;
  };
  const falla = (t) => { error.textContent = t; };
  forma.addEventListener('change', (e) => {
    acomoda();
    falla('');
    if (e.target.name === 'monto' && e.target.value === 'otro') otro.focus();
  });
  acomoda();

  forma.addEventListener('submit', async (e) => {
    e.preventDefault();
    falla('');
    const elegido = uno('[name=monto]:checked').value;
    const monto = elegido === 'otro' ? Number(otro.value) : Number(elegido);
    if (!Number.isInteger(monto) || monto < d.min || monto > d.max) {
      falla(`El aporte va de ${pesos(d.min)} a ${pesos(d.max)}, sin centavos.`);
      return otro.focus();
    }
    const salir = uno('[name=salir]:checked').value;
    boton.disabled = true;
    boton.textContent = 'Abriendo Mercado Pago…';
    try {
      const r = await nuevoAporte(
        { monto, mostrar: salir === 'anonimo' ? 'anonimo' : 'nick', nombre: salir === 'nombre' ? nombre.value.trim() : '', aportante: lee('mtlap'), mayor: uno('[name=mayor]').checked, correo: document.getElementById('correo-pago').value.trim() },
        salir === 'nick' ? cuenta.ficha : '',
      );
      if (!/^https:\/\/([a-z0-9-]+\.)*mercadopago\.com\.co\//.test(r.url)) throw new Error('dirección inesperada');
      guarda('mtlap', r.aportante);
      guarda('mtlapref', r.referencia);
      location.assign(r.url);
    } catch (x) {
      if (x.motivo === 'ficha') {
        document.getElementById('con-nick').hidden = true;
        uno('[name=salir][value=nombre]').checked = true;
        acomoda();
        falla('No pudimos usar tu nick del juego. Escribe un nombre para la lista.');
      } else {
        falla(x.txt || 'No se pudo abrir el pago. No se te cobró nada. Prueba en un rato.');
      }
      vuelve();
    }
  });
  const vuelve = () => {
    boton.disabled = false;
    boton.textContent = 'Aportar';
  };
  addEventListener('pageshow', vuelve); // si vuelve atrás desde Mercado Pago
  forma.hidden = false;
}

if (forma && seccion) {
  Promise.all([aportes('mes'), aportes('total')]).then(([mes, total]) => {
    const datos = { mes, total };
    for (const b of seccion.querySelectorAll('[data-que]')) b.addEventListener('click', () => pintaLista(datos[b.dataset.que], b.dataset.que));
    pintaLista(mes, 'mes');
    seccion.hidden = false;
    if (mes.activo) prende(mes);
  }).catch(() => {}); // sin API queda solo la llave Bre-B
}
