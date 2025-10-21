import os
import json
from transformers import AutoModelForCausalLM, AutoTokenizer
from langchain.memory import ConversationSummaryMemory
from langchain.schema import messages_from_dict, messages_to_dict
import torch

# === Load Your Local Llama Model ===
model_path = r"C:\Users\jueih\Documents\Intel_Assessment\models\LLMagent"

print("🧠 Loading quantized model and tokenizer...")
tokenizer = AutoTokenizer.from_pretrained(model_path, trust_remote_code=True)
model = AutoModelForCausalLM.from_pretrained(
    model_path,
    device_map="auto",
    torch_dtype=torch.bfloat16,  # matches quantized dtype
    trust_remote_code=True
)
print("✅ Model loaded successfully!")

# === Initialize Conversational Memory (optional for future chat) ===
# memory_file = "conversation_memory.json"
# memory = ConversationSummaryMemory(llm=None)

def run_inference_from_local(model_path, transcript_path):
    """
    Loads transcript text and uses the local model to create PowerPoint slide outlines.
    """
    print("\n--- Running Inference from Local Model ---")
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

    # === Step 2: Tokenize and generate ===
    inputs = tokenizer(prompt, return_tensors="pt", truncation=True).to(model.device)

    print("⏳ Generating presentation outline...")
    with torch.no_grad():
        outputs = model.generate(
            **inputs,
            max_new_tokens=1024,
            temperature=0.7,
            do_sample=True,
            top_p=0.9
        )

    result = tokenizer.decode(outputs[0], skip_special_tokens=True)

    # === Step 3: Save output to text file ===
    output_path = os.path.join(os.path.dirname(transcript_path), "TED_Talk.txt")
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(result)

    print(f"\n✅ Presentation outline saved to: {output_path}\n")
    print(result[:2000])  # print preview


if __name__ == "__main__":
    transcript_file = r"C:\Users\jueih\Documents\Intel_Assessment\data\video\Small-Accurate.txt"
    run_inference_from_local(model_path, transcript_file)
