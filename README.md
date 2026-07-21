 pnp# KWAN — Frontend

**Knowledge Without Any Limits.** Quality education for every Ugandan —
lessons, notes, videos, past papers, quizzes, revision, AI tutoring, an
academy, and more, anytime and anywhere.

This is the Next.js 15 (App Router) frontend for KWAN, built to the MVVM
architecture and pair with a Django REST API backend on AWS.

## Getting started

```bash
pnpm install
pnpm dev
```

If `pnpm` is not installed globally, run the same commands with Corepack:

```bash
corepack pnpm install
corepack pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The homepage lives at
`app/page.tsx` and composes the sections in `features/home/components/`.

Set your API URL in `.env.local`:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
```

## Tech stack

| Category | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| UI Library | React 19 |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui + Radix UI |
| Icons | Lucide React |
| State (client) | Zustand |
| State (server) | TanStack Query |
| Forms | React Hook Form + Zod |
| HTTP client | Axios |
| Animation | Framer Motion |
| Charts | Recharts |
| Tables | TanStack Table |
| Rich text | TipTap |
| PDF | React PDF Viewer |
| Video | Video.js / React Player |
| Uploads | React Dropzone → S3 / Cloudflare R2 |
| Search | Meilisearch InstantSearch |
| Notifications | Sonner |
| i18n | next-intl (English, Luganda, Swahili, French) |
| Theme | next-themes |
| Testing | Vitest, React Testing Library, Playwright |
| Lint/format | ESLint, Prettier, Husky, lint-staged |
| Package manager | pnpm |
| Deployment | Vercel or AWS Amplify |

## Folder structure (MVVM)

```
app/                    # Next.js App Router — pages, layouts, route groups
components/
  ui/                   # shadcn/ui primitives
  common/               # shared, presentational components
  layout/               # Header, Footer, shells
  navigation/           # nav menus, breadcrumbs
  forms/                # reusable form fields
  charts/               # Recharts wrappers

features/               # one folder per domain — View components live here
  auth/  home/  courses/  subjects/  lessons/  revision/
  quizzes/  videos/  ai-tutor/  forum/  library/  academy/
  profile/  notifications/  payments/  admin/

hooks/                  # ViewModel — TanStack Query hooks, Zustand selectors
services/               # Model — Axios API layer, one client per domain
stores/                 # Zustand stores (auth, theme, sidebar, cart, ...)
lib/                    # shared utilities (cn, formatters, constants)
types/                  # TypeScript models & DTOs
schemas/                # Zod validation schemas
constants/              # enums, route maps, config constants
utils/                  # pure helper functions
tests/                  # Vitest + Playwright specs
```

### MVVM mapping

- **View** — React components, pages, layouts, and UI in `app/`,
  `features/*/components/`, and `components/`.
- **ViewModel** — custom hooks in `hooks/`, TanStack Query, and Zustand
  stores in `stores/`, holding all business/UI logic.
- **Model** — API services in `services/`, TypeScript models and DTOs in
  `types/`, and Zod schemas in `schemas/`.

## What's implemented in this pass

The homepage (hero, quick-access feature links, platform stats, popular
subjects, and the daily learning streak card) is fully built out and
pixel-styled to the KWAN brand. The rest of the `features/*` folders are
scaffolded so the team can build each domain — courses, quizzes, AI tutor,
academy, admin, and so on — inside the same architecture without
restructuring later.

## Scripts

```bash
pnpm dev        # start the dev server
pnpm build      # production build
pnpm start      # run the production build
pnpm lint       # ESLint
pnpm format     # Prettier
pnpm test       # Vitest unit tests
pnpm test:e2e   # Playwright end-to-end tests
```

For a production build and local production server:

```bash
pnpm build
pnpm start
```

The project was verified locally and the production server runs on
http://localhost:3000.
