const { validationResult, body } = require('express-validator');

// Validation rules for adding a moisture reading
exports.validateMoisture = [
  body('moisturePercentage')
    .isNumeric()
    .withMessage('Moisture percentage must be a number')
    .custom((value) => value >= 0 && value <= 100)
    .withMessage('Moisture percentage must be between 0 and 100'),
  body('deviceId')
    .notEmpty()
    .withMessage('Device ID is required')
    .isString()
    .withMessage('Device ID must be a string')
    .trim(),
];

// Middleware to check validation results
exports.checkValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};
