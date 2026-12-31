# Gaman

Gaman desarrolla sitios web y paneles de administración para negocios locales. Este proyecto reúne todos los negocios en una sola aplicación de React, con un solo despliegue.

| Ruta | Qué es |
|---|---|
| `/` | Página principal de Gaman |
| `/maestro` | Panel maestro: activar negocios, cobros y dueños |
| `/zero` · `/zero/admin` | ZÉRO: sitio público y panel |
| `/parchaos` · `/parchaos/admin` | PAR CHAOS: sitio público y panel |
| `/diseno-vitrina` · `/diseno-vitrina/carta-fisica` · `/diseno-vitrina/admin` | Muestra del diseño Vitrina, con datos de ejemplo |
| `/diseno-brasa` · `/diseno-brasa/carta-fisica` · `/diseno-brasa/admin` | Muestra del diseño Brasa (comidas rápidas), con datos de ejemplo |
| `/diseno-escarcha` · `/diseno-escarcha/carta-fisica` · `/diseno-escarcha/admin` | Muestra del diseño Escarcha (granizados con licor, cocteles y cervezas), con datos de ejemplo |
| `/diseno-persiana` · `/diseno-persiana/carta-fisica` · `/diseno-persiana/admin` | Muestra del diseño Persiana (granizados de esquina, urbano), con datos de ejemplo |
| `/diseno-mostaza` · `/diseno-mostaza/carta-fisica` · `/diseno-mostaza/admin` | Muestra del diseño Mostaza (comidas rápidas, minimalista), con datos de ejemplo |

## Instalar y correr

Necesitas Node.js 22 o superior.

```bash
npm install
cp .env.example .env.local   # y llena los valores
npm run dev
```

Abre `http://localhost:5173`.

| Comando | Para qué |
|---|---|
| `npm run dev` | Desarrollo, incluidas las funciones de `/api` |
| `npm run build` | Compilar para producción |
| `npm run preview` | Probar lo compilado, sin `/api` |

## Agregar un negocio

1. Regístralo en Supabase y copia su `id`.
2. Elige el diseño y copia su carpeta a `src/negocios/<slug>`: `src/plantilla-negocio` (Clásico), `src/disenos/vitrina` (Vitrina), `src/disenos/brasa` (Brasa), `src/disenos/escarcha` (Escarcha), `src/disenos/persiana` (Persiana) o `src/disenos/mostaza` (Mostaza).
3. Agrégalo en `src/negocios/registro.js`.
4. Cambia `SLUG`, los textos, los colores y las imágenes en su carpeta.
5. Prueba, haz commit y push.
6. Crea al dueño desde `/maestro`.

El paso a paso con ejemplo está en [NUEVO-NEGOCIO.md](NUEVO-NEGOCIO.md).

## Documentos

- [ARQUITECTURA.md](ARQUITECTURA.md): carpetas, enrutador y aislamiento.
- [NUEVO-NEGOCIO.md](NUEVO-NEGOCIO.md): crear un negocio desde la plantilla.
- [BASE-DE-DATOS.md](BASE-DE-DATOS.md): tablas, `negocio_id` y seguridad.
- [PANEL-MAESTRO.md](PANEL-MAESTRO.md): qué hace y cómo activa negocios.
- [DESPLIEGUE.md](DESPLIEGUE.md): Vercel y variables de entorno.
- [CONVENCIONES.md](CONVENCIONES.md): reglas para escribir código.
- [CHANGELOG.md](CHANGELOG.md): registro de cambios.
