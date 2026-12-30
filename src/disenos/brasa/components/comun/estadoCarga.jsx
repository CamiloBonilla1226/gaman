// Lo que se muestra mientras no hay productos: cargando, error o un negocio sin nada publicado.
// Devuelve null cuando ya se puede mostrar el contenido.
export function estadoCarga({ cargando, error, vacio, cosa, consejo, onReintentar }) {
  if (cargando) {
    return (
      <div role="status">
        <span className="b-oculto">Cargando {cosa}</span>
        <span className="b-hueso b-hueso--titulo" />
        <div className="b-productos b-productos--tarjeta">
          {[0, 1, 2, 3].map((indice) => (
            <span key={indice} className="b-hueso b-hueso--tarjeta" />
          ))}
        </div>
      </div>
    )
  }
  if (error) {
    return (
      <div className="b-vacio" role="alert">
        <h2>No pudimos cargar {cosa}</h2>
        <p>Revisa tu conexión e intenta de nuevo.</p>
        <button type="button" className="b-boton" onClick={onReintentar}>
          Reintentar
        </button>
      </div>
    )
  }
  if (vacio) {
    return (
      <div className="b-vacio">
        <h2>Estamos preparando {cosa}</h2>
        <p>{consejo}</p>
      </div>
    )
  }
  return null
}
