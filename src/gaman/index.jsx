import { negocios } from '../negocios/registro'
import estilos from './Gaman.module.css'

// Página principal de Gaman (/). Los enlaces son <a> normales y no de React Router: cada
// sección se carga como su propia página, con su HTML, sus estilos y su código.
export default function Gaman() {
  return (
    <main className={estilos.pantalla}>
      <div className={estilos.contenido}>
        <p className={estilos.marca}>Gaman</p>
        <h1 className={estilos.titulo}>Sitios web y paneles de administración para negocios locales</h1>
        <p className={estilos.texto}>
          Tus clientes ven la carta y piden desde el celular. Tú manejas productos, pedidos y horarios desde tu
          propio panel.
        </p>
        {negocios.length > 0 && (
          <>
            <h2 className={estilos.subtitulo}>Negocios en Gaman</h2>
            <ul className={estilos.lista}>
              {negocios.map(({ slug, nombre }) => (
                <li key={slug}>
                  <a href={`/${slug}`}>
                    {nombre} <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </main>
  )
}
