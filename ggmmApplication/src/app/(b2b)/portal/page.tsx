import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function B2BPortalPlaceholder() {
  return (
    <div className="theme-erp flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <div className="max-w-md rounded-xl border bg-card p-8 text-center shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Phase 2</p>
        <h1 className="mt-2 text-2xl font-semibold">Espace client B2B</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Catalogue tarifé, commandes, factures et encours — disponible après activation du portail
          (auth Supabase + rôle <code className="text-xs">b2b_client</code>).
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Retour au site public</Link>
        </Button>
      </div>
    </div>
  );
}
