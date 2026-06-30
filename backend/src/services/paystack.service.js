const { PAYSTACK_SECRET_KEY } = require('../config/env');

async function paystackRequest(endpoint, options = {}) {
  if (!PAYSTACK_SECRET_KEY) {
    throw new Error('PAYSTACK_SECRET_KEY is not configured on the backend.');
  }

  const response = await fetch(`https://api.paystack.co${endpoint}`, {
    method: options.method || 'GET',
    headers: {
      Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const payload = await response.json();
  if (!response.ok || payload.status === false) {
    throw new Error(payload.message || 'Paystack request failed');
  }

  return payload;
}

module.exports = { paystackRequest };
