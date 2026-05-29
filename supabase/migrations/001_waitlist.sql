-- Table waitlist : capture des inscriptions à la liste d'attente MaCaution.
-- À exécuter via le SQL editor Supabase ou la CLI supabase.

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text default 'landing',
  created_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;

-- Aucun accès public en lecture/écriture : tout passe par l'API route Next.js
-- avec le service_role key. Pas de policy = bloqué pour anon par défaut.
