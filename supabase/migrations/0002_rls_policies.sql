-- ============================================================
-- 0002: Row Level Security
-- ============================================================

-- Helper: extrai org_id ativo do JWT da Clerk
create or replace function public.requesting_org_id()
returns text language sql stable as $$
  select coalesce(
    auth.jwt() -> 'o' ->> 'id',   -- Clerk session token (formato atual)
    auth.jwt() ->> 'org_id'       -- fallback
  );
$$;

-- Helper: extrai user_id (sub do JWT)
create or replace function public.requesting_user_id()
returns text language sql stable as $$
  select auth.jwt() ->> 'sub';
$$;

-- Helper: role do usuário na org (admin/basic_member)
create or replace function public.requesting_org_role()
returns text language sql stable as $$
  select auth.jwt() -> 'o' ->> 'rol';
$$;

-- Habilitar RLS
alter table public.leads enable row level security;
alter table public.leads force row level security;

-- SELECT
create policy "leads_tenant_select"
  on public.leads for select to authenticated
  using (organization_id = public.requesting_org_id());

-- INSERT
create policy "leads_tenant_insert"
  on public.leads for insert to authenticated
  with check (
    organization_id = public.requesting_org_id()
    and created_by   = public.requesting_user_id()
  );

-- UPDATE
create policy "leads_tenant_update"
  on public.leads for update to authenticated
  using      (organization_id = public.requesting_org_id())
  with check (organization_id = public.requesting_org_id());

-- DELETE — só admins da org podem deletar
create policy "leads_tenant_delete_admin"
  on public.leads for delete to authenticated
  using (
    organization_id = public.requesting_org_id()
    and public.requesting_org_role() = 'admin'
  );
