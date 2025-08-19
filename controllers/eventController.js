// controllers/eventController.js
// Handles CRUD operations for events

const events = require('../models/eventModel');

// CREATE event (Organizer only)
exports.createEvent = (req, res, next) => {
  try {
    const { title, date, time, description } = req.body;

    if (!title || !date || !time || !description) {
      return res.status(400).json({ error: 'All event fields are required' });
    }

    const newEvent = {
      id: `e${Date.now()}`, // simple unique ID
      title,
      date,
      time,
      description,
      organizerId: req.user.id,
      participants: [],
    };

    events.push(newEvent);

    res.status(201).json({
      message: 'Event created successfully',
      event: newEvent,
    });
  } catch (err) {
    next(err);
  }
};

// GET all events (Any authenticated user)
exports.getAllEvents = (req, res, next) => {
  try {
    res.json(events);
  } catch (err) {
    next(err);
  }
};

// UPDATE event (Organizer only)
exports.updateEvent = (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, date, time, description } = req.body;

    const event = events.find((e) => e.id === id);

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Ensure only the organizer who created the event can update it
    if (event.organizerId !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to update this event' });
    }

    // Update fields if provided
    if (title) event.title = title;
    if (date) event.date = date;
    if (time) event.time = time;
    if (description) event.description = description;

    res.json({
      message: 'Event updated successfully',
      event,
    });
  } catch (err) {
    next(err);
  }
};

// DELETE event (Organizer only)
exports.deleteEvent = (req, res, next) => {
  try {
    const { id } = req.params;

    const index = events.findIndex((e) => e.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Ensure only the organizer who created the event can delete it
    if (events[index].organizerId !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to delete this event' });
    }

    events.splice(index, 1);

    res.json({ message: 'Event deleted successfully' });
  } catch (err) {
    next(err);
  }
};
