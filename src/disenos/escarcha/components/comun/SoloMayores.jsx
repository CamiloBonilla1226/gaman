import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Vaso } from './Vaso'
import { negocioConfig } from '../../config/negocio.config'
import { guardar, leer, MAYOR_DE_EDAD } from '../../lib/pedidoGuardado'

// Pregunta la edad antes de mostrar el menú o la carta, porque se vende licor. La respuesta se
// recuerda en el celular: quien ya dijo que sí no la vuelve a ver.
export function SoloMayores() {
  const [respuesta, setRespuesta] = useState(() => (leer(MAYOR_DE_EDAD) ? 'si' : null))
  if (respuesta === 'si') return <Outlet />

  const aceptar = () => {
    guardar(MAYOR_DE_EDAD, true)
    setRespuesta('si')
  }
  return (
    <main className="e-app e-edad">
      <span className="e-edad__marca">
        <img src={negocioConfig.logo} alt="" width="36" height="36" /> {negocioConfig.nombre}
      </span>
      <div className="e-edad__barra">
        <Vaso forma="copa" colores={['#64807c']} />
      </div>
      {respuesta === 'no' ? (
        <div className="e-edad__pregunta" role="status">
          <h1>Entonces, nos vemos después</h1>
          <p>Aquí vendemos bebidas con alcohol, solo para mayores de 18 años.</p>
          <button type="button" className="e-boton e-boton--suave" onClick={() => setRespuesta(null)}>
            Volver
          </button>
        </div>
      ) : (
        <div className="e-edad__pregunta">
          <h1>¿Ya cumpliste 18?</h1>
          <p>Aquí vendemos bebidas con alcohol.</p>
          <div className="e-edad__respuestas">
            <button type="button" className="e-boton" onClick={aceptar}>
              Sí, entrar
            </button>
            <button type="button" className="e-boton e-boton--suave" onClick={() => setRespuesta('no')}>
              Todavía no
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
