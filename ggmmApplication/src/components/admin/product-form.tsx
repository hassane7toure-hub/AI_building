"use client";

import { useActionState } from "react";

import { upsertProduct, type AdminActionState } from "@/lib/actions/admin/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initial: AdminActionState = { ok: true, message: "" };

export function ProductForm() {
  const [state, action, pending] = useActionState(upsertProduct, initial);

  return (
    <form action={action} className="space-y-4 rounded-lg border bg-card p-4">
      <p className="text-sm font-semibold">Nouveau produit</p>
      {!state.ok && state.message ? (
        <p className="text-sm text-destructive">{state.message}</p>
      ) : null}
      {state.ok && state.message ? (
        <p className="text-sm text-green-700">{state.message}</p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="sku">SKU</Label>
          <Input id="sku" name="sku" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="name">Nom</Label>
          <Input id="name" name="name" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" rows={3} />
      </div>
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="is_public" defaultChecked />
          Visible catalogue public
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="is_active" defaultChecked />
          Actif
        </label>
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Enregistrement…" : "Créer"}
      </Button>
    </form>
  );
}
