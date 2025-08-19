// routes/eventRoutes.js
// Handles event CRUD operations

const express = require('express');
const router = express.Router();

const eventController = require('../controllers/eventController');
const authMiddleware = require('../middleware/auth');
const roleMiddleware = require('../middleware/role');
const { validateEvent } = require('../utils/validator');
const { validationResult } = require('express-validator');

// Helper middleware to check validation results
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// CREATE event (Organizer only)
router.post(
  '/',
  authMiddleware,
  roleMiddleware('organizer'),
  validateEvent,
  validateRequest,
  eventController.createEvent
);

// GET all events (Any authenticated user)
router.get('/', authMiddleware, eventController.getAllEvents);

// UPDATE event (Organizer only)
router.put(
  '/:id',
  authMiddleware,
  roleMiddleware('organizer'),
  validateEvent, // Apply same validation for update
  validateRequest,
  eventController.updateEvent
);

// DELETE event (Organizer only)
router.delete('/:id', authMiddleware, roleMiddleware('organizer'), eventController.deleteEvent);

module.exports = router;
