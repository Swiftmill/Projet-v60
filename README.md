# StreamFlow

Plateforme de streaming complète (Next.js 14 + Prisma + PostgreSQL) avec panneau d'administration.

## Prérequis

- Node.js 20
- Docker & Docker Compose

## Démarrage rapide

1. Copiez `.env.example` vers `.env` et adaptez les valeurs.
2. Lancez les services :
   ```bash
   npm install
   npm run dev
   ```
   La commande démarre PostgreSQL + MinIO via Docker Compose et Next.js en mode développement.
3. Appliquez la base et seed :
   ```bash
   npx prisma migrate deploy
   npm run seed
   ```

### Comptes de démo

- Admin : `admin@demo.dev` / `Admin123!`
- Utilisateur : `user@demo.dev` / `User123!`

## Scripts utiles

- `npm run dev` : Next.js + services Docker.
- `npm run build` / `npm start` : build & production.
- `npm run db:migrate` : migrations Prisma.
- `npm run db:studio` : Prisma Studio.
- `npm run seed` : jeu de données (films, séries, genres, watchlist…).
- `npm run transcode:demo` : génère des assets HLS d'exemple via FFmpeg.
- `npm run test` : tests unitaires (Vitest).
- `npm run test:e2e` : tests Playwright (smoke login + lecture).

## Fonctionnalités

- Auth NextAuth (credentials + email), RBAC user/admin.
- Pages publiques : accueil, recherche, détails films/séries, lecteur HLS avec reprise.
- Espace compte : profil, historique, watchlist.
- API REST sécurisée (Zod + middleware) pour médias, saisons, épisodes, watchlist, progrès, commentaires.
- Admin : dashboard, création/édition médias, gestion saisons/épisodes, utilisateurs, commentaires, jobs.
- Uploads signés S3 compatibles, endpoint de transcodage FFmpeg (multi qualités).
- Sécurité : middleware auth, headers durcis, validation, rate-limit (à compléter via reverse proxy), tokens URL (placeholder).
- UI responsive (Tailwind + shadcn).

## Tests

- `tests/unit` : schémas et API basiques.
- `tests/e2e` : scénarios Playwright (login, lecture film, lecture épisode).

## Structure

- `app/` : routes Next.js (app router).
- `components/` : UI & formulaires.
- `lib/` : Prisma, auth, API helpers.
- `prisma/` : schéma + seed.
- `scripts/` : utilitaires (transcode démo).

## Déploiement

1. `npm run build`
2. `npm start` avec variables (DB, NextAuth, S3, etc.).
3. Configurez un CDN pour les posters/bannières, et un bucket compatible S3 pour les assets HLS.
