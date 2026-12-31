import { Link, useOutletContext } from 'react-router-dom'
import { AvisoLegal } from '../../components/comun/AvisoLegal'
import { Icono } from '../../components/comun/Icono'
import { ListaCategorias } from '../../components/comun/ListaCategorias'
import { negocioConfig } from '../../config/negocio.config'
import { DESDE_ADENTRO } from '../../hooks/useVolver'

// Portada de la carta del local: las categorías llenan la pantalla como las repisas de una barra.
export function InicioCarta() {
  const { estado, secciones } = useOutletContext()
  return (
    <main className="e-carta-inicio">
      <header className="e-ancho e-encabezado">
        <img src={negocioConfig.logo} alt="" width="36" height="36" />
        <div>
          <h1>{negocioConfig.nombre}</h1>
          <span className="e-estado">Elige aquí y pide en la barra</span>
        </div>
        <Link to="/carta-fisica/buscar" state={DESDE_ADENTRO} className="e-boton-icono" aria-label="Buscar en la carta">
          <Icono nombre="buscar" tamano={22} />
        </Link>
      </header>
      {estado ? <div className="e-ancho">{estado}</div> : <ListaCategorias secciones={secciones} raiz="/carta-fisica" forma="completa" />}
      <div className="e-ancho">
        <AvisoLegal />
      </div>
    </main>
  )
}
