# Educational Content Analysis System

An intelligent system for analyzing educational content through video transcription, presentation generation, object detection, and visual content analysis.

## � Repository Access

1. **Clone the Repository**
   ```powershell
   # Clone the repository
   git clone https://github.com/Jhaur/Intel_Assessment.git
   cd Intel_Assessment
   ```

2. **Download Required Models**
   - Follow the model download instructions at the top of this README
   - Place model files in their respective directories

## �🚀 Quick Start

### Prerequisites

1. **Install Ollama for Visual Language Model**
   ```powershell
   # Download Ollama from https://ollama.ai/download
   # After installation, pull the required model:
   ollama pull qwen2.5vl:3b
   ```

2. **Python Virtual Environment**
   ```powershell
   # Activate the virtual environment
   .\venv\Scripts\activate
   ```

3. **Node.js and npm** (for frontend)

### 🔧 Running the Application

1. **Start Backend Server**
   ```powershell
   # Navigate to scripts directory
   cd scripts
   
   # Start FastAPI server
   uvicorn fastapi_server:app --host 0.0.0.0 --port 8000 --reload
   ```

2. **Start Frontend Interface**
   ```powershell
   # In a new terminal, navigate to frontend
   cd frontend
   
   # Install dependencies (first time only)
   npm install
   
   # Start development server
   npm run dev
   ```

3. **Access the Interface**
   - Open the localhost URL shown after running `npm run dev`
   - Create a new chat session using the left panel
   - Start interacting with the system

## 📁 Project Structure

```
Educational_Content_Analysis/
├── dataset(yolo)/           # YOLO training data
│   └── [Annotated datasets for Graph, Table, Chart, Equation, Diagram]
├── frontend/               # Tauri-based UI components
│   ├── src/               # Frontend source code
│   └── package.json       # Frontend dependencies
├── models/                # Local inference models
│   ├── yolov8m/          # YOLO object detection
│   └── Qwen2.5-1.5B-ov/  # Language model
├── sample_data/          # Test data and examples
│   └── user_query.txt    # Sample queries
├── scripts/             # Backend processing
│   └── fastapi_server.py # Main API endpoint
└── venv/               # Python virtual environment
```

## 🎯 Features & Sample Queries

### 1. Video Transcription
```
"Transcribe this lecture video"
"Show me the full transcript"
"Can you create a transcript of the video?"
```

### 2. Presentation Generation
```
"Create a presentation from this lecture"
"Generate PowerPoint slides from the video"
"Convert this video into a presentation"
```

### 3. Object Detection
> Note: Runs automatically on image/video upload
```
"What objects are shown in this video?"
"Detect educational content in this image"
"Show me all objects detected in the video"
```

### 4. Visual Content Analysis
> Requires Ollama with qwen2.5vl:3b model
```
"Describe what's in this image"
"Explain the graphs shown in the video"
"What does this diagram represent?"
```

### 5. Chat History
```
"What did we discuss earlier?"
"Summarize our previous conversation"
"Show the history of our discussion"
```

## 📋 Supported Formats

- **Videos**: .mp4
- **Images**: .jpg, .jpeg, .png

## ⚠️ Important Notes

1. **Object Detection**
   - Automatically processes uploaded images/videos
   - Detects educational elements (graphs, tables, charts, equations, diagrams)

2. **Visual Analysis**
   - Requires Ollama to be running
   - Needs qwen2.5vl:3b model installed
   - Provides detailed descriptions of detected objects

3. **Presentation Generation**
   - Requires video transcription first
   - Automatically structures content into slides

4. **Chat Context**
   - Maintains conversation history
   - Allows natural follow-up questions

## 🔍 Troubleshooting

If you encounter issues:

1. **Service Check**
   - Verify FastAPI server is running
   - Confirm Ollama service is active
   - Check frontend development server status

2. **Environment Issues**
   - Ensure virtual environment is activated
   - Verify all dependencies are installed
   - Check file permissions in cache directories

3. **Model Problems**
   - Confirm Ollama model is properly pulled
   - Verify YOLO model paths are correct
   - Check model file permissions

4. **Common Fixes**
   - Restart services
   - Clear cache directories
   - Check server logs for specific errors

## 📚 Additional Resources

- Refer to `sample_data/user_query.txt` for more query examples
- Check `scripts/` directory for backend implementation details
- Review `frontend/` for UI customization options