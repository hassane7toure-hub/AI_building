"use server";

import { revalidatePath } from "next/cache";

import { requireStaff } from "@/lib/auth/session";

export type AdminActionState = { ok: boolean; message: string };

export async function updateLeadStatus(
  leadId: string,
  status: "new" | "in_progress" | "qualified" | "closed" | "spam"
): Promise<AdminActionState> {
  const { supabase } = await requireStaff();
  const { error } = await supabase.from("leads").update({ status }).eq("id", leadId);
  if (error) {
    console.error("updateLeadStatus", error);
    return { ok: false, message: "Mise à jour impossible." };
  }
  revalidatePath("/admin/leads");
  return { ok: true, message: "Statut mis à jour." };
}
