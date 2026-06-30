const express = require('express');
const { requireAuth } = require('../middleware/auth.middleware');
const { updateMeController, activateMeController } = require('../controllers/user.controller');

const router = express.Router();

router.patch('/me', requireAuth, updateMeController);
router.post('/activate', requireAuth, activateMeController);

module.exports = router;
