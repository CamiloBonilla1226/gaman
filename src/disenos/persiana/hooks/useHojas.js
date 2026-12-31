import { useCallback, useEffect, useRef, useState } from 'react'

const nivelActual = () => window.history.state?.hoja ?? 0

// Hojas abiertas sobre la página (producto, pedido, datos, índice), una encima de otra, ligadas
// al historial: "atrás" en el celular cierra la de encima en vez de salir de la página.
// Cada entrada del historial guarda cuántas hojas hay abiertas (`hoja`), copiando lo demás del
// estado porque React Router guarda ahí su posición.
//
// Devuelve { pila, abrir(tipo, datos), cerrar(), cerrarTodo() }; cada hoja es { id, tipo, datos }
// y su `id` es nuevo en cada apertura, para que un producto reabierto empiece de cero.
export function useHojas() {
  const [pila, setPila] = useState([])
  const cantidad = useRef(0)
  const contador = useRef(0)
  const volviendo = useRef(false)

  useEffect(() => {
    cantidad.current = pila.length
  }, [pila])

  useEffect(() => {
    // La página guarda y restaura su scroll sola: al volver atrás no se debe mover.
    const anterior = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    // Al recargar con una hoja abierta la página arranca sin ninguna.
    if (nivelActual() > 0) window.history.replaceState({ ...window.history.state, hoja: 0 }, '')

    const alVolver = () => {
      volviendo.current = false
      // "Adelante" no puede reabrir una hoja: ya no se sabe qué mostraba.
      if (nivelActual() > cantidad.current) {
        window.history.replaceState({ ...window.history.state, hoja: cantidad.current }, '')
      }
      const nivel = nivelActual()
      setPila((actual) => actual.slice(0, nivel))
    }
    window.addEventListener('popstate', alVolver)
    return () => {
      window.removeEventListener('popstate', alVolver)
      window.history.scrollRestoration = anterior
    }
  }, [])

  const abrir = useCallback((tipo, datos = null) => {
    contador.current += 1
    const id = contador.current
    window.history.pushState({ ...window.history.state, hoja: nivelActual() + 1 }, '')
    setPila((actual) => [...actual, { id, tipo, datos }])
  }, [])

  const volver = useCallback((niveles) => {
    // Un doble toque en "cerrar" no debe retroceder dos veces y sacar de la página.
    if (volviendo.current || niveles <= 0) return
    volviendo.current = true
    window.history.go(-niveles)
  }, [])

  const cerrar = useCallback(() => volver(Math.min(1, nivelActual())), [volver])
  const cerrarTodo = useCallback(() => volver(nivelActual()), [volver])

  return { pila, abrir, cerrar, cerrarTodo }
}
