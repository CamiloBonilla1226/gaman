import { useRef, useState } from 'react'
import { GrupoOpciones, OpcionRepetible, OpcionUnica } from './GrupoOpciones'
import { Mejora } from './Mejora'
import { SelectorSabores } from './SelectorSabores'
import { SelectorTamano } from './SelectorTamano'
import { Carga } from '../comun/Carga'
import { Contador } from '../comun/Contador'
import { Hoja } from '../comun/Hoja'
import { Icono } from '../comun/Icono'
import { Precio } from '../comun/Precio'
import { Retrato, tieneRetrato } from '../comun/Retrato'
import { useOpcionesProducto } from '../../hooks/useOpcionesProducto'
import { crearNota, NOTA_MAX, separarNota } from '../../lib/nota'
import { enPesos } from '../../lib/precios'
import { mejoraDe } from '../../lib/ventas'

// Detalle de un producto para agregarlo o, con `itemInicial`, modificar su línea del pedido. Las
// reglas de lo que se puede elegir están en useOpcionesProducto. Si falta algo obligatorio, el
// botón lo dice y al tocarlo lleva hasta ese grupo en vez de quedar apagado.
export function DetalleProducto({ abierta, producto, adiciones, sabores, itemInicial, onConfirmar, onCerrar }) {
  const opciones = useOpcionesProducto({ producto, adiciones, sabores, itemInicial })
  const { variante, saboresPedidos, saboresElegidos, maximoAdiciones, adicionesElegidas, pendiente } = opciones
  const [nota, setNota] = useState(() => separarNota(itemInicial?.opcionesElegidas).nota)
  const contenidoRef = useRef(null)
  const faltanSabores = saboresElegidos.length < saboresPedidos
  const porTamanos = Boolean(producto.plantilla) && opciones.variantes.length > 1 && opciones.variantes.length <= 4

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
          <button type="button" className={`p-boton${pendiente ? ' p-boton--pendiente' : ''}`} onClick={confirmar}>
            {pendiente ? (
              <>
                {pendiente.texto} <Icono nombre="subir" />
              </>
            ) : (
              <>
                {itemInicial ? 'Guardar' : 'Agregar'} <span>{enPesos(opciones.subtotal)}</span>
              </>
            )}
          </button>
        </>
      }
    >
      <div className="p-detalle" ref={contenidoRef}>
        {tieneRetrato(producto) && (
          <div className={`p-detalle__retrato${producto.imagen_url ? ' p-detalle__retrato--foto' : ''}`}>
            <Retrato producto={producto} prioridad />
          </div>
        )}
        <div className="p-detalle__contenido">
          <div className="p-detalle__intro">
            <h2>{producto.nombre}</h2>
            {producto.descripcion && <p>{producto.descripcion}</p>}
            <div className="p-detalle__precio">
              {variante ? <span className="p-precio">{enPesos(variante.precio)}</span> : <Precio producto={producto} />}
              <Carga nivel={producto.nivel} />
            </div>
          </div>

          {opciones.variantes.length > 0 && (
            <GrupoOpciones id="grupo-variantes" titulo={porTamanos ? 'Tamaño' : 'Elige una opción'} nota={variante ? null : 'Obligatorio'}>
              {porTamanos ? (
                <SelectorTamano variantes={opciones.variantes} elegida={variante} onElegir={opciones.elegirVariante} />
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
              {sabores.length === 0 && <p className="p-suave">Hoy no hay sabores disponibles.</p>}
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

          <label className="p-campo">
            <span>
              ¿Algo que debamos saber? <small className="p-suave">Opcional</small>
            </span>
            <input type="text" value={nota} maxLength={NOTA_MAX} onChange={(evento) => setNota(evento.target.value)} placeholder="Con poco hielo, sin sal…" enterKeyHint="done" />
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
