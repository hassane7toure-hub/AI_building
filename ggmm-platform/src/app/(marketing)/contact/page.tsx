import { ContactForm } from "@/components/marketing/lead-forms";
import { SectionHeading } from "@/components/marketing/site-chrome";

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <SectionHeading
        eyebrow="Contact"
        title="Écrivez-nous"
        description="Pour toute demande institutionnelle ou commerciale hors espace client."
      />
      <ContactForm />
    </div>
  );
}
