import { prisma } from '@/lib/prisma';
import { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface SearchProps {
  searchParams: { q?: string };
}

export default async function SearchPage({ searchParams }: SearchProps) {
  const query = searchParams.q ?? '';
  const results = query
    ? await prisma.media.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { synopsis: { contains: query, mode: 'insensitive' } }
          ]
        },
        take: 30
      })
    : [];

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10">
      <h1 className="text-3xl font-semibold">Recherche</h1>
      <Suspense fallback={<p>Chargement…</p>}>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {results.map((item) => (
            <Link key={item.id} href={`/${item.type === 'MOVIE' ? 'movie' : 'series'}/${item.slug}`} className="rounded-lg border border-white/10">
              <div className="relative aspect-[2/3]">
                <Image src={item.posterUrl} alt={item.title} fill className="object-cover" />
              </div>
              <div className="p-3">
                <p className="font-medium">{item.title}</p>
                <p className="text-xs text-foreground/60">{item.year}</p>
              </div>
            </Link>
          ))}
        </div>
      </Suspense>
    </main>
  );
}
