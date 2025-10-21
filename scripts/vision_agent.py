from ultralytics import YOLO
import cv2
import os
import numpy as np
import requests
import json
import base64
from PIL import Image
import io
import uuid
import time

class VisionAgent:
    def __init__(self):
        # Use PathManager for directory handling
        from path_manager import PathManager
        self.paths = PathManager()
        
        # Model path
        self.yolo_model_path = os.path.join(self.paths.base_dir, "models/yolov8m//best.pt")
        self.session_id = str(uuid.uuid4())  # Generate unique session ID
        
        # Initialize YOLO with CPU device
        try:
            print("🔄 Loading YOLO model...")
            self.yolo_model = YOLO(self.yolo_model_path)
            # Force CPU device for inference
            self.yolo_model.to('cpu')
            print("✅ YOLO model loaded successfully on CPU!")
        except Exception as e:
            print(f"❌ Error loading YOLO model: {str(e)}")
            self.yolo_model = None

        # VLM API setup
        self.ollama_api_url = "http://localhost:11434/api/generate"
        self.vlm_model = "qwen2.5vl:3b"

    def detect_objects(self, video_path=None, confidence=0.5, frame_interval=30):
        """
        Detect educational elements in video or images
        Returns: List of saved frames with educational content
        """
        if not self.yolo_model:
            return {"error": "YOLO model not initialized"}

        try:
            # Validate input
            if not video_path:
                return {"error": "No input path provided"}
                
            if not os.path.exists(video_path):
                return {"error": f"File not found: {video_path}"}
                
            print(f"\n🔍 Processing: {video_path}")
            saved_frames = []
            
            # Handle different input types
            if video_path.lower().endswith(('.jpg', '.png', '.jpeg')):
                # Process single image
                print("📸 Processing single image...")
                frame = cv2.imread(video_path)
                if frame is None:
                    print(f"❌ Failed to load image with OpenCV")
                    # Try with PIL as fallback
                    try:
                        print("↪️ Trying with PIL...")
                        img = Image.open(video_path)
                        img = img.convert('RGB')
                        frame = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
                    except Exception as e:
                        print(f"❌ PIL loading also failed: {e}")
                        return {"error": f"Failed to load image: {str(e)}"}
                
                # Print frame info for debugging
                print(f"📊 Frame shape: {frame.shape}, dtype: {frame.dtype}")
                
                # Process the frame
                result = self._process_single_frame(frame, video_path, confidence)
                if result.get("has_content", False):
                    saved_frames.append(result)
                    print(f"✅ Found {len(result['detections'])} objects")
                else:
                    print("⚠️ No objects detected")
                
            elif video_path.lower().endswith(('.mp4', '.avi', '.mov')):
                # Process video
                print("🎥 Processing video...")
                cap = cv2.VideoCapture(video_path)
                frame_count = 0
                
                while cap.isOpened():
                    ret, frame = cap.read()
                    if not ret:
                        break
                    
                    if frame_count % frame_interval == 0:
                        result = self._process_single_frame(frame, f"frame_{frame_count}.jpg", confidence)
                        if result.get("has_content", False):
                            saved_frames.append(result)
                    
                    frame_count += 1
                
                cap.release()
                print(f"✅ Processed {frame_count} frames, found objects in {len(saved_frames)} frames")
            
            else:
                return {"error": f"Unsupported file type: {video_path}"}

            # Clean up old files and return results
            self._cleanup_temp_files()
            
            result = {
                "session_id": self.session_id,
                "saved_frames": saved_frames,
                "total_frames": len(saved_frames)
            }
            
            if len(saved_frames) > 0:
                print(f"✅ Detection complete - Found objects in {len(saved_frames)} frames")
                # Create detailed summary
                objects_summary = []
                for frame in saved_frames:
                    for det in frame.get("detections", []):
                        objects_summary.append(f"{det['class']} (confidence: {det['confidence']:.2f})")
                
                result["message"] = f"Found {len(objects_summary)} objects: {', '.join(objects_summary)}"
                result["summary"] = self._generate_detection_summary(saved_frames)
                print(f"📋 Detection summary: {result['message']}")
            else:
                print("⚠️ No objects detected in any frame")
                result["message"] = "No educational objects detected"
                result["summary"] = "No objects detected"
            
            return result

        except Exception as e:
            print(f"❌ Detection error: {str(e)}")
            return {"error": f"Detection error: {str(e)}"}

    def _process_single_frame(self, frame, frame_path, confidence):
        """Process a single frame with YOLO detection and save if content found"""
        try:
            # Print frame info for debugging
            print(f"🔄 Processing frame: shape={frame.shape}, type={frame.dtype}")
            
            # Run inference on CPU
            print(f"🤖 Running YOLO inference with confidence threshold: {confidence}")
            results = self.yolo_model.predict(
                source=frame,
                conf=confidence,
                save=False,
                device='cpu'  # Force CPU inference
            )
            
            # Get detection results
            result = results[0]
            detections = []
            has_content = False
            
            # Process each detection
            print(f"🔍 Found {len(result.boxes)} potential objects")
            for box in result.boxes:
                class_name = result.names[int(box.cls[0])]
                conf = float(box.conf[0])
                detections.append({
                    "class": class_name,
                    "confidence": conf,
                    "bbox": box.xyxy[0].tolist()
                })
                has_content = True
                print(f"  ✓ {class_name} (conf: {conf:.2f})")
            
            if has_content:
                # Generate filenames
                base_name = f"{self.session_id}_{os.path.basename(frame_path)}"
                
                # Save original frame
                temp_path = os.path.join(self.paths.get_path("temp"), f"orig_{base_name}")
                cv2.imwrite(temp_path, frame)
                
                # Save annotated frame with detections
                annotated_img = result.plot()
                annotated_path = os.path.join(self.paths.get_path("detected"), base_name)
                cv2.imwrite(annotated_path, annotated_img)
                
                print(f"💾 Saved results to: {annotated_path}")
                
                return {
                    "has_content": True,
                    "original_path": temp_path,
                    "annotated_path": annotated_path,
                    "detections": detections,
                    "frame_id": base_name
                }
            
            print("⚠️ No objects detected in this frame")
            return {"has_content": False}

        except Exception as e:
            print(f"❌ Error processing frame: {str(e)}")
            return {"error": f"Error processing frame: {str(e)}"}

    def _generate_detection_summary(self, saved_frames):
        """Generate a summary of detected objects"""
        if not saved_frames:
            return "No objects detected"
            
        # Count objects by class
        counts = {}
        for frame in saved_frames:
            for detection in frame.get("detections", []):
                class_name = detection["class"]
                counts[class_name] = counts.get(class_name, 0) + 1
        
        # Generate summary text
        summary = "Detected objects:\n"
        for class_name, count in counts.items():
            summary += f"- {count} {class_name}(s)\n"
            
        return summary

    def analyze_image_vlm(self, frame_path, prompt):
        """
        Analyze a previously detected frame using VLM
        Args:
            frame_path: Path to the frame to analyze
            prompt: Question about the image
        Returns:
            VLM analysis results
        """
        try:
            # Verify frame exists
            if not os.path.exists(frame_path):
                return {"error": "Frame not found"}

            # Read and encode image
            with Image.open(frame_path) as img:
                if img.mode != 'RGB':
                    img = img.convert('RGB')
                buffered = io.BytesIO()
                img.save(buffered, format="JPEG")
                img_base64 = base64.b64encode(buffered.getvalue()).decode()

            # Prepare request
            payload = {
                "model": self.vlm_model,
                "prompt": f"Analyze this image in detail. {prompt}",
                "images": [img_base64],
                "stream": False
            }

            # Make API call
            print(f"🔄 Analyzing frame with VLM...")
            response = requests.post(self.ollama_api_url, json=payload)
            
            if response.status_code == 200:
                result = response.json()
                return {
                    "frame_path": frame_path,
                    "response": result.get("response", "No response received"),
                    "prompt": prompt,
                }
            else:
                return {
                    "error": f"API error: {response.status_code}",
                    "details": response.text
                }

        except Exception as e:
            return {"error": f"VLM analysis error: {str(e)}"}

    def _cleanup_temp_files(self, max_age_hours=24):
        """Clean up old temporary files using PathManager"""
        try:
            # Clean up temp and detected frames directories
            self.paths.cleanup_old_files(max_age_hours)
        except Exception as e:
            print(f"⚠️ Cleanup error: {str(e)}")

    def get_detected_frames(self, session_id=None):
        """Get list of frames with detected educational content"""
        try:
            frames = []
            sid = session_id or self.session_id
            detected_dir = self.paths.get_path("detected")
            
            # Get all detected frames for this session
            for filename in os.listdir(detected_dir):
                if filename.startswith(sid):
                    detected_path = os.path.join(detected_dir, filename)
                    
                    # Extract object type from filename
                    # Format: session_id_objecttype_count_original.jpg
                    parts = filename.split('_')
                    if len(parts) >= 3:
                        object_type = parts[2]
                    else:
                        object_type = "unknown"
                    
                    frames.append({
                        "frame_id": filename,
                        "detected_path": detected_path,
                        "object_type": object_type
                    })
            
            return {
                "frames": frames,
                "session_id": sid,
                "total_frames": len(frames),
                "objects_detected": list(set(frame["object_type"] for frame in frames))
            }
        except Exception as e:
            return {"error": f"Error listing frames: {str(e)}"}
