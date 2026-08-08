"use server";

import { revalidatePath } from "next/cache";

import { requireStaff } from "@/lib/auth/session";
import { reserveStockForOrder } from "@/lib/inventory/reserve-for-order";
import { assertTransition } from "@/lib/sales/document-transitions";
import { createClient } from "@/lib/supabase/server";

export async function transitionDocument(
  documentId: string,
  docType: "quote" | "order",
  fromStatus: string,
  toStatus: string
) {
  await requireStaff();
  assertTransition(docType, fromStatus, toStatus);

  const supabase = await createClient();

  if (docType === "quote" && fromStatus === "draft" && toStatus === "sent") {
    const { data: number, error: rpcError } = await supabase.rpc("next_document_number", {
      p_type: "quote",
    });
    if (rpcError) throw rpcError;

    const { error } = await supabase
      .from("documents")
      .update({ status: toStatus, number, issued_at: new Date().toISOString() })
      .eq("id", documentId)
      .eq("status", fromStatus);

    if (error) throw error;
    revalidatePath("/admin/sales");
    return;
  }

  if (docType === "order" && toStatus === "confirmed") {
    const { data: order } = await supabase
      .from("documents")
      .select("id, organization_id")
      .eq("id", documentId)
      .maybeSingle();

    const { data: lines } = await supabase
      .from("document_lines")
      .select("product_id, quantity")
      .eq("document_id", documentId);

    const { data: warehouse } = await supabase
      .from("warehouses")
      .select("id")
      .eq("organization_id", order?.organization_id ?? "")
      .limit(1)
      .maybeSingle();

    if (warehouse && lines?.length) {
      const result = await reserveStockForOrder(
        documentId,
        warehouse.id,
        lines
          .filter((l) => l.product_id)
          .map((l) => ({ productId: l.product_id!, quantity: Number(l.quantity) }))
      );
      if (!result.ok) {
        throw new Error(result.message);
      }
    }
  }

  const { error } = await supabase
    .from("documents")
    .update({ status: toStatus })
    .eq("id", documentId)
    .eq("status", fromStatus);

  if (error) throw error;
  revalidatePath("/admin/sales");
}
