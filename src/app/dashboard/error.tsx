'use client';

import { Button } from '@/components/ui/button';

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-6">
      <h2 className="text-lg font-semibold text-red-800">Erro ao carregar</h2>
      <p className="text-sm text-red-700">{error.message}</p>
      <Button onClick={reset} variant="danger">
        Tentar novamente
      </Button>
    </div>
  );
}
