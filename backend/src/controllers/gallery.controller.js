const path = require('path');
const { getResults, getGallery } = require('../services/gallery.service');
const { ok, fail } = require('../utils/response');

function getRequestBaseUrl(req) {
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  const forwardedHost = String(req.headers['x-forwarded-host'] || '').split(',')[0].trim();
  const protocol = forwardedProto || req.protocol || 'http';
  const host = forwardedHost || req.get('host');
  return host ? `${protocol}://${host}` : undefined;
}

function resultsController(req, res) {
  return ok(res, getResults({ baseUrl: getRequestBaseUrl(req) }));
}

function galleryController(req, res) {
  return ok(
    res,
    getGallery({
      ...(req.query || {}),
      baseUrl: getRequestBaseUrl(req),
    })
  );
}

function imageProxyController(req, res) {
  const filename = req.params.filename;
  if (filename.includes('..') || filename.includes('/')) {
    return fail(res, 'Invalid filename', 400, 'error');
  }

  const imagePath = path.join(__dirname, '../assets', filename);
  return res.sendFile(imagePath, (err) => {
    if (err) {
      res.status(404).json({ success: false, error: 'Image not found' });
    }
  });
}

module.exports = { resultsController, galleryController, imageProxyController };
