const { body, param } = require('express-validator');

const userIdParam = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('User ID must be a positive integer.')
    .toInt()
];

const createUser = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required.')
    .isLength({ max: 100 })
    .withMessage('Name must be 100 characters or fewer.'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Enter a valid email address.')
    .normalizeEmail()
    .isLength({ max: 255 })
    .withMessage('Email must be 255 characters or fewer.'),
  body('password')
    .isString()
    .withMessage('Password is required.')
    .isLength({ min: 8, max: 72 })
    .withMessage('Password must be between 8 and 72 characters.'),
  body('status')
    .optional({ values: 'falsy' })
    .isIn(['active', 'inactive'])
    .withMessage('Status must be active or inactive.')
];

const updateUser = [
  body('name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Name cannot be empty.')
    .isLength({ max: 100 })
    .withMessage('Name must be 100 characters or fewer.'),
  body('email')
    .optional()
    .trim()
    .isEmail()
    .withMessage('Enter a valid email address.')
    .normalizeEmail()
    .isLength({ max: 255 })
    .withMessage('Email must be 255 characters or fewer.'),
  body('password')
    .optional({ values: 'falsy' })
    .isString()
    .withMessage('Password must be text.')
    .isLength({ min: 8, max: 72 })
    .withMessage('Password must be between 8 and 72 characters.'),
  body('status')
    .optional()
    .isIn(['active', 'inactive'])
    .withMessage('Status must be active or inactive.')
];

module.exports = { userIdParam, createUser, updateUser };
