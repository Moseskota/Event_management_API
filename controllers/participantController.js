// controllers/participantController.js
// Handles event registration by attendees and participant list retrieval

const events = require('../models/eventModel');
const users = require('../models/userModel');
const { sendEventRegistrationEmail } = require('../services/emailService');

// Register for an event (Attendee only)
exports.registerForEvent = (req, res, next) => {
  try {
    const { id } = req.params; // event ID
    const userId = req.user.id;

    const event = events.find((e) => e.id === id);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Prevent duplicate registration
    if (event.participants.includes(userId)) {
      return res.status(409).json({ error: 'Already registered for this event' });
    }

    event.participants.push(userId);

    // Find the user's details for email
    const user = users.find((u) => u.id === userId);

    // Send confirmation email asynchronously
    if (user) {
      sendEventRegistrationEmail(user.email, user.name, event.title).catch((err) =>
        console.error('Failed to send event registration email:', err)
      );
    }

    res.status(200).json({
      message: 'Registered for event successfully',
      event,
    });
  } catch (err) {
    next(err);
  }
};

// Get participants for an event (Organizer only)
exports.getParticipants = (req, res, next) => {
  try {
    const { id } = req.params; // event ID
    const organizerId = req.user.id;

    const event = events.find((e) => e.id === id);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Ensure only the organizer who created the event can see participants
    if (event.organizerId !== organizerId) {
      return res.status(403).json({ error: 'Not authorized to view participants for this event' });
    }

    const participantDetails = event.participants
      .map((pid) => {
        const user = users.find((u) => u.id === pid);
        return user ? { id: user.id, name: user.name, email: user.email } : null;
      })
      .filter(Boolean);

    res.json({ participants: participantDetails });
  } catch (err) {
    next(err);
  }
};
