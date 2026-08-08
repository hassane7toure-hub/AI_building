import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { SectionHeading } from "@/components/marketing/site-chrome";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";

type Props = { params: Promise<{ sku: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sku } = await params;
  const supabase = await createClient();
  const { data: product } = await supabase
    .from("products")
    .select("name, description")
    .eq("sku", decodeURIComponent(sku))
    .eq("is_public", true)
    .maybeSingle();

  return {
    title: product?.name ?? "Produit",
    description: product?.description ?? undefined,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { sku: rawSku } = await params;
  const sku = decodeURIComponent(rawSku);
  const supabase = await createClient();
  const { data: product } = await supabase
    .from("products")
    .select("id, sku, name, description, image_url")
    .eq("sku", sku)
    .eq("is_public", true)
    .eq("is_active", true)
    .maybeSingle();

  if (!product) {
    notFound();
  }

  const rfqHref = `/demande-devis?produit=${encodeURIComponent(product.sku)}`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeading
        eyebrow={product.sku}
        title={product.name}
        description="Tarification selon volume et profil client — demande de devis en ligne."
      />
      <div className="mt-10 space-y-6">
        {product.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image_url} alt="" className="max-h-80 w-full rounded-xl object-cover" />
        ) : null}
        <p className="text-muted-foreground">{product.description}</p>
        <p className="text-sm font-semibold text-accent">Prix : sur demande</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href={rfqHref}>Demander un devis (RFQ)</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/catalogue">Retour au catalogue</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
