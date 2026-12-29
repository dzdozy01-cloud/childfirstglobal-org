# Payments — Crypto wallets only (WalletConnect + manual send)

ChildFirst Global accepts crypto donations **directly from the donor's wallet to
charity-controlled wallets**. There is no hosted payment provider (no provider
API keys, no provider fees, no account/KYC with a payment company). Network
fees are paid by the donor's wallet as usual.

## How a donation works

1. **Connect Wallet (WalletConnect)** — the donor connects MetaMask or any
   WalletConnect wallet and sends in one click from the Donate page:
   - Native **ETH** (Ethereum/Base/Arbitrum) and native **BNB** (BNB Chain)
   - **USDC/USDT on Ethereum**, **USDC on Base**, **USDT on BNB Chain** (ERC-20/BEP-20 transfers)
   - Injected wallets (MetaMask etc.) work immediately. Phone/QR wallets need a
     free WalletConnect Project ID (see Environment below).
2. **Manual send** — the donor copies the published charity address (or scans
   the QR code) and sends from their own wallet/exchange, then pastes the
   transaction hash (optional) and presses "I have sent this payment".
3. **Donate form** — the donor's name/email/amount/designation are recorded
   with status **PENDING VERIFICATION**. The charity verifies the incoming
   transaction on-chain (explorer / wallet history) before marking it
   confirmed and emailing the receipt. Crypto payments are irreversible —
   refunds/corrections need a fresh transaction to the donor.

## Publishing charity wallets (Admin → Crypto Wallets)

Assets are matched to their respective networks automatically (pick the asset
first): USDT (Tron / BNB Chain / Ethereum / Solana), USDC (Ethereum / Base /
Solana), BTC (Bitcoin / Lightning), ETH (Ethereum / Base / Arbitrum),
TRX (Tron), BNB (BNB Chain), SOL (Solana), LTC (Litecoin).

Wallets saved in Admin preview instantly on that device/browser. To publish
them for all visitors: **Export config JSON**, replace
`config/crypto-wallets.json` in the repo with it, commit & deploy (the site
loads published wallets from that file). Production upgrade path: a
database/KV store behind an `/api/wallets` endpoint — see README.

## Environment

| Variable | Required | Notes |
|---|---|---|
| `WALLET_CONNECT_PROJECT_ID` | No | Free Project ID from walletconnect.com (a public identifier, safe to expose). Only needed for phone/QR wallets; MetaMask/injected wallets and manual send work without it. Can also be saved per-device in Admin → Crypto Wallets (preview only). Served to the Donate page by `GET /api/status`. |
| `APP_URL` | No | Canonical site URL used in emails/links. |

No payment-provider API keys or webhook secrets exist in this setup.

## Files

- `app.js` — Donate page wallet UI (connect/send/manual), price estimates
  (CoinGecko, GBP, best-effort), Admin → Crypto Wallets manager.
- `config/crypto-wallets.json` — published charity wallet addresses shown to
  all donors (`{"wallets": []}` until the charity publishes real addresses).
- `api/status.js` — `GET /api/status` returns only the public
  `walletConnectProjectId` (never secrets).

## Notes

- **Verification is manual in the demo setup:** wallet donations are stored
  locally (browser) / logged until a production database is wired (see the
  TODO in `api/_lib.js`). Never mark a donation confirmed except after
  on-chain verification against the correct receiving address/asset/network.
- Estimates on the Donate page convert the £ amount at live CoinGecko rates
  for guidance only; the donor's wallet performs the actual conversion.
- Before accepting real donations: charity registration completed, legal
  review of policy templates, published wallets double-checked (test with a
  tiny amount first), and a named person responsible for on-chain
  verification and receipts.
