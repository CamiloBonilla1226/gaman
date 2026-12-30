import { enPesos } from '../../lib/precios'
import { BotonAgregar, TarjetaProducto } from './TarjetaProducto'

// Una sección del menú. Si ningún producto tiene foto se muestra como lista: una cuadrícula de
// recuadros vacíos ocuparía mucho para decir poco.
export function SeccionMenu({ seccion, cantidadDe, prioridad = false, onAbrir, onAgregar, onAgregarAdicion }) {
  const conFotos = seccion.productos.some((producto) => producto.imagen_url)

  return (
    <section id={seccion.id} className="v-seccion" aria-labelledby={`titulo-${seccion.id}`}>
      <h2 id={`titulo-${seccion.id}`}>{seccion.nombre}</h2>
      {seccion.adiciones ? (
        <div className="v-filas">
          {seccion.adiciones.map((adicion) => (
            <article key={adicion.id} className="v-producto v-producto--fila">
              <div className="v-producto__textos">
                <h3>{adicion.nombre}</h3>
                <span className="v-precio">{adicion.precio > 0 ? enPesos(adicion.precio) : 'Sin costo'}</span>
              </div>
              <BotonAgregar nombre={adicion.nombre} cantidad={cantidadDe(adicion.id)} onClick={() => onAgregarAdicion(adicion)} />
            </article>
          ))}
        </div>
      ) : (
        <div className={conFotos ? 'v-cuadricula' : 'v-filas'}>
          {seccion.productos.map((producto, indice) => (
            <TarjetaProducto
              key={producto.id}
              producto={producto}
              forma={conFotos ? 'tarjeta' : 'fila'}
              enPedido={cantidadDe(producto.id)}
              prioridad={prioridad && indice < 2}
              onAbrir={onAbrir}
              onAgregar={onAgregar}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export function SeccionCargando() {
  return (
    <div className="v-seccion" role="status">
      <span className="v-oculto">Cargando el menú</span>
      <span className="v-hueso v-hueso--titulo" />
      <div className="v-cuadricula">
        {[0, 1, 2, 3].map((indice) => (
          <span key={indice} className="v-hueso v-hueso--tarjeta" />
        ))}
      </div>
    </div>
  )
}
