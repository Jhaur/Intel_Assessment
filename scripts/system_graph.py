"""
Enhanced system graph with clear task separation and simplified routing
"""
from langgraph.graph import StateGraph, START, END
from typing import Dict, Any
from memory_manager import MemoryManager
from whisper_agent import WhisperTranscriber
from vision_agent import VisionAgent
from path_manager import PathManager
import os
import json

# === Define the system state ===
class SystemState(Dict[str, Any]):
    pass

# === Paths ===
BASE_DIR = os.path.dirname(__file__)
VIDEO_DIR = os.path.join(BASE_DIR, "../data/videos")
CACHE_DIR = os.path.join(BASE_DIR, "outputs_cache")
# === Initialize Core Components ===
paths = PathManager()  # Centralized path management
memory = MemoryManager(
    t5_model_path=os.path.join(paths.base_dir, "models/LLMagent"),
    qwen_model_path=os.path.join(paths.base_dir, "models/Qwen2.5-1.5B-ov")
)
transcriber = WhisperTranscriber(model_size="small")
vision = VisionAgent()

# === Task Type Definitions ===
TASK_TYPES = {
    "CHAT": "chat",              # Normal conversation
    "HISTORY": "history",        # Chat history retrieval
    "TRANSCRIBE": "transcribe",  # Video transcription
    "SLIDES": "slides",          # Presentation generation
    "DETECT": "detect",          # Object detection
    "ANALYZE": "analyze"         # Visual content analysis
}

# === Router Agent ===
def router_agent(state: Dict) -> Dict:
    """
    Input: User query and context
    Output: Next agent to handle the request
    """
    query = state.get("input", "").lower()
    has_transcript = paths.get_latest_file("transcripts") is not None
    has_video = paths.get_latest_file("videos") is not None

    # Task identification patterns
    patterns = {
        TASK_TYPES["TRANSCRIBE"]: {
            "keywords": ["transcribe", ".mp4", ".wav", "full transcript", "full transcripts", "show transcript", "show transcripts"],
            "requires": [],
            "next_step": "transcription_agent"
        },
        TASK_TYPES["SLIDES"]: {
            "keywords": ["presentation", "slides", "powerpoint", "summarize video"],
            "requires": ["transcript"],
            "next_step": "summarizer_agent"
        },
        TASK_TYPES["DETECT"]: {
            "keywords": ["objects", "shown in"],
            "requires": ["video"],
            "next_step": "yolo_agent"
        },
        TASK_TYPES["ANALYZE"]: {
            "keywords": ["describe", "explain", "chart", "table", "equation", "graphs", "content"],
            "requires": ["detected_frames"],
            "next_step": "vlm_agent"
        },
        TASK_TYPES["HISTORY"]: {
            "keywords": ["history", "discussion", "previous", "more details", "Did you mean", "summarize our chat", "summarize our discussion"],
            "requires": [],
            "next_step": "chat_agent"
        }
    }

    # Identify task type
    for task_type, config in patterns.items():
        if any(kw in query for kw in config["keywords"]):
            # Check requirements
            if "transcript" in config["requires"] and not has_transcript:
                return {
                    "error": "No transcript available. Please transcribe a video first.",
                    "next_step": "chat_agent"
                }
            if "video" in config["requires"] and not has_video:
                return {
                    "error": "No video available. Please upload a video first.",
                    "next_step": "chat_agent"
                }
            
            state["task_type"] = task_type
            print(f"🎯 Task identified: {task_type}")
            return {"next_step": config["next_step"]}

    # Default to chat
    state["task_type"] = TASK_TYPES["CHAT"]
    return {"next_step": "chat_agent"}


# === Chat Agent ===
def chat_agent(state: Dict) -> Dict:
    """
    - Normal chat: Uses last 3 messages for context
    - History query: Summarizes last 10 messages
    """
    query = state.get("input", "")
    task_type = state.get("task_type", TASK_TYPES["CHAT"])
    
    try:
        if task_type == TASK_TYPES["HISTORY"]:
            # Get extensive history
            history = memory.get_recent_history(10)
            response = memory.summarize_history(history)
            
        else:
            # Normal chat with recent context
            context = memory.get_recent_history(3)
            response = memory.process_chat(query, context)
            
        
        memory.summarize_and_store(query, response)
        return {"response": response}
    except Exception as e:
        return {"error": f"Chat processing failed: {str(e)}"}


# === Summarizer Agent ===
def summarizer_agent(state: Dict) -> Dict:
    """
    - Reads latest transcript
    - Creates structured presentation
    - Saves output as PPTX
    """
    try:
        from slides_generator import parse_slides, create_presentation
        
        transcript_path = paths.get_latest_file("transcripts")
        if not transcript_path:
            return {"error": "No transcript found"}

        with open(transcript_path, 'r', encoding='utf-8') as f:
            transcript = f.read()

        # Generate slide content
        slides_text = memory.summarize_slides(transcript)
        
        # Save slides content as txt for reference
        txt_path = paths.get_path("slides", "presentation.txt")
        with open(txt_path, 'w', encoding='utf-8') as f:
            f.write(slides_text)

        # Generate PPTX
        slides_data = parse_slides(slides_text)
        pptx_path = paths.get_path("slides", "presentation.pptx")
        create_presentation(slides_data, template_path=os.path.join(paths.base_dir, "scripts", "slides_template.pptx"), 
                          output_path=pptx_path)

        return {
            "slides": slides_text,
            "txt_path": txt_path,
            "pptx_path": pptx_path,
            "filename": "presentation.pptx"
        }
    except Exception as e:
        return {"error": f"Slide generation failed: {str(e)}"}

# === Transcription Agent ===
def transcription_agent(state: Dict) -> Dict:
    """
    Handles video transcription and transcript retrieval
    - Pure transcription without LLM
    - Saves both cache and permanent copies
    - Manages file organization
    - Retrieves existing transcripts when requested
    """
    try:
        query = state.get("input", "").strip().lower()
        
        # Check if this is a transcript retrieval request
        if "show" in query and "transcript" in query:
            # Get latest transcript
            transcript_path = paths.get_latest_file("transcripts")
            if not transcript_path:
                return {"error": "No transcript found"}
                
            with open(transcript_path, 'r', encoding='utf-8') as f:
                transcript = f.read()
            return {
                "message": "Here is the full transcript:\n\n" + transcript,
                "path": transcript_path
            }
        
        # Otherwise, handle video transcription
        video_path = state.get("input", "").strip()
        if not os.path.exists(video_path):
            return {"error": "Video file not found"}

        # If video is not already in cache directory, save it there
        videos_dir = paths.get_path("videos")
        if not video_path.startswith(videos_dir):
            video_path = paths.save_file("videos", video_path)
        
        # Transcribe
        transcript = transcriber.transcribe(video_path)
        if not transcript:
            return {"error": "Transcription failed"}

        # Save transcript
        filename = f"{os.path.splitext(os.path.basename(video_path))[0]}_transcript.txt"
        temp_path = paths.get_path("temp", filename)
        
        # First save to temp file
        with open(temp_path, 'w', encoding='utf-8') as f:
            f.write(transcript)
            
        # Then move to transcripts directory
        transcript_path = paths.save_file("transcripts", temp_path)
        
        # Clean up temp file
        if os.path.exists(temp_path):
            os.remove(temp_path)

        return {
            "success": True,
            "message": "Transcription complete",
            "path": transcript_path
        }
    except Exception as e:
        return {"error": f"Transcription failed: {str(e)}"}


# === YOLO Agent ===
def yolo_agent(state: Dict) -> Dict:
    """
    Detects educational content in video frames
    - Processes latest video
    - Identifies educational objects
    - Saves detected frames
    """
    try:
        # Get input path (either from state or latest video)
        input_path = state.get("input")
        if not input_path:
            input_path = paths.get_latest_file("videos")
        
        if not input_path or not os.path.exists(input_path):
            return {"error": "Input file not found"}

        print(f"🔍 Running object detection on: {os.path.basename(input_path)}")
        results = vision.detect_objects(input_path)
        
        if not results.get("saved_frames"):
            return {"message": "No educational content detected"}

        # Summarize findings
        counts = {}
        detected_frames = []
        
        for frame in results["saved_frames"]:
            # Save frame information
            detected_frames.append({
                "frame_id": frame["frame_id"],
                "detected_objects": [d["class"] for d in frame.get("detections", [])],
                "original_path": frame["original_path"],
                "annotated_path": frame["annotated_path"]
            })
            
            # Count objects
            for det in frame.get("detections", []):
                counts[det["class"]] = counts.get(det["class"], 0) + 1

        # Create summary
        summary = "Found educational content:\n"
        for obj_type, count in counts.items():
            summary += f"- {count} {obj_type}(s)\n"

        print("✅ Object detection complete")
        return {
            "summary": summary,
            "details": {
                "total_frames": len(detected_frames),
                "unique_objects": list(counts.keys()),
                "detected_frames": detected_frames
            }
        }
    except Exception as e:
        return {"error": f"Object detection failed: {str(e)}"}

# === VLM Agent ===
def vlm_agent(state: Dict) -> Dict:
    """
    Analyzes detected frames with VLM
    - Takes detected frames from YOLO
    - Performs detailed visual analysis
    - Provides natural language descriptions
    """
    try:
        detected_dir = paths.get_path("detected")
        if not os.listdir(detected_dir):
            return {"error": "No analyzed frames found"}

        query = state.get("input", "")
        analyses = []

        for frame_id in os.listdir(detected_dir):
            frame_path = os.path.join(detected_dir, frame_id)
            result = vision.analyze_image_vlm(frame_path, query)
            if not "error" in result:
                analyses.append(result["response"])

        if not analyses:
            return {"message": "No meaningful content found"}

        return {"analysis": "\n\n".join(analyses)}
    except Exception as e:
        return {"error": f"Visual analysis failed: {str(e)}"}


# === Graph Configuration ===
def create_graph():
    """Configures and returns the system graph"""
    graph = StateGraph(SystemState)
    
    # Add nodes
    graph.add_node("router_agent", router_agent)
    graph.add_node("chat_agent", chat_agent)
    graph.add_node("summarizer_agent", summarizer_agent)
    graph.add_node("yolo_agent", yolo_agent)
    graph.add_node("vlm_agent", vlm_agent)
    graph.add_node("transcription_agent", transcription_agent)

    # Configure edges
    graph.add_edge(START, "router_agent")
    graph.add_conditional_edges(
        "router_agent",
        lambda x: x["next_step"],
        {
            "chat_agent": "chat_agent",
            "summarizer_agent": "summarizer_agent",
            "yolo_agent": "yolo_agent",
            "vlm_agent": "vlm_agent",
            "transcription_agent": "transcription_agent"
        }
    )

    # Add END edges
    for node in ["chat_agent", "summarizer_agent", "yolo_agent", 
                 "vlm_agent", "transcription_agent"]:
        graph.add_edge(node, END)

    print("✅ System graph initialized successfully!")
    return graph.compile()
    
# === System Initialization ===
def initialize_system():
    """Initializes the system and returns the graph"""
    # Clean old cache files
    paths.cleanup_old_files(24)  # 24 hours retention
    
    # Create graph
    app = create_graph()
    
    print("✅ System initialized and ready!")
    return app
