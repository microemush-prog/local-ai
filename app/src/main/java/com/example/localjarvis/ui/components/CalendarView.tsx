import React, { useState } from 'react';
import { ChevronLeftIcon } from '../res/drawable/ChevronLeftIcon';
import { ChevronRightIcon } from '../res/drawable/ChevronRightIcon';
import { PlusIcon } from '../res/drawable/PlusIcon';
import { CalendarEvent } from '../../types';

// Mock data
const mockEvents: CalendarEvent[] = [
    { id: '1', title: 'Project Sync-Up', date: new Date(new Date().setDate(new Date().getDate() + 1)), color: 'bg-blue-500' },
    { id: '2', title: 'Design Review', date: new Date(new Date().setDate(new Date().getDate() + 3)), color: 'bg-green-500' },
    { id: '3', title: 'Dentist', date: new Date(new Date().setDate(new Date().getDate() - 2)), color: 'bg-red-500' },
    { id: '4', title: 'Team Lunch', date: new Date(new Date().setDate(new Date().getDate() + 10)), color: 'bg-yellow-500' },
];

const CalendarView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const changeMonth = (offset: number) => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + offset, 1));
  };

  const renderHeader = () => (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold text-white">
        {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
      </h1>
      <div className="flex items-center gap-2">
         <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-700">
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-700">
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        <button disabled title="This feature is coming soon!" className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-[rgb(var(--accent-color))] text-white rounded-lg hover:bg-[rgb(var(--accent-color)/0.9)] disabled:opacity-60 disabled:cursor-not-allowed">
          <PlusIcon className="h-4 w-4" />
          Add Event
        </button>
      </div>
    </div>
  );
  
  const renderDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const today = new Date();

    const blanks = Array.from({ length: firstDay }, (_, i) => <div key={`blank-${i}`} className="border-r border-b border-gray-700/50"></div>);
    
    const monthDays = Array.from({ length: daysInMonth }, (_, i) => {
        const dayNumber = i + 1;
        const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === dayNumber;
        const eventsForDay = mockEvents.filter(e => 
            e.date.getFullYear() === year && e.date.getMonth() === month && e.date.getDate() === dayNumber
        );

        return (
            <div key={dayNumber} className="p-2 border-r border-b border-gray-700/50 min-h-[120px] flex flex-col hover:bg-gray-700/20 transition-colors">
                <span className={`font-semibold ${isToday ? 'text-[rgb(var(--accent-color))]' : 'text-gray-300'}`}>{dayNumber}</span>
                <div className="flex-1 mt-1 space-y-1 overflow-hidden">
                    {eventsForDay.map(event => (
                        <div key={event.id} className="text-xs p-1 rounded flex items-center gap-2 bg-gray-700">
                             <span className={`h-2 w-2 rounded-full ${event.color} flex-shrink-0`}></span>
                            <span className="truncate">{event.title}</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    });

    return [...blanks, ...monthDays];
  };

  return (
    <div className="h-full flex flex-col p-4 md:p-6 overflow-hidden">
        {renderHeader()}
        <div className="flex-1 flex flex-col bg-gray-800/50 rounded-lg border border-gray-700/50 overflow-hidden">
            <div className="grid grid-cols-7">
                {daysOfWeek.map(day => (
                    <div key={day} className="text-center font-semibold text-xs text-gray-400 py-2 border-b border-r border-gray-700/50 last:border-r-0">{day}</div>
                ))}
            </div>
            <div className="grid grid-cols-7 flex-1 overflow-y-auto">
                 {renderDays()}
            </div>
        </div>
    </div>
  );
};

export default CalendarView;