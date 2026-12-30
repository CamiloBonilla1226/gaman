import { useCallback, useMemo, useRef, useState } from 'react'
import { AccesosCategorias } from '../components/menu/AccesosCategorias'
import { BarraMenu } from '../components/menu/BarraMenu'
import { Destacados } from '../components/menu/Destacados'
import { Encabezado } from '../components/menu/Encabezado'
import { PieNegocio } from '../components/menu/PieNegocio'
import { SeccionCargando, SeccionMenu } from '../components/menu/SeccionMenu'
import { TarjetaOferta } from '../components/layout/TarjetaOferta'
import { DetalleProducto } from '../components/producto/DetalleProducto'
import { BarraPedido } from '../components/pedido/BarraPedido'
import { HojaPedido } from '../components/pedido/HojaPedido'
import { negocioConfig } from '../config/negocio.config'
import { useAdiciones } from '../hooks/useAdiciones'
import { useCarrito } from '../hooks/useCarrito'
import { useCategorias } from '../hooks/useCategorias'
import { useHojas } from '../hooks/useHojas'
import { useNegocioConfig } from '../hooks/useNegocioConfig'
import { useOfertas } from '../hooks/useOfertas'
import { useProductos } from '../hooks/useProductos'
import { useSabores } from '../hooks/useSabores'
import { useSeccionActiva } from '../hooks/useSeccionActiva'
import { useUltimo } from '../hooks/useUltimo'
import { categoriasDeInicio } from '../lib/categoriasInicio'
import { categoriasConProductos, filtrarProductosVisibles, productosDestacados, productosRecomendados } from '../lib/productosVisibles'
import { pideSabores } from '../lib/sabores'
import { armarSecciones } from '../lib/secciones'
import { normalizarTexto } from '../lib/texto'
import { variantesDisponibles } from '../lib/variantes'

const PARA_DOMICILIO = { soloVisibleDomicilios: true }

// Menú digital (domicilios). Todo el menú va en una sola página: la barra fija dice en qué
// sección se está y salta a cualquiera. El detalle de un producto y el pedido se abren encima,
// sin perder el lugar en la lista (ver useHojas.js).
export function Menu() {
  const { config, cargando: cargandoConfig } = useNegocioConfig()
  const { categorias, cargando: cargandoCategorias, error: errorCategorias, recargar: recargarCategorias } = useCategorias({ soloActivas: true, ...PARA_DOMICILIO })
  const { productos, cargando: cargandoProductos, error: errorProductos, recargar: recargarProductos } = useProductos({ soloDisponibles: true, ...PARA_DOMICILIO })
  const { adiciones } = useAdiciones({ soloDisponibles: true, ...PARA_DOMICILIO })
  const { sabores } = useSabores({ soloDisponibles: true })
  const { ofertaActiva } = useOfertas({ soloActivas: true })
  const ofertas = useMemo(() => (ofertaActiva ? [ofertaActiva] : []), [ofertaActiva])
  const cargando = cargandoCategorias || cargandoProductos
  const error = errorCategorias || errorProductos

  const visibles = useMemo(() => filtrarProductosVisibles(productos, 'visible_domicilios'), [productos])
  const secciones = useMemo(
    // Las adiciones solo salen sueltas si el dueño lo activa en Admin → Adiciones.
    () => armarSecciones(categorias, visibles, config?.adiciones_en_menu ? adiciones : []),
    [categorias, visibles, adiciones, config?.adiciones_en_menu]
  )
  const destacados = useMemo(() => productosDestacados(visibles), [visibles])
  const ancladas = useMemo(() => categoriasDeInicio(categoriasConProductos(categorias, visibles)), [categorias, visibles])

  const [busqueda, setBusqueda] = useState('')
  const texto = normalizarTexto(busqueda.trim())
  const encontradas = useMemo(() => {
    if (!texto) return null
    const coincide = ({ nombre }) => normalizarTexto(nombre).includes(texto)
    const hallados = visibles.filter(coincide)
    const extras = config?.adiciones_en_menu ? adiciones.filter(coincide) : []
    return [
      hallados.length > 0 && { id: 'resultados', nombre: 'Resultados', productos: hallados },
      extras.length > 0 && { id: 'resultados-adiciones', nombre: 'Adiciones', productos: [], adiciones: extras },
    ].filter(Boolean)
  }, [texto, visibles, adiciones, config?.adiciones_en_menu])

  // Al buscar, la barra sube al borde: si no, el teclado del celular taparía los resultados.
  const menuRef = useRef(null)
  const subirBusqueda = () => menuRef.current?.scrollIntoView({ block: 'start' })

  const [activa, irASeccion] = useSeccionActiva(useMemo(() => (encontradas ? [] : secciones.map(({ id }) => id)), [encontradas, secciones]))
  const irAlMenu = () => secciones[0] && irASeccion(secciones[0].id)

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

  return (
    <div className={`v-app${carrito.cantidadTotal > 0 ? ' v-app--con-pedido' : ''}`}>
      <div className="v-ancho">
        <Encabezado horario={config?.horario} />
        <div className="v-portada">
          <h1>{cargandoConfig ? '\u00a0' : config?.descripcion?.trim() || negocioConfig.lema}</h1>
          <TarjetaOferta oferta={ofertaActiva} onClick={irAlMenu} />
        </div>
      </div>

      {!cargando && !error && (
        <div className="v-ancho">
          <Destacados productos={destacados} cantidadDe={cantidadDe} onAbrir={abrirProducto} onAgregar={agregarRapido} />
          <AccesosCategorias categorias={ancladas} onIr={irASeccion} />
        </div>
      )}

      {secciones.length > 0 && <BarraMenu secciones={secciones} activa={activa} onIr={irASeccion} busqueda={busqueda} onBuscar={setBusqueda} onAbrirBusqueda={subirBusqueda} />}

      <main className="v-ancho v-menu" ref={menuRef}>
        {cargando && <SeccionCargando />}
        {error && (
          <div className="v-vacio" role="alert">
            <h2>No pudimos cargar el menú</h2>
            <p>Revisa tu conexión e intenta de nuevo.</p>
            <button
              type="button"
              className="v-boton"
              onClick={() => {
                recargarCategorias()
                recargarProductos()
              }}
            >
              Reintentar
            </button>
          </div>
        )}
        {!cargando && !error && secciones.length === 0 && (
          <div className="v-vacio">
            <h2>Estamos preparando el menú</h2>
            <p>Vuelve pronto para ver los productos.</p>
          </div>
        )}
        {encontradas?.length === 0 && (
          <div className="v-vacio" role="status">
            <h2>No encontramos “{busqueda.trim()}”</h2>
            <p>Prueba con otra palabra o mira el menú completo.</p>
            <button type="button" className="v-boton v-boton--suave" onClick={() => setBusqueda('')}>
              Ver todo el menú
            </button>
          </div>
        )}
        {(encontradas ?? secciones).map((seccion, indice) => (
          <SeccionMenu
            key={seccion.id}
            seccion={seccion}
            cantidadDe={cantidadDe}
            prioridad={indice === 0 && destacados.length === 0}
            onAbrir={abrirProducto}
            onAgregar={agregarRapido}
            onAgregarAdicion={carrito.agregarAdicion}
          />
        ))}
      </main>

      {!cargandoConfig && <PieNegocio config={config} />}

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
