const mongoose = require('mongoose');
const { hashPassword } = require('../utils/hash');
const { normalizeEmail } = require('../utils/helpers');

const userSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    username: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      default: null,
    },
    avatar: {
      type: String,
      default: null,
    },
    accountStatus: {
      type: String,
      default: 'registered',
    },
    welcomeBonus: {
      type: Number,
      default: 50000,
    },
    walletBalance: {
      type: Number,
      default: 50000,
    },
    welcomeBonusLocked: {
      type: Boolean,
      default: true,
    },
    accountActivatedAt: {
      type: String,
      default: null,
    },
    kycVerified: {
      type: Boolean,
      default: false,
    },
    joinedAt: {
      type: String,
      default: () => new Date().toISOString(),
    },
    passwordHash: {
      type: String,
      required: true,
    },
  },
  {
    versionKey: false,
  },
);

userSchema.statics.createUserPayload = function createUserPayload(payload = {}) {
  return {
    id: `user-${Date.now()}`,
    name: String(payload.name || '').trim(),
    username: String(payload.username || '').trim(),
    email: normalizeEmail(payload.email),
    phone: payload.phone || null,
    avatar: null,
    accountStatus: 'registered',
    welcomeBonus: 50000,
    walletBalance: 50000,
    welcomeBonusLocked: true,
    accountActivatedAt: null,
    kycVerified: false,
    joinedAt: new Date().toISOString(),
    passwordHash: hashPassword(payload.password),
  };
};

userSchema.statics.sanitize = function sanitize(user) {
  if (!user) return null;
  const source = typeof user.toObject === 'function' ? user.toObject() : user;
  const { _id, passwordHash, ...safe } = source;
  return safe;
};

const UserModel = mongoose.models.User || mongoose.model('User', userSchema);

module.exports = UserModel;
