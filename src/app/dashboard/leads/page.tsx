import { listLeads } from '@/lib/actions/leads';
import { LeadForm } from './_components/lead-form';
import { LeadsTable } from './_components/leads-table';

export default async function LeadsPage() {
  const leads = await listLeads();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Leads</h1>
        <p className="text-sm text-neutral-500">
          {leads.length} {leads.length === 1 ? 'registro' : 'registros'} nesta organização
        </p>
      </div>

      <LeadForm />
      <LeadsTable leads={leads} />
    </div>
  );
}
