const express = require('express');
const { initiatePaymentController } = require('../controllers/payment.controller');

const router = express.Router();

router.post('/payments/initiate', initiatePaymentController);

module.exports = router;
