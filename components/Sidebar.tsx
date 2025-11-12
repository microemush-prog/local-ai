import React from 'react';
import { View, User } from '../types';
import { DashboardIcon } from './icons/DashboardIcon';
import { MailIcon } from './icons/MailIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { NoteIcon } from './icons/NoteIcon';
import { JarvisIcon } from './icons/JarvisIcon';
import { SettingsIcon } from './icons/SettingsIcon';
import { LogoutIcon } from './icons/LogoutIcon';


interface SidebarProps {
  user: User;
  onLogout: () => void;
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
    aria-current={isActive ? 'page' : undefined}
  >
    {icon}
    <span className="ml-4">{label}</span>
  </button>
);

const UserProfile: React.FC<{user: User, onLogout: () => void}> = ({ user, onLogout }) => (
    <div className="flex items-center gap-3 px-2 py-4 border-t border-gray-700/50">
        <img src={user.picture} alt={user.name} className="h-10 w-10 rounded-full" />
        <div className="flex-1 min-w-0">
            <p className="font-semibold text-white truncate text-sm">{user.name}</p>
            <p className="text-xs text-gray-400 truncate">{user.email}</p>
        </div>
        <button onClick={onLogout} className="p-2 text-gray-400 rounded-full hover:bg-gray-700 hover:text-white" aria-label="Log out">
            <LogoutIcon className="h-5 w-5" />
        </button>
    </div>
);


const Sidebar: React.FC<SidebarProps> = ({ user, onLogout, currentView, setCurrentView, isChatOpen, toggleChat }) => {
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
      <nav className="mt-auto space-y-2">
        <NavItem
          icon={<SettingsIcon className="h-5 w-5" />}
          label="Settings"
          isActive={currentView === View.SETTINGS}
          onClick={() => setCurrentView(View.SETTINGS)}
        />
      </nav>
      <UserProfile user={user} onLogout={onLogout} />
    </aside>
  );
};

export default Sidebar;
