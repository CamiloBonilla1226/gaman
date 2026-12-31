import { useOutletContext } from 'react-router-dom'
import { PaginaCategoria } from '../../components/comun/PaginaCategoria'
import { AdicionesMenu, ProductosMenu } from '../../components/menu/ProductosMenu'

export function Categoria() {
  const { estado, secciones, acciones, agregarAdicion } = useOutletContext()
  if (estado) return <main className="p-ancho p-pagina">{estado}</main>

  return (
    <PaginaCategoria secciones={secciones} inicio="/" raiz="/menu" buscar="/buscar">
      {(seccion) =>
        seccion.adiciones ? (
          <AdicionesMenu adiciones={seccion.adiciones} cantidadDe={acciones.cantidadDe} onAgregar={agregarAdicion} onQuitar={acciones.onQuitar} />
        ) : (
          <ProductosMenu productos={seccion.productos} {...acciones} />
        )
      }
    </PaginaCategoria>
  )
}
