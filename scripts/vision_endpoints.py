"""
Vision Agent API endpoints
"""
# Add to your existing fastapi_server.py

from vision_agent import VisionAgent
from fastapi import HTTPException

vision_agent = VisionAgent()

@app.post("/vision/detect")
async def detect_educational_content(file_path: str):
    """First pass: Detect educational elements in images"""
    try:
        results = vision_agent.detect_objects(file_path)
        if "error" in results:
            raise HTTPException(status_code=400, detail=results["error"])
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/vision/analyze")
async def analyze_frame(frame_id: str, prompt: str):
    """Second pass: VLM analysis of detected frames"""
    try:
        results = vision_agent.analyze_image_vlm(frame_id, prompt)
        if "error" in results:
            raise HTTPException(status_code=400, detail=results["error"])
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/vision/frames/{session_id}")
async def get_frames(session_id: str):
    """Get list of frames with detected content"""
    try:
        results = vision_agent.get_detected_frames(session_id)
        if "error" in results:
            raise HTTPException(status_code=400, detail=results["error"])
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))