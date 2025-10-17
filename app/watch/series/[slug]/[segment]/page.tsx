import { getEpisodePlayback } from '@/lib/api/watch';
import { MediaPlayer } from '@/components/media/player';

interface Props {
  params: { slug: string; segment: string };
}

export default async function WatchEpisodePage({ params }: Props) {
  const { series, season, episode, asset, progress } = await getEpisodePlayback(params.slug, params.segment);
  const subtitles = (asset.subtitles as any[]) ?? [];

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-semibold">
        {series.title} — S{season.number}E{episode.number} {episode.title}
      </h1>
      <MediaPlayer
        manifestUrl={`${asset.hlsManifestUrl}`}
        subtitles={subtitles}
        resumePosition={progress}
        mediaId={series.id}
        episodeId={episode.id}
      />
      <p className="text-sm text-foreground/70">{episode.synopsis}</p>
    </main>
  );
}
