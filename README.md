# E-Book Portal

Secure e-book delivery platform built with Next.js 14, Tailwind, file-based data storage, and role-aware authentication.

## Scripts

- `npm run dev` – start Next.js dev server.
- `npm run build` – production build.
- `npm run start` – run production build.
- `npm run lint` – lint via `next lint`.

## Demo credentials

- Admin: `admin@ebook.io` / `admin123`
- Reader: `reader@ebook.io` / `reader123`

Update `data/users.ts` to onboard new teammates. Hashes use SHA-256 with a pepper defined by `AUTH_PEPPER`.

## Environment

```
AUTH_SECRET=replace-with-long-random-string
AUTH_PEPPER=another-long-random-string
```

## Folder structure

```
app/           → App router routes (marketing, admin, user, auth, APIs)
components/    → Reusable UI (cards, forms, nav, protected wrapper)
data/          → Seed JSON / TypeScript data
lib/           → Auth helpers, persistence helpers, validation
public/books/  → Static book assets (PDFs)
types/         → Shared TypeScript contracts
```

## Adding books

1. Login as admin at `/auth/login`.
2. Use the admin console to upload metadata and file paths.
3. Files placed in `public/books` are automatically hosted by Next.js.

## Security note

This starter keeps book metadata in `data/books.json`. Replace with a real database and object storage such as S3/GCS for production workloads.

