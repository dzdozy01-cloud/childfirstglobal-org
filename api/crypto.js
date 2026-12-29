// POST /api/crypto — creates a NOWPayments hosted invoice for CRYPTO donations.
// Donor pays on NOWPayments' secure page (BTC/ETH/BNB/SOL/SUI/TRX/LTC/USDT/USDC), one-time only.
// Requires env: NOWPAYMENTS_API_KEY (+ APP_URL or request host for the IPN callback).
// Without it, returns 503 payment_not_configured and the frontend falls back to test mode.
const { sendJson, getOrigin, makeRef, validateDonation, readJsonBody } = require('./_lib');

const COINS = ['btc', 'eth', 'bnbbsc', 'sui', 'usdttrc20', 'usdtbsc', 'usdterc20', 'usdtsol', 'usdcerc20', 'sol', 'trx', 'ltc'];

module.exports = async (req, res) => {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'method_not_allowed' });
  if (!process.env.NOWPAYMENTS_API_KEY) {
    return sendJson(res, 503, { error: 'payment_not_configured', message: 'Crypto payments are not configured yet (add NOWPAYMENTS_API_KEY in Vercel).' });
  }
  let d, coin;
  try {
    const body = await readJsonBody(req);
    d = validateDonation(body);
    coin = String(body.coin || 'usdcerc20').toLowerCase();
  } catch (e) { return sendJson(res, e.status || 400, { error: 'invalid', message: e.message || 'Invalid request.' }); }
  if (!COINS.includes(coin)) return sendJson(res, 400, { error: 'invalid_coin', message: 'Unsupported cryptocurrency.' });
  if (d.freq !== 'Once') {
    return sendJson(res, 400, { error: 'crypto_one_time_only', message: 'Crypto donations are one-time. Choose Card for monthly giving.' });
  }
  try {
    const ref = makeRef();
    const resp = await fetch('https://api.nowpayments.io/v1/invoice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': process.env.NOWPAYMENTS_API_KEY },
      body: JSON.stringify({
        price_amount: d.amount,
        price_currency: d.currency.toLowerCase(),
        pay_currency: coin,
        ipn_callback_url: `${getOrigin(req)}/api/webhooks/crypto`,
        order_id: ref,
        order_description: `ChildFirst Global donation — ${d.fund}`.slice(0, 100),
        success_url: `${getOrigin(req)}/#/thanks?ref=${ref}`,
      }),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data.invoice_url) {
      console.error('[crypto] NOWPayments error:', resp.status, JSON.stringify(data).slice(0, 300));
      return sendJson(res, 502, { error: 'provider_error', message: 'Crypto checkout could not be started. Please try again.' });
    }
    return sendJson(res, 200, { url: data.invoice_url, ref, invoice_id: data.id });
  } catch (err) {
    console.error('[crypto] error:', err && err.message);
    return sendJson(res, 502, { error: 'provider_error', message: 'Crypto checkout could not be started. Please try again.' });
  }
};
