import { IconoCategoria } from '../inicio/IconoCategoria'

// Las categorías que el dueño ancló al inicio (2 o 4, ver lib/categoriasInicio.js), con el ícono
// que eligió. Tocar una baja a su sección.
export function AccesosCategorias({ categorias, onIr }) {
  if (categorias.length === 0) return null
  return (
    <nav className="v-accesos" aria-label="Categorías principales">
      {categorias.map(({ id, nombre, emoji_inicio: icono }) => (
        <button key={id} type="button" className="v-acceso" onClick={() => onIr(id)}>
          <IconoCategoria clave={icono} tamano={26} />
          {nombre}
        </button>
      ))}
    </nav>
  )
}
