import { auth } from '@clerk/nextjs/server';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function DashboardHome() {
  const { orgId } = await auth();
  const supabase = createSupabaseServerClient();

  const { count } = await supabase
    .from('leads')
    .select('*', { count: 'exact', head: true });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Visão geral</h1>
      <p className="text-sm text-neutral-500">
        Organização ativa: <code>{orgId}</code>
      </p>

      <Card className="max-w-sm">
        <CardHeader>
          <h2 className="font-medium">Total de leads</h2>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">{count ?? 0}</p>
        </CardContent>
      </Card>
    </div>
  );
}
