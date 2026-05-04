# SaaS Multi-Tenant — Next.js + Clerk + Supabase RLS

Demo production-ready de SaaS multi-tenant com isolamento de dados via Row Level Security do PostgreSQL.

## Stack

- **Next.js 15** (App Router, Server Actions, TypeScript)
- **Clerk** (autenticação + Organizations)
- **Supabase** (PostgreSQL + RLS)
- **Tailwind CSS** + **Zod**

## Setup

### 1. Instalar dependências

```bash
npm install
cp .env.example .env.local
```

### 2. Configurar Clerk

1. Criar app em https://dashboard.clerk.com
2. Habilitar **Organizations** em **Configure → Organizations Settings**
3. Em **Configure → Sessions → Edit session token**, garantir que o token inclui o claim `o` (padrão atual)
4. Em **Integrations → Supabase**, copiar o **Issuer URL**
5. Em **Webhooks → Add endpoint** (opcional), apontar para `https://seu-dominio.com/api/webhooks/clerk` e copiar o signing secret
6. Copiar publishable key e secret key para `.env.local`

### 3. Configurar Supabase

1. Criar projeto em https://supabase.com
2. **Authentication → Sign In / Up → Third Party Auth → Add provider → Clerk**, colar o Issuer URL do passo anterior
3. **SQL Editor**: rodar as migrations **na ordem**:
   - `supabase/migrations/0001_init_schema.sql`
   - `supabase/migrations/0002_rls_policies.sql`
   - `supabase/migrations/0003_helper_functions.sql`
4. Copiar URL e anon key (Settings → API) para `.env.local`

### 4. Rodar localmente

```bash
npm run dev
```

Abrir http://localhost:3000 e criar uma conta.

## Teste de isolamento (CRÍTICO antes de produção)

1. Criar 2 contas em `/sign-up`
2. Cada uma cria sua própria organização
3. Cada uma cria leads no `/dashboard/leads`
4. Confirmar que nenhuma vê leads da outra
5. (Bônus) No SQL Editor do Supabase, autenticado como user A, tentar:
   ```sql
   select * from leads where organization_id = 'org_da_B';
   ```
   Deve retornar `[]`. Se retornar dados, alguma policy não foi aplicada.

## Arquitetura — defesa em profundidade

A premissa "à prova de vazamento" não vem de uma camada só:

1. **Middleware Clerk** → bloqueia quem não autenticou
2. **Layout do dashboard** → bloqueia quem não tem org ativa
3. **Server Action** → valida `orgId` antes de tocar no banco
4. **Cliente Supabase com `accessToken()`** → JWT fresco a cada request
5. **RLS habilitado + `force`** → última linha de defesa no Postgres
6. **`with check` no INSERT/UPDATE** → impede payloads maliciosos

## Estrutura

```
src/
├── app/                  # Next.js App Router
│   ├── (auth)/           # Route group de auth
│   ├── dashboard/        # Área protegida
│   └── api/webhooks/     # Webhooks externos
├── components/ui/        # Componentes reutilizáveis
├── lib/
│   ├── supabase/         # Clientes server/client/admin
│   ├── actions/          # Server Actions
│   └── validations/      # Schemas Zod
└── types/                # Tipos do banco
```

## Scripts

```bash
npm run dev        # Desenvolvimento
npm run build      # Build de produção
npm run typecheck  # Validar tipos sem buildar
npm run lint       # ESLint
```
