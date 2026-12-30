// Lo que se muestra mientras no hay productos: cargando, error o un negocio sin nada publicado.
// Devuelve null cuando ya se puede mostrar el contenido.
export function estadoCarga({ cargando, error, vacio, cosa, consejo, onReintentar }) {
  if (cargando) {
    return (
      <div role="status">
        <span className="v-oculto">Cargando {cosa}</span>
        <span className="v-hueso v-hueso--titulo" />
        <div className="v-cuadricula">
          {[0, 1, 2, 3].map((indice) => (
            <span key={indice} className="v-hueso v-hueso--tarjeta" />
          ))}
        </div>
      </div>
    )
  }
  if (error) {
    return (
      <div className="v-vacio" role="alert">
        <h2>No pudimos cargar {cosa}</h2>
        <p>Revisa tu conexión e intenta de nuevo.</p>
        <button type="button" className="v-boton" onClick={onReintentar}>
          Reintentar
        </button>
      </div>
    )
  }
  if (vacio) {
    return (
      <div className="v-vacio">
        <h2>Estamos preparando {cosa}</h2>
        <p>{consejo}</p>
      </div>
    )
  }
  return null
}
