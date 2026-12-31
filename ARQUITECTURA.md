# Arquitectura

Gaman es una sola aplicación de React (Vite) con un solo despliegue. Cada negocio y el panel maestro son **secciones** independientes: tienen su carpeta, su HTML, sus estilos, su sesión y su propio archivo de JavaScript.

## Carpetas

```
gaman/
├── api/                      Funciones de servidor de Vercel (las usa el panel maestro)
├── docs/                     Historial detallado de la base de datos
├── src/
│   ├── main.jsx              Punto de entrada común
│   ├── core/                 Solo lo técnico compartido
│   │   ├── router.jsx        Elige la sección según la ruta
│   │   ├── supabase.js       Crea clientes de Supabase
│   │   ├── entorno.js        Variables de entorno públicas
│   │   ├── useNegocioActivo.js   ¿El negocio está activo?
│   │   ├── LimiteErrores.jsx     Error Boundary
│   │   └── auth/             Login por celular y roles
│   ├── maestro/              Panel maestro completo
│   ├── gaman/                Página principal y avisos (no disponible, error, 404)
│   ├── negocios/
│   │   ├── registro.js       Lista de negocios
│   │   ├── zero/             Todo ZÉRO
│   │   └── parchaos/         Todo PAR CHAOS
│   ├── disenos/
│   │   ├── registro.js       Lista de diseños con muestra
│   │   ├── _demo/            Datos de ejemplo de las muestras, en el navegador
│   │   ├── vitrina/          Diseño Vitrina: se copia igual que la plantilla
│   │   ├── brasa/            Diseño Brasa, para comidas rápidas
│   │   ├── escarcha/         Diseño Escarcha, para bares de granizados
│   │   ├── persiana/         Diseño Persiana, para granizados de esquina
│   │   └── mostaza/          Diseño Mostaza, para comidas rápidas
│   └── plantilla-negocio/    Diseño Clásico, para copiar (no se compila)
├── supabase/                 Edge Functions y scripts SQL
├── vite/                     Plugins propios de compilación
└── vercel.json               Rutas y cabeceras de producción
```

Dentro de cada negocio:

| Carpeta o archivo | Qué tiene |
|---|---|
| `index.jsx` | Puerta de entrada. Es lo único que carga el enrutador |
| `App.jsx` / `Panel.jsx` | Rutas del sitio público / rutas del panel |
| `config/negocio.config.js` | Slug, frase, WhatsApp y tipografía |
| `components/`, `pages/`, `hooks/`, `lib/` | Código propio |
| `index.css` | Todos sus estilos |
| `html/` | `sitio.html` y `admin.html`: título, ícono y vista previa de WhatsApp |
| `publico/` | Imágenes, íconos y manifiestos. Se sirven en `/<slug>/` |

## Diseños

Un diseño es una carpeta completa de negocio (menú, carta física y panel) que se copia a `src/negocios/<slug>`. El panel es el mismo en todos; cambia lo que ve el cliente.

| Diseño | Carpeta | Dónde verlo |
|---|---|---|
| Clásico | `src/plantilla-negocio` | `/zero`, `/parchaos` |
| Vitrina | `src/disenos/vitrina` | `/diseno-vitrina` |
| Brasa | `src/disenos/brasa` | `/diseno-brasa` |
| Escarcha | `src/disenos/escarcha` | `/diseno-escarcha` |
| Persiana | `src/disenos/persiana` | `/diseno-persiana` |
| Mostaza | `src/disenos/mostaza` | `/diseno-mostaza` |

La muestra de un diseño **no usa Supabase**: `vite/datosDemo.js` cambia `core/supabase.js` por `disenos/_demo/cliente.js`, que guarda todo en el navegador del visitante. Al copiar la carpeta a `src/negocios/`, el mismo código usa Supabase sin cambiar nada. `?reiniciar` al final de la ruta devuelve los datos de ejemplo. Vercel les pide a los buscadores no indexar las muestras.

En Vitrina los estilos están repartidos: `carta.css` tiene los colores y letras, `estilos/` lo público y `panel.css` el panel. Las clases públicas empiezan por `v-`. Cada categoría tiene su página (`/menu/<categoría>` y `/carta-fisica/<categoría>`); `Menu.jsx` y `CartaFisica.jsx` cargan los datos y envuelven las de `pages/menu/` y `pages/carta-fisica/`.

Brasa tiene la misma estructura, con clases que empiezan por `b-`. Lo propio:

- `lib/ventas.js`: qué se ofrece y en qué orden (combos primero, acompañantes, mejora, sugerencias). Todo sale de lo que el dueño ya configura: nombre e ícono de las categorías, destacados, etiquetas, precios y oferta activa.
- La muesca (`.b-muesca` en `estilos/menu.css`): el hueco de la foto donde encaja el botón de agregar. Usa el color de fondo de la página, así que las tarjetas van siempre directo sobre él.
- `lib/pedidoGuardado.js` y `hooks/usePedidoGuardado.js`: el pedido a medias, el último enviado y los datos de entrega quedan en el celular del cliente. Se guarda qué pidió, no el precio: al volver se usa el de hoy.
- `lib/nota.js`: la nota de un producto se guarda como una adición sin costo, para que llegue al panel y a WhatsApp sin cambiar la base de datos.

Escarcha parte de la lógica de pedido de Brasa, con clases que empiezan por `e-`. Lo propio:

- `lib/color.js`: de qué color es cada sabor, según su nombre, y las variables CSS con las que cada pieza se pinta (`tono()`). Para un sabor nuevo se agrega una línea; los que no están en la lista reciben siempre el mismo color de reserva.
- `lib/vasos.js`: en qué se sirve cada producto (vaso, copa, botella, shot, balde…), según su nombre o el de su categoría.
- `lib/licores.js`: los licores que se reconocen en los productos, para "¿Qué tomas hoy?".
- `components/comun/Vaso.jsx`: el dibujo. `Retrato.jsx` decide entre la foto y el vaso.
- `publico/hielo.webp`: la textura del hielo. Si se cambia el logo, este archivo se deja.
- En su panel la imagen del producto es opcional (`FormularioProducto.jsx`).

Persiana usa la misma lógica de pedido, con clases que empiezan por `p-`. Lo propio:

- `.p-luz` en `estilos/base.css`: la línea de luz donde se apoya la bebida. En la portada se apaga con el negocio cerrado.
- `components/comun/Plantilla.jsx`: los dibujos de trazo delgado para lo que no tiene foto. `lib/plantillas.js` decide cuál, según el nombre del producto o el de su categoría.
- `lib/nivel.js`: si una bebida va sin licor, suave o cargada, según lo que dice su nombre, descripción o categoría. Cada nivel tiene su página en `/nivel/<nivel>`. Si no se puede saber, no se dice nada.
- `tamanosDirectos()` en `lib/ventas.js`: cuándo se muestran los tamaños en la lista para agregar con un toque.

Mostaza parte de la lógica de Brasa (combos, mejoras y acompañantes), con clases que empiezan por `m-`. Lo propio:

- `components/comun/Hilo.jsx` y `.m-hilo` en `estilos/base.css`: la línea ondulada. Es una máscara CSS que se repite, así sirve para cualquier ancho; `avance` dice hasta dónde se llena.
- `components/comun/DibujoCategoria.jsx`: los dibujos de las categorías. Se eligen por el nombre; si no hay uno, se usa el ícono que puso el dueño y, si tampoco, un plato.
- `lib/transicion.js`: hace crecer la foto tocada hasta el detalle con la View Transitions API. Donde no existe, el detalle abre como siempre.

## Qué va en `core/`

Solo lo técnico: Supabase, login, roles, enrutador y Error Boundary. **Nada de diseño.** Si un negocio necesita algo distinto, lo resuelve en su carpeta.

## Cómo se carga una página

```mermaid
flowchart TD
  A[Visita /zero/admin/pedidos] --> B[Vercel entrega zero/admin/index.html]
  B --> C[main.jsx → core/router.jsx]
  C --> D{Primera parte de la ruta}
  D -->|vacía| G[gaman/]
  D -->|maestro| M[maestro/]
  D -->|slug de registro.js| N[Descarga solo ese negocio]
  D -->|diseno-…| S[Muestra del diseño, sin Supabase]
  D -->|otra| X[Página no encontrada]
  N --> E{negocios.activo en Supabase}
  E -->|sí, o no se pudo saber| F[Sitio o panel del negocio]
  E -->|no| H[No disponible / Servicio suspendido]
```

### Enrutador

`core/router.jsx` mira la primera parte de la ruta. Cada sección monta su propio `<BrowserRouter basename="/<slug>">`, así que por dentro usa rutas cortas (`/admin/pedidos`) sin saber en qué carpeta vive.

Pasar de una sección a otra es una carga de página normal (`<a href>`). Por eso nada de una sección queda vivo en otra.

### Lazy loading

- El enrutador carga cada sección con `React.lazy`. Quien visita ZÉRO no descarga PAR CHAOS ni el panel maestro.
- El panel de cada negocio se descarga aparte del sitio público.
- React, React Router y Supabase van en archivos propios que se reutilizan entre secciones.
- Mientras baja el código se conserva la pantalla de carga del HTML.

### Error Boundaries

Cada sección va dentro de `LimiteErrores`. Si una falla al descargarse o al pintarse, muestra "Algo salió mal" y las demás siguen funcionando.

## Aislamiento de estilos

Cada negocio escribe CSS normal en su `index.css`. Al compilar, `vite/estilosAislados.js` lo encierra en su sección:

| Se escribe | Queda |
|---|---|
| `.boton` | `:where([data-seccion="zero"]) .boton` |
| `:root` | `:root:where([data-seccion="zero"])` |
| `@keyframes entrar` | `@keyframes zero--entrar` |

`data-seccion` va en el `<html>` de cada página. `:where()` no cambia la prioridad de las reglas, y por eso el diseño quedó igual al de los proyectos originales. La carpeta `gaman/` usa CSS Modules.

## Otros aislamientos

- **Código:** `vite/fronteras.js` detiene la compilación si una sección importa de otra.
- **Sesión:** cada sección guarda la suya (`zero-sesion`, `parchaos-sesion`, `panel-maestro-sesion`).
- **Preferencias:** las claves de `localStorage` empiezan con el slug.
- **App instalable:** cada panel tiene su service worker, con alcance `/<slug>/admin` y una caché solo con sus archivos. El del panel maestro cubre `/maestro`.

## Plugins de `vite/`

| Archivo | Qué hace |
|---|---|
| `secciones.js` | Arma la lista de secciones y páginas desde los `registro.js` |
| `paginas.js` | Genera un HTML por sección y publica cada `publico/` |
| `estilosAislados.js` | Encierra los estilos |
| `fronteras.js` | Impide importaciones entre secciones |
| `datosDemo.js` | Da datos de ejemplo a las muestras de `src/disenos/` |
| `panelInstalable.js` | Genera el service worker de cada panel |
| `apiLocal.js` | Corre `/api` dentro de `npm run dev` |
