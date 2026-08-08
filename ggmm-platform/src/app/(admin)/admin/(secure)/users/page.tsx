import { assignUserRole, inviteStaffUser, removeUserRole } from "@/lib/actions/admin/cms";
import { requireSuperAdmin } from "@/lib/auth/staff";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const roles = [
  "super_admin",
  "general_management",
  "sales_director",
  "accounting",
  "stock_manager",
  "logistics_manager",
  "sales_rep",
  "b2b_client",
] as const;

export default async function AdminUsersPage() {
  await requireSuperAdmin();
  const supabase = await createClient();
  const { data: profiles } = await supabase.from("user_profiles").select("id, full_name, party_id");
  const { data: roleRows } = await supabase.from("user_roles").select("user_id, role");

  const rolesByUser = new Map<string, string[]>();
  (roleRows ?? []).forEach((r) => {
    const list = rolesByUser.get(r.user_id) ?? [];
    list.push(r.role as string);
    rolesByUser.set(r.user_id, list);
  });

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold">Utilisateurs & rôles</h1>
        <p className="text-sm text-muted-foreground">
          Réservé au super admin. Nécessite <code>SUPABASE_SERVICE_ROLE_KEY</code> pour créer des comptes.
        </p>
      </div>

      <form action={inviteStaffUser} className="max-w-lg space-y-3 rounded-lg border p-4">
        <h2 className="font-semibold">Créer un utilisateur</h2>
        <div>
          <Label htmlFor="full_name">Nom</Label>
          <Input id="full_name" name="full_name" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div>
          <Label htmlFor="password">Mot de passe temporaire</Label>
          <Input id="password" name="password" type="password" minLength={8} required />
        </div>
        <div>
          <Label htmlFor="role">Rôle</Label>
          <select id="role" name="role" className="h-10 w-full rounded-md border px-2 text-sm">
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <Button type="submit">Créer</Button>
      </form>

      <form action={assignUserRole} className="max-w-lg space-y-3 rounded-lg border p-4">
        <h2 className="font-semibold">Assigner un rôle (UUID utilisateur)</h2>
        <Input name="user_id" placeholder="UUID auth.users" required />
        <select name="role" className="h-10 w-full rounded-md border px-2 text-sm">
          {roles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        <Button type="submit" variant="secondary">
          Assigner
        </Button>
      </form>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-muted/40">
            <tr>
              <th className="p-3">Utilisateur</th>
              <th className="p-3">Rôles</th>
              <th className="p-3">Retirer un rôle</th>
            </tr>
          </thead>
          <tbody>
            {(profiles ?? []).map((p) => (
              <tr key={p.id} className="border-b">
                <td className="p-3">
                  <div className="font-medium">{p.full_name ?? "—"}</div>
                  <div className="font-mono text-xs text-muted-foreground">{p.id}</div>
                </td>
                <td className="p-3">{(rolesByUser.get(p.id) ?? []).join(", ") || "—"}</td>
                <td className="p-3">
                  {(rolesByUser.get(p.id) ?? []).map((role) => (
                    <form key={role} action={removeUserRole} className="inline-block pr-1">
                      <input type="hidden" name="user_id" value={p.id} />
                      <input type="hidden" name="role" value={role} />
                      <Button type="submit" variant="outline" size="sm" className="mb-1">
                        − {role}
                      </Button>
                    </form>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
