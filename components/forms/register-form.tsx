'use client';

import { useState, useTransition } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { registerSchema } from '@/lib/validators/auth';
import { registerUser } from '@/lib/auth/actions';
import { toast } from '@/components/ui/toaster';

export function RegisterForm() {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const onSubmit = (formData: FormData) => {
    setError(null);
    const payload = Object.fromEntries(formData.entries());
    const parsed = registerSchema.safeParse(payload);
    if (!parsed.success) {
      setError('Corrigez les champs saisis.');
      return;
    }

    startTransition(async () => {
      try {
        await registerUser(parsed.data);
        toast('Compte créé, vous pouvez vous connecter.');
      } catch (error: any) {
        setError(error.message ?? 'Erreur inattendue.');
      }
    });
  };

  return (
    <form action={onSubmit} className="space-y-4">
      <div>
        <label className="text-sm font-medium">Nom complet</label>
        <Input name="name" placeholder="Jane Doe" required />
      </div>
      <div>
        <label className="text-sm font-medium">Email</label>
        <Input name="email" type="email" placeholder="vous@exemple.com" required />
      </div>
      <div>
        <label className="text-sm font-medium">Mot de passe</label>
        <Input name="password" type="password" placeholder="••••••••" required />
      </div>
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? 'Création…' : "Créer un compte"}
      </Button>
    </form>
  );
}
