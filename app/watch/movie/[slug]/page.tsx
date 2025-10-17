import { getMoviePlayback } from '@/lib/api/watch';
import { MediaPlayer } from '@/components/media/player';

interface Props {
  params: { slug: string };
}

export default async function WatchMoviePage({ params }: Props) {
  const { media, asset, progress } = await getMoviePlayback(params.slug);
  const subtitles = (asset.subtitles as any[]) ?? [];

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-semibold">{media.title}</h1>
      <MediaPlayer manifestUrl={`${asset.hlsManifestUrl}`} subtitles={subtitles} resumePosition={progress} mediaId={media.id} />
      <p className="text-sm text-foreground/70">{media.synopsis}</p>
    </main>
  );
}
