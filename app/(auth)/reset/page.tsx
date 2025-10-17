import Link from 'next/link';
import { ResetForm } from '@/components/forms/reset-form';

export default function ResetPage() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center gap-6 px-6 py-12">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold">Réinitialiser le mot de passe</h1>
        <p className="text-sm text-foreground/70">Recevez un lien sécurisé sur votre email.</p>
      </div>
      <ResetForm />
      <div className="text-center text-sm text-foreground/70">
        <Link className="text-accent" href="/login">
          Retour à la connexion
        </Link>
      </div>
    </div>
  );
}
