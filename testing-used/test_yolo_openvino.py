import os
import cv2
import numpy as np
from openvino.runtime import Core
from ultralytics import YOLO

# === PATH CONFIGURATION ===
# model_dir = r"C:\Users\jueih\Documents\Intel_Assessment\models\yolov8m\yolov8x-ov (trained)"
image_dir = r"C:\Users\jueih\Documents\Intel_Assessment\data\frames\scene_frames"
output_dir = r"C:\Users\jueih\Documents\Intel_Assessment\results"

# Create output folder
os.makedirs(output_dir, exist_ok=True)

# === LOAD OPENVINO MODEL ===
# ie = Core()
# model = ie.read_model(model=os.path.join(model_dir, "best.xml"))
# compiled_model = ie.compile_model(model=model, device_name="CPU")

# input_layer = compiled_model.input(0)
# output_layer = compiled_model.output(0)
model = YOLO(r"C:\Users\jueih\Documents\Intel_Assessment\models\yolov8m\best.pt")
print("✅ Model loaded successfully!")

# === RUN INFERENCE ON SAMPLE IMAGES ===
for filename in os.listdir(image_dir):
    if filename.lower().endswith(('.jpg', '.png', '.jpeg')):
        img_path = os.path.join(image_dir, filename)
        
        # Run inference (YOLO handles preprocessing automatically)
        results = model.predict(source=img_path, conf=0.5, save=False)
        
        # Get annotated frame (with boxes)
        annotated_img = results[0].plot()
        
        # Save output
        save_path = os.path.join(output_dir, f"result_{filename}")
        cv2.imwrite(save_path, annotated_img)
        print(f"🖼️ Processed: {filename} → {save_path}")

print(f"\n✅ All results saved in: {output_dir}")
