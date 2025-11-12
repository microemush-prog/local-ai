import React from 'react';
import { UserIcon } from '../res/drawable/UserIcon';
import { ArrowLeftIcon } from '../res/drawable/ArrowLeftIcon';
import { ReplyIcon } from '../res/drawable/ReplyIcon';
import { SnoozeIcon } from '../res/drawable/SnoozeIcon';
import { Email } from '../../types';

interface EmailReadingPaneProps {
  email: Email | null;
  onClose: () => void;
  onReply: (email: Email) => void;
  onSnooze: (id: number) => void;
}

const EmailReadingPane: React.FC<EmailReadingPaneProps> = ({ email, onClose, onReply, onSnooze }) => {
  if (!email) {
    return (
      <div className="hidden md:flex items-center justify-center h-full bg-gray-800/50 rounded-lg">
        <div className="text-center text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
          <h3 className="mt-2 text-sm font-medium text-gray-300">Select an item to read</h3>
          <p className="mt-1 text-sm text-gray-500">Nothing is selected.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800/50 rounded-lg h-full flex flex-col">
      <div className="flex-shrink-0 p-4 border-b border-gray-700/50 space-y-4">
        <button onClick={onClose} className="md:hidden flex items-center gap-2 text-sm text-[rgb(var(--accent-color))] hover:underline">
          <ArrowLeftIcon className="h-4 w-4" />
          Back to Inbox
        </button>
        <div className="flex items-start justify-between gap-4">
            <h2 className="flex-1 text-xl lg:text-2xl font-bold text-white leading-tight">{email.subject}</h2>
            <div className="flex-shrink-0 flex items-center gap-2">
              {email.status === 'inbox' && (
                <button 
                  onClick={() => onSnooze(email.id)}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-gray-200 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <SnoozeIcon className="h-4 w-4" />
                </button>
              )}
              <button 
                onClick={() => onReply(email)}
                className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-gray-200 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
              >
                <ReplyIcon className="h-4 w-4" />
                <span>Reply</span>
              </button>
            </div>
        </div>
      </div>

      <div className="flex-shrink-0 p-4 flex items-center gap-4">
        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-600 flex items-center justify-center">
            <UserIcon className="h-6 w-6 text-gray-300"/>
        </div>
        <div className="text-sm">
            <p className="font-semibold text-gray-200">{email.sender}</p>
            <p className="text-gray-400">to {email.recipient}</p>
        </div>
        <div className="ml-auto text-sm text-gray-400">
            {email.time}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 lg:p-6 text-gray-300 leading-relaxed">
        <p className="whitespace-pre-wrap">{email.body}</p>
      </div>
    </div>
  );
};

export default EmailReadingPane;