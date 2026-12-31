import { useMemo, useRef, useState } from 'react'
import { Acompanantes } from './Acompanantes'
import { GrupoOpciones, OpcionRepetible, OpcionUnica } from './GrupoOpciones'
import { Mejora } from './Mejora'
import { Contador } from '../comun/Contador'
import { Foto } from '../comun/Foto'
import { Hoja } from '../comun/Hoja'
import { Icono } from '../comun/Icono'
import { Precio } from '../comun/Precio'
import { useOpcionesProducto } from '../../hooks/useOpcionesProducto'
import { compartirProducto } from '../../lib/compartir'
import { crearNota, NOTA_MAX, separarNota } from '../../lib/nota'
import { enPesos, precioTarjeta } from '../../lib/precios'
import { mejoraDe } from '../../lib/ventas'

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
// acompañarlo (solo al agregar).
export function DetalleProducto({ abierta, producto, adiciones, sabores, sugeridos, itemInicial, onConfirmar, onCerrar }) {
  const opciones = useOpcionesProducto({ producto, adiciones, sabores, itemInicial })
  const { variante, saboresPedidos, saboresElegidos, maximoAdiciones, adicionesElegidas, pendiente } = opciones
  const [nota, setNota] = useState(() => separarNota(itemInicial?.opcionesElegidas).nota)
  const [acompanantes, setAcompanantes] = useState(() => new Set())
  // Se congelan al abrir: al agregar uno, la lista no debe cambiar bajo el dedo.
  const [ofrecidos] = useState(itemInicial ? [] : sugeridos)
  const elegidos = useMemo(() => ofrecidos.filter(({ id }) => acompanantes.has(id)), [ofrecidos, acompanantes])
  const contenidoRef = useRef(null)
  const faltanSabores = saboresElegidos.length < saboresPedidos
  const total = opciones.subtotal + elegidos.reduce((suma, otro) => suma + precioTarjeta(otro).actual, 0)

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
        {producto.imagen_url && <Foto src={producto.imagen_url} nombre={producto.nombre} prioridad className="e-detalle__foto" />}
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
            <GrupoOpciones id="grupo-variantes" titulo="Elige una opción" nota={variante ? 'Listo' : 'Obligatorio'} completo={Boolean(variante)}>
              {opciones.variantes.map((opcion) => (
                <OpcionUnica
                  key={opcion.id}
                  grupo="variante"
                  nombre={opcion.nombre}
                  detalle={opcion.descripcion}
                  precio={enPesos(opcion.precio)}
                  elegida={variante?.id === opcion.id}
                  onElegir={() => opciones.elegirVariante(opcion)}
                />
              ))}
              <MejoraDisponible opciones={opciones} />
            </GrupoOpciones>
          )}

          {saboresPedidos > 0 && (
            <GrupoOpciones
              id="grupo-sabores"
              titulo={saboresPedidos === 1 ? 'Elige un sabor' : `Elige ${saboresPedidos} sabores`}
              nota={!faltanSabores ? 'Listo' : saboresPedidos === 1 ? 'Obligatorio' : `${saboresElegidos.length} de ${saboresPedidos}, puedes repetir`}
              completo={!faltanSabores}
            >
              {sabores.length === 0 && <p className="e-suave">Hoy no hay sabores disponibles.</p>}
              {sabores.map((sabor) =>
                saboresPedidos === 1 ? (
                  <OpcionUnica
                    key={sabor.id}
                    grupo="sabor"
                    nombre={sabor.nombre}
                    detalle={sabor.descripcion}
                    elegida={saboresElegidos[0]?.id === sabor.id}
                    onElegir={() => opciones.cambiarSabor(sabor.id, 1)}
                  />
                ) : (
                  <OpcionRepetible
                    key={sabor.id}
                    nombre={sabor.nombre}
                    detalle={sabor.descripcion}
                    veces={opciones.conteoSabores[sabor.id] ?? 0}
                    lleno={!faltanSabores}
                    onCambiar={(delta) => opciones.cambiarSabor(sabor.id, delta)}
                  />
                )
              )}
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
            <input type="text" value={nota} maxLength={NOTA_MAX} onChange={(evento) => setNota(evento.target.value)} placeholder="Sin cebolla, salsas aparte…" enterKeyHint="done" />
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
