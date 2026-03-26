import { body, oneOf } from 'express-validator';
import { handleValidationErrors } from './handleValidationErrors.js';

export const validateSignUp = [
  body('email')
    .exists({ values: 'falsy' })
    .withMessage('Email is required')
    .bail()
    .trim()
    .isEmail()
    .withMessage('Must be a valid email address')
    .normalizeEmail(),

  body('password')
    .exists({ values: 'falsy' })
    .withMessage('Password is required')
    .bail()
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters')
    .isLength({ max: 64 })
    .withMessage('Password must be at most 64 characters'),

  handleValidationErrors,
];

export const validateLogIn = [
  body('email')
    .exists({ values: 'falsy' })
    .withMessage('Email is required')
    .bail()
    .trim()
    .isEmail()
    .withMessage('Must be a valid email address'),

  body('password')
    .exists({ values: 'falsy' })
    .withMessage('Password is required'),

  handleValidationErrors,
];

export const validateUpdateUser = [
  oneOf(
    [
      body('email').exists({ values: 'falsy' }),
      body('password').exists({ values: 'falsy' }),
    ],
    { message: 'At least one field (email, password) must be provided' },
  ),

  body('email')
    .optional()
    .trim()
    .isEmail()
    .withMessage('Must be a valid email address')
    .normalizeEmail(),

  body('password')
    .optional()
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters')
    .isLength({ max: 64 })
    .withMessage('Password must be at most 64 characters'),

  handleValidationErrors,
];

export const validateRole = [
  body('role')
    .exists({ values: 'falsy' })
    .withMessage('Role is required')
    .bail()
    .isIn(['USER', 'ADMIN'])
    .withMessage('Role must be USER or ADMIN'),

  handleValidationErrors,
];
