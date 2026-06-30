const { getFaqs, getFaqById } = require('../services/faq.service');
const { ok, fail } = require('../utils/response');

function faqsController(req, res) {
  return ok(res, getFaqs());
}

function faqByIdController(req, res) {
  const faq = getFaqById(req.params.id);
  if (!faq) {
    return fail(res, 'FAQ not found', 404, 'error');
  }
  return ok(res, faq);
}

module.exports = { faqsController, faqByIdController };
