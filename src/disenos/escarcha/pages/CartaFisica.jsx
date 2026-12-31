import { useMemo } from 'react'
import { Outlet } from 'react-router-dom'
import { DetalleCarta } from '../components/carta-fisica/DetalleCarta'
import { estadoCarga } from '../components/comun/estadoCarga'
import { negocioConfig } from '../config/negocio.config'
import { useAdiciones } from '../hooks/useAdiciones'
import { useCategorias } from '../hooks/useCategorias'
import { useHojas } from '../hooks/useHojas'
import { useProductos } from '../hooks/useProductos'
import { useSabores } from '../hooks/useSabores'
import { useScrollPorPagina } from '../hooks/useScrollPorPagina'
import { useUltimo } from '../hooks/useUltimo'
import { filtrarProductosVisibles } from '../lib/productosVisibles'
import { armarSecciones } from '../lib/secciones'
import { conVasos } from '../lib/vasos'

// Textura de las muestras de sabor. Va aquí porque su dirección depende del slug.
const HIELO_PICADO = { '--e-hielo': `url(${negocioConfig.base}/hielo.webp)` }
const EN_LOCAL = { soloVisibleCartaFisica: true }

// Carta del local (QR en la mesa): solo para leer, sin pedido ni datos de domicilio. Envuelve
// sus páginas (portada, una por categoría y buscar; ver pages/carta-fisica/).
export function CartaFisica() {
  const { categorias, cargando: cargandoCategorias, error: errorCategorias, recargar: recargarCategorias } = useCategorias({ soloActivas: true, ...EN_LOCAL })
  const { productos, cargando: cargandoProductos, error: errorProductos, recargar: recargarProductos } = useProductos({ soloDisponibles: true, ...EN_LOCAL })
  const { adiciones, cargando: cargandoAdiciones } = useAdiciones({ soloDisponibles: true, ...EN_LOCAL })
  const { sabores, cargando: cargandoSabores } = useSabores({ soloDisponibles: true })

  const visibles = useMemo(
    () => conVasos(filtrarProductosVisibles(productos, 'visible_carta_fisica'), categorias, sabores),
    [productos, categorias, sabores]
  )
  const secciones = useMemo(() => armarSecciones(categorias, visibles, adiciones), [categorias, visibles, adiciones])

  useScrollPorPagina()
  const { pila, abrir, cerrar } = useHojas()
  const hojaProducto = pila.find(({ tipo }) => tipo === 'producto')
  const ultimoProducto = useUltimo(hojaProducto)

  const contexto = {
    estado: estadoCarga({
      cargando: cargandoCategorias || cargandoProductos || cargandoAdiciones || cargandoSabores,
      error: errorCategorias || errorProductos,
      vacio: secciones.length === 0,
      cosa: 'la carta',
      consejo: 'Mientras tanto, pregúntanos en el mostrador.',
      onReintentar: () => {
        recargarCategorias()
        recargarProductos()
      },
    }),
    secciones,
    visibles,
    sabores,
    abrirProducto: (producto) => abrir('producto', { producto }),
  }

  return (
    <div className="e-app e-carta" style={HIELO_PICADO}>
      <Outlet context={contexto} />

      {ultimoProducto && (
        <DetalleCarta
          key={ultimoProducto.id}
          abierta={Boolean(hojaProducto)}
          producto={ultimoProducto.datos.producto}
          adiciones={adiciones}
          sabores={sabores}
          onCerrar={cerrar}
        />
      )}
    </div>
  )
}
