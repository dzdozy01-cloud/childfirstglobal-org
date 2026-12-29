# Payments — Crypto only (WalletConnect + NOWPayments)

> **Update:** card payments have been removed (donate form, Stripe endpoints and dependency deleted). Required Vercel env vars: `NOWPAYMENTS_API_KEY`, `NOWPAYMENTS_IPN_SECRET`, `WALLET_CONNECT_PROJECT_ID` (optional; needed for phone/QR WalletConnect), `APP_URL` (optional).

ChildFirst Global takes donations by **card** and **crypto** only. No PayPal, no cheques-to-the-website, no card numbers ever touch this site.

| | Card | Crypto |
|---|---|---|
| Provider | **Stripe Checkout** (hosted) | **NOWPayments** (hosted invoice) |
| Methods | Visa / Mastercard / Amex + wallets Stripe enables | USDT (Tron / BNB Chain / Ethereum / Solana), USDC (Ethereum / Base / Solana), BTC (Bitcoin / Lightning), ETH (Ethereum / Base / Arbitrum), TRX (Tron), BNB (BNB Chain), SOL (Solana), LTC (Litecoin), SUI (Sui) |
| One-time | ✅ | ✅ |
| Monthly/quarterly/annual | ✅ (Stripe subscriptions) | ❌ one-time only (blockchain payments can't auto-renew) |
| Confirmation | Stripe webhook (`/api/webhooks/stripe`) | NOWPayments IPN webhook (`/api/webhooks/crypto`) |
| Receipt | Stripe email + webhook record | NOWPayments email/invoice + webhook record |
| Currency | GBP base; USD/EUR/CAD supported | GBP-priced invoice, converted to chosen coin at live rate |

## How the flow works

1. Donor picks **Card** or **Crypto** on `#/donate`, amount, frequency (card only for recurring), designation.
2. Browser POSTs to `POST /api/checkout` (card) or `POST /api/crypto` (crypto) — Vercel serverless functions in `/api`.
3. Server creates a hosted provider session/invoice and returns its URL; browser redirects there.
4. Donor pays on the provider's page. **Only the signed webhook marks a donation paid** — the browser return page is never trusted as proof (`/#/thanks` is just a thank-you screen).
5. Webhook records the donation (`api/_lib.js → persistDonation`, currently logs + provider dashboards are source of truth — wire a database upsert there before scaling, see README).

Until provider keys are set in Vercel, both endpoints return `503 payment_not_configured` and the form falls back to its clearly labelled **test-mode** record (no money moves). This lets the whole journey be demonstrated safely.

## One-time setup (owner, ~15 minutes)

### 1. Card — Stripe
1. Create/activate the charity's Stripe account at **dashboard.stripe.com** (complete identity/bank verification — this is the regulated part).
2. Copy **Publishable key** (`pk_live_…`) and **Secret key** (`sk_live_…`). Use test keys (`pk_test_…`) first.
3. Developers → Webhooks → Add endpoint: `https://childfirstglobal-org.vercel.app/api/webhooks/stripe`, events:
   `checkout.session.completed`, `checkout.session.expired`, `payment_intent.payment_failed`, `customer.subscription.deleted`, `charge.refunded`.
   Copy its **Signing secret** (`whsec_…`).

### 2. Crypto — NOWPayments
1. Create an account at **nowpayments.io**. Recommended payout settings for a charity:
   - Set payout/convert-to currency to **GBP** if available on your plan, or **USDC/USDT stablecoin(s)** first (avoids BTC/ETH price swings between gift and banking) — decide with your treasurer and record it in your finance policy.
   - Add your charity wallet address(es) for direct/crypto settlement, or use their custody/auto-convert options knowingly.
2. **API key**: copy from API keys settings.
3. **IPN secret**: generate/copy in IPN settings, and set **IPN URL** to `https://childfirstglobal-org.vercel.app/api/webhooks/crypto`.

### 3. Add secrets in Vercel (never in code, never in chat)
Vercel → Project `childfirstglobal-org` → Settings → Environment Variables (Production; add Preview too for testing):

| Variable | Value |
|---|---|
| `STRIPE_SECRET_KEY` | `sk_test_…` first, then live |
| `STRIPE_WEBHOOK_SECRET` | `whsec_…` |
| `NOWPAYMENTS_API_KEY` | from NOWPayments |
| `NOWPAYMENTS_IPN_SECRET` | from NOWPayments IPN settings |
| `APP_URL` | `https://childfirstglobal-org.vercel.app` (or your custom domain) |

`STRIPE_PUBLIC_KEY` is listed in `.env.example` for reference; the hosted Checkout flow doesn't need it in frontend code.

### 4. Test, then go live
- Card test: use test keys + Stripe test card `4242 4242 4242 4242`, any future date/CVC. Check the webhook fires in Stripe's event log and `[donation]` appears in Vercel function logs.
- Crypto test: smallest amount with test invoice settings; confirm IPN arrives and status reaches `finished` before counting it.
- Recurring test: subscribe monthly in test mode, then cancel in Stripe dashboard — confirm `subscription_cancelled` webhook.
- Swap test→live keys, re-point webhooks to live mode, do a £1 live card + tiny live crypto donation, refund the card one, and verify receipts.
- Only then remove “test mode” wording reliance: the banner already explains live behaviour accurately once keys exist.

## Costs & compliance notes (confirm current pricing in provider dashboards)
- Stripe charges a per-transaction fee (UK cards commonly ~1.5% + 20p; higher for non-European/Amex). Donors can be offered a voluntary fee-cover option later — don't silently inflate amounts.
- NOWPayments charges a small % per invoice plus network fees; stablecoin payouts reduce volatility. Crypto is **irreversible** — refunds/corrections need a fresh crypto payment back, with donor wallet details handled carefully.
- **Charity accounting:** crypto receipts must be valued in GBP at receipt/settlement for your records; keep provider reports + webhook logs as audit trail. Take regulated charity-accounting advice before accepting large crypto gifts.
- **Tax status:** offering card/crypto payments does **not** confer Gift Aid or tax-deductible status. Don't advertise either until the charity/tax registrations actually exist.
- **Safeguarding:** payments are programme-level only; donors never get a child's details, and crypto wallets of beneficiaries are never published.

## Files
- `api/checkout.js` — Stripe Checkout sessions (payment + subscription)
- `api/crypto.js` — NOWPayments invoice creation
- `api/webhooks/stripe.js` — signature-verified Stripe events
- `api/webhooks/crypto.js` — HMAC-verified NOWPayments IPN
- `api/_lib.js` — validation, origin/ref helpers, `persistDonation` (wire your DB here)
- `package.json` — `stripe` dependency for the functions

## WalletConnect + manual wallet donations (added)
Donate → Crypto now offers, in order:
1. **Connect Wallet (WalletConnect)** — injected wallets (MetaMask etc.) work immediately;
   phone/QR wallets via WalletConnect need a free Project ID from walletconnect.com
   (set Vercel env `WALLET_CONNECT_PROJECT_ID` — public ID — or save one in
   Admin → Crypto Wallets on your own device for preview). One-click send supports
   native ETH on EVM networks and USDC/USDT on Ethereum + USDC on Base
   (token contracts hard-coded from official deployments); other assets use manual send.
2. **Manual send** — admin-configured charity address with copy button + QR code and a
   live GBP→crypto estimate (CoinGecko, best-effort). Donor submits tx hash optionally;
   recorded as **pending verification** — staff must confirm on a block explorer.
3. **NOWPayments hosted checkout** (existing flow) remains as an alternative.

**Admin → Crypto Wallets** adds/edits/enables addresses per asset+network with format
validation. Addresses are shown to donors only when enabled. Preview storage is the
admin browser's localStorage; to publish to all visitors, export the JSON from the admin
page, replace `config/crypto-wallets.json` in the repo, commit and deploy (versioned,
auditable — good for rarely-changing charity addresses). Production upgrade path:
persist the same JSON shape in a database/KV behind a new `GET /api/wallets` endpoint
and have the donate page read it first.
