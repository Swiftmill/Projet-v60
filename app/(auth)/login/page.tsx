import Link from 'next/link';
import { LoginForm } from '@/components/forms/login-form';

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center gap-6 px-6 py-12">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold">Connexion</h1>
        <p className="text-sm text-foreground/70">Rejoignez vos contenus préférés.</p>
      </div>
      <LoginForm />
      <div className="text-center text-sm text-foreground/70">
        <p>
          Pas encore de compte ?{' '}
          <Link className="text-accent" href="/register">
            Inscrivez-vous
          </Link>
        </p>
        <p className="mt-2">
          <Link className="text-accent" href="/reset">
            Mot de passe oublié ?
          </Link>
        </p>
      </div>
    </div>
  );
}
