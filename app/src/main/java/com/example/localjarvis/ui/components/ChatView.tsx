import React, { useRef, useEffect } from 'react';
import { Message } from '../../types';
import ChatMessage from './Message';

interface ChatViewProps {
  messages: Message[];
  isLoading: boolean;
}

const ChatView: React.FC<ChatViewProps> = ({ messages }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    // The parent container in App.tsx now handles scrolling and padding.
    // This component just renders the list of messages.
    <div className="space-y-6">
      {messages.map((msg, index) => (
        <ChatMessage key={index} message={msg} />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatView;