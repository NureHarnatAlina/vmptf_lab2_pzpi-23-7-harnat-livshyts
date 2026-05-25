const { ApiError } = require("../utils/apiError");

const errorHandler = (err, req, res, next) => {
  const statusCode = err instanceof ApiError ? err.statusCode : 500;
  const message = err.message || "Server error";
  const details = err.details || undefined;

  if (process.env.NODE_ENV !== "production") {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    details,
  });
};

module.exports = { errorHandler };
