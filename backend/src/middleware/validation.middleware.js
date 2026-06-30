function requireFields(fields = []) {
  return (req, res, next) => {
    const body = req.body || {};
    const missing = fields.filter((field) => !body[field]);
    if (missing.length) {
      return res.status(400).json({
        success: false,
        message: `${missing.join(', ')} are required.`,
      });
    }
    return next();
  };
}

module.exports = { requireFields };
