import { useOutletContext } from 'react-router-dom'
import { PaginaCategoria } from '../../components/comun/PaginaCategoria'
import { AdicionesMenu, ProductosMenu } from '../../components/menu/ProductosMenu'

export function Categoria() {
  const { estado, secciones, cantidadDe, abrirProducto, agregarRapido, agregarAdicion } = useOutletContext()
  if (estado) return <main className="v-ancho v-pagina v-pagina--estado">{estado}</main>

  return (
    <PaginaCategoria secciones={secciones} inicio="/" raiz="/menu" buscar="/buscar">
      {({ productos, adiciones }) =>
        adiciones ? (
          <AdicionesMenu adiciones={adiciones} cantidadDe={cantidadDe} onAgregar={agregarAdicion} />
        ) : (
          <ProductosMenu productos={productos} cantidadDe={cantidadDe} onAbrir={abrirProducto} onAgregar={agregarRapido} />
        )
      }
    </PaginaCategoria>
  )
}
