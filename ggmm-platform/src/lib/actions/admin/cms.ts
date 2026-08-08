"use server";

import { revalidatePath } from "next/cache";

import { requireStaff, requireSuperAdmin } from "@/lib/auth/staff";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export type ActionResult = { ok: boolean; message: string };

function ok(message: string): ActionResult {
  return { ok: true, message };
}

function fail(message: string): ActionResult {
  return { ok: false, message };
}

export async function upsertPage(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const supabase = await createClient();
  const id = String(formData.get("id") ?? "").trim() || undefined;
  const slug = String(formData.get("slug") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const subtitle = String(formData.get("subtitle") ?? "").trim() || null;
  const body_md = String(formData.get("body_md") ?? "").trim() || null;
  const is_published = formData.get("is_published") === "on";

  if (!slug || !title) return fail("Slug et titre obligatoires.");

  const payload = { slug, title, subtitle, body_md, is_published, published_at: is_published ? new Date().toISOString() : null };

  const { error } = id
    ? await supabase.from("pages").update(payload).eq("id", id)
    : await supabase.from("pages").insert(payload);

  if (error) return fail(error.message);
  revalidatePath("/admin/pages");
  revalidatePath("/about");
  return ok("Page enregistrée.");
}

export async function deletePage(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const id = String(formData.get("id"));
  const supabase = await createClient();
  const { error } = await supabase.from("pages").delete().eq("id", id);
  if (error) return fail(error.message);
  revalidatePath("/admin/pages");
  return ok("Page supprimée.");
}

export async function upsertProduct(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const supabase = await createClient();
  const id = String(formData.get("id") ?? "").trim() || undefined;
  const sku = String(formData.get("sku") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim() || null;
  const category_id = String(formData.get("category_id") ?? "").trim() || null;
  const unit_cost = Number(formData.get("unit_cost") ?? 0) || 0;
  const is_public = formData.get("is_public") === "on";
  const is_active = formData.get("is_active") !== "off";

  if (!sku || !name) return fail("SKU et nom obligatoires.");

  const payload = {
    sku,
    name,
    description,
    category_id,
    unit_cost,
    is_public,
    is_active,
    image_url: String(formData.get("image_url") ?? "").trim() || null,
  };

  const { error } = id
    ? await supabase.from("products").update(payload).eq("id", id)
    : await supabase.from("products").insert(payload);

  if (error) return fail(error.message);
  revalidatePath("/admin/products");
  revalidatePath("/catalogue");
  return ok("Produit enregistré.");
}

export async function deleteProduct(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const id = String(formData.get("id"));
  const supabase = await createClient();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return fail(error.message);
  revalidatePath("/admin/products");
  revalidatePath("/catalogue");
  return ok("Produit supprimé.");
}

export async function updateLeadStatus(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const id = String(formData.get("id"));
  const status = String(formData.get("status"));
  const supabase = await createClient();
  const { error } = await supabase.from("leads").update({ status }).eq("id", id);
  if (error) return fail(error.message);
  revalidatePath("/admin/leads");
  return ok("Statut mis à jour.");
}

export async function upsertTender(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const supabase = await createClient();
  const id = String(formData.get("id") ?? "").trim() || undefined;
  const reference_code = String(formData.get("reference_code") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim() || null;
  const deadline = String(formData.get("deadline") ?? "").trim() || null;
  const status = String(formData.get("status") ?? "open");
  const document_url = String(formData.get("document_url") ?? "").trim() || null;
  const is_published = formData.get("is_published") === "on";
  const pole = String(formData.get("pole") ?? "btp");

  if (!reference_code || !title) return fail("Référence et titre obligatoires.");

  const payload = {
    reference_code,
    title,
    summary,
    deadline: deadline || null,
    status,
    document_url,
    is_published,
    pole,
  };

  const { error } = id
    ? await supabase.from("tenders").update(payload).eq("id", id)
    : await supabase.from("tenders").insert(payload);

  if (error) return fail(error.message);
  revalidatePath("/admin/tenders");
  revalidatePath("/appels-offres");
  return ok("Appel d'offres enregistré.");
}

export async function deleteTender(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const supabase = await createClient();
  const { error } = await supabase.from("tenders").delete().eq("id", String(formData.get("id")));
  if (error) return fail(error.message);
  revalidatePath("/admin/tenders");
  return ok("Supprimé.");
}

export async function upsertPartner(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const supabase = await createClient();
  const id = String(formData.get("id") ?? "").trim() || undefined;
  const name = String(formData.get("name") ?? "").trim();
  const tier = String(formData.get("tier") ?? "partner");
  const website_url = String(formData.get("website_url") ?? "").trim() || null;
  const logo_url = String(formData.get("logo_url") ?? "").trim() || null;
  const is_published = formData.get("is_published") === "on";

  if (!name) return fail("Nom obligatoire.");

  const payload = { name, tier, website_url, logo_url, is_published };
  const { error } = id
    ? await supabase.from("partners").update(payload).eq("id", id)
    : await supabase.from("partners").insert(payload);

  if (error) return fail(error.message);
  revalidatePath("/admin/partners");
  revalidatePath("/partenaires");
  return ok("Partenaire enregistré.");
}

export async function deletePartner(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const supabase = await createClient();
  const { error } = await supabase.from("partners").delete().eq("id", String(formData.get("id")));
  if (error) return fail(error.message);
  revalidatePath("/admin/partners");
  return ok("Supprimé.");
}

export async function upsertReference(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const supabase = await createClient();
  const id = String(formData.get("id") ?? "").trim() || undefined;
  const title = String(formData.get("title") ?? "").trim();
  const client_name = String(formData.get("client_name") ?? "").trim() || null;
  const summary = String(formData.get("summary") ?? "").trim() || null;
  const year = Number(formData.get("year") ?? "") || null;
  const is_published = formData.get("is_published") === "on";

  if (!title) return fail("Titre obligatoire.");

  const payload = { title, client_name, summary, year, is_published };
  const { error } = id
    ? await supabase.from("references_portfolio").update(payload).eq("id", id)
    : await supabase.from("references_portfolio").insert(payload);

  if (error) return fail(error.message);
  revalidatePath("/admin/references");
  revalidatePath("/references");
  return ok("Référence enregistrée.");
}

export async function deleteReference(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const supabase = await createClient();
  const { error } = await supabase
    .from("references_portfolio")
    .delete()
    .eq("id", String(formData.get("id")));
  if (error) return fail(error.message);
  revalidatePath("/admin/references");
  return ok("Supprimé.");
}

export async function assignUserRole(formData: FormData): Promise<ActionResult> {
  await requireSuperAdmin();
  const userId = String(formData.get("user_id") ?? "").trim();
  const role = String(formData.get("role") ?? "").trim();
  if (!userId || !role) return fail("Utilisateur et rôle requis.");

  const supabase = await createClient();
  const { error } = await supabase
    .from("user_roles")
    .upsert({ user_id: userId, role }, { onConflict: "user_id,role" });
  if (error) return fail(error.message);
  revalidatePath("/admin/users");
  return ok("Rôle assigné.");
}

export async function removeUserRole(formData: FormData): Promise<ActionResult> {
  await requireSuperAdmin();
  const userId = String(formData.get("user_id") ?? "").trim();
  const role = String(formData.get("role") ?? "").trim();
  if (!userId || !role) return fail("Utilisateur et rôle requis.");

  const supabase = await createClient();
  const { error } = await supabase.from("user_roles").delete().eq("user_id", userId).eq("role", role);
  if (error) return fail(error.message);
  revalidatePath("/admin/users");
  return ok("Rôle retiré.");
}

export async function inviteStaffUser(formData: FormData): Promise<ActionResult> {
  await requireSuperAdmin();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const role = String(formData.get("role") ?? "sales_rep");
  const full_name = String(formData.get("full_name") ?? "").trim() || email;

  if (!email || password.length < 8) return fail("Email et mot de passe (8+ caractères) requis.");

  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name },
  });

  if (error || !data.user) return fail(error?.message ?? "Création impossible.");

  await admin.from("user_profiles").upsert({ id: data.user.id, full_name });
  await admin.from("user_roles").upsert({ user_id: data.user.id, role });

  revalidatePath("/admin/users");
  return ok(`Utilisateur ${email} créé avec le rôle ${role}.`);
}

export async function upsertTreasuryAccount(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const supabase = await createClient();
  const id = String(formData.get("id") ?? "").trim() || undefined;
  const name = String(formData.get("name") ?? "").trim();
  const account_type = String(formData.get("account_type") ?? "bank");
  const balance = Number(formData.get("balance") ?? 0);
  const currency = String(formData.get("currency") ?? "XOF");

  if (!name) return fail("Nom obligatoire.");

  const payload = { name, account_type, balance, currency, is_active: true };
  const { error } = id
    ? await supabase.from("treasury_accounts").update(payload).eq("id", id)
    : await supabase.from("treasury_accounts").insert(payload);

  if (error) return fail(error.message);
  revalidatePath("/admin/treasury");
  revalidatePath("/admin/reporting");
  return ok("Compte enregistré.");
}

export async function deleteTreasuryAccount(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const supabase = await createClient();
  const { error } = await supabase
    .from("treasury_accounts")
    .delete()
    .eq("id", String(formData.get("id")));
  if (error) return fail(error.message);
  revalidatePath("/admin/treasury");
  return ok("Compte supprimé.");
}

export async function upsertCategory(formData: FormData): Promise<ActionResult> {
  await requireStaff();
  const supabase = await createClient();
  const slug = String(formData.get("slug") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  if (!slug || !name) return fail("Slug et nom requis.");
  const { error } = await supabase.from("product_categories").upsert({ slug, name });
  if (error) return fail(error.message);
  revalidatePath("/admin/products");
  return ok("Catégorie enregistrée.");
}
