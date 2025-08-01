# 📁 File Upload System with Cloudinary

A complete file upload system with a Node.js/Express backend and a responsive HTML/CSS/JavaScript frontend. Upload files to Cloudinary with support for single files, multiple files, and multiple field uploads.

## 🌟 Features

- **Multiple Upload Types**: Single file, array of files, and multiple fields
- **Cloudinary Integration**: Secure cloud storage with automatic optimization
- **Responsive Frontend**: Modern, mobile-friendly interface
- **File Management**: View, delete, and manage uploaded files
- **Real-time Progress**: Upload progress indicators
- **File Type Validation**: Support for images, videos, documents
- **Error Handling**: Comprehensive error messages and validation

## 🛠️ Tech Stack

### Backend
- Node.js & Express.js
- Multer (file handling)
- Cloudinary (cloud storage)
- CORS enabled
- Environment variables with dotenv

### Frontend
- Vanilla HTML5, CSS3, JavaScript
- Responsive CSS Grid & Flexbox
- Modern UI with animations
- Progressive enhancement

# 📁 File Upload System with Cloudinary

A complete full-stack file upload system with separate frontend and backend. Upload files to Cloudinary with support for single files, multiple files, and multiple field uploads.

## 🏗️ Project Structure

```
File Upload/
├── backend/                 # Node.js/Express API
│   ├── config/             # Configuration files
│   ├── Controllers/        # Route controllers  
│   ├── middleware/         # Custom middleware
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   ├── .env              # Environment variables
│   ├── server.js         # Main server file
│   └── package.json      # Backend dependencies
├── frontend/              # HTML/CSS/JavaScript
│   ├── public/           # Static files
│   │   ├── index.html    # Main HTML
│   │   ├── styles.css    # CSS styles
│   │   └── script.js     # JavaScript
│   ├── package.json      # Frontend dependencies
│   └── README.md         # Frontend docs
├── .gitignore            # Git ignore rules
└── README.md            # This file
```

## 🌟 Features

- **🔗 Separate Frontend & Backend** - Independent development and deployment
- **📱 Responsive Design** - Works on desktop, tablet, and mobile
- **☁️ Cloudinary Integration** - Secure cloud storage with optimization
- **🎯 Multiple Upload Types** - Single file, array of files, multiple fields
- **📊 Real-time Progress** - Upload progress with animations
- **🗂️ File Management** - View, delete, and manage uploaded files
- **🛡️ Security** - File validation, size limits, CORS protection

## 🚀 Quick Start

### 1. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in backend folder:
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
```

Start backend:
```bash
npm run dev
```
**Backend runs on:** http://localhost:5000

### 2. Frontend Setup
```bash
cd frontend
npm install
```

Start frontend:
```bash
npm start
```
**Frontend runs on:** http://localhost:3000

### 3. Access the Application
- **Frontend Interface**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Docs**: http://localhost:5000/api

## 🔗 Architecture

### Backend (Port 5000)
- **Express.js** REST API
- **Multer** for file handling
- **Cloudinary** for storage
- **CORS** enabled for frontend

### Frontend (Port 3000)
- **Static HTML/CSS/JS** files
- **Fetch API** for backend communication
- **Responsive design** with modern CSS
- **Real-time updates** and feedback

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/upload/single` | Upload single file |
| `POST` | `/api/upload/array` | Upload multiple files |
| `POST` | `/api/upload/fields` | Upload multiple fields |
| `GET` | `/api/upload/:public_id` | Get file details |
| `DELETE` | `/api/upload/:public_id` | Delete file |

## 🎨 Frontend Features

### Upload Interface
- **Single File Tab** - Upload one file
- **Multiple Files Tab** - Upload array of files  
- **Multiple Fields Tab** - Upload documents, images, videos
- **Manage Files Tab** - View details, delete files

### User Experience
- Drag & drop style file inputs
- Real-time progress bars
- File previews for images
- Copy URLs to clipboard
- Responsive grid layout

## 🛠️ Development

### Backend Development
```bash
cd backend
npm run dev  # Auto-restart with nodemon
```

### Frontend Development
```bash
cd frontend
npm run dev  # Serve with auto-reload
```

### Both Together
Open two terminals and run both commands above.

## 🚀 Deployment

### Backend Deployment
Deploy backend to services like:
- **Heroku**: `git push heroku main`
- **Railway**: Connect Git repository
- **DigitalOcean**: Use App Platform
- **AWS**: EC2 or Elastic Beanstalk

### Frontend Deployment
Deploy frontend to static hosting:
- **Netlify**: Drag `frontend/public` folder
- **Vercel**: Connect Git repository
- **GitHub Pages**: Enable for repository
- **Firebase**: Use Firebase Hosting

### Environment Variables
For production, update:
- **Backend**: Set Cloudinary credentials in hosting service
- **Frontend**: Update `API_BASE_URL` in `script.js` to production backend URL

## 🔧 Configuration

### File Limits
- **Max file size**: 10MB per file
- **Max files**: 10 files per upload
- **Array upload**: 10 files max
- **Multiple fields**: 5 docs, 5 images, 3 videos

### Supported File Types
- **Images**: JPEG, JPG, PNG, GIF, BMP, WebP
- **Videos**: MP4, AVI, MOV, WMV
- **Documents**: PDF, DOC, DOCX, TXT

## 🛡️ Security Features

- **File type validation** on both frontend and backend
- **File size limits** enforced
- **CORS protection** with specific origins
- **Environment variables** for sensitive data
- **Input sanitization** and validation

## 📱 Browser Support

- ✅ **Chrome** (latest)
- ✅ **Firefox** (latest)  
- ✅ **Safari** (latest)
- ✅ **Edge** (latest)
- ✅ **Mobile browsers**

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Troubleshooting

### Common Issues

**CORS Errors:**
- Ensure backend CORS allows frontend origin
- Check frontend API_BASE_URL points to backend

**Upload Failures:**
- Verify Cloudinary credentials in `.env`
- Check file size and type restrictions
- Ensure backend is running

**Frontend Not Loading:**
- Check if frontend server is running on port 3000
- Verify all files are in `frontend/public` folder

**Connection Refused:**
- Ensure backend is running on port 5000
- Check firewall settings
- Verify network connectivity

## 🎨 Frontend Usage

### Single File Upload
1. Click "Single File" tab
2. Choose a file
3. Click "Upload Single File"
4. View progress and result

### Multiple Files Upload
1. Click "Multiple Files" tab
2. Select multiple files (hold Ctrl/Cmd)
3. Click "Upload Array of Files"
4. View progress and results

### Multiple Fields Upload
1. Click "Multiple Fields" tab
2. Select files for different categories:
   - Documents (PDF, DOC, TXT)
   - Images (JPG, PNG, GIF, etc.)
   - Videos (MP4, AVI, MOV, etc.)
3. Click "Upload Multiple Fields"
4. View organized results by field type

### File Management
1. Click "Manage Files" tab
2. **Get Details**: Enter public_id to view file information
3. **Delete File**: Enter public_id to delete a file
4. View recently uploaded files in the grid below

## 🔧 Configuration

### File Limits
- **Max file size**: 10MB per file
- **Max files per upload**: 10 files (array upload)
- **Multiple fields limits**:
  - Documents: 5 files
  - Images: 5 files
  - Videos: 3 files

### Supported File Types
- **Images**: JPEG, JPG, PNG, GIF, BMP, WebP
- **Videos**: MP4, AVI, MOV, WMV
- **Documents**: PDF, DOC, DOCX, TXT

## 🛡️ Security Features

- File type validation
- File size limits
- CORS protection
- Environment variable protection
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
    "resource_type": "image",
    "field_name": "file",
    "upload_timestamp": "2025-01-01T00:00:00.000Z"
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

## 📱 Responsive Design

The frontend is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you have any questions or run into issues:

1. Check the console for error messages
2. Verify your Cloudinary credentials in `.env`
3. Ensure the server is running on the correct port
4. Check network connectivity

## 🎉 Acknowledgments

- [Cloudinary](https://cloudinary.com) for cloud storage
- [Multer](https://www.npmjs.com/package/multer) for file handling
- [Express.js](https://expressjs.com) for the web framework
