import React, { useState } from 'react';
import { PaintBrushIcon } from '../res/drawable/PaintBrushIcon';
import { JarvisIcon } from '../res/drawable/JarvisIcon';
import { MicrophoneIcon } from '../res/drawable/MicrophoneIcon';
import { DatabaseIcon } from '../res/drawable/DatabaseIcon';
import { BellIcon } from '../res/drawable/BellIcon';
import { CogIcon } from '../res/drawable/CogIcon';
import { MailIcon } from '../res/drawable/MailIcon';
import { TrashIcon } from '../res/drawable/TrashIcon';
import AddAccountModal from './AddAccountModal';
import { Account } from '../../types';


const SettingsToggle: React.FC<{ label: string; description: string; enabled: boolean; onToggle: () => void; disabled?: boolean; }> = ({ label, description, enabled, onToggle, disabled = false }) => (
    <div className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
        <div>
            <p className="font-semibold text-white">{label}</p>
            <p className="text-sm text-gray-400">{description}</p>
        </div>
        <button
            onClick={onToggle}
            disabled={disabled}
            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[rgb(var(--accent-color))] focus:ring-offset-gray-900 ${enabled ? 'bg-[rgb(var(--accent-color))]' : 'bg-gray-600'} ${disabled ? 'cursor-not-allowed opacity-50' : ''}`}
        >
            <span
                className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`}
            />
        </button>
    </div>
);

const SettingsSection: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="bg-gray-800/60 rounded-lg shadow-lg backdrop-blur-sm">
        <div className="p-6">
            <div className="flex items-center mb-4">
                {icon}
                <h2 className="ml-3 text-lg font-semibold text-gray-200">{title}</h2>
            </div>
            <div className="divide-y divide-gray-700/50">
                {children}
            </div>
        </div>
    </div>
);

interface SettingsViewProps {
  accounts: Account[];
  onAddAccount: (account: Account) => void;
  onRemoveAccount: (accountId: string) => void;
  systemPrompt: string;
  onSystemPromptChange: (prompt: string) => void;
  onClearHistory: () => void;
  accentColor: string;
  onAccentColorChange: (color: string) => void;
}


const SettingsView: React.FC<SettingsViewProps> = ({ accounts, onAddAccount, onRemoveAccount, systemPrompt, onSystemPromptChange, onClearHistory, accentColor, onAccentColorChange }) => {
    // Demo states
    const [emailNotifs, setEmailNotifs] = useState(true);
    const [calendarNotifs, setCalendarNotifs] = useState(true);
    const [startupView, setStartupView] = useState('dashboard');
    const [voiceActivation, setVoiceActivation] = useState(true);
    const [isAddAccountModalOpen, setIsAddAccountModalOpen] = useState(false);

    const accentColors = [
        { name: 'blue', value: '60 130 246', color: 'bg-blue-500' },
        { name: 'green', value: '34 197 94', color: 'bg-green-500' },
        { name: 'purple', value: '168 85 247', color: 'bg-purple-500' },
        { name: 'red', value: '239 68 68', color: 'bg-red-500' },
        { name: 'yellow', value: '234 179 8', color: 'bg-yellow-500' },
    ];

    const handleClearHistory = () => {
        if (window.confirm('Are you sure you want to clear all chat history? This action cannot be undone.')) {
            onClearHistory();
            alert('Chat history cleared.');
        }
    };

    const handleResetApp = () => {
        if (window.confirm('Are you sure you want to reset the entire application? All your data, including accounts, notes, and settings, will be permanently deleted.')) {
            localStorage.clear();
            alert('Application has been reset. The page will now reload.');
            window.location.reload();
        }
    };

    return (
        <div className="p-4 md:p-8 max-w-4xl mx-auto h-full overflow-y-auto">
            <h1 className="text-3xl font-bold text-white mb-8">Settings</h1>
            
            <div className="space-y-8 pb-8">
                <SettingsSection title="Email Accounts" icon={<MailIcon className="h-5 w-5 text-[rgb(var(--accent-color))]" />}>
                     <div className="divide-y divide-gray-700/50">
                        {accounts.map(account => (
                            <div key={account.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                                <div>
                                    <p className="font-semibold text-white">{account.name}</p>
                                    <p className="text-sm text-gray-400">{account.email}</p>
                                </div>
                                <button
                                    onClick={() => onRemoveAccount(account.id)}
                                    className="p-2 rounded-full hover:bg-gray-700 transition-colors"
                                    aria-label={`Remove ${account.name} account`}
                                >
                                    <TrashIcon className="h-5 w-5 text-red-400" />
                                </button>
                            </div>
                        ))}
                    </div>
                     <div className="pt-4 mt-2 border-t border-gray-700/50">
                        <button
                            onClick={() => setIsAddAccountModalOpen(true)}
                            className="w-full text-center px-4 py-2 text-sm font-semibold text-[rgb(var(--accent-color))] bg-[rgb(var(--accent-color)/0.2)] rounded-lg hover:bg-[rgb(var(--accent-color)/0.4)] transition-colors"
                        >
                            Add New Account
                        </button>
                    </div>
                </SettingsSection>
                
                <SettingsSection title="Appearance" icon={<PaintBrushIcon className="h-5 w-5 text-[rgb(var(--accent-color))]" />}>
                     <SettingsToggle 
                        label="Dark Mode" 
                        description="Dark mode is permanently enabled." 
                        enabled={true} 
                        onToggle={() => {}} 
                        disabled={true}
                    />
                    <div className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                        <div>
                            <p className="font-semibold text-white">Accent Color</p>
                            <p className="text-sm text-gray-400">Choose the primary color for UI elements.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            {accentColors.map(c => (
                                <button 
                                    key={c.name}
                                    onClick={() => onAccentColorChange(c.value)}
                                    className={`h-8 w-8 rounded-full ${c.color} focus:outline-none transition-transform duration-150 ${accentColor === c.value ? 'ring-2 ring-offset-2 ring-offset-gray-900 ring-white' : 'hover:scale-110'}`}
                                    aria-label={`Set accent color to ${c.name}`}
                                />
                            ))}
                        </div>
                    </div>
                </SettingsSection>

                <SettingsSection title="AI Assistant" icon={<JarvisIcon className="h-5 w-5 text-[rgb(var(--accent-color))]" />}>
                     <div className="py-4 first:pt-0 last:pb-0">
                        <label htmlFor="systemPrompt" className="block text-sm font-medium text-gray-300 mb-2">System Prompt</label>
                        <textarea 
                            id="systemPrompt"
                            value={systemPrompt}
                            onChange={(e) => onSystemPromptChange(e.target.value)}
                            rows={4}
                            className="w-full bg-gray-700/80 border border-gray-600 rounded-md p-3 text-sm focus:ring-[rgb(var(--accent-color))] focus:outline-none resize-y"
                        />
                        <p className="text-xs text-gray-500 mt-1">This instruction guides the AI's personality and responses. Saved automatically.</p>
                    </div>
                    <div className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                         <div>
                            <p className="font-semibold text-white">Clear Chat History</p>
                            <p className="text-sm text-gray-400">Permanently delete all conversation history.</p>
                        </div>
                        <button onClick={handleClearHistory} className="px-4 py-2 text-sm font-semibold text-red-300 bg-red-600/30 rounded-lg hover:bg-red-600/50 transition-colors">
                            Clear History
                        </button>
                    </div>
                </SettingsSection>

                <SettingsSection title="Voice Control" icon={<MicrophoneIcon className="h-5 w-5 text-[rgb(var(--accent-color))]" />}>
                     <SettingsToggle 
                        label="Enable Voice Activation" 
                        description="Allow 'Hey Jarvis' to start listening." 
                        enabled={voiceActivation} 
                        onToggle={() => setVoiceActivation(p => !p)} 
                    />
                    <div className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                         <div>
                            <p className="font-semibold text-white">Microphone</p>
                            <p className="text-sm text-gray-400">Select your preferred input device.</p>
                        </div>
                        <select className="bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-[rgb(var(--accent-color))] focus:outline-none">
                            <option>Default Microphone</option>
                            <option>External Mic (Mock)</option>
                        </select>
                    </div>
                </SettingsSection>
                
                <SettingsSection title="Notifications" icon={<BellIcon className="h-5 w-5 text-[rgb(var(--accent-color))]" />}>
                    <SettingsToggle 
                        label="Email Notifications" 
                        description="Receive alerts for new emails." 
                        enabled={emailNotifs} 
                        onToggle={() => setEmailNotifs(p => !p)} 
                    />
                     <SettingsToggle 
                        label="Calendar Alerts" 
                        description="Get reminders for upcoming events." 
                        enabled={calendarNotifs} 
                        onToggle={() => setCalendarNotifs(p => !p)} 
                    />
                </SettingsSection>

                <SettingsSection title="Preferences" icon={<CogIcon className="h-5 w-5 text-[rgb(var(--accent-color))]" />}>
                    <div className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                         <div>
                            <p className="font-semibold text-white">Default Startup View</p>
                            <p className="text-sm text-gray-400">Choose which screen to see when you open Jarvis.</p>
                        </div>
                        <select 
                            value={startupView} 
                            onChange={(e) => setStartupView(e.target.value)}
                            className="bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-[rgb(var(--accent-color))] focus:outline-none"
                        >
                            <option value="dashboard">Dashboard</option>
                            <option value="chat">Chat</option>
                            <option value="email">Email</option>
                            <option value="calendar">Calendar</option>
                        </select>
                    </div>
                </SettingsSection>

                <SettingsSection title="Data Management" icon={<DatabaseIcon className="h-5 w-5 text-[rgb(var(--accent-color))]" />}>
                     <div className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                         <div>
                            <p className="font-semibold text-white">Export Data</p>
                            <p className="text-sm text-gray-400">Download all your data as a JSON file.</p>
                        </div>
                        <button onClick={() => alert('Data export initiated!')} className="px-4 py-2 text-sm font-semibold text-gray-200 bg-gray-600 rounded-lg hover:bg-gray-500 transition-colors">
                            Export
                        </button>
                    </div>
                     <div className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                         <div>
                            <p className="font-semibold text-white text-red-400">Reset Application</p>
                            <p className="text-sm text-gray-400">Erase all data and restore default settings.</p>
                        </div>
                        <button onClick={handleResetApp} className="px-4 py-2 text-sm font-semibold text-red-300 bg-red-600/30 rounded-lg hover:bg-red-600/50 transition-colors">
                            Reset Application
                        </button>
                    </div>
                </SettingsSection>

                <p className="text-center text-sm text-gray-500">All settings are saved automatically.</p>
            </div>
            <AddAccountModal
                isOpen={isAddAccountModalOpen}
                onClose={() => setIsAddAccountModalOpen(false)}
                onAddAccount={onAddAccount}
            />
        </div>
    );
};

export default SettingsView;