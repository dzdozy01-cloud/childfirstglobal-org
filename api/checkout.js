// POST /api/checkout — creates a Stripe Checkout Session for CARD donations.
// Card details are entered on Stripe's hosted page (PCI-safe; nothing sensitive touches this site).
// Requires env: STRIPE_SECRET_KEY. Without it, returns 503 payment_not_configured and
// the frontend falls back to its clearly-labelled test-mode flow.
const { sendJson, getOrigin, makeRef, validateDonation, readJsonBody } = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'method_not_allowed' });
  if (!process.env.STRIPE_SECRET_KEY) {
    return sendJson(res, 503, { error: 'payment_not_configured', message: 'Card payments are not configured yet (add STRIPE_SECRET_KEY in Vercel).' });
  }
  let d;
  try { d = validateDonation(await readJsonBody(req)); }
  catch (e) { return sendJson(res, e.status || 400, { error: 'invalid', message: e.message || 'Invalid request.' }); }

  try {
    const stripe = require('@stripe/stripe')(process.env.STRIPE_SECRET_KEY);
    const ref = makeRef();
    const isSubscription = d.freq !== 'Once';
    const recurring = d.freq === 'Monthly' ? { interval: 'month' }
      : d.freq === 'Quarterly' ? { interval: 'month', interval_count: 3 }
      : d.freq === 'Annual' ? { interval: 'year' } : undefined;
    const origin = getOrigin(req);
    const metadata = {
      donation_ref: ref, fund: d.fund, frequency: d.freq, payment_method: 'card_stripe',
      donor_name: d.anonymous ? 'Anonymous' : `${d.first} ${d.last}`.trim(),
      anonymous: d.anonymous ? 'true' : 'false',
    };
    const session = await stripe.checkout.sessions.create({
      mode: isSubscription ? 'subscription' : 'payment',
      payment_method_types: ['card'],
      line_items: [{
        quantity: 1,
        price_data: {
          currency: d.currency.toLowerCase(),
          product_data: { name: `ChildFirst Global donation — ${d.fund}`, description: 'Donation to ChildFirst Global Foundation. Every child deserves a better tomorrow.' },
          unit_amount: Math.round(d.amount * 100),
          ...(recurring ? { recurring } : {}),
        },
      }],
      ...(d.email ? { customer_email: d.email } : {}),
      metadata,
      ...(isSubscription ? { subscription_data: { metadata } } : {}),
      success_url: `${origin}/#/thanks?ref={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/#/donate?cancelled=1`,
      allow_promotion_codes: false,
    });
    return sendJson(res, 200, { url: session.url, ref, id: session.id });
  } catch (err) {
    console.error('[checkout] Stripe error:', err && err.message);
    return sendJson(res, 502, { error: 'provider_error', message: 'Card checkout could not be started. Please try again.' });
  }
};
