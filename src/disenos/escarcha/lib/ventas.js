import { precioTarjeta } from './precios'
import { productosRecomendados } from './productosVisibles'
import { pideSabores } from './sabores'
import { normalizarTexto } from './texto'
import { variantesDisponibles } from './variantes'

// Reglas de venta del diseño. Todas salen de lo que el dueño ya configura en el panel (nombre e
// ícono de las categorías, destacados, etiquetas, precios y ofertas): no hay nada más que llenar.

// Qué papel cumple una categoría, por su ícono o por su nombre. El orden de ORDEN es también el del
// menú: los granizados, primero; lo que acompaña, después.
const PAPELES = [
  ['granizado', ['vaso'], /granizad|slush|raspadill/],
  ['bebida', [], /sin alcohol|bebida|gaseosa|agua\b|refresco|jugo/],
  ['combo', ['combo'], /\bcombos?\b|compartir|balde|promo/],
  ['cerveza', ['jarra', 'botella'], /cerveza/],
  ['shot', ['shot'], /shot|trago/],
  ['licor', ['coctel', 'copa'], /licor|coctel|vino/],
  ['acompanante', ['snack', 'plato'], /\bpapas|acompan|picar|entrada|porcion|snack|mecato|comida/],
  ['postre', ['postre'], /postre|galleta|reposteria/],
]
const ORDEN = ['granizado', 'principal', 'licor', 'cerveza', 'shot', 'combo', 'acompanante', 'bebida', 'postre']

// Con qué se acompaña un trago, en este orden: primero comida y algo sin alcohol.
const ACOMPANAN = ['acompanante', 'bebida', 'shot', 'postre']
const queAcompanan = (secciones) =>
  ACOMPANAN.flatMap((papel) => secciones.filter((seccion) => papelDe(seccion) === papel))

export function papelDe({ nombre, icono }) {
  const texto = normalizarTexto(nombre)
  // El nombre manda sobre el ícono, que se elige entre pocos.
  const papel = PAPELES.find(([, , patron]) => patron.test(texto)) ?? PAPELES.find(([, iconos]) => iconos.includes(icono))
  return papel?.[0] ?? 'principal'
}

export const porOrdenDeVenta = (a, b) => ORDEN.indexOf(papelDe(a)) - ORDEN.indexOf(papelDe(b))

// Se puede agregar con un toque: no hay nada obligatorio por elegir.
export const esDirecto = (producto) => variantesDisponibles(producto).length === 0 && !pideSabores(producto)

const tieneImagen = ({ imagen_url: foto, vaso }) => Boolean(foto || vaso)

// El producto que abre el menú: el destacado con la etiqueta "Más pedido" o, si no, el primero
// que tenga foto o vaso dibujado.
export function productoEstrella(destacados) {
  const visibles = destacados.filter(tieneImagen)
  return visibles.find((producto) => producto.etiqueta === 'mas_vendido') ?? visibles[0] ?? null
}

// Los que se deslizan en la portada: el producto estrella y, después, los demás destacados.
export function productosPortada(destacados, maximo = 5) {
  const estrella = productoEstrella(destacados)
  if (!estrella) return []
  return [estrella, ...destacados.filter((producto) => tieneImagen(producto) && producto !== estrella)].slice(0, maximo)
}

export const conDescuento = (productos) => productos.filter((producto) => precioTarjeta(producto).anterior)

// La opción que sigue en precio a la elegida, con lo que cuesta pasarse a ella.
export function mejoraDe(variantes, elegida) {
  if (!elegida) return null
  const mayores = variantes.filter(({ precio }) => precio > elegida.precio).sort((a, b) => a.precio - b.precio)
  return mayores[0] ? { variante: mayores[0], diferencia: mayores[0].precio - elegida.precio } : null
}

// Una de cada lista por turnos: papas, limonada, shot, papas…
function intercalar(listas) {
  const resultado = []
  for (let turno = 0; listas.some((lista) => lista[turno]); turno++) {
    for (const lista of listas) if (lista[turno] && !resultado.includes(lista[turno])) resultado.push(lista[turno])
  }
  return resultado
}

// Los destacados primero y, entre los demás, los que tienen foto: se antojan más.
const peso = (producto) => (producto.destacado ? 2 : 0) + (tieneImagen(producto) ? 1 : 0)
const primeroDestacados = (productos) => [...productos].sort((a, b) => peso(b) - peso(a))

// Con qué acompañar un producto: de un toque, más barato que él y de otra categoría.
export function acompanantesDe(secciones, producto, maximo = 6) {
  const propias = secciones.filter(({ productos }) => productos.some(({ id }) => id === producto.id))
  const tope = precioTarjeta(producto).actual
  const listas = queAcompanan(secciones)
    .filter((seccion) => !propias.includes(seccion))
    .map(({ productos }) =>
      primeroDestacados(productos.filter((otro) => otro.id !== producto.id && esDirecto(otro) && precioTarjeta(otro).actual < tope))
    )
  return intercalar(listas).slice(0, maximo)
}

// Sugerencias del pedido, en este orden: lo que completa la compra mínima de la oferta
// (`falta`), lo que acompaña y todavía no lleva, y el resto. `completa` marca los primeros.
export function sugerenciasPedido({ productos, secciones, items, falta = 0, maximo = 8 }) {
  const enPedido = new Set(items.map(({ productoId }) => productoId))
  const libres = productos.filter(({ id }) => !enPedido.has(id))
  const precio = (producto) => precioTarjeta(producto).actual

  const completan =
    falta > 0
      ? libres
          .filter((producto) => esDirecto(producto) && precio(producto) >= falta && precio(producto) <= falta * 1.5 + 5000)
          .sort((a, b) => precio(a) - precio(b))
          .slice(0, 2)
      : []

  const acompanan = intercalar(
    queAcompanan(secciones)
      .filter((seccion) => !seccion.productos.some(({ id }) => enPedido.has(id)))
      .map((seccion) => primeroDestacados(seccion.productos.filter((producto) => esDirecto(producto) && !enPedido.has(producto.id))))
  )

  const orden = [...new Set([...completan, ...acompanan, ...productosRecomendados(libres, items, maximo)])]
  return orden.slice(0, maximo).map((producto) => ({ producto, completa: completan.includes(producto) }))
}
