-- RLS policies — GGMM Digital Platform

alter table public.organizations enable row level security;
alter table public.warehouses enable row level security;
alter table public.pages enable row level security;
alter table public.product_categories enable row level security;
alter table public.products enable row level security;
alter table public.references_portfolio enable row level security;
alter table public.partners enable row level security;
alter table public.tenders enable row level security;
alter table public.leads enable row level security;
alter table public.parties enable row level security;
alter table public.price_lists enable row level security;
alter table public.price_list_items enable row level security;
alter table public.documents enable row level security;
alter table public.document_lines enable row level security;
alter table public.stock_levels enable row level security;
alter table public.stock_movements enable row level security;
alter table public.user_profiles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.user_roles enable row level security;
alter table public.audit_logs enable row level security;

-- Helpers
create or replace function public.has_role(check_role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles ur
    where ur.user_id = auth.uid() and ur.role = check_role
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles ur
    where ur.user_id = auth.uid()
      and ur.role in (
        'super_admin',
        'general_management',
        'sales_director',
        'accounting',
        'stock_manager',
        'logistics_manager',
        'sales_rep'
      )
  );
$$;

create or replace function public.current_party_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select party_id from public.user_profiles where id = auth.uid();
$$;

-- Public read: marketing catalogue & CMS
create policy "Public read published pages"
  on public.pages for select
  using (is_published = true);

create policy "Public read active categories"
  on public.product_categories for select
  using (true);

create policy "Public read public products"
  on public.products for select
  using (is_public = true and is_active = true);

create policy "Public read published references"
  on public.references_portfolio for select
  using (is_published = true);

create policy "Public read published partners"
  on public.partners for select
  using (is_published = true);

create policy "Public read open tenders"
  on public.tenders for select
  using (is_published = true and status = 'open');

create policy "Anyone can submit leads"
  on public.leads for insert
  with check (true);

-- Staff CMS
create policy "Staff manage pages"
  on public.pages for all
  using (public.is_staff())
  with check (public.is_staff());

create policy "Staff manage products"
  on public.products for all
  using (public.is_staff())
  with check (public.is_staff());

create policy "Staff manage categories"
  on public.product_categories for all
  using (public.is_staff())
  with check (public.is_staff());

create policy "Staff read leads"
  on public.leads for select
  using (public.is_staff());

create policy "Staff update leads"
  on public.leads for update
  using (public.is_staff())
  with check (public.is_staff());

-- B2B: own party documents
create policy "B2B read own documents"
  on public.documents for select
  using (
    public.is_staff()
    or (
      public.has_role('b2b_client')
      and party_id = public.current_party_id()
    )
  );

create policy "Staff manage documents"
  on public.documents for all
  using (public.is_staff())
  with check (public.is_staff());

create policy "Document lines follow document access"
  on public.document_lines for select
  using (
    exists (
      select 1 from public.documents d
      where d.id = document_id
        and (
          public.is_staff()
          or (public.has_role('b2b_client') and d.party_id = public.current_party_id())
        )
    )
  );

create policy "Staff manage document lines"
  on public.document_lines for all
  using (public.is_staff())
  with check (public.is_staff());

-- Inventory: staff only (B2B sees availability via API/views later)
create policy "Staff inventory read"
  on public.stock_levels for select
  using (public.is_staff());

create policy "Staff inventory write"
  on public.stock_levels for all
  using (public.is_staff())
  with check (public.is_staff());

create policy "Staff stock movements"
  on public.stock_movements for all
  using (public.is_staff())
  with check (public.is_staff());

-- Profiles
create policy "Users read own profile"
  on public.user_profiles for select
  using (auth.uid() = id or public.is_staff());

create policy "Users update own profile"
  on public.user_profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Staff manage profiles"
  on public.user_profiles for all
  using (public.has_role('super_admin'))
  with check (public.has_role('super_admin'));

-- Parties: staff + B2B own record
create policy "Staff parties all"
  on public.parties for all
  using (public.is_staff())
  with check (public.is_staff());

create policy "B2B read own party"
  on public.parties for select
  using (public.has_role('b2b_client') and id = public.current_party_id());

-- Price lists: staff; B2B read assigned list only (via join in app — base policy staff)
create policy "Staff price lists"
  on public.price_lists for all
  using (public.is_staff())
  with check (public.is_staff());

create policy "Staff price list items"
  on public.price_list_items for all
  using (public.is_staff())
  with check (public.is_staff());

-- Audit: staff read, system insert via service role
create policy "Staff read audit"
  on public.audit_logs for select
  using (public.is_staff());

-- Permissions catalog readable by authenticated staff
create policy "Staff read permissions"
  on public.permissions for select
  using (public.is_staff());

create policy "Super admin role permissions"
  on public.role_permissions for select
  using (public.is_staff());

create policy "Users read own roles"
  on public.user_roles for select
  using (auth.uid() = user_id or public.has_role('super_admin'));
