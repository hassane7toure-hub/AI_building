"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { signOut } from "@/lib/actions/auth";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/admin", label: "Vue d'ensemble", exact: true },
  { href: "/admin/dashboard", label: "Tableau DG" },
  { href: "/admin/leads", label: "Leads & RFQ" },
  { href: "/admin/products", label: "Catalogue" },
  { href: "/admin/pages", label: "Pages CMS" },
  { href: "/admin/tenders", label: "Appels d'offres" },
  { href: "/admin/sales", label: "Ventes (Phase 2)" },
  { href: "/admin/stock", label: "Stocks" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="theme-erp min-h-screen bg-background">
      <header className="border-b bg-card px-4 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="text-sm font-semibold">
              GGMM Admin
            </Link>
            <nav className="hidden flex-wrap gap-1 md:flex" aria-label="Administration">
              {nav.map((item) => {
                const active =
                  item.exact ? pathname === item.href : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">Site public</Link>
            </Button>
            <form action={signOut}>
              <Button type="submit" variant="outline" size="sm">
                Déconnexion
              </Button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
    </div>
  );
}
