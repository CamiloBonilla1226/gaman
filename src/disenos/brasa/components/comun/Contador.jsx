import { Icono } from './Icono'

// − n + para cantidades, sabores y adiciones. `quitarEnUno`: con una unidad, el "−" se vuelve una
// papelera (en el pedido, bajar de 1 quita la línea).
export function Contador({ valor, nombre, onCambiar, minimo = 0, lleno = false, quitarEnUno = false }) {
  const quita = quitarEnUno && valor === 1
  return (
    <span className="b-contador">
      <button
        type="button"
        onClick={() => onCambiar(-1)}
        disabled={valor <= minimo}
        aria-label={quita ? `Quitar ${nombre}` : `Restar uno: ${nombre}`}
      >
        <Icono nombre={quita ? 'papelera' : 'menos'} tamano={18} />
      </button>
      <span aria-live="polite">{valor}</span>
      <button type="button" onClick={() => onCambiar(1)} disabled={lleno} aria-label={`Sumar uno: ${nombre}`}>
        <Icono nombre="mas" tamano={18} />
      </button>
    </span>
  )
}
