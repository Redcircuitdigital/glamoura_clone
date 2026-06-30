const { register, login, forgotPassword, getMe } = require('../services/auth.service');
const { ok, fail } = require('../utils/response');

async function registerController(req, res) {
  try {
    const data = await register(req.body || {});
    return ok(res, data);
  } catch (error) {
    return fail(res, error.message, error.status || 500);
  }
}

async function loginController(req, res) {
  try {
    const data = await login(req.body || {});
    return ok(res, data);
  } catch (error) {
    return fail(res, error.message, error.status || 500);
  }
}

async function forgotPasswordController(req, res) {
  try {
    const data = await forgotPassword(req.body?.email);
    return ok(res, data);
  } catch (error) {
    return fail(res, error.message, error.status || 500);
  }
}

async function meController(req, res) {
  try {
    const data = await getMe(req.session);
    return ok(res, data);
  } catch (error) {
    return fail(res, error.message, error.status || 500);
  }
}

module.exports = {
  registerController,
  loginController,
  forgotPasswordController,
  meController,
};
