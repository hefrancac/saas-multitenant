'use client';

import { Button } from '@/components/ui/button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h2 className="text-2xl font-semibold">Algo deu errado</h2>
      <p className="text-neutral-600">{error.message}</p>
      <Button onClick={reset}>Tentar novamente</Button>
    </div>
  );
}
