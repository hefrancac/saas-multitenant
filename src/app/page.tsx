import Link from 'next/link';
import type { Route } from 'next';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl font-bold">SaaS Multi-Tenant</h1>
      <p className="max-w-xl text-center text-neutral-600">
        Demo com Next.js, Clerk Organizations e Supabase RLS.
      </p>
      <div className="flex gap-3">
        <Link href={'/sign-in' as Route}>
          <Button>Entrar</Button>
        </Link>
        <Link href={'/sign-up' as Route}>
          <Button variant="secondary">Criar conta</Button>
        </Link>
      </div>
    </main>
  );
}
