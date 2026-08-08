import { SectionHeading } from "@/components/marketing/site-chrome";
import { createClient } from "@/lib/supabase/server";

export default async function PartenairesPage() {
  const supabase = await createClient();
  const { data: partners } = await supabase
    .from("partners")
    .select("*")
    .eq("is_published", true)
    .order("sort_order");

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading
        eyebrow="Écosystème"
        title="Partenaires & grands comptes"
        description="Ils nous font confiance pour la distribution, les projets et la logistique."
      />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(partners ?? []).map((p) => (
          <li key={p.id} className="rounded-xl border bg-card p-6">
            <p className="font-semibold text-primary">{p.name}</p>
            <p className="mt-1 text-xs uppercase tracking-wide text-accent">{p.tier}</p>
          </li>
        ))}
        {!partners?.length ? (
          <li className="text-muted-foreground">Liste partenaires à compléter.</li>
        ) : null}
      </ul>
    </div>
  );
}
