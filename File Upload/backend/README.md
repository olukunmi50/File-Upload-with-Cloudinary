# 🖥️ File Upload System - Backend

Node.js/Express backend API for file upload system with Cloudinary integration.

## 🛠️ Tech Stack

- **Node.js** & **Express.js**
- **Multer** - File handling middleware
- **Cloudinary** - Cloud storage service
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## 📦 Installation

1. **Install dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Set up environment variables**
   Create a `.env` file in the backend directory:
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   PORT=5000
   ```

3. **Get Cloudinary credentials**
   - Sign up at [Cloudinary.com](https://cloudinary.com)
   - Copy credentials from dashboard to `.env`

## 🚀 Usage

```bash
# Development mode (auto-restart)
npm run dev

# Production mode
npm start
```

**Backend runs on:** http://localhost:5000

## 📡 API Endpoints

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| `GET` | `/` | Server status | - |
| `GET` | `/api` | API documentation | - |
| `GET` | `/api/upload` | Upload API info | - |
| `POST` | `/api/upload/single` | Upload single file | `file` |
| `POST` | `/api/upload/array` | Upload multiple files | `files[]` |
| `POST` | `/api/upload/fields` | Upload multiple fields | `documents[]`, `images[]`, `videos[]` |
| `GET` | `/api/upload/:public_id` | Get file details | - |
| `DELETE` | `/api/upload/:public_id` | Delete file | - |

## 📁 Project Structure

```
backend/
├── config/
│   ├── cloudinary.js      # Cloudinary configuration
│   └── multer.js          # File upload middleware
├── Controllers/
│   └── uploadController.js # Upload controllers
├── middleware/
│   └── errorHandler.js    # Error handling
├── routes/
│   └── uploadRoutes.js    # API routes
├── services/
│   └── cloudinaryService.js # Cloudinary operations
├── .env                   # Environment variables
├── package.json          # Dependencies
└── server.js             # Main server file
```

## 🔧 Configuration

### File Limits
- **Max file size**: 10MB per file
- **Max files**: 10 files per upload
- **Supported types**: Images, Videos, Documents

### CORS Settings
- Frontend allowed origins: `http://localhost:3000`
- Credentials enabled for cross-origin requests

## 🛡️ Security Features

- File type validation
- File size limits
- Environment variable protection
- CORS configuration
- Input sanitization

## 🔄 Response Format

### Success Response
```json
{
  "success": true,
  "message": "File uploaded successfully",
  "upload_type": "single",
  "data": {
    "public_id": "uploads/single/1234567890_filename",
    "url": "https://res.cloudinary.com/...",
    "original_filename": "example.jpg",
    "size": 102400,
    "format": "jpg",
    "resource_type": "image"
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "File type not supported",
  "error": "Detailed error message"
}
```
