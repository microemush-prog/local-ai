import React, { useState, useEffect } from 'react';
import { getAiResponse } from '../../services/aiService';
import { CloseIcon } from '../res/drawable/CloseIcon';
import { JarvisIcon } from '../res/drawable/JarvisIcon';
import { EmailComposeData, InitialComposeData } from '../../types';

interface ComposeEmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSend: (data: EmailComposeData) => void;
  onSaveDraft: (data: EmailComposeData) => void;
  initialData?: InitialComposeData;
}

const ComposeEmailModal: React.FC<ComposeEmailModalProps> = ({ isOpen, onClose, onSend, onSaveDraft, initialData }) => {
  const [formData, setFormData] = useState<EmailComposeData>({
    recipient: '',
    subject: '',
    body: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (isOpen && initialData?.email) {
      const { email, type } = initialData;
      let bodyContent = email.body || '';

      if (type === 'reply' && email.body) {
          const originalSender = email.from || 'Original Sender';
          bodyContent = `\n\n\nOn ${new Date().toLocaleString()}, ${originalSender} wrote:\n> ${email.body.split('\n').join('\n> ')}`;
      }

      setFormData({
        id: email.id,
        from: email.from,
        recipient: type === 'reply' ? email.from || '' : email.recipient || '',
        subject: type === 'reply' && !email.subject?.startsWith('Re: ') ? `Re: ${email.subject}` : email.subject || '',
        body: bodyContent,
      });
    } else {
        // Reset form for new message
        setFormData({ recipient: '', subject: '', body: '' });
    }
  }, [initialData, isOpen]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateDraft = async () => {
    if (!formData.subject) {
      alert('Please provide a subject to generate a draft.');
      return;
    }
    setIsGenerating(true);
    try {
      const prompt = `Write an email with the subject "${formData.subject}". The recipient is ${formData.recipient || 'unspecified'}. Keep it professional and concise.`;
      const draft = await getAiResponse(prompt);
      setFormData(prev => ({ ...prev, body: draft }));
    } catch (error) {
      console.error("Failed to generate email draft:", error);
      alert('Sorry, I was unable to generate a draft.');
    } finally {
      setIsGenerating(false);
    }
  };
  
  const handleSend = () => {
    onSend(formData);
    onClose();
  };
  
  const handleSaveDraft = () => {
    onSaveDraft(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-gray-800 rounded-lg shadow-2xl w-full max-w-2xl border border-gray-700/50 flex flex-col max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        <header className="flex items-center justify-between p-4 border-b border-gray-700/50 flex-shrink-0">
          <h2 className="text-lg font-semibold text-white">{initialData?.type === 'reply' ? 'Reply' : 'New Message'}</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-700">
            <CloseIcon className="h-5 w-5 text-gray-400" />
          </button>
        </header>

        <div className="p-4 space-y-3 overflow-y-auto">
          {formData.from && (
            <div className="flex items-center">
                <span className="text-sm text-gray-400 w-20">From:</span>
                <input
                    type="text"
                    name="from"
                    value={formData.from}
                    readOnly
                    className="w-full bg-gray-700/40 border-none rounded-md h-10 px-3 text-sm text-gray-300"
                />
            </div>
           )}
          <input
            type="email"
            placeholder="Recipient"
            name="recipient"
            value={formData.recipient}
            onChange={handleChange}
            className="w-full bg-gray-700/80 border border-gray-600 rounded-md h-10 px-3 text-sm focus:ring-blue-500 focus:outline-none"
          />
          <input
            type="text"
            placeholder="Subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full bg-gray-700/80 border border-gray-600 rounded-md h-10 px-3 text-sm focus:ring-blue-500 focus:outline-none"
          />
          <textarea
            placeholder="Compose your email..."
            name="body"
            value={formData.body}
            onChange={handleChange}
            className="w-full bg-gray-700/80 border border-gray-600 rounded-md p-3 text-sm min-h-[200px] focus:ring-blue-500 focus:outline-none resize-y"
          />
        </div>

        <footer className="flex items-center justify-between p-4 border-t border-gray-700/50 flex-shrink-0 bg-gray-800/50 rounded-b-lg">
          <div className="flex items-center gap-2">
            <button
                onClick={handleGenerateDraft}
                disabled={isGenerating}
                className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-white bg-gray-600 rounded-lg hover:bg-gray-500 transition-colors disabled:opacity-50 disabled:cursor-wait"
            >
                <JarvisIcon className={`h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
                {isGenerating ? 'Generating...' : 'Generate Draft'}
            </button>
             <button
                onClick={handleSaveDraft}
                className="px-3 py-2 text-xs font-semibold text-gray-200 bg-transparent rounded-lg hover:bg-gray-700 transition-colors"
            >
                Save Draft
            </button>
          </div>
          <button 
            onClick={handleSend}
            className="px-6 py-2 bg-blue-600 rounded-lg font-semibold hover:bg-blue-500 transition-colors"
          >
            Send
          </button>
        </footer>
      </div>
    </div>
  );
};

export default ComposeEmailModal;