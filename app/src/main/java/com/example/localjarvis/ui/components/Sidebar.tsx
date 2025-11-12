import React from 'react';
import { View } from '../../types';
import { DashboardIcon } from '../res/drawable/DashboardIcon';
import { MailIcon } from '../res/drawable/MailIcon';
import { CalendarIcon } from '../res/drawable/CalendarIcon';
import { NoteIcon } from '../res/drawable/NoteIcon';
import { JarvisIcon } from '../res/drawable/JarvisIcon';
import { SettingsIcon } from '../res/drawable/SettingsIcon';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  isChatOpen: boolean;
  toggleChat: () => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-sm font-medium transition-colors duration-200 rounded-lg ${
      isActive
        ? 'bg-[rgb(var(--accent-color)/0.3)] text-white'
        : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
    }`}
  >
    {icon}
    <span className="ml-4">{label}</span>
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, isChatOpen, toggleChat }) => {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-gray-900/70 p-4 border-r border-gray-700/50">
      <div className="flex items-center mb-8 px-2">
        <JarvisIcon className="h-8 w-8 text-[rgb(var(--accent-color))]" />
        <h1 className="ml-3 text-xl font-bold text-white tracking-wider">Local Jarvis</h1>
      </div>
      <nav className="flex-1 space-y-2">
        <NavItem
          icon={<DashboardIcon className="h-5 w-5" />}
          label="Dashboard"
          isActive={currentView === View.DASHBOARD}
          onClick={() => setCurrentView(View.DASHBOARD)}
        />
        <NavItem
          icon={<JarvisIcon className="h-5 w-5" />}
          label="Chat"
          isActive={isChatOpen}
          onClick={toggleChat}
        />
        <NavItem
          icon={<MailIcon className="h-5 w-5" />}
          label="Email"
          isActive={currentView === View.EMAIL}
          onClick={() => setCurrentView(View.EMAIL)}
        />
        <NavItem
          icon={<CalendarIcon className="h-5 w-5" />}
          label="Calendar"
          isActive={currentView === View.CALENDAR}
          onClick={() => setCurrentView(View.CALENDAR)}
        />
        <NavItem
          icon={<NoteIcon className="h-5 w-5" />}
          label="Notes"
          isActive={currentView === View.NOTES}
          onClick={() => setCurrentView(View.NOTES)}
        />
      </nav>
      <nav className="space-y-2">
        <NavItem
          icon={<SettingsIcon className="h-5 w-5" />}
          label="Settings"
          isActive={currentView === View.SETTINGS}
          onClick={() => setCurrentView(View.SETTINGS)}
        />
      </nav>
      <div className="mt-auto px-4 py-2 text-xs text-gray-500">
        <p>&copy; 2024 Local Jarvis</p>
        <p className="mt-1">Your data stays on your machine.</p>
      </div>
    </aside>
  );
};

export default Sidebar;