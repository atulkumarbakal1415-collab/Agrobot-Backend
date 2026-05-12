const express = require('express');
const router = express.Router();

const Pump = require('../models/Pump');

router.post('/', async (req, res) => {
  try {

    const { status } = req.body;

    const pumpData = new Pump({
      status
    });

    await pumpData.save();

    res.status(201).json({
      success: true,
      data: pumpData
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
});

router.get('/', async (req, res) => {
  try {

    const pumpHistory = await Pump.find().sort({ timestamp: -1 });

    res.status(200).json({
      success: true,
      count: pumpHistory.length,
      data: pumpHistory
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
});

module.exports = router;