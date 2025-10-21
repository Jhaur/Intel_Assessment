import os
import openvino_genai as ov_genai

# === Load OpenVINO Model ===
model_path = r"C:\Users\jueih\Documents\Intel_Assessment\models\Qwen2.5-1.5B-ov"
device = "CPU"

print("🧠 Loading OpenVINO model pipeline...")
pipe = ov_genai.LLMPipeline(model_path, device)
tokenizer = pipe.get_tokenizer()
tokenizer.set_chat_template(tokenizer.chat_template)
print("✅ Model loaded successfully!")

def run_inference_from_local(model_path, transcript_path):
    """
    Loads transcript text and uses the OpenVINO model to create PowerPoint slide outlines.
    """
    print("\n--- Running Inference from OpenVINO Model ---")
    print(f"Transcript path: {transcript_path}")

    if not os.path.exists(transcript_path):
        print("❌ Transcript file not found!")
        return

    with open(transcript_path, "r", encoding="utf-8") as f:
        input_text = f.read().strip()

    # === Step 1: Define your PPTX generation prompt ===
    prompt = f"""
Your task is to analyze the input speech and organize it into a PowerPoint outline, divided into slides. The slides could be ranged from 2 to 10 slides depending on the content length. Each slide should focus on a specific aspect of the speech.
Each slide must follow this structure exactly:

(Slide - Starting from 1)
Title: <Main idea or headline for the slide>
Subtitle: <Short supporting phrase or context>
Points:
- <Key point 1>
- <Key point 2>
- <Key point 3>
[Next Slide]

Guidelines (Do NOT include this part in slides output):
- Keep each slide focused on one key topic.
- Limit to 3–5 bullet points per slide.
- Avoid summaries that requires visualize data that not well-mentioned in the input.
- Avoid advertising language or promotional content.
- If the content is long, create multiple slides by splitting topics logically.
- Do NOT include any extra text outside the given structure.

Now generate the slides based on this content:

---
{input_text}
---
"""

    print("⏳ Generating presentation outline...")

    # === Step 2: Generate text using OpenVINO pipeline ===
    # Adjust the length for longer context needed
    result = pipe.generate(prompt, max_length=2048, temperature=0.7, top_p=0.9)

    # === Step 3: Save output to text file ===
    output_path = os.path.join(os.path.dirname(transcript_path), "Matrices_Presentation2.txt")
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(result)

    print(f"\n✅ Presentation outline saved to: {output_path}\n")
    print(result[:2000])  # preview first 2k chars

if __name__ == "__main__":
    transcript_file = r"C:\Users\jueih\Documents\Intel_Assessment\data\transcripts\Matrices Notation_mp4_transcript.txt"
    run_inference_from_local(model_path, transcript_file)
