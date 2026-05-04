import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h2 className="text-2xl font-semibold">Página não encontrada</h2>
      <Link href="/" className="text-brand-600 underline">
        Voltar ao início
      </Link>
    </div>
  );
}
