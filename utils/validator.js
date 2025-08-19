// utils/validators.js
// Centralized validation rules for incoming requests

const { body } = require('express-validator');

// User registration validation
const validateRegistration = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('role')
    .isIn(['organizer', 'attendee'])
    .withMessage('Role must be either organizer or attendee'),
];

// User login validation
const validateLogin = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

// Event creation/update validation
const validateEvent = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('date').isISO8601().withMessage('Valid date is required (YYYY-MM-DD)'),
  body('time')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Valid time is required (HH:MM)'),
  body('description').trim().notEmpty().withMessage('Description is required'),
];

module.exports = {
  validateRegistration,
  validateLogin,
  validateEvent,
};
