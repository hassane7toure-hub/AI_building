import { deletePartner, upsertPartner } from "@/lib/actions/admin/cms";
import { requireStaff } from "@/lib/auth/staff";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default async function AdminPartnersPage() {
  await requireStaff();
  const supabase = await createClient();
  const { data: partners } = await supabase.from("partners").select("*").order("sort_order");

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Partenaires</h1>
      <form action={upsertPartner} className="flex max-w-xl flex-wrap gap-2 rounded-lg border p-4">
        <Input name="name" placeholder="Nom" required />
        <select name="tier" className="h-10 rounded-md border px-2 text-sm">
          <option value="partner">partner</option>
          <option value="key_account">key_account</option>
        </select>
        <Input name="website_url" placeholder="Site web" />
        <Input name="logo_url" placeholder="Logo URL" />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="is_published" defaultChecked />
          Publié
        </label>
        <Button type="submit">Ajouter</Button>
      </form>
      <ul className="space-y-3">
        {(partners ?? []).map((p) => (
          <li key={p.id} className="rounded-lg border p-4">
            <form action={upsertPartner} className="flex flex-wrap gap-2">
              <input type="hidden" name="id" value={p.id} />
              <Input name="name" defaultValue={p.name} />
              <select name="tier" defaultValue={p.tier ?? "partner"} className="h-10 rounded-md border px-2">
                <option value="partner">partner</option>
                <option value="key_account">key_account</option>
              </select>
              <Input name="website_url" defaultValue={p.website_url ?? ""} />
              <Input name="logo_url" defaultValue={p.logo_url ?? ""} />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="is_published" defaultChecked={p.is_published} />
                Publié
              </label>
              <Button type="submit" size="sm">
                Sauver
              </Button>
            </form>
            <form action={deletePartner} className="mt-2">
              <input type="hidden" name="id" value={p.id} />
              <Button type="submit" variant="outline" size="sm">
                Supprimer
              </Button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
