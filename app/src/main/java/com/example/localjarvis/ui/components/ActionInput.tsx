import React, { useState, useCallback, useRef } from 'react';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import { SendIcon } from '../res/drawable/SendIcon';
import { MicrophoneIcon } from '../res/drawable/MicrophoneIcon';
import { PaperclipIcon } from '../res/drawable/PaperclipIcon';
import { XCircleIcon } from '../res/drawable/XCircleIcon';

interface ActionInputProps {
  onSendMessage: (text: string, file?: File | null) => void;
  isLoading: boolean;
}

const ActionInput: React.FC<ActionInputProps> = ({ onSendMessage, isLoading }) => {
  const [inputValue, setInputValue] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTranscript = useCallback((transcript: string) => {
    setInputValue(transcript);
  }, []);

  const { isListening, startListening, hasSpeechRecognition } = useSpeechRecognition(handleTranscript);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() || file) {
      onSendMessage(inputValue, file);
      setInputValue('');
      setFile(null);
      setFilePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = ''; // Reset file input
      }
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
        setFile(selectedFile);
        if (selectedFile.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFilePreview(reader.result as string);
            };
            reader.readAsDataURL(selectedFile);
        } else {
             setFilePreview(null); // No preview for non-images
        }
    }
  };
  
  const handleRemoveFile = () => {
    setFile(null);
    setFilePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {file && (
        <div className="relative bg-gray-800/70 border border-gray-700/50 rounded-lg overflow-hidden animate-fade-in max-w-sm mx-auto">
            {filePreview ? (
                <img src={filePreview} alt="Preview" className="w-full h-32 object-cover" />
            ) : (
                <div className="h-32 bg-gray-700/50 flex items-center justify-center">
                    <PaperclipIcon className="h-10 w-10 text-gray-500" />
                </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                <div className="flex justify-between items-center">
                    <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{file.name}</p>
                        <p className="text-xs text-gray-300">{(file.size / 1024).toFixed(2)} KB</p>
                    </div>
                    <button onClick={handleRemoveFile} type="button" className="p-1.5 bg-black/30 rounded-full text-gray-300 hover:text-white hover:bg-black/50 transition-colors flex-shrink-0">
                        <XCircleIcon className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 md:gap-4">
         <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*,application/pdf,.txt,.md"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading || isListening}
          className="flex-shrink-0 h-12 w-12 rounded-full flex items-center justify-center bg-gray-700 hover:bg-gray-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Attach file"
        >
          <PaperclipIcon className="h-6 w-6 text-white" />
        </button>

        {hasSpeechRecognition && (
          <button
            type="button"
            onClick={startListening}
            disabled={isLoading || isListening}
            className={`flex-shrink-0 h-12 w-12 rounded-full flex items-center justify-center transition-colors duration-200 ${
              isListening ? 'bg-red-500 animate-pulse' : 'bg-gray-700 hover:bg-gray-600'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
            aria-label="Use voice input"
          >
            <MicrophoneIcon className="h-6 w-6 text-white" />
          </button>
        )}
        <div className="relative flex-1">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask Jarvis anything..."
            disabled={isLoading}
            className="w-full h-12 px-4 pr-14 bg-gray-700/80 border border-gray-600 rounded-full focus:ring-2 focus:ring-[rgb(var(--accent-color))] focus:outline-none text-white placeholder-gray-400 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || (!inputValue.trim() && !file)}
            className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 bg-[rgb(var(--accent-color))] rounded-full flex items-center justify-center hover:bg-[rgb(var(--accent-color)/0.9)] transition-colors duration-200 disabled:bg-gray-500 disabled:cursor-not-allowed"
            aria-label="Send message"
          >
            <SendIcon className="h-5 w-5 text-white" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ActionInput;