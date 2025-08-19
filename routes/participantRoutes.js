// routes/participantRoutes.js
// Handles participant-related endpoints

const express = require('express');
const router = express.Router();

const participantController = require('../controllers/participantController');
const authMiddleware = require('../middleware/auth');
const roleMiddleware = require('../middleware/role');
const { param } = require('express-validator');
const { validationResult } = require('express-validator');

// Helper middleware to check validation results
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Validation for :id param (must start with "e" and be followed by digits)
const validateEventIdParam = [
  param('id')
    .matches(/^e\d+$/)
    .withMessage('Invalid event ID format'),
];

// Register for an event (Attendee only)
router.post(
  '/:id/register',
  authMiddleware,
  roleMiddleware('attendee'),
  validateEventIdParam,
  validateRequest,
  participantController.registerForEvent
);

// Get participants for an event (Organizer only)
router.get(
  '/:id/participants',
  authMiddleware,
  roleMiddleware('organizer'),
  validateEventIdParam,
  validateRequest,
  participantController.getParticipants
);

module.exports = router;
