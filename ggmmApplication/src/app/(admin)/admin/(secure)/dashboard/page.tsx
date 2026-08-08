import Link from "next/link";

import { requireStaff } from "@/lib/auth/session";
import { fetchExecutiveKpis } from "@/lib/reporting/executive-kpis";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const revalidate = 900;

export default async function ExecutiveDashboardPage() {
  const { supabase } = await requireStaff();
  const report = await fetchExecutiveKpis(supabase);
  const updatedAt = new Date(report.generatedAt).toLocaleString("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div>
      <h1 className="text-2xl font-semibold">Tableau de bord — Direction générale</h1>
      <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
        Synthèse commerciale, financière, stocks et logistique. Données lues depuis Supabase
        (documents, stocks, trésorerie).
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Dernière mise à jour : {updatedAt} · cache page {Math.round(revalidate / 60)} min
      </p>

      <div className="mt-8 space-y-10">
        {report.sections.map((section) => (
          <section key={section.id}>
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              {section.title}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {section.items.map((kpi) => (
                <Card key={kpi.label}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {kpi.label}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-semibold tabular-nums">{kpi.value}</p>
                    {kpi.hint ? (
                      <p className="mt-2 text-xs text-muted-foreground">{kpi.hint}</p>
                    ) : null}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>

      {report.dataHints.length ? (
        <div className="mt-10 rounded-lg border border-amber-200/80 bg-amber-50/50 p-4 text-sm">
          <p className="font-medium text-foreground">Pour compléter les indicateurs</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
            {report.dataHints.map((hint) => (
              <li key={hint}>{hint}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">
            Configuration Supabase :{" "}
            <Link href="/admin" className="font-medium text-primary underline">
              vue d&apos;ensemble admin
            </Link>
            {" · "}
            voir <code className="text-xs">docs/setup-supabase-fr.md</code> et appliquer la migration{" "}
            <code className="text-xs">20260322120300_phase3_kpi_foundation.sql</code> pour trésorerie
            et coûts produits.
          </p>
        </div>
      ) : (
        <p className="mt-8 text-xs text-muted-foreground">
          Tous les indicateurs de base sont alimentés. Modules avancés (tournées, BTP, export
          compta) : voir <code className="text-xs">docs/phase3-modules.md</code>.
        </p>
      )}
    </div>
  );
}
