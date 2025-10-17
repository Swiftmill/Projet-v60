'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toaster';
import { updateMediaAction } from '@/lib/admin/media';

interface Props {
  media: {
    id: string;
    type: 'MOVIE' | 'SERIES';
    title: string;
    synopsis: string;
    year: number;
    posterUrl: string;
    bannerUrl: string;
    trailerUrl: string | null;
    cast: string[];
    genres: { genre: { id: string; name: string; slug: string } }[];
  };
  allGenres: { id: string; name: string; slug: string }[];
}

export function MediaEditor({ media, allGenres }: Props) {
  const [pending, setPending] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setPending(true);
    const payload = Object.fromEntries(formData.entries());
    payload.type = media.type;
    payload.cast = payload.cast ? String(payload.cast).split(',').map((item) => item.trim()) : [];
    payload.genres = formData.getAll('genres');
    try {
      await updateMediaAction(media.id, payload);
      toast('Mise à jour enregistrée');
    } catch (error: any) {
      toast(error.message ?? 'Erreur');
    } finally {
      setPending(false);
    }
  };

  return (
    <form action={handleSubmit} className="grid gap-4 md:grid-cols-2">
      <input type="hidden" name="type" value={media.type} />
      <div className="space-y-2">
        <label className="text-sm font-medium">Titre</label>
        <Input name="title" defaultValue={media.title} required />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Année</label>
        <Input name="year" type="number" defaultValue={media.year} required />
      </div>
      <div className="md:col-span-2 space-y-2">
        <label className="text-sm font-medium">Synopsis</label>
        <Textarea name="synopsis" rows={4} defaultValue={media.synopsis} required />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Poster URL</label>
        <Input name="posterUrl" defaultValue={media.posterUrl} required />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Bannière URL</label>
        <Input name="bannerUrl" defaultValue={media.bannerUrl} required />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Bande-annonce</label>
        <Input name="trailerUrl" defaultValue={media.trailerUrl ?? ''} />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Distribution</label>
        <Input name="cast" defaultValue={media.cast.join(', ')} />
      </div>
      <div className="md:col-span-2 space-y-2">
        <label className="text-sm font-medium">Genres</label>
        <div className="flex flex-wrap gap-3">
          {allGenres.map((genre) => (
            <label key={genre.id} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="genres"
                value={genre.slug}
                defaultChecked={media.genres.some((g) => g.genre.slug === genre.slug)}
              />
              {genre.name}
            </label>
          ))}
        </div>
      </div>
      <div className="md:col-span-2">
        <Button type="submit" disabled={pending}>
          {pending ? 'Sauvegarde…' : 'Sauvegarder'}
        </Button>
      </div>
    </form>
  );
}
