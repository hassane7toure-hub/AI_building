import Link from "next/link";

import { logoutAdmin } from "@/lib/actions/auth";
import type { StaffSession } from "@/lib/auth/staff";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/admin", label: "Tableau de bord" },
  { href: "/admin/pages", label: "Pages & contenu" },
  { href: "/admin/products", label: "Produits" },
  { href: "/admin/leads", label: "Leads / RFQ" },
  { href: "/admin/tenders", label: "Appels d'offres" },
  { href: "/admin/references", label: "Références" },
  { href: "/admin/partners", label: "Partenaires" },
  { href: "/admin/users", label: "Utilisateurs & rôles" },
  { href: "/admin/treasury", label: "Trésorerie" },
  { href: "/admin/reporting", label: "Reporting DG" },
];

export function AdminShell({
  session,
  children,
}: {
  session: StaffSession;
  children: React.ReactNode;
}) {
  const items = nav.filter((item) => item.href !== "/admin/users" || session.isSuperAdmin);
  return (
    <div className="theme-erp flex min-h-screen bg-background">
      <aside className="hidden w-56 shrink-0 border-r bg-card p-4 md:block">
        <p className="text-sm font-bold">GGMM Admin</p>
        <p className="mt-1 truncate text-xs text-muted-foreground">{session.email}</p>
        <nav className="mt-6 flex flex-col gap-1" aria-label="Admin">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b bg-card px-4 py-3">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground md:hidden">
            GGMM Admin
          </Link>
          <div className="ml-auto flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/">Site public</Link>
            </Button>
            <form action={logoutAdmin}>
              <Button variant="ghost" size="sm" type="submit">
                Déconnexion
              </Button>
            </form>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
