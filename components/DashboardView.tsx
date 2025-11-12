import React, { useState, useMemo } from 'react';
import { CalendarIcon } from './icons/CalendarIcon';
import { NoteIcon } from './icons/NoteIcon';
import { JarvisIcon } from './icons/JarvisIcon';
import { MailIcon } from './icons/MailIcon';
import { CheckSquareIcon } from './icons/CheckSquareIcon';
import { GlobeIcon } from './icons/GlobeIcon';
import { SearchIcon } from './icons/SearchIcon';
import { SunIcon } from './icons/SunIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { GithubIcon } from './icons/GithubIcon';
import { initialEmails, initialTasks } from '../data/mockData';
import { View, Task, User } from '../types';

const DashboardCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="bg-gray-800/50 rounded-xl p-6 shadow-lg backdrop-blur-md h-full flex flex-col border border-gray-700/50 hover:border-[rgb(var(--accent-color)/0.5)] transition-colors duration-300 group">
        <div className="flex items-center mb-4 flex-shrink-0">
            {icon}
            <h2 className="ml-3 text-lg font-semibold text-gray-200 group-hover:text-white transition-colors">{title}</h2>
        </div>
        <div className="flex-1">{children}</div>
    </div>
);

const QuickLinkButton: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
    <button disabled title="This feature is coming soon!" className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg transition-colors w-full disabled:opacity-60 disabled:cursor-not-allowed">
        {icon}
        <span className="text-sm font-medium text-gray-200">{label}</span>
    </button>
);


const DashboardView: React.FC<{setCurrentView: (view: View) => void, user: User}> = ({ setCurrentView, user }) => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  
  const handleToggleTask = (id: string) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const recentUnreadEmails = useMemo(() => initialEmails
    // For demo purposes, we show emails for the logged in user OR the default mock user.
    .filter(email => !email.read && email.status === 'inbox' && (email.recipient === user.email || email.recipient === 'me@personal.com'))
    .slice(0, 3), [user.email]);

  const events = [
    { title: 'Project Sync-Up', time: '10:00 AM', color: 'bg-blue-400' },
    { title: 'Design Review', time: '2:00 PM', color: 'bg-green-400' },
    { title: 'Dentist Appointment', time: '4:30 PM', color: 'bg-red-400' },
  ];

  const notes = [
      'Brainstorm ideas for Q3 marketing campaign...',
      'Shopping List: Milk, Bread, Eggs...',
      'Reminder to call back the plumber about the leak...',
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 h-full overflow-y-auto">
      <h1 className="text-3xl font-bold text-white">Welcome, {user.name.split(' ')[0]}!</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <DashboardCard title="Inbox" icon={<MailIcon className="h-6 w-6 text-[rgb(var(--accent-color))]" />}>
          {recentUnreadEmails.length > 0 ? (
            <ul className="space-y-3">
                {recentUnreadEmails.map(email => (
                    <li 
                        key={email.id} 
                        onClick={() => setCurrentView(View.EMAIL)} 
                        className="flex items-center gap-3 p-2 -m-2 rounded-lg hover:bg-gray-700/50 cursor-pointer transition-all duration-200"
                    >
                         <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gray-600 flex items-center justify-center">
                            <span className="text-sm font-bold text-gray-300">{email.sender.charAt(0)}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-baseline">
                               <p className="font-semibold truncate text-white text-sm">{email.sender}</p>
                               <p className="text-xs text-gray-400 flex-shrink-0 ml-2">{email.time}</p>
                            </div>
                            <p className="text-sm text-gray-400 truncate">{email.subject}</p>
                        </div>
                    </li>
                ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-400">Your inbox is all caught up!</p>
          )}
        </DashboardCard>

        <DashboardCard title="Upcoming Events" icon={<CalendarIcon className="h-6 w-6 text-[rgb(var(--accent-color))]" />}>
          <ul className="space-y-3 text-gray-300">
             {events.map((event, index) => (
                <li key={index} className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${event.color} flex-shrink-0`}></div>
                    <span className="flex-1 text-sm">{event.title}</span>
                    <span className="text-xs text-gray-400">{event.time}</span>
                </li>
            ))}
          </ul>
        </DashboardCard>

        <DashboardCard title="Recent Notes" icon={<NoteIcon className="h-6 w-6 text-[rgb(var(--accent-color))]" />}>
           <ul className="space-y-2 text-gray-300">
                {notes.map((note, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gray-500 flex-shrink-0"></span>
                        <span className="truncate text-sm">{note}</span>
                    </li>
                ))}
            </ul>
        </DashboardCard>
        
        <DashboardCard title="Today's Tasks" icon={<CheckSquareIcon className="h-6 w-6 text-[rgb(var(--accent-color))]" />}>
           <ul className="space-y-3">
               {tasks.map(task => (
                   <li key={task.id} className="flex items-center gap-3">
                       <input 
                         type="checkbox" 
                         checked={task.completed} 
                         onChange={() => handleToggleTask(task.id)}
                         className="form-checkbox h-4 w-4 bg-gray-600 border-gray-500 text-[rgb(var(--accent-color))] rounded focus:ring-[rgb(var(--accent-color)/0.5)] cursor-pointer" 
                        />
                       <span className={`flex-1 text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-300'}`}>
                           {task.text}
                       </span>
                       {task.dueDate && <span className="text-xs text-gray-400">{task.dueDate}</span>}
                   </li>
               ))}
           </ul>
        </DashboardCard>

        <DashboardCard title="Quick Links" icon={<GlobeIcon className="h-6 w-6 text-[rgb(var(--accent-color))]" />}>
            <div className="grid grid-cols-2 gap-3">
                <QuickLinkButton icon={<SearchIcon className="h-5 w-5 text-gray-300"/>} label="Search Web" />
                <QuickLinkButton icon={<SunIcon className="h-5 w-5 text-gray-300"/>} label="Weather" />
                <QuickLinkButton icon={<BookOpenIcon className="h-5 w-5 text-gray-300"/>} label="Read News" />
                <QuickLinkButton icon={<GithubIcon className="h-5 w-5 text-gray-300"/>} label="GitHub" />
            </div>
        </DashboardCard>

        <DashboardCard title="About Local Jarvis" icon={<JarvisIcon className="h-6 w-6 text-[rgb(var(--accent-color))]" />}>
            <p className="text-gray-300 text-sm leading-relaxed">
                A privacy-focused, locally-run AI assistant. Your data stays on your machine.
            </p>
        </DashboardCard>
      </div>
       <div className="text-center text-gray-500 mt-8 pb-4">
            <p>Jarvis is ready to assist you in the chat panel.</p>
        </div>
    </div>
  );
};

export default DashboardView;
