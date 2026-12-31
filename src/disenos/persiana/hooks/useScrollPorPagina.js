import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// Una página nueva abre desde arriba; al volver atrás se queda donde estaba. El navegador no lo
// puede hacer solo porque useHojas.js apaga su restauración de scroll.
export function useScrollPorPagina() {
  const { pathname, key } = useLocation()
  const tipo = useNavigationType()
  const posiciones = useRef(new Map())
  const actual = useRef(key)

  useEffect(() => {
    const guardar = () => posiciones.current.set(actual.current, window.scrollY)
    window.addEventListener('scroll', guardar, { passive: true })
    return () => window.removeEventListener('scroll', guardar)
  }, [])

  // Solo cuando cambia la página: abrir o cerrar una hoja también mueve el historial.
  useLayoutEffect(() => {
    actual.current = key
    window.scrollTo(0, tipo === 'POP' ? (posiciones.current.get(key) ?? 0) : 0)
  }, [pathname])
}
