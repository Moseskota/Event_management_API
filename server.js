// server.js
// Entry point for the Event Management backend

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');           
const eventRoutes = require('./routes/eventsRoutes');         
const participantRoutes = require('./routes/participantRoutes'); 
const errorHandler = require('./utils/errorHandler');        

const app = express();

// Basic middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

// Mount routes
app.use('/api/auth', authRoutes);            // /api/auth/register, /api/auth/login
app.use('/api/events', eventRoutes);         // /api/events...
app.use('/api/participants', participantRoutes);   // participant-related endpoints like POST /:id/register

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found', path: req.originalUrl });
});

// Centralized error handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Event Management backend running on port ${PORT}`);
});
