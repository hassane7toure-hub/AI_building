"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { requireStaff } from "@/lib/auth/session";

export type AdminActionState = { ok: boolean; message: string };

const pageSchema = z.object({
  slug: z.string().min(2),
  title: z.string().min(2),
  subtitle: z.string().optional(),
  body_md: z.string().optional(),
  is_published: z.coerce.boolean(),
});

export async function savePage(_prev: AdminActionState, formData: FormData): Promise<AdminActionState> {
  const { supabase } = await requireStaff();
  const id = String(formData.get("id") ?? "").trim() || undefined;

  const parsed = pageSchema.safeParse({
    slug: formData.get("slug"),
    title: formData.get("title"),
    subtitle: formData.get("subtitle") || undefined,
    body_md: formData.get("body_md") || undefined,
    is_published: formData.get("is_published") === "on",
  });

  if (!parsed.success) {
    return { ok: false, message: "Champs invalides." };
  }

  const row = {
    slug: parsed.data.slug,
    title: parsed.data.title,
    subtitle: parsed.data.subtitle ?? null,
    body_md: parsed.data.body_md ?? null,
    is_published: parsed.data.is_published,
    published_at: parsed.data.is_published ? new Date().toISOString() : null,
  };

  const { error } = id
    ? await supabase.from("pages").update(row).eq("id", id)
    : await supabase.from("pages").insert(row);

  if (error) {
    console.error("savePage", error);
    return { ok: false, message: "Enregistrement impossible." };
  }

  revalidatePath("/admin/pages");
  revalidatePath("/about");
  revalidatePath("/poles");
  return { ok: true, message: "Page enregistrée." };
}
