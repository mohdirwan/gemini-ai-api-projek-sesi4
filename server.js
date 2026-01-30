require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Configure multer for file uploads
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Helper function to convert file to Base64
function fileToBase64(filePath) {
  const fileData = fs.readFileSync(filePath);
  return fileData.toString('base64');
}

// Helper function to get MIME type
function getMimeType(filename) {
  const ext = path.extname(filename).toLowerCase();
  const mimeTypes = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.pdf': 'application/pdf',
    '.txt': 'text/plain',
    '.mp3': 'audio/mp3',
    '.wav': 'audio/wav',
    '.mp4': 'video/mp4',
    '.avi': 'video/x-msvideo'
  };
  return mimeTypes[ext] || 'application/octet-stream';
}

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Gemini AI API',
    version: '1.0.0',
    endpoints: {
      'POST /generate-text': 'Generate text from text prompt',
      'POST /generate-from-image': 'Generate text from image + prompt',
      'POST /generate-from-document': 'Generate text from document + prompt',
      'POST /generate-from-audio': 'Generate text from audio + prompt',
      'GET /health': 'Health check endpoint'
    }
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 1. Generate text from text prompt
app.post('/generate-text', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({
      success: true,
      prompt: prompt,
      response: text
    });
  } catch (error) {
    console.error('Error in /generate-text:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// 2. Generate from image with Base64-encoded file
app.post('/generate-from-image', upload.single('image'), async (req, res) => {
  let filePath = null;
  
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'Image file is required' });
    }

    filePath = req.file.path;
    const base64Image = fileToBase64(filePath);
    const mimeType = getMimeType(req.file.originalname);

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType: mimeType
      }
    };

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();

    res.json({
      success: true,
      prompt: prompt,
      filename: req.file.originalname,
      mimeType: mimeType,
      response: text
    });
  } catch (error) {
    console.error('Error in /generate-from-image:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  } finally {
    // Cleanup: delete uploaded file
    if (filePath && fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
});

// 3. Generate from document with Base64-encoded file
app.post('/generate-from-document', upload.single('document'), async (req, res) => {
  let filePath = null;
  
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'Document file is required' });
    }

    filePath = req.file.path;
    const base64Document = fileToBase64(filePath);
    const mimeType = getMimeType(req.file.originalname);

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const documentPart = {
      inlineData: {
        data: base64Document,
        mimeType: mimeType
      }
    };

    const result = await model.generateContent([prompt, documentPart]);
    const response = await result.response;
    const text = response.text();

    res.json({
      success: true,
      prompt: prompt,
      filename: req.file.originalname,
      mimeType: mimeType,
      response: text
    });
  } catch (error) {
    console.error('Error in /generate-from-document:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  } finally {
    // Cleanup: delete uploaded file
    if (filePath && fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
});

// 4. Generate from audio with Base64-encoded file
app.post('/generate-from-audio', upload.single('audio'), async (req, res) => {
  let filePath = null;
  
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'Audio file is required' });
    }

    filePath = req.file.path;
    const base64Audio = fileToBase64(filePath);
    const mimeType = getMimeType(req.file.originalname);

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const audioPart = {
      inlineData: {
        data: base64Audio,
        mimeType: mimeType
      }
    };

    const result = await model.generateContent([prompt, audioPart]);
    const response = await result.response;
    const text = response.text();

    res.json({
      success: true,
      prompt: prompt,
      filename: req.file.originalname,
      mimeType: mimeType,
      response: text
    });
  } catch (error) {
    console.error('Error in /generate-from-audio:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  } finally {
    // Cleanup: delete uploaded file
    if (filePath && fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    error: 'Something went wrong!' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Gemini AI API Server is running on http://localhost:${PORT}`);
  console.log(`📝 API Documentation available at http://localhost:${PORT}`);
});
