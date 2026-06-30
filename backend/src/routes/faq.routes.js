const express = require('express');
const { faqsController, faqByIdController } = require('../controllers/faq.controller');

const router = express.Router();

router.get('/faqs', faqsController);
router.get('/faqs/:id', faqByIdController);

module.exports = router;
