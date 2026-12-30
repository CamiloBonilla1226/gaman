import { useRef } from 'react'
import { Contador } from '../comun/Contador'
import { Foto } from '../comun/Foto'
import { Hoja } from '../comun/Hoja'
import { Precio } from '../comun/Precio'
import { GrupoOpciones, OpcionRepetible, OpcionUnica } from './GrupoOpciones'
import { useOpcionesProducto } from '../../hooks/useOpcionesProducto'
import { enPesos } from '../../lib/precios'

// Detalle de un producto para agregarlo o, con `itemInicial`, modificar su línea del pedido. Las
// reglas de lo que se puede elegir están en useOpcionesProducto. Si falta algo obligatorio, el
// botón lo dice y al tocarlo lleva hasta ese grupo en vez de quedar apagado.
export function DetalleProducto({ abierta, producto, adiciones, sabores, itemInicial, onConfirmar, onCerrar }) {
  const opciones = useOpcionesProducto({ producto, adiciones, sabores, itemInicial })
  const { variante, saboresPedidos, saboresElegidos, maximoAdiciones, adicionesElegidas, pendiente } = opciones
  const contenidoRef = useRef(null)
  const faltanSabores = saboresElegidos.length < saboresPedidos

  const confirmar = () => {
    if (pendiente) {
      const grupo = contenidoRef.current.querySelector(`#grupo-${pendiente.grupo}`)
      grupo.scrollIntoView({ behavior: 'smooth', block: 'center' })
      grupo.querySelector('input, button:not(:disabled)')?.focus({ preventScroll: true })
      return
    }
    onConfirmar({ cantidad: opciones.cantidad, adiciones: adicionesElegidas, variante, sabores: saboresElegidos })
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
          <button type="button" className={`v-boton${pendiente ? ' v-boton--pendiente' : ''}`} onClick={confirmar}>
            {pendiente ? (
              pendiente.texto
            ) : (
              <>
                {itemInicial ? 'Guardar' : 'Agregar'} <span>{enPesos(opciones.subtotal)}</span>
              </>
            )}
          </button>
        </>
      }
    >
      <div className="v-detalle" ref={contenidoRef}>
        {producto.imagen_url && <Foto src={producto.imagen_url} nombre={producto.nombre} prioridad className="v-detalle__foto" />}
        <div className="v-detalle__contenido">
          <div className="v-detalle__intro">
            <h2>{producto.nombre}</h2>
            {producto.descripcion && <p>{producto.descripcion}</p>}
            {variante ? <span className="v-precio">{enPesos(variante.precio)}</span> : <Precio producto={producto} />}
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
            </GrupoOpciones>
          )}

          {saboresPedidos > 0 && (
            <GrupoOpciones
              id="grupo-sabores"
              titulo={saboresPedidos === 1 ? 'Elige un sabor' : `Elige ${saboresPedidos} sabores`}
              nota={!faltanSabores ? 'Listo' : saboresPedidos === 1 ? 'Obligatorio' : `${saboresElegidos.length} de ${saboresPedidos}, puedes repetir`}
              completo={!faltanSabores}
            >
              {sabores.length === 0 && <p className="v-suave">Hoy no hay sabores disponibles.</p>}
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
              titulo="Adiciones"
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
        </div>
      </div>
    </Hoja>
  )
}
