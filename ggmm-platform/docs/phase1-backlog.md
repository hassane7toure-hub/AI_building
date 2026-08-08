# Phase 1 — Backlog produit (user stories)

Objectif : présence digitale premium + capture de leads + CMS/catalogue réutilisable en Phase 2.

## Épics

### E1 — Site institutionnel

| ID | Story | Critères d'acceptation |
|----|--------|-------------------------|
| P1-01 | Visiteur — page d'accueil | Hero GGMM, 3 pôles, CTA catalogue + RFQ ; responsive |
| P1-02 | Visiteur — à propos | Contenu CMS (`pages.slug=about`), SEO meta |
| P1-03 | Visiteur — pôles d'activité | Ancres gros / BTP / logistique, textes éditables (CMS ou statique V1) |
| P1-04 | Visiteur — références | Liste `references_portfolio` publiées |
| P1-05 | Visiteur — partenaires | Liste `partners` avec tier partner / key_account |

**Implémenté (V1)** : routes `(marketing)` — `/`, `/about`, `/poles`, `/references`, `/partenaires`.

### E2 — Catalogue public

| ID | Story | Critères d'acceptation |
|----|--------|-------------------------|
| P1-06 | Visiteur — catalogue | Produits `is_public` + catégories ; pas de prix public (libellé « sur demande ») |
| P1-07 | Visiteur — fiche produit | *(Phase 1.1)* URL `/catalogue/[sku]`, image Storage, CTA RFQ pré-rempli |
| P1-08 | Admin — CRUD produits | *(Phase 1.1)* Écran admin : SKU, nom, catégorie, image, actif/public |

**Implémenté (V1)** : `/catalogue` (liste). Admin CRUD à brancher sur `(admin)`.

### E3 — Appels d'offres

| ID | Story | Critères d'acceptation |
|----|--------|-------------------------|
| P1-09 | Visiteur — liste AO | Tableau `tenders` publiés, statut, échéance |
| P1-10 | Visiteur — document AO | Lien PDF Storage ou « sur demande » |
| P1-11 | Admin — publier AO | CRUD `tenders`, upload PDF bucket `tenders` |

**Implémenté (V1)** : `/appels-offres`.

### E4 — Formulaires & leads

| ID | Story | Critères d'acceptation |
|----|--------|-------------------------|
| P1-12 | Visiteur — contact | Validation Zod, insert `leads` type `contact`, message succès |
| P1-13 | Visiteur — RFQ | Champs produits + volume, type `rfq`, payload JSON |
| P1-14 | Visiteur — partenariat | Type `partnership`, type partenaire dans payload |
| P1-15 | Staff — traiter leads | *(Phase 1.1)* Liste admin, statuts `new` → `qualified` |

**Implémenté (V1)** : Server Actions [`src/lib/actions/leads.ts`](../src/lib/actions/leads.ts), pages `/contact`, `/demande-devis`, `/partenariat`.

### E5 — CMS léger

| ID | Story | Critères d'acceptation |
|----|--------|-------------------------|
| P1-16 | Admin — pages | Édition markdown `pages`, publication |
| P1-17 | Admin — médias | Upload images catalogue / références (Storage) |
| P1-18 | SEO | `metadata` Next par page, sitemap.xml *(Phase 1.1)* |

### E6 — Non-fonctionnel

| ID | Story | Critères |
|----|--------|----------|
| P1-19 | Performance | LCP < 2.5s sur accueil (Vercel + images optimisées) |
| P1-20 | Accessibilité | Focus visible, labels formulaires, lang="fr" |
| P1-21 | Sécurité | RLS leads : insert public, read staff only |

## Definition of Done Phase 1

- [x] Arborescence marketing et formulaires connectés à Supabase
- [ ] Supabase projet configuré + migrations appliquées + seed
- [ ] Admin CMS minimal (pages + produits + leads)
- [ ] Contenu réel GGMM (textes, logos, PDF AO)
- [ ] Déployé sur Vercel + domaine GGMM

## Sprint suggéré (2 semaines)

1. Config Supabase + déploiement + seed  
2. Admin leads + produits  
3. Fiches produit + SEO + contenu métier  
4. Recette UAT + formation marketing  
