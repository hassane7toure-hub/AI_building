import Link from "next/link";

import { logoutPortal } from "@/lib/actions/auth";
import { requireB2B } from "@/lib/auth/b2b";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";

export default async function PortalHomePage() {
  const session = await requireB2B();
  const supabase = await createClient();

  const { data: documents } = session.partyId
    ? await supabase
        .from("documents")
        .select("id, doc_type, number, status, total, issued_at")
        .eq("party_id", session.partyId)
        .order("created_at", { ascending: false })
        .limit(20)
    : { data: [] };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <header className="flex items-center justify-between gap-4 border-b pb-4">
        <div>
          <h1 className="text-2xl font-semibold">Espace client B2B</h1>
          <p className="text-sm text-muted-foreground">{session.email}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link href="/catalogue">Catalogue</Link>
          </Button>
          <form action={logoutPortal}>
            <Button variant="ghost" size="sm" type="submit">
              Déconnexion
            </Button>
          </form>
        </div>
      </header>

      {!session.partyId ? (
        <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Votre compte n&apos;est pas encore rattaché à une fiche client (
          <code>user_profiles.party_id</code>). Contactez GGMM pour activer commandes et documents.
        </p>
      ) : null}

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Mes documents</h2>
        <div className="mt-4 overflow-x-auto rounded-lg border">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="border-b bg-muted/40">
              <tr>
                <th className="p-3">Type</th>
                <th className="p-3">Numéro</th>
                <th className="p-3">Statut</th>
                <th className="p-3">Montant</th>
              </tr>
            </thead>
            <tbody>
              {(documents ?? []).map((d) => (
                <tr key={d.id} className="border-b">
                  <td className="p-3">{d.doc_type}</td>
                  <td className="p-3 font-mono text-xs">{d.number ?? "—"}</td>
                  <td className="p-3">{d.status}</td>
                  <td className="p-3">{Number(d.total).toLocaleString("fr-FR")} XOF</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!documents?.length ? (
            <p className="p-6 text-muted-foreground">Aucun document pour le moment.</p>
          ) : null}
        </div>
      </section>

      <p className="mt-8 text-sm text-muted-foreground">
        <Link href="/demande-devis" className="text-primary underline">
          Nouvelle demande de prix
        </Link>
      </p>
    </div>
  );
}
