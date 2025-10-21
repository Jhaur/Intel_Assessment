import os
import zipfile
import random
import shutil
from pathlib import Path

# === SETUP PATHS ===
zip_path = r"C:\Users\jueih\Documents\Intel_Assessment\roboflow-annotation-data.zip"  # ZIP file path
base_extract_dir = Path(r"C:\Users\jueih\Documents\Intel_Assessment\datasets")        # Base directory

# YOLO structure folders
train_images = base_extract_dir / "train" / "images"
train_labels = base_extract_dir / "train" / "labels"
valid_images = base_extract_dir / "valid" / "images"
valid_labels = base_extract_dir / "valid" / "labels"

# Create all directories
for folder in [train_images, train_labels, valid_images, valid_labels]:
    os.makedirs(folder, exist_ok=True)

# === EXTRACTION FUNCTION ===
def safe_extract_yolo(zip_path, extract_dir, max_filename_length=80):
    temp_dir = extract_dir / "temp_extracted"
    os.makedirs(temp_dir, exist_ok=True)

    with zipfile.ZipFile(zip_path, 'r') as zip_ref:
        for member in zip_ref.infolist():
            if member.is_dir():
                continue

            filename = os.path.basename(member.filename)
            if not filename:
                continue

            # Shorten long file names
            if len(filename) > max_filename_length:
                name, ext = os.path.splitext(filename)
                filename = name[:max_filename_length] + ext

            # Build full extraction path
            target_path = temp_dir / filename
            with zip_ref.open(member) as source, open(target_path, "wb") as target:
                target.write(source.read())

    print(f"✅ Extraction complete to temporary folder: {temp_dir}")
    return temp_dir

# === SPLIT FUNCTION ===
def split_dataset(temp_dir, train_images, train_labels, valid_images, valid_labels, split_ratio=0.8):
    # Collect all image files
    image_files = [f for f in os.listdir(temp_dir) if f.lower().endswith((".jpg", ".jpeg", ".png"))]
    random.shuffle(image_files)

    split_index = int(len(image_files) * split_ratio)
    train_files = image_files[:split_index]
    valid_files = image_files[split_index:]

    def move_pair(image_list, img_dest, lbl_dest):
        for img_file in image_list:
            img_src = temp_dir / img_file
            label_src = temp_dir / (Path(img_file).stem + ".txt")

            # Move image
            if img_src.exists():
                shutil.move(str(img_src), str(img_dest / img_file))

            # Move corresponding label if it exists
            if label_src.exists():
                shutil.move(str(label_src), str(lbl_dest / label_src.name))

    # Move train and valid sets
    move_pair(train_files, train_images, train_labels)
    move_pair(valid_files, valid_images, valid_labels)

    print(f"✅ Dataset split complete:")
    print(f"   Train: {len(train_files)} images → {train_images}")
    print(f"   Valid: {len(valid_files)} images → {valid_images}")

    # Cleanup temp folder
    shutil.rmtree(temp_dir, ignore_errors=True)
    print("🧹 Temporary files cleaned up.")

# === MAIN SCRIPT ===
if __name__ == "__main__":
    temp_dir = safe_extract_yolo(zip_path, base_extract_dir)
    split_dataset(temp_dir, train_images, train_labels, valid_images, valid_labels)
