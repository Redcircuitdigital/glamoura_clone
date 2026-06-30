function notFoundMiddleware(req, res) {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
  });
}

function errorMiddleware(err, req, res, next) {
  console.error(err.stack || err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
  });
}

module.exports = { notFoundMiddleware, errorMiddleware };
