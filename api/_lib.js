// Shared helpers for ChildFirst Global payment endpoints.
// Secrets are read ONLY from environment variables (Vercel project settings).
const crypto = require('crypto');

const CURRENCIES = ['GBP', 'USD', 'EUR', 'CAD'];
const FREQUENCIES = ['Once', 'Monthly', 'Quarterly', 'Annual'];

function sendJson(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(obj));
}

function getOrigin(req) {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, '');
  const proto = (req.headers['x-forwarded-proto'] || 'https').split(',')[0];
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  return host ? `${proto}://${host}` : 'https://childfirstglobal-org.vercel.app';
}

function makeRef() {
  return 'CF-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' +
    crypto.randomBytes(4).toString('hex').toUpperCase();
}

// Validate/normalize a donation request from the frontend. Throws {status,message} on bad input.
function validateDonation(body = {}) {
  const amount = Number(body.amount);
  const currency = String(body.currency || 'GBP').toUpperCase();
  const freq = String(body.freq || 'Once');
  const fund = String(body.fund || 'Where most needed').slice(0, 120);
  const email = String(body.email || '').trim().slice(0, 160);
  if (!Number.isFinite(amount) || amount < 1 || amount > 100000) {
    throw { status: 400, message: 'Amount must be between 1 and 100,000.' };
  }
  if (!CURRENCIES.includes(currency)) throw { status: 400, message: 'Unsupported currency.' };
  if (!FREQUENCIES.includes(freq)) throw { status: 400, message: 'Unsupported frequency.' };
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw { status: 400, message: 'Invalid email address.' };
  return {
    amount, currency, freq, fund, email,
    first: String(body.first || '').trim().slice(0, 80),
    last: String(body.last || '').trim().slice(0, 80),
    anonymous: body.anonymous === true || body.anonymous === 'true',
    message: String(body.message || '').slice(0, 500),
  };
}

// Read a JSON body whether Vercel pre-parsed it (node req.body) or it is still a stream.
async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body) { try { return JSON.parse(req.body); } catch { return {}; } }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  try { return JSON.parse(raw); } catch { return {}; }
}

// Read the exact raw bytes (available for future webhook signature checks).
async function readRawBody(req) {
  if (Buffer.isBuffer(req.body)) return req.body;
  if (typeof req.body === 'string') return Buffer.from(req.body);
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks);
}

/**
 * TODO (production): persist donation records in a database (e.g. Postgres/Supabase)
 * keyed by `ref`, upserting on provider events — this is the authoritative fundraising
 * record shown in the admin dashboard and on campaign progress bars.
 * Until a database is wired, records are logged server-side (visible in Vercel logs)
 * and also remain in the provider dashboards (NOWPayments / on-chain explorers), which are the
 * financial source of truth. NEVER mark a donation paid except from a verified webhook.
 */
function persistDonation(record) {
  console.log('[donation]', JSON.stringify({ ...record, at: new Date().toISOString() }));
  return record;
}

module.exports = { CURRENCIES, FREQUENCIES, sendJson, getOrigin, makeRef, validateDonation, readJsonBody, readRawBody, persistDonation };
