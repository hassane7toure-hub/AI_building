import Link from "next/link";

import { deleteProduct, upsertCategory, upsertProduct } from "@/lib/actions/admin/cms";
import { requireStaff } from "@/lib/auth/staff";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default async function AdminProductsPage() {
  await requireStaff();
  const supabase = await createClient();
  const [{ data: products }, { data: categories }] = await Promise.all([
    supabase.from("products").select("*").order("sku"),
    supabase.from("product_categories").select("*").order("name"),
  ]);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold">Produits</h1>
        <p className="text-sm text-muted-foreground">Catalogue public et coûts (marge DG).</p>
      </div>

      <form action={upsertCategory} className="flex max-w-xl flex-wrap items-end gap-2 rounded-lg border p-4">
        <div>
          <Label htmlFor="cat-slug">Catégorie (slug)</Label>
          <Input id="cat-slug" name="slug" placeholder="parfums" />
        </div>
        <div>
          <Label htmlFor="cat-name">Nom</Label>
          <Input id="cat-name" name="name" placeholder="Parfums" />
        </div>
        <Button type="submit" variant="secondary">
          Ajouter catégorie
        </Button>
      </form>

      <form action={upsertProduct} className="max-w-2xl space-y-3 rounded-lg border bg-card p-4">
        <h2 className="font-semibold">Nouveau produit</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="sku">SKU</Label>
            <Input id="sku" name="sku" required />
          </div>
          <div>
            <Label htmlFor="name">Nom</Label>
            <Input id="name" name="name" required />
          </div>
        </div>
        <Textarea name="description" placeholder="Description" rows={3} />
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="category_id">Catégorie</Label>
            <select id="category_id" name="category_id" className="h-10 w-full rounded-md border px-2 text-sm">
              <option value="">—</option>
              {(categories ?? []).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label htmlFor="unit_cost">Coût unitaire (XOF)</Label>
            <Input id="unit_cost" name="unit_cost" type="number" min={0} step={1} defaultValue={0} />
          </div>
        </div>
        <Input name="image_url" placeholder="URL image (Storage ou externe)" />
        <div className="flex gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="is_public" defaultChecked />
            Public
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="is_active" defaultChecked />
            Actif
          </label>
        </div>
        <Button type="submit">Créer le produit</Button>
      </form>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b bg-muted/40">
            <tr>
              <th className="p-3">SKU</th>
              <th className="p-3">Nom</th>
              <th className="p-3">Public</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(products ?? []).map((p) => (
              <tr key={p.id} className="border-b align-top">
                <td className="p-3 font-mono text-xs">{p.sku}</td>
                <td className="p-3">
                  <form action={upsertProduct} className="space-y-2">
                    <input type="hidden" name="id" value={p.id} />
                    <Input name="sku" defaultValue={p.sku} className="h-8" />
                    <Input name="name" defaultValue={p.name} className="h-8" />
                    <Textarea name="description" rows={2} defaultValue={p.description ?? ""} />
                    <select name="category_id" defaultValue={p.category_id ?? ""} className="h-8 w-full rounded-md border px-2 text-xs">
                      <option value="">—</option>
                      {(categories ?? []).map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <Input name="unit_cost" type="number" defaultValue={(p as { unit_cost?: number }).unit_cost ?? 0} className="h-8" />
                    <Input name="image_url" defaultValue={(p as { image_url?: string }).image_url ?? ""} className="h-8" />
                    <label className="flex items-center gap-1 text-xs">
                      <input type="checkbox" name="is_public" defaultChecked={p.is_public} />
                      Public
                    </label>
                    <label className="flex items-center gap-1 text-xs">
                      <input type="checkbox" name="is_active" defaultChecked={p.is_active} />
                      Actif
                    </label>
                    <Button type="submit" size="sm">
                      Sauver
                    </Button>
                  </form>
                </td>
                <td className="p-3">{p.is_public ? "Oui" : "Non"}</td>
                <td className="p-3">
                  <Link href={`/catalogue/${p.sku}`} className="text-xs text-primary underline">
                    Voir
                  </Link>
                  <form action={deleteProduct} className="mt-2">
                    <input type="hidden" name="id" value={p.id} />
                    <Button type="submit" variant="outline" size="sm">
                      Supprimer
                    </Button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
