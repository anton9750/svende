# FitHub

A fitness class booking app: an Express + Prisma (SQLite) API and a React + Vite frontend,
kept in one repo and deployed as two separate live services.

## Live

- **Frontend (GitHub Pages):** https://anton9750.github.io/svende/
- **Backend (Render):** https://fithub-api-hm3b.onrender.com

The frontend is a static build; it calls the backend over the network for all data
(teams/classes, trainers, bookings, login) and for images.

---

## Repo structure

```
svende/
├── .github/workflows/deploy.yml   GitHub Actions: builds frontend/ and deploys it to Pages on every push to main
├── backend/                       Express + TypeScript + Prisma API
└── frontend/                      React + TypeScript + Vite app
```

### `backend/`

```
backend/
├── assets/                 Real image files (class-*.jpg, trainer-*.jpg), served at /images/...
├── prisma/
│   ├── schema.prisma       Data model: User, Team, Image, Rating, Booking
│   ├── csv/                Seed data (image.csv, team.csv, user.csv)
│   ├── migrations/         SQL migration history
│   ├── seed.ts             Reads the CSVs and populates the database
│   └── types.ts            Field-type map used by seed.ts when casting CSV values
├── src/
│   ├── index.ts            Express entrypoint: middleware, static /images route, route mounting, listen
│   ├── prisma.ts           Shared PrismaClient instance (better-sqlite3 adapter)
│   ├── controllers/        Request handlers per resource (auth, user, team, rating, booking)
│   ├── middleware/         authMiddleware.ts - JWT verification / route protection
│   ├── routes/              Express routers, one per resource, mounted under /api/*
│   └── services/           authServices.ts - token signing/verification, password hashing
├── dev.db                  SQLite database file
├── prisma.config.ts        Prisma CLI config (schema path, migrations path, seed command)
├── render.yaml             Render Blueprint: build/start commands, env vars, free-tier web service
├── package.json
└── tsconfig.json
```

**API routes** (all under `/api`): `/auth`, `/users`, `/teams`, `/bookings`, `/ratings`.
Images are served separately, as static files, at `/images/<filename>` (not under `/api`).

### `frontend/`

```
frontend/
├── public/
│   ├── 404.html            GitHub Pages SPA redirect trick (see "GitHub Pages" below)
│   └── icons.svg
├── src/
│   ├── main.tsx             Mounts the app: BrowserRouter, ThemeProvider, GlobalStyle, AuthProvider
│   ├── App.tsx               Route definitions (all pages live under one MainLayout)
│   ├── layouts/              MainLayout.tsx - shared shell (nav etc.) via <Outlet />
│   ├── pages/                One folder per route: homepage, PopularClasses, schedule, search, mySchedule, login, profile
│   ├── components/            Feature components, grouped by the page/area they belong to
│   ├── hooks/                 One fetch hook per page (usehomepage, usePopularClasses, useSchedule, useSearch, useMySchedule), each calls the API and shapes the response for its page
│   ├── context/               AuthContext.tsx - client-side login/session state
│   ├── services/api/
│   │   └── config.ts          API_BASE_URL (from VITE_API_BASE_URL) + resolveImageUrl() helper
│   ├── types/                 Shared TypeScript types, incl. the raw API response shapes (api.types.ts)
│   └── styles/                theme.ts, GlobalStyle.ts, styled.d.ts (styled-components theme typing)
├── .env.production           VITE_API_BASE_URL - the deployed backend's URL, baked in at build time
├── vite.config.ts            base: '/svende/' - required because GitHub Pages serves this at a subpath
├── index.html
└── package.json
```

Every page follows the same pattern: a `use<Page>` hook fetches from the backend and maps the
JSON into a page-specific shape; the page component only renders that shape, never calls
`fetch` directly.

---

## How the two halves connect

```
Browser  ──▶  GitHub Pages (static frontend/dist)
                  │  fetch(`${API_BASE_URL}/api/...`)
                  ▼
             Render (backend, Express + Prisma + SQLite)
                  │
                  └─ GET /images/<file>  ──▶  serves backend/assets/<file>
```

`frontend/src/services/api/config.ts` reads `API_BASE_URL` from the `VITE_API_BASE_URL`
env var, which is set in `.env.production` to the Render URL above. Vite inlines that value
into the built JS at build time - the deployed frontend has no runtime config, no `.env`
file is shipped, and no server-side code of its own; it's just static files calling a fixed URL.

## How Render hosts the backend

Render reads `backend/render.yaml` (a "Blueprint") directly from this repo:

- **Root directory:** `backend` (so it only looks inside that folder)
- **Build command:** `npm install && npm run render-build`, where `render-build` runs, in
  order: `prisma generate` → `prisma migrate deploy` (applies the SQL migrations) →
  `prisma db seed` (repopulates from the CSVs) → `tsc` (compiles to `dist/`)
- **Start command:** `npm start` → `node dist/src/index.js`
- **Env vars:** `DATABASE_URL` (fixed, points at the SQLite file) and two secrets
  (`TOKEN_ACCESS_KEY`, `TOKEN_REFRESH_KEY`) you set once in Render's dashboard when the
  Blueprint was created - these sign login/refresh JWTs

Render automatically redeploys (re-running the build command above) on every push to `main`
that touches `backend/`.

**Important caveat:** Render's free plan has an *ephemeral* filesystem. Every redeploy or
restart reruns `prisma migrate deploy && prisma db seed`, which resets `dev.db` back to the
seeded CSV data - any signups or bookings made by visitors since the last restart are lost.
That's fine for a demo; real persistence would need a paid persistent disk, or swapping
SQLite for a hosted Postgres database.

## How GitHub Pages hosts the frontend

`.github/workflows/deploy.yml` runs on every push to `main` that touches `frontend/`:
installs dependencies, runs `npm run build` (reading `.env.production` and `vite.config.ts`
as described above), then publishes `frontend/dist` to GitHub Pages via
`actions/deploy-pages`. Repo setting required once: **Settings → Pages → Build and
deployment → Source: GitHub Actions**.

Because GitHub Pages has no server-side routing, a direct link or refresh on a client-side
route (e.g. `/search`) would normally 404. `public/404.html` + a small script in
`index.html` work around this: GitHub serves `404.html` for any unknown path, which stashes
the attempted URL and bounces to the app's real entrypoint; `index.html` then restores that
URL via `history.replaceState` so React Router picks up where the user actually tried to go.
