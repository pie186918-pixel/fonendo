-- Fonendo: tabelle, ruoli e regole di sicurezza.
-- Incolla tutto in Supabase > SQL Editor > New query > Run.

-- 1) Profili utente con ruolo
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  role text not null default 'studente' check (role in ('studente','gestore','admin')),
  created_at timestamptz not null default now()
);

-- Crea il profilo in automatico quando qualcuno si registra
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email,'@',1)))
  on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Funzioni di controllo ruolo (security definer per evitare ricorsione nelle policy)
create or replace function public.my_role()
returns text language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.is_editor()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select role in ('gestore','admin') from public.profiles where id = auth.uid()), false);
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select role = 'admin' from public.profiles where id = auth.uid()), false);
$$;

-- Solo l'admin può cambiare i ruoli
create or replace function public.set_role(target uuid, new_role text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Solo un admin può cambiare i ruoli'; end if;
  if new_role not in ('studente','gestore','admin') then raise exception 'Ruolo non valido'; end if;
  if target = auth.uid() and new_role <> 'admin' then raise exception 'Non puoi togliere il ruolo admin a te stesso'; end if;
  update public.profiles set role = new_role where id = target;
end; $$;

-- 2) Corsi e lezioni
create table if not exists public.courses (
  id text primary key,
  name text not null,
  description text default '',
  color text default '#0d64c4',
  position int not null default 0,
  sources jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id text not null references public.courses(id) on delete cascade,
  name text not null,
  position int not null default 0,
  steps jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);
create index if not exists lessons_course_idx on public.lessons(course_id, position);

-- 3) Progressi di ogni studente
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  xp int not null default 0,
  done jsonb not null default '{}'::jsonb,
  review jsonb not null default '[]'::jsonb,
  days jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 4) Regole di sicurezza (Row Level Security)
alter table public.profiles enable row level security;
alter table public.courses  enable row level security;
alter table public.lessons  enable row level security;
alter table public.progress enable row level security;

drop policy if exists "profilo: leggo il mio, admin legge tutti" on public.profiles;
create policy "profilo: leggo il mio, admin legge tutti" on public.profiles
  for select to authenticated using (id = auth.uid() or public.is_admin());
-- Nessuna policy di update: i ruoli si cambiano solo con set_role()

drop policy if exists "corsi: lettura per chi ha fatto login" on public.courses;
create policy "corsi: lettura per chi ha fatto login" on public.courses
  for select to authenticated using (true);
drop policy if exists "corsi: modifica gestori" on public.courses;
create policy "corsi: modifica gestori" on public.courses
  for all to authenticated using (public.is_editor()) with check (public.is_editor());

drop policy if exists "lezioni: lettura per chi ha fatto login" on public.lessons;
create policy "lezioni: lettura per chi ha fatto login" on public.lessons
  for select to authenticated using (true);
drop policy if exists "lezioni: modifica gestori" on public.lessons;
create policy "lezioni: modifica gestori" on public.lessons
  for all to authenticated using (public.is_editor()) with check (public.is_editor());

drop policy if exists "progressi: solo i miei" on public.progress;
create policy "progressi: solo i miei" on public.progress
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

grant execute on function public.set_role(uuid, text) to authenticated;
grant execute on function public.my_role() to authenticated;

-- 5) Permessi per l'API (servono se "Grant API access to new tables automatically" è spento)
grant usage on schema public to anon, authenticated;
grant select on public.profiles to authenticated;
grant select, insert, update, delete on public.courses, public.lessons, public.progress to authenticated;

-- 6) Domanda di benvenuto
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
