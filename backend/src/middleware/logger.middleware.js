function loggerMiddleware(req, res, next) {
  if (process.env.NODE_ENV !== 'production') {
    console.log(`[api] ${req.method} ${req.originalUrl}`);
  }
  next();
}

module.exports = { loggerMiddleware };
