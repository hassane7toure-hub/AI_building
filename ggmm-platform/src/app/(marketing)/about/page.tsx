import { SectionHeading } from "@/components/marketing/site-chrome";
import { createClient } from "@/lib/supabase/server";

export default async function AboutPage() {
  const supabase = await createClient();
  const { data: page } = await supabase.from("pages").select("*").eq("slug", "about").maybeSingle();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeading
        eyebrow="Institutionnel"
        title={page?.title ?? "À propos de GGMM"}
        description={
          page?.subtitle ??
          "Valeurs, historique et vision — au service du commerce, du BTP et de la logistique."
        }
      />
      <div className="prose prose-neutral mt-10 max-w-none text-muted-foreground">
        <p>{page?.body_md ?? "Contenu éditable depuis l'administration (CMS Phase 1)."}</p>
      </div>
    </div>
  );
}
