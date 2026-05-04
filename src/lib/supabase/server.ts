import { createClient } from '@supabase/supabase-js';
import { auth } from '@clerk/nextjs/server';
import type { Database } from '@/types/database';

/**
 * Server-side Supabase client integrado com Clerk via Third Party Auth.
 * O token da sessão é obtido a cada request, e o Supabase aplica RLS
 * com base nas claims do JWT (sub, o.id, o.rol).
 */
export function createSupabaseServerClient() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      async accessToken() {
        const { getToken } = await auth();
        return (await getToken()) ?? null;
      },
    },
  );
}
