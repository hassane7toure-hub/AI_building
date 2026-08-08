import { requireStaff } from "@/lib/auth/session";

export default async function AdminSalesPage() {
  const { supabase } = await requireStaff();
  const { data: docs } = await supabase
    .from("documents")
    .select("id, doc_type, status, number, total, issued_at, parties ( trade_name, legal_name )")
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <div>
      <h1 className="text-2xl font-semibold">Documents commerciaux</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Devis, commandes, BL et factures — cycle Phase 2 (voir{" "}
        <code className="text-xs">docs/phase2-workflows.md</code>).
      </p>
      <div className="mt-8 overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b bg-muted/50 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-3 py-2">Type</th>
              <th className="px-3 py-2">Numéro</th>
              <th className="px-3 py-2">Client</th>
              <th className="px-3 py-2">Statut</th>
              <th className="px-3 py-2">Total</th>
              <th className="px-3 py-2">Émis</th>
            </tr>
          </thead>
          <tbody>
            {(docs ?? []).map((d) => {
              const raw = d.parties as
                | { trade_name: string | null; legal_name: string }
                | { trade_name: string | null; legal_name: string }[]
                | null;
              const party = Array.isArray(raw) ? raw[0] : raw;
              return (
                <tr key={d.id} className="border-b last:border-0">
                  <td className="px-3 py-2 font-medium">{d.doc_type}</td>
                  <td className="px-3 py-2 font-mono text-xs">{d.number ?? "—"}</td>
                  <td className="px-3 py-2">{party?.trade_name ?? party?.legal_name ?? "—"}</td>
                  <td className="px-3 py-2">{d.status}</td>
                  <td className="px-3 py-2 tabular-nums">{Number(d.total).toLocaleString("fr-FR")}</td>
                  <td className="px-3 py-2 tabular-nums text-muted-foreground">
                    {d.issued_at ? new Date(d.issued_at).toLocaleDateString("fr-FR") : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!docs?.length ? (
          <p className="p-4 text-sm text-muted-foreground">Aucun document — création via portail B2B / commercial.</p>
        ) : null}
      </div>
    </div>
  );
}
