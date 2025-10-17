import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({ q: z.string().min(1) });

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = schema.safeParse({ q: searchParams.get('q') ?? '' });
  if (!parsed.success) {
    return NextResponse.json({ error: 'Query invalide' }, { status: 400 });
  }

  const results = await prisma.media.findMany({
    where: {
      OR: [
        { title: { contains: parsed.data.q, mode: 'insensitive' } },
        { synopsis: { contains: parsed.data.q, mode: 'insensitive' } }
      ]
    },
    take: 20
  });

  return NextResponse.json({ results });
}
