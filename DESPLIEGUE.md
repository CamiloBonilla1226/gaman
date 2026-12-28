# Despliegue en Vercel

Hay un solo proyecto de Vercel para todo.

## Antes de publicar

1. Confirma que Supabase esté funcionando.
2. Corre `supabase/sql/verificar-rls.sql` (solo lectura). ZÉRO y PAR CHAOS deben tener `activo = true`.

## Primera vez

1. En Vercel: **Add New → Project** e importa `CamiloBonilla1226/gaman`.
2. No cambies los comandos: `vercel.json` ya trae la configuración.
3. Agrega las variables de entorno y toca **Deploy**.

| Variable | Pública | De dónde sale |
|---|---|---|
| `VITE_SUPABASE_URL` | Sí | Supabase → Project Settings → API |
| `VITE_SUPABASE_ANON_KEY` | Sí | Igual |
| `VITE_VAPID_PUBLIC_KEY` | Sí | La misma del secreto `VAPID_PUBLIC_KEY` en Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | **No, secreta** | Supabase → Project Settings → API |

Nunca le pongas el prefijo `VITE_` a la clave secreta: quedaría visible en el navegador.

Si cambias una variable, haz **Redeploy**. Las variables solo entran en despliegues nuevos.

## Siguientes veces

Cada push a `main` despliega todos los negocios a la vez. Antes de subir, corre `npm run build`.

## Revisión después de publicar

- [ ] Abren `/`, `/zero`, `/parchaos` y `/maestro`.
- [ ] Al recargar `/zero/admin/pedidos` no sale error 404.
- [ ] El login funciona en cada panel.
- [ ] Llega un pedido de prueba con su notificación.
- [ ] Al desactivar PAR CHAOS, solo se apaga `/parchaos`. Vuelve a activarlo.

## Pasar a los clientes desde los sitios anteriores

Los sitios anteriores siguen funcionando con la misma base. No los borres: los QR impresos y los enlaces compartidos apuntan allá.

1. Avísales a los dueños. En la dirección nueva deben **iniciar sesión, instalar la app y activar las notificaciones otra vez**. En la app vieja deben cerrar sesión, para no recibir avisos dobles.
2. En `/maestro`, revisa los enlaces de cada negocio. Salen solos; si hay uno escrito a mano en **Datos**, ese manda.
3. Cuando todo esté probado, redirige el sitio anterior con este `vercel.json` en su propio repositorio:

```json
{
  "redirects": [{ "source": "/:ruta*", "destination": "https://TU-DOMINIO/zero/:ruta*", "permanent": false }]
}
```

## Problemas comunes

| Síntoma | Causa probable |
|---|---|
| El despliegue falla con "Faltan variables de entorno" | Falta alguna `VITE_` en Vercel, o no está marcada para Production |
| Un negocio sale "no disponible" | Está desactivado o su `negocioId` no existe |
| Los sitios abren sin productos | Supabase está pausado o las variables están mal |
| "Falta configurar SUPABASE_SERVICE_ROLE_KEY" | Falta esa variable en Vercel |
| No llegan notificaciones | Falta `VITE_VAPID_PUBLIC_KEY`, o el dueño no las activó en la dirección nueva |
