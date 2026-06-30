const { createToken, parseAuthToken } = require('../utils/token');
const { hashPassword } = require('../utils/hash');
const { normalizeEmail } = require('../utils/helpers');
const UserModel = require('../models/User');

const sessions = new Map();

function createSession(user, ttlMs = 30 * 24 * 60 * 60 * 1000) {
  const token = createToken(user.id);
  const expiresAt = Date.now() + ttlMs;
  sessions.set(token, { userId: user.id, expiresAt });
  return { token, expiresAt, user: UserModel.sanitize(user) };
}

async function register({ name, username, email, password, phone }) {
  const normalizedEmail = normalizeEmail(email);
  const existingUser = await UserModel.findOne({ email: normalizedEmail }).lean();
  if (existingUser) {
    const error = new Error('This email already has a NEXTEL CONNECT account.');
    error.status = 409;
    throw error;
  }

  const user = await UserModel.create(UserModel.createUserPayload({
    name,
    username,
    email: normalizedEmail,
    password,
    phone,
  }));
  return createSession(user);
}

async function login({ email, password }) {
  const normalizedEmail = normalizeEmail(email);
  const user = await UserModel.findOne({ email: normalizedEmail });
  if (!user || user.passwordHash !== hashPassword(password)) {
    const error = new Error('Invalid email or password.');
    error.status = 401;
    throw error;
  }
  return createSession(user);
}

async function forgotPassword(email) {
  const normalizedEmail = normalizeEmail(email);
  const exists = (await UserModel.exists({ email: normalizedEmail })) !== null;
  return {
    sent: true,
    message: exists
      ? 'Password reset instructions queued.'
      : 'If the account exists, password reset instructions will be sent.',
  };
}

function getSessionFromRequest(req) {
  const token = parseAuthToken(req.headers.authorization);
  if (!token) return null;

  const session = sessions.get(token);
  if (!session) return null;
  if (Date.now() >= session.expiresAt) {
    sessions.delete(token);
    return null;
  }

  return session;
}

async function getUserBySession(session) {
  if (!session) return null;
  return UserModel.findOne({ id: session.userId });
}

async function getMe(session) {
  const user = await getUserBySession(session);
  if (!user) {
    const error = new Error('User not found.');
    error.status = 404;
    throw error;
  }
  return UserModel.sanitize(user);
}

async function updateMe(session, updates = {}) {
  const user = await getUserBySession(session);
  if (!user) {
    const error = new Error('User not found.');
    error.status = 404;
    throw error;
  }

  user.name = updates.name ? String(updates.name).trim() : user.name;
  user.username = updates.username ? String(updates.username).trim() : user.username;
  user.phone = typeof updates.phone === 'string' ? updates.phone : user.phone;
  user.avatar = typeof updates.avatar === 'string' ? updates.avatar : user.avatar;
  await user.save();

  return UserModel.sanitize(user);
}

async function activateMe(session) {
  const user = await getUserBySession(session);
  if (!user) {
    const error = new Error('User not found.');
    error.status = 404;
    throw error;
  }

  user.accountStatus = 'activated';
  user.accountActivatedAt = new Date().toISOString();
  user.welcomeBonusLocked = false;
  user.kycVerified = true;
  await user.save();

  return UserModel.sanitize(user);
}

module.exports = {
  register,
  login,
  forgotPassword,
  getSessionFromRequest,
  getMe,
  updateMe,
  activateMe,
};
