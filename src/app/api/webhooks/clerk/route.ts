import { Webhook } from 'svix';
import { headers } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const secret = process.env.CLERK_WEBHOOK_SECRET;
  if (!secret) return new NextResponse('Missing secret', { status: 500 });

  const h = await headers();
  const svixId = h.get('svix-id');
  const svixTimestamp = h.get('svix-timestamp');
  const svixSignature = h.get('svix-signature');

  if (!svixId || !svixTimestamp || !svixSignature) {
    return new NextResponse('Missing svix headers', { status: 400 });
  }

  const body = await req.text();
  const wh = new Webhook(secret);

  let evt: { type: string; data: unknown };
  try {
    evt = wh.verify(body, {
      'svix-id': svixId,
      'svix-timestamp': svixTimestamp,
      'svix-signature': svixSignature,
    }) as typeof evt;
  } catch {
    return new NextResponse('Invalid signature', { status: 400 });
  }

  // Aqui você pode sincronizar dados extras (ex: criar registro de billing por org)
  // Use o admin client para isso, pois não há sessão do usuário no contexto.
  switch (evt.type) {
    case 'organization.created':
      // Ex: inicializar dados padrão da nova org
      break;
    case 'organization.deleted':
      // Ex: marcar dados como arquivados
      break;
  }

  return NextResponse.json({ received: true });
}
