import { NextResponse } from "next/server";

import { getAuthUser } from "@/lib/auth/session";
import { fetchExecutiveKpis } from "@/lib/reporting/executive-kpis";

export const revalidate = 900;

const STAFF_ROLES = new Set([
  "super_admin",
  "general_management",
  "sales_director",
  "accounting",
  "stock_manager",
  "logistics_manager",
  "sales_rep",
]);

export async function GET() {
  const { supabase, user } = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }

  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
  const isStaff = (roles ?? []).some((r) => STAFF_ROLES.has(r.role));
  if (!isStaff) {
    return NextResponse.json({ error: "Accès refusé" }, { status: 403 });
  }

  const report = await fetchExecutiveKpis(supabase);
  return NextResponse.json(report);
}
