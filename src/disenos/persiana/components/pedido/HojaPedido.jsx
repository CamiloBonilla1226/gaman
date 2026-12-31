import { useMemo, useState } from 'react'
import { DatosEntrega } from './DatosEntrega'
import { Pedido } from './Pedido'
import { EncabezadoHoja, Hoja } from '../comun/Hoja'
import { Icono } from '../comun/Icono'
import { negocioConfig } from '../../config/negocio.config'
import { useAhora } from '../../hooks/useAhora'
import { usePedidos } from '../../hooks/usePedidos'
import { lineaEfectivo } from '../../lib/efectivo'
import { detalleEstado } from '../../lib/horario'
import { lineasPagoWhatsapp, mediosDisponibles } from '../../lib/mediosPago'
import { borrar, DATOS_ENTREGA, guardar, leer } from '../../lib/pedidoGuardado'
import { enPesos } from '../../lib/precios'
import { cuantos } from '../../lib/secciones'
import { construirLinkWhatsApp, construirMensajePedido } from '../../lib/whatsapp'

const DATOS_VACIOS = { nombre: '', telefono: '', direccion: '', pago: 'efectivo', medio: null, billete: null, recordar: false }

// Los de la última vez, si el cliente pidió recordarlos en este celular.
function datosIniciales() {
  const guardados = leer(DATOS_ENTREGA)
  return guardados ? { ...DATOS_VACIOS, ...guardados, recordar: true } : DATOS_VACIOS
}

// Forma en que se guarda cada línea en pedidos.productos_detalle: es la que leen el panel y el
// mensaje de WhatsApp. Una adición pedida sola va sin producto y con su adicion_id.
const paraGuardar = (item) => ({
  producto_id: item.productoId,
  ...(item.adicionId && { adicion_id: item.adicionId, tipo: 'adicion' }),
  nombre: item.nombre,
  variante_elegida: item.varianteNombre,
  ...(item.saboresElegidos?.length > 0 && { sabores_elegidos: item.saboresElegidos.map((sabor) => sabor.nombre) }),
  cantidad: item.cantidad,
  precio_base: item.precioBase,
  opciones_elegidas: item.opcionesElegidas.map(({ nombre, precio_extra }) => ({ nombre, precio_extra: precio_extra ?? 0 })),
  subtotal: item.subtotal,
})

// El pedido completo en una sola hoja: revisar → datos de entrega → enviado. `paso` llega de
// afuera porque cada uno es una entrada del historial ("atrás" vuelve de los datos al pedido).
export function HojaPedido({ abierta, paso, carrito, ofertas, datosPago, horario, sugerencias, buscarProducto, puedeEditar, onEditar, onAbrir, onAgregar, onContinuar, onEnviado, onVolver, onCerrar }) {
  // Sin esto cada pantalla que muestra el menú pediría la lista de pedidos.
  const { crearPedido } = usePedidos({ cargar: false })
  const [datos, setDatos] = useState(datosIniciales)
  const [enviando, setEnviando] = useState(false)
  const [errorEnvio, setErrorEnvio] = useState(null)
  // Enlace de WhatsApp del pedido recién enviado.
  const [enviado, setEnviado] = useState(null)
  const medios = useMemo(() => mediosDisponibles(datosPago), [datosPago])
  const { items, total, cantidadTotal } = carrito
  const estado = detalleEstado(horario, useAhora())
  const aviso = estado?.estado === 'cerrado' ? `Ahora estamos cerrados. ${estado.texto}; puedes dejar tu pedido escrito desde ya.` : null

  // Al volver a abrir el pedido después de enviar uno, se empieza de nuevo.
  const [estabaAbierta, setEstabaAbierta] = useState(abierta)
  if (abierta !== estabaAbierta) {
    setEstabaAbierta(abierta)
    if (abierta) {
      setEnviado(null)
      setErrorEnvio(null)
    }
  }

  const enviar = async (medio) => {
    if (enviando) return
    setEnviando(true)
    setErrorEnvio(null)
    const { exito, error } = await crearPedido({
      cliente_nombre: datos.nombre.trim(),
      cliente_telefono: datos.telefono.replace(/\D/g, ''),
      direccion: datos.direccion.trim(),
      productos_detalle: items.map(paraGuardar),
      total,
      metodo_pago: medio ? 'transferencia' : 'efectivo',
    })
    setEnviando(false)
    if (!exito) {
      console.error(error)
      setErrorEnvio('No pudimos enviar el pedido. Revisa tu conexión e intenta de nuevo.')
      return
    }
    if (datos.recordar) guardar(DATOS_ENTREGA, { nombre: datos.nombre.trim(), telefono: datos.telefono, direccion: datos.direccion.trim() })
    else borrar(DATOS_ENTREGA)
    // Un billete elegido antes de sumar algo más puede haberse quedado corto.
    const pago = [...lineasPagoWhatsapp(medio), !medio && datos.billete >= total && lineaEfectivo(datos.billete, total)].filter(Boolean)
    const mensaje = construirMensajePedido({ items, total, cliente: datos, ofertas, pago })
    const enlace = construirLinkWhatsApp(negocioConfig.whatsappContacto, mensaje)
    // Algunos celulares bloquean la ventana: por eso queda el botón en la pantalla siguiente.
    window.open(enlace, '_blank', 'noreferrer')
    setEnviado(enlace)
    setDatos((actual) => ({ ...actual, billete: null }))
    onEnviado(items)
    carrito.vaciarCarrito()
  }

  if (enviado) {
    return (
      <Hoja abierta={abierta} lado="derecha" titulo="Pedido registrado" onCerrar={onCerrar}>
        <div className="p-vacio p-enviado">
          <span className="p-enviado__marca">
            <Icono nombre="listo" tamano={32} />
          </span>
          <h2>Falta un paso: envíalo por WhatsApp</h2>
          <p>Ya registramos tu pedido. Si WhatsApp no se abrió, toca el botón.</p>
          <a className="p-boton" href={enviado} target="_blank" rel="noreferrer">
            <Icono nombre="whatsapp" /> Abrir WhatsApp
          </a>
          <button type="button" className="p-boton p-boton--suave" onClick={onCerrar}>
            Volver al menú
          </button>
        </div>
      </Hoja>
    )
  }

  const enDatos = paso === 'datos' && items.length > 0
  return (
    <Hoja
      abierta={abierta}
      lado="derecha"
      titulo={enDatos ? 'Datos de entrega' : 'Tu pedido'}
      onCerrar={onCerrar}
      encabezado={
        enDatos ? (
          <EncabezadoHoja titulo="¿A dónde lo llevamos?" onVolver={onVolver} />
        ) : (
          <EncabezadoHoja titulo="Tu pedido" detalle={items.length > 0 ? cuantos(cantidadTotal) : null} />
        )
      }
      pie={
        items.length > 0 &&
        (enDatos ? (
          // Con `key` distinta es otro botón: si React reutilizara el de "Continuar", ese mismo
          // toque enviaría el formulario vacío.
          <button key="enviar" type="submit" form="datos-entrega" className="p-boton" disabled={enviando}>
            {enviando ? 'Enviando…' : 'Enviar por WhatsApp'} <span>{enPesos(total)}</span>
          </button>
        ) : (
          <button key="continuar" type="button" className="p-boton" onClick={onContinuar}>
            Continuar <span>{enPesos(total)}</span>
          </button>
        ))
      }
    >
      {enDatos ? (
        <DatosEntrega
          id="datos-entrega"
          datos={datos}
          onCambiar={(cambios) => setDatos((actual) => ({ ...actual, ...cambios }))}
          medios={medios}
          total={total}
          aviso={aviso}
          errorEnvio={errorEnvio}
          onEnviar={enviar}
        />
      ) : (
        <Pedido
          items={items}
          total={total}
          ofertas={ofertas}
          sugerencias={sugerencias}
          buscarProducto={buscarProducto}
          puedeEditar={puedeEditar}
          onEditar={onEditar}
          onCambiarCantidad={carrito.cambiarCantidad}
          onAbrir={onAbrir}
          onAgregar={onAgregar}
          onVerMenu={onCerrar}
        />
      )}
    </Hoja>
  )
}
