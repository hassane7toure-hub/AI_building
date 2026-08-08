import { deleteTreasuryAccount, upsertTreasuryAccount } from "@/lib/actions/admin/cms";
import { requireStaff } from "@/lib/auth/staff";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function AdminTreasuryPage() {
  await requireStaff();
  const supabase = await createClient();
  const { data: accounts, error } = await supabase.from("treasury_accounts").select("*").order("name");

  if (error) {
    return (
      <div>
        <h1 className="text-2xl font-semibold">Trésorerie</h1>
        <p className="mt-4 text-sm text-amber-800">
          Table non disponible — appliquez la migration{" "}
          <code className="text-xs">20260322120400_phase3_kpi_foundation.sql</code> sur Supabase.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Trésorerie</h1>
      <form action={upsertTreasuryAccount} className="flex max-w-xl flex-wrap items-end gap-2 rounded-lg border p-4">
        <div>
          <Label htmlFor="name">Nom</Label>
          <Input id="name" name="name" placeholder="Banque principale" required />
        </div>
        <select name="account_type" className="h-10 rounded-md border px-2 text-sm">
          <option value="bank">bank</option>
          <option value="cash">cash</option>
        </select>
        <Input name="balance" type="number" placeholder="Solde" defaultValue={0} />
        <Input name="currency" defaultValue="XOF" className="w-24" />
        <Button type="submit">Ajouter</Button>
      </form>
      <ul className="space-y-3">
        {(accounts ?? []).map((a) => (
          <li key={a.id} className="flex flex-wrap items-end gap-2 rounded-lg border p-4">
            <form action={upsertTreasuryAccount} className="flex flex-wrap gap-2">
              <input type="hidden" name="id" value={a.id} />
              <Input name="name" defaultValue={a.name} />
              <select name="account_type" defaultValue={a.account_type} className="h-10 rounded-md border px-2">
                <option value="bank">bank</option>
                <option value="cash">cash</option>
              </select>
              <Input name="balance" type="number" defaultValue={a.balance} />
              <Input name="currency" defaultValue={a.currency} className="w-24" />
              <Button type="submit" size="sm">
                Sauver
              </Button>
            </form>
            <form action={deleteTreasuryAccount}>
              <input type="hidden" name="id" value={a.id} />
              <Button type="submit" variant="outline" size="sm">
                Supprimer
              </Button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
