import React, { useState, useEffect, useRef } from "react";
import {
  AppBar, Toolbar, Drawer, List, ListItem, ListItemText,
  IconButton, TextField, Button, Box, Typography, Paper,
  CircularProgress
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SendIcon from "@mui/icons-material/Send";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

const API_URL = "http://localhost:8000";

export default function ChatApp() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [contextSummary, setContextSummary] = useState("");
  const [activeTopics, setActiveTopics] = useState([]);
  const [uploadError, setUploadError] = useState(null);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  // Fetch all sessions on mount
  const fetchSessions = async () => {
    try {
      const res = await fetch(`${API_URL}/chat/sessions`);
      const data = await res.json();
      setSessions(Object.keys(data || {}));
      if (selectedSession && data[selectedSession]) {
        setMessages(data[selectedSession].messages || []);
      }
    } catch (err) {
      console.error("Error fetching sessions:", err);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const createNewSession = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/chat/new_session`, { method: "POST" });
      const data = await res.json();
      setSelectedSession(data.session_id);
      setSessions(prev => [...prev, data.session_id]);
      setMessages([]);
      setContextSummary("");
      setActiveTopics([]);
    } catch (err) {
      console.error("Error creating session:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadSlides = async (sessionId) => {
    try {
      window.location.href = `${API_URL}/download/${sessionId}/slides.pptx`;
    } catch (err) {
      console.error("Error downloading slides:", err);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || !selectedSession || loading) return;

    const userMsg = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const formData = new FormData();
    formData.append("session_id", selectedSession);
    formData.append("user_input", input);

    try {
      const res = await fetch(`${API_URL}/chat/send_message`, {
        method: "POST",
        body: formData,
      });
      
      if (!res.ok) {
        throw new Error(await res.text());
      }
      
      const data = await res.json();
      setMessages(data.session?.messages || []);
      if (data.context) {
        setContextSummary(data.context);
      }
    } catch (err) {
      console.error("Error sending message:", err);
      setMessages(prev => [...prev, {
        role: "assistant",
        content: `Error: ${err.message}`
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !selectedSession) return;

    setUploadError(null);
    setLoading(true);

    // Add upload message to chat
    const userMsg = { role: "user", content: `Uploading file: ${file.name}...` };
    setMessages(prev => [...prev, userMsg]);

    const formData = new FormData();
    formData.append("session_id", selectedSession);
    formData.append("file", file);

    try {
      const res = await fetch(`${API_URL}/chat/send_message`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      const data = await res.json();
      setMessages(data.session?.messages || []);
      if (data.context) {
        setContextSummary(data.context);
      }
    } catch (err) {
      console.error("Error uploading file:", err);
      setUploadError(err.message);
      setMessages(prev => [...prev, {
        role: "assistant",
        content: `Error uploading file: ${err.message}`
      }]);
    } finally {
      setLoading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = ""; // Reset file input
      }
    }
  };

  // Keep chat auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 250, p: 2 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>Chat Sessions</Typography>
          <Button
            fullWidth
            variant="contained"
            sx={{ mb: 2 }}
            onClick={createNewSession}
            disabled={loading}
          >
            New Chat
          </Button>
          <List>
            {sessions.map((session) => (
              <ListItem
                button
                key={session}
                selected={session === selectedSession}
                onClick={async () => {
                  setSelectedSession(session);
                  const res = await fetch(`${API_URL}/chat/sessions`);
                  const data = await res.json();
                  setMessages(data[session]?.messages || []);
                }}
              >
                <ListItemText primary={`Session ${session}`} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      {/* Main Chat Area */}
      <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        <AppBar position="static" sx={{ backgroundColor: "#396cd8" }}>
          <Toolbar>
            <IconButton color="inherit" edge="start" onClick={() => setDrawerOpen(true)}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Multimodal Chat Interface
            </Typography>
          </Toolbar>
        </AppBar>

        {/* Messages */}
        <Box sx={{ 
          flexGrow: 1, 
          overflowY: "auto", 
          p: 2, 
          backgroundColor: "#f6f6f6",
          display: "flex",
          flexDirection: "column"
        }}>
          {Array.isArray(messages) && messages.length > 0 ? (
            messages.map((msg, i) => (
              <Paper
                key={i}
                sx={{
                  p: 1.5,
                  m: 1,
                  maxWidth: "75%",
                  alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                  backgroundColor: msg.role === "user" ? "#d0e1ff" : "#ffffff",
                  borderRadius: "12px",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                }}
              >
                {typeof msg.content === 'string' ? (
                  <Typography>{msg.content}</Typography>
                ) : (
                  <Box>
                    <Typography>{msg.content.message}</Typography>
                    {msg.content.pptx_path && (
                      <Button
                        startIcon={<CloudDownloadIcon />}
                        onClick={() => handleDownloadSlides(selectedSession)}
                        variant="outlined"
                        size="small"
                        sx={{ mt: 1 }}
                      >
                        Download Presentation
                      </Button>
                    )}
                  </Box>
                )}
                {msg.role === "user" && msg.content.startsWith && msg.content.startsWith("Uploading file:") && loading && (
                  <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
                    <CircularProgress size={16} sx={{ mr: 1 }} />
                    <Typography variant="caption" color="text.secondary">
                      Processing...
                    </Typography>
                  </Box>
                )}
              </Paper>
            ))
          ) : (
            <Box sx={{ textAlign: "center", mt: 4 }}>
              <Typography color="text.secondary">
                {selectedSession ? "No messages yet" : "Select or create a session to start chatting"}
              </Typography>
            </Box>
          )}
          <div ref={messagesEndRef} />
        </Box>

        {/* Input Area */}
        <Box sx={{ p: 2, backgroundColor: "#ffffff" }}>
          {uploadError && (
            <Typography color="error" variant="caption" sx={{ mb: 1, display: "block" }}>
              {uploadError}
            </Typography>
          )}
          
          <Box sx={{ display: "flex", gap: 1, alignItems: "flex-end" }}>
            <TextField
              fullWidth
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
              placeholder={selectedSession ? "Type your message..." : "Select a session to start chatting"}
              disabled={!selectedSession || loading}
              multiline
              maxRows={4}
              size="small"
            />
            
            {/* File Upload */}
            <input
              ref={fileInputRef}
              accept=".txt,.pdf,.png,.jpg,.jpeg,.mp4,.wav"
              id="file-upload"
              type="file"
              style={{ display: "none" }}
              onChange={handleFileUpload}
              disabled={!selectedSession || loading}
            />
            <label htmlFor="file-upload">
              <IconButton
                component="span"
                disabled={!selectedSession || loading}
                color="primary"
                sx={{ 
                  backgroundColor: theme => theme.palette.grey[100],
                  '&:hover': {
                    backgroundColor: theme => theme.palette.grey[200],
                  }
                }}
              >
                <AttachFileIcon />
              </IconButton>
            </label>
            
            <Button
              variant="contained"
              onClick={handleSend}
              disabled={!selectedSession || loading || !input.trim()}
              endIcon={<SendIcon />}
            >
              Send
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}