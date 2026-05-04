-- ============================================================
-- 0003: Funções de conveniência (opcional, mas útil)
-- ============================================================

-- Conta leads por status na org atual (já filtra por RLS)
create or replace function public.leads_stats()
returns table (status text, total bigint)
language sql stable security invoker as $$
  select status, count(*)::bigint
  from public.leads
  group by status;
$$;

grant execute on function public.leads_stats() to authenticated;
