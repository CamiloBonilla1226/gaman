import { useCallback, useMemo } from 'react'
import { Outlet } from 'react-router-dom'
import { estadoCarga } from '../components/comun/estadoCarga'
import { DetalleProducto } from '../components/producto/DetalleProducto'
import { BarraPedido } from '../components/pedido/BarraPedido'
import { HojaPedido } from '../components/pedido/HojaPedido'
import { useAdiciones } from '../hooks/useAdiciones'
import { useCarrito } from '../hooks/useCarrito'
import { useCategorias } from '../hooks/useCategorias'
import { useHojas } from '../hooks/useHojas'
import { useNegocioConfig } from '../hooks/useNegocioConfig'
import { useOfertas } from '../hooks/useOfertas'
import { useProductos } from '../hooks/useProductos'
import { useSabores } from '../hooks/useSabores'
import { useScrollPorPagina } from '../hooks/useScrollPorPagina'
import { useUltimo } from '../hooks/useUltimo'
import { categoriasDeInicio } from '../lib/categoriasInicio'
import { categoriasConProductos, filtrarProductosVisibles, productosDestacados, productosRecomendados } from '../lib/productosVisibles'
import { pideSabores } from '../lib/sabores'
import { armarSecciones } from '../lib/secciones'
import { variantesDisponibles } from '../lib/variantes'

const PARA_DOMICILIO = { soloVisibleDomicilios: true }

// Menú digital (domicilios). Envuelve sus páginas (inicio, una por categoría y buscar; ver
// pages/menu/): carga los datos una sola vez y conserva el pedido al pasar de una a otra. El
// detalle de un producto y el pedido se abren encima de cualquiera (ver useHojas.js).
export function Menu() {
  const { config, cargando: cargandoConfig } = useNegocioConfig()
  const { categorias, cargando: cargandoCategorias, error: errorCategorias, recargar: recargarCategorias } = useCategorias({ soloActivas: true, ...PARA_DOMICILIO })
  const { productos, cargando: cargandoProductos, error: errorProductos, recargar: recargarProductos } = useProductos({ soloDisponibles: true, ...PARA_DOMICILIO })
  const { adiciones, cargando: cargandoAdiciones } = useAdiciones({ soloDisponibles: true, ...PARA_DOMICILIO })
  const { sabores } = useSabores({ soloDisponibles: true })
  const { ofertaActiva } = useOfertas({ soloActivas: true })
  const ofertas = useMemo(() => (ofertaActiva ? [ofertaActiva] : []), [ofertaActiva])
  // Se espera todo lo que decide qué categorías hay: si no, un enlace a "Adiciones" no la encontraría.
  const cargando = cargandoCategorias || cargandoProductos || cargandoConfig || cargandoAdiciones
  const error = errorCategorias || errorProductos

  const visibles = useMemo(() => filtrarProductosVisibles(productos, 'visible_domicilios'), [productos])
  // Las adiciones solo salen sueltas si el dueño lo activa en Admin → Adiciones.
  const adicionesSueltas = useMemo(() => (config?.adiciones_en_menu ? adiciones : []), [config?.adiciones_en_menu, adiciones])
  const secciones = useMemo(() => armarSecciones(categorias, visibles, adicionesSueltas), [categorias, visibles, adicionesSueltas])
  const destacados = useMemo(() => productosDestacados(visibles), [visibles])
  const ancladas = useMemo(() => categoriasDeInicio(categoriasConProductos(categorias, visibles)), [categorias, visibles])

  useScrollPorPagina()

  const carrito = useCarrito()
  const enPedido = useMemo(() => {
    const cantidades = new Map()
    for (const { productoId, adicionId, cantidad } of carrito.items) {
      const id = productoId ?? adicionId
      cantidades.set(id, (cantidades.get(id) ?? 0) + cantidad)
    }
    return cantidades
  }, [carrito.items])
  const cantidadDe = useCallback((id) => enPedido.get(id) ?? 0, [enPedido])
  const recomendados = useMemo(() => productosRecomendados(visibles, carrito.items, 8), [visibles, carrito.items])

  const { pila, abrir, cerrar, cerrarTodo } = useHojas()
  const abrirProducto = (producto) => abrir('producto', { producto })
  const agregarRapido = (producto) => {
    if (variantesDisponibles(producto).length > 0 || pideSabores(producto)) abrirProducto(producto)
    else carrito.agregarProducto(producto)
  }
  const buscarProducto = (item) => visibles.find((producto) => producto.id === item.productoId)

  const hojaProducto = pila.find(({ tipo }) => tipo === 'producto')
  // El último abierto sigue montado mientras se cierra, para que la hoja se vaya con su contenido.
  const ultimoProducto = useUltimo(hojaProducto)
  const hayPedido = pila.some(({ tipo }) => tipo === 'pedido')
  const paso = pila.some(({ tipo }) => tipo === 'datos') ? 'datos' : 'pedido'

  const confirmar = ({ cantidad, adiciones: elegidas, variante, sabores: gustos }) => {
    const { producto, item } = ultimoProducto.datos
    if (item) carrito.reemplazarItem(item.itemId, producto, elegidas, cantidad, variante, gustos)
    else carrito.agregarProducto(producto, elegidas, cantidad, variante, gustos)
    cerrar()
  }

  const contexto = {
    config,
    cargandoConfig,
    estado: estadoCarga({
      cargando,
      error,
      vacio: secciones.length === 0,
      cosa: 'el menú',
      consejo: 'Vuelve pronto para ver los productos.',
      onReintentar: () => {
        recargarCategorias()
        recargarProductos()
      },
    }),
    ofertaActiva,
    secciones,
    ancladas,
    destacados,
    visibles,
    adicionesSueltas,
    cantidadDe,
    abrirProducto,
    agregarRapido,
    agregarAdicion: carrito.agregarAdicion,
  }

  return (
    <div className={`v-app${carrito.cantidadTotal > 0 ? ' v-app--con-pedido' : ''}`}>
      <Outlet context={contexto} />

      <BarraPedido cantidad={carrito.cantidadTotal} total={carrito.total} ofertas={ofertas} onAbrir={() => abrir('pedido')} />

      <HojaPedido
        abierta={hayPedido}
        paso={paso}
        carrito={carrito}
        ofertas={ofertas}
        datosPago={config?.datos_pago}
        recomendados={recomendados}
        puedeEditar={(item) => Boolean(buscarProducto(item))}
        onEditar={(item) => abrir('producto', { producto: buscarProducto(item), item })}
        onAbrir={abrirProducto}
        onAgregar={agregarRapido}
        onContinuar={() => abrir('datos')}
        onVolver={cerrar}
        onCerrar={cerrarTodo}
      />

      {ultimoProducto && (
        <DetalleProducto
          key={ultimoProducto.id}
          abierta={Boolean(hojaProducto)}
          producto={ultimoProducto.datos.producto}
          itemInicial={ultimoProducto.datos.item}
          adiciones={adiciones}
          sabores={sabores}
          onConfirmar={confirmar}
          onCerrar={cerrar}
        />
      )}
    </div>
  )
}
