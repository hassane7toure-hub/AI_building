import { AdminShell } from "@/components/admin/admin-shell";
import { requireStaff } from "@/lib/auth/session";

export default async function AdminSecureLayout({ children }: { children: React.ReactNode }) {
  await requireStaff();
  return <AdminShell>{children}</AdminShell>;
}
