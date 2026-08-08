---
title: Guide utilisateur Admin — Plateforme GGMM
author: Global Guinée Moderne Multiservices (GGMM)
date: Août 2026
---

# Guide utilisateur Admin  
## Plateforme web GGMM — Back-office

**Global Guinée Moderne Multiservices SARL**  
Version 1.0 — Août 2026

---

## 1. Introduction

Ce document s’adresse aux **utilisateurs staff** (direction, commercial, marketing, stock, comptabilité) de la plateforme digitale GGMM. Il décrit comment se connecter, naviguer dans le back-office et utiliser les modules disponibles selon les **phases 1 à 3** du plan d’architecture.

### 1.1 Périmètre

| Zone | URL | Public |
|------|-----|--------|
| Site institutionnel | `/` | Visiteurs |
| Back-office Admin | `/admin` | Staff uniquement |
| Portail client B2B | `/portal` | Clients professionnels |
| Tableau Direction | `/admin/dashboard` | Staff autorisé |

### 1.2 Prérequis

- Navigateur récent (Chrome, Edge, Firefox).
- Compte **Supabase Auth** avec un **rôle staff** assigné dans la base.
- Variables d’environnement Supabase configurées sur l’application (voir `docs/setup-supabase-fr.md`).

---

## 2. Connexion et sécurité

### 2.1 Accéder à l’administration

1. Ouvrez l’URL de l’application (ex. `https://votre-domaine.com/admin/login` ou en local `http://localhost:3000/admin/login`).
2. Saisissez **email** et **mot de passe** du compte staff.
3. Après validation, vous êtes redirigé vers **`/admin`** (vue d’ensemble).

### 2.2 Rôles staff acceptés

Seuls les utilisateurs possédant l’un des rôles suivants dans la table `user_roles` accèdent au back-office :

- `super_admin`
- `general_management` (direction générale)
- `sales_director` (direction commerciale)
- `accounting` (comptabilité)
- `stock_manager` (responsable stock)
- `logistics_manager` (logistique)
- `sales_rep` (commercial)

Si le compte existe mais **sans rôle staff**, le message **« Accès refusé — rôle staff requis »** s’affiche.

### 2.3 Déconnexion

Dans l’en-tête Admin, cliquez sur **Déconnexion**. Vous revenez au site public.

### 2.4 Bonnes pratiques

- Ne partagez pas le mot de passe du compte `super_admin`.
- En production, utilisez des mots de passe forts et désactivez les comptes inactifs dans Supabase.
- La clé **service_role** Supabase ne doit **jamais** être utilisée dans le navigateur.

---

## 3. Navigation dans le back-office

Après connexion, le menu horizontal permet d’accéder aux modules :

| Menu | Chemin | Description |
|------|--------|-------------|
| Vue d’ensemble | `/admin` | Tableau de bord opérationnel (compteurs) |
| Tableau DG | `/admin/dashboard` | KPI direction (CA, finance, stock, logistique) |
| Leads & RFQ | `/admin/leads` | Demandes contact, devis, partenariat |
| Catalogue | `/admin/products` | Produits du site public |
| Pages CMS | `/admin/pages` | Contenu éditorial (markdown) |
| Appels d’offres | `/admin/tenders` | Liste des AO publiés |
| Ventes (Phase 2) | `/admin/sales` | Documents commerciaux |
| Stocks | `/admin/stock` | Niveaux par entrepôt |

Le lien **Site public** ouvre le site visiteur dans le même navigateur.

---

## 4. Vue d’ensemble (`/admin`)

La page d’accueil Admin affiche des **tuiles récapitulatives** :

- **Leads à traiter** — statut `new`
- **Produits actifs**
- **Appels d’offres ouverts**
- **Commandes en cours** (documents type `order`)

Cliquez sur une tuile pour ouvrir le module correspondant.

Un rappel des **phases 1 à 3** du projet y est également présenté (présence digitale, B2B/commercial, ERP).

---

## 5. Leads & RFQ (`/admin/leads`)

### 5.1 Origine des leads

Les leads sont créés automatiquement lorsque un visiteur envoie :

| Formulaire site | Type en base | Page source |
|-----------------|--------------|-------------|
| Contact | `contact` | `/contact` |
| Demande de prix | `rfq` | `/demande-devis` |
| Partenariat | `partnership` | `/partenariat` |

### 5.2 Qualification

Pour chaque ligne du tableau :

1. Vérifiez **date**, **type**, **contact**, **email**, **entreprise**.
2. Modifiez le **statut** via la liste déroulante :
   - `new` — nouveau
   - `in_progress` — en cours de traitement
   - `qualified` — qualifié (piste commerciale)
   - `closed` — clos
   - `spam` — spam / hors cible

La mise à jour est **immédiate** (enregistrement automatique au changement).

### 5.3 Bonnes pratiques commerciales

- Traiter les RFQ en priorité (délai de réponse court).
- Passer en `qualified` avant création d’un devis (Phase 2).
- Utiliser `closed` une fois la opportunité gagnée ou perdue.

---

## 6. Catalogue produits (`/admin/products`)

### 6.1 Liste des produits

Colonnes : **SKU**, **Nom**, **Public** (visible sur `/catalogue`), **Actif**.

- Cliquez sur **Oui/Non** dans la colonne **Public** pour basculer la visibilité catalogue.
- **Voir fiche →** ouvre la fiche produit publique `/catalogue/[sku]`.

### 6.2 Créer un produit

Formulaire **Nouveau produit** (panneau droit) :

| Champ | Obligatoire | Description |
|-------|-------------|-------------|
| SKU | Oui | Code unique (ex. `DET-900`) |
| Nom | Oui | Libellé affiché |
| Description | Non | Texte catalogue |
| Visible catalogue public | — | Case cochée = visible |
| Actif | — | Désactivé = masqué partout |

Cliquez **Créer**. Un message confirme le succès ou signale une erreur (SKU dupliqué, etc.).

### 6.3 Tarifs

Sur le site public Phase 1, les prix sont affichés **« sur demande »**. Les **tarifs B2B** sont gérés via listes de prix et le portail `/portal` (Phase 2).

### 6.4 Coûts et marge (Phase 3)

Après migration KPI, la colonne **`unit_cost`** en base sert au **tableau DG** (marge et valorisation stock). Saisie possible via Supabase Table Editor ou scripts SQL.

---

## 7. Pages CMS (`/admin/pages`)

Permet d’éditer le contenu institutionnel stocké en base (table `pages`).

Pour chaque page (ex. slugs `about`, `poles`) :

| Champ | Usage |
|-------|--------|
| Titre | En-tête de page |
| Sous-titre | Chapô |
| Corps (markdown) | Texte principal |
| Publié | Si décoché, le contenu CMS n’est pas prioritaire sur le site |

Cliquez **Enregistrer** par bloc de page.

> **Note :** certaines pages (ex. À propos) combinent contenu CMS et textes fixes du plan GGMM dans l’application.

---

## 8. Appels d’offres (`/admin/tenders`)

Affiche la liste des appels d’offres **publiés** sur le site (`/appels-offres`) :

- Référence, titre, pôle (`wholesale`, `btp`, `logistics`), échéance, statut.

La **création / édition** avancée et l’upload PDF se font aujourd’hui via **Supabase** (table `tenders`, Storage) ou le seed SQL. Une interface d’édition Admin complète est prévue en Phase 1.1.

Statuts usuels : `open`, `closed`, `awarded`.

---

## 9. Ventes — Phase 2 (`/admin/sales`)

Liste les **documents commerciaux** (50 derniers) :

| Type | Signification |
|------|----------------|
| `quote` | Devis |
| `order` | Commande |
| `delivery_note` | Bon de livraison |
| `invoice` | Facture |
| `credit_note` | Avoir |

Colonnes : type, numéro, client, statut, total, date d’émission.

Cycle cible : **Prospect → Devis → Commande → BL → Facture → Encaissement** (voir `docs/phase2-workflows.md`).

Si la liste est vide, créez des documents via processus commercial / portail B2B / SQL de démo.

---

## 10. Stocks (`/admin/stock`)

Affiche les **niveaux de stock** par entrepôt et produit :

- Quantité disponible, réservée, seuil minimum.
- Lignes en **surbrillance** lorsque le stock disponible (hors réservation) est **sous le seuil**.

Prérequis : organisations, entrepôts (`warehouses`) et lignes `stock_levels` en base (seed Phase 2).

---

## 11. Tableau de bord Direction (`/admin/dashboard`)

Synthèse pour la **direction générale**, regroupée en quatre blocs :

### 11.1 Ventes

- CA facturé (mois et année)
- Nouveaux leads du mois
- Nombre de fiches clients actives

### 11.2 Finance

- Créances (factures non payées)
- Trésorerie (somme des comptes caisse/banque)
- Marge brute estimée du mois (si coûts produits renseignés)

### 11.3 Stock

- Quantités en stock et réservées
- Valeur stock au coût

### 11.4 Logistique & opportunités

- Commandes en cours
- Bons de livraison / livraisons en cours
- Appels d’offres ouverts

### 11.5 Rafraîchissement des données

- La page est **mise en cache environ 15 minutes** (performance).
- La date **« Dernière mise à jour »** est affichée en haut.
- Si des indicateurs manquent, un encadré **« Pour compléter les indicateurs »** liste les actions (migrations, factures, `treasury_accounts`, `unit_cost`).

API JSON (staff connecté) : `GET /api/reporting/executive`

---

## 12. Portail B2B (rappel)

Les **clients professionnels** ne passent pas par l’Admin mais par **`/portal/login`**.

Rôle requis : `b2b_client` + profil `user_profiles.party_id` lié à une fiche client.

L’équipe commerciale consulte les mêmes documents côté Admin (**Ventes**) et les leads RFQ.

Création de comptes démo : `npm run setup:demo` (voir `docs/setup-supabase-fr.md`).

---

## 13. Dépannage

| Problème | Solution |
|----------|----------|
| Impossible de se connecter | Vérifier email/mot de passe Supabase Auth |
| Accès refusé | Ajouter un rôle staff dans `user_roles` |
| Leads vides | Vérifier Supabase URL/clés ; tester un formulaire contact |
| Catalogue vide | Exécuter `seed.sql` ou créer des produits |
| KPI à zéro | Alimenter `documents`, `stock_levels`, migration Phase 3 KPI |
| Erreur après changement | Rafraîchir la page ; vérifier les logs Supabase |

Documentation technique : `README.md`, `docs/setup-supabase-fr.md`, `docs/phase2-workflows.md`, `docs/phase3-modules.md`.

---

## 14. Contacts & support

**GGMM — Siège**  
Quartier Cobayah, commune de Ratoma, République de Guinée  

**Téléphones :** +224 622 41 18 47 / +224 622 91 64 77  
**E-mail :** ggmm24@gmail.com  

---

*Document généré pour la plateforme GGMM Application — usage interne staff.*
