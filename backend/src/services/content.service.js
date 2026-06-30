const fs = require('fs');
const contentData = require('../data/content');
const { buildImageUrl, resolveAssetPath } = require('../utils/image');
const { ACCOUNT_LOCKED, LIVE_TOAST } = require('../config/env');

const featureImageFallbacks = {
  'nextel esim.jpg': 'nextel-evolution.jpg',
  'NEXTEL AIRTIME.jpg': 'reverse-telecom.jpg',
  'NEXTEL WIFI ROUTERS.jpg': 'physical-outlets.jpg',
};

function resolveFeatureImageUrl(filename, baseUrl) {
  const featureAssetPath = `features/${filename}`;
  if (filename && fs.existsSync(resolveAssetPath(featureAssetPath))) {
    return buildImageUrl(featureAssetPath, baseUrl);
  }

  const fallbackFilename = featureImageFallbacks[filename];
  if (fallbackFilename && fs.existsSync(resolveAssetPath(fallbackFilename))) {
    return buildImageUrl(fallbackFilename, baseUrl);
  }

  return filename ? buildImageUrl(filename, baseUrl) : null;
}

function getFeatures(baseUrl) {
  return {
    ...contentData.features,
    items: (contentData.features?.items || []).map((item) => ({
      ...item,
      imageUrl: resolveFeatureImageUrl(item.image, baseUrl),
    })),
  };
}

function getConfig() {
  return {
    ...contentData.app,
    accountLockedEnabled: ACCOUNT_LOCKED,
    liveToastEnabled: LIVE_TOAST,
  };
}

function getHero() {
  return contentData.hero;
}

function getWhyNextel() {
  return contentData.whyNextel;
}

function getHowItWorks() {
  return contentData.howItWorks;
}

function getOpportunity() {
  return contentData.opportunity;
}

function getMembership() {
  return contentData.membership;
}

function getVideos() {
  return contentData.videos;
}

function getAnnouncements() {
  return contentData.announcements;
}

function getCourses() {
  return contentData.courses;
}

function getCourseById(id) {
  return contentData.courses.find((item) => item.id === Number(id)) || null;
}

function getHome(baseUrl) {
  return {
    hero: contentData.hero,
    whyNextel: contentData.whyNextel,
    howItWorks: contentData.howItWorks,
    features: getFeatures(baseUrl),
    opportunity: contentData.opportunity,
    videos: contentData.videos,
    announcements: contentData.announcements,
    app: {
      ...contentData.app,
      accountLockedEnabled: ACCOUNT_LOCKED,
      liveToastEnabled: LIVE_TOAST,
    },
  };
}

function getDashboard() {
  return {
    courses: contentData.courses,
    announcements: contentData.announcements,
    cards: [
      { id: 'welcome', label: 'Welcome Earnings', value: '₦50,000', subtext: 'Real-time' },
      { id: 'sim', label: 'Active SIMs', value: '0', subtext: 'KYC verified' },
      { id: 'status', label: 'Network Status', value: 'Pending', subtext: 'Account status' },
    ],
    appTagline: contentData.app.tagline,
  };
}

module.exports = {
  getConfig,
  getHero,
  getWhyNextel,
  getHowItWorks,
  getOpportunity,
  getMembership,
  getFeatures,
  getVideos,
  getAnnouncements,
  getCourses,
  getCourseById,
  getHome,
  getDashboard,
};
