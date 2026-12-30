import { Link, useOutletContext } from 'react-router-dom'
import { Icono } from '../../components/comun/Icono'
import { ListaCategorias } from '../../components/comun/ListaCategorias'
import { negocioConfig } from '../../config/negocio.config'
import { DESDE_ADENTRO } from '../../hooks/useVolver'

// Portada de la carta del local: el negocio y sus categorías, como la primera hoja de una carta.
export function InicioCarta() {
  const { estado, secciones } = useOutletContext()
  return (
    <main className="v-ancho v-carta-inicio">
      <header className="v-carta-portada">
        <img src={negocioConfig.logo} alt="" width="88" height="88" />
        <h1>{negocioConfig.nombre}</h1>
        <p className="v-suave">Carta del local</p>
      </header>
      {estado ?? (
        <>
          <Link to="/carta-fisica/buscar" state={DESDE_ADENTRO} className="v-buscador">
            <Icono nombre="buscar" />
            Buscar en la carta
          </Link>
          <ListaCategorias secciones={secciones} raiz="/carta-fisica" />
        </>
      )}
    </main>
  )
}
