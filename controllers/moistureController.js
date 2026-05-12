const Moisture = require('../models/Moisture');

// @desc    Add new moisture reading
// @route   POST /api/moisture
// @access  Public
exports.addMoistureReading = async (req, res, next) => {
  try {
    const { moisturePercentage, deviceId } = req.body;

    const moisture = await Moisture.create({
      moisturePercentage,
      deviceId
    });

    res.status(201).json({
      success: true,
      data: moisture
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get latest moisture reading
// @route   GET /api/moisture/latest
// @access  Public
exports.getLatestReading = async (req, res, next) => {
  try {
    const latestReading = await Moisture.findOne().sort({ timestamp: -1 });

    if (!latestReading) {
      return res.status(404).json({
        success: false,
        error: 'No moisture readings found'
      });
    }

    res.status(200).json({
      success: true,
      data: latestReading
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get weekly moisture trend (last 7 days grouped by date)
// @route   GET /api/moisture/weekly
// @access  Public
exports.getWeeklyTrend = async (req, res, next) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const weeklyTrend = await Moisture.aggregate([
      {
        $match: {
          timestamp: { $gte: sevenDaysAgo }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$timestamp" }
          },
          averageMoisture: { $avg: "$moisturePercentage" },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 } // Sort by date ascending
      }
    ]);

    res.status(200).json({
      success: true,
      data: weeklyTrend
    });
  } catch (error) {
    next(error);
  }
};
