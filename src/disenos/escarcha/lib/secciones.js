import { categoriasConProductos, productoEnCategoria } from './productosVisibles'
import { normalizarTexto } from './texto'
import { colorPrincipal } from './vasos'
import { porOrdenDeVenta } from './ventas'

// "Platos fuertes" → "platos-fuertes", para que la dirección de cada categoría se pueda leer y
// compartir. Si dos categorías quedan iguales, la segunda termina en -2.
function crearRutas() {
  // "buscar" es la página de búsqueda de la carta del local.
  const usadas = new Set(['buscar'])
  return (nombre) => {
    const base = normalizarTexto(nombre).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'categoria'
    let ruta = base
    for (let n = 2; usadas.has(ruta); n++) ruta = `${base}-${n}`
    usadas.add(ruta)
    return ruta
  }
}

// Color de una categoría: el de su producto destacado o, si no, el primero con un sabor reconocible.
// Se evita repetir el de otra. Lo que no es bebida (papas, postres) se queda sin color.
function elegirColor(productos, usados) {
  const conColor = productos.filter(({ vaso }) => vaso && !vaso.porElegir)
  const libres = conColor.filter(({ vaso }) => !usados.has(colorPrincipal(vaso)))
  const color = colorPrincipal((libres.find(({ destacado }) => destacado) ?? libres[0] ?? conColor[0])?.vaso)
  if (color) usados.add(color)
  return color
}

// Secciones del menú y de la carta: las categorías con productos (granizados primero y, después de lo
// principal, lo que acompaña; ver ventas.js), "Otros" (productos sin categoría) y, si se piden, las adiciones. Cada una tiene su página en `ruta`. Un producto
// que está en varias categorías aparece en cada una.
export function armarSecciones(categorias, productos, adiciones = []) {
  const secciones = categoriasConProductos(categorias, productos).map((categoria) => ({
    id: categoria.id,
    nombre: categoria.nombre,
    icono: categoria.emoji_inicio,
    productos: productos.filter((producto) => productoEnCategoria(producto, categoria.id)),
  }))
  secciones.sort(porOrdenDeVenta)
  const sueltos = productos.filter((producto) => (producto.categorias ?? []).length === 0)
  if (sueltos.length > 0) secciones.push({ id: 'otros', nombre: 'Otros', productos: sueltos })
  if (adiciones.length > 0) secciones.push({ id: 'adiciones', nombre: 'Adiciones', productos: [], adiciones })

  const rutaDe = crearRutas()
  const colores = new Set()
  return secciones.map((seccion) => ({
    ...seccion,
    ruta: rutaDe(seccion.nombre),
    color: elegirColor(seccion.productos, colores),
    cantidad: (seccion.adiciones ?? seccion.productos).length,
  }))
}

export const cuantos = (cantidad, singular = 'producto', plural = `${singular}s`) =>
  `${cantidad} ${cantidad === 1 ? singular : plural}`
