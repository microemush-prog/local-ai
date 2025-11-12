import React from 'react';
import { Message, Role } from '../../types';
import { JarvisIcon } from '../res/drawable/JarvisIcon';
import { UserIcon } from '../res/drawable/UserIcon';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isAssistant = message.role === Role.ASSISTANT;

  return (
    <div className={`flex items-start gap-4 ${isAssistant ? '' : 'flex-row-reverse'}`}>
      <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ${isAssistant ? 'bg-[rgb(var(--accent-color)/0.3)]' : 'bg-gray-600'}`}>
        {isAssistant ? <JarvisIcon className="h-6 w-6 text-[rgb(var(--accent-color))]" /> : <UserIcon className="h-6 w-6 text-gray-200" />}
      </div>
      <div className={`max-w-xl p-4 rounded-xl shadow-md ${isAssistant ? 'bg-gray-700/50 text-gray-200' : 'bg-[rgb(var(--accent-color))] text-white'}`}>
        <p className="text-sm md:text-base whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
};

export default ChatMessage;