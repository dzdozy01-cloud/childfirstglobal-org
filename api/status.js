// GET /api/status — public config for the donate page (never any secrets).
// Donations go directly from the donor's wallet to the charity wallets
// (WalletConnect / manual send); there is no hosted payment provider.
const { sendJson } = require('./_lib');
module.exports = (req, res) => {
  if (req.method !== 'GET') return sendJson(res, 405, { error: 'method_not_allowed' });
  return sendJson(res, 200, {
    walletConnectProjectId: process.env.WALLET_CONNECT_PROJECT_ID || '',
  });
};
