-- 04: quitar la edición insegura de "negocios". Correr en Supabase → SQL Editor.
--
-- Borra UNA política: "dueno_actualiza_su_negocio". Revisaba user_metadata, que cada usuario
-- puede escribir a su gusto, así que cualquier cuenta podía hacerse pasar por dueña.
--
-- No se reemplaza: ningún panel de negocio escribe en esta tabla (el dueño edita
-- negocio_config). El panel maestro usa "Superadmin edita negocios", que no cambia.
-- No toca datos ni tablas. Se puede correr varias veces.

begin;

drop policy if exists "dueno_actualiza_su_negocio" on public.negocios;

commit;

-- Comprobación: debe salir solo "Superadmin edita negocios".
select policyname from pg_policies
where schemaname = 'public' and tablename = 'negocios' and cmd in ('UPDATE', 'ALL');
