import { buscarNegocio } from '../../registro'

// Configuración propia de este negocio. El id de Supabase y el nombre salen de
// negocios/registro.js, para que estén escritos en un solo lugar.
// CAMBIAR: el mismo slug de registro.js y de esta carpeta.
const SLUG = 'mi-negocio'
const { negocioId, nombre } = buscarNegocio(SLUG)

export const negocioConfig = {
  slug: SLUG,
  // Ruta donde vive este negocio dentro de Gaman. El enrutador la agrega sola a los enlaces
  // internos; solo se usa a mano para archivos de publico/ y el service worker.
  base: `/${SLUG}`,
  negocioId,
  nombre,
  logo: `/${SLUG}/logo.webp`,
  // Frase bajo el logo en Inicio. Solo se usa si el dueño no escribió una en /admin/negocio
  // ("Frase de inicio", columna negocio_config.descripcion).
  // CAMBIAR.
  lema: 'La frase de tu negocio',
  // Rótulo corto junto al logo en Inicio: qué vende el negocio y dónde. Opcional (null = no
  // se muestra).
  rubro: null,

  // Número de WhatsApp del negocio, en formato internacional sin signos (ej. 573001234567).
  // Se usa para armar el link wa.me del checkout.
  // CAMBIAR.
  whatsappContacto: '573000000000',

  // Los colores de la marca viven en :root de src/index.css (--color-bg, --color-primary...).
  // Aquí solo queda la tipografía, que App.jsx aplica como variable CSS.
  marca: {
    fuente: "'Archivo', system-ui, sans-serif",
  },
}
