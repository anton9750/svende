# FitHub — combined backend + frontend

This folder has both halves of the FitHub app, ready to push to one GitHub repo:

```
fithub-fullstack/
  backend/    Express + TypeScript + Prisma (SQLite) API, including assets/ (the real images)
  frontend/   React + Vite frontend
  .github/workflows/deploy-frontend.yml   Auto-builds and deploys frontend/ to GitHub Pages
```

GitHub Pages only serves static files — it cannot run the Express/Prisma backend or a
SQLite database. So the backend has to run somewhere else (a real Node host), and the
frontend (built as static HTML/JS) is what goes to GitHub Pages, pointed at that backend's URL.

## 1. Push this folder to a new GitHub repo

```bash
cd fithub-fullstack
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## 2. Deploy the backend (example: Render, free tier)

1. On [render.com](https://render.com), "New +" → "Web Service" → connect this repo.
2. Render will detect `backend/render.yaml`. Root directory: `backend`.
3. Set the secret env vars it asks for (`TOKEN_ACCESS_KEY`, `TOKEN_REFRESH_KEY`) to any
   random strings — these sign login tokens.
4. Deploy. Render gives you a URL like `https://fithub-api-xxxx.onrender.com`.
5. Confirm it works: open `https://fithub-api-xxxx.onrender.com/api/teams` in a browser —
   you should see JSON.

**Caveat:** Render's free plan has an ephemeral filesystem. The SQLite file (`dev.db`)
resets to the seeded data every time the service restarts/redeploys — so new signups or
bookings made by visitors won't persist long-term. Fine for a demo; for real persistence
you'd need a paid persistent disk, or to swap SQLite for a hosted Postgres.

(Railway and Fly.io work the same way — connect the repo, set root dir to `backend`,
same env vars, same caveat about ephemeral storage on free tiers.)

## 3. Point the frontend at your deployed backend

Edit `frontend/.env.production`:

```
VITE_API_BASE_URL=https://fithub-api-xxxx.onrender.com
```

(the actual URL from step 2 — no trailing slash).

Also edit `frontend/vite.config.ts` — change `base: '/fithub-fullstack/'` to
`'/<your-repo-name>/'` so built asset paths match where GitHub Pages serves it from.

Commit and push both changes.

## 4. Turn on GitHub Pages

In the repo on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The included workflow (`.github/workflows/deploy-frontend.yml`) builds `frontend/` and
deploys it automatically on every push to `main`. After the first successful run, your
site is live at:

```
https://<your-username>.github.io/<your-repo-name>/
```

## Notes

- The backend's CORS is already open (`cors()` with no restrictions), so the deployed
  frontend can call it from any origin.
- All class/trainer images already live in `backend/assets/` and are served at
  `/images/...` by the backend — nothing extra to configure there.
- `index.html` / `frontend/public/404.html` contain the standard GitHub Pages SPA
  redirect trick, so client-side routes (e.g. `/search`, `/profile`) survive a direct
  link or page refresh instead of 404ing.
