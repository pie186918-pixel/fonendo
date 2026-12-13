-- Verifiche ogni 10 lezioni: segna la verifica come superata (80% di risposte giuste) e assegna i punti.
-- Rieseguibile. Richiede punti-sicuri.sql (funzioni _fonendo_aggiungi e _fonendo_data).
create or replace function public.completa_verifica(p_corso text, p_numero int, p_giuste int, p_totale int, p_oggi date default null)
returns public.progress language plpgsql security definer set search_path = public as $$
declare n int; tot int; g int; chiave text; gia boolean; ok boolean;
begin
  if auth.uid() is null then raise exception 'Devi aver fatto il login'; end if;
  select count(*) into n from public.lessons where course_id = p_corso;
  if n = 0 or p_numero < 1 or p_numero > n then raise exception 'Verifica inesistente'; end if;
  tot := least(greatest(coalesce(p_totale, 0), 1), 20);
  g := least(greatest(coalesce(p_giuste, 0), 0), tot);
  ok := g >= ceil(tot * 0.8);
  chiave := 'v:' || p_corso || ':' || p_numero;
  select coalesce(done ? chiave, false) into gia from public.progress where user_id = auth.uid();
  return public._fonendo_aggiungi(g + (case when ok and not coalesce(gia, false) then 10 else 0 end),
    public._fonendo_data(p_oggi), case when ok then chiave else null end);
end; $$;
revoke all on function public.completa_verifica(text, int, int, int, date) from public, anon;
grant execute on function public.completa_verifica(text, int, int, int, date) to authenticated;
