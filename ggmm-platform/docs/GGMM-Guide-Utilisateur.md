# Guide utilisateur — Plateforme GGMM Digital

**Version :** 1.0 · **Date :** mars 2026  
**Public :** tous les profils (site public, portail B2B, back-office)

---

## 1. Présentation

La plateforme GGMM regroupe :

- le **site institutionnel** (présentation, catalogue, appels d’offres, formulaires) ;
- le **portail client B2B** (documents commerciaux liés au compte client) ;
- le **back-office admin** (contenu, catalogue, leads, trésorerie, reporting).

**Adresses utiles (exemple local) :**

| Zone | URL |
|------|-----|
| Site public | `/` |
| Catalogue | `/catalogue` |
| Demande de prix (RFQ) | `/demande-devis` |
| Contact | `/contact` |
| Partenariat | `/partenariat` |
| Connexion admin | `/admin/login` |
| Back-office | `/admin` |
| Connexion B2B | `/portal/login` |
| Portail client | `/portal` |

---

## 2. Rôles et périmètre

| Rôle (technique) | Intitulé | Accès principal |
|------------------|----------|-----------------|
| *(aucun)* | **Visiteur** | Site public, formulaires |
| `b2b_client` | **Client professionnel** | Portail B2B + catalogue public |
| `sales_rep` | **Commercial** | Admin (sans gestion des utilisateurs) |
| `stock_manager` | **Responsable stock** | Admin (stocks à venir Phase 2) |
| `logistics_manager` | **Responsable logistique** | Admin + logistique (Phase 3) |
| `sales_director` | **Direction commerciale** | Admin + pilotage ventes |
| `accounting` | **Comptabilité / Finance** | Admin + trésorerie / reporting |
| `general_management` | **Direction générale** | Admin + reporting DG |
| `super_admin` | **Super administrateur** | **Tout** + utilisateurs & rôles |

Les rôles **staff** (`sales_rep` à `general_management` + `super_admin`) accèdent au back-office après connexion sur `/admin/login`.

---

## 3. Visiteur (public)

**Qui :** toute personne sans compte.

**Actions possibles :**

- Consulter accueil, à propos, pôles d’activité, références, partenaires.
- Parcourir le **catalogue** (prix affichés « sur demande »).
- Voir les **appels d’offres** ouverts.
- Envoyer : **contact**, **demande de prix (RFQ)**, **demande de partenariat**.

**Bonnes pratiques :**

- RFQ : indiquer produits, volumes estimés et coordonnées complètes.
- Pour un suivi commercial, mentionner le nom de l’entreprise.

---

## 4. Client B2B (`b2b_client`)

**Connexion :** `/portal/login` (email + mot de passe fournis par GGMM).

**Après connexion (`/portal`) :**

- Accès au **catalogue** public et lien **nouvelle demande de prix**.
- Liste **Mes documents** (devis, commandes, factures…) **si** le compte est rattaché à une fiche client (`party_id`).

**Si le message « compte non rattaché » s’affiche :**

- Contacter GGMM ; un administrateur doit lier votre utilisateur à la fiche **client** dans la base.

**Limites actuelles (Phase 2+) :** commande en ligne et tarifs personnalisés selon profil — en extension ; le portail affiche déjà les documents autorisés par la sécurité (RLS).

---

## 5. Commercial (`sales_rep`)

**Connexion :** `/admin/login`.

**Modules accessibles :**

- Tableau de bord, **Leads / RFQ** (traiter les demandes : statuts `new`, `in_progress`, `qualified`, `closed`, `spam`).
- Consultation catalogue / produits (selon besoin), appels d’offres, références, partenaires (lecture/édition selon politique interne GGMM).

**Workflow leads recommandé :**

1. `new` → prise en charge → `in_progress`
2. Qualification → `qualified` ou clôture → `closed`
3. Spam → `spam`

**Non accessible :** menu **Utilisateurs & rôles** (réservé super admin).

---

## 6. Responsable stock (`stock_manager`)

**Connexion :** `/admin/login`.

**Usage actuel :** même back-office Phase 1 (produits, leads).  
**Phase 2 :** mouvements de stock, réservations commandes, seuils d’alerte, inventaires.

**Préparation :** maintenir les **fiches produits** à jour (SKU, actif/public, coût unitaire pour marges).

---

## 7. Responsable logistique (`logistics_manager`)

**Connexion :** `/admin/login`.

**Phase 1 :** consultation reporting, coordination avec leads et AO.  
**Phase 3 :** planification livraisons, flotte, statuts BL.

---

## 8. Direction commerciale (`sales_director`)

**Connexion :** `/admin/login`.

**Périmètre :** supervision **leads**, **appels d’offres**, **partenaires**, **références**, **catalogue** ; préparation Phase 2 (devis, commandes, validation).

**Reporting :** `/admin/reporting` — indicateurs synthétiques (leads, produits, CA factures enregistrées, trésorerie saisie).

---

## 9. Comptabilité / Finance (`accounting`)

**Connexion :** `/admin/login`.

**Modules clés :**

- **Trésorerie** (`/admin/treasury`) : comptes banque et caisse, soldes manuels (XOF).
- **Reporting DG** : créances / CA selon factures saisies dans le système (évolution Phase 2–3).

**Bonnes pratiques :** mettre à jour les soldes après rapprochement ; ne pas partager les identifiants admin.

---

## 10. Direction générale (`general_management`)

**Connexion :** `/admin/login`.

**Focus :**

- **Tableau de bord** `/admin` — vue d’ensemble (leads, produits, AO, pages).
- **Reporting DG** `/admin/reporting` — KPI pour pilotage.

**Phase 3 :** tableau de bord enrichi (marges, logistique, BTP).

---

## 11. Super administrateur (`super_admin`)

**Connexion :** `/admin/login`.

**Périmètre exclusif :**

- **Utilisateurs & rôles** (`/admin/users`) :
  - créer un utilisateur (email, mot de passe temporaire, rôle) ;
  - assigner un rôle à un UUID utilisateur ;
  - liste des profils et rôles.

**Tous les autres modules admin** (identiques aux autres rôles staff) :

| Module | Chemin | Actions |
|--------|--------|---------|
| Pages & contenu | `/admin/pages` | CRUD pages CMS (markdown, publication) |
| Produits | `/admin/products` | CRUD produits, catégories, coûts |
| Leads / RFQ | `/admin/leads` | Lecture, changement de statut |
| Appels d’offres | `/admin/tenders` | CRUD AO, PDF, publication |
| Références | `/admin/references` | CRUD réalisations |
| Partenaires | `/admin/partners` | CRUD partenaires / grands comptes |
| Trésorerie | `/admin/treasury` | Comptes banque/caisse |
| Reporting | `/admin/reporting` | KPI direction |

**Création / reset du compte admin technique :**

```bash
cd ggmm-platform
npm run setup:admin
```

Variables dans `.env.local` : `ADMIN_BOOTSTRAP_EMAIL`, `ADMIN_BOOTSTRAP_PASSWORD`, `SUPABASE_SERVICE_ROLE_KEY`.

**Sécurité super admin :**

- Ne jamais committer `.env.local`.
- Régénérer les clés Supabase en cas de fuite.
- Attribuer `super_admin` uniquement aux personnes de confiance.
- Créer des comptes **staff** avec rôles limités pour le quotidien.

---

## 12. Matrice des permissions (référence système)

Permissions en base (extrait) :

- `cms:read` / `cms:write` — contenu et catalogue  
- `sales:quote:create` / `sales:quote:approve` / `sales:order:create` — cycle commercial (Phase 2)  
- `inventory:read` / `inventory:write` — stock  
- `finance:read` / `finance:write` — finance et trésorerie  
- `logistics:read` / `logistics:write` — logistique  
- `btp:read` / `btp:write` — projets BTP  
- `reporting:executive` — tableau DG  

L’application filtre aujourd’hui surtout **staff vs B2B vs public** ; l’affinement par permission métier se renforce aux Phases 2 et 3.

---

## 13. Dépannage

| Problème | Solution |
|----------|----------|
| « Identifiants incorrects » admin | Vérifier email/mot de passe Supabase ; lancer `npm run setup:admin` |
| Admin sans menu Utilisateurs | Normal si rôle ≠ `super_admin` |
| Catalogue vide | Appliquer migrations Supabase + seed ou ajouter produits dans `/admin/products` |
| Formulaire contact/RFQ en échec | Vérifier clés `NEXT_PUBLIC_SUPABASE_*` et RLS table `leads` |
| Portail B2B sans documents | Rôle `b2b_client` + `party_id` sur le profil utilisateur |
| Trésorerie indisponible | Appliquer migration `20260322120400_phase3_kpi_foundation.sql` |

**Support technique interne :** référent IT GGMM + documentation `README.md` et dossier `docs/` du projet.

---

## 14. Glossaire

- **RFQ** : Request for Quotation — demande de prix.  
- **AO** : appel d’offres.  
- **Lead** : contact entrant (contact, partenariat ou RFQ).  
- **RLS** : Row Level Security — chaque utilisateur ne voit que les données autorisées.  
- **Party** : fiche client / fournisseur / prospect en base.

---

*Document généré pour GGMM Digital Platform — usage interne et formation utilisateurs.*
