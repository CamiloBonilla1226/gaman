import { negocioConfig } from '../config/negocio.config'
import { cantidadAdiciones } from './adiciones'
import { crearNota, separarNota } from './nota'
import { cantidadSabores } from './sabores'
import { variantesDisponibles } from './variantes'

const clave = (nombre) => `${negocioConfig.slug}-${nombre}`
export const PEDIDO = clave('pedido')
export const ULTIMO_PEDIDO = clave('ultimo-pedido')
export const DATOS_ENTREGA = clave('datos-entrega')
export const MAYOR_DE_EDAD = clave('mayor-de-edad')

// Todo queda en el celular del cliente. Si el navegador no deja guardar (modo privado, sin
// espacio), el menú funciona igual, solo que sin recordar.
export function leer(donde) {
  try {
    return JSON.parse(localStorage.getItem(donde))
  } catch {
    return null
  }
}
export function guardar(donde, valor) {
  try {
    localStorage.setItem(donde, JSON.stringify(valor))
  } catch {
    // Sin espacio o sin permiso.
  }
}
export function borrar(donde) {
  try {
    localStorage.removeItem(donde)
  } catch {
    // Sin permiso.
  }
}

// Se guarda qué se pidió, no a cuánto: al volver, los precios y lo que hay son los de ese momento.
export const aReferencias = (items) =>
  items.map(({ productoId, adicionId, varianteId, saboresElegidos, opcionesElegidas, cantidad }) => {
    const { adiciones, nota } = separarNota(opcionesElegidas)
    return {
      productoId,
      adicionId,
      varianteId,
      cantidad,
      sabores: saboresElegidos.map(({ id }) => id),
      adiciones: adiciones.map(({ id }) => id),
      nota,
    }
  })

const buscarTodos = (ids, lista) => ids.map((id) => lista.find((elemento) => elemento.id === id)).filter(Boolean)

function rearmarLinea({ productoId, adicionId, varianteId, cantidad, sabores, adiciones, nota }, catalogo) {
  if (adicionId) {
    const adicion = catalogo.adicionesSueltas.find(({ id }) => id === adicionId)
    return adicion ? { adicion, nombre: adicion.nombre, cantidad, subtotal: (adicion.precio ?? 0) * cantidad, completa: true } : null
  }

  const producto = catalogo.productos.find(({ id }) => id === productoId)
  if (!producto) return null
  const variantes = variantesDisponibles(producto)
  const variante = variantes.find(({ id }) => id === varianteId) ?? null
  if (variantes.length > 0 && !variante) return null
  const gustos = buscarTodos(sabores, catalogo.sabores).map(({ id, nombre }) => ({ id, nombre }))
  if (gustos.length !== cantidadSabores(producto, variante)) return null

  const maximo = cantidadAdiciones(producto, variante)
  const elegidas = buscarTodos(adiciones, catalogo.adiciones)
    .slice(0, maximo ?? undefined)
    .map(({ id, nombre, precio }) => ({ id, nombre, precio_extra: precio }))
  const base = variante ? variante.precio : (producto.precio_oferta ?? producto.precio)
  const extras = elegidas.reduce((suma, { precio_extra: extra }) => suma + (extra ?? 0), 0)
  return {
    producto,
    variante,
    gustos,
    opciones: [...elegidas, crearNota(nota ?? '')].filter(Boolean),
    cantidad,
    nombre: variante ? `${producto.nombre} (${variante.nombre})` : producto.nombre,
    subtotal: (base + extras) * cantidad,
    completa: elegidas.length === adiciones.length,
  }
}

// Vuelve a armar un pedido guardado con lo que hay hoy en el menú. Lo que ya no está, o cambió
// tanto que habría que elegir otra vez, se deja por fuera; `cambio` lo avisa.
export function rearmarPedido(referencias, catalogo) {
  if (!Array.isArray(referencias)) return { lineas: [], total: 0, cambio: false }
  const lineas = referencias.map((referencia) => rearmarLinea(referencia, catalogo)).filter(Boolean)
  return {
    lineas,
    total: lineas.reduce((suma, { subtotal }) => suma + subtotal, 0),
    cambio: lineas.length < referencias.length || lineas.some(({ completa }) => !completa),
  }
}
