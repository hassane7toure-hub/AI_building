import { requireStaff } from "@/lib/auth/session";

export default async function AdminTendersPage() {
  const { supabase } = await requireStaff();
  const { data: tenders } = await supabase
    .from("tenders")
    .select("reference_code, title, pole, deadline, status, is_published")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="text-2xl font-semibold">Appels d&apos;offres</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Publication des AO ouverts — upload PDF via Storage (Phase 1.1).
      </p>
      <div className="mt-8 overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="border-b bg-muted/50 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-3 py-2">Réf.</th>
              <th className="px-3 py-2">Titre</th>
              <th className="px-3 py-2">Pôle</th>
              <th className="px-3 py-2">Échéance</th>
              <th className="px-3 py-2">Statut</th>
            </tr>
          </thead>
          <tbody>
            {(tenders ?? []).map((t) => (
              <tr key={t.reference_code} className="border-b last:border-0">
                <td className="px-3 py-2 font-mono text-xs">{t.reference_code}</td>
                <td className="px-3 py-2">{t.title}</td>
                <td className="px-3 py-2">{t.pole}</td>
                <td className="px-3 py-2 tabular-nums">
                  {t.deadline ? new Date(t.deadline).toLocaleDateString("fr-FR") : "—"}
                </td>
                <td className="px-3 py-2">{t.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
