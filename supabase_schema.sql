-- 인하공전 마켓 (InhaTC Market) Supabase Schema
-- Supabase SQL Editor에서 실행하면 실시간 DB 연동 및 초기 샘플 데이터가 등록됩니다.

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  price_krw integer not null default 0,
  category text not null,
  seller_name text not null,
  campus_zone text not null,
  urgency_badge text,
  image_url text not null,
  created_at timestamptz not null default now()
);

alter table public.listings enable row level security;

create policy "Anyone can read listings"
  on public.listings for select using (true);

create policy "Anyone can insert listings"
  on public.listings for insert with check (true);

alter publication supabase_realtime add table public.listings;
