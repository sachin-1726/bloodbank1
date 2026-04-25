const { errorResponse } = require("../utils/apiResponse");

/**
 * Global error handling middleware — must have 4 params for Express to treat it as an error handler
 */
const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${req.method} ${req.originalUrl} →`, err.message);

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return errorResponse(res, 400, "Validation failed", messages);
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return errorResponse(res, 409, `${field} already exists.`);
  }

  // Mongoose bad ObjectId
  if (err.name === "CastError") {
    return errorResponse(res, 400, `Invalid ID format: ${err.value}`);
  }

  // JWT errors (fallthrough from non-middleware usage)
  if (err.name === "JsonWebTokenError") {
    return errorResponse(res, 401, "Invalid token.");
  }
  if (err.name === "TokenExpiredError") {
    return errorResponse(res, 401, "Token expired. Please login again.");
  }

  // Default server error
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  return errorResponse(res, statusCode, message);
};

/**
 * 404 handler — place AFTER all routes
 */
const notFound = (req, res) => {
  return errorResponse(res, 404, `Route not found: ${req.method} ${req.originalUrl}`);
};

module.exports = { errorHandler, notFound };
