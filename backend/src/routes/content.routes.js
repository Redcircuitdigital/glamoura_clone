const express = require('express');
const {
  configController,
  heroController,
  whyNextelController,
  howItWorksController,
  opportunityController,
  membershipController,
  videosController,
  announcementsController,
  coursesController,
  courseByIdController,
  homeController,
} = require('../controllers/content.controller');

const router = express.Router();

router.get('/config', configController);
router.get('/hero', heroController);
router.get('/why-nextel', whyNextelController);
router.get('/how-it-works', howItWorksController);
router.get('/opportunity', opportunityController);
router.get('/membership', membershipController);
router.get('/videos', videosController);
router.get('/announcements', announcementsController);
router.get('/courses', coursesController);
router.get('/courses/:id', courseByIdController);
router.get('/home', homeController);

module.exports = router;
