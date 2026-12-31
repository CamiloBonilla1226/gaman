import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import { ListaCategorias } from '../../components/comun/ListaCategorias'
import { TarjetaOferta } from '../../components/layout/TarjetaOferta'
import { PieNegocio } from '../../components/menu/PieNegocio'
import { Portada } from '../../components/menu/Portada'
import { ProductosMenu } from '../../components/menu/ProductosMenu'
import { RepetirPedido } from '../../components/menu/RepetirPedido'
import { negocioConfig } from '../../config/negocio.config'
import { conDescuento, papelDe, productosPortada } from '../../lib/ventas'

const bajarACategorias = () => document.getElementById('categorias')?.scrollIntoView({ behavior: 'smooth' })

// Inicio del menú, corto a propósito: los destacados, las categorías, el pedido de siempre, la oferta
// y cuatro productos más (lo rebajado, los combos y los demás destacados). Ninguno sale dos veces.
export function Inicio() {
  const { config, cargandoConfig, estado, ofertaActiva, destacados, visibles, secciones, ancladas, ultimoPedido, repetirPedido, cantidadDe, abrirProducto, agregarRapido, quitarUno } =
    useOutletContext()

  const { portada, otros } = useMemo(() => {
    const principales = productosPortada(destacados)
    const combos = secciones.find((seccion) => papelDe(seccion) === 'combo')?.productos ?? []
    const candidatos = [...new Set([...conDescuento(visibles), ...combos, ...destacados])]
    return { portada: principales, otros: candidatos.filter((producto) => !principales.includes(producto)).slice(0, 4) }
  }, [destacados, secciones, visibles])
  const acciones = { cantidadDe, onAbrir: abrirProducto, onAgregar: agregarRapido, onQuitar: quitarUno }

  return (
    <>
      <Portada
        frase={cargandoConfig ? '\u00a0' : config?.descripcion?.trim() || negocioConfig.lema}
        horario={config?.horario}
        productos={estado ? [] : portada}
        {...acciones}
      />
      <main className="m-ancho m-inicio">
        {estado ?? (
          <>
            {ultimoPedido && <RepetirPedido pedido={ultimoPedido} onRepetir={repetirPedido} />}
            <section id="categorias" aria-label="Categorías">
              <ListaCategorias secciones={secciones} principales={ancladas} raiz="/menu" />
            </section>
            <TarjetaOferta oferta={ofertaActiva} onClick={bajarACategorias} />
            {otros.length > 0 && (
              <section aria-labelledby="titulo-otros">
                <h2 id="titulo-otros">También se antoja</h2>
                <ProductosMenu productos={otros} {...acciones} />
              </section>
            )}
          </>
        )}
      </main>
      {!cargandoConfig && <PieNegocio config={config} />}
    </>
  )
}
