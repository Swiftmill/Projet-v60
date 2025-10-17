import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  await prisma.comment.deleteMany();
  await prisma.progress.deleteMany();
  await prisma.watchlist.deleteMany();
  await prisma.mediaGenre.deleteMany();
  await prisma.genre.deleteMany();
  await prisma.episode.deleteMany();
  await prisma.season.deleteMany();
  await prisma.series.deleteMany();
  await prisma.movie.deleteMany();
  await prisma.media.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();

  const genres = await prisma.genre.createMany({
    data: [
      { name: 'Action', slug: 'action' },
      { name: 'Drame', slug: 'drame' },
      { name: 'Science-Fiction', slug: 'science-fiction' }
    ]
  });

  const admin = await prisma.user.create({
    data: {
      email: 'admin@demo.dev',
      name: 'Admin',
      role: 'ADMIN',
      password: await hash('Admin123!', 10),
      profile: { create: { bio: 'Administrateur StreamFlow' } }
    }
  });

  const user = await prisma.user.create({
    data: {
      email: 'user@demo.dev',
      name: 'Utilisateur',
      role: 'USER',
      password: await hash('User123!', 10),
      profile: { create: { bio: 'Fan de séries' } }
    }
  });

  for (let index = 0; index < 6; index++) {
    const media = await prisma.media.create({
      data: {
        type: 'MOVIE',
        title: `Film Démo ${index + 1}`,
        slug: `film-demo-${index + 1}`,
        synopsis: 'Un film de démonstration pour StreamFlow.',
        year: 2020 + index,
        posterUrl: `https://picsum.photos/seed/movie${index}/400/600`,
        bannerUrl: `https://picsum.photos/seed/movie-banner${index}/1200/600`,
        trailerUrl: 'https://example.com/trailer.mp4',
        cast: ['Acteur 1', 'Acteur 2'],
        genres: {
          create: [{ genre: { connect: { slug: 'action' } } }]
        },
        movie: {
          create: {
            durationMinutes: 120
          }
        }
      }
    });

    const asset = await prisma.asset.create({
      data: {
        ownerType: 'MOVIE',
        ownerId: media.id,
        hlsManifestUrl: `https://example.com/hls/movie${index}.m3u8`,
        storageKeyPrefix: `movies/movie${index}`,
        subtitles: [{ language: 'fr', label: 'Français', url: 'https://example.com/subs/fr.vtt' }],
        qualities: [
          { label: '720p', bitrate: 2500, resolution: '1280x720' },
          { label: '1080p', bitrate: 5000, resolution: '1920x1080' }
        ]
      }
    });

    await prisma.movie.update({ where: { mediaId: media.id }, data: { assetId: asset.id } });
  }

  const seriesMedia = await Promise.all(
    Array.from({ length: 2 }).map((_, index) =>
      prisma.media.create({
        data: {
          type: 'SERIES',
          title: `Série Démo ${index + 1}`,
          slug: `serie-demo-${index + 1}`,
          synopsis: 'Une série de démonstration.',
          year: 2018 + index,
          posterUrl: `https://picsum.photos/seed/series${index}/400/600`,
          bannerUrl: `https://picsum.photos/seed/series-banner${index}/1200/600`,
          trailerUrl: 'https://example.com/trailer-series.mp4',
          cast: ['Actrice 1', 'Acteur 3'],
          genres: {
            create: [{ genre: { connect: { slug: 'drame' } } }]
          },
          series: { create: {} }
        }
      })
    )
  );

  for (const serie of seriesMedia) {
    for (let seasonNumber = 1; seasonNumber <= 2; seasonNumber++) {
      const season = await prisma.season.create({
        data: {
          seriesId: serie.id,
          number: seasonNumber,
          title: `Saison ${seasonNumber}`,
          synopsis: 'Synopsis de saison.',
          posterUrl: `https://picsum.photos/seed/season${seasonNumber}/600/400`
        }
      });

      for (let episodeNumber = 1; episodeNumber <= 2; episodeNumber++) {
        const episode = await prisma.episode.create({
          data: {
            seasonId: season.id,
            number: episodeNumber,
            title: `Episode ${episodeNumber}`,
            synopsis: 'Synopsis épisode.',
            durationMinutes: 45,
            airDate: new Date(2020, episodeNumber, seasonNumber),
            thumbnailUrl: `https://picsum.photos/seed/episode${episodeNumber}/800/450`
          }
        });

        const episodeAsset = await prisma.asset.create({
          data: {
            ownerType: 'EPISODE',
            ownerId: episode.id,
            hlsManifestUrl: `https://example.com/hls/serie${serie.id}-s${seasonNumber}e${episodeNumber}.m3u8`,
            storageKeyPrefix: `series/${serie.slug}/s${seasonNumber}e${episodeNumber}`,
            subtitles: [{ language: 'fr', label: 'Français', url: 'https://example.com/subs/fr.vtt' }],
            qualities: [{ label: '720p', bitrate: 2500, resolution: '1280x720' }]
          }
        });

        await prisma.episode.update({ where: { id: episode.id }, data: { assetId: episodeAsset.id } });
      }
    }
  }

  const firstMovie = await prisma.media.findFirst({ where: { type: 'MOVIE' } });
  if (firstMovie) {
    await prisma.watchlist.create({ data: { userId: user.id, mediaId: firstMovie.id } });
    await prisma.progress.create({ data: { userId: user.id, mediaId: firstMovie.id, positionSeconds: 600 } });
    await prisma.comment.create({ data: { userId: user.id, mediaId: firstMovie.id, body: 'Excellent film !', rating: 5 } });
  }

  console.log('Seed completed');
}

main().finally(async () => {
  await prisma.$disconnect();
});
