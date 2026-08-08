import Link from "next/link";

import { SectionHeading } from "@/components/marketing/site-chrome";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";

export default async function CataloguePage() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("products")
    .select("id, sku, name, description, category_id")
    .eq("is_public", true)
    .eq("is_active", true)
    .order("name");

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading
        eyebrow="Catalogue"
        title="Produits & gammes"
        description="Tarifs sur demande selon votre profil — connectez-vous à l'espace B2B en Phase 2 pour vos prix négociés."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(products ?? []).map((p) => (
          <Card key={p.id}>
            <CardHeader>
              <CardDescription>{p.sku}</CardDescription>
              <CardTitle className="text-lg">
                <Link href={`/catalogue/${p.sku}`} className="hover:underline">
                  {p.name}
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{p.description}</p>
              <p className="mt-3 text-sm font-semibold text-accent">Prix : sur demande</p>
            </CardContent>
          </Card>
        ))}
        {!products?.length ? (
          <p className="text-muted-foreground col-span-full">
            Catalogue vide — exécutez les migrations Supabase et le seed, ou ajoutez des produits via
            l&apos;admin.
          </p>
        ) : null}
      </div>
      <div className="mt-12">
        <Button asChild>
          <Link href="/demande-devis">Demander un devis</Link>
        </Button>
      </div>
    </div>
  );
}
