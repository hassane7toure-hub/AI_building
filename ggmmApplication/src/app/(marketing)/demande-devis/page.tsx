import { RfqForm } from "@/components/marketing/lead-forms";
import { SectionHeading } from "@/components/marketing/site-chrome";

export default function DemandeDevisPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <SectionHeading
        eyebrow="RFQ"
        title="Demande de prix"
        description="Décrivez vos produits et volumes — notre équipe commerciale vous répondra avec une proposition adaptée."
      />
      <RfqForm />
    </div>
  );
}
