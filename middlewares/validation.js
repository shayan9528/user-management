const { validationResult } = require('express-validator');

function validateRequest(req, res, next) {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  if (req.originalUrl.startsWith('/api/')) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array().map(({ path, msg }) => ({ field: path, message: msg }))
    });
  }

  const message = errors.array().map((error) => error.msg).join(' ');
  const returnTo = req.validationReturnTo || '/users';
  return res.redirect(`${returnTo}?error=${encodeURIComponent(message)}`);
}

module.exports = { validateRequest };
