# 🎨 File Upload System - Frontend

Modern, responsive frontend for the file upload system with Cloudinary integration.

## 🛠️ Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox/Grid
- **Vanilla JavaScript** - No frameworks, pure JS
- **Responsive Design** - Mobile-first approach

## 📦 Installation

1. **Install http-server (optional)**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the frontend**
   ```bash
   # Using npm (with http-server)
   npm start
   
   # Or serve files directly
   # Open index.html in browser or use any static server
   ```

**Frontend runs on:** http://localhost:3000

## 🌟 Features

### 📱 Responsive Interface
- **Desktop**: Full tabbed interface with grid layout
- **Tablet**: Optimized spacing and touch-friendly
- **Mobile**: Stacked layout, larger touch targets

### 🎯 Upload Types
- **Single File**: Upload one file at a time
- **Multiple Files**: Upload multiple files to same field
- **Multiple Fields**: Upload documents, images, videos separately

### 🎨 User Experience
- **Drag & Drop** style file inputs
- **Real-time Progress** bars with animations
- **File Previews** for images
- **Type Icons** for different file types
- **Copy URLs** to clipboard
- **Delete Files** with confirmation

## 📁 Project Structure

```
frontend/
├── public/
│   ├── index.html         # Main HTML file
│   ├── styles.css         # CSS styles
│   └── script.js         # JavaScript functionality
├── package.json          # Frontend dependencies
└── README.md            # This file
```

## 🔗 Backend Connection

The frontend connects to the backend API at:
- **Backend URL**: `http://localhost:5000`
- **API Endpoint**: `http://localhost:5000/api/upload`

Make sure the backend is running before using the frontend.

## 🎨 Design Features

### Color Scheme
- **Primary**: Purple gradient (`#667eea` to `#764ba2`)
- **Success**: Green (`#28a745`)
- **Error**: Red (`#dc3545`)
- **Background**: Light gray (`#f8f9fa`)

### Animations
- **Hover effects** on buttons and cards
- **Progress bars** with pulse animation
- **Smooth transitions** for all interactions
- **Transform effects** on card hover

### Typography
- **Font**: Segoe UI system font stack
- **Headings**: Light weight (300)
- **Body**: Regular weight (400)
- **Buttons**: Semi-bold (600)

## 📋 Usage Guide

### 1. Single File Upload
1. Click "Single File" tab
2. Choose a file (click or drag)
3. Click "Upload Single File"
4. View progress and result

### 2. Multiple Files Upload
1. Click "Multiple Files" tab
2. Select multiple files (Ctrl/Cmd + click)
3. Click "Upload Array of Files"
4. View progress and results

### 3. Multiple Fields Upload
1. Click "Multiple Fields" tab
2. Add files to different categories:
   - **Documents**: PDF, DOC, TXT files
   - **Images**: JPG, PNG, GIF files
   - **Videos**: MP4, AVI, MOV files
3. Click "Upload Multiple Fields"
4. View organized results

### 4. File Management
1. Click "Manage Files" tab
2. **Get Details**: Enter public_id to view file info
3. **Delete File**: Enter public_id to remove file
4. **View Grid**: See recently uploaded files below

## 🔧 Configuration

### Supported File Types
- **Images**: JPEG, JPG, PNG, GIF, BMP, WebP
- **Videos**: MP4, AVI, MOV, WMV  
- **Documents**: PDF, DOC, DOCX, TXT

### File Limits
- **Max size**: 10MB per file
- **Max count**: 10 files per upload

### Browser Support
- **Modern browsers** (Chrome, Firefox, Safari, Edge)
- **ES6+** features used
- **Responsive** design for all screen sizes

## 🎭 File Type Icons

The interface displays appropriate icons for different file types:
- 🖼️ **Images**: Image preview or image icon
- 🎥 **Videos**: Video camera icon
- 📄 **PDFs**: Document icon
- 📝 **Word docs**: Text document icon
- 📁 **Others**: Generic folder icon

## 🔄 Error Handling

### Network Errors
- Connection timeout handling
- Server unavailable messages
- Retry suggestions

### Validation Errors
- File type restrictions
- File size limits
- Required field validation

### User Feedback
- **Success**: Green message with details
- **Error**: Red message with explanation
- **Loading**: Progress bars and animations

## 🚀 Deployment

### Static Hosting
Deploy the `public/` folder to any static hosting service:
- **Netlify**: Drag and drop the `public` folder
- **Vercel**: Connect Git repository
- **GitHub Pages**: Enable pages for the repository
- **Firebase Hosting**: Deploy with Firebase CLI

### Environment Setup
Update the `API_BASE_URL` in `script.js` for production:
```javascript
const API_BASE_URL = 'https://your-backend-domain.com/api/upload';
```
