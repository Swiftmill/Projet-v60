import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth/session';
import { z } from 'zod';

const schema = z.object({
  mediaId: z.string().optional(),
  episodeId: z.string().optional(),
  positionSeconds: z.coerce.number().min(0)
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ progress: [] });
  const progress = await prisma.progress.findMany({ where: { userId: user.id } });
  return NextResponse.json({ progress });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = schema.parse(await request.json());
  const existing = await prisma.progress.findFirst({
    where: {
      userId: user.id,
      mediaId: body.mediaId ?? undefined,
      episodeId: body.episodeId ?? undefined
    }
  });

  let progress;
  if (existing) {
    progress = await prisma.progress.update({
      where: { id: existing.id },
      data: { positionSeconds: body.positionSeconds }
    });
  } else {
    progress = await prisma.progress.create({
      data: {
        userId: user.id,
        mediaId: body.mediaId,
        episodeId: body.episodeId,
        positionSeconds: body.positionSeconds
      }
    });
  }

  return NextResponse.json({ progress });
}
