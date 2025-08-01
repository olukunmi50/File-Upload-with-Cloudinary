const express = require("express");
const router = express.Router();
const upload = require("../config/multer");
const {
  uploadSingleFile,
  uploadArrayFiles,
  uploadMultipleFields,
  deleteFile,
  getFileDetails,
} = require("../Controllers/uploadController");

// Route for uploading a single file
router.post("/single", upload.single("file"), uploadSingleFile);

// Route for uploading array of files for a single field (max 10 files)
router.post("/array", upload.array("files", 10), uploadArrayFiles);

// Route for uploading multiple fields with array of files
router.post(
  "/fields",
  upload.fields([
    { name: "documents", maxCount: 5 },
    { name: "images", maxCount: 5 },
    { name: "videos", maxCount: 3 },
  ]),
  uploadMultipleFields
);

// Route for deleting a file by public_id
router.delete("/:public_id", deleteFile);

// Route for getting file details by public_id
router.get("/:public_id", getFileDetails);

// Health check route
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Upload API is working",
    endpoints: {
      "POST /api/upload/single": "Upload a single file (field: file)",
      "POST /api/upload/array":
        "Upload array of files for single field (field: files, max 10)",
      "POST /api/upload/fields":
        "Upload multiple fields with files (fields: documents[5], images[5], videos[3])",
      "DELETE /api/upload/:public_id": "Delete a file by public_id",
      "GET /api/upload/:public_id": "Get file details by public_id",
    },
    usage: {
      single: 'Form-data with key "file" - single file',
      array: 'Form-data with key "files" - multiple files in one field',
      fields:
        'Form-data with keys "documents", "images", "videos" - multiple fields with multiple files each',
    },
  });
});

module.exports = router;
