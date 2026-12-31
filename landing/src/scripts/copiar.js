const boton = document.getElementById('copiar');
const llave = document.getElementById('llave');
const aviso = document.getElementById('copiar-aviso');

function selecciona() {
  const r = document.createRange();
  r.selectNodeContents(llave);
  const s = getSelection();
  s.removeAllRanges();
  s.addRange(r);
}

async function copia(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    selecciona();
    try {
      return document.execCommand('copy');
    } catch {
      return false;
    }
  }
}

if (boton && llave) {
  boton.hidden = false;
  let t;
  boton.addEventListener('click', async () => {
    const bien = await copia(llave.textContent.trim());
    clearTimeout(t);
    if (bien) {
      boton.textContent = 'Copiada';
      aviso.textContent = 'Copiada. Ya la puedes pegar en tu banco.';
      t = setTimeout(() => {
        boton.textContent = 'Copiar llave';
        aviso.textContent = '';
      }, 4000);
    } else {
      selecciona();
      aviso.textContent = 'Tu navegador no dejó copiar. La llave quedó marcada: cópiala tú.';
    }
  });
}
