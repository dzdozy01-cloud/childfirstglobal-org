// GET /api/status — tells the donate page whether live payments are configured.
// Returns booleans only (never any secret values).
const { sendJson } = require('./_lib');
module.exports = (req, res) => {
  if (req.method !== 'GET') return sendJson(res, 405, { error: 'method_not_allowed' });
  return sendJson(res, 200, {
    card: !!process.env.STRIPE_SECRET_KEY,
    crypto: !!process.env.NOWPAYMENTS_API_KEY && !!process.env.NOWPAYMENTS_IPN_SECRET,
    walletConnectProjectId: process.env.WALLET_CONNECT_PROJECT_ID || '',
  });
};
