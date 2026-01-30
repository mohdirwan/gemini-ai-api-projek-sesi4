# Gemini AI API Project

RESTful API using Express.JS integrated with **Gemini 1.5 Flash** for multimodal AI interactions.

## 🌟 Features

- ✅ **Text Generation** - Generate intelligent responses from text prompts
- ✅ **Image Analysis** - Analyze and describe images with AI
- ✅ **Document Processing** - Extract and analyze content from documents (PDF, TXT)
- ✅ **Audio Transcription** - Transcribe and analyze audio files
- ✅ **Secure API Key Handling** - Environment variables with `.env`
- ✅ **File Upload Management** - Auto-managed `uploads/` directory with cleanup
- ✅ **Base64 Encoding** - Automatic file conversion to Gemini-compatible format
- ✅ **MIME Type Detection** - Smart content-type handling

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Gemini API Key (from Google AI Studio)

## 🚀 Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Configure environment variables:**
   - The `.env` file is already configured with your API key
   - You can modify the PORT if needed

3. **Start the server:**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:3000`

## 📚 API Endpoints

### 1. **GET /** 
Root endpoint with API documentation

**Response:**
```json
{
  "message": "Welcome to Gemini AI API",
  "version": "1.0.0",
  "endpoints": { ... }
}
```

---

### 2. **POST /generate-text**
Generate text from a text prompt

**Request Body:**
```json
{
  "prompt": "Explain quantum computing in simple terms"
}
```

**Response:**
```json
{
  "success": true,
  "prompt": "Explain quantum computing in simple terms",
  "response": "Quantum computing is..."
}
```

---

### 3. **POST /generate-from-image**
Analyze image and generate description

**Request (multipart/form-data):**
- `image` (file): Image file (JPG, PNG, GIF, WEBP)
- `prompt` (text): What you want to know about the image

**Example using cURL:**
```bash
curl -X POST http://localhost:3000/generate-from-image \
  -F "image=@path/to/image.jpg" \
  -F "prompt=Describe this image in detail"
```

**Response:**
```json
{
  "success": true,
  "prompt": "Describe this image in detail",
  "filename": "image.jpg",
  "mimeType": "image/jpeg",
  "response": "This image shows..."
}
```

---

### 4. **POST /generate-from-document**
Extract and analyze content from documents

**Request (multipart/form-data):**
- `document` (file): Document file (PDF, TXT)
- `prompt` (text): What you want to extract/analyze

**Example using cURL:**
```bash
curl -X POST http://localhost:3000/generate-from-document \
  -F "document=@path/to/document.pdf" \
  -F "prompt=Summarize this document"
```

**Response:**
```json
{
  "success": true,
  "prompt": "Summarize this document",
  "filename": "document.pdf",
  "mimeType": "application/pdf",
  "response": "The document discusses..."
}
```

---

### 5. **POST /generate-from-audio**
Transcribe and analyze audio files

**Request (multipart/form-data):**
- `audio` (file): Audio file (MP3, WAV)
- `prompt` (text): What you want to do with the audio

**Example using cURL:**
```bash
curl -X POST http://localhost:3000/generate-from-audio \
  -F "audio=@path/to/audio.mp3" \
  -F "prompt=Transcribe this audio"
```

**Response:**
```json
{
  "success": true,
  "prompt": "Transcribe this audio",
  "filename": "audio.mp3",
  "mimeType": "audio/mp3",
  "response": "The audio says..."
}
```

---

### 6. **GET /health**
Health check endpoint

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2026-01-30T13:58:17.000Z"
}
```

## 🔒 Security Features

- ✅ API key stored securely in `.env` file
- ✅ Automatic file cleanup using `fs.unlinkSync()` after processing
- ✅ File size limits (10MB max)
- ✅ CORS enabled for cross-origin requests
- ✅ Input validation on all endpoints

## 📁 Project Structure

```
gemini-ai-api-projek-sesi4/
├── server.js          # Main Express server
├── package.json       # Dependencies
├── .env              # Environment variables (API key)
├── .gitignore        # Git ignore rules
├── README.md         # This file
└── uploads/          # Temporary file storage (auto-created)
```

## 🧪 Testing the API

You can test the API using:
- **Postman** - Import requests as multipart/form-data
- **cURL** - Use the examples above
- **Thunder Client** (VS Code extension)
- **REST Client** (VS Code extension)

## 📝 Supported File Types

### Images
- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- WebP (.webp)

### Documents
- PDF (.pdf)
- Text (.txt)

### Audio
- MP3 (.mp3)
- WAV (.wav)

## ⚠️ Important Notes

1. **File Cleanup**: All uploaded files are automatically deleted after processing using `fs.unlinkSync()`
2. **API Rate Limits**: Be aware of Google's Gemini API rate limits
3. **File Size**: Maximum upload size is 10MB per file
4. **API Key**: Never commit your `.env` file to version control

## 🎯 Key Takeaways

- ✅ Learned how to set up a Node.js + Express.JS project integrated with **Gemini 1.5 Flash**
- ✅ Implemented secure handling of **API keys** using `.env`
- ✅ Built API endpoints for:
  - `/generate-text` for text-based prompts
  - `/generate-from-image` for text prompts with Base64-encoded image file
  - `/generate-from-document` for text prompts with Base64-encoded document file
  - `/generate-from-audio` for text prompts with Base64-encoded audio file
- ✅ Used **multer** for handling file uploads with auto-managed `uploads/` directory
- ✅ Converted files into Gemini-compatible formats (e.g., **inlineData**, MIME types)
- ✅ Ensured safe server file cleanup with `fs.unlinkSync()` after processing
- ✅ Understood how to combine **prompts + files** as multimodal input for Gemini's `generateContent()`

By the end of this project, you are now equipped to build and extend multimodal AI-powered APIs that can analyze, describe, or transcribe real-world content using Google's Gemini API.

## 📞 Support

For issues or questions, please refer to:
- [Google AI Studio](https://makersuite.google.com/)
- [Gemini API Documentation](https://ai.google.dev/docs)

---

**Built with ❤️ using Gemini 1.5 Flash**
