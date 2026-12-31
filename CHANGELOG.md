# Registro de cambios

## 1.8.0 — 2026-12-31

### Nuevo
- **Plantillas en el panel maestro** (`/maestro/plantillas`): los cinco diseños para ofrecer, con vista previa del menú y de la carta, filtro por tipo de negocio, enlace para copiar y envío por WhatsApp.

### Sin cambios
- Los negocios, los diseños y Supabase.

## 1.7.0 — 2026-12-31

### Nuevo
- Diseño **Mostaza**, segundo para comidas rápidas: minimalista, gris plata y un solo color. Muestra en `/diseno-mostaza`, `/diseno-mostaza/carta-fisica` y `/diseno-mostaza/admin`, con el negocio de ejemplo Bis.
- **El hilo de mostaza:** una línea ondulada marca dónde está el cliente y se llena hasta el domicilio gratis.
- **Portada con índice:** los nombres de hasta cuatro destacados cambian la foto, y el que se ve se puede pedir ahí mismo.
- **Categorías con dibujo propio**, según su nombre.
- Al abrir un producto, su foto crece hasta el detalle.

### Sin cambios
- ZÉRO, PAR CHAOS, los demás diseños, el panel y Supabase.

## 1.6.1 — 2026-12-31

### Cambió en el diseño Persiana
- **Más minimalista:** se quitaron la cortina metálica, los nombres pintados de lado a lado y el bloque naranja. Quedan fondo liso, letra pequeña y una línea de luz donde se apoya la bebida, prendida con el negocio abierto.
- Las categorías son una lista de renglones, en el menú y en la carta.
- Las plantillas de las bebidas se dibujan con trazo delgado.

## 1.6.0 — 2026-12-31

### Nuevo
- Diseño **Persiana**, para negocios de granizados nocturnos con público joven: urbano y minimalista. Muestra en `/diseno-persiana`, `/diseno-persiana/carta-fisica` y `/diseno-persiana/admin`, con el negocio de ejemplo Rebote.
- **Cómo se ve:** una cortina metálica con la frase y las categorías pintadas de lado a lado, y una sola luz naranja. Con el negocio abierto la luz está prendida; cerrado, apagada. Al entrar a una categoría, la cortina sube.
- **Pedir con un toque:** los tamaños salen en la lista y se agregan sin abrir nada.
- **¿Qué tan cargado?:** sin licor, suave o cargado, según lo que dice cada producto.
- No necesita fotos: lo que no la tiene lleva una plantilla de un solo color.

### Cambió en el diseño Escarcha
- Ya no pregunta la edad al entrar.

### Sin cambios
- ZÉRO, PAR CHAOS, Vitrina, Brasa y Supabase. El panel tiene el mismo aspecto.

## 1.5.0 — 2026-12-30

### Cambió en el diseño Escarcha
- Ahora es para bares: **granizados con licor, cocteles, cervezas y shots**. Fondo verde botella casi negro, letra color hueso y una línea de luz donde se apoyan las bebidas, dibujadas en tonos profundos. Reemplaza la versión clara y de colores.
- **Cristalería nueva:** vaso, vaso largo, copa, en las rocas, shot, botella, cerveza con espuma y balde. Sale del nombre del producto o de su categoría.
- **Pregunta de edad** antes del menú y de la carta. Se recuerda en el celular.
- **¿Qué tomas hoy?:** cada licor del menú lleva a todo lo que lo tiene. Sale de los nombres y descripciones; no hay nada que configurar.
- Advertencias de ley sobre el alcohol, y aviso de que quien recibe debe ser mayor de edad.
- La búsqueda también mira la descripción.
- Las sugerencias ofrecen primero comida y bebidas sin alcohol, después shots.
- La muestra es otro negocio de ejemplo, Penumbra.

### Sin cambios
- El panel, ZÉRO, PAR CHAOS, Vitrina, Brasa y Supabase.

## 1.4.0 — 2026-12-30

### Nuevo
- Diseño **Escarcha**, para granizados, raspados y bebidas frías: menú digital y carta física propios, con el mismo panel de siempre. Muestra en `/diseno-escarcha`, `/diseno-escarcha/carta-fisica` y `/diseno-escarcha/admin`.
- **No necesita fotos:** cada bebida es un vaso dibujado con el color de sus sabores, que salen del nombre. Si el dueño sube una foto, se usa la foto.
- **Armar el pedido es ver el vaso:** al elegir tamaño, sabores y adiciones, el vaso crece y se pinta. En el pedido, cada línea muestra el suyo.
- **Para vender más:** los sabores de hoy en el inicio (tocar uno abre el producto con ese sabor puesto), una barra de pedido que se llena hasta el domicilio gratis, la mejora de tamaño por la diferencia de precio y repetir el último pedido. El licor no se sugiere a quien no lo pidió.
- **Carta física:** las categorías llenan la pantalla como capas y cada una es una tabla de precios por tamaño.

### Panel
- Solo en Escarcha, la imagen del producto es opcional. El aspecto del panel no cambia.

### Sin cambios
- ZÉRO, PAR CHAOS, Vitrina, Brasa y Supabase.

## 1.3.0 — 2026-12-30

### Nuevo
- Diseño **Brasa**, para comidas rápidas: menú digital y carta física propios, con el mismo panel de siempre. Muestra en `/diseno-brasa`, `/diseno-brasa/carta-fisica` y `/diseno-brasa/admin`.
- **Cómo se ve:** fondo claro, letra fina y un solo color de marca, reservado para agregar y pagar. El botón de agregar encaja en una muesca de la foto. La carta física es la misma, en oscuro.
- **Para pedir más rápido:** barra flotante con inicio, buscar y el pedido; la cantidad se cambia desde la tarjeta; el pedido no se pierde al recargar; repetir el último pedido; recordar los datos de entrega si el cliente lo pide; nota por producto; con cuánto se paga en efectivo.
- **Para vender más:** hasta tres productos destacados en la portada, combos primero, ahorro en pesos, mejora de tamaño por la diferencia de precio, acompañantes en el mismo paso, sugerencias que completan el domicilio gratis y enlace para compartir un producto.
- El estado Abierto/Cerrado de Brasa entiende horarios que pasan de medianoche y avisa cuando falta poco para cerrar.

### Corregido
- Vitrina: el formulario de entrega ya no muestra los campos en rojo apenas se abre.

### Sin cambios
- ZÉRO, PAR CHAOS, el panel y Supabase. La nota viaja como una adición sin costo, así que no hizo falta ninguna columna nueva.

## 1.2.0 — 2026-12-30

### Cambió en el diseño Vitrina
- Cada categoría abre su propia página, en el menú y en la carta física. Se puede volver, pasar a otra con las pestañas o deslizando, y compartir su enlace.
- El inicio muestra las categorías con foto. Las que el dueño ancla en el panel van primero y en grande.
- La búsqueda tiene su propia página.
- Botones, pestañas y etiquetas con esquinas apenas redondeadas, sin forma de óvalo.

## 1.1.0 — 2026-12-30

### Nuevo
- Diseño **Vitrina** para ofrecer a negocios nuevos: menú digital y carta física distintos a los actuales, con el mismo panel de siempre.
- Muestra en `/diseno-vitrina`, `/diseno-vitrina/carta-fisica` y `/diseno-vitrina/admin`, con un negocio de ejemplo. Lo que se cambie ahí queda en el navegador; `?reiniciar` lo devuelve al inicio.
- `src/disenos/` para sumar más diseños con su muestra.

### Sin cambios
- ZÉRO, PAR CHAOS, el panel maestro y Supabase.

### Decisiones
- **Cada diseño es una carpeta completa.** Igual que los negocios: cambiar uno no afecta a los demás.
- **La muestra no usa Supabase.** Cualquiera puede probar el panel sin crear datos reales.

## 1.0.3 — 2026-12-28

- El panel maestro muestra los enlaces del menú, la carta y el admin de cada negocio sin tener que escribirlos.

## 1.0.2 — 2026-12-28

- La compilación se detiene si falta una variable `VITE_`, en vez de publicar un sitio roto.

## 1.0.1 — 2026-12-28

### Seguridad
- Se borró la política `dueno_actualiza_su_negocio`: usaba `user_metadata`, que cada usuario puede escribir. Solo el panel maestro edita `negocios`; el dueño sigue editando `negocio_config`.
- Las políticas generales de productos, categorías, adiciones y sabores ahora exigen el rol `dueño`. Los empleados con permiso conservan su acceso.

## 1.0.0 — 2026-12-28

Primera versión: ZÉRO, PAR CHAOS y el panel maestro quedan en un solo proyecto y un solo despliegue.

### Nuevo
- Página principal de Gaman en `/`.
- Registro de negocios y plantilla para crear nuevos.
- Un negocio desactivado muestra "no disponible" en su sitio y "servicio suspendido" en su panel. Antes el panel maestro guardaba el cambio, pero los sitios no lo revisaban.
- Error Boundary, estilos y sesión propios por sección.
- Un service worker por panel, con caché solo de sus archivos.
- Las funciones de `/api` corren con `npm run dev`.

### Cambió
- Las rutas ahora llevan el slug: `/zero`, `/parchaos`, `/maestro`.
- `/parchados` redirige a `/parchaos`.
- El panel de cada negocio se descarga aparte del sitio público.
- En el panel maestro, los textos al desactivar explican lo que verán el cliente y el dueño.

### Sin cambios
- Diseño y funciones de los tres proyectos.
- Tablas, políticas, datos y Edge Functions de Supabase.

### Decisiones
- **Aislar el CSS al compilar en vez de pasarlo a CSS Modules.** Son más de 550 clases por negocio y reescribirlas ponía en riesgo el diseño.
- **Mostrar el sitio si no se puede saber si está activo.** Un error de red no debe apagar a un cliente que está al día.
- **Carga de página normal entre secciones.** Garantiza que nada de un negocio quede vivo en otro.

El historial anterior de cada proyecto está en sus repositorios originales.
