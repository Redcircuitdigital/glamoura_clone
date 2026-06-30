const express = require('express');
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const contentRoutes = require('./content.routes');
const galleryRoutes = require('./gallery.routes');
const faqRoutes = require('./faq.routes');
const paymentRoutes = require('./payment.routes');
const dashboardRoutes = require('./dashboard.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/', userRoutes);
router.use('/', contentRoutes);
router.use('/', galleryRoutes);
router.use('/', faqRoutes);
router.use('/', paymentRoutes);
router.use('/', dashboardRoutes);

module.exports = router;
