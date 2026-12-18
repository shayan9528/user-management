function notFound(req, res, next) {
  const error = new Error('The requested resource was not found.');
  error.status = 404;
  next(error);
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error.code === 'ER_DUP_ENTRY') {
    const message = 'A user with that email address already exists.';
    if (req.originalUrl.startsWith('/api/')) {
      return res.status(409).json({ message });
    }
    return res.redirect(`/users?error=${encodeURIComponent(message)}`);
  }

  const status = error.status || 500;
  const message = status === 500
    ? 'An unexpected error occurred. Please try again later.'
    : error.message;

  if (req.originalUrl.startsWith('/api/')) {
    return res.status(status).json({ message });
  }
  return res.status(status).render('error', { message, status });
}

module.exports = { notFound, errorHandler };
