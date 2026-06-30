require('dotenv').config({ override: true });

const PORT = Number(process.env.PORT || 5000);

function parseBoolean(value, defaultValue = false) {
  if (value === undefined || value === null || value === '') return defaultValue;
  const normalized = String(value).trim().toLowerCase();
  return ['1', 'true', 'yes', 'on'].includes(normalized);
}

module.exports = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT,
  HOST: process.env.HOST || '0.0.0.0',
  API_BASE_URL: process.env.API_BASE_URL || `http://localhost:${PORT}`,
  PAYSTACK_SECRET_KEY: process.env.PAYSTACK_SECRET_KEY || '',
  TOKEN_SECRET: process.env.JWT_SECRET || process.env.PAYSTACK_SECRET_KEY || 'nextel-dev-secret',
  AMOUNT_TO_PAY: Number(process.env.AMOUNT_TO_PAY || 14000),
  BANK_NAME: process.env.BANK_NAME || '',
  ACCOUNT_NUMBER: process.env.ACCOUNT_NUMBER || '',
  ACCOUNT_NAME: process.env.ACCOUNT_NAME || '',
  WHATSAPP_PROOF_LINK: process.env.WHATSAPP_PROOF_LINK || '',
  ACCOUNT_LOCKED: parseBoolean(process.env.ACCOUNT_LOCKED, false),
  LIVE_TOAST: parseBoolean(process.env.LIVE_TOAST, false),
  MONGODB_URI: process.env.MONGODB_URI || '',
};
