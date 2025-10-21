const BASE_URL = "http://localhost:8000"; // FastAPI default port

export const chatClient = {
  async startSession() {
    try {
      const response = await fetch(`${BASE_URL}/chat/new_session`, {
        method: "POST",
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("Error starting session:", error);
      throw error;
    }
  },

  async sendMessage(text, session_id) {
    try {
      const formData = new FormData();
      formData.append("session_id", session_id);
      formData.append("user_input", text);

      const response = await fetch(`${BASE_URL}/chat/send_message`, {
        method: "POST",
        body: formData,
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      
      // Add enhanced context to the response
      return {
        ...data,
        hasContext: !!data.context,
        contextSummary: data.context || "",
        keyPoints: data.session?.keyPoints || [],
        activeTopics: data.session?.activeTopics || []
      };
    } catch (error) {
      console.error("Error sending message:", error);
      throw error;
    }
  },

  async uploadFile(file, session_id) {
    try {
      const formData = new FormData();
      formData.append("session_id", session_id);
      formData.append("file", file);

      const response = await fetch(`${BASE_URL}/chat/send_message`, {
        method: "POST",
        body: formData,
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("Error uploading file:", error);
      throw error;
    }
  },

  async getSessions() {
    try {
      const response = await fetch(`${BASE_URL}/chat/sessions`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("Error fetching sessions:", error);
      throw error;
    }
  }
};
