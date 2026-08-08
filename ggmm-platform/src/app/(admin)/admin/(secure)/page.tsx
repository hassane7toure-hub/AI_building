import Link from "next/link";

import { requireStaff } from "@/lib/auth/staff";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminDashboardPage() {
  await requireStaff();
  const supabase = await createClient();

  const [leads, products, tenders, pages] = await Promise.all([
    supabase.from("leads").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("products").select("id", { count: "exact", head: true }).eq("is_active", true),
    supabase.from("tenders").select("id", { count: "exact", head: true }).eq("status", "open"),
    supabase.from("pages").select("id", { count: "exact", head: true }).eq("is_published", true),
  ]);

  const stats = [
    { label: "Leads nouveaux", value: leads.count ?? 0, href: "/admin/leads" },
    { label: "Produits actifs", value: products.count ?? 0, href: "/admin/products" },
    { label: "AO ouverts", value: tenders.count ?? 0, href: "/admin/tenders" },
    { label: "Pages publiées", value: pages.count ?? 0, href: "/admin/pages" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold">Tableau de bord</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Gestion Phase 1 — contenu, catalogue, leads et appels d&apos;offres.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.href} href={s.href}>
            <Card className="transition-shadow hover:shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{s.value}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
