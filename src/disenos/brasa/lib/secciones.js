import { categoriasConProductos, productoEnCategoria } from './productosVisibles'
import { normalizarTexto } from './texto'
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

// Foto que representa a una categoría: la de su producto destacado o, si no hay, la del primero
// que tenga. Se evita repetir la de otra categoría cuando un producto está en varias.
function elegirFoto(productos, usadas) {
  const conFoto = productos.filter((producto) => producto.imagen_url)
  const libres = conFoto.filter((producto) => !usadas.has(producto.imagen_url))
  const elegida = (libres.find((producto) => producto.destacado) ?? libres[0] ?? conFoto[0])?.imagen_url ?? null
  if (elegida) usadas.add(elegida)
  return elegida
}

// Secciones del menú y de la carta: las categorías con productos (combos primero y, después de lo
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
  const fotos = new Set()
  return secciones.map((seccion) => ({
    ...seccion,
    ruta: rutaDe(seccion.nombre),
    foto: elegirFoto(seccion.productos, fotos),
    cantidad: (seccion.adiciones ?? seccion.productos).length,
  }))
}

export const cuantos = (cantidad, singular = 'producto', plural = `${singular}s`) =>
  `${cantidad} ${cantidad === 1 ? singular : plural}`
