import './globals.css';
import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { Providers } from '@/components/providers';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: {
    default: 'StreamFlow',
    template: '%s | StreamFlow'
  },
  description: "La plateforme de streaming moderne pour vos films et séries préférés.",
  openGraph: {
    title: 'StreamFlow',
    description: "La plateforme de streaming moderne pour vos films et séries préférés.",
    type: 'website',
    siteName: 'StreamFlow',
    locale: 'fr_FR'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className="dark">
      <body>
        <Providers>
          <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
            <SiteHeader />
            <div className="pt-6">{children}</div>
            <Toaster />
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
