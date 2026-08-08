# Mise en place Supabase — GGMM (pas à pas)

Guide pour créer le projet cloud, appliquer le schéma, puis générer **admin** + **client B2B de test**.

## Étape 1 — Créer le projet Supabase

1. Ouvrez [https://supabase.com/dashboard](https://supabase.com/dashboard) et connectez-vous.
2. **New project** → nommez-le (ex. `ggmm-production` ou `ggmm-dev`).
3. Choisissez une région proche (ex. Europe ou la plus adaptée à la Guinée).
4. Notez le **mot de passe base de données** (conservé pour vous).

Attendez la fin du provisionnement (~2 min).

## Étape 2 — Récupérer les clés API

Dans le projet : **Project Settings** → **API**

| Variable | Où la copier |
|----------|----------------|
| `NEXT_PUBLIC_SUPABASE_URL` | **Project URL** (ex. `https://abcdefgh.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | **anon** / **publishable** key |
| `SUPABASE_SERVICE_ROLE_KEY` | **service_role** / **secret** key (ne jamais exposer côté navigateur) |

Collez-les dans `ggmmApplication/.env.local` :

```env
NEXT_PUBLIC_SUPABASE_URL=https://VOTRE_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

> **Important** : l’URL doit se terminer par `.supabase.co` avec un identifiant de projet (pas un nom libre comme `ggmm_app`).

## Étape 3 — Appliquer le schéma (SQL Editor)

Sans CLI Supabase installée, utilisez le **SQL Editor** du dashboard.

1. **SQL Editor** → **New query**
2. Exécutez **dans l’ordre**, chaque fichier du dossier `supabase/migrations/` :
   - `20260322120000_core_schema.sql`
   - `20260322120100_rls_policies.sql`
   - `20260322120200_document_numbering.sql` (si présent)
3. Puis exécutez `supabase/seed.sql` (produits et pages de démo).
4. Exécutez `supabase/migrations/20260322120300_phase3_kpi_foundation.sql` (trésorerie + coûts produits pour le tableau DG).

En cas d’erreur « already exists », les objets sont déjà créés — passez à la suite.

### Auth (recommandé)

**Authentication** → **Providers** → **Email** : laissez activé.  
Pour les tests locaux : **Authentication** → **Settings** → désactivez **Confirm email** (optionnel, le script de démo confirme les emails côté admin).

**URL Configuration** :

- Site URL : `http://localhost:3000`
- Redirect URLs : `http://localhost:3000/**`

## Étape 4 — Comptes démo (admin + B2B)

À la racine du projet :

```bash
npm install
node scripts/setup-demo-users.mjs
```

Le script :

- crée (ou retrouve) **admin@ggmm.local** avec rôle `super_admin`
- crée **client@ggmm.local** avec rôle `b2b_client`
- crée une fiche **parties** (client), lie `user_profiles.party_id`
- crée une **liste de prix** `LIST-RETAIL-DEMO` et des prix sur les SKU du seed

Mots de passe par défaut (à changer en prod) :

| Compte | Mot de passe |
|--------|----------------|
| admin@ggmm.local | `GgmmAdmin2026!` |
| client@ggmm.local | `GgmmClient2026!` |

Personnaliser :

```bash
set DEMO_ADMIN_EMAIL=votre@email.com
set DEMO_ADMIN_PASSWORD=VotreMotDePasse
node scripts/setup-demo-users.mjs
```

(PowerShell : `$env:DEMO_ADMIN_EMAIL="..."`)

## Étape 5 — Tester dans le navigateur

```bash
npm run dev
```

| Espace | URL |
|--------|-----|
| Admin (Phase 2–3 staff) | [http://localhost:3000/admin/login](http://localhost:3000/admin/login) |
| Portail B2B (Phase 2 client) | [http://localhost:3000/portal/login](http://localhost:3000/portal/login) |
| Tableau direction (Phase 3) | [http://localhost:3000/admin/dashboard](http://localhost:3000/admin/dashboard) (après login admin) |

## Dépannage

| Symptôme | Cause probable | Action |
|----------|----------------|--------|
| « Identifiants incorrects » | Mauvaise URL/clé ou user absent | Vérifier `.env.local`, relancer le script |
| « Accès refusé — rôle staff » | Pas de ligne dans `user_roles` | Relancer `setup-demo-users.mjs` |
| Portail sans prix | Pas de `party_id` ou mauvaise catégorie | Vérifier `user_profiles` + `customer_category` = `retailer` |
| Formulaires contact échouent | RLS ou table `leads` absente | Refaire migrations + seed |
| Erreur réseau Supabase | URL invalide | Corriger l’URL dans Settings → API |

## Option — Supabase CLI (plus tard)

```bash
npm install -g supabase
supabase login
supabase link --project-ref VOTRE_REF
supabase db push
```

Puis `node scripts/setup-demo-users.mjs` comme à l’étape 4.
