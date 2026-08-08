-- GGMM Digital Platform — core schema (Phases 1–3 foundation)
-- Run via: supabase db push / migration apply

-- Extensions
create extension if not exists "pgcrypto";

-- Enums
create type public.pole_type as enum ('wholesale', 'btp', 'logistics');
create type public.party_type as enum ('prospect', 'customer', 'supplier');
create type public.document_type as enum (
  'quote',
  'order',
  'delivery_note',
  'invoice',
  'credit_note'
);
create type public.document_status as enum (
  'draft',
  'sent',
  'accepted',
  'rejected',
  'confirmed',
  'preparing',
  'partially_delivered',
  'delivered',
  'invoiced',
  'paid',
  'cancelled'
);
create type public.stock_movement_type as enum (
  'in',
  'out',
  'transfer',
  'adjustment',
  'reservation',
  'release'
);
create type public.lead_type as enum ('contact', 'partnership', 'rfq');
create type public.lead_status as enum ('new', 'in_progress', 'qualified', 'closed', 'spam');
create type public.app_role as enum (
  'super_admin',
  'general_management',
  'sales_director',
  'accounting',
  'stock_manager',
  'logistics_manager',
  'sales_rep',
  'b2b_client'
);

-- Organizations & sites
create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  legal_name text,
  slug text not null unique,
  pole public.pole_type,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.warehouses (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  code text not null,
  name text not null,
  address text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (organization_id, code)
);

-- CMS (Phase 1)
create table public.pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text,
  body_md text,
  meta_description text,
  is_published boolean not null default false,
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

create table public.product_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  parent_id uuid references public.product_categories (id) on delete set null,
  sort_order int not null default 0
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  name text not null,
  description text,
  category_id uuid references public.product_categories (id) on delete set null,
  unit text not null default 'unit',
  is_public boolean not null default true,
  is_active boolean not null default true,
  track_lots boolean not null default false,
  track_expiry boolean not null default false,
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.references_portfolio (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  client_name text,
  pole public.pole_type,
  summary text,
  year int,
  image_url text,
  sort_order int not null default 0,
  is_published boolean not null default true
);

create table public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  website_url text,
  tier text check (tier in ('partner', 'key_account')),
  sort_order int not null default 0,
  is_published boolean not null default true
);

create table public.tenders (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  title text not null,
  pole public.pole_type not null default 'btp',
  summary text,
  deadline date,
  document_url text,
  status text not null default 'open' check (status in ('open', 'closed', 'awarded')),
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  lead_type public.lead_type not null,
  status public.lead_status not null default 'new',
  company_name text,
  contact_name text not null,
  email text not null,
  phone text,
  message text,
  payload jsonb not null default '{}'::jsonb,
  source_page text,
  created_at timestamptz not null default now()
);

-- CRM
create table public.parties (
  id uuid primary key default gen_random_uuid(),
  party_type public.party_type not null,
  legal_name text not null,
  trade_name text,
  tax_id text,
  email text,
  phone text,
  address text,
  customer_category text,
  credit_limit numeric(18, 2),
  assigned_sales_rep_id uuid,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.price_lists (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  currency text not null default 'XOF',
  customer_category text,
  valid_from date,
  valid_to date,
  is_active boolean not null default true
);

create table public.price_list_items (
  id uuid primary key default gen_random_uuid(),
  price_list_id uuid not null references public.price_lists (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  unit_price numeric(18, 2) not null check (unit_price >= 0),
  min_qty numeric(18, 3) not null default 1,
  unique (price_list_id, product_id)
);

-- Sales documents (polymorphic header)
create table public.documents (
  id uuid primary key default gen_random_uuid(),
  doc_type public.document_type not null,
  status public.document_status not null default 'draft',
  number text unique,
  party_id uuid references public.parties (id) on delete restrict,
  organization_id uuid references public.organizations (id) on delete restrict,
  parent_document_id uuid references public.documents (id) on delete set null,
  currency text not null default 'XOF',
  subtotal numeric(18, 2) not null default 0,
  tax_total numeric(18, 2) not null default 0,
  total numeric(18, 2) not null default 0,
  notes text,
  issued_at timestamptz,
  due_at timestamptz,
  pdf_path text,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.document_lines (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.documents (id) on delete cascade,
  product_id uuid references public.products (id) on delete restrict,
  description text not null,
  quantity numeric(18, 3) not null check (quantity > 0),
  unit_price numeric(18, 2) not null default 0,
  line_total numeric(18, 2) not null default 0,
  sort_order int not null default 0
);

create table public.document_sequences (
  doc_type public.document_type primary key,
  prefix text not null,
  next_value bigint not null default 1
);

insert into public.document_sequences (doc_type, prefix, next_value) values
  ('quote', 'DEV', 1),
  ('order', 'CMD', 1),
  ('delivery_note', 'BL', 1),
  ('invoice', 'FAC', 1),
  ('credit_note', 'AV', 1);

-- Inventory
create table public.stock_levels (
  id uuid primary key default gen_random_uuid(),
  warehouse_id uuid not null references public.warehouses (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  quantity_on_hand numeric(18, 3) not null default 0,
  quantity_reserved numeric(18, 3) not null default 0,
  min_threshold numeric(18, 3) not null default 0,
  unique (warehouse_id, product_id)
);

create table public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  warehouse_id uuid not null references public.warehouses (id) on delete restrict,
  product_id uuid not null references public.products (id) on delete restrict,
  movement_type public.stock_movement_type not null,
  quantity numeric(18, 3) not null check (quantity > 0),
  related_document_id uuid references public.documents (id) on delete set null,
  lot_code text,
  expires_at date,
  notes text,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

-- Auth profiles & RBAC
create table public.user_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  party_id uuid references public.parties (id) on delete set null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.permissions (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  description text
);

create table public.role_permissions (
  role public.app_role not null,
  permission_id uuid not null references public.permissions (id) on delete cascade,
  primary key (role, permission_id)
);

create table public.user_roles (
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.app_role not null,
  primary key (user_id, role)
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users (id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Seed permissions
insert into public.permissions (code, description) values
  ('cms:read', 'Read CMS content'),
  ('cms:write', 'Edit CMS and catalogue'),
  ('sales:quote:create', 'Create quotes'),
  ('sales:quote:approve', 'Approve quotes'),
  ('sales:order:create', 'Create orders'),
  ('inventory:read', 'View stock'),
  ('inventory:write', 'Stock movements and transfers'),
  ('finance:read', 'View financial data'),
  ('finance:write', 'Record payments and treasury'),
  ('logistics:read', 'View logistics'),
  ('logistics:write', 'Manage deliveries'),
  ('btp:read', 'View BTP projects'),
  ('btp:write', 'Manage BTP projects and tenders'),
  ('reporting:executive', 'Executive dashboard');

-- Indexes
create index idx_products_category on public.products (category_id);
create index idx_documents_party on public.documents (party_id, doc_type, status);
create index idx_stock_movements_product on public.stock_movements (product_id, created_at desc);
create index idx_leads_type_status on public.leads (lead_type, status, created_at desc);

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger organizations_updated_at before update on public.organizations
  for each row execute function public.set_updated_at();
create trigger products_updated_at before update on public.products
  for each row execute function public.set_updated_at();
create trigger parties_updated_at before update on public.parties
  for each row execute function public.set_updated_at();
create trigger documents_updated_at before update on public.documents
  for each row execute function public.set_updated_at();
