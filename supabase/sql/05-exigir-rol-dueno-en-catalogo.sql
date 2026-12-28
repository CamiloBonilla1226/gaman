-- 05: exigir el rol "dueño" en las políticas generales del catálogo.
-- Correr en Supabase → SQL Editor, después del 04.
--
-- Hoy estas cuatro políticas solo miran el negocio, no el rol. Un empleado sin permiso, o
-- desactivado y con la sesión abierta, puede cambiar productos y categorías, y borrar
-- adiciones y sabores, si llama a la API directamente.
--
-- Los empleados con permiso siguen igual: usan "Empleados con permiso gestionan …".
-- La lectura pública no cambia. No toca datos ni tablas. Se puede correr varias veces.

begin;

alter policy "admin modifica sus productos" on public.productos
  using (negocio_id = (auth.jwt() -> 'app_metadata' ->> 'negocio_id')::uuid and (auth.jwt() -> 'app_metadata' ->> 'rol') = 'dueño')
  with check (negocio_id = (auth.jwt() -> 'app_metadata' ->> 'negocio_id')::uuid and (auth.jwt() -> 'app_metadata' ->> 'rol') = 'dueño');

alter policy "admin modifica sus categorias" on public.categorias
  using (negocio_id = (auth.jwt() -> 'app_metadata' ->> 'negocio_id')::uuid and (auth.jwt() -> 'app_metadata' ->> 'rol') = 'dueño')
  with check (negocio_id = (auth.jwt() -> 'app_metadata' ->> 'negocio_id')::uuid and (auth.jwt() -> 'app_metadata' ->> 'rol') = 'dueño');

alter policy "dueño gestiona adiciones de su negocio" on public.adiciones
  using (negocio_id = (auth.jwt() -> 'app_metadata' ->> 'negocio_id')::uuid and (auth.jwt() -> 'app_metadata' ->> 'rol') = 'dueño');

alter policy "dueño gestiona sabores de su negocio" on public.sabores
  using (negocio_id = (auth.jwt() -> 'app_metadata' ->> 'negocio_id')::uuid and (auth.jwt() -> 'app_metadata' ->> 'rol') = 'dueño');

commit;

-- Comprobación: las cuatro filas deben decir true.
select tablename, policyname, qual like '%dueño%' as exige_dueno from pg_policies
where schemaname = 'public' and policyname in ('admin modifica sus productos', 'admin modifica sus categorias',
  'dueño gestiona adiciones de su negocio', 'dueño gestiona sabores de su negocio');
