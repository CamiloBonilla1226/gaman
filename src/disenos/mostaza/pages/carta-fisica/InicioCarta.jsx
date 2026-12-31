import { Link, useOutletContext } from 'react-router-dom'
import { Icono } from '../../components/comun/Icono'
import { ListaCategorias } from '../../components/comun/ListaCategorias'
import { negocioConfig } from '../../config/negocio.config'
import { DESDE_ADENTRO } from '../../hooks/useVolver'

// Portada de la carta del local: el nombre y las categorías, que llenan la pantalla.
export function InicioCarta() {
  const { estado, secciones } = useOutletContext()
  return (
    <main className="m-ancho m-carta-inicio">
      <header className="m-encabezado">
        <img src={negocioConfig.logo} alt="" width="36" height="36" />
        <div>
          <h1>{negocioConfig.nombre}</h1>
          <span className="m-estado">Elige aquí y pide en el mostrador</span>
        </div>
        <Link to="/carta-fisica/buscar" state={DESDE_ADENTRO} className="m-boton-icono" aria-label="Buscar en la carta">
          <Icono nombre="buscar" tamano={22} />
        </Link>
      </header>
      {estado ?? <ListaCategorias secciones={secciones} raiz="/carta-fisica" completa />}
    </main>
  )
}
