const { MONGODB_URI, NODE_ENV } = require('../config/env');
const mongoose = require('mongoose');

async function connectDatabase() {
  if (!MONGODB_URI) {
    if (NODE_ENV !== 'production') {
      console.log('[db] MONGODB_URI not set. Running in in-memory mode.');
    }
    return null;
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
      maxPoolSize: 10,
    });
    console.log('[db] MongoDB connected successfully.');
    return mongoose.connection;
  } catch (error) {
    console.error('[db] MongoDB connection failed:', error.message);
    throw error;
  }
}

module.exports = { connectDatabase };
