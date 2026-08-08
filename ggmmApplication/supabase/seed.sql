-- Phase 1 seed content (optional local/dev)
insert into public.product_categories (slug, name, sort_order) values
  ('detergents', 'Détergents', 1),
  ('cosmetiques', 'Cosmétiques', 2),
  ('parfums', 'Parfums', 3);

insert into public.pages (slug, title, subtitle, body_md, is_published, published_at) values
  (
    'about',
    'À propos de GGMM',
    'Valeurs, historique et vision',
    'GGMM est un groupe multi-pôles au service du commerce de gros, du BTP et de la logistique.',
    true,
    now()
  ),
  (
    'poles',
    'Nos pôles d''activité',
    'Commerce de gros · BTP · Logistique',
    'Trois expertises complémentaires pour répondre aux besoins de nos partenaires.',
    true,
    now()
  );

insert into public.products (sku, name, description, category_id, is_public, is_active) values
  (
    'DET-001',
    'Détergent multi-surfaces pro',
    'Format professionnel — demande de tarif selon volume.',
    (select id from public.product_categories where slug = 'detergents'),
    true,
    true
  ),
  (
    'COS-001',
    'Gamme soins corporels',
    'Cosmétiques distribution — catalogue sur demande.',
    (select id from public.product_categories where slug = 'cosmetiques'),
    true,
    true
  );

insert into public.tenders (reference_code, title, pole, summary, deadline, status, is_published) values
  (
    'AO-2026-001',
    'Fourniture équipements chantier — région Abidjan',
    'btp',
    'Appel d''offres ouvert aux entreprises qualifiées.',
    (current_date + interval '30 days')::date,
    'open',
    true
  );
