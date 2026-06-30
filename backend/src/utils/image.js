const path = require('path');
const { API_BASE_URL } = require('../config/env');

function normalizeBaseUrl(baseUrl) {
  const value = String(baseUrl || API_BASE_URL || '').trim();
  return value.endsWith('/') ? value.slice(0, -1) : value;
}

function normalizeAssetPath(assetPath) {
  return String(assetPath || '')
    .split('/')
    .filter(Boolean)
    .join('/');
}

function buildImageUrl(assetPath, baseUrl) {
  const safePath = normalizeAssetPath(assetPath)
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return `${normalizeBaseUrl(baseUrl)}/assets/${safePath}`;
}

function resolveAssetPath(assetPath) {
  return path.join(__dirname, '../assets', normalizeAssetPath(assetPath));
}

module.exports = { buildImageUrl, resolveAssetPath };
