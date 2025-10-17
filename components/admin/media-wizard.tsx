'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { createMedia } from '@/lib/admin/media';
import { toast } from '@/components/ui/toaster';

interface Props {
  genres: { id: string; name: string; slug: string }[];
}

export function MediaWizard({ genres }: Props) {
  const [type, setType] = useState<'MOVIE' | 'SERIES'>('MOVIE');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    const entries = Object.fromEntries(formData.entries());
    entries.type = type;
    entries.cast = entries.cast ? String(entries.cast).split(',').map((item) => item.trim()) : [];
    entries.genres = formData.getAll('genres');
    setIsSubmitting(true);
    try {
      await createMedia(entries);
      toast('Média créé');
    } catch (error: any) {
      toast(error.message ?? 'Erreur');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button type="button" variant={type === 'MOVIE' ? 'default' : 'secondary'} onClick={() => setType('MOVIE')}>
          Film
        </Button>
        <Button type="button" variant={type === 'SERIES' ? 'default' : 'secondary'} onClick={() => setType('SERIES')}>
          Série
        </Button>
      </div>
      <form action={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium">Titre</label>
          <Input name="title" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Année</label>
          <Input name="year" type="number" required />
        </div>
        <div className="md:col-span-2 space-y-2">
          <label className="text-sm font-medium">Synopsis</label>
          <Textarea name="synopsis" rows={4} required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Poster URL</label>
          <Input name="posterUrl" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Bannière URL</label>
          <Input name="bannerUrl" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Bande-annonce (URL)</label>
          <Input name="trailerUrl" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Distribution (séparé par des virgules)</label>
          <Input name="cast" />
        </div>
        <div className="md:col-span-2 space-y-2">
          <label className="text-sm font-medium">Genres</label>
          <div className="flex flex-wrap gap-3">
            {genres.map((genre) => (
              <label key={genre.id} className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="genres" value={genre.slug} />
                {genre.name}
              </label>
            ))}
          </div>
        </div>
        {type === 'MOVIE' ? (
          <div className="space-y-2">
            <label className="text-sm font-medium">Durée (minutes)</label>
            <Input name="durationMinutes" type="number" min={1} required />
          </div>
        ) : null}
        <div className="md:col-span-2">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Enregistrement…' : 'Créer' }
          </Button>
        </div>
      </form>
    </div>
  );
}
