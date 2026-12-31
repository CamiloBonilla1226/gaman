import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// Va en el `state` de los enlaces internos: dice que hay una página nuestra a la cual volver.
export const DESDE_ADENTRO = { interna: true }

// Flecha de volver. Quien llegó por un enlace compartido no tiene página anterior: va al inicio.
export function useVolver(inicio) {
  const { state } = useLocation()
  const navegar = useNavigate()
  return useCallback(() => {
    if (state?.interna) navegar(-1)
    else navegar(inicio, { replace: true })
  }, [state, navegar, inicio])
}
