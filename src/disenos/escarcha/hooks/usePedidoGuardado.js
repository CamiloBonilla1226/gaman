import { useCallback, useEffect, useMemo, useState } from 'react'
import { aReferencias, borrar, guardar, leer, PEDIDO, rearmarPedido, ULTIMO_PEDIDO } from '../lib/pedidoGuardado'

// Pasado este tiempo, un pedido a medias ya no es de la misma hambre.
const VIGENCIA_MS = 12 * 60 * 60 * 1000

// Recuerda en el celular dos cosas: el pedido a medias, para que recargar o cerrar la página no
// lo borre, y el último enviado, para repetirlo. `listo`: ya cargó todo el catálogo.
export function usePedidoGuardado({ carrito, catalogo, listo }) {
  const { items, agregarLineas } = carrito
  const [restaurado, setRestaurado] = useState(false)
  const [ultimasReferencias, setUltimasReferencias] = useState(() => leer(ULTIMO_PEDIDO))

  useEffect(() => {
    if (!listo || restaurado) return
    const guardado = leer(PEDIDO)
    if (guardado && Date.now() - guardado.fecha < VIGENCIA_MS) agregarLineas(rearmarPedido(guardado.items, catalogo).lineas)
    setRestaurado(true)
  }, [listo, restaurado, catalogo, agregarLineas])

  useEffect(() => {
    if (!restaurado) return
    if (items.length > 0) guardar(PEDIDO, { fecha: Date.now(), items: aReferencias(items) })
    else borrar(PEDIDO)
  }, [restaurado, items])

  const recordarUltimo = useCallback((enviados) => {
    const referencias = aReferencias(enviados)
    guardar(ULTIMO_PEDIDO, referencias)
    setUltimasReferencias(referencias)
  }, [])

  const ultimo = useMemo(() => (listo ? rearmarPedido(ultimasReferencias, catalogo) : null), [listo, ultimasReferencias, catalogo])
  return { ultimo: ultimo?.lineas.length > 0 ? ultimo : null, recordarUltimo }
}
