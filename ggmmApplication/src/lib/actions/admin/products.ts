"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { requireStaff } from "@/lib/auth/session";

export type AdminActionState = { ok: boolean; message: string };

const productSchema = z.object({
  sku: z.string().min(2),
  name: z.string().min(2),
  description: z.string().optional(),
  is_public: z.coerce.boolean(),
  is_active: z.coerce.boolean(),
});

export async function upsertProduct(_prev: AdminActionState, formData: FormData): Promise<AdminActionState> {
  const { supabase } = await requireStaff();
  const id = String(formData.get("id") ?? "").trim() || undefined;

  const parsed = productSchema.safeParse({
    sku: formData.get("sku"),
    name: formData.get("name"),
    description: formData.get("description") || undefined,
    is_public: formData.get("is_public") === "on",
    is_active: formData.get("is_active") === "on",
  });

  if (!parsed.success) {
    return { ok: false, message: "Champs invalides." };
  }

  const row = {
    sku: parsed.data.sku,
    name: parsed.data.name,
    description: parsed.data.description ?? null,
    is_public: parsed.data.is_public,
    is_active: parsed.data.is_active,
  };

  const { error } = id
    ? await supabase.from("products").update(row).eq("id", id)
    : await supabase.from("products").insert(row);

  if (error) {
    console.error("upsertProduct", error);
    return { ok: false, message: error.message.includes("unique") ? "SKU déjà utilisé." : "Enregistrement impossible." };
  }

  revalidatePath("/admin/products");
  revalidatePath("/catalogue");
  return { ok: true, message: id ? "Produit mis à jour." : "Produit créé." };
}

export async function toggleProductPublic(id: string, isPublic: boolean): Promise<void> {
  const { supabase } = await requireStaff();
  await supabase.from("products").update({ is_public: isPublic }).eq("id", id);
  revalidatePath("/admin/products");
  revalidatePath("/catalogue");
}

export async function toggleProductPublicAction(id: string, isPublic: boolean) {
  await toggleProductPublic(id, isPublic);
}
