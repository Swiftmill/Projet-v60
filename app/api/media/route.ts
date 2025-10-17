import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth/rbac';
import { createMedia } from '@/lib/admin/media';

export async function GET() {
  const media = await prisma.media.findMany({ orderBy: { createdAt: 'desc' }, take: 50 });
  return NextResponse.json({ media });
}

export async function POST(request: Request) {
  await requireAdmin();
  const media = await createMedia(await request.json());
  return NextResponse.json({ media }, { status: 201 });
}
