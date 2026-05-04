import Link from 'next/link';
import type { Route } from 'next';

const items: { href: Route; label: string }[] = [
  { href: '/dashboard', label: 'Visão geral' },
  { href: '/dashboard/leads', label: 'Leads' },
];

export function Sidebar() {
  return (
    <aside className="w-56 border-r border-neutral-200 bg-white p-4">
      <div className="mb-6 text-lg font-bold">SaaS</div>
      <nav className="flex flex-col gap-1">
        {items.map((i) => (
          <Link
            key={i.href}
            href={i.href}
            className="rounded px-3 py-2 text-sm hover:bg-neutral-100"
          >
            {i.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
