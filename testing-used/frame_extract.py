import cv2
import os
import numpy as np
from pathlib import Path
from collections import deque

# === CONFIGURATION ===
VIDEO_PATH = r"C:\Users\jueih\Documents\Intel_Assessment\data\video\Matrices Notation.mp4"
OUTPUT_DIR = r"C:\Users\jueih\Documents\Intel_Assessment\data\frames"
YOLO_FPS = 1             # Frames per second for YOLO
SCENE_THRESHOLD = 7.0    # Higher = less sensitive scene detection (Black BG = 5 || White BG = 20)
PREV_SEC_CAPTURE = 1.0   # Capture 5 seconds before scene change

# === CREATE DIRECTORIES ===
# yolo_dir = Path(OUTPUT_DIR) / "yolo_frames"
scene_dir = Path(OUTPUT_DIR) / "scene_frames"
# yolo_dir.mkdir(parents=True, exist_ok=True)
scene_dir.mkdir(parents=True, exist_ok=True)

# === OPEN VIDEO ===
cap = cv2.VideoCapture(VIDEO_PATH)
fps = cap.get(cv2.CAP_PROP_FPS)
total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
frame_interval = int(fps / YOLO_FPS)
prev_frame_buffer = deque(maxlen=int(fps * PREV_SEC_CAPTURE))

print(f"🎬 Processing: {VIDEO_PATH}")
print(f"FPS: {fps:.2f}, Total Frames: {total_frames}")

# === SETUP VARIABLES ===
prev_hist = None
scene_idx = 0
yolo_idx = 0
frame_count = 0

while True:
    ret, frame = cap.read()
    if not ret:
        break

    frame_count += 1
    prev_frame_buffer.append(frame.copy())  # Keep recent frames for backward capture

    # # --- YOLO FRAME EXTRACTION ---
    # if frame_count % frame_interval == 0:
    #     yolo_path = yolo_dir / f"frame_yolo_{yolo_idx:05d}.jpg"
    #     cv2.imwrite(str(yolo_path), frame)
    #     yolo_idx += 1

    # --- SCENE CHANGE DETECTION ---
    hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
    hist = cv2.calcHist([hsv], [0, 1], None, [50, 60], [0, 180, 0, 256])
    cv2.normalize(hist, hist)

    if prev_hist is not None:
        diff = cv2.compareHist(prev_hist, hist, cv2.HISTCMP_BHATTACHARYYA)
        if diff > (SCENE_THRESHOLD / 100):
            # Capture the last stable frame (1 second before)
            if prev_frame_buffer:
                scene_frame = prev_frame_buffer[0]
                scene_path = scene_dir / f"scene_{scene_idx:05d}.jpg"
                cv2.imwrite(str(scene_path), scene_frame)
                scene_idx += 1
    prev_hist = hist

cap.release()
print(f"\n✅ Extraction complete!")
# print(f"   YOLO frames saved to: {yolo_dir}")
print(f"   Scene-change frames saved to: {scene_dir}")

# Limitations:
# - Scene detection may not be perfect; adjust SCENE_THRESHOLD as needed. (Not Flexible)