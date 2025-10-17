import Image from 'next/image';
import Link from 'next/link';
import { getSeriesBySlug } from '@/lib/api/media';
import { notFound } from 'next/navigation';

interface Props {
  params: { slug: string };
}

export default async function SeriesDetailPage({ params }: Props) {
  const series = await getSeriesBySlug(params.slug);
  if (!series || series.type !== 'SERIES') {
    notFound();
  }

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8">
      <div className="grid gap-6 md:grid-cols-[280px,1fr]">
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl">
          <Image src={series.posterUrl} alt={series.title} fill className="object-cover" />
        </div>
        <div className="space-y-4">
          <div>
            <h1 className="text-4xl font-bold">{series.title}</h1>
            <p className="text-sm text-foreground/60">{series.year}</p>
          </div>
          <p className="text-foreground/80">{series.synopsis}</p>
          <div className="flex flex-wrap gap-2 text-xs uppercase text-foreground/60">
            {series.genres.map(({ genre }) => (
              <span key={genre.id} className="rounded-full bg-white/10 px-3 py-1">
                {genre.name}
              </span>
            ))}
          </div>
          <Link className="inline-flex w-fit rounded-md bg-accent px-4 py-2 text-sm font-medium" href={`/watch/series/${series.slug}/s1e1`}>
            Regarder
          </Link>
        </div>
      </div>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Saisons</h2>
        {series.seasons.map((season) => (
          <div key={season.id} className="rounded-xl border border-white/10 p-4">
            <h3 className="text-xl font-semibold">Saison {season.number}</h3>
            <p className="text-sm text-foreground/70">{season.synopsis}</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {season.episodes.map((episode) => (
                <Link
                  key={episode.id}
                  href={`/watch/series/${series.slug}/s${season.number}e${episode.number}`}
                  className="rounded-lg border border-white/10 p-3"
                >
                  <p className="font-medium">
                    Épisode {episode.number} • {episode.title}
                  </p>
                  <p className="text-xs text-foreground/60">{episode.durationMinutes} minutes</p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
