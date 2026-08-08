import Link from "next/link";
import { ArrowRight, Building2, Package, Truck } from "lucide-react";

import { SectionHeading } from "@/components/marketing/site-chrome";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const poles = [
  {
    icon: Package,
    title: "Commerce de gros",
    description: "Détergents, cosmétiques, parfums et produits de grande consommation.",
    href: "/poles#gros",
  },
  {
    icon: Building2,
    title: "BTP & Travaux publics",
    description: "Réalisations, marchés et appels d'offres pour le secteur construction.",
    href: "/poles#btp",
  },
  {
    icon: Truck,
    title: "Logistique & Transport",
    description: "Supply chain, livraisons et optimisation des flux.",
    href: "/poles#logistique",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="ggmm-gradient border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-28">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
              Groupe GGMM
            </p>
            <h1 className="mt-3 font-display text-5xl font-semibold leading-tight text-primary sm:text-6xl">
              Votre partenaire intégré en gros, BTP et logistique
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Une présence digitale premium et, à terme, une plateforme unifiée pour vos achats,
              projets et pilotage — de la demande de prix à la livraison.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/catalogue">
                  Voir le catalogue
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/demande-devis">Demande de prix (RFQ)</Link>
              </Button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {poles.map((pole) => (
              <Card key={pole.title} className="border-border/80 bg-card/90 backdrop-blur">
                <CardHeader className="pb-2">
                  <pole.icon className="size-8 text-accent" aria-hidden />
                  <CardTitle className="text-lg">{pole.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{pole.description}</CardDescription>
                  <Link href={pole.href} className="mt-3 inline-block text-sm font-semibold text-primary">
                    En savoir plus →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Confiance"
          title="Références, partenaires et opportunités"
          description="Découvrez nos réalisations, nos grands comptes et les appels d'offres en cours."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { href: "/references", label: "Réalisations" },
            { href: "/partenaires", label: "Partenaires & grands comptes" },
            { href: "/appels-offres", label: "Appels d'offres" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <span className="font-semibold text-primary">{item.label}</span>
              <span className="mt-2 block text-sm text-muted-foreground">Accéder →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
