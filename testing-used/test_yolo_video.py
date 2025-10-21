import os
import cv2
from ultralytics import YOLO

def process_single_frame(model, frame_path, output_dir, confidence=0.5):
    """
    Run YOLO inference on a single frame and save annotated results.
    """

    # Ensure output directories exist
    temp_dir = os.path.join(output_dir, "temp")
    detected_dir = os.path.join(output_dir, "detected")
    os.makedirs(temp_dir, exist_ok=True)
    os.makedirs(detected_dir, exist_ok=True)

    # Read image
    frame = cv2.imread(frame_path)
    if frame is None:
        print(f"[ERROR] Could not read image: {frame_path}")
        return None

    try:
        # Run YOLO inference
        results = model.predict(
            source=frame,
            conf=confidence,
            save=False
        )

        result = results[0]
        detections = []
        has_content = False

        # Process detections
        for box in result.boxes:
            class_name = result.names[int(box.cls[0])]
            conf_score = float(box.conf[0])
            bbox = box.xyxy[0].tolist()
            detections.append({
                "class": class_name,
                "confidence": conf_score,
                "bbox": bbox
            })
            has_content = True

        if has_content:
            # Build output file names
            base_name = os.path.basename(frame_path)
            annotated_img = result.plot()

            temp_path = os.path.join(temp_dir, base_name)
            annotated_path = os.path.join(detected_dir, base_name)

            # Save images
            cv2.imwrite(temp_path, frame)
            cv2.imwrite(annotated_path, annotated_img)

            print(f"[INFO] Detections found in {base_name}: {len(detections)} objects.")
            print(f"[INFO] Saved annotated image to: {annotated_path}")

            return {
                "has_content": True,
                "original_path": temp_path,
                "annotated_path": annotated_path,
                "detections": detections
            }

        else:
            print(f"[INFO] No detections in {frame_path}")
            return {"has_content": False}

    except Exception as e:
        print(f"[ERROR] {str(e)}")
        return {"error": str(e)}


if __name__ == "__main__":
    # === USER CONFIGURATION ===
    model_path = r"C:\Users\jueih\Documents\Intel_Assessment\models\yolov8m\best.pt"  # <-- path to your trained YOLO model
    input_dir = r"C:\Users\jueih\Documents\Intel_Assessment\data\frames\scene_frames\scene_00005.jpg"  # folder containing test images
    output_dir = r"C:\Users\jueih\Documents\Intel_Assessment\scripts\results"     # folder to save results
    confidence_threshold = 0.5

    # Load YOLO model
    print("[INFO] Loading YOLO model...")
    model = YOLO(model_path)
    print(f"[INFO] Loaded model with classes: {model.names}")

    # Process each image in input folder

    process_single_frame(model, input_dir, output_dir, confidence_threshold)

    print("[INFO] Inference completed.")