import Link from "next/link";
import { notFound } from "next/navigation";

import { SectionHeading } from "@/components/marketing/site-chrome";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";

type Props = { params: Promise<{ sku: string }> };

export default async function ProductDetailPage({ params }: Props) {
  const { sku } = await params;
  const supabase = await createClient();
  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("sku", sku)
    .eq("is_public", true)
    .eq("is_active", true)
    .maybeSingle();

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Produit" title={product.name} description={product.sku} />
      <p className="mt-6 text-muted-foreground">{product.description}</p>
      <p className="mt-4 font-semibold text-accent">Tarif : sur demande selon votre profil</p>
      <Button asChild className="mt-8">
        <Link href={`/demande-devis?sku=${encodeURIComponent(product.sku)}`}>Demander un devis</Link>
      </Button>
    </div>
  );
}
