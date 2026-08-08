import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

export type B2BSession = {
  userId: string;
  email: string | undefined;
  partyId: string | null;
};

export async function getB2BSession(): Promise<B2BSession | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: roles } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id);

  const isB2B = (roles ?? []).some((r) => r.role === "b2b_client");
  if (!isB2B) return null;

  const { data: profile } = await supabase
    .from("user_profiles")
    .select("party_id")
    .eq("id", user.id)
    .maybeSingle();

  return {
    userId: user.id,
    email: user.email,
    partyId: profile?.party_id ?? null,
  };
}

export async function requireB2B(): Promise<B2BSession> {
  const session = await getB2BSession();
  if (!session) redirect("/portal/login");
  return session;
}
