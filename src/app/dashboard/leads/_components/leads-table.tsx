import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import { DeleteButton } from './delete-button';

type Lead = {
  id: string;
  name: string;
  email: string;
  status: string;
  created_at: string;
};

export function LeadsTable({ leads }: { leads: Lead[] }) {
  if (leads.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-neutral-300 p-8 text-center text-neutral-500">
        Nenhum lead ainda. Crie o primeiro acima.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white">
      <table className="w-full text-sm">
        <thead className="border-b border-neutral-200 bg-neutral-50 text-left text-xs uppercase text-neutral-500">
          <tr>
            <th className="px-4 py-3">Nome</th>
            <th className="px-4 py-3">E-mail</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Criado</th>
            <th className="px-4 py-3 text-right">Ações</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200">
          {leads.map((l) => (
            <tr key={l.id}>
              <td className="px-4 py-3">
                <Link
                  href={`/dashboard/leads/${l.id}`}
                  className="text-brand-600 hover:underline"
                >
                  {l.name}
                </Link>
              </td>
              <td className="px-4 py-3">{l.email}</td>
              <td className="px-4 py-3">
                <StatusBadge status={l.status} />
              </td>
              <td className="px-4 py-3 text-neutral-500">{formatDate(l.created_at)}</td>
              <td className="px-4 py-3 text-right">
                <DeleteButton id={l.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-700',
    contacted: 'bg-yellow-100 text-yellow-700',
    qualified: 'bg-purple-100 text-purple-700',
    won: 'bg-green-100 text-green-700',
    lost: 'bg-red-100 text-red-700',
  };
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
        colors[status] ?? 'bg-neutral-100'
      }`}
    >
      {status}
    </span>
  );
}
