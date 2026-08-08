import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

const STAFF_ROLES = new Set([
  "super_admin",
  "general_management",
  "sales_director",
  "accounting",
  "stock_manager",
  "logistics_manager",
  "sales_rep",
]);

export async function getAuthUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, user };
}

export async function requireStaff() {
  const { supabase, user } = await getAuthUser();
  if (!user) {
    redirect("/admin/login");
  }

  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);

  const isStaff = (roles ?? []).some((r) => STAFF_ROLES.has(r.role));
  if (!isStaff) {
    redirect("/admin/login?error=unauthorized");
  }

  return { supabase, user, roles: roles ?? [] };
}

export async function requireB2BClient() {
  const { supabase, user } = await getAuthUser();
  if (!user) {
    redirect("/portal/login");
  }

  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
  const isB2B = (roles ?? []).some((r) => r.role === "b2b_client");
  const isStaff = (roles ?? []).some((r) => STAFF_ROLES.has(r.role));

  if (!isB2B && !isStaff) {
    redirect("/portal/login?error=unauthorized");
  }

  const { data: profile } = await supabase
    .from("user_profiles")
    .select("party_id, full_name")
    .eq("id", user.id)
    .maybeSingle();

  return { supabase, user, partyId: profile?.party_id ?? null, profile };
}
