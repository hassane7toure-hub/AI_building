import type { SupabaseClient } from "@supabase/supabase-js";

export type ExecutiveKpiSection = {
  id: string;
  title: string;
  items: { label: string; value: string; hint?: string }[];
};

export type ExecutiveKpiResult = {
  generatedAt: string;
  sections: ExecutiveKpiSection[];
  dataHints: string[];
};

function monthStartIso(d = new Date()) {
  return new Date(d.getFullYear(), d.getMonth(), 1).toISOString();
}

function yearStartIso(d = new Date()) {
  return new Date(d.getFullYear(), 0, 1).toISOString();
}

function formatXof(amount: number) {
  return `${amount.toLocaleString("fr-FR")} XOF`;
}

export async function fetchExecutiveKpis(
  supabase: SupabaseClient
): Promise<ExecutiveKpiResult> {
  const now = new Date();
  const monthStart = monthStartIso(now);
  const yearStart = yearStartIso(now);

  const [
    invoicesMonth,
    invoicesYear,
    unpaidInvoices,
    newLeads,
    stockRows,
    productsCost,
    openOrders,
    deliveriesInProgress,
    openTenders,
    treasuryResult,
    activeCustomers,
  ] = await Promise.all([
    supabase
      .from("documents")
      .select("total")
      .eq("doc_type", "invoice")
      .gte("issued_at", monthStart),
    supabase
      .from("documents")
      .select("total")
      .eq("doc_type", "invoice")
      .gte("issued_at", yearStart),
    supabase
      .from("documents")
      .select("total")
      .eq("doc_type", "invoice")
      .in("status", ["sent", "invoiced", "delivered", "accepted"]),
    supabase
      .from("leads")
      .select("id", { count: "exact", head: true })
      .gte("created_at", monthStart),
    supabase.from("stock_levels").select("quantity_on_hand, quantity_reserved, product_id"),
    supabase.from("products").select("id, unit_cost").eq("is_active", true),
    supabase
      .from("documents")
      .select("id", { count: "exact", head: true })
      .eq("doc_type", "order")
      .in("status", ["confirmed", "preparing", "partially_delivered"]),
    supabase
      .from("documents")
      .select("id", { count: "exact", head: true })
      .eq("doc_type", "delivery_note")
      .in("status", ["draft", "sent", "preparing", "partially_delivered"]),
    supabase
      .from("tenders")
      .select("id", { count: "exact", head: true })
      .eq("status", "open")
      .eq("is_published", true),
    supabase.from("treasury_accounts").select("balance").eq("is_active", true),
    supabase
      .from("parties")
      .select("id", { count: "exact", head: true })
      .eq("party_type", "customer")
      .eq("is_active", true),
  ]);

  const productsCostData =
    productsCost.error && productsCost.error.message.includes("unit_cost")
      ? await supabase.from("products").select("id").eq("is_active", true)
      : productsCost;

  const treasuryRows =
    treasuryResult.error && treasuryResult.error.message.includes("treasury_accounts")
      ? { data: [] as { balance: number }[] }
      : treasuryResult;

  const caMonth = (invoicesMonth.data ?? []).reduce((s, r) => s + Number(r.total ?? 0), 0);
  const caYear = (invoicesYear.data ?? []).reduce((s, r) => s + Number(r.total ?? 0), 0);
  const receivables = (unpaidInvoices.data ?? []).reduce((s, r) => s + Number(r.total ?? 0), 0);
  const treasury = (treasuryRows.data ?? []).reduce((s, r) => s + Number(r.balance ?? 0), 0);

  const costByProduct = new Map(
    (productsCostData.data ?? []).map((p) => [
      p.id,
      "unit_cost" in p ? Number((p as { unit_cost?: number }).unit_cost ?? 0) : 0,
    ])
  );

  let stockUnits = 0;
  let stockReserved = 0;
  let stockValue = 0;
  for (const row of stockRows.data ?? []) {
    const onHand = Number(row.quantity_on_hand ?? 0);
    const reserved = Number(row.quantity_reserved ?? 0);
    stockUnits += onHand;
    stockReserved += reserved;
    const unitCost = costByProduct.get(row.product_id) ?? 0;
    stockValue += onHand * unitCost;
  }

  let marginMonth: number | null = null;
  if ((invoicesMonth.data ?? []).length > 0 && [...costByProduct.values()].some((c) => c > 0)) {
    const { data: monthInvoiceDocs } = await supabase
      .from("documents")
      .select("id")
      .eq("doc_type", "invoice")
      .gte("issued_at", monthStart);
    const ids = (monthInvoiceDocs ?? []).map((d) => d.id);
    if (ids.length) {
      const { data: lines } = await supabase
        .from("document_lines")
        .select("line_total, quantity, product_id")
        .in("document_id", ids);
      const revenue = (lines ?? []).reduce((s, l) => s + Number(l.line_total ?? 0), 0);
      const cost = (lines ?? []).reduce((s, l) => {
        const uc = l.product_id ? (costByProduct.get(l.product_id) ?? 0) : 0;
        return s + Number(l.quantity ?? 0) * uc;
      }, 0);
      marginMonth = revenue - cost;
    }
  }

  const dataHints: string[] = [];
  if (!invoicesMonth.data?.length) {
    dataHints.push(
      "Aucune facture ce mois — créez des documents type invoice (module ventes / Supabase)."
    );
  }
  if (!stockRows.data?.length) {
    dataHints.push("Stocks vides — configurez entrepôts et stock_levels.");
  }
  if (treasuryResult.error) {
    dataHints.push(
      "Trésorerie : exécutez la migration 20260322120300_phase3_kpi_foundation.sql puis saisissez treasury_accounts."
    );
  } else if (!treasuryRows.data?.length) {
    dataHints.push("Trésorerie : ajoutez des soldes dans treasury_accounts.");
  }
  if (productsCost.error) {
    dataHints.push("Marge / valorisation stock : appliquez la migration Phase 3 KPI (products.unit_cost).");
  } else if (![...costByProduct.values()].some((c) => c > 0)) {
    dataHints.push("Marge : renseignez products.unit_cost sur vos produits.");
  }

  const sections: ExecutiveKpiSection[] = [
    {
      id: "sales",
      title: "Ventes",
      items: [
        { label: "CA facturé (mois)", value: formatXof(caMonth) },
        { label: "CA facturé (année)", value: formatXof(caYear) },
        { label: "Nouveaux leads (mois)", value: String(newLeads.count ?? 0) },
        { label: "Clients actifs (fiches)", value: String(activeCustomers.count ?? 0) },
      ],
    },
    {
      id: "finance",
      title: "Finance",
      items: [
        { label: "Créances (factures non payées)", value: formatXof(receivables) },
        { label: "Trésorerie (caisse + banque)", value: formatXof(treasury) },
        {
          label: "Marge brute estimée (mois)",
          value: marginMonth != null ? formatXof(marginMonth) : "—",
          hint: marginMonth == null ? "Coûts produits ou lignes de facture manquants" : undefined,
        },
      ],
    },
    {
      id: "stock",
      title: "Stock",
      items: [
        { label: "Quantité en stock", value: stockUnits.toLocaleString("fr-FR") },
        { label: "Réservé commandes", value: stockReserved.toLocaleString("fr-FR") },
        {
          label: "Valeur stock (coût)",
          value: stockValue > 0 ? formatXof(stockValue) : "—",
          hint: stockValue === 0 ? "Renseignez unit_cost sur les produits" : undefined,
        },
      ],
    },
    {
      id: "ops",
      title: "Logistique & opportunités",
      items: [
        { label: "Commandes en cours", value: String(openOrders.count ?? 0) },
        { label: "BL / livraisons en cours", value: String(deliveriesInProgress.count ?? 0) },
        { label: "Appels d'offres ouverts", value: String(openTenders.count ?? 0) },
      ],
    },
  ];

  return {
    generatedAt: now.toISOString(),
    sections,
    dataHints,
  };
}
