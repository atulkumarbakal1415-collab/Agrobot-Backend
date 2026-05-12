const express = require('express');
const router = express.Router();

const Moisture = require('../models/Moisture');
const {
  addMoistureReading,
  getLatestReading,
  getWeeklyTrend
} = require('../controllers/moistureController');
const { validateMoisture, checkValidation } = require('../middleware/validator');

// @route   POST /api/moisture
// @desc    Add a new moisture reading
// @access  Public
router.post('/', validateMoisture, checkValidation, addMoistureReading);

// @route   GET /api/moisture/latest
// @desc    Get the latest moisture reading
// @access  Public
router.get('/latest', getLatestReading);

// @route   GET /api/moisture/weekly
// @desc    Get the weekly moisture trend
// @access  Public
router.get('/weekly', getWeeklyTrend);

router.get('/', async (req, res) => {
  try {

    const moistureHistory = await Moisture.find().sort({ timestamp: -1 });

    res.status(200).json({
      success: true,
      count: moistureHistory.length,
      data: moistureHistory
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
});

module.exports = router;
