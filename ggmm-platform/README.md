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

## Activer l’administration (première fois)

1. Appliquer **toutes** les migrations dans `supabase/migrations/` (Dashboard SQL ou `supabase db push`).
2. Dans Supabase **Authentication → Users**, créer un utilisateur (email + mot de passe).
3. Dans `.env.local`, définir `ADMIN_BOOTSTRAP_EMAIL` avec le **même email**, plus `SUPABASE_SERVICE_ROLE_KEY` (Settings → API).
4. Aller sur `/admin/login` et se connecter → le compte reçoit automatiquement le rôle `super_admin`.
5. Gérer le reste via **Utilisateurs & rôles** (`/admin/users`) pour créer des comptes staff ou B2B.

Modules admin : `/admin/pages`, `/admin/products`, `/admin/leads`, `/admin/tenders`, `/admin/references`, `/admin/partners`, `/admin/treasury`, `/admin/reporting`.

Portail client B2B : `/portal/login` (rôle `b2b_client` + `party_id` optionnel pour les documents).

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
- **Guide utilisateur (PDF)** : [docs/GGMM-Guide-Utilisateur.pdf](docs/GGMM-Guide-Utilisateur.pdf) — regénérer avec `npm run guide:pdf`
- **Guide de formation (PDF)** : [docs/GGMM-Guide-Formation.pdf](docs/GGMM-Guide-Formation.pdf) — procédures pas à pas ; regénérer avec `npm run guide:formation:pdf`
- **Guide conception → déploiement (PDF)** : [docs/GGMM-Guide-Conception-Deploiement.pdf](docs/GGMM-Guide-Conception-Deploiement.pdf) — actions, outils, choix techniques ; `npm run guide:deploiement:pdf`

## Déploiement

- **Frontend** : Vercel, variables d'environnement Supabase
- **Backend** : Supabase (Auth, Postgres, Storage, Edge Functions)

## Types TypeScript

Après migrations locales :

```bash
npm run db:types
```

(Remplace le stub dans `src/types/database.types.ts`.)
