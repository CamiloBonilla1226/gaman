import { Icono } from '../comun/Icono'
import { colorDe, tono } from '../../lib/color'

// Los sabores en dos columnas, cada uno con un toque de su color. Con uno solo por elegir, tocar otro lo cambia; con varios,
// cada toque suma uno (se pueden repetir) y el "−" de la muestra lo quita. `lleno`: ya no caben más.
export function SelectorSabores({ sabores, conteo, unico, lleno, onCambiar }) {
  return (
    <ul className="e-muestras">
      {sabores.map(({ id, nombre, descripcion }) => {
        const veces = conteo[id] ?? 0
        return (
          <li key={id} style={tono(colorDe(nombre))}>
            <button
              type="button"
              className={`e-muestra${veces > 0 ? ' e-muestra--elegida' : ''}`}
              aria-pressed={veces > 0}
              aria-label={veces > 1 ? `${nombre}, ${veces} veces` : undefined}
              disabled={lleno && !unico && veces === 0}
              onClick={() => (lleno && !unico ? onCambiar(id, -1) : onCambiar(id, 1))}
            >
              <span className="e-muestra__color">
                {veces > 0 && <span className="e-muestra__veces">{unico || veces === 1 ? <Icono nombre="listo" tamano={18} /> : veces}</span>}
              </span>
              <span className="e-muestra__nombre">
                {nombre}
                {descripcion && <small>{descripcion}</small>}
              </span>
            </button>
            {!unico && veces > 0 && (
              <button type="button" className="e-muestra__quitar" onClick={() => onCambiar(id, -1)} aria-label={`Quitar ${nombre}`}>
                <Icono nombre="menos" tamano={16} />
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}
