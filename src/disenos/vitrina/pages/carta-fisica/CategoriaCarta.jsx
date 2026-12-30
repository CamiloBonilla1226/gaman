import { useOutletContext } from 'react-router-dom'
import { FilaCarta } from '../../components/carta-fisica/FilaCarta'
import { PaginaCategoria } from '../../components/comun/PaginaCategoria'
import { enPesos } from '../../lib/precios'

// Primero el destacado con foto de la categoría, en grande; los demás quedan en su orden.
function ordenar(productos) {
  const principal = productos.find((producto) => producto.destacado && producto.imagen_url)
  return principal ? [principal, ...productos.filter((producto) => producto !== principal)] : productos
}

function PreciosAdiciones({ adiciones }) {
  return (
    <ul className="v-carta-precios v-carta-precios--adiciones">
      {adiciones.map(({ id, nombre, precio }) => (
        <li key={id}>
          <span>{nombre}</span>
          <span className="v-carta-precios__guia" aria-hidden="true" />
          <span>{precio > 0 ? `+ ${enPesos(precio)}` : 'Sin costo'}</span>
        </li>
      ))}
    </ul>
  )
}

export function CategoriaCarta() {
  const { estado, secciones, abrirProducto } = useOutletContext()
  if (estado) return <main className="v-ancho v-pagina v-pagina--estado">{estado}</main>

  return (
    <PaginaCategoria secciones={secciones} inicio="/carta-fisica" raiz="/carta-fisica" buscar="/carta-fisica/buscar">
      {({ productos, adiciones }) =>
        adiciones ? (
          <PreciosAdiciones adiciones={adiciones} />
        ) : (
          <ul className="v-carta-lista">
            {ordenar(productos).map((producto, indice) => (
              <FilaCarta
                key={producto.id}
                producto={producto}
                destacada={indice === 0 && Boolean(producto.destacado && producto.imagen_url)}
                onAbrir={abrirProducto}
              />
            ))}
          </ul>
        )
      }
    </PaginaCategoria>
  )
}
