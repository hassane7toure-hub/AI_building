import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function AdminHomePage() {
  return (
    <div className="theme-erp min-h-screen bg-background">
      <header className="border-b bg-card px-4 py-3">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="text-sm font-semibold">GGMM Admin</span>
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            Site public
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-semibold">Back-office (Phase 1 CMS)</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Connexion Supabase Auth + rôle staff requis. Modules prévus : pages CMS, catalogue,
          leads/RFQ, puis ventes et stocks (Phase 2).
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {["Pages & contenu", "Produits", "Leads / RFQ", "Appels d'offres", "Utilisateurs & rôles"].map(
            (label) => (
              <li key={label} className="rounded-lg border bg-card p-4 text-sm font-medium">
                {label}
                <span className="mt-1 block text-xs font-normal text-muted-foreground">À brancher</span>
              </li>
            )
          )}
        </ul>
        <Button asChild variant="outline" className="mt-8">
          <Link href="/catalogue">Voir le catalogue public</Link>
        </Button>
      </main>
    </div>
  );
}
