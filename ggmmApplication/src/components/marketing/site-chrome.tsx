import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "À propos" },
  { href: "/poles", label: "Pôles" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/references", label: "Références" },
  { href: "/partenaires", label: "Partenaires" },
  { href: "/appels-offres", label: "Appels d'offres" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight text-primary">
          GGMM
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/demande-devis">Demande de prix</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/partenariat">Partenariat</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold">GGMM</p>
          <p className="mt-2 text-sm text-primary-foreground/75">
            Commerce de gros · BTP · Logistique — une plateforme au service de la performance.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Liens rapides</p>
          <ul className="mt-3 space-y-2 text-primary-foreground/80">
            <li>
              <Link href="/catalogue" className="hover:text-white">
                Catalogue
              </Link>
            </li>
            <li>
              <Link href="/appels-offres" className="hover:text-white">
                Appels d&apos;offres
              </Link>
            </li>
            <li>
              <Link href="/portal" className="hover:text-white">
                Espace B2B (Phase 2)
              </Link>
            </li>
          </ul>
        </div>
        <div className="text-sm text-primary-foreground/80">
          <p>&copy; {new Date().getFullYear()} GGMM. Tous droits réservés.</p>
          <Link href="/admin" className="mt-2 inline-block text-xs opacity-60 hover:opacity-100">
            Administration
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <header className={cn("max-w-2xl", className)}>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{eyebrow}</p>
      <h1 className="mt-2 text-4xl font-semibold text-primary sm:text-5xl">{title}</h1>
      {description ? (
        <p className="mt-4 text-lg text-muted-foreground text-balance">{description}</p>
      ) : null}
    </header>
  );
}
