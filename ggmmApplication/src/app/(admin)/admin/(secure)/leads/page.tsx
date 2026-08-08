import { LeadsTable } from "@/components/admin/leads-table";
import { requireStaff } from "@/lib/auth/session";

export default async function AdminLeadsPage() {
  const { supabase } = await requireStaff();
  const { data: leads } = await supabase
    .from("leads")
    .select("id, lead_type, status, contact_name, email, company_name, created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div>
      <h1 className="text-2xl font-semibold">Leads & RFQ</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Contact, demandes de prix et partenariats — qualification commerciale.
      </p>
      <div className="mt-8">
        <LeadsTable leads={leads ?? []} />
      </div>
    </div>
  );
}
