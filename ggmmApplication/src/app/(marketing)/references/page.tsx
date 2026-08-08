import { SectionHeading } from "@/components/marketing/site-chrome";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";

export default async function ReferencesPage() {
  const supabase = await createClient();
  const { data: items } = await supabase
    .from("references_portfolio")
    .select("*")
    .eq("is_published", true)
    .order("sort_order");

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading
        eyebrow="Réalisations"
        title="Références & projets"
        description="Quelques exemples de missions menées pour nos clients."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {(items ?? []).map((ref) => (
          <Card key={ref.id}>
            <CardHeader>
              <CardTitle>{ref.title}</CardTitle>
              {ref.client_name ? (
                <p className="text-sm text-muted-foreground">{ref.client_name}</p>
              ) : null}
            </CardHeader>
            <CardContent className="text-muted-foreground">{ref.summary}</CardContent>
          </Card>
        ))}
        {!items?.length ? (
          <p className="text-muted-foreground">Références à publier depuis le CMS.</p>
        ) : null}
      </div>
    </div>
  );
}
