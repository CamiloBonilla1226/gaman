import { useOutletContext } from 'react-router-dom'
import { FilaCarta } from '../../components/carta-fisica/FilaCarta'
import { ListaCategorias } from '../../components/comun/ListaCategorias'
import { PaginaBuscar, SinResultados } from '../../components/comun/PaginaBuscar'

export function BuscarCarta() {
  const { estado, secciones, visibles, abrirProducto } = useOutletContext()
  return (
    <PaginaBuscar inicio="/carta-fisica" placeholder="Buscar en la carta">
      {(coincide, texto) => {
        if (estado) return estado
        if (!coincide) return <ListaCategorias secciones={secciones} raiz="/carta-fisica" />
        const productos = visibles.filter(coincide)
        if (productos.length === 0) return <SinResultados texto={texto} />
        return (
          <ul className="b-carta-lista">
            {productos.map((producto) => (
              <FilaCarta key={producto.id} producto={producto} onAbrir={abrirProducto} />
            ))}
          </ul>
        )
      }}
    </PaginaBuscar>
  )
}
