-- LinkPitch Global Cloud Database Schema (Supabase PostgreSQL — Free Tier, Zero Credit Card)
-- Run this once inside Supabase Dashboard -> SQL Editor -> New Query -> Run

create table if not exists public.creators (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  handle text not null unique,
  photo_url text default '',
  niche text not null,
  city text not null,
  country text not null,
  bio text not null,
  followers text not null,
  eng text not null,
  rate text not null,
  story text default '',
  yt text default '',
  ig text default '',
  contact text not null,
  plan text not null default 'free' check (plan in ('free', 'pro', 'featured')),
  grad_a text default '#059669',
  grad_b text default '#0f172a',
  created_at timestamptz not null default now()
);

create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  brand text not null,
  budget text not null,
  niche text not null,
  loc text not null,
  brief text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  creator_handle text not null,
  brand text not null,
  budget text not null,
  contact text not null,
  msg text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  text text not null,
  stars integer not null check (stars between 1 and 5),
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  plan text not null,
  amount integer not null,
  method text not null,
  ref text not null,
  status text not null default 'pending_verification',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.creators enable row level security;
alter table public.campaigns enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;
alter table public.payments enable row level security;

-- Public read policies (creators, campaigns, reviews are public)
create policy "Public read creators" on public.creators for select using (true);
create policy "Public read campaigns" on public.campaigns for select using (true);
create policy "Public read reviews" on public.reviews for select using (true);

-- Public self-serve insert policies (no sensitive reads allowed on bookings/payments!)
create policy "Public insert creators" on public.creators for insert with check (true);
create policy "Public insert campaigns" on public.campaigns for insert with check (true);
create policy "Public insert bookings" on public.bookings for insert with check (true);
create policy "Public insert reviews" on public.reviews for insert with check (true);
create policy "Public insert payments" on public.payments for insert with check (true);

-- Optional: Create a public storage bucket named "creator-avatars" in Supabase Storage
-- (Storage -> New Bucket -> Name: creator-avatars -> Public bucket: ON)
-- so real creators can upload their own profile photos directly!
-- Then allow public read & upload on that bucket:
drop policy if exists "Public read creator-avatars" on storage.objects;
drop policy if exists "Public upload creator-avatars" on storage.objects;
create policy "Public read creator-avatars"
  on storage.objects for select
  using (bucket_id = 'creator-avatars');
create policy "Public upload creator-avatars"
  on storage.objects for insert
  with check (bucket_id = 'creator-avatars');
