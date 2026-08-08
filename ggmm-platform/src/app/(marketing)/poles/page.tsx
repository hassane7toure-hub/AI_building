import { SectionHeading } from "@/components/marketing/site-chrome";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const sections = [
  {
    id: "gros",
    title: "Pôle Commerce de gros",
    body: "Distribution de détergents, cosmétiques, parfums et produits de grande consommation pour détaillants et grands comptes.",
  },
  {
    id: "btp",
    title: "Pôle BTP & Travaux publics",
    body: "Réponse aux marchés publics et privés, suivi de projets, appels d'offres et coordination fournisseurs.",
  },
  {
    id: "logistique",
    title: "Pôle Logistique & Transport",
    body: "Planification des livraisons, flotte et optimisation des coûts — intégration progressive au ERP (Phase 3).",
  },
];

export default function PolesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading
        eyebrow="Activités"
        title="Trois pôles, une vision intégrée"
        description="GGMM structure son offre autour du gros, du BTP et de la logistique."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {sections.map((s) => (
          <Card key={s.id} id={s.id} className="scroll-mt-24">
            <CardHeader>
              <CardTitle>{s.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">{s.body}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
