const { getSessionFromRequest } = require('../services/auth.service');

function requireAuth(req, res, next) {
  const session = getSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  req.session = session;
  return next();
}

module.exports = { requireAuth };
