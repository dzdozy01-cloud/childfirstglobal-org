# ChildFirst Global — Website Platform

**Tagline:** Every Child Deserves a Better Tomorrow.
**Status:** Foundation in formation. Registration in England & Wales **in progress** — no charity number, tax-exempt status, partners, or impact figures are claimed anywhere on the site until they genuinely exist.

Comparable in structure and trust standards to UNICEF / Save the Children / World Vision, built honestly for an organisation at founding stage.

## Run it (preview / local)

```bash
cd childfirst-global
python3 -m http.server 8000 --bind 0.0.0.0
# open http://localhost:8000
```

No build step, no dependencies. Three files power the whole site:

| File | Purpose |
|---|---|
| `index.html` | Shell: header, footer, search overlay, SEO/OG meta, JSON-LD |
| `styles.css` | Design system (navy/teal/gold/coral), responsive, accessible focus, reduced-motion |
| `app.js` | All 20+ pages, router (`#/…`), data (programmes/campaigns/projects/stories/FAQs/policies), forms, search, admin dashboard |

## Pages built (hash routes)

`#/` Home · `#/about` About · `#/mission` Mission & Vision · `#/programmes` + `#/programme/:id` (5) ·
`#/projects` + `#/project/:id` · `#/where` Where We Work (honest footprint map) · `#/campaigns` + `#/campaign/:id` (search/filter) ·
`#/donate` Donate (one-time/monthly/quarterly/annual, multi-currency display, test mode) · `#/thanks` confirmation ·
`#/sponsor` · `#/volunteer` · `#/corporate` · `#/fundraising` · `#/impact` · `#/transparency` ·
`#/stories` + `#/story/:id` · `#/faq` · `#/contact` · legal: `#/privacy #/terms #/cookies #/safeguarding #/refund #/complaints #/financial #/anti-fraud #/volunteer-policy #/fundraising-policy #/conflict` ·
`#/admin` Admin dashboard.

## Admin dashboard

Open `#/admin` — **demo credentials:** `admin@childfirstglobal.org` / `ChildFirst2026!`
(Change immediately in production; demo auth is client-side only.)

Working features: overview stats from real stored records · donations table + CSV export · campaigns/projects tables ·
**create campaign / create project** forms that publish instantly to the public site · volunteer applications (+CSV) ·
partnership & fundraiser enquiries · contact messages · newsletter subscribers · delete records · settings/roles checklist page.

Data persists in `localStorage` keys: `cf_donations, cf_volunteers, cf_partners, cf_fundraisers, cf_contacts, cf_newsletter, cf_custom_campaigns, cf_custom_projects`. This is the demo data layer — swap for the database schema below in production.

## Honesty rules built into the site (do not weaken these)

- Registration "in progress" banners; charity number placeholder `[REGISTRATION NUMBER — PENDING]`
- No Gift Aid / US tax-deductibility claims until legally entitled
- Campaigns labelled *Planned*, progress 0% with explanation — verified figures only, ever
- Impact page publishes a **measurement framework, not invented statistics**
- Pilot locations "to be confirmed" until partner + safeguarding agreements are signed
- Donation checkout clearly labelled **TEST MODE — no payment taken** until provider onboarding completes
- No fabricated testimonials, beneficiary stories, leadership bios, addresses or phone numbers
- No individual-child sponsorship/profiles — programme-level impact only (safeguarding)

## Production architecture (what to wire up)

```
Frontend (this SPA, or Next.js/Astro SSR for SEO) ──► API (Node/NestJS or similar)
  ├─ Postgres: users/roles, donors, donations, campaigns, projects, volunteers,
  │            partners, messages, subscribers, stories, faqs, audit_log
  ├─ Payments: Stripe (Checkout + Customer Portal + webhooks w/ signature verify,
  │            idempotency keys) and/or PayPal; receipts emailed from provider events
  ├─ Email: transactional (donations, applications) + newsletter provider w/ double opt-in
  ├─ Storage: S3-compatible, image optimisation, signed policy/report downloads
  └─ Auth: hashed passwords (Argon2), MFA, role-based access server-side, audit logs
```

### Database schema (core tables)

```sql
users(id, email, password_hash, role, mfa_secret, created_at)
donors(id, first_name, last_name, email, country, consent_updates, anonymous)
donations(id, ref UNIQUE, donor_id, amount_minor, currency, frequency,
          campaign_id, project_id, programme, provider, provider_txn_id UNIQUE,
          status, receipt_sent, created_at)  -- webhook-verified status transitions
campaigns(id, slug, title, programme, target_minor, currency, deadline, status, image_url)
projects(id, slug, title, country, region, category, status, target_minor,
         start_date, end_date, partner_id)
partners(id, name, type, due_diligence_status, safeguarding_reviewed_at)
volunteer_applications(id, name, email, country, area, experience, skills, availability, status, notes)
enquiries(id, kind, org, contact, email, category, message, status, notes)
subscribers(id, email UNIQUE, consent_at, confirmed_at)
stories(id, slug, category, title, body, author, published_at)
faqs(id, question, answer, sort_order)
audit_log(id, user_id, action, entity, detail, created_at)
```

All money in minor units + currency code. Never store card details. Payment status changes only via verified webhooks; the thank-you page is never proof of payment.

## Configuration

Copy `.env.example` → `.env` and fill in at go-live (see file). Never commit real secrets or expose them in frontend code; use a secrets manager.

## Go-live checklist

1. **Legal:** complete registration; publish real charity/company number; professional review of every policy in `LEGAL` (app.js); confirm Gift Aid / US fiscal-sponsor route before advertising either.
2. **Payments:** Stripe/PayPal onboarding, test-mode end-to-end (checkout → webhook → receipt → refund → recurring cancel), duplicate-payment protection.
3. **Partners/programmes:** sign agreements, complete safeguarding audits, replace "to be confirmed" locations, add consented photography.
4. **Email:** transactional templates (donation receipt, failed payment, application received, enquiry received), newsletter double opt-in + unsubscribe.
5. **Security:** server-side auth + MFA + RBAC, CSRF, rate limiting, CSP headers, backups + restore test, error logging.
6. **SEO/perf:** SSR/prerender or static generation per route for crawlers (this demo uses hash routes — migrate URLs to `/programmes/education/` etc. in production), submit `sitemap.xml`/`robots.txt`, Core Web Vitals budget, alt text audit, WCAG 2.2 AA pass.
7. **Content:** leadership bios only when appointed; first annual report + audited accounts into the Download Centre.

## Backups & maintenance

Nightly encrypted DB dumps + weekly restore drills; dependency updates monthly; quarterly access review (remove departed admins); annual safeguarding & policy review.

See `FINAL-REPORT.md` for the delivered-vs-pending report.
