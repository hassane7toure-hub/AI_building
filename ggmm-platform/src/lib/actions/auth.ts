"use server";

import { redirect } from "next/navigation";

import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { ok: boolean; message: string };

export async function loginAdmin(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { ok: false, message: "Email et mot de passe requis." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error || !data.user) {
    return { ok: false, message: "Identifiants incorrects ou compte inconnu." };
  }

  await bootstrapStaffIfNeeded(data.user.id, email);

  redirect("/admin");
}

async function bootstrapStaffIfNeeded(userId: string, email: string) {
  const bootstrapEmail = process.env.ADMIN_BOOTSTRAP_EMAIL?.trim().toLowerCase();
  if (!bootstrapEmail || email.toLowerCase() !== bootstrapEmail) return;

  try {
    const admin = createAdminClient();
    const { data: existing } = await admin
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .limit(1);

    if (existing?.length) return;

    await admin.from("user_profiles").upsert({ id: userId, full_name: email });
    await admin.from("user_roles").insert({ user_id: userId, role: "super_admin" });
  } catch (e) {
    console.error("bootstrapStaffIfNeeded", e);
  }
}

export async function loginB2B(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { ok: false, message: "Email et mot de passe requis." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { ok: false, message: "Connexion impossible. Vérifiez vos identifiants." };
  }

  redirect("/portal");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function logoutAdmin() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function logoutPortal() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/portal/login");
}
