// middleware/errorHandler.js
// ─────────────────────────────────────────────────────────────
//  Global error-handling middleware
//  Must be registered LAST in server.js (after all routes)
// ─────────────────────────────────────────────────────────────

const errorHandler = (err, req, res, next) => {
  // Log the full error stack in development for easy debugging
  if (process.env.NODE_ENV === "development") {
    console.error("ERROR STACK:", err.stack);
  }

  // Default to 500 if no status code has been set earlier
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // ── Mongoose: invalid ObjectId (e.g. /products/bad-id) ──
  if (err.name === "CastError" && err.kind === "ObjectId") {
    statusCode = 404;
    message = "Resource not found — invalid ID format";
  }

  // ── Mongoose: duplicate key (unique index violation) ──
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue).join(", ");
    message = `Duplicate value for field: ${field}`;
  }

  // ── Mongoose: validation errors ──
  if (err.name === "ValidationError") {
    statusCode = 400;
    // Collect all validation messages into one readable string
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(". ");
  }

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    // Only expose stack trace during development
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

module.exports = errorHandler;
