# Phase 3 — Modules ERP, tableau DG & compta

Cadrage fonctionnel et technique pour finance, logistique, BTP et pilotage direction.

## Vue d'ensemble

```mermaid
flowchart TB
  subgraph reporting [Reporting_DG]
    Dashboard[KPI_Dashboard]
  end
  subgraph modules [Modules]
    Finance[Finance]
    Logistics[Logistique]
    BTP[BTP_Projets]
  end
  Sales[Ventes_Phase2] --> Finance
  Inventory[Stock_Phase2] --> Finance
  Inventory --> Logistics
  BTP --> Finance
  Sales --> Dashboard
  Finance --> Dashboard
  Inventory --> Dashboard
  Logistics --> Dashboard
  BTP --> Dashboard
```

## Module Finance

### Périmètre MVP

| Domaine | Fonctions |
|---------|-----------|
| Comptes clients | Encours, plafond crédit, aging créances |
| Comptes fournisseurs | Dettes, échéances paiement |
| Trésorerie | Soldes caisse / banque (saisie manuelle V1) |
| Paiements | Affectation paiement → factures (partiel / total) |
| Rapports | CA période, marge brute estimée, créances > 30j |

### Tables à ajouter (migration Phase 3)

- `bank_accounts`, `cash_movements`, `payment_allocations`  
- `accounts_receivable_snapshots` (vue matérialisée journalière)  

### Connecteur comptable externe

**Prérequis métier** : identifier le logiciel comptable GGMM (Sage, Odoo, Ciel, solution locale, etc.).

| Mode | Description |
|------|-------------|
| Export CSV/JSON | Plan comptable + écritures ventes/achats/paiements — **MVP** |
| API bidirectionnelle | Si le logiciel expose REST/OAuth — Phase 3.2 |
| Format | Fichier par période : `exports/YYYY-MM/accounting-export.json` |

Structure export proposée :

```json
{
  "period": "2026-03",
  "currency": "XOF",
  "entries": [
    {
      "date": "2026-03-15",
      "account_code": "411000",
      "label": "Facture FAC-2026-001",
      "debit": 0,
      "credit": 1500000,
      "party_ref": "CLI-001"
    }
  ]
}
```

Mapping `account_code` = table de paramétrage `accounting_mappings` (admin finance).

## Module Logistique

| Fonction | Entités |
|----------|---------|
| Planification tournées | `delivery_routes`, `route_stops` |
| Flotte | `vehicles`, `drivers` |
| Missions | Lien BL → mission, statuts `to_prepare`, `in_transit`, `delivered` |
| Coûts | `transport_costs` par mission / km / zone |

Intégration Phase 2 : mise à jour statut BL depuis mission logistique.

## Module BTP

Étendre `tenders` (public Phase 1) vers pipeline interne :

| Entité | Usage |
|--------|--------|
| `btp_projects` | Chantier / marché |
| `btp_bids` | Soumissions, montant, statut |
| `btp_contracts` | Contrat signé, dates clés |
| `btp_subcontractors` | Lien `parties` type supplier |
| `btp_project_costs` | Engagé / réalisé / marge |
| `btp_documents` | Storage bucket `btp` |

Alertes Edge Function : J-7 avant échéance AO, fin garantie, renouvellement agrément.

## Tableau de bord Direction Générale

Route : `(admin)/admin/dashboard` — rôle `general_management` ou `reporting:executive`.

| KPI | Source données | Rafraîchissement |
|-----|----------------|------------------|
| CA jour / mois / année | `documents` type invoice, `issued_at` | 15 min (cron) |
| Commandes en cours | `documents` type order, statuts actifs | temps réel |
| Valeur stock | `stock_levels` × coût moyen *(coût Phase 3)* | horaire |
| Clients actifs | `parties` avec commande sur 90j | daily |
| Créances | finance AR aging | daily |
| Trésorerie | `bank_accounts` + caisse | manual + sync |
| Livraisons en cours | logistique missions | temps réel |
| Projets BTP actifs | `btp_projects` | temps réel |
| Marge | CA - coût achat *(nécessite coûts produits)* | daily |

**Implémentation** : vue matérialisée `mv_executive_kpis` + API Route `GET /api/reporting/executive` avec cache `revalidate: 900`.

## Sécurité Phase 3

- Finance : rôles `accounting`, `general_management` uniquement  
- BTP documents : `btp:read` / `btp:write`  
- Export compta : audit log obligatoire + permission `finance:write`  

## Jalons recommandés

1. **M3.1** — Encours + paiements + export CSV compta  
2. **M3.2** — Logistique missions + statuts BL  
3. **M3.3** — BTP projets + AO internes  
4. **M3.4** — Dashboard DG + marges  

## Action GGMM

- [ ] Nommer le logiciel comptaire et format d'import accepté  
- [ ] Valider plan de comptes simplifié pour mapping export  
- [ ] Prioriser BTP vs logistique si ressources limitées  
