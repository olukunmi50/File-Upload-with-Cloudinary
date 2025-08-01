const {
  uploadToCloudinary,
  uploadMultipleToCloudinary,
  deleteFromCloudinary,
  getFileFromCloudinary,
} = require("../services/cloudinaryService");

/**
 * Upload single file controller
 */
const uploadSingleFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const uploadedFile = await uploadToCloudinary(req.file, "uploads/single");

    res.status(200).json({
      success: true,
      message: "File uploaded successfully",
      upload_type: "single",
      data: uploadedFile,
    });
  } catch (error) {
    console.error("Single upload error:", error);
    res.status(500).json({
      success: false,
      message: "Single file upload failed",
      error: error.message,
    });
  }
};

/**
 * Upload array of files controller
 */
const uploadArrayFiles = async (req, res) => {
  try {
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No files uploaded",
      });
    }

    const uploadedFiles = await uploadMultipleToCloudinary(
      req.files,
      "uploads/array"
    );

    res.status(200).json({
      success: true,
      message: `${uploadedFiles.length} files uploaded successfully from array`,
      upload_type: "array",
      data: uploadedFiles,
    });
  } catch (error) {
    console.error("Array upload error:", error);
    res.status(500).json({
      success: false,
      message: "Array file upload failed",
      error: error.message,
    });
  }
};

/**
 * Upload multiple fields controller
 */
const uploadMultipleFields = async (req, res) => {
  try {
    if (
      !req.files ||
      typeof req.files !== "object" ||
      Object.keys(req.files).length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "No files uploaded",
      });
    }

    const fieldResults = {};
    const allFiles = [];

    // Process each field
    for (const fieldName of Object.keys(req.files)) {
      const fieldFiles = req.files[fieldName];
      const uploadedFiles = await uploadMultipleToCloudinary(
        fieldFiles,
        `uploads/${fieldName}`
      );

      fieldResults[fieldName] = uploadedFiles;
      allFiles.push(...uploadedFiles);
    }

    res.status(200).json({
      success: true,
      message: `${allFiles.length} files uploaded successfully from multiple fields`,
      upload_type: "multiple_fields",
      data: {
        by_field: fieldResults,
        all_files: allFiles,
      },
      summary: {
        total_files: allFiles.length,
        fields_processed: Object.keys(req.files),
        files_per_field: Object.keys(req.files).reduce((acc, field) => {
          acc[field] = req.files[field].length;
          return acc;
        }, {}),
      },
    });
  } catch (error) {
    console.error("Multiple fields upload error:", error);
    res.status(500).json({
      success: false,
      message: "Multiple fields file upload failed",
      error: error.message,
    });
  }
};

/**
 * Delete file controller
 */
const deleteFile = async (req, res) => {
  try {
    const { public_id } = req.params;

    if (!public_id) {
      return res.status(400).json({
        success: false,
        message: "Public ID is required",
      });
    }

    const result = await deleteFromCloudinary(public_id);

    if (result.result === "ok") {
      res.status(200).json({
        success: true,
        message: "File deleted successfully",
      });
    } else {
      res.status(404).json({
        success: false,
        message: "File not found or already deleted",
      });
    }
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({
      success: false,
      message: "File deletion failed",
      error: error.message,
    });
  }
};

/**
 * Get file details controller
 */
const getFileDetails = async (req, res) => {
  try {
    const { public_id } = req.params;

    if (!public_id) {
      return res.status(400).json({
        success: false,
        message: "Public ID is required",
      });
    }

    const result = await getFileFromCloudinary(public_id);

    res.status(200).json({
      success: true,
      data: {
        public_id: result.public_id,
        url: result.secure_url,
        format: result.format,
        resource_type: result.resource_type,
        bytes: result.bytes,
        created_at: result.created_at,
        width: result.width,
        height: result.height,
      },
    });
  } catch (error) {
    console.error("Get file details error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to get file details",
      error: error.message,
    });
  }
};

module.exports = {
  uploadSingleFile,
  uploadArrayFiles,
  uploadMultipleFields,
  deleteFile,
  getFileDetails,
};
