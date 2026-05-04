-- ============================================================
-- 0001: Schema inicial
-- ============================================================
create extension if not exists "pgcrypto";

create table public.leads (
  id              uuid        primary key default gen_random_uuid(),
  organization_id text        not null,
  name            text        not null check (length(name) between 1 and 120),
  email           text        not null check (email ~* '^[^@]+@[^@]+\.[^@]+$'),
  status          text        not null default 'new'
                             check (status in ('new','contacted','qualified','lost','won')),
  notes           text,
  created_by      text        not null,        -- Clerk user_id de quem criou
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index idx_leads_org           on public.leads(organization_id);
create index idx_leads_org_created   on public.leads(organization_id, created_at desc);
create unique index uq_leads_org_email on public.leads(organization_id, lower(email));

-- Trigger para manter updated_at
create or replace function public.tg_set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger leads_set_updated_at
  before update on public.leads
  for each row execute function public.tg_set_updated_at();
