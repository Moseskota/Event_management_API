// const db = require('../data/db');

// function listEvents() {
//   return db.events;
// }

// function findEventById(id) {
//   return db.events.find(e => e.id === Number(id));
// }

// function createEvent({ title, date, time, description, organizerId }) {
//   const now = new Date().toISOString();
//   const event = {
//     id: db.nextEventId++,
//     title,
//     date,
//     time,
//     description,
//     organizerId: Number(organizerId),
//     participants: [],
//     createdAt: now,
//     updatedAt: now
//   };
//   db.events.push(event);
//   return event;
// }

// function updateEvent(id, updates) {
//   const event = findEventById(id);
//   if (!event) return null;
//   Object.assign(event, updates, { updatedAt: new Date().toISOString() });
//   return event;
// }

// function deleteEvent(id) {
//   const idx = db.events.findIndex(e => e.id === Number(id));
//   if (idx === -1) return false;
//   db.events.splice(idx, 1);
//   return true;
// }

// module.exports = { listEvents, findEventById, createEvent, updateEvent, deleteEvent };





// models/eventModel.js
// In-memory store for events

/**
 * Structure of an event object:
 * {
 *   id: 'e123456789',
 *   title: 'Tech Meetup',
 *   date: '2025-09-10',
 *   time: '14:00',
 *   description: 'Networking and talks',
 *   organizerId: 'u123',       // ID of the organizer who created it
 *   participants: ['u456', 'u789']  // Array of user IDs
 * }
 */

const events = [];

module.exports = events;
