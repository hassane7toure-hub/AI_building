import Link from "next/link";

import { ProductForm } from "@/components/admin/product-form";
import { requireStaff } from "@/lib/auth/session";
import { toggleProductPublicAction } from "@/lib/actions/admin/products";

export default async function AdminProductsPage() {
  const { supabase } = await requireStaff();
  const { data: products } = await supabase
    .from("products")
    .select("id, sku, name, is_public, is_active")
    .order("sku");

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
      <div>
        <h1 className="text-2xl font-semibold">Catalogue produits</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Gestion du catalogue public (prix sur demande — tarifs B2B en Phase 2).
        </p>
        <div className="mt-8 overflow-x-auto rounded-lg border">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="border-b bg-muted/50 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-3 py-2">SKU</th>
                <th className="px-3 py-2">Nom</th>
                <th className="px-3 py-2">Public</th>
                <th className="px-3 py-2">Actif</th>
                <th className="px-3 py-2" />
              </tr>
            </thead>
            <tbody>
              {(products ?? []).map((p) => (
                <tr key={p.id} className="border-b last:border-0">
                  <td className="px-3 py-2 font-mono text-xs">{p.sku}</td>
                  <td className="px-3 py-2">{p.name}</td>
                  <td className="px-3 py-2">
                    <form action={toggleProductPublicAction.bind(null, p.id, !p.is_public)}>
                      <button type="submit" className="text-xs font-medium text-primary underline">
                        {p.is_public ? "Oui" : "Non"}
                      </button>
                    </form>
                  </td>
                  <td className="px-3 py-2">{p.is_active ? "Oui" : "Non"}</td>
                  <td className="px-3 py-2">
                    <Link href={`/catalogue/${encodeURIComponent(p.sku)}`} className="text-xs text-muted-foreground hover:text-foreground">
                      Voir fiche →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!products?.length ? (
            <p className="p-4 text-sm text-muted-foreground">Aucun produit — créez-en un ou exécutez le seed Supabase.</p>
          ) : null}
        </div>
      </div>
      <ProductForm />
    </div>
  );
}
