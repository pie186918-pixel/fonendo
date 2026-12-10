-- Domanda di benvenuto "Chi sei?": salva il profilo dello studente.
alter table public.profiles add column if not exists livello text
  check (livello in ('curioso','superiori','universita','asv','veterinario','altro'));

create or replace function public.set_my_level(l text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Devi aver fatto il login'; end if;
  if l not in ('curioso','superiori','universita','asv','veterinario','altro') then raise exception 'Risposta non valida'; end if;
  update public.profiles set livello = l where id = auth.uid();
end; $$;

grant execute on function public.set_my_level(text) to authenticated;
