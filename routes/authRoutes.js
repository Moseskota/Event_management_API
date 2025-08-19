// routes/authRoutes.js
// Handles authentication-related endpoints

const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const { validateRegistration, validateLogin } = require('../utils/validator');
const { validationResult } = require('express-validator');

// Helper middleware to check validation results
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// POST /api/auth/register
router.post(
  '/register',
  validateRegistration,
  validateRequest,
  authController.registerUser
);

// POST /api/auth/login
router.post(
  '/login',
  validateLogin,
  validateRequest,
  authController.loginUser
);

module.exports = router;
