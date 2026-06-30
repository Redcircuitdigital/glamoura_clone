const crypto = require('crypto');
const { TOKEN_SECRET } = require('../config/env');

function createToken(userId) {
  const issuedAt = Date.now();
  const nonce = crypto.randomBytes(8).toString('hex');
  const raw = `${userId}.${issuedAt}.${nonce}`;
  const signature = crypto.createHmac('sha256', TOKEN_SECRET).update(raw).digest('hex');
  return `${raw}.${signature}`;
}

function parseAuthToken(headerValue) {
  const auth = String(headerValue || '');
  if (!auth.startsWith('Bearer ')) return null;
  return auth.slice(7).trim();
}

module.exports = { createToken, parseAuthToken };
