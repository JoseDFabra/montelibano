// Lo único que sabe cómo contesta el servidor (servidor/API.md). Si la API cambia, se toca aquí.
export async function pide(ruta, opciones = {}) {
  const r = await fetch(ruta, { cache: 'no-store', signal: AbortSignal.timeout(12000), ...opciones });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(String(r.status)), { estado: r.status, motivo: d.error, txt: d.txt });
  return d;
}

const lista = (d) => {
  if (!d || !Array.isArray(d.lista)) throw new Error('respuesta inesperada');
  return d.lista.slice(0, 10);
};

export async function rankingSemana() {
  return lista(await pide('/api/ranking?que=semana')).map((f) => ({ puesto: +f.p, nombre: String(f.n), valor: +f.pts || 0 }));
}

export async function aportes(que) {
  const d = await pide(`/api/aportes?que=${que}`);
  return {
    activo: d.activo === true,
    min: +d.min || 5000,
    max: +d.max || 2000000,
    recaudado: +d.recaudado || 0,
    cuantos: +d.aportes || 0,
    anonimos: +d.anonimos?.total || 0,
    lista: lista(d).map((f) => ({ puesto: +f.puesto, nombre: String(f.nombre), valor: +f.total || 0 })),
  };
}

export const nuevoAporte = (cuerpo, ficha) =>
  pide('/api/aporte', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(ficha ? { Authorization: `Bearer ${ficha}` } : {}) },
    body: JSON.stringify(cuerpo),
  });

export const verAporte = (ref, id) => pide(`/api/aporte/${ref}${id ? `?id=${encodeURIComponent(id)}` : ''}`);

export const numero = (n) => n.toLocaleString('es-CO');
export const pesos = (n) => `$${numero(n)}`;

// Memoria del navegador, que puede estar apagada.
export const lee = (k) => {
  try { return localStorage.getItem(k) || ''; } catch { return ''; }
};
export const guarda = (k, v) => {
  try { localStorage.setItem(k, v); } catch { /* sin memoria también funciona */ }
};

/** Llena una lista de puestos. Los nombres los escribe la gente: siempre como texto. */
export function pinta(ol, filas, conValor) {
  ol.replaceChildren(...filas.map((f) => {
    const li = document.createElement('li');
    for (const [clase, texto] of [['puesto', f.puesto], ['nombre', f.nombre], ['valor', conValor(f.valor)]]) {
      const s = document.createElement('span');
      s.className = clase;
      s.textContent = texto;
      li.append(s);
    }
    return li;
  }));
  ol.hidden = !filas.length;
}
