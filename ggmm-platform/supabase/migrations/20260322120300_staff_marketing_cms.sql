-- Staff CMS for marketing entities (admin back-office)

create policy "Staff manage tenders"
  on public.tenders for all
  using (public.is_staff())
  with check (public.is_staff());

create policy "Staff manage references"
  on public.references_portfolio for all
  using (public.is_staff())
  with check (public.is_staff());

create policy "Staff manage partners"
  on public.partners for all
  using (public.is_staff())
  with check (public.is_staff());
