import { requireStaff } from "@/lib/auth/staff";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminReportingPage() {
  await requireStaff();
  const supabase = await createClient();

  const [leadsNew, products, invoices, treasury] = await Promise.all([
    supabase.from("leads").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("products").select("id", { count: "exact", head: true }).eq("is_active", true),
    supabase
      .from("documents")
      .select("total")
      .eq("doc_type", "invoice")
      .in("status", ["sent", "paid", "invoiced"]),
    supabase.from("treasury_accounts").select("balance").eq("is_active", true),
  ]);

  const ca = (invoices.data ?? []).reduce((sum, row) => sum + Number(row.total ?? 0), 0);
  const tresorerie = (treasury.data ?? []).reduce((sum, row) => sum + Number(row.balance ?? 0), 0);

  const kpis = [
    { label: "Leads à traiter", value: leadsNew.count ?? 0 },
    { label: "Produits actifs", value: products.count ?? 0 },
    { label: "CA factures (enregistrées)", value: `${ca.toLocaleString("fr-FR")} XOF` },
    { label: "Trésorerie (soldes saisis)", value: `${tresorerie.toLocaleString("fr-FR")} XOF` },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold">Reporting DG (aperçu)</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        KPI Phase 3 — enrichi automatiquement lorsque ventes et stocks seront alimentés.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{k.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{k.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
