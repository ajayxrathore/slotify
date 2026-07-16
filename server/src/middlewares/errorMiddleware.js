import ApiError from "../utils/ApiError.js";

export const notFound = (req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
};

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || res.statusCode || 500;
  const isProduction = process.env.NODE_ENV === "production";

  const payload = {
    success: false,
    message:
      statusCode >= 500 && isProduction
        ? "Something went wrong. Please try again later."
        : err.message || "Something went wrong.",
  };

  if (err.details && !isProduction) {
    payload.details = err.details;
  }

  if (!isProduction) {
    payload.stack = err.stack;
  }

  res.status(statusCode).json(payload);
};
