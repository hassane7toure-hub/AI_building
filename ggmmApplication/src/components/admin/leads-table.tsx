"use client";

import { updateLeadStatus } from "@/lib/actions/admin/leads";

type Lead = {
  id: string;
  lead_type: string;
  status: string;
  contact_name: string;
  email: string;
  company_name: string | null;
  created_at: string;
};

const statuses = ["new", "in_progress", "qualified", "closed", "spam"] as const;

export function LeadsTable({ leads }: { leads: Lead[] }) {
  if (!leads.length) {
    return <p className="text-sm text-muted-foreground">Aucun lead pour le moment.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b bg-muted/50 text-xs uppercase text-muted-foreground">
          <tr>
            <th className="px-3 py-2">Date</th>
            <th className="px-3 py-2">Type</th>
            <th className="px-3 py-2">Contact</th>
            <th className="px-3 py-2">Entreprise</th>
            <th className="px-3 py-2">Statut</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-b last:border-0">
              <td className="px-3 py-2 tabular-nums text-muted-foreground">
                {new Date(lead.created_at).toLocaleDateString("fr-FR")}
              </td>
              <td className="px-3 py-2 font-medium">{lead.lead_type}</td>
              <td className="px-3 py-2">
                <div>{lead.contact_name}</div>
                <div className="text-xs text-muted-foreground">{lead.email}</div>
              </td>
              <td className="px-3 py-2">{lead.company_name ?? "—"}</td>
              <td className="px-3 py-2">
                <select
                  className="rounded-md border bg-background px-2 py-1 text-xs"
                  defaultValue={lead.status}
                  onChange={(e) =>
                    void updateLeadStatus(lead.id, e.target.value as (typeof statuses)[number])
                  }
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
