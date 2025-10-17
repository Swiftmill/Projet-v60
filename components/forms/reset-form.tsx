'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { resetSchema } from '@/lib/validators/auth';
import { toast } from '@/components/ui/toaster';

export function ResetForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (formData: FormData) => {
    const payload = Object.fromEntries(formData.entries());
    const parsed = resetSchema.safeParse(payload);
    if (!parsed.success) {
      setError('Email invalide');
      return;
    }

    setLoading(true);
    setError(null);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast('Si un compte existe, un lien a été envoyé.');
    setLoading(false);
  };

  return (
    <form action={onSubmit} className="space-y-4">
      <div>
        <label className="text-sm font-medium">Email</label>
        <Input name="email" type="email" placeholder="vous@exemple.com" required />
      </div>
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? 'Envoi…' : 'Envoyer le lien de réinitialisation'}
      </Button>
    </form>
  );
}
