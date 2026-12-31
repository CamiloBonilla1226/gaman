import { useCallback, useEffect, useMemo, useRef } from 'react'
import { Outlet } from 'react-router-dom'
import { estadoCarga } from '../components/comun/estadoCarga'
import { BarraPedido } from '../components/pedido/BarraPedido'
import { HojaPedido } from '../components/pedido/HojaPedido'
import { DetalleProducto } from '../components/producto/DetalleProducto'
import { negocioConfig } from '../config/negocio.config'
import { useAdiciones } from '../hooks/useAdiciones'
import { useCarrito } from '../hooks/useCarrito'
import { useCategorias } from '../hooks/useCategorias'
import { useHojas } from '../hooks/useHojas'
import { useNegocioConfig } from '../hooks/useNegocioConfig'
import { useOfertas } from '../hooks/useOfertas'
import { usePedidoGuardado } from '../hooks/usePedidoGuardado'
import { useProductos } from '../hooks/useProductos'
import { useSabores } from '../hooks/useSabores'
import { useScrollPorPagina } from '../hooks/useScrollPorPagina'
import { useUltimo } from '../hooks/useUltimo'
import { categoriasDeInicio } from '../lib/categoriasInicio'
import { PARAMETRO_PRODUCTO } from '../lib/compartir'
import { HIELO } from '../lib/color'
import { categoriasConProductos, filtrarProductosVisibles, productosDestacados } from '../lib/productosVisibles'
import { armarSecciones } from '../lib/secciones'
import { evaluarOfertas } from '../lib/tiposOferta'
import { colorPrincipal, conVasos, vasoConSabores } from '../lib/vasos'
import { acompanantesDe, esDirecto, sugerenciasPedido } from '../lib/ventas'

// Textura de las muestras de sabor. Va aquí porque su dirección depende del slug.
const HIELO_PICADO = { '--e-hielo': `url(${negocioConfig.base}/hielo.webp)` }
const PARA_DOMICILIO = { soloVisibleDomicilios: true }

// Menú digital (domicilios). Envuelve sus páginas (inicio, una por categoría y buscar; ver
// pages/menu/): carga los datos una sola vez y conserva el pedido al pasar de una a otra. El
// detalle de un producto y el pedido se abren encima de cualquiera (ver useHojas.js).
export function Menu() {
  const { config, cargando: cargandoConfig } = useNegocioConfig()
  const { categorias, cargando: cargandoCategorias, error: errorCategorias, recargar: recargarCategorias } = useCategorias({ soloActivas: true, ...PARA_DOMICILIO })
  const { productos, cargando: cargandoProductos, error: errorProductos, recargar: recargarProductos } = useProductos({ soloDisponibles: true, ...PARA_DOMICILIO })
  const { adiciones, cargando: cargandoAdiciones } = useAdiciones({ soloDisponibles: true, ...PARA_DOMICILIO })
  const { sabores, cargando: cargandoSabores } = useSabores({ soloDisponibles: true })
  const { ofertaActiva } = useOfertas({ soloActivas: true })
  const ofertas = useMemo(() => (ofertaActiva ? [ofertaActiva] : []), [ofertaActiva])
  // Se espera todo lo que decide qué categorías hay: si no, un enlace a "Adiciones" no la encontraría.
  // Los sabores, además, pintan los vasos.
  const cargando = cargandoCategorias || cargandoProductos || cargandoConfig || cargandoAdiciones || cargandoSabores
  const error = errorCategorias || errorProductos

  const visibles = useMemo(
    () => conVasos(filtrarProductosVisibles(productos, 'visible_domicilios'), categorias, sabores),
    [productos, categorias, sabores]
  )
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
  const catalogo = useMemo(() => ({ productos: visibles, adiciones, adicionesSueltas, sabores }), [visibles, adiciones, adicionesSueltas, sabores])
  const listo = !cargando && !error
  const { ultimo, recordarUltimo } = usePedidoGuardado({ carrito, catalogo, listo })

  const sugerencias = useMemo(() => {
    const oferta = evaluarOfertas(ofertas, carrito.total).find(({ meta }) => meta > 0)
    const falta = oferta ? Math.max(0, oferta.meta - carrito.total) : 0
    return sugerenciasPedido({ productos: visibles, secciones, items: carrito.items, falta })
  }, [visibles, secciones, ofertas, carrito.items, carrito.total])

  const { pila, abrir, cerrar, cerrarTodo } = useHojas()
  const abrirProducto = (producto, sabor = null) => abrir('producto', { producto, sabor, sugeridos: acompanantesDe(secciones, producto) })
  const agregarRapido = (producto) => {
    if (esDirecto(producto)) carrito.agregarProducto(producto)
    else abrirProducto(producto)
  }
  const buscarProducto = (item) => visibles.find((producto) => producto.id === item.productoId)
  const vasoDe = (item) => {
    const vaso = buscarProducto(item)?.vaso
    return vaso?.porElegir ? vasoConSabores(vaso, item.saboresElegidos ?? []) : vaso
  }
  const coloresPedido = [...new Set(carrito.items.map((item) => colorPrincipal(vasoDe(item)) ?? HIELO))]

  // Enlace compartido a un producto (ver lib/compartir.js): se abre una vez y se quita de la
  // dirección, para que recargar no lo vuelva a abrir.
  const enlaceRevisado = useRef(false)
  useEffect(() => {
    if (!listo || enlaceRevisado.current) return
    enlaceRevisado.current = true
    const id = new URLSearchParams(window.location.search).get(PARAMETRO_PRODUCTO)
    if (!id) return
    window.history.replaceState(window.history.state, '', window.location.pathname)
    const producto = visibles.find((otro) => otro.id === id)
    if (producto) abrirProducto(producto)
  })

  const hojaProducto = pila.find(({ tipo }) => tipo === 'producto')
  // El último abierto sigue montado mientras se cierra, para que la hoja se vaya con su contenido.
  const ultimoProducto = useUltimo(hojaProducto)
  const hayPedido = pila.some(({ tipo }) => tipo === 'pedido')
  const paso = pila.some(({ tipo }) => tipo === 'datos') ? 'datos' : 'pedido'

  const confirmar = ({ cantidad, opciones, variante, sabores: gustos, acompanantes }) => {
    const { producto, item } = ultimoProducto.datos
    if (item) carrito.reemplazarItem(item.itemId, producto, opciones, cantidad, variante, gustos)
    else carrito.agregarProducto(producto, opciones, cantidad, variante, gustos)
    acompanantes.forEach((otro) => carrito.agregarProducto(otro))
    cerrar()
  }

  const repetirPedido = () => {
    carrito.agregarLineas(ultimo.lineas)
    abrir('pedido')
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
    sabores,
    adicionesSueltas,
    ultimoPedido: ultimo,
    repetirPedido,
    cantidadDe,
    abrirProducto,
    agregarRapido,
    agregarAdicion: carrito.agregarAdicion,
    quitarUno: ({ id }) => carrito.quitarUno(id),
  }

  return (
    <div className="e-app e-app--menu" style={HIELO_PICADO}>
      <Outlet context={contexto} />

      <BarraPedido cantidad={carrito.cantidadTotal} total={carrito.total} ofertas={ofertas} colores={coloresPedido} onAbrir={() => abrir('pedido')} />

      <HojaPedido
        abierta={hayPedido}
        paso={paso}
        carrito={carrito}
        ofertas={ofertas}
        datosPago={config?.datos_pago}
        horario={config?.horario}
        sugerencias={sugerencias}
        vasoDe={vasoDe}
        puedeEditar={(item) => Boolean(buscarProducto(item))}
        onEditar={(item) => abrir('producto', { producto: buscarProducto(item), item })}
        onAbrir={abrirProducto}
        onAgregar={agregarRapido}
        onContinuar={() => abrir('datos')}
        onEnviado={recordarUltimo}
        onVolver={cerrar}
        onCerrar={cerrarTodo}
      />

      {ultimoProducto && (
        <DetalleProducto
          key={ultimoProducto.id}
          abierta={Boolean(hojaProducto)}
          producto={ultimoProducto.datos.producto}
          itemInicial={ultimoProducto.datos.item}
          saborInicial={ultimoProducto.datos.sabor}
          adiciones={adiciones}
          sabores={sabores}
          sugeridos={ultimoProducto.datos.sugeridos ?? []}
          onConfirmar={confirmar}
          onCerrar={cerrar}
        />
      )}
    </div>
  )
}
