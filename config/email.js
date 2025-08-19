// config/email.js
// Email service configuration

require('dotenv').config();

module.exports = {
  host: process.env.EMAIL_HOST || 'smtp.example.com',
  port: process.env.EMAIL_PORT || 587,
  secure: process.env.EMAIL_SECURE === 'true', // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER || 'your-email@example.com',
    pass: process.env.EMAIL_PASS || 'your-email-password',
  },
  from: process.env.EMAIL_FROM || '"Event Management" <no-reply@example.com>',
};
