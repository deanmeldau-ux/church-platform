-- ============================================================
-- The Church Platform — Supabase Schema
-- Run this in the Supabase SQL editor
-- ============================================================

-- Members (uses Supabase Auth for email/password; this table stores profile data)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  first_name text,
  last_name text,
  phone text,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;

-- Users can only read/update their own profile
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

-- Auto-create profile on auth.users insert (trigger)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, first_name, last_name)
  values (
    new.id,
    new.raw_user_meta_data->>'first_name',
    new.raw_user_meta_data->>'last_name'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- Sermons
-- ============================================================
create table if not exists public.sermons (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  speaker text not null,
  series text,
  description text,
  youtube_id text,
  preached_at date not null,
  created_at timestamptz default now()
);

alter table public.sermons enable row level security;

create policy "Public can read sermons" on public.sermons
  for select using (true);

-- ============================================================
-- Prayer Requests
-- ============================================================
create table if not exists public.prayer_requests (
  id uuid default gen_random_uuid() primary key,
  name text,
  request text not null,
  anonymous boolean default false,
  created_at timestamptz default now()
);

alter table public.prayer_requests enable row level security;

-- Anyone can submit (anon or auth)
create policy "Anyone can submit prayer request" on public.prayer_requests
  for insert with check (true);

-- Only service role (pastor admin) can read
create policy "Service role reads prayer requests" on public.prayer_requests
  for select using (auth.role() = 'service_role');

-- ============================================================
-- Donations (audit log — Payfast sends ITN)
-- ============================================================
create table if not exists public.donations (
  id uuid default gen_random_uuid() primary key,
  payfast_payment_id text unique,
  amount_gross numeric(10,2),
  recurring boolean default false,
  pf_payment_id text,
  name_first text,
  email_address text,
  created_at timestamptz default now()
);

alter table public.donations enable row level security;

create policy "Service role manages donations" on public.donations
  using (auth.role() = 'service_role');
