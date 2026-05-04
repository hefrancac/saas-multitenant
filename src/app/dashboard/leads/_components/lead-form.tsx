'use client';

import { useTransition, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { createLead } from '@/lib/actions/leads';

export function LeadForm() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function onSubmit(formData: FormData) {
    setError(null);
    setSuccess(false);
    startTransition(async () => {
      const res = await createLead(formData);
      if (!res.ok) {
        setError(res.error);
      } else {
        setSuccess(true);
        (document.getElementById('lead-form') as HTMLFormElement)?.reset();
      }
    });
  }

  return (
    <Card>
      <CardHeader>
        <h2 className="font-medium">Novo lead</h2>
      </CardHeader>
      <CardContent>
        <form id="lead-form" action={onSubmit} className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="name">Nome</Label>
            <Input id="name" name="name" required />
          </div>
          <div>
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" name="email" type="email" required />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="notes">Notas (opcional)</Label>
            <Input id="notes" name="notes" />
          </div>

          {error && <p className="text-sm text-red-600 md:col-span-2">{error}</p>}
          {success && <p className="text-sm text-green-600 md:col-span-2">Lead criado!</p>}

          <div className="md:col-span-2">
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Salvando…' : 'Criar lead'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
