import { requireStaff } from "@/lib/auth/session";

export default async function AdminStockPage() {
  const { supabase } = await requireStaff();
  const { data: levels } = await supabase
    .from("stock_levels")
    .select(
      `
      quantity_on_hand,
      quantity_reserved,
      min_threshold,
      products ( sku, name ),
      warehouses ( code, name )
    `
    )
    .order("quantity_on_hand", { ascending: true });

  return (
    <div>
      <h1 className="text-2xl font-semibold">Stocks</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Niveaux par entrepôt, réservations commandes (Phase 2) et seuils d&apos;alerte.
      </p>
      <div className="mt-8 overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b bg-muted/50 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-3 py-2">Entrepôt</th>
              <th className="px-3 py-2">Produit</th>
              <th className="px-3 py-2">Disponible</th>
              <th className="px-3 py-2">Réservé</th>
              <th className="px-3 py-2">Seuil min</th>
            </tr>
          </thead>
          <tbody>
            {(levels ?? []).map((row, idx) => {
              const rawProduct = row.products as
                | { sku: string; name: string }
                | { sku: string; name: string }[]
                | null;
              const rawWarehouse = row.warehouses as
                | { code: string; name: string }
                | { code: string; name: string }[]
                | null;
              const product = Array.isArray(rawProduct) ? rawProduct[0] : rawProduct;
              const warehouse = Array.isArray(rawWarehouse) ? rawWarehouse[0] : rawWarehouse;
              const low =
                Number(row.quantity_on_hand) - Number(row.quantity_reserved) <=
                Number(row.min_threshold);
              return (
                <tr key={idx} className={low ? "border-b bg-amber-50/50 last:border-0" : "border-b last:border-0"}>
                  <td className="px-3 py-2">{warehouse?.code ?? "—"}</td>
                  <td className="px-3 py-2">
                    <span className="font-mono text-xs">{product?.sku}</span> — {product?.name}
                  </td>
                  <td className="px-3 py-2 tabular-nums">{row.quantity_on_hand}</td>
                  <td className="px-3 py-2 tabular-nums">{row.quantity_reserved}</td>
                  <td className="px-3 py-2 tabular-nums">{row.min_threshold}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!levels?.length ? (
          <p className="p-4 text-sm text-muted-foreground">
            Aucun stock — créez organisation, entrepôt et niveaux via seed Phase 2.
          </p>
        ) : null}
      </div>
    </div>
  );
}
