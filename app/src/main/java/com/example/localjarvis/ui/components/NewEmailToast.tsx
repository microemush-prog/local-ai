import React, { useEffect, useState } from 'react';
import { MailIcon } from '../res/drawable/MailIcon';
import { CloseIcon } from '../res/drawable/CloseIcon';

interface Email {
  sender: string;
  subject: string;
}

interface NewEmailToastProps {
  email: Email;
  onView: () => void;
  onClose: () => void;
}

const NewEmailToast: React.FC<NewEmailToastProps> = ({ email, onView, onClose }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Trigger fade-in
        const showTimer = setTimeout(() => setIsVisible(true), 100);
        
        // Auto-dismiss after 6 seconds
        const hideTimer = setTimeout(() => {
            handleClose();
        }, 6000); 

        return () => {
            clearTimeout(showTimer);
            clearTimeout(hideTimer);
        };
    }, [email]);

    const handleClose = () => {
        setIsVisible(false);
        // Allow time for fade-out animation before calling parent onClose
        setTimeout(onClose, 300);
    };

    const handleViewClick = () => {
        onView();
        handleClose();
    };

    return (
        <div className={`fixed bottom-5 right-5 w-full max-w-sm p-4 bg-gray-700 rounded-lg shadow-2xl border border-gray-600 z-50 transform transition-all duration-300 ease-in-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} role="alert" aria-live="assertive">
            <div className="flex items-start">
                <div className="flex-shrink-0 pt-0.5">
                    <MailIcon className="h-6 w-6 text-[rgb(var(--accent-color))]" />
                </div>
                <div className="ml-3 w-0 flex-1">
                    <p className="text-sm font-medium text-white truncate">New email from {email.sender}</p>
                    <p className="mt-1 text-sm text-gray-300 truncate">{email.subject}</p>
                    <div className="mt-3 flex gap-4">
                        <button
                            onClick={handleViewClick}
                            className="px-3 py-1.5 text-sm font-semibold text-white bg-[rgb(var(--accent-color))] rounded-md hover:bg-[rgb(var(--accent-color)/0.9)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[rgb(var(--accent-color))] focus:ring-offset-gray-700"
                        >
                            View
                        </button>
                        <button
                            onClick={handleClose}
                            className="px-3 py-1.5 text-sm font-medium text-gray-300 bg-transparent rounded-md hover:bg-gray-600 focus:outline-none"
                        >
                            Dismiss
                        </button>
                    </div>
                </div>
                <div className="ml-4 flex-shrink-0 flex">
                    <button onClick={handleClose} className="inline-flex text-gray-400 hover:text-white">
                        <span className="sr-only">Close</span>
                        <CloseIcon className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NewEmailToast;