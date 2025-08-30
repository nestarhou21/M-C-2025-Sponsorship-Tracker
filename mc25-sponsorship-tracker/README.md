# M&C 2025 Sponsorship Tracker

Single‑page React app with Tailwind (CDN). Local storage + CSV export.

## Run locally
```bash
npm i
npm run dev
```

## Deploy to Vercel (one‑click via Import Project)
1. Download the ZIP below.
2. Go to Vercel → **Add New… → Project → Import**.
3. Drop this folder (or connect a new Git repo with these files).
4. Framework preset: **Vite** (auto-detected). Build command: `vite build`. Output: `dist`.
5. Deploy.

No env vars needed. Data is stored in browser localStorage by default.

## Future (optional)
- Swap localStorage with Supabase (auth + Postgres + RLS).
- Add org/team roles and activity log.
