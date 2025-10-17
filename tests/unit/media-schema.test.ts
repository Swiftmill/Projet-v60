import { describe, expect, it } from 'vitest';
import { movieSchema } from '@/lib/validators/media';

describe('media schemas', () => {
  it('validates movie payload', () => {
    const payload = {
      type: 'MOVIE',
      title: 'Film Test',
      synopsis: 'Un synopsis suffisant pour le test',
      year: 2024,
      posterUrl: 'https://example.com/poster.jpg',
      bannerUrl: 'https://example.com/banner.jpg',
      trailerUrl: 'https://example.com/trailer.mp4',
      cast: ['Acteur'],
      genres: ['action'],
      durationMinutes: 120
    };

    expect(() => movieSchema.parse(payload)).not.toThrow();
  });
});
