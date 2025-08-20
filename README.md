# League of Bullies — XL American Bully Stud Finder

Elegant, premium registry for serious XL American Bully breeders.
Tech: **Next.js (App Router) + Tailwind**. Ready for shadcn/ui.

## Local Dev
```bash
pnpm i # or npm i / yarn
pnpm dev
```

## Pages
- `/` — Hero, Stats, Featured
- `/browse` — Advanced filter + grid
- `/add-stud` — Submission form (demo)
- `/stud/[id]` — Stud detail + inquiry mailto
- `/owner/[id]` — Owner profile

## Connect a Database
Use Supabase (recommended) to persist studs, owners, inquiries.
- Create tables for `studs`, `owners`, `inquiries`
- Replace mock data in `lib/data.ts`
- Build forms/API Routes under `app/api`

## Deploy on Vercel
1. Push this project to GitHub.
2. Import to Vercel → Framework: Next.js.
3. Deploy → get `https://*.vercel.app` URL.

## Connect Domain (leagueofbullies.us)
In Vercel → **Domains** → Add `leagueofbullies.us` and `www.leagueofbullies.us`.
At your registrar DNS:
- `A` record for `@` pointing to Vercel's IPv4 (or CNAME to `cname.vercel-dns.com` if supported).
- `CNAME` for `www` → `cname.vercel-dns.com`.
Then click **Verify** in Vercel and enable automatic SSL.

## Brand
- Navy `#1e293b` and Gold `#f59e0b`
- Card-based UI, generous whitespace, premium typography
