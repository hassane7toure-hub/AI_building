import { PartnershipForm } from "@/components/marketing/lead-forms";
import { SectionHeading } from "@/components/marketing/site-chrome";

export default function PartenariatPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <SectionHeading
        eyebrow="Partenariat"
        title="Devenir partenaire GGMM"
        description="Distribution, grands comptes ou co-traitance — présentez votre projet."
      />
      <PartnershipForm />
    </div>
  );
}
