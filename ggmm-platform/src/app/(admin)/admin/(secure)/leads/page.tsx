import { updateLeadStatus } from "@/lib/actions/admin/cms";
import { requireStaff } from "@/lib/auth/staff";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";

const statuses = ["new", "in_progress", "qualified", "closed", "spam"] as const;

export default async function AdminLeadsPage() {
  await requireStaff();
  const supabase = await createClient();
  const { data: leads } = await supabase.from("leads").select("*").order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="text-2xl font-semibold">Leads / RFQ</h1>
      <p className="mt-1 text-sm text-muted-foreground">Contact, partenariat et demandes de prix.</p>
      <div className="mt-6 overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b bg-muted/40">
            <tr>
              <th className="p-3">Date</th>
              <th className="p-3">Type</th>
              <th className="p-3">Contact</th>
              <th className="p-3">Message</th>
              <th className="p-3">Statut</th>
            </tr>
          </thead>
          <tbody>
            {(leads ?? []).map((lead) => (
              <tr key={lead.id} className="border-b align-top">
                <td className="p-3 whitespace-nowrap text-xs text-muted-foreground">
                  {new Date(lead.created_at).toLocaleString("fr-FR")}
                </td>
                <td className="p-3">{lead.lead_type}</td>
                <td className="p-3">
                  <div className="font-medium">{lead.contact_name}</div>
                  <div className="text-xs">{lead.email}</div>
                  {lead.company_name ? <div className="text-xs text-muted-foreground">{lead.company_name}</div> : null}
                </td>
                <td className="p-3 max-w-xs">
                  <p className="line-clamp-3">{lead.message}</p>
                  {lead.payload && typeof lead.payload === "object" ? (
                    <pre className="mt-1 text-xs text-muted-foreground">{JSON.stringify(lead.payload)}</pre>
                  ) : null}
                </td>
                <td className="p-3">
                  <form action={updateLeadStatus} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={lead.id} />
                    <select name="status" defaultValue={lead.status} className="h-9 rounded-md border px-2">
                      {statuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <Button type="submit" size="sm">
                      OK
                    </Button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!leads?.length ? <p className="p-6 text-muted-foreground">Aucun lead pour le moment.</p> : null}
      </div>
    </div>
  );
}
