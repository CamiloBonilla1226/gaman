# Base de datos

Todos los negocios y el panel maestro usan **un solo proyecto de Supabase**. Unir los proyectos en Gaman no cambió tablas ni datos. Después se corrigieron cinco políticas con los scripts 04 y 05.

> Las reglas de este documento salen del historial del proyecto (`docs/historial-base-de-datos.txt`). Para confirmar lo que hay hoy en Supabase, corre `supabase/sql/verificar-rls.sql`, que es solo de lectura.

## Tablas

| Tabla | Qué guarda |
|---|---|
| `negocios` | Un registro por negocio: nombre, slug, WhatsApp, `activo`, próximo pago |
| `negocio_config` | Lo que edita el dueño: frase, dirección, horario, redes, datos de pago |
| `usuarios_admin` | Dueños y empleados, con sus permisos `puede_*` |
| `categorias`, `productos`, `variantes_producto`, `productos_categorias` | Catálogo |
| `adiciones`, `sabores`, `ofertas` | Extras, sabores y promociones |
| `pedidos` | Pedidos de los clientes |
| `suscripciones_push` | Dispositivos con notificaciones activas |
| `plataforma_suscripciones`, `plataforma_pagos` | Plan y mensualidades. Solo las ve Gaman |

**Imágenes:** el bucket `productos-imagenes` es público y tiene una carpeta por `negocio_id`. El bucket `comprobantes-pago` es privado y conserva comprobantes antiguos.

## Cómo funciona el `negocio_id`

- Es `negocios.id`. Todas las tablas de los negocios tienen esa columna.
- En el código se escribe una sola vez: en `src/negocios/registro.js`.
- Cada cuenta lo lleva en `app_metadata`, junto con su rol. Solo el servidor puede escribirlo.

El login usa el celular. Supabase exige un correo, así que se arma uno interno: `numero.negocio_id@interno.local`. Por eso una misma persona puede tener cuenta en dos negocios con el mismo número.

El formato vive en `src/core/auth/telefono.js`. **Si cambia, también hay que cambiarlo** en la Edge Function `crear-usuario-admin` y en las funciones `sa_*`.

## Row Level Security

La seguridad real está en la base, no en React. Cada política compara el `negocio_id` de la fila con el de la sesión.

| Tabla | Sin sesión | Con sesión del negocio |
|---|---|---|
| `negocios` | Lee solo los activos | El dueño lee el suyo. Solo el `superadmin` edita |
| Catálogo, adiciones, sabores | Lee | Escribe el dueño, o el empleado con ese permiso |
| `ofertas` | Lee las activas | Escribe el dueño, o el empleado con permiso |
| `negocio_config` | Lee | Edita el dueño, o el empleado con permiso |
| `pedidos` | Solo puede crear | Ve y actualiza el dueño, o el empleado con permiso |
| `usuarios_admin` | Nada | Lee el equipo; solo el dueño administra |
| `suscripciones_push` | Nada | Cada usuario, solo las suyas |
| `plataforma_*` | Nada | Nada. Solo el rol `superadmin` |

### Reglas que no se rompen

1. Las políticas leen `app_metadata`, **nunca `user_metadata`**: ese lo puede cambiar el propio usuario.
2. Una tabla nueva se crea con RLS y sus políticas en el mismo script.
3. Toda tabla de negocios lleva `negocio_id`.
4. Un cambio en la base afecta a **todos** los negocios. Se escribe como script en `supabase/sql/`, se revisa y luego se corre.

## Desactivar un negocio

Al desactivarlo se ocultan su sitio y su panel, pero la base no bloquea sus datos: el catálogo sigue teniendo lectura pública y la tabla `pedidos` sigue aceptando registros de quien llame a la API directamente. Bloquearlo también en la base requeriría cambiar políticas.

## Scripts

| Archivo | Para qué |
|---|---|
| `supabase/sql/01-…`, `02-…`, `03-…` | Panel maestro. Correr una vez, en orden |
| `supabase/sql/04-…` | Quitó la edición insegura de `negocios`. Corrido el 2026-12-28 |
| `supabase/sql/05-…` | Exige el rol `dueño` en las políticas generales del catálogo. Corrido el 2026-12-28 |
| `supabase/sql/verificar-rls.sql` | Revisar la seguridad. Solo lectura |
| `supabase/sql/ya-ejecutados/` | Migraciones viejas, como referencia. No volver a correr |

## Edge Functions

| Función | Qué hace |
|---|---|
| `crear-usuario-admin` | El dueño crea un empleado |
| `eliminar-usuario-admin` | El dueño elimina un empleado |
| `notificar-pedido-nuevo` | Un webhook la llama con cada pedido y avisa a los dispositivos de ese negocio |

Ya están desplegadas y sirven para todos los negocios.
