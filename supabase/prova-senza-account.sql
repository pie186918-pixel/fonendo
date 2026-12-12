-- Fonendo: prova senza account (dicembre 2026).
-- Le domande non stanno più su GitHub: chi prova senza account le legge dal database,
-- ma solo le prime 3 lezioni di ogni corso. Delle altre vede solo il titolo.
-- Incolla tutto in Supabase > SQL Editor > New query > Run. Si può rieseguire.

create or replace function public.lezioni_prova()
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', c.id, 'name', c.name, 'description', c.description, 'color', c.color, 'position', c.position, 'sources', c.sources,
    'lessons', (select coalesce(jsonb_agg(jsonb_build_object(
        'id', l.id, 'course_id', l.course_id, 'name', l.name, 'position', l.rn - 1,
        'steps', case when l.rn <= 3 then l.steps else null end) order by l.rn), '[]'::jsonb)
      from (select x.*, row_number() over (order by x.position, x.name) rn from public.lessons x where x.course_id = c.id) l)
  ) order by c.position), '[]'::jsonb)
  from public.courses c;
$$;

revoke execute on function public.lezioni_prova() from public;
grant execute on function public.lezioni_prova() to anon, authenticated;

notify pgrst, 'reload schema';
