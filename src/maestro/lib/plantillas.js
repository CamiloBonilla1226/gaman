import { disenos } from '../../disenos/registro.js'

// Lo que se cuenta de cada diseño al ofrecerlo, por carpeta. La lista sale de
// src/disenos/registro.js: un diseño nuevo aparece solo, y aquí se le agrega su texto.
const FICHAS = {
  vitrina: {
    tipo: 'Restaurantes y cafés',
    resumen: 'Claro y ordenado, con una página para cada categoría.',
    fotos: 'Necesita fotos',
  },
  brasa: {
    tipo: 'Comidas rápidas',
    resumen: 'La foto del producto manda. Ofrece combos y acompañantes.',
    fotos: 'Necesita fotos',
  },
  mostaza: {
    tipo: 'Comidas rápidas',
    resumen: 'Gris plata, un solo color y categorías con dibujo propio.',
    fotos: 'Fotos solo en los destacados',
  },
  escarcha: {
    tipo: 'Granizados y bares',
    resumen: 'Oscuro y elegante, con las bebidas dibujadas en su color.',
    fotos: 'No necesita fotos',
  },
  persiana: {
    tipo: 'Granizados y bares',
    resumen: 'Urbano y de trazo fino, para público joven. Se pide con un toque.',
    fotos: 'No necesita fotos',
  },
}

// Capturas de src/maestro/plantillas/: <carpeta>-menu.webp y <carpeta>-carta.webp.
const capturas = import.meta.glob('../plantillas/*.webp', { eager: true, import: 'default', query: '?url' })
const captura = (carpeta, cual) => capturas[`../plantillas/${carpeta}-${cual}.webp`] || null

const mayuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1)

export const plantillas = disenos.map(({ slug, carpeta, nombre }) => {
  const menu = `${window.location.origin}/${slug}`
  return {
    slug,
    nombre: mayuscula(carpeta),
    ejemplo: nombre,
    tipo: 'Otros',
    ...FICHAS[carpeta],
    menu,
    carta: `${menu}/carta-fisica`,
    admin: `${menu}/admin`,
    capturaMenu: captura(carpeta, 'menu'),
    capturaCarta: captura(carpeta, 'carta'),
  }
})

export const TIPOS = [...new Set(plantillas.map((p) => p.tipo))]

// Sin número: WhatsApp pregunta a quién enviarlo.
export function whatsappPlantilla({ menu, carta }) {
  const texto = `Hola, este es un ejemplo de cómo puede quedar el menú digital de tu negocio: ${menu}\nY así se ve la carta que abren en las mesas: ${carta}\nEl nombre, los productos y los precios son de muestra.`
  return `https://wa.me/?text=${encodeURIComponent(texto)}`
}
