-- Revisión de seguridad de la base compartida. SOLO LECTURA: no cambia nada.
-- Correr en Supabase → SQL Editor, una consulta a la vez.

-- 1. Tablas públicas SIN Row Level Security. Debe devolver 0 filas.
select relname as tabla_sin_rls
from pg_class
where relnamespace = 'public'::regnamespace and relkind = 'r' and not relrowsecurity;

-- 2. Políticas que usan user_metadata (el usuario puede reescribirlo). Debe devolver 0 filas.
select tablename, policyname
from pg_policies
where coalesce(qual, '') || coalesce(with_check, '') ilike '%user_metadata%';

-- 3. Todas las políticas, para compararlas con BASE-DE-DATOS.md.
select tablename, policyname, permissive, roles, cmd, qual, with_check
from pg_policies
where schemaname in ('public', 'storage')
order by tablename, cmd, policyname;

-- 4. Negocios registrados y su estado. ZÉRO y PAR CHAOS deben tener activo = true antes de
--    publicar: uno desactivado se muestra como "no disponible".
select id, nombre, slug, activo from negocios order by creado_en;

-- 5. ¿Ya se corrieron los scripts del panel maestro? Las tres columnas deben decir true.
select to_regprocedure('public.es_superadmin()') is not null as script_01,
       to_regclass('public.plataforma_pagos') is not null as tabla_pagos,
       not exists (select 1 from pg_policies where policyname = 'Superadmin crea negocios') as script_03;
