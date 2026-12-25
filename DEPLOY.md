# Deploying ChildFirst Global — GitHub + Vercel

This repository is a **static site** (no build step): `index.html`, `styles.css`, `app.js`.
It deploys unchanged to Vercel, Netlify, GitHub Pages, or any static host.

## Option A — GitHub web upload + Vercel import (recommended, no CLI, ~3 minutes)

### 1. Put the code on GitHub
1. Download `childfirst-global.zip` (prepared alongside this repo) and unzip it.
   - If deploying from this git repo instead, skip the ZIP — the files are identical, just exclude the `.git` folder when uploading.
2. Go to **github.com → New repository**: name it `childfirst-global`, choose **Public** (or Private), do **not** add a README/.gitignore (files already exist).
3. In the new repo click **“uploading an existing file”**, drag in all files/folders from the unzipped folder, and commit with message `Initial launch: ChildFirst Global website`.

> ZIP gotcha: upload the *contents* of the unzipped folder, not a folder-within-a-folder, so `index.html` sits at the repo root.

### 2. Deploy on Vercel from GitHub (auto-deploys on every push)
1. Go to **vercel.com → Add New → Project → Import** your `childfirst-global` GitHub repo.
   - Connect/install the Vercel GitHub app if prompted.
2. Framework Preset: **Other**. Root Directory: `./`. Build/Install commands: leave empty (the included `vercel.json` already sets this).
3. Click **Deploy**. You'll get a production URL like `childfirst-global.vercel.app`.
4. Every future `git push` to `main` on GitHub redeploys automatically.

### 3. Custom domain (optional)
Vercel Project → Settings → Domains → add e.g. `www.childfirstglobal.org`, then follow the DNS prompts from your registrar (usually a CNAME to `cname.vercel-dns.com`). Update `sitemap.xml`, `robots.txt`, and the canonical/OG URLs in `index.html` once the domain is live.

## Option B — Command line (on your own machine, with your own logins)

```bash
# Push to GitHub (requires your GitHub login — run `gh auth login` or use SSH)
git remote add origin https://github.com/YOUR-USERNAME/childfirst-global.git
git push -u origin main

# Deploy to Vercel (requires your Vercel login)
npm i -g vercel
vercel link        # creates/links the Vercel project
vercel --prod      # production deployment
```

## Environment variables
None are needed for the current static site. When payment/email/database integrations go live, add the values from `.env.example` in **Vercel → Project → Settings → Environment Variables** (never commit a real `.env` — it's git-ignored).

## Notes
- Routing is hash-based (`#/donate` etc.) in this demo build, so no rewrites are required. For production SEO, migrate to clean SSR/static paths (`/donate/`) — see README “Go-live checklist”.
- Security headers (nosniff, frame options, referrer/permissions policy) are set in `vercel.json`.
- Never share GitHub/Vercel passwords or tokens in chat — connect accounts through the providers' own login flows.

## Status (25 Dec 2026)
- Vercel project created via connector: `childfirstglobal-org` (prj_1g926TmHx91zFB6i8mgYrUwtPkVR)
  in team `dzdozy01-cloud's projects` (team_kKX5beBXIuHqxEkJOtHebsZC), framework: none/static.
- GitHub repository (to be created by owner): public repo named `childfirstglobal-org`, branch `main`,
  files at repo root from `childfirst-global.zip`.
- Next step: after the GitHub upload, deployment is triggered from the repo (git_source, ref `main`)
  and verified READY before the production URL is announced. Connect the repo in
  Vercel → Project Settings → Git if prompted to authorise the Vercel GitHub app.

## Update — card + crypto payments (code ready, push pending)
Added Stripe card checkout + NOWPayments crypto invoices as Vercel serverless
functions (`api/checkout.js`, `api/crypto.js`, `api/webhooks/*`) with a Card/Crypto
selector on the Donate page. Live payment requires provider keys set in Vercel
env vars (see PAYMENTS.md); until then endpoints return 503 and the form uses
labelled test mode. Push this commit to `main` to deploy the functions.
