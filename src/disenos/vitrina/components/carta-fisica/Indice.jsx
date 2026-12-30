import { cuantos } from '../../lib/secciones'

// Índice de la carta. En el celular va dentro de una hoja; en computador queda fijo a la izquierda.
export function Indice({ secciones, activa, onIr }) {
  return (
    <nav className="v-indice" aria-label="Índice de la carta">
      <ol>
        {secciones.map(({ id, nombre, productos, adiciones }) => (
          <li key={id}>
            <button type="button" aria-current={id === activa ? 'true' : undefined} onClick={() => onIr(id)}>
              <span>{nombre}</span>
              <small aria-label={cuantos((adiciones ?? productos).length)}>{(adiciones ?? productos).length}</small>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}
