import Image from "next/image";

import { ggmmLeadership } from "@/lib/content/assets";
import { Card, CardContent } from "@/components/ui/card";

export function LeadershipSection() {
  return (
    <section aria-labelledby="leadership-heading">
      <h2 id="leadership-heading" className="text-lg font-semibold text-primary">
        Direction
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        L&apos;équipe dirigeante au service de la fiabilité, de la qualité et de la réactivité GGMM.
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {ggmmLeadership.map((person) => (
          <Card key={person.role} className="overflow-hidden">
            <div className="relative aspect-[4/5] w-full bg-muted">
              <Image
                src={person.image}
                alt={person.imageAlt}
                fill
                className="object-cover object-top"
                sizes="(max-width: 640px) 100vw, 320px"
              />
            </div>
            <CardContent className="py-4">
              <p className="font-semibold text-foreground">{person.role}</p>
              <p className="text-sm text-muted-foreground">Global Guinée Moderne Multiservices</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
