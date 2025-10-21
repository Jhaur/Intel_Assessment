import { useState, useEffect } from 'react';
import { Container, Box, Typography, Button, Paper, Drawer, List, ListItem, ListItemText, Divider } from '@mui/material';
import ChatWindow from './components/ChatWindow';
import InputBar from './components/InputBar';
import FileUpload from './components/FileUpload';
import { chatClient } from './services/chatClient';
import AddIcon from '@mui/icons-material/Add';
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [sessionActive, setSessionActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState(null);

  const handleSendMessage = async (text) => {
    const newMessage = {
      text,
      sender: 'user',
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, newMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await chatClient.sendMessage(text);
      if (response.success) {
        const botResponse = {
          text: response.text,
          sender: 'bot',
          timestamp: new Date().toISOString()
        };
        setMessages(prev => [...prev, botResponse]);
      } else {
        setError('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setError('Failed to send message: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const startNewSession = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await chatClient.startSession();
      if (response.success) {
        const newSession = {
          id: response.session_id,
          timestamp: new Date(),
          messages: []
        };
        setSessions(prev => [...prev, newSession]);
        setCurrentSessionId(response.session_id);
        setSessionActive(true);
        setMessages([]);
      } else {
        setError('Failed to start session');
      }
    } catch (error) {
      console.error('Error starting session:', error);
      setError('Failed to start session: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const switchSession = (sessionId) => {
    const session = sessions.find(s => s.id === sessionId);
    if (session) {
      setCurrentSessionId(sessionId);
      setMessages(session.messages);
      setSessionActive(true);
    }
  };

  const handleFileSelect = async (file) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const fileMessage = {
        text: `Uploading file: ${file.name}`,
        sender: 'user',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, fileMessage]);
      
      const response = await chatClient.uploadFile(file);
      
      if (response.success) {
        const botResponse = {
          text: `File uploaded successfully: ${file.name}`,
          sender: 'bot',
          timestamp: new Date().toISOString()
        };
        setMessages(prev => [...prev, botResponse]);
      } else {
        setError('Failed to upload file');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      setError('Failed to upload file: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // This function definition was duplicated, removing the second one

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {/* Sessions Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: 240,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 240,
            boxSizing: 'border-box',
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Button
            fullWidth
            variant="contained"
            startIcon={<AddIcon />}
            onClick={startNewSession}
          >
            New Chat
          </Button>
        </Box>
        <Divider />
        <List>
          {sessions.map((session) => (
            <ListItem 
              key={session.id} 
              button 
              selected={session.id === currentSessionId}
              onClick={() => switchSession(session.id)}
            >
              <ListItemText 
                primary={`Chat ${session.id.substring(0, 8)}...`}
                secondary={new Date(session.timestamp).toLocaleString()} 
              />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Paper elevation={3} sx={{ p: 3, borderRadius: '15px', height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Typography variant="h4" gutterBottom sx={{ textAlign: 'center', mb: 3 }}>
            Intel Assessment Chatbot
          </Typography>

          {error && (
            <Paper 
              elevation={0} 
              sx={{ 
                bgcolor: '#ffebee', 
                color: '#c62828', 
                p: 2, 
                mb: 2,
                borderRadius: '10px'
              }}
            >
              <Typography>{error}</Typography>
            </Paper>
          )}
          
          {!sessionActive ? (
            <Box sx={{ textAlign: 'center' }}>
              <Button 
                variant="contained" 
                onClick={startNewSession}
                sx={{ 
                  mt: 2,
                  borderRadius: '25px',
                  padding: '10px 30px'
                }}
              >
                Start New Session
              </Button>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <ChatWindow messages={messages} />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <FileUpload onFileSelect={handleFileSelect} disabled={isLoading} />
              </Box>
              <InputBar onSendMessage={handleSendMessage} disabled={isLoading} />
            </Box>
          )}
        </Paper>
      </Box>
    </Box>
  );
}

export default App;
