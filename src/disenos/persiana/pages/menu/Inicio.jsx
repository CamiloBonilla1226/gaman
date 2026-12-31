import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import { ListaCategorias } from '../../components/comun/ListaCategorias'
import { TarjetaOferta } from '../../components/layout/TarjetaOferta'
import { ElegirNivel } from '../../components/menu/ElegirNivel'
import { PieNegocio } from '../../components/menu/PieNegocio'
import { Portada } from '../../components/menu/Portada'
import { ProductosMenu } from '../../components/menu/ProductosMenu'
import { RepetirPedido } from '../../components/menu/RepetirPedido'
import { negocioConfig } from '../../config/negocio.config'
import { conDescuento, productoEstrella } from '../../lib/ventas'

const bajarACategorias = () => document.getElementById('categorias')?.scrollIntoView({ behavior: 'smooth' })

// Inicio del menú, corto a propósito: el más pedido, el pedido de siempre, la oferta, qué tan
// cargado, las categorías y, para terminar, lo rebajado y los demás destacados.
export function Inicio() {
  const { config, cargandoConfig, estado, ofertaActiva, destacados, visibles, secciones, ancladas, ultimoPedido, repetirPedido, acciones } = useOutletContext()

  const { estrella, otros } = useMemo(() => {
    const principal = productoEstrella(destacados)
    const candidatos = [...new Set([...conDescuento(visibles), ...visibles.filter(({ destacado }) => destacado)])]
    return { estrella: principal, otros: candidatos.filter((producto) => producto !== principal).slice(0, 4) }
  }, [destacados, visibles])

  return (
    <>
      <Portada
        frase={cargandoConfig ? '\u00a0' : config?.descripcion?.trim() || negocioConfig.lema}
        horario={config?.horario}
        producto={estado ? null : estrella}
        {...acciones}
      />
      <main className="p-inicio">
        {estado ? (
          <div className="p-ancho">{estado}</div>
        ) : (
          <>
            {(ultimoPedido || ofertaActiva) && (
              <div className="p-ancho p-inicio__avisos">
                {ultimoPedido && <RepetirPedido pedido={ultimoPedido} onRepetir={repetirPedido} />}
                <TarjetaOferta oferta={ofertaActiva} onClick={bajarACategorias} />
              </div>
            )}
            <ElegirNivel productos={visibles} />
            <section id="categorias" className="p-ancho" aria-label="Categorías">
              <ListaCategorias secciones={secciones} principales={ancladas} raiz="/menu" />
            </section>
            {otros.length > 0 && (
              <section className="p-ancho" aria-labelledby="titulo-otros">
                <h2 id="titulo-otros">Lo que más sale</h2>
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
