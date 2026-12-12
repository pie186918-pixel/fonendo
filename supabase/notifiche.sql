-- Promemoria gentili di Fonendo: al massimo uno al giorno, solo se quel giorno non hai ancora studiato.
-- Si può rieseguire senza problemi.

-- 1) Impostazioni di ogni utente
create table if not exists public.notif_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  enabled boolean not null default true,
  ora time not null default '18:30',
  tz text not null default 'Europe/Rome',
  pausa_fino date,
  ultimo_invio date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ora_tra_8_e_21 check (ora between '08:00' and '21:00')
);
alter table public.notif_settings enable row level security;
drop policy if exists "promemoria: solo i miei" on public.notif_settings;
create policy "promemoria: solo i miei" on public.notif_settings
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 2) I dispositivi su cui mandare le notifiche
create table if not exists public.push_subscriptions (
  endpoint text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);
create index if not exists push_subscriptions_user_idx on public.push_subscriptions(user_id);
alter table public.push_subscriptions enable row level security;
drop policy if exists "dispositivi: solo i miei" on public.push_subscriptions;
create policy "dispositivi: solo i miei" on public.push_subscriptions
  for select to authenticated using (user_id = auth.uid());
drop policy if exists "dispositivi: cancello i miei" on public.push_subscriptions;
create policy "dispositivi: cancello i miei" on public.push_subscriptions
  for delete to authenticated using (user_id = auth.uid());

-- Salva il dispositivo per l'utente che ha fatto login (se il telefono prima era di un altro account, passa a questo)
create or replace function public.save_push_subscription(p_endpoint text, p_p256dh text, p_auth text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Serve il login'; end if;
  insert into public.push_subscriptions(endpoint, user_id, p256dh, auth)
  values (p_endpoint, auth.uid(), p_p256dh, p_auth)
  on conflict (endpoint) do update set user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth;
end $$;
revoke all on function public.save_push_subscription(text, text, text) from public, anon;
grant execute on function public.save_push_subscription(text, text, text) to authenticated;

-- 3) Le chiavi per firmare le notifiche: le crea la funzione "promemoria" al primo avvio.
--    Nessuna policy: la chiave privata la legge solo il server.
create table if not exists public.push_keys (
  id int primary key default 1 check (id = 1),
  public_key text not null,
  private_key text not null,
  created_at timestamptz not null default now()
);
alter table public.push_keys enable row level security;

create or replace function public.get_vapid_public_key()
returns text language sql security definer set search_path = public stable as $$
  select public_key from public.push_keys where id = 1
$$;
grant execute on function public.get_vapid_public_key() to anon, authenticated;

-- 4) Ogni 10 minuti il database chiama la funzione "promemoria", che decide a chi scrivere
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.unschedule('fonendo-promemoria') where exists (select 1 from cron.job where jobname = 'fonendo-promemoria');
select cron.schedule('fonendo-promemoria', '*/10 * * * *', $$
  select net.http_post(
    url := 'https://mlajbaiblrhmvazkjaom.supabase.co/functions/v1/promemoria',
    headers := '{"Content-Type": "application/json"}'::jsonb,
    body := '{}'::jsonb
  );
$$);

-- 5) Permessi (in questo progetto le tabelle nuove non hanno permessi automatici)
grant select, insert, update, delete on public.notif_settings to authenticated;
grant select, delete on public.push_subscriptions to authenticated;
grant select, insert, update, delete on public.notif_settings, public.push_subscriptions, public.push_keys to service_role;
grant select on public.progress, public.courses, public.lessons to service_role;
