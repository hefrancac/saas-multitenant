import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';

/**
 * ⚠️ ATENÇÃO: este cliente IGNORA RLS.
 * Use SOMENTE em:
 *  - Webhooks com payload assinado e verificado
 *  - Cron jobs internos
 *  - Migrations programáticas
 * NUNCA em código que processa requests de usuários autenticados.
 */
export function createSupabaseAdminClient() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
