// POST /api/webhooks/crypto — NOWPayments IPN receiver (crypto payments).
// Verified with HMAC-SHA512 using NOWPAYMENTS_IPN_SECRET (header: x-nowpayments-sig),
// computed over the sorted-params JSON exactly as NOWPayments signs it.
// Set this URL as the IPN callback in NOWPayments:
//   https://childfirstglobal-org.vercel.app/api/webhooks/crypto
// A crypto donation is only counted when status is confirmed/finished (see mapping).
const crypto = require('crypto');
const { sendJson, readJsonBody, persistDonation } = require('../_lib');

function sortDeep(value) {
  if (Array.isArray(value)) return value.map(sortDeep);
  if (value && typeof value === 'object') {
    return Object.keys(value).sort().reduce((acc, k) => { acc[k] = sortDeep(value[k]); return acc; }, {});
  }
  return value;
}

const STATUS_MAP = {
  finished: 'paid', confirmed: 'paid_pending_settlement', sending: 'paid_pending_settlement',
  partially_paid: 'underpaid', waiting: 'awaiting_payment', confirming: 'confirming',
  failed: 'failed', expired: 'expired', refunded: 'refunded',
};

module.exports = async (req, res) => {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'method_not_allowed' });
  if (!process.env.NOWPAYMENTS_API_KEY || !process.env.NOWPAYMENTS_IPN_SECRET) {
    return sendJson(res, 503, { error: 'webhook_not_configured' });
  }
  let body;
  try { body = await readJsonBody(req); } catch { return sendJson(res, 400, { error: 'invalid_body' }); }
  const sig = req.headers['x-nowpayments-sig'];
  const expected = crypto.createHmac('sha512', process.env.NOWPAYMENTS_IPN_SECRET)
    .update(JSON.stringify(sortDeep(body))).digest('hex');
  const ok = sig && sig.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  if (!ok) {
    console.error('[webhooks/crypto] signature verification failed');
    return sendJson(res, 400, { error: 'invalid_signature' });
  }
  persistDonation({
    provider: 'nowpayments', event: 'ipn',
    ref: body.order_id || String(body.payment_id || ''),
    provider_id: body.payment_id || null,
    status: STATUS_MAP[body.payment_status] || body.payment_status || 'unknown',
    provider_status: body.payment_status || null,
    amount_fiat: body.price_amount != null ? Number(body.price_amount) : null,
    currency: String(body.price_currency || '').toUpperCase(),
    pay_amount: body.pay_amount != null ? Number(body.pay_amount) : null,
    pay_currency: body.pay_currency || null,
    actually_paid: body.actually_paid != null ? Number(body.actually_paid) : null,
  });
  return sendJson(res, 200, { received: true });
};
