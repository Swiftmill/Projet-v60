import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth/session';
import { z } from 'zod';

const schema = z.object({ mediaId: z.string() });

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = schema.parse(await request.json());
  await prisma.watchlist.upsert({
    where: {
      userId_mediaId: {
        userId: user.id,
        mediaId: body.mediaId
      }
    },
    create: {
      userId: user.id,
      mediaId: body.mediaId
    },
    update: {}
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = schema.parse(await request.json());
  await prisma.watchlist
    .delete({
      where: {
        userId_mediaId: {
          userId: user.id,
          mediaId: body.mediaId
        }
      }
    })
    .catch(() => undefined);
  return NextResponse.json({ ok: true });
}
