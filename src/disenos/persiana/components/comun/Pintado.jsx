import { useLayoutEffect, useRef } from 'react'

const FUENTE = "800 40px 'Anybody'"
// Entre qué anchos se mueve la letra (eje "wdth" de Anybody).
const ANCHOS = [50, 100, 150]

// Texto pintado de lado a lado: en vez de cambiar de tamaño, la letra se estira o se aprieta hasta
// llenar el renglón, así "Shots" y "Para compartir" miden lo mismo. Si un nombre ya no se puede
// apretar más, se achica; si es muy corto, queda ancho y alineado a la izquierda.
export function Pintado({ children, className = '' }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const texto = ref.current
    const medir = (ancho) => {
      texto.style.fontStretch = `${ancho}%`
      return texto.offsetWidth
    }
    const ajustar = () => {
      texto.style.fontSize = ''
      const disponible = texto.parentElement.clientWidth
      const medidas = ANCHOS.map(medir)
      if (disponible === 0 || medidas[0] === 0) return
      if (medidas[0] > disponible) {
        texto.style.fontStretch = '50%'
        texto.style.fontSize = `${(disponible / medidas[0]) * 0.99}em`
        return
      }
      const tramo = disponible > medidas[1] ? 1 : 0
      const parte = (disponible - medidas[tramo]) / Math.max(1, medidas[tramo + 1] - medidas[tramo])
      // Un pelo menos, para que el redondeo no lo saque del renglón.
      texto.style.fontStretch = `${Math.min(150, ANCHOS[tramo] + parte * 50 - 0.6)}%`
    }
    ajustar()
    const vigia = new ResizeObserver(ajustar)
    vigia.observe(texto.parentElement)
    // Antes de que llegue la letra se midió con otra.
    let vigente = true
    document.fonts.load(FUENTE).then(() => vigente && ajustar(), () => {})
    return () => {
      vigente = false
      vigia.disconnect()
    }
  }, [children])

  return (
    <span className={`p-pintado ${className}`.trim()}>
      <span ref={ref}>{children}</span>
    </span>
  )
}

// Reparte una frase en renglones parecidos, máximo tres: "Frío hasta tarde" → "Frío" / "hasta tarde".
export function renglones(frase) {
  const palabras = frase.trim().split(/\s+/)
  const cuantos = Math.min(3, palabras.length, Math.ceil(frase.length / 9))
  const lineas = []
  let resto = palabras
  for (let faltan = cuantos; faltan > 0; faltan--) {
    const meta = resto.join(' ').length / faltan
    let toma = 1
    while (resto.length - toma > faltan - 1 && resto.slice(0, toma + 1).join(' ').length <= meta + 2) toma++
    if (faltan === 1) toma = resto.length
    lineas.push(resto.slice(0, toma).join(' '))
    resto = resto.slice(toma)
  }
  return lineas
}
