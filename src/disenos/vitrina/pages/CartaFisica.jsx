import { useMemo, useRef, useState } from 'react'
import { DetalleCarta } from '../components/carta-fisica/DetalleCarta'
import { FilaCarta } from '../components/carta-fisica/FilaCarta'
import { Indice } from '../components/carta-fisica/Indice'
import { EncabezadoHoja, Hoja } from '../components/comun/Hoja'
import { Icono } from '../components/comun/Icono'
import { Encabezado } from '../components/menu/Encabezado'
import { useAdiciones } from '../hooks/useAdiciones'
import { useCategorias } from '../hooks/useCategorias'
import { useHojas } from '../hooks/useHojas'
import { useProductos } from '../hooks/useProductos'
import { useSabores } from '../hooks/useSabores'
import { useSeccionActiva } from '../hooks/useSeccionActiva'
import { useUltimo } from '../hooks/useUltimo'
import { enPesos } from '../lib/precios'
import { filtrarProductosVisibles } from '../lib/productosVisibles'
import { armarSecciones } from '../lib/secciones'
import { normalizarTexto } from '../lib/texto'

const EN_LOCAL = { soloVisibleCartaFisica: true }

// Primero el destacado con foto de la sección, en grande; los demás quedan en su orden.
function ordenar(productos) {
  const principal = productos.find((producto) => producto.destacado && producto.imagen_url)
  return principal ? [principal, ...productos.filter((producto) => producto !== principal)] : productos
}

// Carta del local (QR en la mesa): solo para leer, sin pedido ni datos de domicilio. Se lee de
// corrido como una carta impresa; el botón de abajo dice en qué sección se está y abre el índice.
export function CartaFisica() {
  const { categorias, cargando: cargandoCategorias, error: errorCategorias, recargar: recargarCategorias } = useCategorias({ soloActivas: true, ...EN_LOCAL })
  const { productos, cargando: cargandoProductos, error: errorProductos, recargar: recargarProductos } = useProductos({ soloDisponibles: true, ...EN_LOCAL })
  const { adiciones } = useAdiciones({ soloDisponibles: true, ...EN_LOCAL })
  const { sabores } = useSabores({ soloDisponibles: true })
  const cargando = cargandoCategorias || cargandoProductos
  const error = errorCategorias || errorProductos

  const visibles = useMemo(() => filtrarProductosVisibles(productos, 'visible_carta_fisica'), [productos])
  const secciones = useMemo(() => armarSecciones(categorias, visibles, adiciones), [categorias, visibles, adiciones])

  const [busqueda, setBusqueda] = useState('')
  const texto = normalizarTexto(busqueda.trim())
  const encontrados = texto ? visibles.filter(({ nombre }) => normalizarTexto(nombre).includes(texto)) : null

  const [activa, irASeccion] = useSeccionActiva(useMemo(() => (texto ? [] : secciones.map(({ id }) => id)), [texto, secciones]))
  const nombreActiva = secciones.find(({ id }) => id === activa)?.nombre

  const { pila, abrir, cerrar } = useHojas()
  const hojaProducto = pila.find(({ tipo }) => tipo === 'producto')
  const ultimoProducto = useUltimo(hojaProducto)
  const abrirProducto = (producto) => abrir('producto', { producto })
  const buscadorRef = useRef(null)

  const irDesdeIndice = (id) => {
    cerrar()
    // El navegador termina de volver atrás antes de bajar a la sección.
    window.addEventListener('popstate', () => requestAnimationFrame(() => irASeccion(id)), { once: true })
  }

  return (
    <div className="v-app v-carta">
      <div className="v-ancho v-carta__columnas">
        <div className="v-carta__lateral">
          <Encabezado detalle="Carta del local" />
          <label className="v-buscador">
            <Icono nombre="buscar" />
            <input
              ref={buscadorRef}
              type="search"
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
              placeholder="Buscar en la carta"
              aria-label="Buscar en la carta"
            />
            {busqueda && (
              <button
                type="button"
                className="v-boton-icono"
                aria-label="Borrar la búsqueda"
                onClick={() => {
                  setBusqueda('')
                  buscadorRef.current.focus()
                }}
              >
                <Icono nombre="cerrar" />
              </button>
            )}
          </label>
          {!encontrados && <Indice secciones={secciones} activa={activa} onIr={irASeccion} />}
        </div>

        <main className="v-carta__contenido">
          {cargando && (
            <div role="status">
              <span className="v-oculto">Cargando la carta</span>
              <span className="v-hueso v-hueso--titulo" />
              {[0, 1, 2, 3].map((indice) => (
                <span key={indice} className="v-hueso v-hueso--fila" />
              ))}
            </div>
          )}
          {error && (
            <div className="v-vacio" role="alert">
              <h2>No pudimos cargar la carta</h2>
              <p>Revisa tu conexión e intenta de nuevo.</p>
              <button
                type="button"
                className="v-boton"
                onClick={() => {
                  recargarCategorias()
                  recargarProductos()
                }}
              >
                Reintentar
              </button>
            </div>
          )}
          {!cargando && !error && secciones.length === 0 && (
            <div className="v-vacio">
              <h2>Estamos preparando la carta</h2>
              <p>Mientras tanto, pregúntanos en el mostrador.</p>
            </div>
          )}

          {encontrados?.length === 0 && (
            <div className="v-vacio" role="status">
              <h2>No encontramos “{busqueda.trim()}”</h2>
              <p>Prueba con otra palabra.</p>
            </div>
          )}
          {encontrados?.length > 0 && (
            <section className="v-carta-seccion">
              <h2>Resultados</h2>
              <ul className="v-carta-lista">
                {encontrados.map((producto) => (
                  <FilaCarta key={producto.id} producto={producto} onAbrir={abrirProducto} />
                ))}
              </ul>
            </section>
          )}

          {!encontrados &&
            secciones.map((seccion) => (
              <section key={seccion.id} id={seccion.id} className="v-carta-seccion" aria-labelledby={`titulo-${seccion.id}`}>
                <h2 id={`titulo-${seccion.id}`}>{seccion.nombre}</h2>
                {seccion.adiciones ? (
                  <ul className="v-carta-precios v-carta-precios--adiciones">
                    {seccion.adiciones.map(({ id, nombre, precio }) => (
                      <li key={id}>
                        <span>{nombre}</span>
                        <span className="v-carta-precios__guia" aria-hidden="true" />
                        <span>{precio > 0 ? `+ ${enPesos(precio)}` : 'Sin costo'}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="v-carta-lista">
                    {ordenar(seccion.productos).map((producto, indice) => (
                      <FilaCarta
                        key={producto.id}
                        producto={producto}
                        destacada={indice === 0 && Boolean(producto.destacado && producto.imagen_url)}
                        onAbrir={abrirProducto}
                      />
                    ))}
                  </ul>
                )}
              </section>
            ))}
        </main>
      </div>

      {!encontrados && secciones.length > 1 && (
        <button type="button" className="v-boton-indice" onClick={() => abrir('indice')}>
          <Icono nombre="indice" />
          <span className="v-oculto">Índice. Estás en </span>
          {nombreActiva ?? 'Índice'}
        </button>
      )}
      <Hoja abierta={pila.some(({ tipo }) => tipo === 'indice')} titulo="Índice de la carta" encabezado={<EncabezadoHoja titulo="La carta" />} onCerrar={cerrar}>
        <Indice secciones={secciones} activa={activa} onIr={irDesdeIndice} />
      </Hoja>

      {ultimoProducto && (
        <DetalleCarta
          key={ultimoProducto.id}
          abierta={Boolean(hojaProducto)}
          producto={ultimoProducto.datos.producto}
          adiciones={adiciones}
          sabores={sabores}
          onCerrar={cerrar}
        />
      )}
    </div>
  )
}
