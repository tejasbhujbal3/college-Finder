// server.js (app.js)
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const cors = require('cors');
const app = express();

// Import routes
const registerRoutes = require('./registerRoutes');
const authRoutes = require('./authRoutes');
const collegeRoutes = require('./collegeRoutes');


// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection URI
const mongoURI = 'mongodb://localhost:27017/FutureGuidance';

// Connect to MongoDB
mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("MongoDB connected successfully!");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// Register Routes
app.use('/api', registerRoutes);  // For registration
app.use('/api', authRoutes);      // For authentication
app.use('/api', collegeRoutes);   // For college routes (including search)


// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
