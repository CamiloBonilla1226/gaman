import { Link, useOutletContext } from 'react-router-dom'
import { Icono } from '../../components/comun/Icono'
import { ListaCategorias } from '../../components/comun/ListaCategorias'
import { negocioConfig } from '../../config/negocio.config'
import { DESDE_ADENTRO } from '../../hooks/useVolver'

// Portada de la carta del local: el nombre y las categorías en renglones grandes, como el tablero
// que cuelga sobre el mostrador.
export function InicioCarta() {
  const { estado, secciones } = useOutletContext()
  return (
    <main className="e-ancho e-carta-inicio">
      <header className="e-carta-portada">
        <img src={negocioConfig.logo} alt="" width="72" height="72" />
        <div>
          <h1>{negocioConfig.nombre}</h1>
          <p>Elige aquí y pide en el mostrador</p>
        </div>
        <Link to="/carta-fisica/buscar" state={DESDE_ADENTRO} className="e-boton-icono" aria-label="Buscar en la carta">
          <Icono nombre="buscar" tamano={24} />
        </Link>
      </header>
      {estado ?? <ListaCategorias secciones={secciones} raiz="/carta-fisica" forma="tablero" />}
    </main>
  )
}
