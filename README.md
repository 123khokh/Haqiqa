# HaqiqNest

HaqiqNest is a bilingual React facts website with Arabic as the default language, RTL/LTR support, light and dark themes, trusted-source fact cards, category browsing, search, favorites, sharing, and daily fact rotation.

## Project structure

The project intentionally keeps the main frontend files at the repository root, following the provided ReactRipo organization style:

```text
HaqiqNest/
├── index.html
├── package.json
├── vite.config.ts
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── components/
│   ├── contexts/
│   ├── lib/
│   └── pages/
├── public/
├── server/
├── shared/
└── drizzle/
```

## Local setup

Install dependencies with `pnpm install`, then start the development server with `pnpm dev`. Run `pnpm check` for TypeScript validation and `pnpm build` for the production build.

## GitHub and Vercel

Upload the contents of this folder so that `index.html`, `package.json`, `src/`, and `vite.config.ts` are visible in the repository root. In Vercel, import the GitHub repository and keep the detected Vite settings unless Vercel asks for a build configuration. Do not upload `.env` files or secret values.

The frontend is root-based, while the included server and database files preserve the automatic facts integration. Scheduled background refresh requires a deployed production endpoint and the required environment values.
