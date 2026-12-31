// El hilo de mostaza. `avance` (0 a 1): hasta dónde va; el resto queda marcado en gris.
export function Hilo({ avance = null, className = '' }) {
  if (avance === null) return <span className={`m-hilo ${className}`.trim()} aria-hidden="true" />
  return (
    <span className={`m-hilo m-hilo--pista ${className}`.trim()} style={{ '--avance': Math.min(1, avance) }} aria-hidden="true">
      <span className="m-hilo" />
    </span>
  )
}
