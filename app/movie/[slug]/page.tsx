import Image from 'next/image';
import Link from 'next/link';
import { getMovieBySlug } from '@/lib/api/media';
import { notFound } from 'next/navigation';

interface Props {
  params: { slug: string };
}

export default async function MovieDetailPage({ params }: Props) {
  const movie = await getMovieBySlug(params.slug);
  if (!movie || movie.type !== 'MOVIE') {
    notFound();
  }

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8">
      <div className="grid gap-6 md:grid-cols-[280px,1fr]">
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl">
          <Image src={movie.posterUrl} alt={movie.title} fill className="object-cover" />
        </div>
        <div className="space-y-4">
          <div>
            <h1 className="text-4xl font-bold">{movie.title}</h1>
            <p className="text-sm text-foreground/60">{movie.year} • {movie.movie?.durationMinutes} min</p>
          </div>
          <p className="text-foreground/80">{movie.synopsis}</p>
          <div className="flex flex-wrap gap-2 text-xs uppercase text-foreground/60">
            {movie.genres.map(({ genre }) => (
              <span key={genre.id} className="rounded-full bg-white/10 px-3 py-1">
                {genre.name}
              </span>
            ))}
          </div>
          <div className="flex gap-3">
            <Link className="rounded-md bg-accent px-4 py-2 text-sm font-medium" href={`/watch/movie/${movie.slug}`}>
              Regarder
            </Link>
            {movie.trailerUrl ? (
              <Link className="rounded-md border border-white/20 px-4 py-2 text-sm" href={movie.trailerUrl}>
                Bande-annonce
              </Link>
            ) : null}
          </div>
        </div>
      </div>
      <section>
        <h2 className="text-2xl font-semibold">Commentaires</h2>
        <div className="mt-4 space-y-4">
          {movie.comments.map((comment) => (
            <div key={comment.id} className="rounded-lg border border-white/10 p-4">
              <p className="text-sm text-foreground/60">{comment.user.name ?? comment.user.email}</p>
              <p className="mt-2 text-foreground/90">{comment.body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
