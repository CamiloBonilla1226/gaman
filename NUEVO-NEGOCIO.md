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

## 2. Copiar la plantilla

```powershell
Copy-Item -Recurse src/plantilla-negocio src/negocios/copo
```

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

1. **`config/negocio.config.js`:** cambia `SLUG` a `'copo'`, la frase (`lema`) y `whatsappContacto`.
2. **`publico/`:** reemplaza estas imágenes con el mismo nombre y tamaño.

   | Archivo | Tamaño |
   |---|---|
   | `logo.webp` | 800 × 800 |
   | `icon-192.png`, `icon-512.png` | 192 y 512 px |
   | `icon-maskable-512.png` | 512 px, con el logo dentro del 60 % central |
   | `apple-touch-icon.png` | 180 px |
   | `favicon-32.png` | 32 px |

3. **`index.css`:** cambia los colores `--marca-*` al inicio del archivo. Los del panel están en `body.admin`.
4. **`html/sitio.html` y `html/admin.html`:** ajusta la descripción y los colores de la pantalla de carga. `%SLUG%` y `%NOMBRE%` se llenan solos.
5. **`publico/*.webmanifest`:** ajusta los colores de la app instalable.

Desde aquí, el diseño puede cambiar por completo sin afectar a nadie.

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
2. En la pestaña **Datos**, guarda el enlace de la app (`tu-dominio/copo`), el plan y la fecha de pago.
3. El dueño entra en `/copo/admin` y crea a sus empleados desde **Usuarios**.

Las notificaciones de pedidos ya funcionan para todos los negocios. El dueño las activa desde el inicio de su panel.
