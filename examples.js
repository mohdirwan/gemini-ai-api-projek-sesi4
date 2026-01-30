// Example 1: Text Generation
const textExample = async () => {
    const response = await fetch('http://localhost:3000/generate-text', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            prompt: 'Jelaskan tentang kecerdasan buatan dalam bahasa sederhana'
        })
    });

    const data = await response.json();
    console.log('Response:', data.response);
};

// Example 2: Image Analysis
const imageExample = async () => {
    const formData = new FormData();
    const fileInput = document.querySelector('input[type="file"]');
    formData.append('image', fileInput.files[0]);
    formData.append('prompt', 'Describe this image in detail');

    const response = await fetch('http://localhost:3000/generate-from-image', {
        method: 'POST',
        body: formData
    });

    const data = await response.json();
    console.log('Response:', data.response);
};

// Example 3: Using cURL (copy-paste to terminal)

// Text generation
/*
curl -X POST http://localhost:3000/generate-text ^
  -H "Content-Type: application/json" ^
  -d "{\"prompt\": \"Apa itu Gemini AI?\"}"
*/

// Image analysis
/*
curl -X POST http://localhost:3000/generate-from-image ^
  -F "image=@path/to/your/image.jpg" ^
  -F "prompt=Describe this image"
*/

// Document processing
/*
curl -X POST http://localhost:3000/generate-from-document ^
  -F "document=@path/to/your/document.pdf" ^
  -F "prompt=Summarize this document"
*/

// Audio transcription
/*
curl -X POST http://localhost:3000/generate-from-audio ^
  -F "audio=@path/to/your/audio.mp3" ^
  -F "prompt=Transcribe this audio"
*/
