# Dr. Omar Ghanem — Portfolio Website

Personal portfolio site for Dr. Omar Ghanem, professional statistician & data analyst.
Live at https://omarg7anem.github.io/

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- React Router (HashRouter, for GitHub Pages)
- Backend: Appwrite (auth, database, storage) — migrating to Firebase + Cloudinary

## Branches

- `master` — the live site source. Pushing here triggers GitHub Actions
  (`.github/workflows/deploy.yml`), which builds and deploys to `gh-pages`.
- `main` — older Lovable export, not deployed. Do not push site changes here.
- `gh-pages` — built output, managed by the deploy workflow. Do not edit manually.

## Local development

```sh
npm ci
npm run dev     # http://localhost:8080
npm run build   # production build into dist/
```

## Admin

- Login at `/#/login`; dashboard at `/#/admin`.
- Admin access is granted via the `admin` label on the user account
  (see `ADMIN_SETUP.md`).
- The dashboard manages contact-form messages and portfolio projects.
