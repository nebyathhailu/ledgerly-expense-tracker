-- ============================================================================
-- Ledgerly — initial schema
-- Run this once in your Supabase project's SQL Editor (or via the Supabase
-- CLI: `supabase db push`). Safe to re-run: every statement is idempotent.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Extensions
-- ----------------------------------------------------------------------------
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- profiles
-- One row per auth.users row. Holds app-level preferences (theme, currency,
-- budget) that are not part of Supabase Auth itself.
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  currency text not null default 'USD',
  theme text not null default 'onyx-gold',
  monthly_budget numeric(12, 2) not null default 0 check (monthly_budget >= 0),
  budget_alerts boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Profiles are viewable by owner" on public.profiles;
create policy "Profiles are viewable by owner"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Profiles are editable by owner" on public.profiles;
create policy "Profiles are editable by owner"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Profiles are insertable by owner" on public.profiles;
create policy "Profiles are insertable by owner"
  on public.profiles for insert
  with check (auth.uid() = id);

-- ----------------------------------------------------------------------------
-- income
-- ----------------------------------------------------------------------------
create table if not exists public.income (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  source text not null,
  amount numeric(12, 2) not null check (amount >= 0),
  date date not null,
  notes text,
  created_at timestamptz not null default now()
);

alter table public.income enable row level security;

create index if not exists income_user_id_date_idx on public.income (user_id, date desc);

drop policy if exists "Income is manageable by owner" on public.income;
create policy "Income is manageable by owner"
  on public.income for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- expenses
-- ----------------------------------------------------------------------------
create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  category text not null,
  amount numeric(12, 2) not null check (amount >= 0),
  date date not null,
  payment_method text not null,
  notes text,
  created_at timestamptz not null default now()
);

alter table public.expenses enable row level security;

create index if not exists expenses_user_id_date_idx on public.expenses (user_id, date desc);
create index if not exists expenses_user_id_category_idx on public.expenses (user_id, category);

drop policy if exists "Expenses are manageable by owner" on public.expenses;
create policy "Expenses are manageable by owner"
  on public.expenses for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- Auto-create a profile row whenever a new auth user signs up
-- ----------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ----------------------------------------------------------------------------
-- Keep profiles.updated_at current on every update
-- ----------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_profiles_updated on public.profiles;
create trigger on_profiles_updated
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();
