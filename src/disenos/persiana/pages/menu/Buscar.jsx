import { useOutletContext } from 'react-router-dom'
import { ListaCategorias } from '../../components/comun/ListaCategorias'
import { PaginaBuscar, SinResultados } from '../../components/comun/PaginaBuscar'
import { AdicionesMenu, ProductosMenu } from '../../components/menu/ProductosMenu'

// Busca en todo el menú. Antes de escribir se ven las categorías, por si no se sabe qué buscar.
export function Buscar() {
  const { estado, secciones, visibles, adicionesSueltas, acciones, agregarAdicion } = useOutletContext()

  return (
    <PaginaBuscar inicio="/" placeholder="Buscar en el menú">
      {(coincide, texto) => {
        if (estado) return estado
        if (!coincide) return <ListaCategorias secciones={secciones} raiz="/menu" />
        const productos = visibles.filter(coincide)
        const adiciones = adicionesSueltas.filter(coincide)
        if (productos.length + adiciones.length === 0) return <SinResultados texto={texto} />
        return (
          <>
            {productos.length > 0 && <ProductosMenu productos={productos} {...acciones} />}
            {adiciones.length > 0 && <AdicionesMenu adiciones={adiciones} cantidadDe={acciones.cantidadDe} onAgregar={agregarAdicion} onQuitar={acciones.onQuitar} />}
          </>
        )
      }}
    </PaginaBuscar>
  )
}
