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

export type StaffSession = {
  userId: string;
  email: string | undefined;
  roles: string[];
  isSuperAdmin: boolean;
};

export async function getStaffSession(): Promise<StaffSession | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: roleRows } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id);

  const roles = (roleRows ?? []).map((r) => r.role as string);
  if (!roles.some((r) => STAFF_ROLES.has(r))) return null;

  return {
    userId: user.id,
    email: user.email,
    roles,
    isSuperAdmin: roles.includes("super_admin"),
  };
}

export async function requireStaff(): Promise<StaffSession> {
  const session = await getStaffSession();
  if (!session) redirect("/admin/login");
  return session;
}

export async function requireSuperAdmin(): Promise<StaffSession> {
  const session = await requireStaff();
  if (!session.isSuperAdmin) redirect("/admin");
  return session;
}
