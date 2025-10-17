'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { loginSchema } from '@/lib/validators/auth';
import { z } from 'zod';
import { toast } from '@/components/ui/toaster';

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    setError(null);
    const payload = Object.fromEntries(formData.entries());
    const parsed = loginSchema.safeParse(payload);
    if (!parsed.success) {
      setError('Vérifiez vos informations');
      return;
    }

    setIsLoading(true);
    const result = await signIn('credentials', {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: true,
      callbackUrl: '/'
    });

    if (result?.error) {
      setError('Identifiants invalides');
      setIsLoading(false);
    } else {
      toast('Connexion réussie');
    }
  }

  return (
    <form action={onSubmit} className="space-y-4">
      <div>
        <label className="text-sm font-medium">Email</label>
        <Input name="email" type="email" placeholder="vous@exemple.com" required />
      </div>
      <div>
        <label className="text-sm font-medium">Mot de passe</label>
        <Input name="password" type="password" placeholder="••••••••" required />
      </div>
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Connexion…' : 'Se connecter'}
      </Button>
    </form>
  );
}
