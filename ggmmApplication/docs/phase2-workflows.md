# Phase 2 — Workflows commerciaux & stock

Spécification des machines à états, tarification B2B et réservation stock.

## Cycle documentaire global

```mermaid
stateDiagram-v2
  direction LR
  [*] --> Prospect
  Prospect --> Quote: RFQ_qualifiee
  Quote --> Order: accepted
  Quote --> [*]: rejected
  Order --> DeliveryNote: preparing
  DeliveryNote --> Invoice: delivered
  Invoice --> [*]: paid
  Invoice --> CreditNote: avoir
```

## Types de documents (`document_type`)

| Type | Code seq | Rôle |
|------|----------|------|
| `quote` | DEV | Devis / réponse RFQ |
| `order` | CMD | Commande client validée |
| `delivery_note` | BL | Expédition / livraison |
| `invoice` | FAC | Facturation |
| `credit_note` | AV | Avoir |

Parenté : `order.parent_document_id` → devis ; `delivery_note` → commande ; `invoice` → BL ou commande.

## Machine à états — Devis (`quote`)

| Statut | Transitions autorisées | Acteur |
|--------|------------------------|--------|
| `draft` | → `sent`, `cancelled` | Commercial |
| `sent` | → `accepted`, `rejected`, `cancelled` | Client B2B / Commercial |
| `accepted` | → génère `order` | Système |
| `rejected` | terminal | — |
| `cancelled` | terminal | Commercial |

**Règles**

- Numéro attribué au passage `draft` → `sent` ( fonction SQL `next_document_number('quote')` à implémenter Phase 2 ).  
- PDF généré à l'envoi ; stocké dans Storage `documents/{id}.pdf`.  
- Validité : `due_at` = sent + N jours (paramètre org).

## Machine à états — Commande (`order`)

| Statut | Description |
|--------|-------------|
| `confirmed` | Commande validée, réservation stock |
| `preparing` | Préparation entrepôt |
| `partially_delivered` | Livraison partielle |
| `delivered` | Totalement livré |
| `invoiced` | Facturé |
| `cancelled` | Annulation (release réservations) |

Transitions :

- `confirmed` → `preparing` : responsable stock  
- `preparing` → `partially_delivered` | `delivered` : création BL  
- `delivered` → `invoiced` : comptabilité / auto  

## BL & Facture

- **BL** : statuts `draft` → `sent` → `delivered` ; sortie stock (`stock_movement_type = out`) à la validation `delivered`.  
- **Facture** : `draft` → `sent` → `paid` ; mise à jour encours client (Phase 3).

## Tarification B2B

1. Chaque `party` (client) a un `customer_category` (ex. `retailer`, `key_account`).  
2. `price_lists` actives filtrées par catégorie + dates `valid_from` / `valid_to`.  
3. Priorité : prix ligne négocié > liste catégorie > prix catalogue interne (staff only).  
4. Portail B2B : API `/api/prices?product_ids=` résout la liste du client connecté (`user_profiles.party_id`).  
5. Promotions *(Phase 2.1)* : table `promotions` + règles % ou montant sur lignes.

**RLS** : client B2B ne lit que sa `price_list` assignée (policy à ajouter en Phase 2 sur `price_list_items` via vue `customer_prices`).

## Réservation stock

Lors passage commande → `confirmed` :

1. Pour chaque ligne, entrepôt par défaut (ou règle par organisation).  
2. Vérifier `quantity_on_hand - quantity_reserved >= qty`.  
3. Transaction :
   - `INSERT stock_movements (reservation)`  
   - `UPDATE stock_levels SET quantity_reserved += qty`  
4. Si rupture : commande en `draft` / attente ou partial acceptation (paramètre).

Lors annulation :

- `movement_type = release` ; décrémenter `quantity_reserved`.

Lors BL `delivered` :

- Décrémenter `quantity_on_hand` et `quantity_reserved` ; mouvement `out`.

## Implémentation code (Phase 2)

| Composant | Emplacement suggéré |
|-----------|---------------------|
| State machine validator | `src/lib/sales/document-transitions.ts` |
| Numérotation | `supabase/functions/next_document_number.sql` |
| Reserve stock | `src/lib/inventory/reserve-for-order.ts` |
| Server Actions commande | `src/lib/actions/orders.ts` |

## Tests d'acceptation (extraits)

1. Client B2B accepte devis → commande `confirmed` + réservation visible staff.  
2. BL livré → stock diminué, facture créée avec mêmes lignes quantités livrées.  
3. Client A ne voit pas les documents du client B (RLS).  
4. Tarif key_account appliqué automatiquement au panier.
