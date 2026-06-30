const fs = require('fs');
const contentData = require('../data/content');
const { buildImageUrl, resolveAssetPath } = require('../utils/image');
const GalleryModel = require('../models/Gallery');

function resolveGalleryAssetPath(filename) {
  if (!filename) return null;
  if (fs.existsSync(resolveAssetPath(filename))) {
    return filename;
  }
  const galleryPath = `gallery/${filename}`;
  if (fs.existsSync(resolveAssetPath(galleryPath))) {
    return galleryPath;
  }
  return null;
}

function getAvailableGalleryAssets() {
  return (contentData.results.images || [])
    .map((filename) => ({ filename, assetPath: resolveGalleryAssetPath(filename) }))
    .filter((item) => Boolean(item.assetPath));
}

function getResults({ baseUrl } = {}) {
  const assets = getAvailableGalleryAssets();
  return {
    ...contentData.results,
    images: assets.map(({ filename, assetPath }, idx) =>
      GalleryModel.fromFilename(filename, buildImageUrl(assetPath, baseUrl), `result-${idx}-${filename}`)
    ),
  };
}

function getGallery({ page = 1, limit = 12, baseUrl } = {}) {
  const nextPage = Math.max(1, Number(page || 1));
  const nextLimit = Math.max(1, Math.min(30, Number(limit || 12)));
  const assets = getAvailableGalleryAssets();
  const start = (nextPage - 1) * nextLimit;
  const end = start + nextLimit;

  const items = assets.slice(start, end).map(({ filename, assetPath }, idx) =>
    GalleryModel.fromFilename(filename, buildImageUrl(assetPath, baseUrl), `${nextPage}-${idx}-${filename}`)
  );

  return {
    items,
    page: nextPage,
    limit: nextLimit,
    total: assets.length,
    hasMore: end < assets.length,
  };
}

module.exports = { getResults, getGallery };
