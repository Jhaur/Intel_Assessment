import json, os
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM, AutoModelForCausalLM, pipeline
import openvino_genai as ov_genai

class MemoryManager:
    def __init__(self, t5_model_path, qwen_model_path, memory_file="conversation_memory.json"):
        self.memory_file = memory_file

        # # --- Fast memory summarization ---
        # print("🧠 Loading T5 summarizer model...")
        # self.t5_tokenizer = AutoTokenizer.from_pretrained(t5_model_path)
        # self.t5_model = AutoModelForSeq2SeqLM.from_pretrained(t5_model_path)
        # self.fast_summarizer = pipeline(
        #     "text2text-generation",
        #     model=self.t5_model,
        #     tokenizer=self.t5_tokenizer,
        #     max_new_tokens=256,   # smaller, fast inference
        #     do_sample=False
        # )

        # --- High-quality slides summarization (Qwen2.5 OpenVINO) ---
        print("🧠 Loading OpenVINO Qwen2.5 model...")
        self.qwen_pipe = ov_genai.LLMPipeline(qwen_model_path, "CPU")
        self.qwen_tokenizer = self.qwen_pipe.get_tokenizer()
        self.qwen_tokenizer.set_chat_template(self.qwen_tokenizer.chat_template)
        print("✅ Both models loaded successfully!")

        # Initialize memory
        self.memory = self.load_memory()

    def load_memory(self):
        if os.path.exists(self.memory_file):
            try:
                with open(self.memory_file, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    # Ensure data structure is valid
                    if not isinstance(data, dict):
                        data = {}
                    if "chat_memory" not in data:
                        data["chat_memory"] = []
                    if "session_summaries" not in data:
                        data["session_summaries"] = []
                    
                    # Ensure all records have required fields
                    for msg in data["chat_memory"]:
                        if not isinstance(msg, dict):
                            continue
                        # Add missing fields with default values
                        msg["session_id"] = msg.get("session_id")
                        msg["user_input"] = msg.get("user_input", "")
                        msg["assistant_response"] = msg.get("assistant_response", "")
                        msg["summary"] = msg.get("summary", "")
                        msg["type"] = msg.get("type", "text")
                    
                    return data
            except json.JSONDecodeError:
                print("⚠️ Memory file is empty or corrupted, reinitializing...")
            except Exception as e:
                print(f"⚠️ Error loading memory: {e}")

        return {"chat_memory": [], "session_summaries": []}

    def save_memory(self, memory_data=None):
        if memory_data is None:
            memory_data = self.memory
        with open(self.memory_file, "w", encoding="utf-8") as f:
            json.dump(memory_data, f, ensure_ascii=False, indent=2)
        print("💾 Memory saved successfully.")
        
    def get_recent_history(self, n=3):
        """Get the n most recent exchanges from memory"""
        return self.memory["chat_memory"][-n:]
    
    def process_chat(self, query, context=None):
        """Process chat query with context using Qwen model"""
        try:
            # For normal chat, continue with LLM processing
            # Build context string from recent history
            context_str = ""
            if context:
                for exchange in context:
                    if exchange.get("user_input"):
                        context_str += f"User: {exchange['user_input']}\n"
                    if exchange.get("assistant_response"):
                        context_str += f"Assistant: {exchange['assistant_response']}\n"
            
            # Build prompt as a single string for generate() method
            prompt = ""
            if context_str:
                prompt += f"Previous conversation:\n{context_str}\n\n"
            prompt += f"User: {query}\nAssistant: "

            # Generate response with OpenVINO model
            response = self.qwen_pipe.generate(prompt, max_new_tokens=512, temperature=0.7, top_p=0.9)
            
            # Return the generated response
            return response
            
        except Exception as e:
            print(f"⚠️ Chat processing error: {e}")
            return f"I apologize, but I encountered an error: {str(e)}"
            
    def summarize_history(self, history):
        """Summarize chat history entries"""
        try:
            # Build history text
            history_text = ""
            for entry in history:
                if entry.get("user_input"):
                    history_text += f"User: {entry['user_input']}\n"
                if entry.get("assistant_response"):
                    history_text += f"Assistant: {entry['assistant_response']}\n"
                history_text += "---\n"
            
            # Create summary prompt as a single string
            prompt = f"Summarize the following conversation history concisely:\n\n{history_text}\nSummary:"
            
            # Generate summary
            response = self.qwen_pipe.generate(prompt, max_new_tokens=256, temperature=0.7, top_p=0.9)
            
            return response
            
        except Exception as e:
            print(f"⚠️ History summarization error: {e}")
            return f"I apologize, but I encountered an error summarizing the history: {str(e)}"

    # --- Store user input + summary using enhanced memory ---
    def summarize_and_store(self, user_input, session_id=None, assistant_response=None):
        # Create summary of the exchange
        exchange_text = user_input
        if assistant_response:
            exchange_text += f"\nAssistant: {assistant_response}"
        
        try:
            summary = self.summarize_fast(exchange_text)
        except Exception as e:
            print(f"⚠️ Error generating summary: {e}")
            summary = exchange_text[:200] + "..."  # Fallback to truncated text
        
        # Ensure session_id is always a string or None
        if session_id:
            session_id = str(session_id)
        
        # Store the exchange with enhanced context and guaranteed fields
        exchange = {
            "timestamp": "",  # Could add actual timestamp if needed
            "user_input": user_input or "",
            "assistant_response": assistant_response or "",
            "summary": summary or "",
            "session_id": session_id,
            "type": "file" if "mp4" in user_input or "video" in user_input.lower() else "text"
        }
        
        self.memory["chat_memory"].append(exchange)
        self.save_memory()
        return summary

    # --- Summarize using T5 (fast) ---
    def summarize_fast(self, text):
        prompt = (
            "Summarize the following text in a third-person point of view, "
            "Can be few sentences but keep it concise and suitable for mind refreshing:\n\n"
        )
        full_prompt = prompt + text

        response = self.qwen_pipe.generate(full_prompt, max_length=1024, temperature=0.7, top_p=0.9)
        return response

        # return self.fast_summarizer(full_prompt)[0]["generated_text"]

    # --- Summarize using Qwen (slides / high-quality) ---
    def summarize_slides(self, text, max_length=2048):
        """Convert input text into a well-structured presentation format"""
        if not text or not text.strip():
            return "Error: No text provided for summarization"

        try:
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
                {text}
                ---
                """
            result = self.qwen_pipe.generate(
                prompt, 
                max_new_tokens=max_length,
                temperature=0.7,
                do_sample=True,
                top_p=0.9
            )
            return result.strip()
        except Exception as e:
            error_msg = f"Error during slide summarization: {str(e)}"
            print(f"❌ {error_msg}")
            return error_msg

    def get_session_context(self, session_id, limit=5):
        """Get relevant context for a session"""
        if not session_id:
            return ""
            
        # Get recent messages for this session with safe session_id check
        session_messages = [
            msg for msg in self.memory["chat_memory"]
            if msg.get("session_id") == session_id  # Using get() to safely check for session_id
        ]
        
        if not session_messages:
            return ""
            
        # Get the most recent messages
        recent_messages = session_messages[-limit:]
        
        # Create a summary of recent context
        summaries = []
        for msg in recent_messages:
            if msg.get("summary"):
                summaries.append(msg["summary"])
        
        if not summaries:
            return ""
            
        # Create a concise context summary
        context_text = "\n- ".join(summaries)
        prompt = f"Create a brief summary of the recent conversation context:\n{context_text}"
        
        try:
            context_summary = self.qwen_pipe.generate(
                prompt, 
                max_new_tokens=512, 
                temperature=0.3,
                do_sample=True,
                top_p=0.9
            )
            return context_summary
        except Exception as e:
            print(f"⚠️ Error generating context summary: {e}")
            return "Previous conversation context available"

    def summarize_history(self, n=5):
        """Use Qwen model to generate a user-friendly summary of the last n records."""
        chat_records = self.memory.get("chat_memory", [])
        if not chat_records:
            return "I couldn't find any previous chat records."

        # Get last n records
        recent_records = chat_records[-5:]
        joined_text = "\n".join(
            [f"User said: {item['user_input']}\nSummary: {item['summary']}" for item in recent_records]
        )

        prompt = f"""
        You are a helpful assistant. Summarize the following chat history into a natural short paragraph.
        Highlight what was discussed, any actions performed, and what the user wanted to achieve.

        Chat History:
        {joined_text}

        Summary:
        """

        # Generate with Qwen model
        response = self.qwen_pipe.generate(prompt, max_length=1024, temperature=0.7, top_p=0.9)

        # Optional: trim model’s “Summary:” prefix if Qwen echoes it
        if response.lower().startswith("summary:"):
            response = response.split(":", 1)[1].strip()

        return response