const contentService = require('../services/content.service');
const { ok, fail } = require('../utils/response');

function getRequestBaseUrl(req) {
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  const forwardedHost = String(req.headers['x-forwarded-host'] || '').split(',')[0].trim();
  const protocol = forwardedProto || req.protocol || 'http';
  const host = forwardedHost || req.get('host');
  return host ? `${protocol}://${host}` : undefined;
}

function wrap(handler) {
  return (req, res) => {
    try {
      return ok(res, handler(req));
    } catch (error) {
      return fail(res, error.message, error.status || 500, 'error');
    }
  };
}

const configController = wrap(() => contentService.getConfig());
const heroController = wrap(() => contentService.getHero());
const whyNextelController = wrap(() => contentService.getWhyNextel());
const howItWorksController = wrap(() => contentService.getHowItWorks());
const opportunityController = wrap(() => contentService.getOpportunity());
const membershipController = wrap(() => contentService.getMembership());
const videosController = wrap(() => contentService.getVideos());
const announcementsController = wrap(() => contentService.getAnnouncements());
const coursesController = wrap(() => contentService.getCourses());
const homeController = wrap((req) => contentService.getHome(getRequestBaseUrl(req)));

function courseByIdController(req, res) {
  const course = contentService.getCourseById(req.params.id);
  if (!course) {
    return fail(res, 'Course not found', 404, 'error');
  }
  return ok(res, course);
}

module.exports = {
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
};
