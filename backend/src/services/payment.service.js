const {
  AMOUNT_TO_PAY,
  BANK_NAME,
  ACCOUNT_NUMBER,
  ACCOUNT_NAME,
  WHATSAPP_PROOF_LINK,
} = require('../config/env');

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function initiatePayment(session, payload = {}) {
  const amount = Number(AMOUNT_TO_PAY || 14000);
  if (!Number.isFinite(amount) || amount <= 0) {
    const error = new Error('Invalid amount.');
    error.status = 400;
    throw error;
  }

  if (!BANK_NAME || !ACCOUNT_NUMBER || !ACCOUNT_NAME) {
    const error = new Error('Bank transfer details are not configured on the backend.');
    error.status = 500;
    throw error;
  }

  // Simulate account preparation delay before returning transfer details.
  await sleep(randomInt(5000, 10000));

  const expiresInMinutes = randomInt(30, 120);
  const expiresAt = new Date(Date.now() + expiresInMinutes * 60 * 1000).toISOString();
  const reference = `NTX-${Date.now()}-${randomInt(1000, 9999)}`;

  return {
    reference,
    amount,
    bank_name: BANK_NAME,
    account_number: ACCOUNT_NUMBER,
    account_name: ACCOUNT_NAME,
    expires_at: expiresAt,
    whatsapp_proof_link: WHATSAPP_PROOF_LINK,
  };
}

module.exports = { initiatePayment };
