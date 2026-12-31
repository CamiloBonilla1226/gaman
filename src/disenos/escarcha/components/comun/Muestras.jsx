import { colorDe, tono } from '../../lib/color'

// Los sabores como una carta de colores. `onElegir(sabor)`: al tocar uno; sin él es solo para ver
// (la carta del local).
export function Muestras({ sabores, onElegir }) {
  return (
    <ul className="e-muestras">
      {sabores.map((sabor) => {
        const contenido = (
          <>
            <span className="e-muestra__color" />
            <span className="e-muestra__nombre">{sabor.nombre}</span>
          </>
        )
        return (
          <li key={sabor.id} style={tono(colorDe(sabor.nombre))}>
            {onElegir ? (
              <button type="button" className="e-muestra" onClick={() => onElegir(sabor)}>
                {contenido}
              </button>
            ) : (
              <span className="e-muestra">{contenido}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
