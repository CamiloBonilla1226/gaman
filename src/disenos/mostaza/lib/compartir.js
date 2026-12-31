import { negocioConfig } from '../config/negocio.config'
import { copiarAlPortapapeles } from './portapapeles'

export const PARAMETRO_PRODUCTO = 'producto'

// Enlace que abre el menú con el producto a la vista.
export const enlaceProducto = (producto) =>
  `${window.location.origin}${negocioConfig.base}?${PARAMETRO_PRODUCTO}=${encodeURIComponent(producto.id)}`

// Abre el menú de compartir del celular; donde no existe, copia el enlace. Devuelve si se copió,
// para avisarlo.
export async function compartirProducto(producto, contenedor) {
  const url = enlaceProducto(producto)
  if (navigator.share) {
    try {
      await navigator.share({ title: `${producto.nombre} — ${negocioConfig.nombre}`, url })
    } catch {
      // El cliente cerró el menú de compartir.
    }
    return false
  }
  return copiarAlPortapapeles(url, contenedor)
}
