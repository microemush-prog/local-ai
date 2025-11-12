import React, { useState } from 'react';
import { CloseIcon } from '../res/drawable/CloseIcon';
import { Account } from '../../types';

interface AddAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddAccount: (account: Account) => void;
}

const AddAccountModal: React.FC<AddAccountModalProps> = ({ isOpen, onClose, onAddAccount }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      const newAccount: Account = {
        id: `acc_${Date.now()}`,
        name,
        email,
      };
      onAddAccount(newAccount);
      setName('');
      setEmail('');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <form onSubmit={handleSubmit} className="bg-gray-800 rounded-lg shadow-2xl w-full max-w-md border border-gray-700/50" onClick={(e) => e.stopPropagation()}>
        <header className="flex items-center justify-between p-4 border-b border-gray-700/50">
          <h2 className="text-lg font-semibold text-white">Add Account</h2>
          <button type="button" onClick={onClose} className="p-1 rounded-full hover:bg-gray-700">
            <CloseIcon className="h-5 w-5 text-gray-400" />
          </button>
        </header>

        <div className="p-6 space-y-4">
            <p className="text-sm text-gray-400">
                Enter the details for the new email account. This is for demonstration purposes.
            </p>
            <div className="space-y-3">
                <div>
                    <label htmlFor="accountName" className="block text-sm font-medium text-gray-300 mb-1">Account Name</label>
                    <input
                        id="accountName"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Personal, Work"
                        required
                        className="w-full bg-gray-700/80 border border-gray-600 rounded-md h-10 px-3 text-sm focus:ring-blue-500 focus:outline-none"
                    />
                </div>
                <div>
                    <label htmlFor="emailAddress" className="block text-sm font-medium text-gray-300 mb-1">Email Address</label>
                    <input
                        id="emailAddress"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g., example@email.com"
                        required
                        className="w-full bg-gray-700/80 border border-gray-600 rounded-md h-10 px-3 text-sm focus:ring-blue-500 focus:outline-none"
                    />
                </div>
            </div>
        </div>
        <footer className="flex justify-end p-4 bg-gray-800/50 rounded-b-lg border-t border-gray-700/50">
             <button
                type="submit"
                className="px-6 py-2 bg-blue-600 rounded-lg font-semibold hover:bg-blue-500 transition-colors disabled:opacity-50"
                disabled={!name.trim() || !email.trim()}
            >
                Add Account
            </button>
        </footer>
      </form>
    </div>
  );
};

export default AddAccountModal;