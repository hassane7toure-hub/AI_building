/**
 * Reserve stock when an order is confirmed — Phase 2.
 * See docs/phase2-workflows.md
 */
import { createClient } from "@/lib/supabase/server";

export type ReserveLine = {
  productId: string;
  quantity: number;
};

export type ReserveResult =
  | { ok: true }
  | { ok: false; reason: "insufficient_stock" | "error"; message: string };

export async function reserveStockForOrder(
  orderId: string,
  warehouseId: string,
  lines: ReserveLine[]
): Promise<ReserveResult> {
  const supabase = await createClient();

  for (const line of lines) {
    const { data: level } = await supabase
      .from("stock_levels")
      .select("id, quantity_on_hand, quantity_reserved")
      .eq("warehouse_id", warehouseId)
      .eq("product_id", line.productId)
      .maybeSingle();

    if (!level) {
      return {
        ok: false,
        reason: "insufficient_stock",
        message: `Pas de stock pour le produit ${line.productId}`,
      };
    }

    const available =
      Number(level.quantity_on_hand) - Number(level.quantity_reserved);
    if (available < line.quantity) {
      return {
        ok: false,
        reason: "insufficient_stock",
        message: `Stock insuffisant pour ${line.productId}`,
      };
    }

    const { error: moveError } = await supabase.from("stock_movements").insert({
      warehouse_id: warehouseId,
      product_id: line.productId,
      movement_type: "reservation",
      quantity: line.quantity,
      related_document_id: orderId,
      notes: "Réservation commande confirmée",
    });

    if (moveError) {
      console.error("reserveStockForOrder movement", moveError);
      return { ok: false, reason: "error", message: moveError.message };
    }

    const { error: updateError } = await supabase
      .from("stock_levels")
      .update({
        quantity_reserved: Number(level.quantity_reserved) + line.quantity,
      })
      .eq("id", level.id);

    if (updateError) {
      console.error("reserveStockForOrder level", updateError);
      return { ok: false, reason: "error", message: updateError.message };
    }
  }

  return { ok: true };
}
