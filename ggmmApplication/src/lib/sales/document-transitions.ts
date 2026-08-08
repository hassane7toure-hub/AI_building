/**
 * Document status transitions — Phase 2 implementation reference.
 * See docs/phase2-workflows.md
 */
import type { Database } from "@/types/database.types";

type DocType = "quote" | "order" | "delivery_note" | "invoice" | "credit_note";
type DocStatus = string;

const quoteTransitions: Record<string, DocStatus[]> = {
  draft: ["sent", "cancelled"],
  sent: ["accepted", "rejected", "cancelled"],
  accepted: [],
  rejected: [],
  cancelled: [],
};

const orderTransitions: Record<string, DocStatus[]> = {
  confirmed: ["preparing", "cancelled"],
  preparing: ["partially_delivered", "delivered", "cancelled"],
  partially_delivered: ["delivered"],
  delivered: ["invoiced"],
  invoiced: [],
  cancelled: [],
};

const transitionsByType: Partial<Record<DocType, Record<string, DocStatus[]>>> = {
  quote: quoteTransitions,
  order: orderTransitions,
};

export function canTransition(
  docType: DocType,
  from: DocStatus,
  to: DocStatus
): boolean {
  const map = transitionsByType[docType];
  if (!map) return false;
  return (map[from] ?? []).includes(to);
}

export function assertTransition(docType: DocType, from: DocStatus, to: DocStatus): void {
  if (!canTransition(docType, from, to)) {
    throw new Error(`Transition interdite: ${docType} ${from} → ${to}`);
  }
}

/** Placeholder — wire to Supabase RPC in Phase 2 */
export async function nextDocumentNumber(_docType: DocType): Promise<string> {
  return "DRAFT";
}
