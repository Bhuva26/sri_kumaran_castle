const { validationResult } = require('express-validator');

/**
 * Express middleware that short-circuits with a 400 response when
 * express-validator has collected any validation errors for the request.
 *
 * Replaces the identical inline `validationResult(req)` block that was
 * duplicated at the top of every validated route handler.
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

module.exports = { handleValidationErrors };
