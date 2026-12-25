# ChildFirst Global — Delivery Report

## Completed in this build
- **All 20 listed pages/routes** with full layouts, content, navigation and mobile-responsive design: Home, About, Mission & Vision, Programmes (+5 detail pages), Projects (+detail), Where We Work (honest footprint map), Campaigns (search/filter by category/status) + Campaign detail, Donate, Sponsor a Programme, Volunteer, Corporate Partnerships, Fundraising, Impact, Financial Transparency (download centre + allocation policy chart), Stories (+article pages, search/filter), FAQs (12), Contact, Privacy, and all 10 further legal/policy pages (Terms, Cookies, Safeguarding, Anti-Fraud, Financial Accountability, Complaints, Refund, Volunteer, Fundraising, Conflict of Interest).
- **Working functionality:** hash router with per-page titles/meta, site-wide search, campaign/project/story filtering, FAQ accordions, donation flow (frequency, amounts incl. custom, currency display, designation, anonymous option, consent) → stored record → confirmation page with reference; volunteer / partnership / fundraiser / contact / newsletter forms all validate, persist, and appear in admin; share links (Facebook/WhatsApp/LinkedIn/X/email); CSV exports.
- **Admin dashboard** (`#/admin`, demo login on the login screen): overview from real stored data, donations, campaigns, projects, volunteers, partners, messages, subscribers, create-campaign/create-project publishing, delete/export, roles & security settings page.
- **Trust & safeguarding by design:** registration-in-progress labelling everywhere, no invented numbers/partners/testimonials/bios, verified-only progress, programme-level (not individual-child) giving, photography/consent standards, safeguarding reporting route.
- **Accessibility/perf foundations:** skip link, focus-visible styles, ARIA labels/expanded states, keyboard-escapable overlays, reduced-motion support, lazy images, semantic landmarks.
- **Docs:** README (architecture, DB schema, go-live checklist), `.env.example`, robots.txt, sitemap.xml.

## Requires account credentials before it can be "live"
- Payment provider (Stripe/PayPal): onboarding, keys, webhook endpoint + signature verification, Customer Portal for recurring gifts, receipt emails. Until then checkout is explicitly **test mode**.
- Email provider (transactional confirmations + newsletter double opt-in/unsubscribe).
- Production database/server auth (replace demo localStorage data layer + client-side demo login per README checklist: hashed passwords, MFA, server-side RBAC, audit logs).

## Requires legal approval
- Charity registration in England & Wales (publish real number when granted); any US establishment/fiscal sponsorship before claiming US tax status; HMRC Gift Aid recognition before offering Gift Aid; professional review of all policy templates (marked as templates on-site).

## Known limitations of this demo build
- Hash URLs (`#/donate`) — migrate to clean SSR/static paths (`/donate/`) in production for SEO-grade crawling; meta/OG/JSON-LD scaffolding is already in `index.html`.
- Admin auth/data are browser-local demos, not production security.
- Photography is licensed illustrative stock (Unsplash) pending consented programme photography.
- Campaign/project targets are labelled planning figures; replace with board-approved budgets at launch.

## QA performed
Route rendering for every page, form submissions verified into admin tables, search/filter behaviour, donate flow incl. custom amount & currency switch, admin login/logout/create/delete/export, mobile breakpoints (drawer nav, grids collapse), and honesty checks (no registration numbers, statistics, partners, testimonials or addresses invented anywhere).
