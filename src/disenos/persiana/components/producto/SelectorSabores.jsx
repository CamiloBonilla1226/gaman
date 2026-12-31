import { Icono } from '../comun/Icono'

// Los sabores, uno al lado del otro. Con uno solo por elegir, tocar otro lo cambia; con varios, cada
// toque suma uno (se pueden repetir) y el "−" lo quita. `lleno`: ya no caben más.
export function SelectorSabores({ sabores, conteo, unico, lleno, onCambiar }) {
  return (
    <ul className="p-sabores">
      {sabores.map(({ id, nombre, descripcion }) => {
        const veces = conteo[id] ?? 0
        return (
          <li key={id} className={`p-sabor${veces > 0 ? ' p-sabor--elegido' : ''}`}>
            <button
              type="button"
              aria-pressed={veces > 0}
              aria-label={veces > 1 ? `${nombre}, ${veces} veces` : undefined}
              disabled={lleno && !unico && veces === 0}
              onClick={() => onCambiar(id, lleno && !unico ? -1 : 1)}
            >
              <span>
                {nombre}
                {descripcion && <small>{descripcion}</small>}
              </span>
              {veces > 1 && <strong>x{veces}</strong>}
            </button>
            {!unico && veces > 0 && (
              <button type="button" className="p-sabor__quitar" onClick={() => onCambiar(id, -1)} aria-label={`Quitar ${nombre}`}>
                <Icono nombre="menos" tamano={18} />
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}
