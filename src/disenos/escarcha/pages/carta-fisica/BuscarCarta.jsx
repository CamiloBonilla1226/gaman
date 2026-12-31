import { useOutletContext } from 'react-router-dom'
import { TablaCarta } from '../../components/carta-fisica/TablaCarta'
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
        return <TablaCarta productos={productos} onAbrir={abrirProducto} />
      }}
    </PaginaBuscar>
  )
}
