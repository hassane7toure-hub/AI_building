import { deleteTender, upsertTender } from "@/lib/actions/admin/cms";
import { requireStaff } from "@/lib/auth/staff";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default async function AdminTendersPage() {
  await requireStaff();
  const supabase = await createClient();
  const { data: tenders } = await supabase.from("tenders").select("*").order("created_at", { ascending: false });

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Appels d&apos;offres</h1>

      <form action={upsertTender} className="max-w-2xl space-y-3 rounded-lg border p-4">
        <h2 className="font-semibold">Nouvel AO</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="reference_code">Référence</Label>
            <Input id="reference_code" name="reference_code" required />
          </div>
          <div>
            <Label htmlFor="deadline">Échéance</Label>
            <Input id="deadline" name="deadline" type="date" />
          </div>
        </div>
        <Input name="title" placeholder="Titre" required />
        <Textarea name="summary" placeholder="Résumé" rows={3} />
        <Input name="document_url" placeholder="URL PDF (Supabase Storage)" />
        <div className="grid gap-3 sm:grid-cols-2">
          <select name="status" className="h-10 rounded-md border px-2 text-sm" defaultValue="open">
            <option value="open">open</option>
            <option value="closed">closed</option>
            <option value="awarded">awarded</option>
          </select>
          <select name="pole" className="h-10 rounded-md border px-2 text-sm" defaultValue="btp">
            <option value="btp">btp</option>
            <option value="wholesale">wholesale</option>
            <option value="logistics">logistics</option>
          </select>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="is_published" defaultChecked />
          Publié
        </label>
        <Button type="submit">Créer</Button>
      </form>

      <ul className="space-y-4">
        {(tenders ?? []).map((t) => (
          <li key={t.id} className="rounded-lg border p-4">
            <form action={upsertTender} className="space-y-2">
              <input type="hidden" name="id" value={t.id} />
              <Input name="reference_code" defaultValue={t.reference_code} />
              <Input name="title" defaultValue={t.title} />
              <Textarea name="summary" rows={2} defaultValue={t.summary ?? ""} />
              <Input name="deadline" type="date" defaultValue={t.deadline ?? ""} />
              <Input name="document_url" defaultValue={t.document_url ?? ""} />
              <select name="status" defaultValue={t.status} className="h-9 w-full rounded-md border px-2 text-sm">
                <option value="open">open</option>
                <option value="closed">closed</option>
                <option value="awarded">awarded</option>
              </select>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="is_published" defaultChecked={t.is_published} />
                Publié
              </label>
              <Button type="submit" size="sm">
                Mettre à jour
              </Button>
            </form>
            <form action={deleteTender} className="mt-2">
              <input type="hidden" name="id" value={t.id} />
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
