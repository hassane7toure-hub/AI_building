import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }

  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
  const allowed = (roles ?? []).some((r) =>
    ["b2b_client", "super_admin", "sales_director", "sales_rep", "general_management"].includes(
      r.role
    )
  );
  if (!allowed) {
    return NextResponse.json({ error: "Accès refusé" }, { status: 403 });
  }

  const { data: profile } = await supabase
    .from("user_profiles")
    .select("party_id")
    .eq("id", user.id)
    .maybeSingle();

  const partyId = profile?.party_id;
  if (!partyId) {
    return NextResponse.json({ error: "Profil client incomplet" }, { status: 400 });
  }

  const url = new URL(request.url);
  const ids = url.searchParams.get("product_ids")?.split(",").filter(Boolean) ?? [];
  if (!ids.length) {
    return NextResponse.json({ prices: [] });
  }

  const { data: party } = await supabase
    .from("parties")
    .select("customer_category")
    .eq("id", partyId)
    .maybeSingle();

  const { data: lists } = await supabase
    .from("price_lists")
    .select("id")
    .eq("is_active", true)
    .eq("customer_category", party?.customer_category ?? "")
    .limit(1);

  const listId = lists?.[0]?.id;
  if (!listId) {
    return NextResponse.json({ prices: ids.map((id) => ({ product_id: id, unit_price: null })) });
  }

  const { data: items } = await supabase
    .from("price_list_items")
    .select("product_id, unit_price")
    .eq("price_list_id", listId)
    .in("product_id", ids);

  const byProduct = new Map((items ?? []).map((i) => [i.product_id, i.unit_price]));
  return NextResponse.json({
    prices: ids.map((id) => ({ product_id: id, unit_price: byProduct.get(id) ?? null })),
  });
}
