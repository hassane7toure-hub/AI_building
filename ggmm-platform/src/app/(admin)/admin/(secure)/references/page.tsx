import { deleteReference, upsertReference } from "@/lib/actions/admin/cms";
import { requireStaff } from "@/lib/auth/staff";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default async function AdminReferencesPage() {
  await requireStaff();
  const supabase = await createClient();
  const { data: refs } = await supabase.from("references_portfolio").select("*").order("sort_order");

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Références</h1>
      <form action={upsertReference} className="max-w-xl space-y-2 rounded-lg border p-4">
        <Input name="title" placeholder="Titre" required />
        <Input name="client_name" placeholder="Client" />
        <Textarea name="summary" placeholder="Résumé" rows={3} />
        <Input name="year" type="number" placeholder="Année" />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="is_published" defaultChecked />
          Publié
        </label>
        <Button type="submit">Ajouter</Button>
      </form>
      <ul className="space-y-3">
        {(refs ?? []).map((r) => (
          <li key={r.id} className="rounded-lg border p-4">
            <form action={upsertReference} className="space-y-2">
              <input type="hidden" name="id" value={r.id} />
              <Input name="title" defaultValue={r.title} />
              <Input name="client_name" defaultValue={r.client_name ?? ""} />
              <Textarea name="summary" rows={2} defaultValue={r.summary ?? ""} />
              <Input name="year" type="number" defaultValue={r.year ?? ""} />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="is_published" defaultChecked={r.is_published} />
                Publié
              </label>
              <Button type="submit" size="sm">
                Sauver
              </Button>
            </form>
            <form action={deleteReference} className="mt-2">
              <input type="hidden" name="id" value={r.id} />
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
