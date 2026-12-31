import { useOutletContext } from 'react-router-dom'
import { TablaCarta } from '../../components/carta-fisica/TablaCarta'
import { Muestras } from '../../components/comun/Muestras'
import { PaginaCategoria } from '../../components/comun/PaginaCategoria'
import { eligeSabores } from '../../lib/plantillas'
import { enPesos } from '../../lib/precios'

export function CategoriaCarta() {
  const { estado, secciones, sabores, abrirProducto } = useOutletContext()
  if (estado) return <main className="p-ancho p-pagina">{estado}</main>

  return (
    <PaginaCategoria secciones={secciones} inicio="/carta-fisica" raiz="/carta-fisica" buscar="/carta-fisica/buscar">
      {({ productos, adiciones }) =>
        adiciones ? (
          <ul className="p-carta-precios">
            {adiciones.map(({ id, nombre, precio }) => (
              <li key={id}>
                <span>{nombre}</span>
                <strong>{precio > 0 ? `+ ${enPesos(precio)}` : 'Sin costo'}</strong>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <TablaCarta productos={productos} onAbrir={abrirProducto} />
            {sabores.length > 0 && productos.some(eligeSabores) && (
              <section className="p-carta-sabores" aria-labelledby="titulo-sabores">
                <h2 id="titulo-sabores">Sabores de hoy</h2>
                <Muestras sabores={sabores} />
              </section>
            )}
          </>
        )
      }
    </PaginaCategoria>
  )
}
