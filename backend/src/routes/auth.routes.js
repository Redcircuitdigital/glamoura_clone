const express = require('express');
const {
  registerController,
  loginController,
  forgotPasswordController,
  meController,
} = require('../controllers/auth.controller');
const { requireAuth } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/register', registerController);
router.post('/login', loginController);
router.post('/forgot-password', forgotPasswordController);
router.get('/me', requireAuth, meController);

module.exports = router;
