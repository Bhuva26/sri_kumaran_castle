/**
 * Standardized API response helpers.
 *
 * Keeps the { success, message?, data? } payload shape consistent across every
 * route instead of hand-writing the same res.status(...).json(...) objects.
 */

// Send a success response. `message` and `data` are only included when provided.
const sendSuccess = (res, data, message, statusCode = 200) => {
  const payload = { success: true };
  if (message !== undefined) payload.message = message;
  if (data !== undefined) payload.data = data;
  return res.status(statusCode).json(payload);
};

// Send an error response. `extra` allows attaching fields like `errors` or `data`.
const sendError = (res, statusCode, message, extra) => {
  return res.status(statusCode).json({ success: false, message, ...(extra || {}) });
};

module.exports = { sendSuccess, sendError };
