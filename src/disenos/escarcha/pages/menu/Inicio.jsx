import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import { ListaCategorias } from '../../components/comun/ListaCategorias'
import { TarjetaOferta } from '../../components/layout/TarjetaOferta'
import { ElegirLicor } from '../../components/menu/ElegirLicor'
import { PieNegocio } from '../../components/menu/PieNegocio'
import { Portada } from '../../components/menu/Portada'
import { ProductosMenu } from '../../components/menu/ProductosMenu'
import { RepetirPedido } from '../../components/menu/RepetirPedido'
import { negocioConfig } from '../../config/negocio.config'
import { conDescuento, papelDe, productosPortada } from '../../lib/ventas'

const bajarACategorias = () => document.getElementById('categorias')?.scrollIntoView({ behavior: 'smooth' })

// Inicio del menú, en el orden en que se decide: los destacados, el pedido de siempre, la oferta,
// el licor que prefiere, las categorías y, para terminar, lo rebajado, los combos y lo demás destacado. Un producto sale una sola vez.
export function Inicio() {
  const { config, cargandoConfig, estado, ofertaActiva, destacados, visibles, secciones, ancladas, ultimoPedido, repetirPedido, cantidadDe, abrirProducto, agregarRapido, quitarUno } =
    useOutletContext()

  const { portada, otros } = useMemo(() => {
    const principales = productosPortada(destacados)
    const vistos = new Set(principales.map(({ id }) => id))
    const combos = secciones.find((seccion) => papelDe(seccion) === 'combo')?.productos ?? []
    const candidatos = [...new Set([...conDescuento(visibles), ...combos, ...visibles.filter(({ destacado }) => destacado)])]
    return { portada: principales, otros: candidatos.filter(({ id }) => !vistos.has(id)).slice(0, 4) }
  }, [destacados, secciones, visibles])

  return (
    <>
      <Portada
        frase={cargandoConfig ? '\u00a0' : config?.descripcion?.trim() || negocioConfig.lema}
        horario={config?.horario}
        productos={estado ? [] : portada}
        cantidadDe={cantidadDe}
        onAbrir={(producto) => abrirProducto(producto)}
        onAgregar={agregarRapido}
        onQuitar={quitarUno}
      />
      <main className="e-inicio">
        {estado ? (
          <div className="e-ancho">{estado}</div>
        ) : (
          <>
            <div className="e-ancho e-inicio__avisos">
              {ultimoPedido && <RepetirPedido pedido={ultimoPedido} onRepetir={repetirPedido} />}
              <TarjetaOferta oferta={ofertaActiva} onClick={bajarACategorias} />
            </div>
            <ElegirLicor productos={visibles} />
            <section id="categorias" className="e-ancho" aria-labelledby="titulo-categorias">
              <h2 id="titulo-categorias">Toda la barra</h2>
              <ListaCategorias secciones={secciones} principales={ancladas} raiz="/menu" />
            </section>
            {otros.length > 0 && (
              <section className="e-ancho" aria-labelledby="titulo-otros">
                <h2 id="titulo-otros">Para esta noche</h2>
                <ProductosMenu productos={otros} cantidadDe={cantidadDe} onAbrir={(producto) => abrirProducto(producto)} onAgregar={agregarRapido} onQuitar={quitarUno} />
              </section>
            )}
          </>
        )}
      </main>
      {!cargandoConfig && <PieNegocio config={config} />}
    </>
  )
}
