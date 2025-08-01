const multer = require("multer");

/**
 * Error handling middleware
 */
const errorHandler = (error, req, res, next) => {
  // Handle Multer errors
  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "File too large. Maximum size is 10MB",
      });
    }
    if (error.code === "LIMIT_FILE_COUNT") {
      return res.status(400).json({
        success: false,
        message: "Too many files. Maximum is 10 files",
      });
    }
  }

  // Handle file type errors
  if (error.message === "File type not supported") {
    return res.status(400).json({
      success: false,
      message:
        "File type not supported. Allowed types: images, videos, PDFs, and documents",
    });
  }

  // Handle general errors
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: error.message,
  });
};

/**
 * 404 handler
 */
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
};

module.exports = {
  errorHandler,
  notFoundHandler,
};
