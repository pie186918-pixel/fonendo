-- Fonendo: i punti li calcola il database, non il browser (dicembre 2026).
-- Incolla tutto in Supabase > SQL Editor > New query > Run. Si può rieseguire.
--
-- Cosa cambia:
-- 1) Il browser non può più scrivere da solo XP, lezioni fatte e giorni della serie.
-- 2) A fine lezione l'app chiama completa_lezione(): il database controlla che la lezione esista,
--    che le risposte giuste non siano più delle domande, e dà il bonus di 10 XP solo la prima volta.
-- 3) Tetto di 1000 XP al giorno: chi studia davvero non lo raggiunge, chi usa uno script sì.
-- 4) Il ripasso (la lista delle domande sbagliate) resta salvato dal browser, ma solo tramite salva_ripasso().

begin;

alter table public.progress add column if not exists xp_giorno date;
alter table public.progress add column if not exists xp_oggi int not null default 0;

-- Il browser può solo leggere la propria riga (la regola RLS "progressi: solo i miei" resta)
revoke insert, update, delete on public.progress from authenticated, anon;
grant select on public.progress to authenticated;

-- Data "di oggi" mandata dall'app: accettata solo se vicina a quella del server (fusi orari)
create or replace function public._fonendo_data(p_oggi date)
returns date language sql stable as $$
  select case when p_oggi is null or p_oggi > current_date + 1 or p_oggi < current_date - 1 then current_date else p_oggi end;
$$;

-- Aggiunge XP (con il tetto giornaliero), segna la lezione e il giorno. Uso interno.
create or replace function public._fonendo_aggiungi(p_xp int, p_oggi date, p_lezione text)
returns public.progress language plpgsql security definer set search_path = public as $$
declare r public.progress; v int; tetto constant int := 1000;
begin
  insert into public.progress (user_id) values (auth.uid()) on conflict (user_id) do nothing;
  select * into r from public.progress where user_id = auth.uid() for update;
  if r.xp_giorno is distinct from p_oggi then r.xp_oggi := 0; end if;
  v := greatest(0, least(coalesce(p_xp, 0), tetto - r.xp_oggi));
  update public.progress set
    xp = xp + v,
    xp_oggi = r.xp_oggi + v,
    xp_giorno = p_oggi,
    done = case when p_lezione is null then done else done || jsonb_build_object(p_lezione, true) end,
    days = case when days @> to_jsonb(to_char(p_oggi, 'YYYY-MM-DD')) then days else days || to_jsonb(to_char(p_oggi, 'YYYY-MM-DD')) end,
    updated_at = now()
  where user_id = auth.uid()
  returning * into r;
  return r;
end; $$;

-- Fine di una lezione
create or replace function public.completa_lezione(p_lezione uuid, p_giuste int, p_oggi date default null)
returns public.progress language plpgsql security definer set search_path = public as $$
declare st jsonb; massimo int; gia_fatta boolean;
begin
  if auth.uid() is null then raise exception 'Devi aver fatto il login'; end if;
  select steps into st from public.lessons where id = p_lezione;
  if st is null then raise exception 'Lezione inesistente'; end if;
  -- Domande della lezione + schede (ogni scheda può generare un esercizio «Ricordi?»)
  select count(*) into massimo from jsonb_array_elements(st) e where e->>'t' in ('mc', 'tf', 'match', 'learn');
  select coalesce(done ? p_lezione::text, false) into gia_fatta from public.progress where user_id = auth.uid();
  return public._fonendo_aggiungi(
    (case when coalesce(gia_fatta, false) then 0 else 10 end) + least(greatest(coalesce(p_giuste, 0), 0), massimo),
    public._fonendo_data(p_oggi), p_lezione::text);
end; $$;

-- Fine di un ripasso
create or replace function public.completa_ripasso(p_giuste int, p_oggi date default null)
returns public.progress language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Devi aver fatto il login'; end if;
  return public._fonendo_aggiungi(10 + least(greatest(coalesce(p_giuste, 0), 0), 50), public._fonendo_data(p_oggi), null);
end; $$;

-- Salva la lista del ripasso (le domande sbagliate)
create or replace function public.salva_ripasso(p_review jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Devi aver fatto il login'; end if;
  if jsonb_typeof(p_review) <> 'array' or jsonb_array_length(p_review) > 1000 then raise exception 'Ripasso non valido'; end if;
  insert into public.progress (user_id, review, updated_at) values (auth.uid(), p_review, now())
  on conflict (user_id) do update set review = excluded.review, updated_at = now();
end; $$;

-- Dopo la registrazione: porta nell'account le lezioni fatte da ospite.
-- 10 XP per ogni lezione nuova (non gli XP dichiarati dal browser), giorni dell'ultimo anno.
create or replace function public.unisci_ospite(p_lezioni uuid[], p_giorni date[], p_review jsonb default '[]'::jsonb)
returns public.progress language plpgsql security definer set search_path = public as $$
declare r public.progress; nuove int;
begin
  if auth.uid() is null then raise exception 'Devi aver fatto il login'; end if;
  insert into public.progress (user_id) values (auth.uid()) on conflict (user_id) do nothing;
  select * into r from public.progress where user_id = auth.uid() for update;
  select count(*) into nuove from public.lessons l where l.id = any(coalesce(p_lezioni, '{}')) and not (r.done ? l.id::text);
  update public.progress set
    done = done || coalesce((select jsonb_object_agg(l.id::text, true) from public.lessons l where l.id = any(coalesce(p_lezioni, '{}'))), '{}'::jsonb),
    xp = xp + nuove * 10,
    days = (select coalesce(jsonb_agg(d order by d), '[]'::jsonb) from (
              select jsonb_array_elements_text(r.days) d
              union
              select to_char(g, 'YYYY-MM-DD') from unnest(coalesce(p_giorni, '{}')) g where g <= current_date + 1 and g >= current_date - 365) x),
    review = case when jsonb_typeof(p_review) = 'array' and jsonb_array_length(p_review) <= 1000
              then (select coalesce(jsonb_agg(v), '[]'::jsonb) from (select jsonb_array_elements(r.review) v union select jsonb_array_elements(p_review) v) y)
              else review end,
    updated_at = now()
  where user_id = auth.uid()
  returning * into r;
  return r;
end; $$;

-- Permessi: le funzioni interne non si chiamano dal browser
revoke execute on function public._fonendo_aggiungi(int, date, text) from public, anon, authenticated;
revoke execute on function public._fonendo_data(date) from public, anon, authenticated;
revoke execute on function public.completa_lezione(uuid, int, date) from public, anon;
revoke execute on function public.completa_ripasso(int, date) from public, anon;
revoke execute on function public.salva_ripasso(jsonb) from public, anon;
revoke execute on function public.unisci_ospite(uuid[], date[], jsonb) from public, anon;
grant execute on function public.completa_lezione(uuid, int, date) to authenticated;
grant execute on function public.completa_ripasso(int, date) to authenticated;
grant execute on function public.salva_ripasso(jsonb) to authenticated;
grant execute on function public.unisci_ospite(uuid[], date[], jsonb) to authenticated;

commit;

-- Fa ricaricare a Supabase l'elenco delle funzioni
notify pgrst, 'reload schema';
