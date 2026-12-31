# Convenciones

## Nunca

- Importar algo de otro negocio o del panel maestro. La compilación lo impide.
- Poner diseño, textos o colores en `src/core/`.
- Escribir claves en el código. Van en `.env.local` y en Vercel.
- Usar `user_metadata` para permisos.
- Cambiar tablas, políticas o datos de Supabase sin revisar y aprobar antes el script: hay clientes reales.
- Usar `createClient` directamente. Siempre `crearClienteSupabase` con la clave de sesión de la sección.
- Cambiar el slug de un negocio publicado: rompe sus enlaces, sus QR y las apps instaladas.

## Código

- Nombres en español. Componentes en `PascalCase.jsx`, hooks en `useAlgo.js` y utilidades en `camelCase.js`.
- Slugs en minúsculas, sin tildes ni espacios.
- Los comentarios explican por qué, no qué.
- Si un negocio necesita algo distinto, se cambia en su carpeta, aunque se repita código. Algo sube a `core/` solo si es técnico e igual para todos.
- Un cambio en `core/` afecta a todos: se prueba en cada negocio.

## Rutas y archivos

- Los enlaces internos no llevan el slug: `/admin/pedidos`, no `/zero/admin/pedidos`.
- Los enlaces a otra sección son `<a href>`, no `<Link>`.
- Las imágenes van en `publico/` y se usan con `negocioConfig.base`.
- Las claves de `localStorage` empiezan con el slug.

## Estilos

- CSS normal dentro del `index.css` de cada negocio. El aislamiento es automático.
- Los colores se definen como variables al inicio del archivo.
- Se diseña primero para celular.

## Commits

Formato: `tipo(alcance): descripción`, en español.

- **Tipos:** `feat`, `fix`, `refactor`, `style`, `docs`, `chore`.
- **Alcances:** `core`, `maestro`, `zero`, `parchaos`, `gaman`, `plantilla`, `disenos`, `vitrina`, `brasa`, `escarcha`, `persiana`, `mostaza`, `vite`, `api`, `supabase`.
- Un commit por cambio completo, con `npm run build` antes.

```
feat(zero): agregar filtro por sabor en la carta
fix(core): evitar que la sesión se cierre al recargar
```

## Documentos

Si un cambio afecta lo que dice un documento, se actualiza en el mismo commit. Lo importante también va en `CHANGELOG.md`.
