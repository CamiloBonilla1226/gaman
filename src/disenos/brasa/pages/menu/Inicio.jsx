import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import { ListaCategorias } from '../../components/comun/ListaCategorias'
import { TarjetaOferta } from '../../components/layout/TarjetaOferta'
import { FranjaProductos } from '../../components/menu/FranjaProductos'
import { PieNegocio } from '../../components/menu/PieNegocio'
import { Portada } from '../../components/menu/Portada'
import { RepetirPedido } from '../../components/menu/RepetirPedido'
import { negocioConfig } from '../../config/negocio.config'
import { conDescuento, papelDe, productoEstrella } from '../../lib/ventas'

const bajarACategorias = () => document.getElementById('categorias')?.scrollIntoView({ behavior: 'smooth' })

// Inicio del menú, en el orden en que se decide un antojo: el producto estrella, el pedido de
// siempre, la oferta, las categorías, los combos y, para terminar, lo rebajado y lo destacado. Un
// producto sale una sola vez.
export function Inicio() {
  const { config, cargandoConfig, estado, ofertaActiva, destacados, visibles, secciones, ancladas, ultimoPedido, repetirPedido, cantidadDe, abrirProducto, agregarRapido, quitarUno } =
    useOutletContext()

  const { estrella, combos, rutaCombos, antojos } = useMemo(() => {
    const principal = productoEstrella(destacados)
    const vistos = new Set([principal?.id])
    const nuevos = (productos) => productos.filter(({ id }) => !vistos.has(id) && vistos.add(id))
    const seccionCombos = secciones.find((seccion) => papelDe(seccion) === 'combo')
    return {
      estrella: principal,
      combos: nuevos(seccionCombos?.productos ?? []),
      rutaCombos: seccionCombos && `/menu/${seccionCombos.ruta}`,
      antojos: nuevos([...conDescuento(visibles), ...destacados]),
    }
  }, [destacados, secciones, visibles])
  const acciones = { cantidadDe, onAbrir: abrirProducto, onAgregar: agregarRapido, onQuitar: quitarUno }

  return (
    <>
      <Portada
        frase={cargandoConfig ? '\u00a0' : config?.descripcion?.trim() || negocioConfig.lema}
        horario={config?.horario}
        estrella={estado ? null : estrella}
        cantidad={estrella ? cantidadDe(estrella.id) : 0}
        onAbrir={abrirProducto}
        onAgregar={agregarRapido}
        onQuitar={quitarUno}
      />
      <main className="b-inicio">
        <div className="b-ancho b-inicio__bloque">
          {estado ?? (
            <>
              {ultimoPedido && <RepetirPedido pedido={ultimoPedido} onRepetir={repetirPedido} />}
              <TarjetaOferta oferta={ofertaActiva} onClick={bajarACategorias} />
              <section id="categorias" className="b-inicio__categorias" aria-labelledby="titulo-categorias">
                <h2 id="titulo-categorias">¿De qué tienes ganas?</h2>
                <ListaCategorias secciones={secciones} principales={ancladas} raiz="/menu" />
              </section>
            </>
          )}
        </div>
        {!estado && (
          <>
            <FranjaProductos id="combos" titulo="Combos" tono="acento" forma="ancha" productos={combos} verTodo={rutaCombos} {...acciones} />
            <FranjaProductos id="antojos" titulo="Para antojarte" forma="tarjeta" productos={antojos} {...acciones} />
          </>
        )}
      </main>
      {!cargandoConfig && <PieNegocio config={config} />}
    </>
  )
}
