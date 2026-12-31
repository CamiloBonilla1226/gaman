import { formatoPrecio } from './tiposOferta'
import { preciosCartaFisica, varianteCartaFisica } from './preciosCartaFisica'
import { precioMinimo, variantesDisponibles } from './variantes'

// "$24.900", sin el espacio que agrega el formato colombiano.
export const enPesos = (valor) => formatoPrecio.format(valor).replace(/\s/g, '')

// Lo que muestra una tarjeta: { actual, anterior, desde, descuento }. Con variantes, el precio
// es el de la más barata. `enLocal` usa los precios de la carta física.
export function precioTarjeta(producto, { enLocal = false } = {}) {
  const variantes = variantesDisponibles(producto)
  if (variantes.length > 0) {
    const actual = precioMinimo(enLocal ? variantes.map(varianteCartaFisica) : variantes)
    return { actual, anterior: null, desde: variantes.length > 1, descuento: null }
  }
  const { precio, precioOferta } = enLocal
    ? preciosCartaFisica(producto)
    : { precio: producto.precio, precioOferta: producto.precio_oferta }
  if (precioOferta == null || precioOferta >= precio) return { actual: precioOferta ?? precio, anterior: null, desde: false, descuento: null }
  return { actual: precioOferta, anterior: precio, desde: false, descuento: Math.round((1 - precioOferta / precio) * 100) }
}
