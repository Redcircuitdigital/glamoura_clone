const { updateMe, activateMe } = require('../services/auth.service');
const { ok, fail } = require('../utils/response');

async function updateMeController(req, res) {
  try {
    const data = await updateMe(req.session, req.body || {});
    return ok(res, data);
  } catch (error) {
    return fail(res, error.message, error.status || 500);
  }
}

async function activateMeController(req, res) {
  try {
    const data = await activateMe(req.session);
    return ok(res, data);
  } catch (error) {
    return fail(res, error.message, error.status || 500);
  }
}

module.exports = { updateMeController, activateMeController };
