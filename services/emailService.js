// services/emailService.js
const nodemailer = require('nodemailer');
const emailConfig = require('../config/email');

const transporter = nodemailer.createTransport({
  host: emailConfig.host,
  port: emailConfig.port,
  secure: emailConfig.secure,
  auth: {
    user: emailConfig.auth.user,
    pass: emailConfig.auth.pass,
  },
});

// Send a generic email
const sendEmail = async (to, subject, html) => {
  try {
    const mailOptions = {
      from: emailConfig.from,
      to,
      subject,
      html,
    };
    await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent to ${to} (${subject})`);
  } catch (err) {
    console.error('❌ Email sending failed:', err);
  }
};

// Send welcome email
const sendWelcomeEmail = async (to, name) => {
  const subject = 'Welcome to Event Management Platform';
  const html = `<h1>Hi ${name},</h1>
                <p>Welcome to our event platform! You can now explore and register for events.</p>`;
  await sendEmail(to, subject, html);
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
};
