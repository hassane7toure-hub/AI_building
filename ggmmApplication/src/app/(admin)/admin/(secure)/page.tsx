import Link from "next/link";

import { requireStaff } from "@/lib/auth/session";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminOverviewPage() {
  const { supabase } = await requireStaff();

  const [leads, products, tenders, orders] = await Promise.all([
    supabase.from("leads").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("products").select("id", { count: "exact", head: true }).eq("is_active", true),
    supabase.from("tenders").select("id", { count: "exact", head: true }).eq("status", "open"),
    supabase
      .from("documents")
      .select("id", { count: "exact", head: true })
      .eq("doc_type", "order")
      .in("status", ["confirmed", "preparing", "partially_delivered"]),
  ]);

  const tiles = [
    { label: "Leads à traiter", value: leads.count ?? 0, href: "/admin/leads" },
    { label: "Produits actifs", value: products.count ?? 0, href: "/admin/products" },
    { label: "AO ouverts", value: tenders.count ?? 0, href: "/admin/tenders" },
    { label: "Commandes en cours", value: orders.count ?? 0, href: "/admin/sales" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold">Plateforme intégrée GGMM</h1>
      <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
        Site public, back-office CMS, ventes B2B, stocks et tableau de direction — selon le plan
        d&apos;architecture en 3 phases.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.href} href={t.href}>
            <Card className="transition-shadow hover:shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{t.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tabular-nums">{t.value}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Phase 1 — Présence digitale</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Site institutionnel, catalogue, AO, formulaires RFQ/contact/partenariat, CMS léger.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Phases 2 & 3 — ERP</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Portail B2B, cycle devis→commande→BL→facture, stocks, logistique, BTP et tableau DG.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
