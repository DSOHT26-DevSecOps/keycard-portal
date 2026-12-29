// Runs when no route matched the request
function notFound(req, res, next) {
  const error = new Error('Route not found');
  error.status = 404;
  next(error);
}

// All errors end up here, so every error response looks the same
function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const status = err.status || 500;

  if (status >= 500) {
    console.error(err);
  }

  // Do not show internal error details to the client
  const message = status >= 500 ? 'Internal server error' : err.message;
  res.status(status).json({ error: { status, message } });
}

module.exports = { notFound, errorHandler };
