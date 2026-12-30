import { Link, useOutletContext } from 'react-router-dom'
import { ListaCategorias } from '../../components/comun/ListaCategorias'
import { Icono } from '../../components/comun/Icono'
import { Destacados } from '../../components/menu/Destacados'
import { Encabezado } from '../../components/menu/Encabezado'
import { PieNegocio } from '../../components/menu/PieNegocio'
import { TarjetaOferta } from '../../components/layout/TarjetaOferta'
import { negocioConfig } from '../../config/negocio.config'
import { DESDE_ADENTRO } from '../../hooks/useVolver'

const bajarACategorias = () => document.getElementById('categorias')?.scrollIntoView({ behavior: 'smooth' })

// Inicio del menú: la frase del negocio, la oferta, lo más pedido y la entrada a cada categoría.
export function Inicio() {
  const { config, cargandoConfig, estado, ofertaActiva, destacados, secciones, ancladas, cantidadDe, abrirProducto, agregarRapido } = useOutletContext()

  return (
    <>
      <div className="v-ancho">
        <Encabezado horario={config?.horario}>
          <Link to="/buscar" state={DESDE_ADENTRO} className="v-boton-icono v-encabezado__buscar" aria-label="Buscar en el menú">
            <Icono nombre="buscar" />
          </Link>
        </Encabezado>
        <div className="v-portada">
          <h1>{cargandoConfig ? '\u00a0' : config?.descripcion?.trim() || negocioConfig.lema}</h1>
          <TarjetaOferta oferta={ofertaActiva} onClick={bajarACategorias} />
        </div>
      </div>
      <main className="v-ancho v-inicio">
        {estado ?? (
          <>
            <Destacados productos={destacados} cantidadDe={cantidadDe} onAbrir={abrirProducto} onAgregar={agregarRapido} />
            <section id="categorias" className="v-inicio__categorias" aria-labelledby="titulo-categorias">
              <h2 id="titulo-categorias">Nuestro menú</h2>
              <ListaCategorias secciones={secciones} principales={ancladas} raiz="/menu" />
            </section>
          </>
        )}
      </main>
      {!cargandoConfig && <PieNegocio config={config} />}
    </>
  )
}
