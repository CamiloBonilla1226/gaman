import { categoriasConProductos, productoEnCategoria } from './productosVisibles'

export const SECCION_OTROS = 'otros'
export const SECCION_ADICIONES = 'adiciones'

// Secciones del menú y de la carta, en orden: las categorías con productos, "Otros" (productos
// sin categoría) y, si se piden, las adiciones. Un producto que está en varias categorías
// aparece en cada una.
export function armarSecciones(categorias, productos, adiciones = []) {
  const secciones = categoriasConProductos(categorias, productos).map((categoria) => ({
    id: categoria.id,
    nombre: categoria.nombre,
    productos: productos.filter((producto) => productoEnCategoria(producto, categoria.id)),
  }))
  const sueltos = productos.filter((producto) => (producto.categorias ?? []).length === 0)
  if (sueltos.length > 0) secciones.push({ id: SECCION_OTROS, nombre: 'Otros', productos: sueltos })
  if (adiciones.length > 0) secciones.push({ id: SECCION_ADICIONES, nombre: 'Adiciones', productos: [], adiciones })
  return secciones
}

export const cuantos = (cantidad, singular = 'producto', plural = `${singular}s`) =>
  `${cantidad} ${cantidad === 1 ? singular : plural}`
