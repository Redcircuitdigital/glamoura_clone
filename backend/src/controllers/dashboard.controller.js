const contentService = require('../services/content.service');

function dashboardController(req, res) {
  return res.json({
    success: true,
    data: contentService.getDashboard(),
  });
}

module.exports = { dashboardController };
