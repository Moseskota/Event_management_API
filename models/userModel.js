// const db = require('../data/db');

// function findUserByEmail(email) {
//   return db.users.find(u => u.email.toLowerCase() === String(email).toLowerCase());
// }

// function findUserById(id) {
//   return db.users.find(u => u.id === Number(id));
// }

// function createUser({ name, email, passwordHash, role = 'attendee' }) {
//   const now = new Date().toISOString();
//   const user = { id: db.nextUserId++, name, email, passwordHash, role, createdAt: now };
//   db.users.push(user);
//   return user;
// }

// module.exports = { findUserByEmail, findUserById, createUser };

// models/userModel.js
// In-memory store for users

/**
 * Structure of a user object:
 * {
 *   id: 'u123456789',
 *   name: 'John Doe',
 *   email: 'john@example.com',
 *   password: '<hashed_password>',
 *   role: 'organizer' | 'attendee'
 * }
 */

const users = [];

module.exports = users;
