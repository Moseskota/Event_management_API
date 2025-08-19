const db = {
  users: [], // { id, name, email, passwordHash, role, createdAt }
  events: [], // { id,title, date, time, description, organizerId, participants: [], createdAt, updatedAt }
  nextUserId: 1,
  nextEventId: 1
};

module.exports = db;