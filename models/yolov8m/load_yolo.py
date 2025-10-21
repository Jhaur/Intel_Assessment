from ultralytics import YOLO
import os

# === Paths ===
base_path = r"C:\Users\jueih\Documents\Intel_Assessment"
model_path = os.path.join(base_path, "models", "yolov8m", "yolov8m.pt")
data_yaml = os.path.join(base_path, "datasets", "data.yaml")

# === Load Pretrained YOLOv8 Model ===
model = YOLO(model_path)

# === Train Configuration ===
results = model.train(
    data=data_yaml,          # Dataset YAML
    epochs=10,               # Training epochs
    imgsz=640,               # Image size
    batch=1,                 # Lower batch for CPU system
    device="cpu",            # Use CPU
    workers=0,             # disable multiprocessing on Windows
    name="graph_table_detector",
    verbose=True,
    project=os.path.join(base_path, "runs", "train")  # Where results will be saved
)

print("✅ Training completed.")
print("Results directory:", results.save_dir)

# === Optional Evaluation After Training ===
metrics = model.val(data=data_yaml, split='val')
print("📊 Evaluation metrics:", metrics)
