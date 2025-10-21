import cv2
import os
import time
import numpy as np
from openvino.runtime import Core

# === PATH CONFIGURATION ===
BASE_DIR = r"C:\Users\jueih\Documents\Intel_Assessment"
MODEL_DIR = r"C:\Users\jueih\Documents\Intel_Assessment\models\ppocrv3\ppocrv3_openvino"
IMAGE_DIR = os.path.join(BASE_DIR, "data", "frames", "scene_frames")
OUTPUT_DIR = os.path.join(BASE_DIR, "data", "frames", "scene_texts")
os.makedirs(OUTPUT_DIR, exist_ok=True)

# === LOAD MODELS ===
ie = Core()

print("🔹 Loading detection model...")
det_model = ie.read_model(
    model=os.path.join(MODEL_DIR, "det_model.xml"),
    weights=os.path.join(MODEL_DIR, "det_model.bin")
)
det_compiled = ie.compile_model(det_model, "CPU")

print("🔹 Loading recognition model...")
rec_model = ie.read_model(
    model=os.path.join(MODEL_DIR, "rec_model.xml"),
    weights=os.path.join(MODEL_DIR, "rec_model.bin")
)
rec_compiled = ie.compile_model(rec_model, "CPU")

# === OCR PIPELINE FUNCTIONS ===
def preprocess_det(image):
    """Resize and normalize image for detection model"""
    h, w, _ = image.shape
    img = cv2.resize(image, (960, 960))
    img = img.astype(np.float32) / 255.0
    img = img.transpose(2, 0, 1)[np.newaxis, :]
    return img, (h, w)

def preprocess_rec(crop):
    """Preprocess cropped region for text recognition"""
    img = cv2.resize(crop, (320, 48))
    img = img.astype(np.float32) / 255.0
    img = img.transpose(2, 0, 1)[np.newaxis, :]
    return img

def get_boxes(pred_map, original_shape, threshold=0.3):
    """Extract text boxes from probability map"""
    pred_map = pred_map[0, 0]
    pred_map = cv2.resize(pred_map, original_shape[::-1])
    _, binary = cv2.threshold(pred_map, threshold, 1, cv2.THRESH_BINARY)
    contours, _ = cv2.findContours((binary * 255).astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_SIMPLE)
    boxes = [cv2.boundingRect(cnt) for cnt in contours]
    return boxes

def infer_text(crop):
    """Run recognition model"""
    rec_input = preprocess_rec(crop)
    res = rec_compiled([rec_input])[rec_compiled.output(0)]
    text = "".join([chr(int(c)) for c in np.argmax(res, axis=2).flatten() if c > 0])
    return text

# === RUN OCR ON SCENE FRAMES ===
print(f"\n📂 Reading images from: {IMAGE_DIR}")
for img_name in os.listdir(IMAGE_DIR):
    if not img_name.lower().endswith((".jpg", ".jpeg", ".png")):
        continue

    img_path = os.path.join(IMAGE_DIR, img_name)
    print(f"🖼️ Processing {img_name} ...")

    start = time.time()
    image = cv2.imread(img_path)
    det_input, orig_shape = preprocess_det(image)

    # Run text detection
    det_output = det_compiled([det_input])[det_compiled.output(0)]
    boxes = get_boxes(det_output, orig_shape)

    all_text = []
    for (x, y, w, h) in boxes:
        crop = image[y:y+h, x:x+w]
        if crop.size == 0:
            continue
        text = infer_text(crop)
        if text.strip():
            all_text.append(text)

    # Save results
    output_path = os.path.join(OUTPUT_DIR, f"{os.path.splitext(img_name)[0]}_text.txt")
    with open(output_path, "w", encoding="utf-8") as f:
        f.write("\n".join(all_text))

    print(f"✅ {img_name}: {len(all_text)} texts extracted ({time.time()-start:.2f}s)")

print(f"\n🎉 OCR processing complete. Results saved to: {OUTPUT_DIR}")
