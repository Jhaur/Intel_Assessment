import whisper
import os
import time
import torch

class WhisperTranscriber:

    def __init__(self, model_size="small"):

        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        print(f"--- WhisperTranscriber Initialized ---")
        print(f"Using device: {self.device}")
        
        try:
            print(f"Loading Whisper model '{model_size}'... (This may take a moment)")
            self.model = whisper.load_model(model_size, device=self.device)
            print("Model loaded successfully.")
        except Exception as e:
            print(f"Error loading Whisper model: {e}")
            self.model = None

    def transcribe(self, video_path: str) -> str | None:

        if not self.model:
            print("Model not loaded. Cannot transcribe.")
            return None
            
        if not os.path.exists(video_path):
            print(f"Error: Video file not found at '{video_path}'")
            return None

        print(f"\n🎬 Processing video: {os.path.basename(video_path)}")
        start_time = time.time()

        try:
            # FIX: Set fp16=False to prevent 'nan' errors on certain GPUs.
            # While fp16 is faster, fp32 is more stable and reliable.
            result = self.model.transcribe(video_path, fp16=False)
            transcript_text = result["text"]
            
            # Measure latency
            end_time = time.time()
            latency = end_time - start_time

            # Save transcript to a file
            output_path = os.path.splitext(video_path)[0] + "_transcript.txt"
            with open(output_path, "w", encoding="utf-8") as f:
                f.write(transcript_text)
                f.write(f"\n\n---")
                f.write(f"\n⏱️ Transcription Time: {latency:.2f} seconds")
            
            print(f"✅ Transcription complete. Saved to: {output_path}")
            print(f"⏱️ Processing Time: {latency:.2f} seconds")

            return transcript_text

        except Exception as e:
            print(f"An error occurred during transcription: {e}")
            return None

# --- Example Usage ---
if __name__ == "__main__":

    transcriber = WhisperTranscriber(model_size="small")

    video_file = r"C:\Users\jueih\Documents\Intel_Assessment\data\video\Matrices Notation.mp4"
    
    if transcriber.model:
        transcript = transcriber.transcribe(video_file)
        if transcript:
            print("\n🗣️ Returned Transcript Preview:")
            # Print the transcrpt in full
            print(transcript)


# import whisper
# import os
# import time

# # === Load Whisper model ===
# model = whisper.load_model("small", device="cuda")  # Lightweight and stable on CPU

# # === Path to video ===
# video_path = r"C:\Users\jueih\Documents\Intel_Assessment\data\video\Matrices Notation.mp4"

# # === Start processing ===
# print("🎬 Processing video... please wait")
# start_time = time.time()  # Start timer

# result = model.transcribe(video_path, fp16=False)

# # === Measure latency ===
# end_time = time.time()
# latency = end_time - start_time

# # === Save transcript ===
# output_path = os.path.splitext(video_path)[0] + "_transcript.txt"
# with open(output_path, "w", encoding="utf-8") as f:
#     f.write(result["text"])
#     f.write(f"\n\n⏱️ Latency: {latency:.2f} seconds")

# # === Display result ===
# print(f"✅ Transcription complete. Saved to: {output_path}")
# print("🗣️ Transcript:")
# print(result["text"])
# print(f"\n⏱️ Processing Time: {latency:.2f} seconds")

# Limitations:
# No music detected but quite accurate.