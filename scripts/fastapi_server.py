from fastapi import FastAPI, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from system_graph import (
    SystemState, router_agent, chat_agent, summarizer_agent,
    yolo_agent, vlm_agent, transcription_agent, memory,
    transcriber, paths
)
import os, shutil, atexit, traceback, json, io
from pathlib import Path
from PIL import Image
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize resources
    print("🚀 Starting up FastAPI server...")
    try:
        yield
    finally:
        # Cleanup: Save memory and clear temporary files
        print("\n💾 Performing cleanup operations...")
        try:
            memory.save_memory()
            cleanup_files()
            print("✅ Cleanup completed successfully")
        except Exception as e:
            print(f"⚠️ Error during cleanup: {e}")

app = FastAPI(lifespan=lifespan)
origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global state
sessions = {}
session_counter = 0

# Register cleanup function for normal Python exit
def cleanup_files(force=False):
    """Clean up temporary files and save memory
    Args:
        force (bool): If True, removes all files regardless of age
    """
    print("\n🧹 Cleaning up files...")
    try:
        # Save memory state
        memory.save_memory()
        
        if force:
            # Clean all cache directories
            for dir_type in ["temp", "videos", "transcripts", "detected"]:
                dir_path = paths.get_path(dir_type)
                if os.path.exists(dir_path):
                    print(f"Cleaning {dir_type} directory...")
                    for file_name in os.listdir(dir_path):
                        try:
                            file_path = os.path.join(dir_path, file_name)
                            if os.path.isfile(file_path):
                                os.remove(file_path)
                            elif os.path.isdir(file_path):
                                shutil.rmtree(file_path)
                        except Exception as e:
                            print(f"⚠️ Failed to remove {file_name}: {e}")
        else:
            # Normal cleanup of old files
            paths.cleanup_old_files(24)  # Clean files older than 24 hours
            
        print("✅ Cleanup completed")
    except Exception as e:
        print(f"⚠️ Error during cleanup: {e}")

def cleanup_on_exit():
    """Cleanup handler for server shutdown"""
    print("\n🛑 Server shutting down...")
    cleanup_files(force=True)  # Force cleanup everything on shutdown

atexit.register(cleanup_on_exit)

def process_route(state, next_step):
    """
    Process the routed request and return response
    Handles all agent types with proper error checking and response formatting
    """
    try:
        if next_step == "chat_agent":
            result = chat_agent(state)
            return result.get("response", "Chat processed.")
        
        elif next_step == "summarizer_agent":
            result = summarizer_agent(state)
            if "error" in result:
                return f"Error: {result['error']}"
            return {
                "message": result.get("slides", "Slides generated successfully."),
                "pptx_path": result.get("pptx_path", None)
            }
        
        elif next_step == "yolo_agent":
            result = yolo_agent(state)
            if "error" in result:
                return f"Error: {result['error']}"
            return result.get("summary", "Object detection completed.")
        
        elif next_step == "vlm_agent":
            result = vlm_agent(state)
            if "error" in result:
                return f"Error: {result['error']}"
            return result.get("analysis", "Visual analysis completed.")
        
        elif next_step == "transcription_agent":
            result = transcription_agent(state)
            if "error" in result:
                return f"Error: {result['error']}"
            return result.get("message", "Transcription completed.")
        
        else:
            print(f"⚠️ Unknown agent type: {next_step}")
            return "Unable to process request: Unknown agent type."
            
    except Exception as e:
        print(f"❌ Error in process_route: {str(e)}")
        return f"Processing error: {str(e)}"

def process_response(response, session_id, user_input, file):
    """Process and store the response, update memory"""
    try:
        user_content = user_input or file.filename if file else user_input
        sessions[session_id]["messages"].append({"role": "user", "content": user_content})
        
        # Handle response based on type
        if isinstance(response, dict):
            assistant_response = response.get("message", str(response))
            sessions[session_id]["messages"].append({"role": "assistant", "content": response})
        else:
            assistant_response = response
            sessions[session_id]["messages"].append({"role": "assistant", "content": response})
        
        memory.summarize_and_store(
            user_input=user_content,
            session_id=session_id,
            assistant_response=assistant_response
        )
        
        return {
            "response": response,
            "session": sessions.get(session_id, {}),
            "context": memory.get_session_context(session_id)
        }
    except Exception as e:
        print(f"⚠️ Error saving to memory: {e}")
        print(traceback.format_exc())
        # Return response even if memory save fails
        return {
            "response": response,
            "session": sessions.get(session_id, {}),
            "context": {}
        }

# Slide download endpoint
@app.get("/download/{session_id}/slides.pptx")
async def download_slides(session_id: str):
    """Download the generated PowerPoint presentation"""
    if session_id not in sessions:
        raise HTTPException(status_code=404, detail="Session not found")
    
    # Get the most recent response that has a pptx_path
    messages = sessions[session_id].get("messages", [])
    pptx_path = None
    
    for msg in reversed(messages):
        if msg["role"] == "assistant" and isinstance(msg["content"], dict):
            pptx_path = msg["content"].get("pptx_path")
            if pptx_path:
                break
    
    if not pptx_path or not os.path.exists(pptx_path):
        raise HTTPException(status_code=404, detail="Slides not found")
    
    return FileResponse(
        path=pptx_path,
        filename="slides.pptx",
        media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation"
    )

@app.post("/chat/new_session")
async def new_session():
    """Start a new chat session"""
    try:
        global session_counter
        session_counter += 1
        session_id = f"session_{session_counter}"
        sessions[session_id] = {"messages": []}
        cleanup_files()
        return {"session_id": session_id, "message": "New session created."}
    except Exception as e:
        print(f"⚠️ Error creating new session: {e}")
        raise HTTPException(status_code=500, detail="Failed to create new session")

@app.get("/chat/sessions")
async def get_sessions():
    """Get all chat sessions"""
    try:
        return sessions
    except Exception as e:
        print(f"⚠️ Error retrieving sessions: {e}")
        raise HTTPException(status_code=500, detail="Failed to retrieve sessions")

@app.post("/chat/send_message")
async def send_message(
    session_id: str = Form(...),
    user_input: str = Form(None),
    file: UploadFile = None,
):
    """Process user message or uploaded file and maintain enhanced conversation memory"""
    file_path = None
    try:
        # Validate session
        if session_id not in sessions:
            raise HTTPException(status_code=404, detail="Invalid session ID")

        state = SystemState()
        response = None

        # Process input
        if not file and not user_input:
            raise HTTPException(status_code=400, detail="No input provided")

        try:
            # File processing
            if file:
                try:
                    # Create safe filename and get extension
                    safe_filename = Path(file.filename).name  # Get just the filename part
                    ext = Path(safe_filename).suffix.lower()  # Get file extension including the dot
                    
                    # Save directly to cache using PathManager
                    temp_path = paths.get_path("temp", safe_filename)
                    with open(temp_path, "wb+") as f:
                        content = await file.read()
                        f.write(content)
                    
                    # Move to appropriate category based on type
                    if ext == ".mp4":
                        # Check if file already exists in cache
                        existing_path = os.path.join(paths.get_path("videos"), safe_filename)
                        if os.path.exists(existing_path):
                            os.remove(existing_path)  # Remove existing file
                        file_path = Path(paths.save_file("videos", temp_path))
                    else:
                        file_path = Path(paths.save_file("temp", temp_path))
                    
                    # Clean up temp file if it exists
                    if os.path.exists(temp_path):
                        os.remove(temp_path)
                    
                    print(f"📁 File saved: {file_path}")
                    
                    # Process based on file type
                    if ext == ".mp4":
                        state["input"] = str(file_path)
                        print(f"🎬 Processing video: {safe_filename}")
                        
                        # 1. Run transcription
                        trans_result = transcription_agent(state)
                        if trans_result.get("error"):
                            raise Exception(f"Transcription failed: {trans_result['error']}")
                            
                        # 2. Run object detection
                        detect_state = SystemState()
                        detect_state["input"] = str(file_path)
                        yolo_result = yolo_agent(detect_state)
                        
                        # Combine results
                        detected_objects = []
                        if yolo_result.get("summary"):
                            detected_objects = [
                                line.split(" ")[2].rstrip("(s)") 
                                for line in yolo_result["summary"].split("\n") 
                                if line.startswith("-")
                            ]
                        
                        response = (
                            f"Video processing complete!\n"
                            f"✓ Transcription saved to: {trans_result.get('path', 'unknown')}\n"
                            f"✓ Objects detected: {', '.join(detected_objects) if detected_objects else 'None'}"
                        )
                        
                    elif ext.lower() in ['.jpg', '.jpeg', '.png']:
                        try:
                            # Create BytesIO object from content for PIL
                            img_bytes = io.BytesIO(content)
                            img_bytes.seek(0)  # Ensure we're at the start of the stream
                            
                            try:
                                # Open and validate image
                                img = Image.open(img_bytes)
                                img.verify()  # Verify it's a valid image
                                
                                # Rewind for actual processing
                                img_bytes.seek(0)
                                img = Image.open(img_bytes)
                                
                                if img.mode != 'RGB':
                                    img = img.convert('RGB')
                                    
                                # Save to images directory
                                image_path = paths.get_path("images", safe_filename)
                                img.save(image_path, format='JPEG' if ext.lower() in ['.jpg', '.jpeg'] else 'PNG', quality=95)
                                print(f"📸 Image saved to: {image_path}")
                                
                                # Update state with new path and run YOLO detection
                                state["input"] = str(image_path)
                                result = yolo_agent(state)
                                
                                if result.get("error"):
                                    print(f"❌ Detection error: {result['error']}")
                                    raise Exception(f"Object detection failed: {result['error']}")
                                    
                                # Use the result directly from vision_agent with detailed message
                                if result.get("error"):
                                    response = result["error"]
                                elif result.get("saved_frames"):
                                    # Create same detailed summary as vision_agent
                                    detected_objects = []
                                    for frame in result["saved_frames"]:
                                        for detection in frame.get("detections", []):
                                            detected_objects.append(f"{detection['class']} (confidence: {detection['confidence']:.2f})")
                                    
                                    detailed_message = f"Found {len(detected_objects)} objects: {', '.join(detected_objects)}"
                                    response = {
                                        "message": detailed_message,
                                        "detected_frames": [
                                            {
                                                "path": frame["annotated_path"],
                                                "detections": frame["detections"]
                                            }
                                            for frame in result["saved_frames"]
                                        ]
                                    }
                                else:
                                    response = {
                                        "message": "No educational objects detected",
                                        "detected_frames": []
                                    }
                                
                                print(f"✅ Detection complete: {response if isinstance(response, str) else response['message']}")
                                
                            except Exception as img_e:
                                print(f"❌ Image validation/processing error: {img_e}")
                                # Save raw bytes for debugging
                                debug_path = paths.get_path("temp", f"debug_{safe_filename}")
                                with open(debug_path, "wb") as f:
                                    f.write(content)
                                raise Exception(f"Image validation failed: {str(img_e)}, Raw file saved to: {debug_path}")

                        except Exception as img_e:
                            raise Exception(f"Image processing failed: {str(img_e)}")
                    
                    else:
                        state["input"] = str(file_path)
                        state["file_type"] = ext
                        state["is_file"] = True
                        
                        route = router_agent(state)
                        next_step = route.get("next_step")
                        if not next_step:
                            raise HTTPException(status_code=400, detail="Unable to process file type")
                        
                        response = process_route(state, next_step)
                    
                except Exception as e:
                    print(f"⚠️ Error processing file: {e}")
                    print(traceback.format_exc())
                    
                    # Clean up any created files
                    try:
                        if isinstance(file_path, Path) and file_path.exists():
                            file_path.unlink()
                        elif isinstance(file_path, str) and os.path.exists(file_path):
                            os.remove(file_path)
                    except Exception as cleanup_error:
                        print(f"⚠️ Error during cleanup: {cleanup_error}")
                        
                    raise HTTPException(status_code=500, detail=f"File processing failed: {str(e)}")

            # Text processing
            elif user_input:
                state["input"] = user_input
                route = router_agent(state)
                next_step = route["next_step"]
                response = process_route(state, next_step)

            # Clean old files before returning
            try:
                paths.cleanup_old_files(24)  # Clean files older than 24 hours
            except Exception as cleanup_error:
                print(f"⚠️ Warning: Cleanup failed: {cleanup_error}")

            response_data = process_response(response, session_id, user_input, file)
            
            # If this was a slides request, save the pptx path in the session
            if isinstance(response, dict) and "pptx_path" in response:
                if session_id not in sessions:
                    sessions[session_id] = {"messages": []}
                sessions[session_id]["pptx_path"] = response["pptx_path"]
            
            return response_data

        except Exception as e:
            print(f"⚠️ Processing error: {e}")
            print(traceback.format_exc())
            
            # Clean up created files
            try:
                if isinstance(file_path, Path) and file_path.exists():
                    file_path.unlink()
                elif isinstance(file_path, str) and os.path.exists(file_path):
                    os.remove(file_path)
            except Exception as cleanup_error:
                print(f"⚠️ Error during cleanup: {cleanup_error}")
                
            raise HTTPException(status_code=500, detail=f"Processing failed: {str(e)}")

    except HTTPException:
        raise
    except Exception as e:
        print(f"⚠️ Unexpected error: {e}")
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {str(e)}")

@app.get("/download/{session_id}/slides.pptx")
async def download_slides(session_id: str):
    """Download the generated PowerPoint presentation"""
    if session_id not in sessions:
        raise HTTPException(status_code=404, detail="Session not found")
    
    # Try to get the PPTX path from session storage
    pptx_path = sessions[session_id].get("pptx_path")
    
    # If not in session, check the cache directory
    if not pptx_path or not os.path.exists(pptx_path):
        pptx_path = paths.get_path("slides", "presentation.pptx")
    
    if not os.path.exists(pptx_path):
        raise HTTPException(status_code=404, detail="Slides not found")
    
    return FileResponse(
        path=pptx_path,
        filename="presentation.pptx",
        media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation"
    )