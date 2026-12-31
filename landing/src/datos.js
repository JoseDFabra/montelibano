// Un solo sitio para lo que el dueño puede querer cambiar.
export const SITIO = 'https://montelibano.fabrastudios.com';
export const JUEGO = '/jugar/';
export const PESO = '10 MB';
export const LLAVE = '@fabra499';
export const LLAVE_NOMBRE = 'Jose Daniel Fabra Tapias';
export const CORREO = 'contacto@fabrastudios.com';
export const REPO = 'https://github.com/JoseDFabra/montelibano';
export const ACTUALIZADO = '30 de diciembre de 2026';

const correo = (asunto, cuerpo = '') =>
  `mailto:${CORREO}?subject=${encodeURIComponent(asunto)}${cuerpo ? `&body=${encodeURIComponent(cuerpo)}` : ''}`;

export const CORREO_PUBLICIDAD = correo(
  'Publicidad en Montelíbano a toda',
  'Hola. Tengo un negocio en Montelíbano y me interesa aparecer en el juego.\n\nNombre del negocio:\nDónde queda:\nQué me interesa (valla, local en el mapa, misión o torneo):\n',
);
export const CORREO_NEGOCIO = correo('Corregir o retirar mi negocio del juego');
export const CORREO_DATOS = correo('Mis datos en Montelíbano a toda');
export const CORREO_APORTE = correo('Quiero salir en la lista de quienes apoyan', 'Hola. Hice un aporte por Bre-B y quiero salir en la lista.\n\nNombre para la lista (de 3 a 14 letras):\nValor:\nFecha:\n\nAdjunto el comprobante, con mi documento y mi cuenta tapados.\n');
