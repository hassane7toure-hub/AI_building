# Design system GGMM

Deux expériences visuelles dans une même codebase Next.js :

1. **Marketing (premium)** — site institutionnel, catalogue public, confiance & marque  
2. **ERP (productivité)** — back-office, portail B2B, densité d'information

## Marketing — tokens

Définis dans [`src/app/globals.css`](../src/app/globals.css) (`:root`).

| Token | Valeur | Usage |
|-------|--------|--------|
| `--background` | `#f7f5f2` | Fond warm off-white |
| `--primary` | `#0f1729` | Navy GGMM, titres, header/footer |
| `--accent` | `#b8956a` | Or discret, eyebrow, accents |
| `--muted-foreground` | `#5a616e` | Corps de texte secondaire |
| `--radius` | `0.75rem` | Cartes, boutons arrondis |

**Typographie**

- Sans : Plus Jakarta Sans (`--font-jakarta`) — UI, formulaires, nav  
- Display : Cormorant Garamond (`--font-display`) — H1–H3, chiffres stats  

**Motifs**

- Classe `.ggmm-gradient` — hero accueil  
- `SectionHeading` — eyebrow uppercase or + titre serif  

**Composants**

- shadcn-style : `Button`, `Card`, `Input`, `Label`, `Textarea` dans `src/components/ui/`  
- Chrome : `SiteHeader`, `SiteFooter` dans `src/components/marketing/site-chrome.tsx`  

## ERP — tokens

Classe wrapper **`.theme-erp`** sur `(admin)` et `(b2b)` :

- Fond `#f1f5f9`, primary `#1e293b`, accent action `#2563eb`  
- `--radius: 0.5rem` — tables, formulaires compacts  

## Maquettes wireframe (Phase 1)

### Accueil `/`

```
┌─────────────────────────────────────────────────────────┐
│ LOGO GGMM          Nav…          [RFQ] [Partenariat]     │
├─────────────────────────────────────────────────────────┤
│  EYEBROW                    │  ┌─ Commerce de gros ─┐   │
│  H1 accroche                │  ├─ BTP ─────────────┤   │
│  Intro + [Catalogue][RFQ]   │  └─ Logistique ──────┘   │
├─────────────────────────────────────────────────────────┤
│  Références | Partenaires | Appels d'offres (3 tuiles)  │
└─────────────────────────────────────────────────────────┘
```

**Implémenté** : [`src/app/(marketing)/page.tsx`](../src/app/(marketing)/page.tsx)

### Catalogue `/catalogue`

- Grille 3 colonnes : SKU, titre, description, badge « Prix : sur demande »  
- CTA bas de page → `/demande-devis`  

**Implémenté** : [`src/app/(marketing)/catalogue/page.tsx`](../src/app/(marketing)/catalogue/page.tsx)

### RFQ `/demande-devis`

```
┌──────────────────────┬──────────────────────────────────┐
│ SectionHeading RFQ   │  Form: nom, email, entreprise,   │
│  (texte confiance)   │  produits*, volume, détails*     │
│                      │  [Envoyer la RFQ]                │
└──────────────────────┴──────────────────────────────────┘
```

**Implémenté** : [`src/app/(marketing)/demande-devis/page.tsx`](../src/app/(marketing)/demande-devis/page.tsx) + `RfqForm`

## Règles UX

| Zone | Densité | Navigation |
|------|---------|------------|
| Marketing | Aérée, max-width 1080px | Sticky header, footer navy |
| ERP | Tables, filtres, sidebar *(Phase 2)* | Fil d'Ariane, raccourcis clavier *(Phase 2)* |

## Assets à fournir par GGMM

- Logo SVG + favicon  
- Photos pôles / références  
- Palette finale (ajuster `--accent` si charte existante)  
- Iconographie filiales  

## Prochaines étapes design

1. Fiche produit dédiée  
2. Sidebar admin + design tokens ERP complets (DataTable)  
3. Portail B2B : dashboard client + liste commandes  
