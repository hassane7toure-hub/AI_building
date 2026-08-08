import Link from "next/link";

import { SectionHeading } from "@/components/marketing/site-chrome";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";

export default async function AppelsOffresPage() {
  const supabase = await createClient();
  const { data: tenders } = await supabase
    .from("tenders")
    .select("*")
    .eq("is_published", true)
    .order("deadline", { ascending: true });

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading
        eyebrow="Opportunités"
        title="Appels d'offres"
        description="Consultez les marchés ouverts et téléchargez les cahiers des charges lorsqu'ils sont disponibles."
      />
      <div className="mt-10 overflow-x-auto rounded-xl border">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="p-4 font-semibold">Réf.</th>
              <th className="p-4 font-semibold">Titre</th>
              <th className="p-4 font-semibold">Échéance</th>
              <th className="p-4 font-semibold">Statut</th>
              <th className="p-4 font-semibold">Document</th>
            </tr>
          </thead>
          <tbody>
            {(tenders ?? []).map((t) => (
              <tr key={t.id} className="border-b last:border-0">
                <td className="p-4 font-mono text-xs">{t.reference_code}</td>
                <td className="p-4">{t.title}</td>
                <td className="p-4">{t.deadline ?? "—"}</td>
                <td className="p-4 capitalize">{t.status}</td>
                <td className="p-4">
                  {t.document_url ? (
                    <Link href={t.document_url} className="font-semibold text-primary underline">
                      PDF
                    </Link>
                  ) : (
                    "Sur demande"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!tenders?.length ? (
          <p className="p-6 text-muted-foreground">Aucun appel d&apos;offres publié.</p>
        ) : null}
      </div>
      <Button asChild className="mt-8">
        <Link href="/contact">Poser une question</Link>
      </Button>
    </div>
  );
}
