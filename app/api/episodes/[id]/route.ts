import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth/rbac';
import { episodeSchema } from '@/lib/validators/media';

interface Params {
  params: { id: string };
}

export async function GET(_request: Request, { params }: Params) {
  const episode = await prisma.episode.findUnique({ where: { id: params.id } });
  if (!episode) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ episode });
}

export async function PATCH(request: Request, { params }: Params) {
  await requireAdmin();
  const data = episodeSchema.omit({ seasonId: true }).parse(await request.json());
  const episode = await prisma.episode.update({
    where: { id: params.id },
    data: {
      number: data.number,
      title: data.title,
      synopsis: data.synopsis,
      durationMinutes: data.durationMinutes,
      airDate: data.airDate,
      thumbnailUrl: data.thumbnailUrl || null
    }
  });
  return NextResponse.json({ episode });
}

export async function DELETE(_request: Request, { params }: Params) {
  await requireAdmin();
  await prisma.episode.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
