import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import { PaginaCategoria } from '../../components/comun/PaginaCategoria'
import { ProductosMenu } from '../../components/menu/ProductosMenu'
import { nivelesDe } from '../../lib/nivel'

// Todo lo que va igual de cargado, sea granizado, coctel o cerveza. Funciona como una categoría.
export function Nivel() {
  const { estado, visibles, acciones } = useOutletContext()
  const niveles = useMemo(
    () => nivelesDe(visibles).map((nivel) => ({ ...nivel, id: nivel.ruta, productos: visibles.filter((producto) => producto.nivel === nivel.nivel) })),
    [visibles]
  )
  if (estado) return <main className="p-ancho p-pagina">{estado}</main>
  return (
    <PaginaCategoria secciones={niveles} inicio="/" raiz="/nivel" buscar="/buscar">
      {({ productos }) => <ProductosMenu productos={productos} {...acciones} />}
    </PaginaCategoria>
  )
}
