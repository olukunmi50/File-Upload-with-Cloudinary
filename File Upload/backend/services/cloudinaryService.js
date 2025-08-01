const cloudinary = require("../config/cloudinary");

/**
 * Upload a single file to Cloudinary
 * @param {Object} file - Multer file object
 * @param {string} folder - Cloudinary folder path
 * @returns {Object} Upload response from Cloudinary
 */
const uploadToCloudinary = async (file, folder = "uploads") => {
  const fileStr = `data:${file.mimetype};base64,${file.buffer.toString(
    "base64"
  )}`;

  const uploadResponse = await cloudinary.uploader.upload(fileStr, {
    resource_type: "auto",
    folder: folder,
    public_id: `${Date.now()}_${file.originalname.split(".")[0]}`,
    use_filename: true,
    unique_filename: false,
  });

  return {
    public_id: uploadResponse.public_id,
    url: uploadResponse.secure_url,
    original_filename: file.originalname,
    size: file.size,
    format: uploadResponse.format,
    resource_type: uploadResponse.resource_type,
    field_name: file.fieldname,
    upload_timestamp: uploadResponse.created_at,
    dimensions:
      uploadResponse.width && uploadResponse.height
        ? {
            width: uploadResponse.width,
            height: uploadResponse.height,
          }
        : null,
  };
};

/**
 * Upload multiple files to Cloudinary
 * @param {Array} files - Array of multer file objects
 * @param {string} folder - Cloudinary folder path
 * @returns {Array} Array of upload responses
 */
const uploadMultipleToCloudinary = async (files, folder = "uploads") => {
  const uploadPromises = files.map((file) => uploadToCloudinary(file, folder));
  return await Promise.all(uploadPromises);
};

/**
 * Delete file from Cloudinary
 * @param {string} publicId - Cloudinary public ID
 * @returns {Object} Delete response from Cloudinary
 */
const deleteFromCloudinary = async (publicId) => {
  return await cloudinary.uploader.destroy(publicId);
};

/**
 * Get file details from Cloudinary
 * @param {string} publicId - Cloudinary public ID
 * @returns {Object} File details from Cloudinary
 */
const getFileFromCloudinary = async (publicId) => {
  return await cloudinary.api.resource(publicId);
};

module.exports = {
  uploadToCloudinary,
  uploadMultipleToCloudinary,
  deleteFromCloudinary,
  getFileFromCloudinary,
};
