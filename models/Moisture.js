const mongoose = require('mongoose');

const MoistureSchema = new mongoose.Schema({
  moisturePercentage: {
    type: Number,
    required: [true, 'Please add a moisture percentage'],
    min: [0, 'Moisture percentage cannot be less than 0'],
    max: [100, 'Moisture percentage cannot be more than 100']
  },
  deviceId: {
    type: String,
    required: [true, 'Please add a device ID'],
    trim: true,
    maxlength: [50, 'Device ID cannot be more than 50 characters']
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true // Indexing for faster queries on dates
  }
});

module.exports = mongoose.model('Moisture', MoistureSchema);
