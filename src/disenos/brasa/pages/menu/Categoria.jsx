import { useOutletContext } from 'react-router-dom'
import { PaginaCategoria } from '../../components/comun/PaginaCategoria'
import { AdicionesMenu, ProductosMenu } from '../../components/menu/ProductosMenu'
import { papelDe } from '../../lib/ventas'

export function Categoria() {
  const { estado, secciones, cantidadDe, abrirProducto, agregarRapido, agregarAdicion, quitarUno } = useOutletContext()
  if (estado) return <main className="b-ancho b-pagina">{estado}</main>

  return (
    <PaginaCategoria secciones={secciones} inicio="/" raiz="/menu">
      {(seccion) =>
        seccion.adiciones ? (
          <AdicionesMenu adiciones={seccion.adiciones} cantidadDe={cantidadDe} onAgregar={agregarAdicion} onQuitar={quitarUno} />
        ) : (
          <ProductosMenu
            productos={seccion.productos}
            forma={papelDe(seccion) === 'combo' ? 'ancha' : 'tarjeta'}
            cantidadDe={cantidadDe}
            onAbrir={abrirProducto}
            onAgregar={agregarRapido}
            onQuitar={quitarUno}
          />
        )
      }
    </PaginaCategoria>
  )
}
