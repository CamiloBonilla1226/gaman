import { useMemo, useRef, useState } from 'react'
import { Acompanantes } from './Acompanantes'
import { GrupoOpciones, OpcionRepetible, OpcionUnica } from './GrupoOpciones'
import { Mejora } from './Mejora'
import { SelectorSabores } from './SelectorSabores'
import { SelectorTamano } from './SelectorTamano'
import { Contador } from '../comun/Contador'
import { Hoja } from '../comun/Hoja'
import { Icono } from '../comun/Icono'
import { Precio } from '../comun/Precio'
import { Retrato, tieneRetrato } from '../comun/Retrato'
import { useOpcionesProducto } from '../../hooks/useOpcionesProducto'
import { compartirProducto } from '../../lib/compartir'
import { crearNota, NOTA_MAX, separarNota } from '../../lib/nota'
import { enPesos, precioTarjeta } from '../../lib/precios'
import { colorPrincipal, vasoConSabores } from '../../lib/vasos'
import { mejoraDe } from '../../lib/ventas'

const COLOR_HIELO = '#a9d3e6'

function BotonCompartir({ producto }) {
  const [copiado, setCopiado] = useState(false)
  const botonRef = useRef(null)
  const compartir = async () => setCopiado(await compartirProducto(producto, botonRef.current.parentElement))
  return (
    <button ref={botonRef} type="button" className="e-compartir" onClick={compartir}>
      <Icono nombre={copiado ? 'listo' : 'compartir'} tamano={18} /> <span aria-live="polite">{copiado ? 'Enlace copiado' : 'Compartir'}</span>
    </button>
  )
}

// Detalle de un producto para agregarlo o, con `itemInicial`, modificar su línea del pedido. Las
// reglas de lo que se puede elegir están en useOpcionesProducto. Si falta algo obligatorio, el
// botón lo dice y al tocarlo lleva hasta ese grupo en vez de quedar apagado. `sugeridos`: con qué
// acompañarlo (solo al agregar). `saborInicial`: el que tocó en la paleta del inicio.
// El vaso de arriba se pinta con lo que se va eligiendo y crece con el tamaño.
export function DetalleProducto({ abierta, producto, adiciones, sabores, sugeridos, itemInicial, saborInicial, onConfirmar, onCerrar }) {
  const opciones = useOpcionesProducto({ producto, adiciones, sabores, itemInicial, saborInicial })
  const { variante, saboresPedidos, saboresElegidos, maximoAdiciones, adicionesElegidas, pendiente } = opciones
  const [nota, setNota] = useState(() => separarNota(itemInicial?.opcionesElegidas).nota)
  const [acompanantes, setAcompanantes] = useState(() => new Set())
  // Se congelan al abrir: al agregar uno, la lista no debe cambiar bajo el dedo.
  const [ofrecidos] = useState(itemInicial ? [] : sugeridos)
  const elegidos = useMemo(() => ofrecidos.filter(({ id }) => acompanantes.has(id)), [ofrecidos, acompanantes])
  const contenidoRef = useRef(null)
  const faltanSabores = saboresElegidos.length < saboresPedidos
  const total = opciones.subtotal + elegidos.reduce((suma, otro) => suma + precioTarjeta(otro).actual, 0)

  const vaso = useMemo(() => {
    if (!producto.vaso) return null
    const base = producto.vaso.porElegir ? vasoConSabores(producto.vaso, saboresElegidos, Math.max(1, saboresPedidos, saboresElegidos.length)) : producto.vaso
    return { ...base, adiciones: adicionesElegidas.map(({ nombre }) => nombre) }
  }, [producto.vaso, saboresElegidos, saboresPedidos, adicionesElegidas])
  const tamano = opciones.variantes.indexOf(variante)
  const escala = tamano === -1 ? 1 : 1 - (opciones.variantes.length - 1 - tamano) * 0.1
  const porTamanos = Boolean(producto.vaso) && opciones.variantes.length > 1 && opciones.variantes.length <= 4

  const cambiarAcompanante = (id) =>
    setAcompanantes((actuales) => {
      const nuevos = new Set(actuales)
      if (!nuevos.delete(id)) nuevos.add(id)
      return nuevos
    })

  const confirmar = () => {
    if (pendiente) {
      const grupo = contenidoRef.current.querySelector(`#grupo-${pendiente.grupo}`)
      grupo.scrollIntoView({ behavior: 'smooth', block: 'center' })
      grupo.querySelector('input, button:not(:disabled)')?.focus({ preventScroll: true })
      return
    }
    onConfirmar({
      cantidad: opciones.cantidad,
      opciones: [...adicionesElegidas, crearNota(nota)].filter(Boolean),
      variante,
      sabores: saboresElegidos,
      acompanantes: elegidos,
    })
  }

  return (
    <Hoja
      abierta={abierta}
      titulo={producto.nombre}
      color={colorPrincipal(vaso) ?? COLOR_HIELO}
      onCerrar={onCerrar}
      pie={
        <>
          <Contador
            valor={opciones.cantidad}
            nombre={producto.nombre}
            minimo={1}
            onCambiar={(delta) => opciones.setCantidad((actual) => Math.max(1, actual + delta))}
          />
          <button type="button" className={`e-boton${pendiente ? ' e-boton--pendiente' : ''}`} onClick={confirmar}>
            {pendiente ? (
              <>
                {pendiente.texto} <Icono nombre="subir" />
              </>
            ) : (
              <>
                {itemInicial ? 'Guardar' : 'Agregar'} <span>{enPesos(total)}</span>
              </>
            )}
          </button>
        </>
      }
    >
      <div className="e-detalle" ref={contenidoRef}>
        {tieneRetrato(producto) && (
          <div className={`e-detalle__retrato${producto.imagen_url ? ' e-detalle__retrato--foto' : ''}`} style={{ '--escala': escala }}>
            <Retrato producto={producto} vaso={vaso} prioridad />
          </div>
        )}
        <div className="e-detalle__contenido">
          <div className="e-detalle__intro">
            <h2>{producto.nombre}</h2>
            {producto.descripcion && <p>{producto.descripcion}</p>}
            <div className="e-detalle__precio">
              {variante ? <span className="e-precio">{enPesos(variante.precio)}</span> : <Precio producto={producto} />}
              <BotonCompartir producto={producto} />
            </div>
          </div>

          {opciones.variantes.length > 0 && (
            <GrupoOpciones id="grupo-variantes" titulo={porTamanos ? 'Tamaño' : 'Elige una opción'} nota={variante ? null : 'Obligatorio'}>
              {porTamanos ? (
                <SelectorTamano variantes={opciones.variantes} elegida={variante} vaso={vaso} onElegir={opciones.elegirVariante} />
              ) : (
                opciones.variantes.map((opcion) => (
                  <OpcionUnica
                    key={opcion.id}
                    grupo="variante"
                    nombre={opcion.nombre}
                    detalle={opcion.descripcion}
                    precio={enPesos(opcion.precio)}
                    elegida={variante?.id === opcion.id}
                    onElegir={() => opciones.elegirVariante(opcion)}
                  />
                ))
              )}
              <MejoraDisponible opciones={opciones} />
            </GrupoOpciones>
          )}

          {saboresPedidos > 0 && (
            <GrupoOpciones
              id="grupo-sabores"
              titulo={saboresPedidos === 1 ? 'Elige un sabor' : `Elige ${saboresPedidos} sabores`}
              nota={!faltanSabores ? null : saboresPedidos === 1 ? 'Obligatorio' : `${saboresElegidos.length} de ${saboresPedidos}, puedes repetir`}
            >
              {sabores.length === 0 && <p className="e-suave">Hoy no hay sabores disponibles.</p>}
              <SelectorSabores
                sabores={sabores}
                conteo={opciones.conteoSabores}
                unico={saboresPedidos === 1}
                lleno={!faltanSabores}
                onCambiar={opciones.cambiarSabor}
              />
            </GrupoOpciones>
          )}

          {opciones.mostrarAdiciones && (
            <GrupoOpciones
              id="grupo-adiciones"
              titulo="Ponle más"
              nota={maximoAdiciones === null ? 'Opcional' : `${adicionesElegidas.length} de ${maximoAdiciones}, opcional`}
            >
              {adiciones.map((adicion) => (
                <OpcionRepetible
                  key={adicion.id}
                  nombre={adicion.nombre}
                  detalle={adicion.precio > 0 ? `+ ${enPesos(adicion.precio)}` : 'Sin costo'}
                  veces={opciones.conteoAdiciones[adicion.id] ?? 0}
                  lleno={maximoAdiciones !== null && adicionesElegidas.length >= maximoAdiciones}
                  onCambiar={(delta) => opciones.cambiarAdicion(adicion.id, delta)}
                />
              ))}
            </GrupoOpciones>
          )}

          <Acompanantes productos={ofrecidos} elegidos={acompanantes} onCambiar={cambiarAcompanante} />

          <label className="e-campo">
            <span>
              ¿Algo que debamos saber? <small className="e-suave">Opcional</small>
            </span>
            <input type="text" value={nota} maxLength={NOTA_MAX} onChange={(evento) => setNota(evento.target.value)} placeholder="Con poco hielo, sin pitillo…" enterKeyHint="done" />
          </label>
        </div>
      </div>
    </Hoja>
  )
}

function MejoraDisponible({ opciones }) {
  const mejora = mejoraDe(opciones.variantes, opciones.variante)
  return <Mejora mejora={mejora} onAceptar={() => opciones.elegirVariante(mejora.variante)} />
}
