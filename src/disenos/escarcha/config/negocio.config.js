import { buscarNegocio } from '../../registro'

// Configuración propia de este negocio. El id de Supabase y el nombre salen de
// negocios/registro.js, para que estén escritos en un solo lugar.
// CAMBIAR: el mismo slug de registro.js y de esta carpeta.
const SLUG = 'diseno-escarcha'
const { negocioId, nombre } = buscarNegocio(SLUG)

export const negocioConfig = {
  slug: SLUG,
  // Ruta donde vive este negocio dentro de Gaman. El enrutador la agrega sola a los enlaces
  // internos; solo se usa a mano para archivos de publico/ y el service worker.
  base: `/${SLUG}`,
  negocioId,
  nombre,
  logo: `/${SLUG}/logo.webp`,
  // Frase grande con la que abre el menú. Solo se usa si el dueño no escribió una en /admin/negocio
  // ("Frase de inicio", columna negocio_config.descripcion).
  // CAMBIAR.
  lema: 'La frase de tu negocio',
  // Número de WhatsApp del negocio, en formato internacional sin signos (ej. 573001234567).
  // Se usa para armar el link wa.me del checkout.
  // CAMBIAR. Vacío solo sirve para la muestra: WhatsApp pregunta a qué chat enviar el pedido.
  whatsappContacto: '',

  // Los colores y la tipografía del menú y de la carta viven al inicio de carta.css; los del
  // panel, al inicio de panel.css.
}
