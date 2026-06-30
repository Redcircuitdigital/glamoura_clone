const { initiatePayment } = require('../services/payment.service');

async function initiatePaymentController(req, res) {
  try {
    const transaction = await initiatePayment(req.session, req.body || {});
    return res.json({ success: true, transaction });
  } catch (error) {
    return res.status(error.status || 500).json({ success: false, message: error.message || 'Unable to initiate payment.' });
  }
}

module.exports = { initiatePaymentController };
