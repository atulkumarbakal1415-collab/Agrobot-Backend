const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Import Routes
const moistureRoutes = require('./routes/moistureRoutes');
const pumpRoutes = require('./routes/pumpRoutes');

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log("Error connecting to MongoDB:", err.message);
  });

// Default Route
app.get('/', (req, res) => {
  res.send("AGROBOT Backend Running");
});

// Moisture Routes
app.use('/api/moisture', moistureRoutes);
app.use('/api/pump', pumpRoutes);
// Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
  console.log(`Server running in development mode on port ${PORT}`);
});