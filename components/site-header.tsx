"use client";

import Link from 'next/link';
import { useSession } from 'next-auth/react';

export function SiteHeader() {
  const { data } = useSession();
  const user = data?.user;

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-lg font-semibold text-accent">
          StreamFlow
        </Link>
        <nav className="flex items-center gap-4 text-sm text-foreground/70">
          <Link href="/">Accueil</Link>
          <Link href="/search">Recherche</Link>
          {user ? (
            <>
              <Link href="/account">Mon compte</Link>
              {user.role === 'ADMIN' ? <Link href="/admin">Admin</Link> : null}
            </>
          ) : (
            <Link href="/login">Se connecter</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
