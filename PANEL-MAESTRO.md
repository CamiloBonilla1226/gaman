# Panel maestro

Es el panel privado de Gaman, en `/maestro`. Todo su código está en `src/maestro/`.

## Qué hace

- **Inicio:** lo cobrado en el mes, lo que falta y los pendientes de cada negocio.
- **Negocios:** lista con filtros y exportación a CSV.
- **Cobros:** pagos vencidos y próximos, con recordatorio por WhatsApp.
- **Enlaces de cada negocio:** menú digital, carta del local y admin. Salen solos de `src/negocios/registro.js`.
- **Plantillas:** los diseños para ofrecer, con vista previa, filtro por tipo de negocio, enlaces a su muestra y envío por WhatsApp.
- **Ficha de cada negocio:** activar o desactivar, registrar pagos, crear dueños, restablecer contraseñas y editar plan, enlace y notas.

No crea ni borra negocios. Para crear uno, sigue [NUEVO-NEGOCIO.md](NUEVO-NEGOCIO.md).

## Plantillas

La lista sale de `src/disenos/registro.js`: un diseño nuevo aparece solo. Para completarlo:

1. Agrega su tipo, resumen y nota de fotos en `src/maestro/lib/plantillas.js`.
2. Guarda dos capturas de celular en `src/maestro/plantillas/`, `<carpeta>-menu.webp` y `<carpeta>-carta.webp`, de 480 × 960.

Las capturas son imágenes fijas: si cambia la portada de un diseño, hay que tomarlas otra vez. La plantilla no se le asigna a un negocio desde aquí; eso se hace al crearlo (ver [NUEVO-NEGOCIO.md](NUEVO-NEGOCIO.md)).

## Activar y desactivar

El botón cambia `negocios.activo` en Supabase.

| | Activo | Desactivado |
|---|---|---|
| `/<slug>` | Sitio normal | "No está disponible por ahora" |
| `/<slug>/admin` | Panel normal | "El servicio está suspendido", con aviso de pago pendiente |

- Los clientes finales nunca ven que el motivo es un pago.
- No se borra ningún dato. Al activarlo, todo vuelve igual.
- Registrar un pago puede reactivar el negocio.

**Cómo se entera el sitio:** al abrir la página, `src/core/useNegocioActivo.js` pregunta a Supabase, sin sesión, por el `negocioId` de `registro.js`. La base solo entrega negocios activos, así que "sin resultado" significa desactivado. Una página abierta vuelve a preguntar cuando se regresa a la pestaña y ya pasó un minuto.

**Si la consulta falla o tarda más de 2,5 segundos,** el sitio se muestra. Un problema de red no debe apagar a un negocio que está al día.

Cambiar el slug en la ficha no cambia la ruta. La ruta sale de `registro.js` y del nombre de la carpeta.

## Acceso

Se entra con correo y contraseña. La cuenta debe tener `rol: "superadmin"` en `app_metadata`.

Primera vez, en Supabase:

1. Corre `supabase/sql/01-migracion-panel-maestro.sql`.
2. Crea tu cuenta en **Authentication → Users**, con "Auto Confirm User".
3. Corre `02-crear-superadmin.sql` con tu correo.
4. Corre `03-quitar-creacion-negocios.sql`.

## Funciones de servidor

Crear dueños y restablecer contraseñas necesita la clave `SUPABASE_SERVICE_ROLE_KEY`. Esa clave solo la usan `api/crear-dueno.js` y `api/restablecer-contrasena.js`, que revisan la sesión y el rol antes de actuar. Están en la raíz porque Vercel lo exige.

En local funcionan con `npm run dev`.
