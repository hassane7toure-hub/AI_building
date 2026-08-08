import { PortalShell } from "@/components/b2b/portal-shell";
import { requireB2BClient } from "@/lib/auth/session";

export default async function PortalSecureLayout({ children }: { children: React.ReactNode }) {
  await requireB2BClient();
  return <PortalShell>{children}</PortalShell>;
}
