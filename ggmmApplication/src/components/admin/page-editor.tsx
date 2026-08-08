"use client";

import { useActionState } from "react";

import { savePage, type AdminActionState } from "@/lib/actions/admin/pages";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type PageRow = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  body_md: string | null;
  is_published: boolean;
};

const initial: AdminActionState = { ok: true, message: "" };

export function PageEditor({ page }: { page: PageRow }) {
  const [state, action, pending] = useActionState(savePage, initial);

  return (
    <form action={action} className="rounded-lg border bg-card p-4">
      <input type="hidden" name="id" value={page.id} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-sm font-semibold">{page.slug}</p>
        {state.message ? (
          <p className={`text-xs ${state.ok ? "text-green-700" : "text-destructive"}`}>{state.message}</p>
        ) : null}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs font-medium" htmlFor={`title-${page.id}`}>
            Titre
          </label>
          <Input id={`title-${page.id}`} name="title" defaultValue={page.title} required />
          <input type="hidden" name="slug" value={page.slug} />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-medium" htmlFor={`subtitle-${page.id}`}>
            Sous-titre
          </label>
          <Input id={`subtitle-${page.id}`} name="subtitle" defaultValue={page.subtitle ?? ""} />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <label className="text-xs font-medium" htmlFor={`body-${page.id}`}>
          Corps (markdown)
        </label>
        <Textarea id={`body-${page.id}`} name="body_md" rows={6} defaultValue={page.body_md ?? ""} />
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="is_published" defaultChecked={page.is_published} />
          Publié
        </label>
        <Button type="submit" size="sm" disabled={pending}>
          {pending ? "…" : "Enregistrer"}
        </Button>
      </div>
    </form>
  );
}
