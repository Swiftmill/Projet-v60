import Link from 'next/link';
import { RegisterForm } from '@/components/forms/register-form';

export default function RegisterPage() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center gap-6 px-6 py-12">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold">Créer un compte</h1>
        <p className="text-sm text-foreground/70">Accédez à StreamFlow en quelques secondes.</p>
      </div>
      <RegisterForm />
      <div className="text-center text-sm text-foreground/70">
        <p>
          Déjà inscrit ?{' '}
          <Link className="text-accent" href="/login">
            Connectez-vous
          </Link>
        </p>
      </div>
    </div>
  );
}
