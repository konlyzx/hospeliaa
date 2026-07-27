# AGENTS.md — Hospelia

## Stack

Next.js 16 (App Router) · React 19 · TypeScript 5 · Tailwind CSS 4 · pnpm

## Quick start

```bash
pnpm install
pnpm dev          # next dev
pnpm dev-turbo    # next dev --turbopack
pnpm build        # next build (tsc errors ignored, see below)
pnpm lint         # next lint
pnpm type-check   # tsc --noEmit (use before pushing)
pnpm precommit    # lint + type-check
pnpm clean        # rm -rf .next out
```

## Package manager

pnpm only. The lockfile is `pnpm-lock.yaml`. `bun.lock` exists but is stale — do not use bun. Ignore `package-lock.json` and `yarn.lock`.

## TypeScript

- `tsconfig.json` has `strict: true`
- `next.config.mjs` sets `typescript.ignoreBuildErrors: true` — `next build` will succeed even with tsc errors.
- **Always run `pnpm type-check`** before pushing to catch real type errors.

## Path alias

`@/*` → `./src/*`

## Lint & format

- ESLint extends `next/core-web-vitals`. Rules are configured as **warn** (not error): `@typescript-eslint/no-unused-vars`, `@typescript-eslint/no-explicit-any`, `react-hooks/exhaustive-deps`, `react/no-unescaped-entities`, `@next/next/no-img-element`, `prefer-const`.
- Prettier is installed but has no config file. Format with `prettier --write` if needed.

## Architecture

- **App Router** with route groups: `(info)/`, `(landings)/` (SEO pages), `(legal)/`
- **Layout chain**: `LanguageProvider > CurrencyProvider > RecommendationProvider > LocaleProvider` in `src/app/layout.tsx`
- **Root layout** injects GTM (GTM-ND6BWZ2P), Google Ads (AW-943201081), GA4 (G-24KSR9DCWR), Meta Pixel (2059684518101612)
- **Middleware** (`middleware.ts`): caching headers, SEO redirects, catch-all rewrite (non-matching routes → `/` with 200), security headers (CSP with nonce, HSTS)
- **Cache durations** (read from README): blog 2d, properties 30m, zones 1h
- **`src/services/`**: `wasi.ts` (CRM API, 1045 lines) and `wordpress.ts` (headless CMS GraphQL, 1982 lines) — main external API clients

## External services

| Service | Purpose | Env var |
|---------|---------|---------|
| WordPress (headless CMS) | Blog content | `NEXT_PUBLIC_WORDPRESS_GRAPHQL_ENDPOINT` |
| Wasi API | CRM, properties | (token-based, set in env) |
| Google Tag Manager | Analytics/tracking | `NEXT_PUBLIC_GTM_ID` (GTM-ND6BWZ2P) |
| Google Ads | Conversion tracking | `NEXT_PUBLIC_GOOGLE_ADS_ID` (AW-943201081) |

## App features

- **Multi-language**: Spanish (default) + English. Managed by `LanguageContext` + `LocaleContext`. Translations in `src/utils/translations.ts`.
- **Multi-currency**: COP / USD / EUR. Managed by `CurrencyContext`.
- **Favorites**: localStorage-based (no backend). `HeartIcon` component + `favoritos/` page.
- **AI Recommendations**: Netflix-style engine in `RecommendationContext`.

## Testing

No test framework is configured. The project has no test suite.

## Env files

No `.env.example` exists despite the README referencing one. Create `.env.local` from scratch with the variables in `src/lib/graphql.ts` and the service references above.

## Static files

- `public/CNAME` — `hospelia.co` (for GitHub Pages custom domain)
- `public/google2fb4da97cb227685.html` — Google Search Console verification
- Image sources allowed in `next.config.mjs`: `hospelia.co`, `wp.hospelia.co`, `firebasestorage.googleapis.com`, `images.unsplash.com`, `image.wasi.co`, `images.wasi.co`, `lh3.googleusercontent.com`, `www.crc-2024.com`, `pplx-res.cloudinary.com`

## No CI/CD

No CI workflows, pre-commit hooks, Docker, or Supabase config exist.
