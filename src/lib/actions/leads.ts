'use server';

import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { CreateLeadSchema, UpdateLeadSchema } from '@/lib/validations/lead';

type ActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string };

async function requireOrg() {
  const { orgId, userId } = await auth();
  if (!userId) throw new Error('Não autenticado');
  if (!orgId) throw new Error('Selecione uma organização');
  return { orgId, userId };
}

export async function listLeads() {
  await requireOrg();
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from('leads')
    .select('id, name, email, status, notes, created_at, updated_at')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getLead(id: string) {
  await requireOrg();
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}

export async function createLead(formData: FormData): Promise<ActionResult<{ id: string }>> {
  try {
    const { orgId, userId } = await requireOrg();

    const parsed = CreateLeadSchema.safeParse({
      name: formData.get('name'),
      email: formData.get('email'),
      status: formData.get('status') ?? 'new',
      notes: formData.get('notes') || null,
    });

    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0].message };
    }

    const supabase = createSupabaseServerClient();

    const { data, error } = await supabase
      .from('leads')
      .insert({
        ...parsed.data,
        organization_id: orgId,
        created_by: userId,
      })
      .select('id')
      .single();

    if (error) {
      if (error.code === '23505') {
        return { ok: false, error: 'Já existe um lead com esse e-mail nesta organização' };
      }
      return { ok: false, error: error.message };
    }

    revalidatePath('/dashboard/leads');
    return { ok: true, data: { id: data.id } };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

export async function updateLead(input: unknown): Promise<ActionResult> {
  try {
    await requireOrg();

    const parsed = UpdateLeadSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };

    const { id, ...patch } = parsed.data;
    const supabase = createSupabaseServerClient();

    const { error } = await supabase.from('leads').update(patch).eq('id', id);

    if (error) return { ok: false, error: error.message };

    revalidatePath('/dashboard/leads');
    revalidatePath(`/dashboard/leads/${id}`);
    return { ok: true, data: undefined };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

export async function deleteLead(id: string): Promise<ActionResult> {
  try {
    await requireOrg();
    const supabase = createSupabaseServerClient();

    const { error } = await supabase.from('leads').delete().eq('id', id);
    if (error) return { ok: false, error: error.message };

    revalidatePath('/dashboard/leads');
    return { ok: true, data: undefined };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}
