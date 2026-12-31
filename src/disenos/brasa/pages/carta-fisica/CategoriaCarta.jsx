import { useOutletContext } from 'react-router-dom'
import { FilaCarta } from '../../components/carta-fisica/FilaCarta'
import { PaginaCategoria } from '../../components/comun/PaginaCategoria'
import { enPesos } from '../../lib/precios'
import { productoEstrella } from '../../lib/ventas'

// Primero, en grande, el destacado o el "Más pedido" con foto; los demás quedan en su orden.
const principalDe = (productos) =>
  productoEstrella(productos.filter(({ destacado, etiqueta }) => destacado || etiqueta === 'mas_vendido'))

function ordenar(productos) {
  const principal = principalDe(productos)
  return principal ? [principal, ...productos.filter((producto) => producto !== principal)] : productos
}

function PreciosAdiciones({ adiciones }) {
  return (
    <ul className="b-carta-precios b-carta-precios--adiciones">
      {adiciones.map(({ id, nombre, precio }) => (
        <li key={id}>
          <span>{nombre}</span>
          <strong>{precio > 0 ? `+ ${enPesos(precio)}` : 'Sin costo'}</strong>
        </li>
      ))}
    </ul>
  )
}

export function CategoriaCarta() {
  const { estado, secciones, abrirProducto } = useOutletContext()
  if (estado) return <main className="b-ancho b-pagina">{estado}</main>

  return (
    <PaginaCategoria secciones={secciones} inicio="/carta-fisica" raiz="/carta-fisica" buscar="/carta-fisica/buscar">
      {({ productos, adiciones }) =>
        adiciones ? (
          <PreciosAdiciones adiciones={adiciones} />
        ) : (
          <ul className="b-carta-lista">
            {ordenar(productos).map((producto, indice) => (
              <FilaCarta
                key={producto.id}
                producto={producto}
                destacada={indice === 0 && producto === principalDe(productos)}
                onAbrir={abrirProducto}
              />
            ))}
          </ul>
        )
      }
    </PaginaCategoria>
  )
}
