// POST /api/webhooks/stripe — Stripe webhook receiver (card payments).
// Signature-verified with STRIPE_WEBHOOK_SECRET. This is the ONLY place a card
// donation is marked paid — never trust the browser redirect alone.
// Stripe dashboard → Developers → Webhooks → add endpoint
//   https://childfirstglobal-org.vercel.app/api/webhooks/stripe
// events: checkout.session.completed, checkout.session.expired,
//         payment_intent.payment_failed, customer.subscription.deleted, charge.refunded
const { sendJson, readRawBody, persistDonation } = require('../_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'method_not_allowed' });
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    return sendJson(res, 503, { error: 'webhook_not_configured' });
  }
  let event;
  try {
    const stripe = require('@stripe/stripe')(process.env.STRIPE_SECRET_KEY);
    const raw = await readRawBody(req);
    const sig = req.headers['stripe-signature'];
    event = stripe.webhooks.constructEvent(raw, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('[webhooks/stripe] signature verification failed:', err && err.message);
    return sendJson(res, 400, { error: 'invalid_signature' });
  }
  const obj = event.data.object || {};
  const base = {
    provider: 'stripe', event: event.type, provider_event_id: event.id,
    ref: (obj.metadata && obj.metadata.donation_ref) || obj.id,
    fund: (obj.metadata && obj.metadata.fund) || 'Where most needed',
    donor_name: (obj.metadata && obj.metadata.donor_name) || 'Anonymous',
    email: (obj.customer_details && obj.customer_details.email) || obj.receipt_email || null,
  };
  switch (event.type) {
    case 'checkout.session.completed':
      if (obj.payment_status === 'paid' || obj.mode === 'subscription') {
        persistDonation({ ...base, provider_id: obj.id, status: 'paid', amount_minor: obj.amount_total, currency: (obj.currency || '').toUpperCase() });
      }
      break;
    case 'checkout.session.expired':
      persistDonation({ ...base, provider_id: obj.id, status: 'expired' }); break;
    case 'payment_intent.payment_failed':
      persistDonation({ ...base, provider_id: obj.id, status: 'failed' }); break;
    case 'customer.subscription.deleted':
      persistDonation({ ...base, provider_id: obj.id, status: 'subscription_cancelled' }); break;
    case 'charge.refunded':
      persistDonation({ ...base, provider_id: obj.id, status: 'refunded', amount_refunded_minor: obj.amount_refunded }); break;
    default:
      console.log('[webhooks/stripe] ignored', event.type);
  }
  return sendJson(res, 200, { received: true });
};
