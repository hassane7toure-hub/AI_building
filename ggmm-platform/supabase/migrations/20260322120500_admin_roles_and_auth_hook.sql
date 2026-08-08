-- Admin role management + profile on signup

create policy "Super admin manage user roles"
  on public.user_roles for all
  using (public.has_role('super_admin'))
  with check (public.has_role('super_admin'));

create policy "Staff insert profiles"
  on public.user_profiles for insert
  with check (public.is_staff() or auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.user_profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.email)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
