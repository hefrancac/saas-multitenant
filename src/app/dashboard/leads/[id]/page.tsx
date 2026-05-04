import { notFound } from 'next/navigation';
import { getLead } from '@/lib/actions/leads';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { formatDate } from '@/lib/utils';

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lead = await getLead(id);

  if (!lead) notFound();

  return (
    <Card>
      <CardHeader>
        <h1 className="text-xl font-semibold">{lead.name}</h1>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p>
          <span className="text-neutral-500">E-mail:</span> {lead.email}
        </p>
        <p>
          <span className="text-neutral-500">Status:</span> {lead.status}
        </p>
        <p>
          <span className="text-neutral-500">Notas:</span> {lead.notes || '—'}
        </p>
        <p>
          <span className="text-neutral-500">Criado em:</span> {formatDate(lead.created_at)}
        </p>
      </CardContent>
    </Card>
  );
}
