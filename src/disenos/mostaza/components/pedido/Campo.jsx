// Campo de texto con su etiqueta y su error, unidos para los lectores de pantalla.
export function Campo({ nombre, etiqueta, error, ...entrada }) {
  return (
    <label className={`m-campo${error ? ' m-campo--error' : ''}`}>
      <span>{etiqueta}</span>
      <input name={nombre} aria-invalid={Boolean(error)} aria-describedby={error ? `error-${nombre}` : undefined} {...entrada} />
      {error && (
        <small id={`error-${nombre}`} role="alert">
          {error}
        </small>
      )}
    </label>
  )
}
