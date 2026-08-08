-- Phase 3 (MVP) — trésorerie manuelle + coût produit pour marge estimée

alter table public.products
  add column if not exists unit_cost numeric(18, 2) not null default 0
  check (unit_cost >= 0);

comment on column public.products.unit_cost is 'Coût d''achat unitaire (estimation marge DG)';

create table if not exists public.treasury_accounts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  account_type text not null check (account_type in ('bank', 'cash')),
  balance numeric(18, 2) not null default 0 check (balance >= 0),
  currency text not null default 'XOF',
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

create index if not exists treasury_accounts_active_idx on public.treasury_accounts (is_active);

alter table public.treasury_accounts enable row level security;

create policy "Staff treasury all"
  on public.treasury_accounts for all
  using (public.is_staff())
  with check (public.is_staff());

create policy "Staff read treasury"
  on public.treasury_accounts for select
  using (public.is_staff());
