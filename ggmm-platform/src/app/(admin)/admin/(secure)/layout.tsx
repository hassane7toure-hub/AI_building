import { redirect } from "next/navigation";

import { AdminShell } from "@/components/admin/admin-shell";
import { getStaffSession, requireStaff } from "@/lib/auth/staff";

export default async function AdminSecureLayout({ children }: { children: React.ReactNode }) {
  const session = await getStaffSession();
  if (!session) redirect("/admin/login");

  return <AdminShell session={session}>{children}</AdminShell>;
}
