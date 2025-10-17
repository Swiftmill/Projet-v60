'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toaster';
import { createEpisodeAction } from '@/lib/admin/media';

interface Props {
  seasonId: string;
}

export function EpisodeForm({ seasonId }: Props) {
  const [pending, setPending] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setPending(true);
    const payload = Object.fromEntries(formData.entries());
    payload.seasonId = seasonId;
    try {
      await createEpisodeAction(payload);
      toast('Épisode créé');
    } catch (error: any) {
      toast(error.message ?? 'Erreur');
    } finally {
      setPending(false);
    }
  };

  return (
    <form action={handleSubmit} className="grid gap-3 md:grid-cols-2">
      <input type="hidden" name="seasonId" value={seasonId} />
      <div className="space-y-2">
        <label className="text-sm font-medium">Numéro</label>
        <Input name="number" type="number" min={1} required />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Titre</label>
        <Input name="title" required />
      </div>
      <div className="md:col-span-2 space-y-2">
        <label className="text-sm font-medium">Synopsis</label>
        <Textarea name="synopsis" rows={3} required />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Durée (minutes)</label>
        <Input name="durationMinutes" type="number" min={1} required />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Date de diffusion</label>
        <Input name="airDate" type="date" />
      </div>
      <div className="md:col-span-2 space-y-2">
        <label className="text-sm font-medium">Miniature URL</label>
        <Input name="thumbnailUrl" />
      </div>
      <div className="md:col-span-2">
        <Button type="submit" disabled={pending}>
          {pending ? 'Création…' : "Ajouter l'épisode"}
        </Button>
      </div>
    </form>
  );
}
