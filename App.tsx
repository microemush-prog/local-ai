import React, { useState, useCallback, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatView from './components/ChatView';
import ActionInput from './components/ActionInput';
import DashboardView from './components/DashboardView';
import EmailView from './components/EmailView';
import CalendarView from './components/CalendarView';
import NotesView from './components/NotesView';
import SettingsView from './components/SettingsView';
import LoginView from './components/LoginView';
import { View, Message, Role, User } from './types';
import { getAiResponse, FilePayload } from './services/aiService';
import { JarvisIcon } from './components/icons/JarvisIcon';

const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onload = () => {
      const base64Data = (reader.result as string).split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = (error) => reject(error);
  });
};

// Simple JWT decoder
function decodeJwtResponse(token: string) {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
    } catch (error) {
        console.error("Invalid JWT token", error);
        return null;
    }
}


const DEFAULT_SYSTEM_PROMPT = "You are Jarvis, a helpful and slightly witty AI assistant. You run locally on the user's machine, so you are privacy-focused. Keep your responses concise and helpful. If the user provides an image, you can analyze it and answer questions about it.";

const INITIAL_MESSAGE: Message = {
  role: Role.ASSISTANT,
  content: "Hello! I'm Jarvis, your local AI assistant. How can I help you today?",
};

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [isChatPanelOpen, setIsChatPanelOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const savedMessages = localStorage.getItem('jarvis-chat-messages');
      return savedMessages ? JSON.parse(savedMessages) : [INITIAL_MESSAGE];
    } catch (error) {
      console.error("Failed to load messages from localStorage:", error);
      return [INITIAL_MESSAGE];
    }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [systemPrompt, setSystemPrompt] = useState<string>(() => {
      return localStorage.getItem('jarvis-system-prompt') || DEFAULT_SYSTEM_PROMPT;
  });
  const [accentColor, setAccentColor] = useState<string>(() => {
      return localStorage.getItem('jarvis-accent-color') || '60 130 246'; // Default blue
  });
  
  // Check for logged in user on component mount
  useEffect(() => {
    const storedUser = localStorage.getItem('jarvis-user');
    if (storedUser) {
        try {
            setCurrentUser(JSON.parse(storedUser));
        } catch(e) {
            console.error("Failed to parse user from localStorage", e);
            localStorage.removeItem('jarvis-user');
        }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('jarvis-accent-color', accentColor);
    document.documentElement.style.setProperty('--accent-color', accentColor);
  }, [accentColor]);


  useEffect(() => {
    try {
      localStorage.setItem('jarvis-chat-messages', JSON.stringify(messages));
    } catch (error) {
      console.error("Failed to save messages to localStorage:", error);
    }
  }, [messages]);
  
  useEffect(() => {
    try {
      localStorage.setItem('jarvis-system-prompt', systemPrompt);
    } catch (error) {
      console.error("Failed to save system prompt to localStorage:", error);
    }
  }, [systemPrompt]);

  const handleLoginSuccess = (credentialResponse: any) => {
    const decodedData = decodeJwtResponse(credentialResponse.credential);
    if(decodedData) {
        const user: User = {
            sub: decodedData.sub,
            name: decodedData.name,
            email: decodedData.email,
            picture: decodedData.picture,
        };
        setCurrentUser(user);
        localStorage.setItem('jarvis-user', JSON.stringify(user));
    } else {
        console.error("Login failed: Could not decode token.");
    }
  };

  const handleLogout = () => {
    if ((window as any).google?.accounts?.id) {
        (window as any).google.accounts.id.disableAutoSelect();
    }
    setCurrentUser(null);
    localStorage.removeItem('jarvis-user');
  };


  const handleSendMessage = useCallback(async (text: string, file?: File | null) => {
    if (isLoading) return;

    const userMessage: Message = { role: Role.USER, content: text };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    let filePayload: FilePayload | undefined = undefined;
    if (file) {
      try {
        const base64Data = await blobToBase64(file);
        filePayload = {
          inlineData: {
            data: base64Data,
            mimeType: file.type,
          }
        };
      } catch(error) {
        console.error("Failed to read file:", error);
        const errorMessage: Message = {
            role: Role.ASSISTANT,
            content: "Sorry, I couldn't read the attached file. Please try again.",
        };
        setMessages(prev => [...prev, errorMessage]);
        setIsLoading(false);
        return;
      }
    }


    try {
      const aiResponse = await getAiResponse(text, filePayload, systemPrompt);
      const assistantMessage: Message = { role: Role.ASSISTANT, content: aiResponse };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Failed to get AI response:", error);
      const errorMessage: Message = {
        role: Role.ASSISTANT,
        content: "Sorry, I encountered an error. Please try again.",
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, systemPrompt]);
  
  const handleClearHistory = () => {
    setMessages([INITIAL_MESSAGE]);
    try {
      localStorage.removeItem('jarvis-chat-messages');
    } catch (error) {
      console.error("Failed to clear chat history from localStorage:", error);
    }
  };


  const renderView = () => {
    if (!currentUser) return null; // Should not happen if App is rendered
    switch (currentView) {
      case View.DASHBOARD:
        return <DashboardView setCurrentView={setCurrentView} user={currentUser} />;
      case View.EMAIL:
        return <EmailView user={currentUser} />;
      case View.CALENDAR:
        return <CalendarView />;
      case View.NOTES:
        return <NotesView />;
      case View.SETTINGS:
        return <SettingsView 
                  user={currentUser}
                  systemPrompt={systemPrompt}
                  onSystemPromptChange={setSystemPrompt}
                  onClearHistory={handleClearHistory}
                  accentColor={accentColor}
                  onAccentColorChange={setAccentColor}
                />;
      default:
        return <DashboardView setCurrentView={setCurrentView} user={currentUser}/>;
    }
  };
  
  if (!currentUser) {
    return <LoginView onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="h-screen w-screen bg-gray-900 text-white flex overflow-hidden font-sans">
       <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900/90 to-black/80"></div>
       <Sidebar 
          user={currentUser}
          onLogout={handleLogout}
          currentView={currentView} 
          setCurrentView={setCurrentView} 
          isChatOpen={isChatPanelOpen}
          toggleChat={() => setIsChatPanelOpen(prev => !prev)}
        />
       <main className="flex-1 flex flex-col relative overflow-y-auto">
          {renderView()}
       </main>
       {isChatPanelOpen && (
         <aside className="w-[400px] flex-shrink-0 flex flex-col bg-gray-900/70 border-l border-gray-700/50">
            <div className="flex items-center p-4 border-b border-gray-700/50 flex-shrink-0">
               <JarvisIcon className="h-6 w-6 text-[rgb(var(--accent-color))]" />
               <h2 className="ml-3 text-lg font-semibold text-gray-200">Jarvis Chat</h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
               <ChatView messages={messages} isLoading={isLoading} />
            </div>
            <div className="p-4 border-t border-gray-700/50 flex-shrink-0">
               <ActionInput onSendMessage={handleSendMessage} isLoading={isLoading} />
            </div>
         </aside>
       )}
    </div>
  );
}

export default App;
