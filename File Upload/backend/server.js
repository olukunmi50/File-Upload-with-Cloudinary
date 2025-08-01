require("dotenv").config();
const express = require("express");
const cors = require("cors");
const uploadRoutes = require("./routes/uploadRoutes");
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ["http://localhost:3000", "http://127.0.0.1:3000"], // Frontend URLs
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/upload", uploadRoutes);

// API documentation endpoint
app.get("/api", (req, res) => {
  res.status(200).json({
    success: true,
    message: "File Upload API Server is running",
    version: "1.0.0",
    endpoints: {
      "GET /api/upload": "Get API information",
      "POST /api/upload/single": "Upload a single file",
      "POST /api/upload/array": "Upload array of files",
      "POST /api/upload/fields": "Upload multiple fields with files",
      "DELETE /api/upload/:public_id": "Delete a file",
      "GET /api/upload/:public_id": "Get file details",
    },
  });
});

// Root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "File Upload API Server is running",
    version: "1.0.0",
    note: "This is the backend API. Frontend is served separately on port 3000.",
    frontend_url: "http://localhost:3000",
    api_docs: "/api"
  });
});

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use("*", notFoundHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📁 File Upload API ready at http://localhost:${PORT}`);
  console.log(`📋 API docs available at http://localhost:${PORT}/api/upload`);
});
