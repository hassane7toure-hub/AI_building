import { redirect } from "next/navigation";

import { getB2BSession } from "@/lib/auth/b2b";

export default async function PortalSecureLayout({ children }: { children: React.ReactNode }) {
  const session = await getB2BSession();
  if (!session) redirect("/portal/login");
  return <div className="theme-erp min-h-screen bg-background">{children}</div>;
}
