import { requireStaff } from "@/lib/auth/session";
import { PageEditor } from "@/components/admin/page-editor";

export default async function AdminPagesPage() {
  const { supabase } = await requireStaff();
  const { data: pages } = await supabase
    .from("pages")
    .select("id, slug, title, subtitle, body_md, is_published")
    .order("slug");

  return (
    <div>
      <h1 className="text-2xl font-semibold">Pages CMS</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Contenu institutionnel éditable (markdown) — slugs <code className="text-xs">about</code>,{" "}
        <code className="text-xs">poles</code>, etc.
      </p>
      <div className="mt-8 space-y-6">
        {(pages ?? []).map((page) => (
          <PageEditor key={page.id} page={page} />
        ))}
        {!pages?.length ? (
          <p className="text-sm text-muted-foreground">Aucune page — exécutez les migrations et le seed.</p>
        ) : null}
      </div>
    </div>
  );
}
