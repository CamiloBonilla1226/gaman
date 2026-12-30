import { useCallback, useEffect, useRef, useState } from 'react'

const ESPERA_MAXIMA_MS = 1200

// Sección que se está leyendo en una página continua y función para ir a otra. `ids` son los id
// de los elementos <section>, en orden. La línea de lectura es el scroll-margin-top de cada
// sección (ver carta.css), así coincide con el alto de lo que haya fijo arriba.
export function useSeccionActiva(ids) {
  const [activa, setActiva] = useState(null)
  // Mientras la página baja hacia una sección elegida, la marca no pasa por las del medio.
  const destino = useRef(null)
  const clave = ids.join('|')

  useEffect(() => {
    const elementos = clave ? clave.split('|').map((id) => document.getElementById(id)).filter(Boolean) : []
    if (elementos.length === 0) return undefined
    let cuadro = null

    const medir = () => {
      cuadro = null
      if (destino.current) return
      const alFinal = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const pasadas = elementos.filter(
        (elemento) => elemento.getBoundingClientRect().top <= parseFloat(getComputedStyle(elemento).scrollMarginTop) + 24
      )
      setActiva((alFinal ? elementos.at(-1) : (pasadas.at(-1) ?? elementos[0])).id)
    }
    const alMover = () => {
      cuadro ??= requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', alMover, { passive: true })
    window.addEventListener('resize', alMover)
    return () => {
      cancelAnimationFrame(cuadro)
      window.removeEventListener('scroll', alMover)
      window.removeEventListener('resize', alMover)
    }
  }, [clave])

  const irA = useCallback((id) => {
    const elemento = document.getElementById(id)
    if (!elemento) return
    destino.current = id
    setActiva(id)
    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    elemento.scrollIntoView({ behavior: sinMovimiento ? 'auto' : 'smooth', block: 'start' })
    const soltar = () => {
      if (destino.current === id) destino.current = null
      clearTimeout(espera)
      window.removeEventListener('scrollend', soltar)
    }
    // Safari viejo no avisa cuando termina el scroll: se suelta por tiempo.
    const espera = setTimeout(soltar, ESPERA_MAXIMA_MS)
    window.addEventListener('scrollend', soltar)
  }, [])

  return [activa, irA]
}
