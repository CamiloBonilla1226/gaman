import { Precio } from '../comun/Precio'
import { Retrato, tieneRetrato, valeMostrarlos } from '../comun/Retrato'
import { Etiqueta } from '../menu/TarjetaProducto'
import { enPesos } from '../../lib/precios'
import { varianteCartaFisica } from '../../lib/preciosCartaFisica'
import { variantesDisponibles } from '../../lib/variantes'

const MAX_COLUMNAS = 3

// Tamaños que comparten los productos, en orden ("12 oz", "16 oz"…). Si casi nadie los comparte, o
// son demasiados para el ancho de un celular, no hay columnas y cada producto lista los suyos.
function columnasDe(productos) {
  const nombres = productos.map((producto) => variantesDisponibles(producto).map(({ nombre }) => nombre)).filter(({ length }) => length > 0)
  const columnas = [...new Set([...nombres].sort((a, b) => b.length - a.length).flat())]
  return nombres.length > 1 && columnas.length <= MAX_COLUMNAS ? columnas : []
}

const sinSigno = (precio) => enPesos(precio).replace(/^\$\s*/, '')

// Productos de la carta del local como una tabla de precios: un renglón por producto y una columna
// por tamaño, para comparar todo de un vistazo. Con los precios del local. Tocar un renglón abre el
// detalle.
export function TablaCarta({ productos, onAbrir }) {
  const columnas = columnasDe(productos)
  const conRetrato = valeMostrarlos(productos)
  return (
    <table className={`p-tabla${columnas.length > 0 ? ' p-tabla--columnas' : ''}`}>
      {columnas.length > 0 && (
        <thead>
          <tr>
            <td />
            {columnas.map((nombre) => (
              <th key={nombre} scope="col">
                {nombre}
              </th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {productos.map((producto) => {
          const variantes = variantesDisponibles(producto).map(varianteCartaFisica)
          const enColumnas = columnas.length > 0 && variantes.length > 0
          return (
            <tr key={producto.id}>
              <th scope="row">
                <span className="p-tabla__producto">
                  {conRetrato && tieneRetrato(producto) && (
                    <span className="p-tabla__retrato">
                      <Retrato producto={producto} />
                    </span>
                  )}
                  <span className="p-tabla__textos">
                    <Etiqueta producto={producto} enLocal />
                    <button type="button" className="p-producto__abrir" onClick={() => onAbrir(producto)}>
                      {producto.nombre}
                    </button>
                    {producto.descripcion && <span className="p-tabla__descripcion">{producto.descripcion}</span>}
                    {!enColumnas &&
                      variantes.map(({ id, nombre, precio }) => (
                        <span key={id} className="p-tabla__opcion">
                          {nombre} <strong>{enPesos(precio)}</strong>
                        </span>
                      ))}
                  </span>
                </span>
              </th>
              {enColumnas
                ? columnas.map((nombre) => {
                    const variante = variantes.find((otra) => otra.nombre === nombre)
                    return <td key={nombre}>{variante ? sinSigno(variante.precio) : ''}</td>
                  })
                : variantes.length === 0 && (
                    <td colSpan={columnas.length || 1}>
                      <Precio producto={producto} enLocal />
                    </td>
                  )}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
