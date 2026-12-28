import estilos from './Gaman.module.css'

function Aviso({ titulo, children, accion }) {
  return (
    <main className={estilos.pantalla}>
      <div className={estilos.contenido}>
        <h1 className={estilos.titulo}>{titulo}</h1>
        <p className={estilos.texto}>{children}</p>
        {accion}
      </div>
    </main>
  )
}

// Lo que ven los clientes finales de un negocio desactivado. A propósito no menciona pagos:
// eso es un asunto entre el negocio y Gaman.
export function SitioNoDisponible({ nombre }) {
  return (
    <Aviso titulo={`${nombre} no está disponible por ahora`}>
      Este sitio está fuera de servicio temporalmente. Vuelve a intentarlo más tarde.
    </Aviso>
  )
}

// Lo que ve el dueño (o un empleado) al entrar al panel de un negocio desactivado.
export function PanelSuspendido({ nombre }) {
  return (
    <Aviso titulo={`El servicio de ${nombre} está suspendido`}>
      Tenemos un pago pendiente de tu mensualidad. Escríbele a Gaman para ponerte al día y volver a activar tu
      sitio y tu panel. Tus productos, pedidos y usuarios siguen guardados.
    </Aviso>
  )
}

export function SeccionConError({ nombre }) {
  return (
    <Aviso
      titulo="Algo salió mal"
      accion={
        <button type="button" className={estilos.boton} onClick={() => window.location.reload()}>
          Volver a cargar
        </button>
      }
    >
      No pudimos mostrar {nombre}. Revisa tu conexión y vuelve a cargar la página.
    </Aviso>
  )
}

export function NoEncontrada() {
  return (
    <Aviso titulo="Esta página no existe" accion={<a className={estilos.boton} href="/">Ir a Gaman</a>}>
      Revisa que la dirección esté bien escrita.
    </Aviso>
  )
}
