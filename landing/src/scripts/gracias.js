import { verAporte, pesos, lee } from './api.js';

const titulo = document.getElementById('estado-titulo');
const texto = document.getElementById('estado-texto');
const otra = document.getElementById('otra-vez');

const ref = /MTL-[0-9A-Z]{20}/.exec(location.search)?.[0] || /^MTL-[0-9A-Z]{20}$/.exec(lee('mtlapref'))?.[0];

const di = (t, p, reintenta = false) => {
  titulo.textContent = t;
  texto.textContent = p;
  otra.hidden = !reintenta;
};

const ESTADOS = {
  aprobado: (a) => di('Aprobado. ¡Gracias!', `Tu aporte de ${pesos(+a.monto || 0)} llegó. ${a.nombre ? `Sales en la lista como ${a.nombre}.` : 'Queda como anónimo.'}`),
  rechazado: () => di('El pago no pasó', 'No se te cobró. Puedes intentar otra vez, si quieres.', true),
  anulado: () => di('El pago se devolvió', 'Este aporte quedó anulado.', true),
  vencido: () => di('El pago no llegó', 'Se venció el tiempo y no recibimos ningún pago.', true),
  revision: () => di('Hay que revisar este pago', `Algo no cuadra con el monto. Escríbenos con esta referencia: ${ref}`),
};

const hasta = Date.now() + 120000;
async function pregunta() {
  let espera = 5;
  try {
    const a = await verAporte(ref);
    if (Object.hasOwn(ESTADOS, a.estado)) return ESTADOS[a.estado](a);
    if (a.estado !== 'pendiente') throw new Error('estado desconocido');
    espera = Math.min(Math.max(+a.seg || 5, 2), 30);
    di('Pendiente', 'Estamos confirmando tu pago. No cierres todavía.');
  } catch (x) {
    if (x.estado === 404) return di('No encontramos este aporte', 'La referencia no es nuestra o está incompleta.');
    di('No pudimos consultar', 'Todavía no sabemos cómo quedó el pago. Seguimos intentando.');
    if (x.estado === 429) espera = 15;
  }
  if (Date.now() + espera * 1000 < hasta) setTimeout(pregunta, espera * 1000);
  else di('Sigue pendiente', `Todavía no está confirmado. Si pagaste por PSE puede tardar. Apenas se confirme sale en la lista. Tu referencia es ${ref}`);
}

// Mercado Pago agrega datos del pago a la dirección: aquí no hacen falta y no se dejan a la vista
if (ref) history.replaceState(null, '', `${location.pathname}?ref=${ref}`);
if (ref) pregunta();
else di('No hay un aporte que mostrar', 'Esta página muestra cómo quedó un pago cuando vuelves de Mercado Pago.');
