-- Cocktail Library accounts: stars, notes and My bar.
-- Run this once in Supabase: SQL Editor → New query → paste → Run.
-- It is safe to run again; it only creates what is missing and resets the access rules.
--
-- Every table is keyed to the signed-in user, and row level security means a person
-- can only ever read or change their own rows. The site's publishable key can't see
-- anything without a signed-in user.

-- Starred recipes: one row per star.
create table if not exists public.stars (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  recipe_id  text not null check (char_length(recipe_id) between 1 and 200),
  created_at timestamptz not null default now(),
  primary key (user_id, recipe_id)
);

-- Your own notes on a recipe: one note per recipe.
create table if not exists public.notes (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  recipe_id  text not null check (char_length(recipe_id) between 1 and 200),
  body       text not null check (char_length(body) between 1 and 5000),
  updated_at timestamptz not null default now(),
  primary key (user_id, recipe_id)
);

-- My bar: one row per person, holding the ticked bottles and any bottles you typed in.
create table if not exists public.bars (
  user_id    uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  bottle_ids jsonb not null default '[]'::jsonb check (jsonb_typeof(bottle_ids) = 'array' and pg_column_size(bottle_ids) < 64000),
  custom     jsonb not null default '[]'::jsonb check (jsonb_typeof(custom) = 'array' and pg_column_size(custom) < 128000),
  updated_at timestamptz not null default now()
);

alter table public.stars enable row level security;
alter table public.notes enable row level security;
alter table public.bars  enable row level security;

-- Signed-out visitors get nothing; signed-in people get their own rows only.
revoke all on public.stars, public.notes, public.bars from anon;
grant select, insert, update, delete on public.stars, public.notes, public.bars to authenticated;

drop policy if exists "Own stars" on public.stars;
create policy "Own stars" on public.stars for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Own notes" on public.notes;
create policy "Own notes" on public.notes for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Own bar" on public.bars;
create policy "Own bar" on public.bars for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
