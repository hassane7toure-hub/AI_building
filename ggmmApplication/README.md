# GGMM Digital Platform

Plateforme Next.js + Supabase pour GGMM : site institutionnel (Phase 1), portail B2B et ERP (Phases 2–3).

## Prérequis

- [Node.js](https://nodejs.org/) 20+
- [Supabase CLI](https://supabase.com/docs/guides/cli) (optionnel, pour migrations locales)
- Projet Supabase (cloud ou local)

## Démarrage

```bash
cd ggmm-platform
cp .env.example .env.local
# Renseigner NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY

npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Base de données

Appliquer les migrations :

```bash
supabase link --project-ref YOUR_REF
supabase db push
# ou en local :
supabase start
supabase db reset   # migrations + seed.sql si configuré
```

Fichiers :

- [`supabase/migrations/20260322120000_core_schema.sql`](supabase/migrations/20260322120000_core_schema.sql) — schéma noyau
- [`supabase/migrations/20260322120100_rls_policies.sql`](supabase/migrations/20260322120100_rls_policies.sql) — RLS
- [`supabase/seed.sql`](supabase/seed.sql) — données de démo Phase 1

## Structure de l'app

| Route group | Chemin | Usage |
|-------------|--------|--------|
| `(marketing)` | `/`, `/catalogue`, `/contact`, … | Site public Phase 1 |
| `(b2b)` | `/portal` | Portail client Phase 2 |
| `(admin)` | `/admin` | Back-office |

Documentation détaillée :

- [Phase 1 — backlog](docs/phase1-backlog.md)
- [Design system](docs/design-system.md)
- [Phase 2 — workflows commerciaux](docs/phase2-workflows.md)
- [Phase 3 — modules ERP & DG](docs/phase3-modules.md)

## Déploiement

- **Frontend** : Vercel, variables d'environnement Supabase
- **Backend** : Supabase (Auth, Postgres, Storage, Edge Functions)

## Types TypeScript

Après migrations locales :

```bash
npm run db:types
```

(Remplace le stub dans `src/types/database.types.ts`.)
