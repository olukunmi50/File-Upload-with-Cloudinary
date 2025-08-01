// API Base URL - Backend server URL
const API_BASE_URL = 'http://localhost:5000/api/upload';

// Store uploaded files for display
let uploadedFiles = [];

// Tab functionality
function openTab(evt, tabName) {
    const tabcontents = document.getElementsByClassName('tab-content');
    for (let i = 0; i < tabcontents.length; i++) {
        tabcontents[i].classList.remove('active');
    }
    
    const tablinks = document.getElementsByClassName('tab-button');
    for (let i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove('active');
    }
    
    document.getElementById(tabName).classList.add('active');
    evt.currentTarget.classList.add('active');
}

// File input change handlers
document.addEventListener('DOMContentLoaded', function() {
    // Update file input labels when files are selected
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const label = this.parentNode.querySelector('.file-input-label');
            const textSpan = label.querySelector('.file-input-text');
            
            if (this.files.length > 0) {
                label.classList.add('has-files');
                if (this.files.length === 1) {
                    textSpan.textContent = this.files[0].name;
                } else {
                    textSpan.textContent = `${this.files.length} files selected`;
                }
            } else {
                label.classList.remove('has-files');
                textSpan.textContent = 'Choose File' + (this.multiple ? 's' : '');
            }
        });
    });

    // Form submit handlers
    setupFormHandlers();
});

function setupFormHandlers() {
    // Single file upload
    document.getElementById('single-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        const fileInput = document.getElementById('single-file');
        const file = fileInput.files[0];
        
        if (!file) {
            showResult('single-result', 'Please select a file', 'error');
            return;
        }
        
        const formData = new FormData();
        formData.append('file', file);
        
        await uploadFiles(`${API_BASE_URL}/single`, formData, 'single');
    });

    // Array files upload
    document.getElementById('array-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        const fileInput = document.getElementById('array-files');
        const files = fileInput.files;
        
        if (files.length === 0) {
            showResult('array-result', 'Please select at least one file', 'error');
            return;
        }
        
        const formData = new FormData();
        for (let i = 0; i < files.length; i++) {
            formData.append('files', files[i]);
        }
        
        await uploadFiles(`${API_BASE_URL}/array`, formData, 'array');
    });

    // Multiple fields upload
    document.getElementById('fields-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        const formData = new FormData();
        let hasFiles = false;
        
        const fieldNames = ['documents', 'images', 'videos'];
        fieldNames.forEach(fieldName => {
            const fileInput = document.getElementById(fieldName);
            const files = fileInput.files;
            
            for (let i = 0; i < files.length; i++) {
                formData.append(fieldName, files[i]);
                hasFiles = true;
            }
        });
        
        if (!hasFiles) {
            showResult('fields-result', 'Please select at least one file', 'error');
            return;
        }
        
        await uploadFiles(`${API_BASE_URL}/fields`, formData, 'fields');
    });
}

async function uploadFiles(url, formData, type) {
    const progressBar = document.getElementById(`${type}-progress`);
    const resultDiv = document.getElementById(`${type}-result`);
    
    // Show progress bar
    progressBar.style.display = 'block';
    const progressFill = progressBar.querySelector('.progress-fill');
    progressFill.style.width = '0%';
    
    // Hide previous results
    resultDiv.style.display = 'none';
    
    try {
        // Simulate progress
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += Math.random() * 30;
            if (progress > 90) progress = 90;
            progressFill.style.width = progress + '%';
        }, 200);

        const response = await fetch(url, {
            method: 'POST',
            body: formData
        });

        clearInterval(progressInterval);
        progressFill.style.width = '100%';

        const result = await response.json();

        setTimeout(() => {
            progressBar.style.display = 'none';
            
            if (response.ok && result.success) {
                showResult(`${type}-result`, formatSuccessMessage(result), 'success');
                addToUploadedFiles(result.data);
                resetForm(type);
            } else {
                showResult(`${type}-result`, result.message || 'Upload failed', 'error');
            }
        }, 500);

    } catch (error) {
        progressBar.style.display = 'none';
        showResult(`${type}-result`, 'Network error: ' + error.message, 'error');
    }
}

function formatSuccessMessage(result) {
    let message = `<strong>${result.message}</strong><br><br>`;
    
    if (result.upload_type === 'single') {
        const file = result.data;
        message += `
            <div class="upload-details">
                <p><strong>File:</strong> ${file.original_filename}</p>
                <p><strong>Size:</strong> ${formatFileSize(file.size)}</p>
                <p><strong>Type:</strong> ${file.resource_type}</p>
                <p><strong>URL:</strong> <a href="${file.url}" target="_blank">View File</a></p>
            </div>
        `;
    } else if (result.upload_type === 'multiple_fields') {
        message += `<p><strong>Total Files:</strong> ${result.summary.total_files}</p>`;
        message += `<p><strong>Fields:</strong> ${result.summary.fields_processed.join(', ')}</p>`;
    } else {
        message += `<p><strong>Files Uploaded:</strong> ${result.data.length}</p>`;
    }
    
    return message;
}

function addToUploadedFiles(data) {
    if (Array.isArray(data)) {
        uploadedFiles.unshift(...data);
    } else if (data.all_files) {
        uploadedFiles.unshift(...data.all_files);
    } else {
        uploadedFiles.unshift(data);
    }
    
    // Keep only last 20 files
    uploadedFiles = uploadedFiles.slice(0, 20);
    updateFilesGrid();
}

function updateFilesGrid() {
    const grid = document.getElementById('files-grid');
    grid.innerHTML = '';
    
    uploadedFiles.forEach(file => {
        const fileCard = createFileCard(file);
        grid.appendChild(fileCard);
    });
}

function createFileCard(file) {
    const card = document.createElement('div');
    card.className = 'file-card';
    
    const isImage = file.resource_type === 'image';
    const isVideo = file.resource_type === 'video';
    
    card.innerHTML = `
        <div class="file-preview">
            ${isImage ? 
                `<img src="${file.url}" alt="${file.original_filename}">` :
                `<div class="file-icon">${getFileIcon(file.resource_type, file.format)}</div>`
            }
        </div>
        <div class="file-info">
            <div class="file-name">${file.original_filename}</div>
            <div class="file-size">${formatFileSize(file.size)}</div>
            <div class="file-actions">
                <button class="view-btn" onclick="window.open('${file.url}', '_blank')">View</button>
                <button class="copy-btn" onclick="copyToClipboard('${file.url}')">Copy URL</button>
                <button class="delete-file-btn" onclick="deleteFileFromGrid('${file.public_id}')">Delete</button>
            </div>
        </div>
    `;
    
    return card;
}

function getFileIcon(resourceType, format) {
    if (resourceType === 'video') return '🎥';
    if (resourceType === 'image') return '🖼️';
    if (['pdf'].includes(format)) return '📄';
    if (['doc', 'docx'].includes(format)) return '📝';
    if (['txt'].includes(format)) return '📄';
    return '📁';
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('URL copied to clipboard!');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('URL copied to clipboard!');
    });
}

async function deleteFileFromGrid(publicId) {
    if (confirm('Are you sure you want to delete this file?')) {
        try {
            const response = await fetch(`${API_BASE_URL}/${publicId}`, {
                method: 'DELETE'
            });
            
            const result = await response.json();
            
            if (response.ok && result.success) {
                uploadedFiles = uploadedFiles.filter(file => file.public_id !== publicId);
                updateFilesGrid();
                showResult('manage-result', 'File deleted successfully', 'success');
            } else {
                showResult('manage-result', result.message || 'Delete failed', 'error');
            }
        } catch (error) {
            showResult('manage-result', 'Network error: ' + error.message, 'error');
        }
    }
}

function resetForm(type) {
    const form = document.getElementById(`${type}-form`);
    form.reset();
    
    // Reset file input labels
    const labels = form.querySelectorAll('.file-input-label');
    labels.forEach(label => {
        label.classList.remove('has-files');
        const textSpan = label.querySelector('.file-input-text');
        const input = label.parentNode.querySelector('input[type="file"]');
        textSpan.textContent = input.multiple ? 'Choose Files' : 'Choose File';
    });
}

function showResult(elementId, message, type) {
    const resultDiv = document.getElementById(elementId);
    resultDiv.className = `result ${type}`;
    resultDiv.innerHTML = message;
    resultDiv.style.display = 'block';
    
    // Auto hide after 5 seconds for success messages
    if (type === 'success') {
        setTimeout(() => {
            resultDiv.style.display = 'none';
        }, 5000);
    }
}

// Manage files functions
async function getFileDetails() {
    const publicId = document.getElementById('get-public-id').value.trim();
    
    if (!publicId) {
        showResult('manage-result', 'Please enter a public ID', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/${publicId}`);
        const result = await response.json();
        
        if (response.ok && result.success) {
            const file = result.data;
            const message = `
                <strong>File Details:</strong><br><br>
                <div class="upload-details">
                    <p><strong>Public ID:</strong> ${file.public_id}</p>
                    <p><strong>Format:</strong> ${file.format}</p>
                    <p><strong>Resource Type:</strong> ${file.resource_type}</p>
                    <p><strong>Size:</strong> ${formatFileSize(file.bytes)}</p>
                    <p><strong>Created:</strong> ${new Date(file.created_at).toLocaleString()}</p>
                    ${file.width && file.height ? `<p><strong>Dimensions:</strong> ${file.width} x ${file.height}</p>` : ''}
                    <p><strong>URL:</strong> <a href="${file.url}" target="_blank">View File</a></p>
                </div>
            `;
            showResult('manage-result', message, 'success');
        } else {
            showResult('manage-result', result.message || 'File not found', 'error');
        }
    } catch (error) {
        showResult('manage-result', 'Network error: ' + error.message, 'error');
    }
}

async function deleteFile() {
    const publicId = document.getElementById('delete-public-id').value.trim();
    
    if (!publicId) {
        showResult('manage-result', 'Please enter a public ID', 'error');
        return;
    }
    
    if (!confirm('Are you sure you want to delete this file? This action cannot be undone.')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/${publicId}`, {
            method: 'DELETE'
        });
        const result = await response.json();
        
        if (response.ok && result.success) {
            showResult('manage-result', 'File deleted successfully', 'success');
            document.getElementById('delete-public-id').value = '';
            
            // Remove from uploaded files if present
            uploadedFiles = uploadedFiles.filter(file => file.public_id !== publicId);
            updateFilesGrid();
        } else {
            showResult('manage-result', result.message || 'Delete failed', 'error');
        }
    } catch (error) {
        showResult('manage-result', 'Network error: ' + error.message, 'error');
    }
}
