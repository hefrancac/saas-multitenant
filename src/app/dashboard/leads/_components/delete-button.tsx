'use client';

import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { deleteLead } from '@/lib/actions/leads';

export function DeleteButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm('Tem certeza que quer excluir este lead?')) return;
    startTransition(async () => {
      const res = await deleteLead(id);
      if (!res.ok) alert(res.error);
    });
  }

  return (
    <Button variant="danger" onClick={handleDelete} disabled={isPending}>
      {isPending ? '…' : 'Excluir'}
    </Button>
  );
}
