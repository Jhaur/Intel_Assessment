import os
import time
import torch
import whisper

class WhisperTranscriber:
    def __init__(self, model_size="small"):
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        print(f"--- WhisperTranscriber Initialized ---")
        print(f"Using device: {self.device}")

        try:
            print(f"Loading Whisper model '{model_size}'... (This may take a moment)")
            self.model = whisper.load_model(model_size, device=self.device)
            print("✅ Model loaded successfully.")
        except Exception as e:
            print(f"❌ Error loading Whisper model: {e}")
            self.model = None

    def transcribe(self, video_path: str, save_dir="data/transcripts") -> str | None:
        """Transcribe audio/video file into text using Whisper and cache the transcript."""

        if not self.model:
            print("❌ Model not loaded. Cannot transcribe.")
            return None

        if not os.path.exists(video_path):
            print(f"❌ Video file not found at '{video_path}'")
            return None

        os.makedirs(save_dir, exist_ok=True)
        file_name = os.path.basename(video_path)
        print(f"\n🎬 Processing video: {file_name}")

        start_time = time.time()

        try:
            # Transcribe with fp16=False for stability
            result = self.model.transcribe(video_path, fp16=False)
            transcript_text = result["text"]

            end_time = time.time()
            latency = end_time - start_time

            # --- Save transcript to data/transcripts ---
            output_path = os.path.join(save_dir, file_name.replace(".", "_") + "_transcript.txt")
            with open(output_path, "w", encoding="utf-8") as f:
                f.write(transcript_text)
                f.write(f"\n\n---\n⏱️ Transcription Time: {latency:.2f} seconds")

            print(f"✅ Transcription complete. Saved to: {output_path}")
            print(f"⏱️ Processing Time: {latency:.2f} seconds")

            # --- Save active transcript to cache for follow-up queries ---
            cache_dir = os.path.join(os.path.dirname(__file__), "outputs_cache")
            os.makedirs(cache_dir, exist_ok=True)

            active_cache_path = os.path.join(cache_dir, "transcript.txt")
            with open(active_cache_path, "w", encoding="utf-8") as cache_file:
                cache_file.write(transcript_text)

            print(f"🧠 Active transcript cached at: {active_cache_path}")

            return transcript_text

        except Exception as e:
            print(f"❌ An error occurred during transcription: {e}")
            return None


