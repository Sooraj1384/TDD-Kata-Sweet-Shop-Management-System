// server/app.js
const express = require('express');
const mongoose = require('mongoose');
const app = express();

// Middleware
app.use(express.json());

// Connect to Database (Only if not in test mode to avoid conflicts, 
// OR simpler for now: just connect if we aren't already connected)
const db = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sweetshop';

// We wrap connection in a conditional to prevent Jest from opening multiple connections
if (mongoose.connection.readyState === 0) {
  mongoose.connect(db)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));
}

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/sweets', require('./routes/sweetRoutes'));

module.exports = app;