const express = require('express');
const { resultsController, galleryController, imageProxyController } = require('../controllers/gallery.controller');

const router = express.Router();

router.get('/results', resultsController);
router.get('/gallery', galleryController);
router.get('/image/:filename', imageProxyController);

module.exports = router;
