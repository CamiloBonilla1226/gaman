import { useMemo, useState } from 'react'
import { admiteAdiciones, cantidadAdiciones } from '../lib/adiciones'
import { separarNota } from '../lib/nota'
import { cantidadSabores } from '../lib/sabores'
import { variantesDisponibles } from '../lib/variantes'

const sumar = (conteo) => Object.values(conteo).reduce((suma, veces) => suma + veces, 0)

// [{ id }, { id }, …] → { [id]: veces }. Sirve para sabores y adiciones.
function contar(elegidos = []) {
  const conteo = {}
  for (const { id } of elegidos) conteo[id] = (conteo[id] ?? 0) + 1
  return conteo
}

// Una entrada por unidad, en el orden del catálogo: Leche x2 son dos entradas iguales.
const repetir = (lista, conteo, convertir) =>
  lista.flatMap((elemento) => Array.from({ length: conteo[elemento.id] ?? 0 }, () => convertir(elemento)))

// Lo que el cliente va eligiendo en el detalle de un producto y las reglas que puso el dueño:
// - Variante: obligatoria si el producto tiene; su precio reemplaza al del producto.
// - Sabores: hay que elegir exactamente los que pide el producto o la variante. Se repiten y no
//   cambian el precio.
// - Adiciones: opcionales, se repiten y suman al precio, hasta el máximo del producto o la
//   variante (null = sin límite, 0 = no admite). Con variantes aparecen al elegir una, porque
//   antes no se sabe cuántas caben.
// `itemInicial`: línea del pedido que se está modificando. Solo cuentan los sabores y las
// adiciones que siguen disponibles. `saborInicial`: el que tocó en la paleta del inicio.
export function useOpcionesProducto({ producto, adiciones, sabores, itemInicial, saborInicial }) {
  const variantes = variantesDisponibles(producto)
  const [varianteId, setVarianteId] = useState(itemInicial?.varianteId ?? null)
  const [conteoSabores, setConteoSabores] = useState(() => contar(itemInicial?.saboresElegidos ?? (saborInicial ? [saborInicial] : [])))
  const [conteoAdiciones, setConteoAdiciones] = useState(() => contar(separarNota(itemInicial?.opcionesElegidas).adiciones))
  const [cantidad, setCantidad] = useState(itemInicial?.cantidad ?? 1)

  const variante = variantes.find((v) => v.id === varianteId) ?? null
  const faltaVariante = variantes.length > 0 && !variante
  const saboresPedidos = faltaVariante ? 0 : cantidadSabores(producto, variante)
  const maximoAdiciones = cantidadAdiciones(producto, variante)

  const saboresElegidos = useMemo(
    () => repetir(sabores, conteoSabores, ({ id, nombre }) => ({ id, nombre })),
    [sabores, conteoSabores]
  )
  // `precio_extra` es el nombre que esperan el carrito, el pedido y el mensaje de WhatsApp.
  const adicionesElegidas = useMemo(
    () => repetir(adiciones, conteoAdiciones, ({ id, nombre, precio }) => ({ id, nombre, precio_extra: precio })),
    [adiciones, conteoAdiciones]
  )

  // Si la variante nueva admite menos de lo que ya se marcó, se empieza de cero en vez de
  // adivinar qué quitar.
  const elegirVariante = (nueva) => {
    setVarianteId(nueva.id)
    if (sumar(conteoSabores) > (nueva.cantidad_sabores ?? 0)) setConteoSabores({})
    const maximo = cantidadAdiciones(producto, nueva)
    if (maximo !== null && sumar(conteoAdiciones) > maximo) setConteoAdiciones({})
  }

  const cambiarSabor = (id, delta) => {
    // Con un solo sabor, tocar otro reemplaza el anterior.
    if (saboresPedidos === 1) return setConteoSabores({ [id]: 1 })
    if (delta > 0 && saboresElegidos.length >= saboresPedidos) return undefined
    return setConteoSabores((actual) => ({ ...actual, [id]: Math.max(0, (actual[id] ?? 0) + delta) }))
  }

  const cambiarAdicion = (id, delta) => {
    if (delta > 0 && maximoAdiciones !== null && adicionesElegidas.length >= maximoAdiciones) return
    setConteoAdiciones((actual) => ({ ...actual, [id]: Math.max(0, (actual[id] ?? 0) + delta) }))
  }

  const base = variante ? variante.precio : (producto.precio_oferta ?? producto.precio)
  const extras = adicionesElegidas.reduce((suma, adicion) => suma + (adicion.precio_extra ?? 0), 0)

  const faltanSabores = Math.max(0, saboresPedidos - saboresElegidos.length)
  // Solo pasa al modificar una línea cuyo máximo bajó el dueño después.
  const sobranAdiciones = maximoAdiciones === null ? 0 : Math.max(0, adicionesElegidas.length - maximoAdiciones)

  // Lo primero que falta para poder agregar: { grupo, texto }, o null si ya está todo.
  let pendiente = null
  if (faltaVariante) pendiente = { grupo: 'variantes', texto: producto.vaso ? 'Elige el tamaño' : 'Elige una opción' }
  else if (faltanSabores) {
    pendiente = { grupo: 'sabores', texto: `Elige ${faltanSabores} ${faltanSabores === 1 ? 'sabor' : 'sabores'}${saboresElegidos.length ? ' más' : ''}` }
  } else if (sobranAdiciones) {
    pendiente = { grupo: 'adiciones', texto: `Quita ${sobranAdiciones} ${sobranAdiciones === 1 ? 'adición' : 'adiciones'}` }
  }

  return {
    variantes,
    variante,
    elegirVariante,
    saboresPedidos,
    saboresElegidos,
    conteoSabores,
    cambiarSabor,
    adicionesElegidas,
    conteoAdiciones,
    maximoAdiciones,
    cambiarAdicion,
    mostrarAdiciones: adiciones.length > 0 && !faltaVariante && (admiteAdiciones(maximoAdiciones) || adicionesElegidas.length > 0),
    cantidad,
    setCantidad,
    subtotal: (base + extras) * cantidad,
    pendiente,
  }
}
