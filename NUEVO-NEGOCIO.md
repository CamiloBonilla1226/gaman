# Crear un negocio nuevo

Ejemplo: una heladería llamada **Copo**, con ruta `/copo`.

El slug va en minúsculas, sin tildes ni espacios. No puede ser `maestro`, `gaman`, `api` ni `assets`.

## 1. Registrarlo en Supabase

En **SQL Editor**:

```sql
insert into negocios (nombre, slug, whatsapp_contacto)
values ('Copo', 'copo', '573001234567')
returning id;
```

Guarda el `id` que devuelve. Es el `negocio_id`.

## 2. Elegir el diseño y copiarlo

| Diseño | Cómo es | Muestra | Carpeta |
|---|---|---|---|
| Clásico | El de ZÉRO y PAR CHAOS | `/zero` | `src/plantilla-negocio` |
| Vitrina | Claro, con fotos grandes y una página para cada categoría | `/diseno-vitrina` y `/diseno-vitrina/carta-fisica` | `src/disenos/vitrina` |
| Brasa | Comidas rápidas: minimalista, con las fotos como protagonistas y herramientas para vender más por pedido. Carta física en oscuro | `/diseno-brasa` y `/diseno-brasa/carta-fisica` | `src/disenos/brasa` |
| Escarcha | Bares de granizados con licor, cocteles y cervezas: oscuro, con las bebidas dibujadas. No necesita fotos | `/diseno-escarcha` y `/diseno-escarcha/carta-fisica` | `src/disenos/escarcha` |
| Persiana | Granizados de esquina para público joven: urbano y minimalista, con letra pequeña, mucho aire y una sola línea de luz naranja. Se pide con un toque. No necesita fotos | `/diseno-persiana` y `/diseno-persiana/carta-fisica` | `src/disenos/persiana` |
| Mostaza | Comidas rápidas: minimalista, gris plata con un solo color, fotos de borde a borde y categorías con dibujo. Necesita al menos una foto buena por destacado | `/diseno-mostaza` y `/diseno-mostaza/carta-fisica` | `src/disenos/mostaza` |

El panel es igual en todos.

```powershell
Copy-Item -Recurse src/disenos/vitrina src/negocios/copo
```

Para el Clásico, cambia `src/disenos/vitrina` por `src/plantilla-negocio`; para Brasa, por `src/disenos/brasa`; para Escarcha, por `src/disenos/escarcha`; para Persiana, por `src/disenos/persiana`; para Mostaza, por `src/disenos/mostaza`.

## 3. Agregarlo al registro

En `src/negocios/registro.js`:

```js
{
  slug: 'copo',
  nombre: 'Copo',
  negocioId: 'EL-ID-DEL-PASO-1',
},
```

No hay que tocar el enrutador, Vite ni `vercel.json`.

## 4. Personalizarlo

Todo dentro de `src/negocios/copo/`:

1. **`config/negocio.config.js`:** cambia `SLUG` a `'copo'`, la frase (`lema`) y `whatsappContacto`. En Vitrina, Brasa, Escarcha, Persiana y Mostaza, `whatsappContacto` viene vacío: sin él, los pedidos no llegan al negocio.
2. **`publico/`:** reemplaza estas imágenes con el mismo nombre y tamaño.

   | Archivo | Tamaño |
   |---|---|
   | `logo.webp` | 800 × 800 |
   | `icon-192.png`, `icon-512.png` | 192 y 512 px |
   | `icon-maskable-512.png` | 512 px, con el logo dentro del 60 % central |
   | `apple-touch-icon.png` | 180 px |
   | `favicon-32.png` | 32 px |

3. **Colores:**
   - Clásico: `--marca-*` al inicio de `index.css`. Los del panel están en `body.admin`.
   - Vitrina: `--v-marca` al inicio de `carta.css`; los tonos claros salen solos. Los del panel están al inicio de `panel.css`.
   - Brasa: `--b-marca` al inicio de `carta.css`; los demás tonos son neutros.
   - Escarcha: los colores salen del nombre de cada sabor (`lib/color.js`). El de los botones es `--e-tinta`, al inicio de `carta.css`.
   - Persiana: `--p-luz` al inicio de `carta.css`; es el único color.
   - Mostaza: `--m-marca` al inicio de `carta.css`; si el color es oscuro, también `--m-sobre-marca`.
4. **`html/sitio.html` y `html/admin.html`:** ajusta la descripción y los colores de la pantalla de carga. `%SLUG%` y `%NOMBRE%` se llenan solos.
5. **`publico/*.webmanifest`:** ajusta los colores de la app instalable.

Desde aquí, el diseño puede cambiar por completo sin afectar a nadie.

En Brasa, además, conviene explicarle al dueño qué mueve la portada:

- La categoría que se llame **Combos** (o tenga ese ícono) sale primero.
- El producto **destacado** con la etiqueta **Más pedido** y con foto abre el menú. Le siguen otros dos destacados con foto.
- Las categorías con nombres como Papas, Bebidas o Postres son las que se ofrecen como acompañantes.

En Escarcha, conviene explicarle al dueño:

- El color sale del nombre: "Mora y maracuyá" se dibuja morado y amarillo. Si el nombre no dice ningún sabor, se busca en la descripción.
- El recipiente sale del nombre del producto (Balde, Michelada, Margarita, Mojito…) o de su categoría: Granizados (vaso), Cocteles (copa), Cervezas (botella), Shots y Sin alcohol (vaso largo).
- Si el licor está escrito en el nombre o la descripción, el producto sale al elegir ese licor en "¿Qué tomas hoy?".
- Un producto que pide **sabores** se dibuja como hielo hasta que el cliente elige. Los sabores se manejan en **Sabores**, en el panel.
- Los **destacados** (hasta cinco) salen en la portada; el que tiene la etiqueta **Más pedido** va primero.

En Persiana, conviene explicarle al dueño:

- El producto **destacado** con la etiqueta **Más pedido** es el que se ve sobre la línea de luz al abrir el menú. Con el negocio cerrado, la línea sale apagada.
- La frase de inicio se ve mejor corta, de tres a cinco palabras.
- Si un producto tiene de dos a tres tamaños y no pide sabores, los tamaños salen en la lista y se agregan con un toque.
- **Sin licor, Suave o Cargado** sale de lo que escriba: un licor o cerveza es suave; dos licores, un shot, o "doble" o "cargado" junto a un licor es cargado. "Sin licor" solo aparece si lo dice el producto o su categoría, o si es agua, jugo, gaseosa o malteada.

En Mostaza, conviene explicarle al dueño:

- Los **destacados** con foto (hasta cuatro) salen en la portada; el que tiene la etiqueta **Más pedido** va primero. Los nombres cortos se leen mejor en el índice.
- El dibujo de cada categoría sale de su nombre: hamburguesas, perros, pizzas, tacos, pollo, papas, bebidas, postres, combos y adiciones. Para otras se usa el ícono que elija en el panel.

## 5. Probarlo

```bash
npm run dev
```

Abre `http://localhost:5173/copo` y `http://localhost:5173/copo/admin`. Luego confirma que compile:

```bash
npm run build
```

Si sale "no está disponible", el `negocioId` no existe en Supabase o el negocio está desactivado.

## 6. Publicarlo

Haz commit y push. Vercel despliega solo.

## 7. Crear el dueño

1. Entra a `/maestro` → **Negocios** → Copo → **Usuarios** → crear dueño, con su celular y una contraseña.
2. En la pestaña **Datos**, guarda el plan y la fecha de pago. Los enlaces salen solos del registro.
3. El dueño entra en `/copo/admin` y crea a sus empleados desde **Usuarios**.

Las notificaciones de pedidos ya funcionan para todos los negocios. El dueño las activa desde el inicio de su panel.
