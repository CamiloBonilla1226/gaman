import { colorDe, tono } from '../../lib/color'

// Los sabores de hoy, solo para leer (carta del local). Para elegirlos, ver SelectorSabores.jsx.
export function Muestras({ sabores }) {
  return (
    <ul className="e-muestras">
      {sabores.map(({ id, nombre }) => (
        <li key={id} className="e-muestra" style={tono(colorDe(nombre))}>
          <span className="e-muestra__color" />
          <span className="e-muestra__nombre">{nombre}</span>
        </li>
      ))}
    </ul>
  )
}
