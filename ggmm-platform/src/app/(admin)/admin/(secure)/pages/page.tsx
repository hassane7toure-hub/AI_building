import Link from "next/link";

import { deletePage, upsertPage } from "@/lib/actions/admin/cms";
import { requireStaff } from "@/lib/auth/staff";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default async function AdminPagesPage() {
  await requireStaff();
  const supabase = await createClient();
  const { data: pages } = await supabase.from("pages").select("*").order("slug");

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold">Pages & contenu</h1>
        <p className="text-sm text-muted-foreground">CMS — pages institutionnelles (markdown).</p>
      </div>

      <form action={upsertPage} className="max-w-2xl space-y-3 rounded-lg border bg-card p-4">
        <h2 className="font-semibold">Nouvelle page</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="slug">Slug</Label>
            <Input id="slug" name="slug" placeholder="about" required />
          </div>
          <div>
            <Label htmlFor="title">Titre</Label>
            <Input id="title" name="title" required />
          </div>
        </div>
        <div>
          <Label htmlFor="subtitle">Sous-titre</Label>
          <Input id="subtitle" name="subtitle" />
        </div>
        <div>
          <Label htmlFor="body_md">Contenu (markdown)</Label>
          <Textarea id="body_md" name="body_md" rows={6} />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="is_published" defaultChecked />
          Publiée
        </label>
        <Button type="submit">Enregistrer</Button>
      </form>

      <ul className="space-y-4">
        {(pages ?? []).map((page) => (
          <li key={page.id} className="rounded-lg border bg-card p-4">
            <form action={upsertPage} className="space-y-3">
              <input type="hidden" name="id" value={page.id} />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong>{page.slug}</strong>
                <Link href={`/${page.slug === "about" ? "about" : page.slug}`} className="text-xs text-primary">
                  Voir sur le site →
                </Link>
              </div>
              <Input name="slug" defaultValue={page.slug} required />
              <Input name="title" defaultValue={page.title} required />
              <Input name="subtitle" defaultValue={page.subtitle ?? ""} />
              <Textarea name="body_md" rows={5} defaultValue={page.body_md ?? ""} />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="is_published" defaultChecked={page.is_published} />
                Publiée
              </label>
              <div className="flex gap-2">
                <Button type="submit">Mettre à jour</Button>
              </div>
            </form>
            <form action={deletePage} className="mt-2">
              <input type="hidden" name="id" value={page.id} />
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
