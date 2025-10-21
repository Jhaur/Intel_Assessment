import pytesseract
import cv2

pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

image_path = r"C:\Users\jueih\Documents\Intel_Assessment\data\frames\scene_frames\scene_00002.jpg"

img = cv2.imread(image_path)
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

text = pytesseract.image_to_string(gray, lang="eng")
print("🧾 Extracted Text:\n", text)

# Limitations:
# - OCR accuracy may vary based on image quality and text style. Handwritten text not be recognized well.
# - Requires Tesseract OCR to be installed and properly configured on the system.
