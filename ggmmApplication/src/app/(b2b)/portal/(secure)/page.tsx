import Link from "next/link";

import { requireB2BClient } from "@/lib/auth/session";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function B2BPortalHome() {
  const { supabase, partyId, profile } = await requireB2BClient();

  const { data: documents } = await supabase
    .from("documents")
    .select("id, doc_type, status, number, total, issued_at")
    .order("created_at", { ascending: false })
    .limit(10);

  const { data: products } = await supabase
    .from("products")
    .select("id, sku, name")
    .eq("is_active", true)
    .order("name")
    .limit(12);

  let prices: Record<string, number | null> = {};
  if (partyId && products?.length) {
    const { data: party } = await supabase
      .from("parties")
      .select("customer_category")
      .eq("id", partyId)
      .maybeSingle();

    const { data: lists } = await supabase
      .from("price_lists")
      .select("id")
      .eq("is_active", true)
      .eq("customer_category", party?.customer_category ?? "")
      .limit(1);

    const listId = lists?.[0]?.id;
    if (listId) {
      const { data: items } = await supabase
        .from("price_list_items")
        .select("product_id, unit_price")
        .eq("price_list_id", listId)
        .in(
          "product_id",
          products.map((p) => p.id)
        );
      prices = Object.fromEntries((items ?? []).map((i) => [i.product_id, i.unit_price]));
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold">Espace client B2B</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Bonjour {profile?.full_name ?? "client"} — catalogue tarifé, commandes et documents
        commerciaux.
      </p>

      <section className="mt-10">
        <h2 className="text-lg font-semibold">Catalogue & tarifs</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(products ?? []).map((p) => (
            <Card key={p.id}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{p.name}</CardTitle>
                <p className="font-mono text-xs text-muted-foreground">{p.sku}</p>
              </CardHeader>
              <CardContent className="text-sm">
                {prices[p.id] != null ? (
                  <p className="font-semibold tabular-nums">
                    {Number(prices[p.id]).toLocaleString("fr-FR")} XOF
                  </p>
                ) : (
                  <p className="text-muted-foreground">Prix sur demande</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
        <Button asChild className="mt-4" variant="outline">
          <Link href="/demande-devis">Demande de prix (RFQ)</Link>
        </Button>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold">Vos documents récents</h2>
        <div className="mt-4 overflow-x-auto rounded-lg border">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b bg-muted/50 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-3 py-2">Type</th>
                <th className="px-3 py-2">N°</th>
                <th className="px-3 py-2">Statut</th>
                <th className="px-3 py-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {(documents ?? []).map((d) => (
                <tr key={d.id} className="border-b last:border-0">
                  <td className="px-3 py-2">{d.doc_type}</td>
                  <td className="px-3 py-2 font-mono text-xs">{d.number ?? "—"}</td>
                  <td className="px-3 py-2">{d.status}</td>
                  <td className="px-3 py-2 tabular-nums">
                    {Number(d.total).toLocaleString("fr-FR")} XOF
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!documents?.length ? (
            <p className="p-4 text-sm text-muted-foreground">Aucun document pour le moment.</p>
          ) : null}
        </div>
      </section>
    </div>
  );
}
